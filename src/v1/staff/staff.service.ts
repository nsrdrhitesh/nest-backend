import { Injectable, NotFoundException, ConflictException, InternalServerErrorException, Inject } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository, In } from 'typeorm';
import * as bcrypt from 'bcrypt';
import { Staff } from './entities/staff.entity';
import { CreateStaffDto } from './dto/create-staff.dto';
import { UpdateStaffDto } from './dto/update-staff.dto';
import { StaffResponseDto } from './dto/staff-response.dto';
import { plainToInstance } from 'class-transformer';
import { StaffQueryDto } from './dto/staff-query.dto';
import { PaginatedResponse } from '../common/interfaces/paginated-response.interface';
import { Role } from '../roles/entities/role.entity';
import { Platform } from '../platforms/entities/platform.entity';
import { UserRole } from '../roles/entities/user-role.entity';
import { UserPlatform } from '../platforms/entities/user-platform.entity';
import { REQUEST } from '@nestjs/core';
import type { Request } from 'express'; // use type-only import

@Injectable()
export class StaffService {
  constructor(
    @InjectRepository(Staff)
    private staffRepository: Repository<Staff>,
    @InjectRepository(Role)
    private roleRepository: Repository<Role>,
    @InjectRepository(Platform)
    private platformRepository: Repository<Platform>,
    @InjectRepository(UserRole)
    private userRoleRepository: Repository<UserRole>,
    @InjectRepository(UserPlatform)
    private userPlatformRepository: Repository<UserPlatform>,
    @Inject(REQUEST) private request: Request, // now type-only
  ) {}

  private async generateStaffId(): Promise<string> {
    const lastStaff = await this.staffRepository.findOne({
      where: { isDeleted: false },
      order: { id: 'DESC' },
    });

    let nextNumber = 1;
    if (lastStaff?.staffId) {
      const match = lastStaff.staffId.match(/^STAFF(\d+)$/);
      if (match) {
        nextNumber = parseInt(match[1], 10) + 1;
      }
    }
    return `STAFF${String(nextNumber).padStart(3, '0')}`;
  }

  async create(createStaffDto: CreateStaffDto): Promise<StaffResponseDto> {
    // Check if email already exists
    const existingStaff = await this.staffRepository.findOne({
      where: { email: createStaffDto.email, isDeleted: false },
    });
    if (existingStaff) {
      throw new ConflictException('Email already exists');
    }

    // Verify roles and platforms
    const roles = await this.roleRepository.findBy({ id: In(createStaffDto.roleIds) });
    if (roles.length !== createStaffDto.roleIds.length) {
      throw new NotFoundException('One or more roles not found');
    }
    const platforms = await this.platformRepository.findBy({ id: In(createStaffDto.platformIds) });
    if (platforms.length !== createStaffDto.platformIds.length) {
      throw new NotFoundException('One or more platforms not found');
    }

    const staffId = await this.generateStaffId();
    const hashedPassword = await bcrypt.hash(createStaffDto.password, 10);

    const staff = this.staffRepository.create({
      ...createStaffDto,
      staffId,
      password: hashedPassword,
      joinDate: new Date(createStaffDto.joinDate),
    });

    const savedStaff = await this.staffRepository.save(staff);

    // Assign roles and platforms
    // In create method, replace the userRoles and userPlatforms save operations:

    // 2. Assign roles (staff_roles)
    const currentUserId = this.getCurrentUserId() ?? undefined;
    const userRoles = createStaffDto.roleIds.flatMap(roleId =>
      createStaffDto.platformIds.map(platformId => ({
        userId: savedStaff.id,
        roleId,
        platformId,
        assignedBy: currentUserId,
        assignedAt: new Date(),
      })),
    );

    if (userRoles.length > 0) {
      // Use insert instead of save for composite keys
      await this.userRoleRepository
        .createQueryBuilder()
        .insert()
        .into(UserRole)
        .values(userRoles)
        .orIgnore() // Skip if already exists
        .execute();
    }

    // 3. Assign platforms (staff_platforms)
    const userPlatforms = createStaffDto.platformIds.map(platformId => ({
      userId: savedStaff.id,
      platformId,
      assignedBy: currentUserId,
      accessLevel: 1,
      assignedAt: new Date(),
    }));

    if (userPlatforms.length > 0) {
      await this.userPlatformRepository
        .createQueryBuilder()
        .insert()
        .into(UserPlatform)
        .values(userPlatforms)
        .orIgnore()
        .execute();
    }

    return this.findOne(savedStaff.id);
  }

