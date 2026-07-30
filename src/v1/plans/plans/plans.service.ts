import { Injectable, NotFoundException, BadRequestException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Plan } from '../entities/plan.entity';
import { CreatePlanDto } from './dto/create-plan.dto';
import { UpdatePlanDto } from './dto/update-plan.dto';
import { PlansQueryDto } from './dto/plans-query.dto';
import { PaginatedResponse } from '../../common/interfaces/paginated-response.interface';

@Injectable()
export class PlansService {
  constructor(
    @InjectRepository(Plan)
    private readonly planRepository: Repository<Plan>,
  ) {}

  async findAll(query: PlansQueryDto): Promise<PaginatedResponse<Plan>> {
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
    const qb = this.planRepository.createQueryBuilder('plan');

    // Filter by platform
    if (platformId) {
      qb.andWhere('plan.platformId = :platformId', { platformId });
    }

    // Search by name or slug
    if (search) {
      qb.andWhere(
        '(plan.name LIKE :search OR plan.slug LIKE :search)',
        { search: `%${search}%` },
      );
    }

    // Filter by active status
    if (isActive !== undefined) {
      qb.andWhere('plan.isActive = :isActive', { isActive: isActive ? 1 : 0 });
    }

    // Filter out deleted records
    qb.andWhere('plan.deletedAt IS NULL');

    const total = await qb.getCount();

    const data = await qb
      .orderBy(`plan.${sortBy}`, sortOrder as 'ASC' | 'DESC')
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

  async findOne(id: number, platformId?: number): Promise<Plan> {
    const queryBuilder = this.planRepository
      .createQueryBuilder('plan')
      .where('plan.id = :id', { id })
      .andWhere('plan.deletedAt IS NULL');

    if (platformId) {
      queryBuilder.andWhere('plan.platformId = :platformId', { platformId });
    }

    const plan = await queryBuilder.getOne();

    if (!plan) {
      throw new NotFoundException(`Plan with ID ${id} not found`);
    }

    return plan;
  }

  async findBySlug(slug: string, platformId: number): Promise<Plan> {
    const plan = await this.planRepository
      .createQueryBuilder('plan')
      .where('plan.slug = :slug', { slug })
      .andWhere('plan.platformId = :platformId', { platformId })
      .andWhere('plan.deletedAt IS NULL')
      .getOne();

    if (!plan) {
      throw new NotFoundException(`Plan with slug ${slug} not found`);
    }

    return plan;
  }

  async create(createPlanDto: CreatePlanDto): Promise<Plan> {
    // Check for existing plan with same slug and platform
    const existing = await this.planRepository
      .createQueryBuilder('plan')
      .where('plan.slug = :slug', { slug: createPlanDto.slug })
      .andWhere('plan.platformId = :platformId', { platformId: createPlanDto.platformId })
      .andWhere('plan.deletedAt IS NULL')
      .getOne();

    if (existing) {
      throw new BadRequestException(
        `Plan with slug ${createPlanDto.slug} already exists for this platform`,
      );
    }

    const plan = this.planRepository.create({
      ...createPlanDto,
      isActive: createPlanDto.isActive ? 1 : 0,
    });

    return this.planRepository.save(plan);
  }

  async update(id: number, updatePlanDto: UpdatePlanDto): Promise<Plan> {
    const plan = await this.findOne(id);

    // If slug is changing, check uniqueness
    if (updatePlanDto.slug && updatePlanDto.slug !== plan.slug) {
      const existing = await this.planRepository
        .createQueryBuilder('plan')
        .where('plan.slug = :slug', { slug: updatePlanDto.slug })
        .andWhere('plan.platformId = :platformId', { platformId: plan.platformId })
        .andWhere('plan.deletedAt IS NULL')
        .andWhere('plan.id != :id', { id })
        .getOne();

      if (existing) {
        throw new BadRequestException(
          `Plan with slug ${updatePlanDto.slug} already exists for this platform`,
        );
      }
    }

    const updated = this.planRepository.merge(plan, {
      ...updatePlanDto,
      isActive: updatePlanDto.isActive !== undefined ? (updatePlanDto.isActive ? 1 : 0) : plan.isActive,
    });

    return this.planRepository.save(updated);
  }

  async remove(id: number): Promise<void> {
    const plan = await this.findOne(id);
    await this.planRepository.softRemove(plan);
  }
}