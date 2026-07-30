import { Injectable, NotFoundException, BadRequestException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository, IsNull } from 'typeorm';
import { Duration } from '../entities/duration.entity';
import { CreateDurationDto } from './dto/create-duration.dto';
import { UpdateDurationDto } from './dto/update-duration.dto';
import { DurationsQueryDto } from './dto/durations-query.dto';
import { PaginatedResponse } from '../../common/interfaces/paginated-response.interface';

@Injectable()
export class DurationsService {
  constructor(
    @InjectRepository(Duration)
    private readonly durationRepository: Repository<Duration>,
  ) {}

  async findAll(query: DurationsQueryDto): Promise<PaginatedResponse<Duration>> {
    const {
      page = 1,
      limit = 10,
      platformId,
      search,
      isActive,
      sortBy = 'sortOrder',
      sortOrder = 'ASC',
    } = query;

    const skip = (page - 1) * limit;
    const qb = this.durationRepository.createQueryBuilder('duration');

    // Filter by platform
    if (platformId) {
      qb.andWhere('duration.platformId = :platformId', { platformId });
    }

    // Search by display name or description
    if (search) {
      qb.andWhere(
        '(duration.displayName LIKE :search OR duration.description LIKE :search)',
        { search: `%${search}%` },
      );
    }

    // Filter by active status
    if (isActive !== undefined) {
      qb.andWhere('duration.isActive = :isActive', { isActive: isActive ? 1 : 0 });
    }

    // Filter out deleted records
    qb.andWhere('duration.deletedAt IS NULL');

    const total = await qb.getCount();

    const data = await qb
      .orderBy(`duration.${sortBy}`, sortOrder as 'ASC' | 'DESC')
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

  async findOne(id: number, platformId?: number): Promise<Duration> {
    const queryBuilder = this.durationRepository
      .createQueryBuilder('duration')
      .where('duration.id = :id', { id })
      .andWhere('duration.deletedAt IS NULL');

    if (platformId) {
      queryBuilder.andWhere('duration.platformId = :platformId', { platformId });
    }

    const duration = await queryBuilder.getOne();

    if (!duration) {
      throw new NotFoundException(`Duration with ID ${id} not found`);
    }

    return duration;
  }

  async findByDays(days: number, platformId: number): Promise<Duration> {
    const duration = await this.durationRepository
      .createQueryBuilder('duration')
      .where('duration.durationDays = :days', { days })
      .andWhere('duration.platformId = :platformId', { platformId })
      .andWhere('duration.deletedAt IS NULL')
      .getOne();

    if (!duration) {
      throw new NotFoundException(`Duration with ${days} days not found for this platform`);
    }

    return duration;
  }

  async create(createDurationDto: CreateDurationDto): Promise<Duration> {
    // Check for existing duration with same days for this platform
    const existing = await this.durationRepository
      .createQueryBuilder('duration')
      .where('duration.durationDays = :days', { days: createDurationDto.durationDays })
      .andWhere('duration.platformId = :platformId', { platformId: createDurationDto.platformId })
      .andWhere('duration.deletedAt IS NULL')
      .getOne();

    if (existing) {
      throw new BadRequestException(
        `Duration with ${createDurationDto.durationDays} days already exists for this platform`,
      );
    }

    const duration = this.durationRepository.create({
      ...createDurationDto,
      isActive: createDurationDto.isActive ? 1 : 0,
    });

    return this.durationRepository.save(duration);
  }

  async update(id: number, updateDurationDto: UpdateDurationDto): Promise<Duration> {
    const duration = await this.findOne(id);

    // If days are changing, check uniqueness
    if (updateDurationDto.durationDays && updateDurationDto.durationDays !== duration.durationDays) {
      const existing = await this.durationRepository
        .createQueryBuilder('duration')
        .where('duration.durationDays = :days', { days: updateDurationDto.durationDays })
        .andWhere('duration.platformId = :platformId', { platformId: duration.platformId })
        .andWhere('duration.deletedAt IS NULL')
        .andWhere('duration.id != :id', { id })
        .getOne();

      if (existing) {
        throw new BadRequestException(
          `Duration with ${updateDurationDto.durationDays} days already exists for this platform`,
        );
      }
    }

    const updated = this.durationRepository.merge(duration, {
      ...updateDurationDto,
      isActive: updateDurationDto.isActive !== undefined ? (updateDurationDto.isActive ? 1 : 0) : duration.isActive,
    });

    return this.durationRepository.save(updated);
  }

  async remove(id: number): Promise<void> {
    const duration = await this.findOne(id);
    await this.durationRepository.softRemove(duration);
  }
}