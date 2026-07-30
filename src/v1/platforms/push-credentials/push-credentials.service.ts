import { Injectable, NotFoundException, BadRequestException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository, Brackets } from 'typeorm';
import { PushCredential } from './entities/push-credentials.entity';
import { CreatePushCredentialDto } from './dto/create-push-credential.dto';
import { UpdatePushCredentialDto } from './dto/update-push-credential.dto';
import { PushCredentialsQueryDto } from './dto/push-credentials-query.dto';
import { PaginatedResponse } from '../../common/interfaces/paginated-response.interface';

@Injectable()
export class PushCredentialsService {
  constructor(
    @InjectRepository(PushCredential)
    private readonly repo: Repository<PushCredential>,
  ) {}

  async create(dto: CreatePushCredentialDto): Promise<PushCredential> {
    // Check if credential with same name exists for this platform
    const existing = await this.repo.findOne({
      where: {
        platformId: dto.platformId,
        credentialName: dto.credentialName,
      },
    });

    if (existing) {
      throw new BadRequestException(
        `Push credential with name "${dto.credentialName}" already exists for this platform`,
      );
    }

    const entity = this.repo.create(dto);
    return this.repo.save(entity);
  }

  async findAll(
    platformId: string,
    query: PushCredentialsQueryDto,
  ): Promise<PaginatedResponse<PushCredential>> {
    const { page = 1, limit = 10, search } = query;

    const qb = this.repo.createQueryBuilder('cred');

    qb.where('cred.platformId = :platformId', { platformId: parseInt(platformId) });

    if (search?.trim()) {
      qb.andWhere(
        new Brackets((qb) => {
          qb.where('cred.credentialName LIKE :search', { search: `%${search.trim()}%` })
            .orWhere('cred.firebaseProjectId LIKE :search', { search: `%${search.trim()}%` });
        }),
      );
    }

    const [data, total] = await qb
      .orderBy('cred.createdAt', 'DESC')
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

  async findOne(id: number): Promise<PushCredential> {
    const entity = await this.repo.findOne({
      where: { id },
      withDeleted: false,
    });

    if (!entity) {
      throw new NotFoundException(`Push credential with ID ${id} not found`);
    }

    return entity;
  }

  async update(id: number, dto: UpdatePushCredentialDto): Promise<PushCredential> {
    const entity = await this.findOne(id);

    // If updating credential name, check for duplicates
    if (dto.credentialName && dto.credentialName !== entity.credentialName) {
      const existing = await this.repo.findOne({
        where: {
          platformId: entity.platformId,
          credentialName: dto.credentialName,
        },
      });

      if (existing && existing.id !== id) {
        throw new BadRequestException(
          `Push credential with name "${dto.credentialName}" already exists for this platform`,
        );
      }
    }

    Object.assign(entity, dto);
    return this.repo.save(entity);
  }

  async remove(id: number): Promise<void> {
    const entity = await this.findOne(id);
    await this.repo.softDelete(id);
  }
}