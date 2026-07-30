import { Injectable, NotFoundException, BadRequestException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { PlanFeature } from '../entities/plan-feature.entity';
import { CreatePlanFeatureDto } from './dto/create-plan-feature.dto';
import { UpdatePlanFeatureDto } from './dto/update-plan-feature.dto';
import { PlanFeaturesQueryDto } from './dto/plan-features-query.dto';
import { PaginatedResponse } from '../../common/interfaces/paginated-response.interface';

@Injectable()
export class PlanFeaturesService {
  constructor(
    @InjectRepository(PlanFeature)
    private readonly planFeatureRepository: Repository<PlanFeature>,
  ) {}

  async findAll(query: PlanFeaturesQueryDto): Promise<PaginatedResponse<PlanFeature>> {
    const {
      page = 1,
      limit = 10,
      platformId,
      planId,
      search,
      status,
      sortBy = 'sortOrder',
      sortOrder = 'ASC',
    } = query;

    const skip = (page - 1) * limit;
    const qb = this.planFeatureRepository.createQueryBuilder('feature');

    // Filter by platform
    if (platformId) {
      qb.andWhere('feature.platformId = :platformId', { platformId });
    }

    // Filter by plan
    if (planId) {
      qb.andWhere('feature.planId = :planId', { planId });
    }

    // Search by name
    if (search) {
      qb.andWhere('feature.name LIKE :search', { search: `%${search}%` });
    }

    // Filter by status
    if (status) {
      qb.andWhere('feature.status = :status', { status });
    }

    // Filter out deleted records
    qb.andWhere('feature.deletedAt IS NULL');

    const total = await qb.getCount();

    const data = await qb
      .orderBy(`feature.${sortBy}`, sortOrder as 'ASC' | 'DESC')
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

  async findOne(id: number, platformId?: number, planId?: number): Promise<PlanFeature> {
    const queryBuilder = this.planFeatureRepository
      .createQueryBuilder('feature')
      .where('feature.id = :id', { id })
      .andWhere('feature.deletedAt IS NULL');

    if (platformId) {
      queryBuilder.andWhere('feature.platformId = :platformId', { platformId });
    }

    if (planId) {
      queryBuilder.andWhere('feature.planId = :planId', { planId });
    }

    const feature = await queryBuilder.getOne();

    if (!feature) {
      throw new NotFoundException(`Plan feature with ID ${id} not found`);
    }

    return feature;
  }

  async create(createPlanFeatureDto: CreatePlanFeatureDto): Promise<PlanFeature> {
    const feature = this.planFeatureRepository.create(createPlanFeatureDto);
    return this.planFeatureRepository.save(feature);
  }

  async update(id: number, updatePlanFeatureDto: UpdatePlanFeatureDto): Promise<PlanFeature> {
    const feature = await this.findOne(id);
    const updated = this.planFeatureRepository.merge(feature, updatePlanFeatureDto);
    return this.planFeatureRepository.save(updated);
  }

  async remove(id: number): Promise<void> {
    const feature = await this.findOne(id);
    await this.planFeatureRepository.softRemove(feature);
  }
}