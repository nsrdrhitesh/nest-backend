// member-conditions.service.ts

import {
  Injectable,
  NotFoundException,
  BadRequestException,
  Logger,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository, Brackets } from 'typeorm';
import { MemberCondition } from '../entities/member-condition.entity';
import { CreateMemberConditionDto } from './dto/create-member-condition.dto';
import { UpdateMemberConditionDto } from './dto/update-member-condition.dto';
import { MemberConditionsQueryDto } from './dto/member-conditions-query.dto';
import { PaginatedResponse } from '../../common/interfaces/paginated-response.interface';

@Injectable()
export class MemberConditionsService {
  private readonly logger = new Logger(MemberConditionsService.name);

  constructor(
    @InjectRepository(MemberCondition)
    private readonly repo: Repository<MemberCondition>,
  ) {}

  async create(dto: CreateMemberConditionDto): Promise<MemberCondition> {
    try {
      const existing = await this.repo.findOne({
        where: {
          platformId: dto.platformId,
          name: dto.name,
        },
      });

      if (existing) {
        throw new BadRequestException(
          `Member condition with name "${dto.name}" already exists for this platform`,
        );
      }

      if (
        dto.memberAgeMin > 0 &&
        dto.memberAgeMax > 0 &&
        dto.memberAgeMin > dto.memberAgeMax
      ) {
        throw new BadRequestException(
          'Minimum age cannot be greater than maximum age',
        );
      }

      if (
        dto.approveFromDate &&
        dto.approveToDate &&
        new Date(dto.approveFromDate) > new Date(dto.approveToDate)
      ) {
        throw new BadRequestException(
          'Approval from date must be before to date',
        );
      }

      if (
        dto.memberFromDate &&
        dto.memberToDate &&
        new Date(dto.memberFromDate) > new Date(dto.memberToDate)
      ) {
        throw new BadRequestException(
          'Member from date must be before to date',
        );
      }

      const entity = this.repo.create(dto);
      return await this.repo.save(entity);
    } catch (error) {
      this.logger.error(`Error creating member condition: ${error.message}`);
      throw error;
    }
  }

  async findAll(
    platformId: number,
    query: MemberConditionsQueryDto,
  ): Promise<PaginatedResponse<MemberCondition>> {
    const {
      page = 1,
      limit = 10,
      search,
      sortOrder = 'desc',
      sortBy = 'createdAt',
    } = query;

    const qb = this.repo.createQueryBuilder('condition');

    qb.where('condition.platformId = :platformId', { platformId });

    if (search?.trim()) {
      qb.andWhere(
        new Brackets((qb) => {
          qb.where('condition.name LIKE :search', {
            search: `%${search.trim()}%`,
          });
        }),
      );
    }

    const [data, total] = await qb
      .orderBy(
        `condition.${sortBy}`,
        sortOrder.toUpperCase() as 'ASC' | 'DESC',
      )
      .skip((page - 1) * limit)
      .take(limit)
      .getManyAndCount();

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

  // ✅ FIX: include platformId validation
  async findOne(platformId: number, id: number): Promise<MemberCondition> {
    const entity = await this.repo.findOne({
      where: { id, platformId },
      withDeleted: false,
    });

    if (!entity) {
      throw new NotFoundException(
        `Member condition with ID ${id} not found for this platform`,
      );
    }

    return entity;
  }

  async update(
    id: number,
    dto: UpdateMemberConditionDto,
  ): Promise<MemberCondition> {
    try {
      const entity = await this.repo.findOne({ where: { id } });

      if (!entity) {
        throw new NotFoundException(
          `Member condition with ID ${id} not found`,
        );
      }

      if (dto.name && dto.name !== entity.name) {
        const existing = await this.repo.findOne({
          where: {
            platformId: entity.platformId,
            name: dto.name,
          },
        });

        if (existing && existing.id !== id) {
          throw new BadRequestException(
            `Member condition with name "${dto.name}" already exists for this platform`,
          );
        }
      }

      if (
        dto.memberAgeMin !== undefined &&
        dto.memberAgeMax !== undefined &&
        dto.memberAgeMin > 0 &&
        dto.memberAgeMax > 0 &&
        dto.memberAgeMin > dto.memberAgeMax
      ) {
        throw new BadRequestException(
          'Minimum age cannot be greater than maximum age',
        );
      }

      if (
        dto.approveFromDate &&
        dto.approveToDate &&
        new Date(dto.approveFromDate) > new Date(dto.approveToDate)
      ) {
        throw new BadRequestException(
          'Approval from date must be before to date',
        );
      }

      if (
        dto.memberFromDate &&
        dto.memberToDate &&
        new Date(dto.memberFromDate) > new Date(dto.memberToDate)
      ) {
        throw new BadRequestException(
          'Member from date must be before to date',
        );
      }

      Object.assign(entity, dto);
      return await this.repo.save(entity);
    } catch (error) {
      this.logger.error(
        `Error updating member condition ${id}: ${error.message}`,
      );
      throw error;
    }
  }

  async remove(id: number): Promise<void> {
    try {
      await this.findOneForDelete(id);
      await this.repo.softDelete(id);
    } catch (error) {
      this.logger.error(
        `Error deleting member condition ${id}: ${error.message}`,
      );
      throw error;
    }
  }

  // helper (keeps remove clean)
  private async findOneForDelete(id: number): Promise<MemberCondition> {
    const entity = await this.repo.findOne({ where: { id } });

    if (!entity) {
      throw new NotFoundException(
        `Member condition with ID ${id} not found`,
      );
    }

    return entity;
  }

  // ✅ FIX: separate query builders
  async getStats(platformId: number): Promise<any> {
    const total = await this.repo
      .createQueryBuilder('condition')
      .where('condition.platformId = :platformId', { platformId })
      .getCount();

    const active = await this.repo
      .createQueryBuilder('condition')
      .where('condition.platformId = :platformId', { platformId })
      .andWhere('condition.isActive = :isActive', { isActive: 1 })
      .getCount();

    return { total, active };
  }
}