  async findAll(query: StaffQueryDto): Promise<PaginatedResponse<StaffResponseDto>> {
    const {
      page = 1,
      limit = 10,
      search,
      status,
      sortBy = 'createdAt',
      sortOrder = 'DESC',
    } = query;

    const skip = (page - 1) * limit;

    const qb = this.staffRepository
      .createQueryBuilder('staff')
      .leftJoinAndSelect('staff.userRoles', 'userRoles')
      .leftJoinAndSelect('userRoles.role', 'role')
      .leftJoinAndSelect('userRoles.platform', 'rolePlatform') // platform of the role
      .leftJoinAndSelect('staff.userPlatforms', 'userPlatforms')
      .leftJoinAndSelect('userPlatforms.platform', 'platform')
      .where('staff.isDeleted = :isDeleted', { isDeleted: false });

    if (search) {
      qb.andWhere(
        '(staff.firstName LIKE :search OR staff.lastName LIKE :search OR staff.email LIKE :search)',
        { search: `%${search}%` },
      );
    }

    if (status) {
      qb.andWhere('staff.status = :status', { status });
    }

    const total = await qb.getCount();

    const staffList = await qb
      .orderBy(`staff.${sortBy}`, sortOrder)
      .skip(skip)
      .take(limit)
      .getMany();

    // Transform to DTO, mapping roles and platforms
    const data = staffList.map(staff => this.mapToResponseDto(staff));

    const totalPages = Math.ceil(total / limit);
    return {
      data,
      meta: {
        page,
        limit,
        total,
        totalPages,
        hasNextPage: page < totalPages,
        hasPreviousPage: page > 1,
      },
    };
  }

  async findOne(id: number): Promise<StaffResponseDto> {
    const staff = await this.staffRepository.findOne({
      where: { id, isDeleted: false },
      relations: [
        'userRoles',
        'userRoles.role',
        'userRoles.role.rolePermissions',
        'userRoles.role.rolePermissions.permission',

        'userPlatforms',
        'userPlatforms.platform',

        'staffPermissions',
        'staffPermissions.permission',
        'staffPermissions.platform',
      ]

      // relations: ['userRoles', 'userRoles.role', 'userRoles.platform', 'userPlatforms', 'userPlatforms.platform'],
    });

    if (!staff) {
      throw new NotFoundException(`Staff with ID ${id} not found`);
    }

    return this.mapToResponseDto(staff);
  }

  async findOneByEmail(email: string): Promise<Staff | null> {
    return this.staffRepository.findOne({
      where: { email, isDeleted: false },
    });
  }

  async update(id: number, updateStaffDto: UpdateStaffDto): Promise<StaffResponseDto> {
    const staff = await this.staffRepository.findOne({
      where: { id, isDeleted: false },
    });

    if (!staff) {
      throw new NotFoundException(`Staff with ID ${id} not found`);
    }

    // Check email uniqueness if changed
    if (updateStaffDto.email && updateStaffDto.email !== staff.email) {
      const existing = await this.staffRepository.findOne({
        where: { email: updateStaffDto.email, isDeleted: false },
      });
      if (existing) {
        throw new ConflictException('Email already exists');
      }
    }

    // Hash password if provided
    if (updateStaffDto.password) {
      updateStaffDto.password = await bcrypt.hash(updateStaffDto.password, 10);
    }

    // Update joinDate if provided
    if (updateStaffDto.joinDate) {
      updateStaffDto.joinDate = new Date(updateStaffDto.joinDate) as any;
    }

    // Update staff basic info
    Object.assign(staff, updateStaffDto);
    await this.staffRepository.save(staff);

    // Update roles and platforms if provided
    // In update method, when replacing roles and platforms:
      
    if (updateStaffDto.roleIds && updateStaffDto.platformIds) {
      const roleIds = updateStaffDto.roleIds;
      const platformIds = updateStaffDto.platformIds;
    
      // Verify existence
      const roles = await this.roleRepository.findBy({ id: In(roleIds) });
      if (roles.length !== roleIds.length) {
        throw new NotFoundException('One or more roles not found');
      }
      const platforms = await this.platformRepository.findBy({ id: In(platformIds) });
      if (platforms.length !== platformIds.length) {
        throw new NotFoundException('One or more platforms not found');
      }
    
      const currentUserId = this.getCurrentUserId() ?? undefined;
    
      // Delete existing assignments
      await this.userRoleRepository.delete({ userId: id });
      await this.userPlatformRepository.delete({ userId: id });
    
      // Insert new roles
      const newUserRoles = roleIds.flatMap(roleId =>
        platformIds.map(platformId => ({
          userId: id,
          roleId,
          platformId,
          assignedBy: currentUserId,
          assignedAt: new Date(),
        })),
      );
    
      if (newUserRoles.length > 0) {
        await this.userRoleRepository
          .createQueryBuilder()
          .insert()
          .into(UserRole)
          .values(newUserRoles)
          .execute();
      }
    
      // Insert new platforms
      const newUserPlatforms = platformIds.map(platformId => ({
        userId: id,
        platformId,
        assignedBy: currentUserId,
        accessLevel: 1,
        assignedAt: new Date(),
      }));
    
      if (newUserPlatforms.length > 0) {
        await this.userPlatformRepository
          .createQueryBuilder()
          .insert()
          .into(UserPlatform)
          .values(newUserPlatforms)
          .execute();
      }
    }

    return this.findOne(id);
  }

