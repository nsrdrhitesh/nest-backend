import { Injectable, NotFoundException, ConflictException, InternalServerErrorException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository, Like } from 'typeorm';
import { v4 as uuidv4 } from 'uuid';
import { Role } from './entities/role.entity';
import { CreateRoleDto } from './dto/create-role.dto';
import { UpdateRoleDto } from './dto/update-role.dto';
import { RoleResponseDto } from './dto/role-response.dto';
import { RoleQueryDto } from './dto/role-query.dto';
import { plainToInstance } from 'class-transformer';
import { PaginatedResponse } from '../common/interfaces/paginated-response.interface';

@Injectable()
export class RolesService {
  constructor(
    @InjectRepository(Role)
    private roleRepository: Repository<Role>,
  ) {}

// roles.service.ts

// roles.service.ts

// roles.service.ts
// ✅ Use entity property names (camelCase), NOT DB column names

// async create(createRoleDto: CreateRoleDto): Promise<RoleResponseDto> {
//   const existingRole = await this.roleRepository.findOne({
//     where: { slug: createRoleDto.slug },
//   });
  
//   if (existingRole) {
//     console.log('Conflict triggered BEFORE save');
//     throw new ConflictException('Role with this slug already exists 001');
//   }
  
//   const role = this.roleRepository.create({
//     uuid: uuidv4(),
//     name: createRoleDto.name,
//     slug: createRoleDto.slug,
//     description: createRoleDto.description,
//     isSystem: createRoleDto.is_system ?? 0, // 👈 FIXED (camelCase)
//   });
  
//   try {
//     // throw new ConflictException('Role with this slug already exists 0');
//     console.log('Saving role...');
//     const savedRole = await this.roleRepository.save(role);
//     console.log('Saved role:', savedRole);
//     return plainToInstance(
//       RoleResponseDto,
//       savedRole,
//       { excludeExtraneousValues: true },
//     );
//   } catch (error: any) {
//     if (error.code === 'ER_DUP_ENTRY') {
//       throw new ConflictException('Role with this slug already exists 002');
//     }
//     throw new InternalServerErrorException(error.message);
//   }
// }

async create(createRoleDto: CreateRoleDto): Promise<RoleResponseDto> {
  console.log('Incoming DTO:', createRoleDto);

  const normalizedSlug = createRoleDto.slug?.trim().toLowerCase();
  console.log('Normalized slug:', normalizedSlug);

  const existingRole = await this.roleRepository.findOne({
    where: { slug: normalizedSlug },
  });

  console.log('Existing role:', existingRole);

  if (existingRole) {
    console.log('Conflict triggered BEFORE save');
    throw new ConflictException('Role with this slug already exists');
  }

  const role = this.roleRepository.create({
    uuid: uuidv4(),
    name: createRoleDto.name,
    slug: normalizedSlug,
    description: createRoleDto.description,
    isSystem: createRoleDto.is_system ?? 0,
  });

  console.log('Saving role...');

  const savedRole = await this.roleRepository.save(role);

  console.log('Saved role:', savedRole);

  return plainToInstance(RoleResponseDto, savedRole, {
    excludeExtraneousValues: true,
  });
}



  async findAll(query: RoleQueryDto): Promise<PaginatedResponse<RoleResponseDto>> {
    const {
      page = 1,
      limit = 10,
      search,
      sortBy = 'createdAt',
      sortOrder = 'DESC',
    } = query;

    const skip = (page - 1) * limit;

    // Build query
    const qb = this.roleRepository.createQueryBuilder('role');

    // Apply search if provided
    if (search) {
      qb.where(
        '(role.name LIKE :search OR role.slug LIKE :search OR role.description LIKE :search)',
        { search: `%${search}%` },
      );
    }

    // Get total count
    const total = await qb.getCount();

    // Get paginated data
    const roles = await qb
      .orderBy(`role.${sortBy}`, sortOrder)
      .skip(skip)
      .take(limit)
      .getMany();

    // Transform to DTO
    const data = plainToInstance(RoleResponseDto, roles, {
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

  async findOne(id: number): Promise<RoleResponseDto> {
    const role = await this.roleRepository.findOne({
      where: { id },
    });

    if (!role) {
      throw new NotFoundException(`Role with ID ${id} not found`);
    }

    return plainToInstance(RoleResponseDto, role, {
      excludeExtraneousValues: true,
    });
  }

  async update(id: number, updateRoleDto: UpdateRoleDto): Promise<RoleResponseDto> {
    const role = await this.roleRepository.findOne({
      where: { id },
    });

    if (!role) {
      throw new NotFoundException(`Role with ID ${id} not found`);
    }

    // Check if slug is being changed and if it already exists
    if (updateRoleDto.slug && updateRoleDto.slug !== role.slug) {
      const existingRole = await this.roleRepository.findOne({
        where: { slug: updateRoleDto.slug },
      });

      if (existingRole) {
        throw new ConflictException('Slug already exists');
      }
    }

    Object.assign(role, updateRoleDto);
    const updatedRole = await this.roleRepository.save(role);

    return plainToInstance(RoleResponseDto, updatedRole, {
      excludeExtraneousValues: true,
    });
  }

  async remove(id: number): Promise<void> {
    const role = await this.roleRepository.findOne({
      where: { id },
    });

    if (!role) {
      throw new NotFoundException(`Role with ID ${id} not found`);
    }

    // Prevent deletion of system roles
    if (role.isSystem) {
      throw new ConflictException('Cannot delete system role');
    }

    await this.roleRepository.remove(role);
  }

  async findBySlug(slug: string): Promise<RoleResponseDto | null> {
    const role = await this.roleRepository.findOne({
      where: { slug },
    });

    if (!role) return null;

    return plainToInstance(RoleResponseDto, role, {
      excludeExtraneousValues: true,
    });
  }
}