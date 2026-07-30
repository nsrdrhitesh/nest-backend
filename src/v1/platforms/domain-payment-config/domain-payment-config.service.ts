// src/v1/platforms/domain-payment-config/domain-payment-config.service.ts
import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Like, Repository } from 'typeorm';
import { DomainPaymentConfig } from './entities/domain-payment-config.entity';
import { CreateDomainPaymentConfigDto } from './dto/create-domain-payment-config.dto';
import { UpdateDomainPaymentConfigDto } from './dto/update-domain-payment-config.dto';
import { DomainPaymentConfigQueryDto } from './dto/domain-payment-config-query.dto';
import { PaginatedResponse } from '../../common/interfaces/paginated-response.interface';

@Injectable()
export class DomainPaymentConfigService {
  constructor(
    @InjectRepository(DomainPaymentConfig)
    private readonly repo: Repository<DomainPaymentConfig>,
  ) {}

  async create(dto: CreateDomainPaymentConfigDto): Promise<DomainPaymentConfig> {
    const entity = this.repo.create(dto);
    return this.repo.save(entity);
  }

  async findAll(
    p_id,
    query: DomainPaymentConfigQueryDto,
  ): Promise<PaginatedResponse<DomainPaymentConfig>> {
    const { page = 1, limit = 10, search, platformId } = query;

    const qb = this.repo.createQueryBuilder('config');

    if (search) {
      qb.andWhere('config.gatewayName LIKE :search', { search: `%${search}%` });
    }

    if (platformId) {
      qb.andWhere('config.platformId = :platformId', { platformId });
    }

    const parsedPId = parseInt(p_id, 10);

    if (parsedPId !== 0) {
      qb.andWhere(
        'config.platform_id = :parentId',
        { parentId: parsedPId }
      );
    }

    const [data, total] = await qb
      .skip((page - 1) * limit)
      .take(limit)
      .orderBy('config.id', 'DESC')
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

  async findOne(id: number): Promise<DomainPaymentConfig> {
    const entity = await this.repo.findOne({ where: { id } });
    if (!entity) {
      throw new NotFoundException(`Payment config with ID ${id} not found`);
    }
    return entity;
  }

  async update(
    id: number,
    dto: UpdateDomainPaymentConfigDto,
  ): Promise<DomainPaymentConfig> {
    const entity = await this.findOne(id); // throws if not found

    Object.assign(entity, dto);

    return this.repo.save(entity);
  }

  async remove(id: number): Promise<void> {
    const entity = await this.findOne(id);
    await this.repo.remove(entity);
  }
}