  async remove(id: number): Promise<void> {
    const staff = await this.staffRepository.findOne({
      where: { id, isDeleted: false },
    });

    if (!staff) {
      throw new NotFoundException(`Staff with ID ${id} not found`);
    }

    // Soft delete
    staff.isDeleted = true;
    staff.deletedAt = new Date();
    await this.staffRepository.save(staff);
  }

  async updateLastLogin(id: number): Promise<void> {
    await this.staffRepository.update(id, { lastLogin: new Date() });
  }

  // Helper to map Staff entity to StaffResponseDto with roles and platforms
  // private mapToResponseDto(staff: Staff): StaffResponseDto {
  //   // Extract unique roles from userRoles
  //   const roles = staff.userRoles?.map(ur => ({
  //     id: ur.role.id,
  //     name: ur.role.name,
  //     slug: ur.role.slug,
  //   })) || [];
  //   // Remove duplicates (in case same role appears on multiple platforms)
  //   const uniqueRoles = roles.filter((v, i, a) => a.findIndex(t => t.id === v.id) === i);

  //   // Extract platforms from userPlatforms
  //   const platforms = staff.userPlatforms?.map(up => ({
  //     id: up.platform.id,
  //     name: up.platform.name,
  //     code: up.platform.code,
  //   })) || [];

  //   const dto = plainToInstance(StaffResponseDto, staff, {
  //     excludeExtraneousValues: true,
  //   });
  //   dto.roles = uniqueRoles;
  //   dto.platforms = platforms;
  //   return dto;
  // }

  private mapToResponseDto(staff: Staff): StaffResponseDto {
    // ✅ Extract unique roles with permissions
    const roles = staff.userRoles?.map(ur => ({
      id: ur.role.id,
      name: ur.role.name,
      slug: ur.role.slug,
    
      permissions: ur.role.rolePermissions?.map(rp => ({
        id: rp.permission.id,
        name: rp.permission.name,
        resource: rp.permission.resource,
        action: rp.permission.action,
      })) || [],
    })) || [];
  
    // Remove duplicate roles (same role across platforms)
    const uniqueRoles = roles.filter(
      (v, i, a) => a.findIndex(t => t.id === v.id) === i
    );
  
    // Extract platforms with staff permissions attached
    const platforms = staff.userPlatforms?.map(up => {
      const platformPermissions =
        staff.staffPermissions
          ?.filter(sp => sp.platform.id === up.platform.id)
          .map(sp => ({
            id: sp.permission.id,
            name: sp.permission.name,
            resource: sp.permission.resource,
            action: sp.permission.action,
          })) || [];
        
      return {
        id: up.platform.id,
        name: up.platform.name,
        code: up.platform.code,
        permissions: platformPermissions,
      };
    }) || [];
  
    const dto = plainToInstance(StaffResponseDto, staff, {
      excludeExtraneousValues: true,
    });
  
    dto.roles = uniqueRoles;
    dto.platforms = platforms;
  
    return dto;
  }


  private getCurrentUserId(): number | null {
    const user = (this.request as any).user;
    return user?.id || null;
  }

}