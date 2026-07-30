import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Like, Repository } from 'typeorm';
import { DomainSocialAccount } from './entities/domain-social-accounts.entity';
import { CreateDomainSocialAccountDto } from './dto/create-domain-social-accounts.dto';
import { UpdateDomainSocialAccountDto } from './dto/update-domain-social-accounts.dto';
import { DomainSocialAccountQueryDto } from './dto/domain-social-accounts-query.dto';
import { PaginatedResponse } from '../../common/interfaces/paginated-response.interface';

@Injectable()
export class DomainSocialAccountsService {
  constructor(
    @InjectRepository(DomainSocialAccount)
    private readonly repo: Repository<DomainSocialAccount>,
  ) {}

  async create(dto: CreateDomainSocialAccountDto): Promise<DomainSocialAccount> {
    const entity = this.repo.create(dto);
    return this.repo.save(entity);
  }

  async findAll(
    p_id,
    query: DomainSocialAccountQueryDto,
  ): Promise<PaginatedResponse<DomainSocialAccount>> {
    const { page = 1, limit = 10, search, platform_id } = query;

    const qb = this.repo.createQueryBuilder('dsa');

    if (search) {
      qb.andWhere('dsa.account_url LIKE :search', { search: `%${search}%` });
    }

    if (platform_id) {
      qb.andWhere('dsa.platform_id = :platform_id', { platform_id });
    }

    const parsedPId = parseInt(p_id, 10);

    if (parsedPId !== 0) {
      qb.andWhere(
        'dsa.platform_id = :parentId',
        { parentId: parsedPId }
      );
    }

    qb.orderBy('dsa.display_order', 'ASC').addOrderBy('dsa.id', 'DESC');

    const [data, total] = await qb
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

  async findOne(id: number): Promise<DomainSocialAccount> {
    const entity = await this.repo.findOneBy({ id });
    if (!entity) {
      throw new NotFoundException(`Social account with ID ${id} not found`);
    }
    return entity;
  }

  async update(
    id: number,
    dto: UpdateDomainSocialAccountDto,
  ): Promise<DomainSocialAccount> {
    const entity = await this.findOne(id); // will throw if not found

    Object.assign(entity, dto);
    return this.repo.save(entity);
  }

  async remove(id: number): Promise<void> {
    const entity = await this.findOne(id);
    await this.repo.remove(entity);
  }
}