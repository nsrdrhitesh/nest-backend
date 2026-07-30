import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { OfferCondition } from '../entities/offer-condition.entity';
import { CreateOfferConditionDto } from './dto/create-offer-condition.dto';
import { UpdateOfferConditionDto } from './dto/update-offer-condition.dto';
import { OfferConditionsQueryDto } from './dto/offer-conditions-query.dto';
import { PaginatedResponse } from '../../common/interfaces/paginated-response.interface';
import { DeviceType } from '../entities/device-type.entity';

@Injectable()
export class OfferConditionsService {
  constructor(
    @InjectRepository(OfferCondition)
    private readonly offerConditionRepository: Repository<OfferCondition>,
    @InjectRepository(DeviceType)
    private readonly deviceTypeRepository: Repository<DeviceType>,
  ) {}

  async findAll(query: OfferConditionsQueryDto): Promise<PaginatedResponse<OfferCondition>> {
    const {
      page = 1,
      limit = 10,
      platformId,
      search,
      isActive,
      sortBy = 'conditionShortOrder',
      sortOrder = 'ASC',
    } = query;

    const skip = (page - 1) * limit;
    const qb = this.offerConditionRepository.createQueryBuilder('condition');

    // Filter by platform
    if (platformId) {
      qb.andWhere('condition.platformId = :platformId', { platformId });
    }

    // Search by name
    if (search) {
      qb.andWhere('condition.name LIKE :search', { search: `%${search}%` });
    }

    // Filter by active status
    if (isActive !== undefined) {
      qb.andWhere('condition.isActive = :isActive', { isActive: isActive ? 1 : 0 });
    }

    // Filter out deleted records
    qb.andWhere('condition.deletedAt IS NULL');

    const total = await qb.getCount();

    const data = await qb
      .orderBy(`condition.${sortBy}`, sortOrder as 'ASC' | 'DESC')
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

  async findAllDevieType(query: OfferConditionsQueryDto): Promise<PaginatedResponse<DeviceType>> {
    const {
      page = 1,
      limit = 10,
      platformId,
      search,
      isActive,
      sortBy = 'id',
      sortOrder = 'ASC',
    } = query;

    const skip = (page - 1) * limit;
    const qb = this.deviceTypeRepository.createQueryBuilder('devicetype');

    // Filter by platform
    if (platformId) {
      qb.andWhere('devicetype.platformId = :platformId', { platformId });
    }

    // Search by name
    if (search) {
      qb.andWhere('devicetype.deviceName LIKE :search', { search: `%${search}%` });
    }

    // Filter by active status
    // if (isActive !== undefined) {
    //   qb.andWhere('devicetype.isActive = :isActive', { isActive: isActive ? 1 : 0 });
    // }

    // // Filter out deleted records
    // qb.andWhere('devicetype.deletedAt IS NULL');

    const total = await qb.getCount();

    const data = await qb
      .orderBy(`devicetype.${sortBy}`, sortOrder as 'ASC' | 'DESC')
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

  async findOne(id: number, platformId?: number): Promise<OfferCondition> {
    const queryBuilder = this.offerConditionRepository
      .createQueryBuilder('condition')
      .where('condition.id = :id', { id })
      .andWhere('condition.deletedAt IS NULL');

    if (platformId) {
      queryBuilder.andWhere('condition.platformId = :platformId', { platformId });
    }

    const condition = await queryBuilder.getOne();

    if (!condition) {
      throw new NotFoundException(`Offer condition with ID ${id} not found`);
    }

    return condition;
  }

  // async create(createOfferConditionDto: CreateOfferConditionDto): Promise<OfferCondition> {
  //   const condition = this.offerConditionRepository.create({
  //     ...createOfferConditionDto,
  //     nri: createOfferConditionDto.nri ? 1 : 0,
  //     isActive: createOfferConditionDto.isActive ? 1 : 0,
  //   });
  //   return this.offerConditionRepository.save(condition);
  // }

  // In offer-conditions.service.ts
  async create(createOfferConditionDto: CreateOfferConditionDto): Promise<OfferCondition> {
    // Map DTO fields to entity fields
    const condition = this.offerConditionRepository.create({
      platformId: createOfferConditionDto.platformId,
      name: createOfferConditionDto.name,
      minAge: createOfferConditionDto.minAge,
      maxAge: createOfferConditionDto.maxAge,
      gender: createOfferConditionDto.gender,
      // Map cityIds -> city, stateIds -> state, countryIds -> country
      city: createOfferConditionDto.cityIds,
      state: createOfferConditionDto.stateIds,
      country: createOfferConditionDto.countryIds,
      religionIds: createOfferConditionDto.religionIds,
      casteIds: createOfferConditionDto.casteIds,
      motherTongueIds: createOfferConditionDto.motherTongueIds,
      minAnnualIncome: createOfferConditionDto.minAnnualIncomeId,
      maxAnnualIncome: createOfferConditionDto.maxAnnualIncomeId,
      minWealth: createOfferConditionDto.minWealthId,
      maxWealth: createOfferConditionDto.maxWealthId,
      nri: createOfferConditionDto.nri ? 1 : 0,
      applicablePlanIds: createOfferConditionDto.applicablePlanIds,
      applicableDiscountIds: createOfferConditionDto.applicableDiscountIds,
      applicableDeviceCodes: createOfferConditionDto.applicableDeviceCodes,
      planStartTimeAfterApproval: createOfferConditionDto.planStartTimeAfterApproval,
      planEndTimeAfterApproval: createOfferConditionDto.planEndTimeAfterApproval,
      timespanRegApprovalGt: createOfferConditionDto.timespanRegApprovalGt,
      timespanRegApprovalLt: createOfferConditionDto.timespanRegApprovalLt,
      planStartDate: createOfferConditionDto.planStartDate ? new Date(createOfferConditionDto.planStartDate) : null,
      planEndDate: createOfferConditionDto.planEndDate ? new Date(createOfferConditionDto.planEndDate) : null,
      registrationStartTime: createOfferConditionDto.registrationStartTime,
      registrationEndTime: createOfferConditionDto.registrationEndTime,
      afterApprovalDate: createOfferConditionDto.afterApprovalDate ? new Date(createOfferConditionDto.afterApprovalDate) : null,
      beforeApprovalDate: createOfferConditionDto.beforeApprovalDate ? new Date(createOfferConditionDto.beforeApprovalDate) : null,
      afterRegistrationDate: createOfferConditionDto.afterRegistrationDate ? new Date(createOfferConditionDto.afterRegistrationDate) : null,
      beforeRegistrationDate: createOfferConditionDto.beforeRegistrationDate ? new Date(createOfferConditionDto.beforeRegistrationDate) : null,
      conditionShortOrder: createOfferConditionDto.conditionShortOrder || 0,
      isActive: createOfferConditionDto.isActive ? 1 : 0,
    });

    return this.offerConditionRepository.save(condition);
  }

  async update(id: number, updateOfferConditionDto: UpdateOfferConditionDto): Promise<OfferCondition> {
    const condition = await this.findOne(id);
    const updated = this.offerConditionRepository.merge(condition, {
      ...updateOfferConditionDto,
      nri: updateOfferConditionDto.nri !== undefined ? (updateOfferConditionDto.nri ? 1 : 0) : condition.nri,
      isActive: updateOfferConditionDto.isActive !== undefined ? (updateOfferConditionDto.isActive ? 1 : 0) : condition.isActive,
    });
    return this.offerConditionRepository.save(updated);
  }

  async remove(id: number): Promise<void> {
    const condition = await this.findOne(id);
    await this.offerConditionRepository.softRemove(condition);
  }
}