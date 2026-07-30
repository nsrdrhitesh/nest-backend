import {
  Injectable,
  NotFoundException,
  BadRequestException,
  Logger,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository, Brackets } from 'typeorm';
import { PushNotification } from '../entities/push-notification.entity';
import { CreatePushNotificationDto } from './dto/create-push-notification.dto';
import { UpdatePushNotificationDto } from './dto/update-push-notification.dto';
import { PushNotificationsQueryDto } from './dto/push-notifications-query.dto';
import { PaginatedResponse } from '../../common/interfaces/paginated-response.interface';

@Injectable()
export class PushNotificationsService {
  private readonly logger = new Logger(PushNotificationsService.name);

  constructor(
    @InjectRepository(PushNotification)
    private readonly repo: Repository<PushNotification>,
  ) {}

  async create(dto: CreatePushNotificationDto): Promise<PushNotification> {
    try {
      const existing = await this.repo.findOne({
        where: {
          platformId: dto.platformId,
          name: dto.name,
        },
      });

      if (existing) {
        throw new BadRequestException(
          `Push notification with name "${dto.name}" already exists for this platform`,
        );
      }

      await this.validateRelations(dto);

      const entity = this.repo.create(dto);
      return await this.repo.save(entity);
    } catch (error) {
      this.logger.error(`Create failed: ${error.message}`, error.stack);
      throw error;
    }
  }

  async findAll(
    platformId: number,
    query: PushNotificationsQueryDto,
  ): Promise<PaginatedResponse<PushNotification>> {
    const {
      page = 1,
      limit = 10,
      search,
      sortOrder = 'desc',
      sortBy = 'createdAt',
    } = query;

    const allowedSortFields = ['createdAt', 'name', 'title', 'isActive'];
    const sortField = allowedSortFields.includes(sortBy)
      ? sortBy
      : 'createdAt';

    const qb = this.repo.createQueryBuilder('notification');

    qb.where('notification.platformId = :platformId', { platformId })
      .andWhere('notification.deletedAt IS NULL');

    if (search?.trim()) {
      qb.andWhere(
        new Brackets((qb) => {
          qb.where('notification.name LIKE :search', {
            search: `%${search.trim()}%`,
          }).orWhere('notification.title LIKE :search', {
            search: `%${search.trim()}%`,
          });
        }),
      );
    }

    const [data, total] = await qb
      .orderBy(`notification.${sortField}`, sortOrder.toUpperCase() as 'ASC' | 'DESC')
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

  async findOne(id: number): Promise<PushNotification> {
    const entity = await this.repo.findOne({
      where: { id },
    });

    if (!entity) {
      throw new NotFoundException(
        `Push notification with ID ${id} not found`,
      );
    }

    return entity;
  }

  async update(
    id: number,
    dto: UpdatePushNotificationDto,
  ): Promise<PushNotification> {
    try {
      const entity = await this.findOne(id);

      if (dto.name && dto.name !== entity.name) {
        const existing = await this.repo.findOne({
          where: {
            platformId: entity.platformId,
            name: dto.name,
          },
        });

        if (existing && existing.id !== id) {
          throw new BadRequestException(
            `Push notification with name "${dto.name}" already exists for this platform`,
          );
        }
      }

      if (dto.schedulerId || dto.conditionId || dto.routeId) {
        await this.validateRelations(dto as CreatePushNotificationDto);
      }

      Object.assign(entity, dto);
      return await this.repo.save(entity);
    } catch (error) {
      this.logger.error(
        `Update failed for ID ${id}: ${error.message}`,
        error.stack,
      );
      throw error;
    }
  }

  async remove(id: number): Promise<void> {
    try {
      await this.findOne(id);
      await this.repo.softDelete(id);
    } catch (error) {
      this.logger.error(
        `Delete failed for ID ${id}: ${error.message}`,
        error.stack,
      );
      throw error;
    }
  }

  async getStats(platformId: number): Promise<{ total: number; active: number }> {
    const total = await this.repo
      .createQueryBuilder('notification')
      .where('notification.platformId = :platformId', { platformId })
      .andWhere('notification.deletedAt IS NULL')
      .getCount();

    const active = await this.repo
      .createQueryBuilder('notification')
      .where('notification.platformId = :platformId', { platformId })
      .andWhere('notification.isActive = :isActive', { isActive: 1 })
      .andWhere('notification.deletedAt IS NULL')
      .getCount();

    return { total, active };
  }

  private async validateRelations(
    dto: CreatePushNotificationDto,
  ): Promise<void> {
    // TODO: Replace with actual repository checks

    if (dto.schedulerId && isNaN(dto.schedulerId)) {
      throw new BadRequestException('Invalid schedulerId');
    }

    if (dto.conditionId && isNaN(dto.conditionId)) {
      throw new BadRequestException('Invalid conditionId');
    }

    if (dto.routeId && isNaN(dto.routeId)) {
      throw new BadRequestException('Invalid routeId');
    }
  }
}