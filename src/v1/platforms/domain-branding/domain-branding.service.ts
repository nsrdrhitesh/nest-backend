// domain-branding.service.ts
import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Like, Repository } from 'typeorm';
import { DomainBranding } from './entities/domain-branding.entity';
import { CreateDomainBrandingDto } from './dto/create-domain-branding.dto';
import { UpdateDomainBrandingDto } from './dto/update-domain-branding.dto';
import { DomainBrandingQueryDto } from './dto/domain-branding-query.dto';
import { PaginatedResponse } from '../../common/interfaces/paginated-response.interface';

@Injectable()
export class DomainBrandingService {
  constructor(
    @InjectRepository(DomainBranding)
    private readonly repo: Repository<DomainBranding>,
  ) {}

  async create(dto: CreateDomainBrandingDto): Promise<DomainBranding> {
    const entity = this.repo.create(dto);
    return this.repo.save(entity);
  }

  async findAll(p_id, query: DomainBrandingQueryDto): Promise<PaginatedResponse<DomainBranding>> {
    const { page = 1, limit = 10, search } = query;

    const qb = this.repo.createQueryBuilder('branding');

    if (search) {
      qb.andWhere(
        '(branding.site_name LIKE :search OR branding.platform_id = :searchId)',
        {
          search: `%${search}%`,
          searchId: Number.isNaN(Number(search)) ? -1 : Number(search),
        },
      );
    }

    const parsedPId = parseInt(p_id, 10);

    if (parsedPId !== 0) {
      qb.andWhere(
        'branding.platform_id = :parentId',
        { parentId: parsedPId }
      );
    }

    const [data, total] = await qb
      .orderBy('branding.id', 'DESC')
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

  async findOne(id: number): Promise<DomainBranding> {
    const entity = await this.repo.findOneBy({ id });
    if (!entity) {
      throw new NotFoundException(`Domain branding with ID ${id} not found`);
    }
    return entity;
  }

  async update(id: number, dto: UpdateDomainBrandingDto): Promise<DomainBranding> {
    const entity = await this.findOne(id);
    Object.assign(entity, dto);
    return this.repo.save(entity);
  }

  async remove(id: number): Promise<void> {
    const entity = await this.findOne(id);
    await this.repo.remove(entity);
  }
}