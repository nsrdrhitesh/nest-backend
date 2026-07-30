import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository, Like } from 'typeorm';
import { DomainSeoCode } from './entities/domain-seo-codes.entity';
import { CreateDomainSeoCodeDto } from './dto/create-domain-seo-codes.dto';
import { UpdateDomainSeoCodeDto } from './dto/update-domain-seo-codes.dto';
import { DomainSeoCodesQueryDto } from './dto/domain-seo-codes-query.dto';
import { PaginatedResponse } from '../../common/interfaces/paginated-response.interface';

@Injectable()
export class DomainSeoCodesService {
  constructor(
    @InjectRepository(DomainSeoCode)
    private readonly repo: Repository<DomainSeoCode>,
  ) {}

  async create(dto: CreateDomainSeoCodeDto): Promise<DomainSeoCode> {
    const entity = this.repo.create(dto);
    return this.repo.save(entity);
  }

  async findAll(
    p_id,
    query: DomainSeoCodesQueryDto,
  ): Promise<PaginatedResponse<DomainSeoCode>> {
    const { page = 1, limit = 10, search } = query;

    const qb = this.repo.createQueryBuilder('code');

    if (search?.trim()) {
      qb.andWhere('code.accountCode LIKE :search', { search: `%${search.trim()}%` });
    }

    const parsedPId = parseInt(p_id, 10);

    if (parsedPId !== 0) {
      qb.andWhere(
        'code.platform_id = :parentId',
        { parentId: parsedPId }
      );
    }

    const [data, total] = await qb
      .orderBy('code.createdAt', 'DESC')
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

  async findOne(id: number): Promise<DomainSeoCode> {
    const entity = await this.repo.findOneBy({ id });
    if (!entity) {
      throw new NotFoundException(`Domain SEO code with ID ${id} not found`);
    }
    return entity;
  }

  async update(id: number, dto: UpdateDomainSeoCodeDto): Promise<DomainSeoCode> {
    const entity = await this.findOne(id); // throws if not found
    Object.assign(entity, dto);
    return this.repo.save(entity);
  }

  async remove(id: number): Promise<void> {
    const entity = await this.findOne(id); // throws if not found
    await this.repo.remove(entity);
  }
}