import { Injectable, NotFoundException, BadRequestException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Platform } from './entities/platform.entity';
import { CreatePlatformDto } from './dto/create-platform.dto';
import { UpdatePlatformDto } from './dto/update-platform.dto';
import { PlatformQueryDto } from './dto/platforms-query.dto';
import { PaginatedResponse } from './interfaces/paginated-response.interface';
import { v4 as uuidv4 } from 'uuid';

@Injectable()
export class PlatformsService {
  constructor(
    @InjectRepository(Platform)
    private readonly platformRepository: Repository<Platform>,
  ) {}

  // FIND ALL (PAGINATED)
  async findAll(
    query: PlatformQueryDto,
  ): Promise<PaginatedResponse<Platform>> {
    const {
      page = 1,
      limit = 10,
      search,
      isActive,
      sortBy = 'created_at',
      sortOrder = 'DESC',
    } = query;

    const skip = (page - 1) * limit;

    const qb = this.platformRepository.createQueryBuilder('platform');

    // Search by name or code
    if (search) {
      qb.andWhere(
        '(platform.name LIKE :search OR platform.code LIKE :search)',
        { search: `%${search}%` },
      );
    }

    // Filter by active status
    if (isActive !== undefined) {
      qb.andWhere('platform.is_active = :isActive', { isActive });
    }

    const total = await qb.getCount();

    const data = await qb
      .orderBy(`platform.${sortBy}`, sortOrder as 'ASC' | 'DESC')
      .skip(skip)
      .take(limit)
      .getMany();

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

  // FIND ONE BY ID
  async findOne(id: number): Promise<Platform> {
    const platform = await this.platformRepository.findOne({
      where: { id },
    });

    if (!platform) {
      throw new NotFoundException(`Platform with ID ${id} not found`);
    }

    return platform;
  }

  // CREATE
  async create(createPlatformDto: CreatePlatformDto): Promise<Platform> {
    // Ensure unique code
    const existing = await this.platformRepository.findOne({
      where: { code: createPlatformDto.code },
    });

    if (existing) {
      throw new BadRequestException(
        `Platform with code ${createPlatformDto.code} already exists`,
      );
    }

    const platform = this.platformRepository.create({
      uuid: uuidv4(),
      name: createPlatformDto.name,
      code: createPlatformDto.code,
      description: createPlatformDto.description,
      isActive: createPlatformDto.is_active,
      religionIds: createPlatformDto.religion_ids || [],
      casteIds: createPlatformDto.caste_ids || [],
      countryIds: createPlatformDto.country_ids || [],
      stateIds: createPlatformDto.state_ids || [],
      motherTongueIds: createPlatformDto.mother_tongue_ids || [],
    });

    return this.platformRepository.save(platform);
  }

  // UPDATE
  async update(id: number, updatePlatformDto: UpdatePlatformDto): Promise<Platform> {
    const platform = await this.findOne(id);

    // If code is changing, ensure uniqueness
    if (updatePlatformDto.code && updatePlatformDto.code !== platform.code) {
      const existing = await this.platformRepository.findOne({
        where: { code: updatePlatformDto.code },
      });

      if (existing && existing.id !== id) {
        throw new BadRequestException(
          `Platform with code ${updatePlatformDto.code} already exists`,
        );
      }
    }

    // Update fields
    if (updatePlatformDto.name !== undefined) platform.name = updatePlatformDto.name;
    if (updatePlatformDto.code !== undefined && updatePlatformDto.code !== platform.code) platform.code = updatePlatformDto.code;
    if (updatePlatformDto.description !== undefined) platform.description = updatePlatformDto.description;
    if (updatePlatformDto.is_active !== undefined) platform.isActive = updatePlatformDto.is_active;
    if (updatePlatformDto.religion_ids !== undefined) platform.religionIds = updatePlatformDto.religion_ids;
    if (updatePlatformDto.caste_ids !== undefined) platform.casteIds = updatePlatformDto.caste_ids;
    if (updatePlatformDto.country_ids !== undefined) platform.countryIds = updatePlatformDto.country_ids;
    if (updatePlatformDto.state_ids !== undefined) platform.stateIds = updatePlatformDto.state_ids;
    if (updatePlatformDto.mother_tongue_ids !== undefined) platform.motherTongueIds = updatePlatformDto.mother_tongue_ids;

    return this.platformRepository.save(platform);
  }

  // SOFT DELETE
  async remove(id: number): Promise<void> {
    const entity = await this.findOne(id);
    await this.platformRepository.remove(entity);
  }

  // FIND BY CODE
  async findByCode(code: string): Promise<Platform> {
    const platform = await this.platformRepository.findOne({
      where: { code },
    });

    if (!platform) {
      throw new NotFoundException(
        `Platform with code ${code} not found`,
      );
    }

    return platform;
  }
}