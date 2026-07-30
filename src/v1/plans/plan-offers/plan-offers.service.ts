import { Injectable, NotFoundException, BadRequestException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { PlanOffer } from '../entities/plan-offer.entity';
import { CreatePlanOfferDto } from './dto/create-plan-offer.dto';
import { UpdatePlanOfferDto } from './dto/update-plan-offer.dto';
import { PlanOffersQueryDto } from './dto/plan-offers-query.dto';
import { PaginatedResponse } from '../../common/interfaces/paginated-response.interface';

@Injectable()
export class PlanOffersService {
  constructor(
    @InjectRepository(PlanOffer)
    private readonly planOfferRepository: Repository<PlanOffer>,
  ) {}

  async findAll(query: PlanOffersQueryDto): Promise<PaginatedResponse<PlanOffer>> {
    const {
      page = 1,
      limit = 10,
      platformId,
      planId,
      search,
      isActive,
      discountType,
      conflictHandleDiscount,
      sortBy = 'createdAt',
      sortOrder = 'DESC',
    } = query;

    const skip = (page - 1) * limit;
    const qb = this.planOfferRepository.createQueryBuilder('offer');

    // Filter by platform
    if (platformId) {
      qb.andWhere('offer.platformId = :platformId', { platformId });
    }

    // Filter by plan
    if (planId) {
      qb.andWhere('offer.planId = :planId', { planId });
    }

    // Search by name
    if (search) {
      qb.andWhere('offer.name LIKE :search', { search: `%${search}%` });
    }

    // Filter by active status
    if (isActive !== undefined) {
      qb.andWhere('offer.isActive = :isActive', { isActive: isActive ? 1 : 0 });
    }

    // Filter by discount type
    if (discountType) {
      qb.andWhere('offer.discountType = :discountType', { discountType });
    }

    // Filter by conflict handle
    if (conflictHandleDiscount) {
      qb.andWhere('offer.conflictHandleDiscount = :conflictHandleDiscount', { conflictHandleDiscount });
    }

    // Filter out deleted records
    qb.andWhere('offer.deletedAt IS NULL');

    const total = await qb.getCount();

    const data = await qb
      .orderBy(`offer.${sortBy}`, sortOrder as 'ASC' | 'DESC')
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

  async findOne(id: number, platformId?: number, planId?: number): Promise<PlanOffer> {
    const queryBuilder = this.planOfferRepository
      .createQueryBuilder('offer')
      .where('offer.id = :id', { id })
      .andWhere('offer.deletedAt IS NULL');

    if (platformId) {
      queryBuilder.andWhere('offer.platformId = :platformId', { platformId });
    }

    if (planId) {
      queryBuilder.andWhere('offer.planId = :planId', { planId });
    }

    const offer = await queryBuilder.getOne();

    if (!offer) {
      throw new NotFoundException(`Plan offer with ID ${id} not found`);
    }

    return offer;
  }

  async create(createPlanOfferDto: CreatePlanOfferDto): Promise<PlanOffer> {
    const offer = this.planOfferRepository.create({
      ...createPlanOfferDto,
      isActive: createPlanOfferDto.isActive ? 1 : 0,
    });
    return this.planOfferRepository.save(offer);
  }

  async update(id: number, updatePlanOfferDto: UpdatePlanOfferDto): Promise<PlanOffer> {
    const offer = await this.findOne(id);
    const updated = this.planOfferRepository.merge(offer, {
      ...updatePlanOfferDto,
      isActive: updatePlanOfferDto.isActive !== undefined ? (updatePlanOfferDto.isActive ? 1 : 0) : offer.isActive,
    });
    return this.planOfferRepository.save(updated);
  }

  async remove(id: number): Promise<void> {
    const offer = await this.findOne(id);
    await this.planOfferRepository.softRemove(offer);
  }
}