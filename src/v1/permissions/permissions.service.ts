import { Injectable, NotFoundException, ConflictException, InternalServerErrorException, BadRequestException, Inject } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository, In } from 'typeorm';
import { v4 as uuidv4 } from 'uuid';
import type { Request } from 'express'; // Use type-only import
import { Permission } from './entities/permission.entity';
import { RolePermission } from './entities/role-permission.entity';
import { StaffPermission } from './entities/staff-permission.entity';
import { PermissionResponseDto } from './dto/permission-response.dto';
import { PermissionCheckDto } from './dto/permission-check.dto';
import { RolePermissionsDto, UserPermissionsDto } from './dto/role-permissions.dto';
import { PermissionQueryDto } from './dto/permission-query.dto';
import { CreatePermissionDto } from './dto/create-permission.dto';
import { UpdatePermissionDto } from './dto/update-permission.dto';
import { plainToInstance } from 'class-transformer';
import { PaginatedResponse } from '../common/interfaces/paginated-response.interface';
import { REQUEST } from '@nestjs/core';
import { StaffPlatform } from './entities/staff-platform.entity';
// import { StaffPlatform } from './entities/staff-platform.entity';



@Injectable()
export class PermissionsService {
  constructor(
    @InjectRepository(Permission)
    private permissionRepository: Repository<Permission>,
    @InjectRepository(RolePermission)
    private rolePermissionRepository: Repository<RolePermission>,
    @InjectRepository(StaffPermission)
    private staffPermissionRepository: Repository<StaffPermission>,
    @InjectRepository(StaffPlatform)
    private staffPlatformRepository: Repository<StaffPlatform>,
    @Inject(REQUEST) private request: Request,
  ) {}

  // ============== PERMISSION CRUD ==============

  async create(createData: CreatePermissionDto): Promise<PermissionResponseDto> {
    try {
      // Check if permission with same resource and action exists
      const existing = await this.permissionRepository.findOne({
        where: { resource: createData.resource, action: createData.action },
      });

      if (existing) {
        throw new ConflictException(`Permission ${createData.resource}:${createData.action} already exists`);
      }

      const permission = this.permissionRepository.create({
        ...createData,
        // uuid: uuidv4(),
      });

      const saved = await this.permissionRepository.save(permission);
      return plainToInstance(PermissionResponseDto, saved, {
        excludeExtraneousValues: true,
      });
    } catch (error) {
      if (error instanceof ConflictException) {
        throw error;
      }
      throw new InternalServerErrorException('Failed to create permission');
    }
  }

  async findAll(query: PermissionQueryDto): Promise<PaginatedResponse<PermissionResponseDto>> {
    const {
      page = 1,
      limit = 20,
      search,
      resource,
      isSensitive,
      sortBy = 'resource',
      sortOrder = 'ASC',
    } = query;

    const skip = (page - 1) * limit;

    const qb = this.permissionRepository.createQueryBuilder('permission');

    if (search) {
      qb.where(
        '(permission.name LIKE :search OR permission.resource LIKE :search OR permission.action LIKE :search OR permission.description LIKE :search)',
        { search: `%${search}%` },
      );
    }

    if (resource) {
      qb.andWhere('permission.resource = :resource', { resource });
    }

    if (isSensitive !== undefined) {
      qb.andWhere('permission.isSensitive = :isSensitive', { isSensitive });
    }

    const total = await qb.getCount();
    const permissions = await qb
      .orderBy(`permission.${sortBy}`, sortOrder)
      .skip(skip)
      .take(limit)
      .getMany();

    const data = plainToInstance(PermissionResponseDto, permissions, {
      excludeExtraneousValues: true,
    });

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

  async findOne(id: number): Promise<PermissionResponseDto> {
    const permission = await this.permissionRepository.findOne({ where: { id } });
    if (!permission) {
      throw new NotFoundException(`Permission with ID ${id} not found`);
    }
    return plainToInstance(PermissionResponseDto, permission, {
      excludeExtraneousValues: true,
    });
  }

  async update(id: number, updateData: UpdatePermissionDto): Promise<PermissionResponseDto> {
    const permission = await this.permissionRepository.findOne({ where: { id } });
    if (!permission) {
      throw new NotFoundException(`Permission with ID ${id} not found`);
    }

    Object.assign(permission, updateData);
    const updated = await this.permissionRepository.save(permission);
    return plainToInstance(PermissionResponseDto, updated, {
      excludeExtraneousValues: true,
    });
  }

  async remove(id: number): Promise<void> {
    const permission = await this.permissionRepository.findOne({ where: { id } });
    if (!permission) {
      throw new NotFoundException(`Permission with ID ${id} not found`);
    }
    await this.permissionRepository.remove(permission);
  }

  // ============== ROLE PERMISSIONS ==============

  async getRolePermissions(roleId: number): Promise<PermissionCheckDto[]> {
    // Get all permissions
    const allPermissions = await this.permissionRepository.find({
      order: { resource: 'ASC', action: 'ASC' },
    });

    // Get permissions assigned to this role
    const rolePermissions = await this.rolePermissionRepository.find({
      where: { roleId },
      relations: ['permission'],
    });

    const rolePermissionIds = new Set(rolePermissions.map(rp => rp.permissionId));

    // Map to DTO with granted info
    return allPermissions.map(permission => {
      const dto = plainToInstance(PermissionCheckDto, permission, {
        excludeExtraneousValues: true,
      });
      dto.grantedBy = rolePermissionIds.has(permission.id) ? 'role' : null;
      dto.isGranted = rolePermissionIds.has(permission.id);
      return dto;
    });
  }

  async updateRolePermissions(roleId: number, dto: RolePermissionsDto): Promise<PermissionCheckDto[]> {
    const currentUserId = this.getCurrentUserId();

    // Verify role exists (you might want to inject RoleService)
    // For now, we'll just proceed

    // Delete existing role permissions
    await this.rolePermissionRepository.delete({ roleId });

    // Create new role permissions
    if (dto.permissionIds.length > 0) {
      const rolePermissions = dto.permissionIds.map(permissionId => ({
        roleId,
        permissionId,
        grantedBy: currentUserId ?? undefined, // Convert null to undefined
        notes: dto.notes,
        grantedAt: new Date(),
      }));

      await this.rolePermissionRepository
        .createQueryBuilder()
        .insert()
        .into(RolePermission)
        .values(rolePermissions)
        .execute();
    }

    return this.getRolePermissions(roleId);
  }

  // ============== USER/STAFF PERMISSIONS ==============

  async getUserPermissions(userId: number, platformId?: number): Promise<PermissionCheckDto[]> {
    // Get all permissions
    const allPermissions = await this.permissionRepository.find({
      order: { resource: 'ASC', action: 'ASC' },
    });
    console.log('All permissions:', allPermissions);
    // Get user's roles and their permissions
    const userRoles = await this.rolePermissionRepository
      .createQueryBuilder('rp')
      .innerJoin('tbl_staff_roles', 'ur', 'ur.role_id = rp.role_id')
      .where('ur.user_id = :userId', { userId })
      .andWhere(platformId ? 'ur.platform_id = :platformId' : '1=1', { platformId })
      .select('DISTINCT rp.permission_id', 'permissionId')
      .getRawMany();
    console.log('User roles with permissions:', userRoles);
    const rolePermissionIds = new Set(
      userRoles.map(r => Number(r.permissionId))
    );


    // Get user's direct permissions
    const userPermissions = await this.staffPermissionRepository.find({
      where: { 
        userId,
        ...(platformId ? { platformId } : {}),
      },
    });

    const userGrantedIds = new Set(
      userPermissions.filter(up => up.isGranted).map(up => up.permissionId)
    );
    const userDeniedIds = new Set(
      userPermissions.filter(up => !up.isGranted).map(up => up.permissionId)
    );

    // Map to DTO with grant info
    return allPermissions.map(permission => {
      const dto = plainToInstance(PermissionCheckDto, permission, {
        excludeExtraneousValues: true,
      });

      // Priority: User deny > User grant > Role grant
      if (userDeniedIds.has(permission.id)) {
        dto.grantedBy = 'user';
        dto.isGranted = false;
      } else if (userGrantedIds.has(permission.id)) {
        dto.grantedBy = 'user';
        dto.isGranted = true;
      } else if (rolePermissionIds.has(permission.id)) {
        dto.grantedBy = 'role';
        dto.isGranted = true;
      } else {
        dto.grantedBy = null;
        dto.isGranted = false;
      }

      return dto;
    });
  }

async updateUserPermissions(
  userId: number,
  dto: UserPermissionsDto,
): Promise<PermissionCheckDto[]> {
  try {
    const currentUserId = this.getCurrentUserId();

    if (!dto.platformId) {
      throw new BadRequestException('platformId is required');
    }

    const grantedIds = dto.grantedPermissionIds ?? [];
    const deniedIds = dto.deniedPermissionIds ?? [];

    // 1️⃣ Validate user exists
    const user = await this.staffPlatformRepository.manager.getRepository('tbl_staff').findOne({
      where: { id: userId },
    });
    if (!user) {
      throw new NotFoundException(`User with id ${userId} not found`);
    }

    // 2️⃣ Validate platform exists
    const platformExists = await this.staffPlatformRepository.findOne({
      where: { platformId: dto.platformId },
    });
    if (!platformExists) {
      throw new NotFoundException(`Platform with id ${dto.platformId} not found`);
    }

    // 3️⃣ Validate permission IDs exist
    const allPermissionIds = [...grantedIds, ...deniedIds];
    if (allPermissionIds.length > 0) {
      const validPermissions = await this.permissionRepository.find({
        where: { id: In(allPermissionIds) },
        select: ['id'],
      });
      const validIds = validPermissions.map(p => p.id);
      const invalidIds = allPermissionIds.filter(id => !validIds.includes(id));
      if (invalidIds.length > 0) {
        throw new BadRequestException(`Invalid permission IDs: ${invalidIds.join(', ')}`);
      }
    }

    // 4️⃣ Delete old permissions
    await this.staffPermissionRepository.delete({
      userId,
      platformId: dto.platformId,
    });

    const now = new Date();

    // 5️⃣ Insert granted permissions
    if (grantedIds.length > 0) {
      const grantedPermissions = grantedIds.map(permissionId => ({
        userId,
        permissionId,
        platformId: dto.platformId,
        assignedBy: currentUserId ?? undefined,
        isGranted: true,
        assignedAt: now,
      }));

      await this.staffPermissionRepository
        .createQueryBuilder()
        .insert()
        .into(StaffPermission)
        .values(grantedPermissions)
        .execute();
    }

    // 6️⃣ Insert denied permissions
    if (deniedIds.length > 0) {
      const deniedPermissions = deniedIds.map(permissionId => ({
        userId,
        permissionId,
        platformId: dto.platformId,
        assignedBy: currentUserId ?? undefined,
        isGranted: false,
        assignedAt: now,
      }));

      await this.staffPermissionRepository
        .createQueryBuilder()
        .insert()
        .into(StaffPermission)
        .values(deniedPermissions)
        .execute();
    }

    // 7️⃣ Return updated permissions
    return this.getUserPermissions(userId, dto.platformId);

  } catch (error) {
    console.error('updateUserPermissions error:', error);

    if (error.code === 'ER_NO_REFERENCED_ROW_2') {
      throw new BadRequestException('Foreign key constraint failed: check user, platform, or permission IDs');
    }

    throw error instanceof NotFoundException || error instanceof BadRequestException
      ? error
      : new InternalServerErrorException('Failed to update user permissions');
  }
}


// async updateUserPermissions(
//   userId: number,
//   dto: UserPermissionsDto,
// ): Promise<PermissionCheckDto[]> {
//   try {
//     const currentUserId = this.getCurrentUserId();

//     if (!dto.platformId) {
//       // throw new BadRequestException('platformId is required');
//     }

//     // Ensure arrays are defined
//     const grantedIds = dto.grantedPermissionIds ?? [];
//     const deniedIds = dto.deniedPermissionIds ?? [];

//     // Delete existing permissions for this user and platform
//     await this.staffPermissionRepository.delete({
//       userId,
//       platformId: dto.platformId,
//     });

//     const now = new Date();

//     // Insert granted permissions
//     if (grantedIds.length > 0) {
//       const grantedPermissions = grantedIds.map(permissionId => ({
//         userId,
//         permissionId,
//         platformId: dto.platformId,
//         assignedBy: currentUserId ?? undefined, // DB allows null or undefined
//         isGranted: true,
//         assignedAt: now,
//       }));

//       await this.staffPermissionRepository
//         .createQueryBuilder()
//         .insert()
//         .into(StaffPermission)
//         .values(grantedPermissions)
//         .execute();
//     }

//     // Insert denied permissions
//     if (deniedIds.length > 0) {
//       const deniedPermissions = deniedIds.map(permissionId => ({
//         userId,
//         permissionId,
//         platformId: dto.platformId,
//         assignedBy: currentUserId ?? undefined,
//         isGranted: false,
//         assignedAt: now,
//       }));

//       await this.staffPermissionRepository
//         .createQueryBuilder()
//         .insert()
//         .into(StaffPermission)
//         .values(deniedPermissions)
//         .execute();
//     }

//     // Return updated permissions
//     return this.getUserPermissions(userId, dto.platformId);
//   } catch (error) {
//     console.error('updateUserPermissions error:', error);

//     if (error.code === '23503') {
//       // PostgreSQL foreign key violation
//       // throw new BadRequestException('Invalid permissionId or platformId');
//     }

//     throw new InternalServerErrorException('Failed to update user permissions');
//   }
// }


  // async updateUserPermissions(userId: number, dto: UserPermissionsDto): Promise<PermissionCheckDto[]> {
  //   const currentUserId = this.getCurrentUserId();

  //   // Verify user and platform exist (you might want to inject services)

  //   // Delete existing user permissions for this platform
  //   await this.staffPermissionRepository.delete({
  //     userId,
  //     platformId: dto.platformId,
  //   });

  //   // Create granted permissions
  //   if (dto.grantedPermissionIds.length > 0) {
  //     const grantedPermissions = dto.grantedPermissionIds.map(permissionId => ({
  //       userId,
  //       permissionId,
  //       platformId: dto.platformId,
  //       assignedBy: currentUserId ?? undefined, // Convert null to undefined
  //       isGranted: true,
  //       assignedAt: new Date(),
  //     }));

  //     await this.staffPermissionRepository
  //       .createQueryBuilder()
  //       .insert()
  //       .into(StaffPermission)
  //       .values(grantedPermissions)
  //       .execute();
  //   }

  //   // Create denied permissions
  //   if (dto.deniedPermissionIds.length > 0) {
  //     const deniedPermissions = dto.deniedPermissionIds.map(permissionId => ({
  //       userId,
  //       permissionId,
  //       platformId: dto.platformId,
  //       assignedBy: currentUserId ?? undefined, // Convert null to undefined
  //       isGranted: false,
  //       assignedAt: new Date(),
  //     }));

  //     await this.staffPermissionRepository
  //       .createQueryBuilder()
  //       .insert()
  //       .into(StaffPermission)
  //       .values(deniedPermissions)
  //       .execute();
  //   }

  //   return this.getUserPermissions(userId, dto.platformId);
  // }

  // ============== PERMISSION CHECKING ==============

  async checkUserPermission(
    userId: number,
    resource: string,
    action: string,
    platformId?: number,
  ): Promise<boolean> {
    // Find the permission
    const permission = await this.permissionRepository.findOne({
      where: { resource, action },
    });

    if (!permission) {
      return false;
    }

    // Check user's direct permissions first (highest priority)
    const userPermission = await this.staffPermissionRepository.findOne({
      where: {
        userId,
        permissionId: permission.id,
        ...(platformId ? { platformId } : {}),
      },
    });

    if (userPermission) {
      return userPermission.isGranted;
    }

    // Check role-based permissions
    const rolePermission = await this.rolePermissionRepository
      .createQueryBuilder('rp')
      .innerJoin('tbl_staff_roles', 'ur', 'ur.role_id = rp.role_id')
      .where('ur.user_id = :userId', { userId })
      .andWhere('rp.permission_id = :permissionId', { permissionId: permission.id })
      .andWhere(platformId ? 'ur.platform_id = :platformId' : '1=1', { platformId })
      .getOne();

    return !!rolePermission;
  }

  async checkUserPermissions(
    userId: number,
    permissions: { resource: string; action: string }[],
    platformId?: number,
  ): Promise<Record<string, boolean>> {
    const result: Record<string, boolean> = {};

    for (const perm of permissions) {
      const key = `${perm.resource}:${perm.action}`;
      result[key] = await this.checkUserPermission(userId, perm.resource, perm.action, platformId);
    }

    return result;
  }

  private getCurrentUserId(): number | null {
    const user = (this.request as any).user;
    return user?.id || null;
  }
  
  // getUserPlatforms (from tbl_staff_platforms)
  async getUserPlatforms(userId: number): Promise<any[]> {
    const platforms = await this.staffPlatformRepository
      .createQueryBuilder('sp')
      .innerJoin(
        'tbl_platforms',
        'p',
        'p.id = sp.platform_id AND p.deleted_at IS NULL AND p.is_active = 1'
      )
      .where('sp.user_id = :userId', { userId })
      .andWhere('(sp.expires_at IS NULL OR sp.expires_at > NOW())')
      .select([
        'DISTINCT p.id AS id',
        'p.name AS name',
        'p.description AS description',
        'p.is_active AS isActive',
        'p.created_at AS createdAt',
        'p.updated_at AS updatedAt'
      ])
      .getRawMany();

    // Map to proper type (optional)
    return platforms.map(p => ({
      id: Number(p.id),
      name: p.name,
      description: p.description,
      isActive: Boolean(p.isActive),
      createdAt: p.createdAt,
      updatedAt: p.updatedAt,
    }));
  }



  // getUserPlatforms
  // async getUserPlatforms(userId: number): Promise<number[]> {
  //   // Get platforms from user's roles
  //   const rolePlatforms = await this.rolePermissionRepository
  //     .createQueryBuilder()
  //     .select([
  //       'p.id AS id',
  //       'p.uuid AS uuid',
  //       'p.name AS name',
  //       'p.code AS code',
  //       'sp.access_level AS accessLevel',
  //       'sp.expires_at AS expiresAt'
  //     ])
  //     .from('tbl_staff_platforms', 'sp')
  //     .innerJoin('platforms', 'p', 'p.id = sp.platform_id')
  //     .where('sp.user_id = :userId', { userId })
  //     .andWhere('p.is_active = 1')
  //     .andWhere('(sp.expires_at IS NULL OR sp.expires_at > NOW())')
  //     .getRawMany();
      
  //   return rolePlatforms.map(p => p.platformId);
  // }

  // async getUserPlatforms(userId: number) {
  //   return await this.dataSource
  //     .createQueryBuilder()
  //     .select([
  //       'p.id AS id',
  //       'p.uuid AS uuid',
  //       'p.name AS name',
  //       'p.code AS code',
  //       'sp.access_level AS accessLevel',
  //       'sp.expires_at AS expiresAt'
  //     ])
  //     .from('tbl_staff_platforms', 'sp')
  //     .innerJoin('platforms', 'p', 'p.id = sp.platform_id')
  //     .where('sp.user_id = :userId', { userId })
  //     .andWhere('p.is_active = 1')
  //     .andWhere('(sp.expires_at IS NULL OR sp.expires_at > NOW())')
  //     .getRawMany();
  // }

}