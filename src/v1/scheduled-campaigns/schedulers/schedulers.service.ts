import { Injectable, NotFoundException, BadRequestException, Logger } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository, Brackets, FindOptionsWhere } from 'typeorm';
import { Scheduler } from '../entities/scheduler.entity';
import { CreateSchedulerDto } from './dto/create-schedulers.dto';
import { UpdateSchedulerDto } from './dto/update-schedulers.dto';
import { SchedulersQueryDto } from './dto/schedulers-query.dto';
import { PaginatedResponse } from '../../common/interfaces/paginated-response.interface';

@Injectable()
export class SchedulersService {
  private readonly logger = new Logger(SchedulersService.name);

  constructor(
    @InjectRepository(Scheduler)
    private readonly repo: Repository<Scheduler>,
  ) {}

  async create(dto: CreateSchedulerDto): Promise<Scheduler> {
    try {
      // Validate scheduling logic
      this.validateSchedulingLogic(dto);

      // Check for duplicate name
      const existing = await this.repo.findOne({
        where: {
          platformId: dto.platformId,
          name: dto.name,
        },
      });

      if (existing) {
        throw new BadRequestException(
          `Scheduler with name "${dto.name}" already exists for this platform`,
        );
      }

      const entity = this.repo.create(dto);
      return await this.repo.save(entity);
    } catch (error) {
      this.logger.error(`Error creating scheduler: ${error.message}`);
      throw error;
    }
  }

  async findAll(
    platformId: string,
    query: SchedulersQueryDto,
  ): Promise<PaginatedResponse<Scheduler>> {
    const { page = 1, limit = 10, search, sortOrder = 'desc', sortBy = 'createdAt' } = query;

    const qb = this.repo.createQueryBuilder('scheduler');

    qb.where('scheduler.platformId = :platformId', { platformId: parseInt(platformId) });

    if (search?.trim()) {
      qb.andWhere(
        new Brackets((qb) => {
          qb.where('scheduler.name LIKE :search', { search: `%${search.trim()}%` });
        }),
      );
    }

    const [data, total] = await qb
      .orderBy(`scheduler.${sortBy}`, sortOrder.toUpperCase() as 'ASC' | 'DESC')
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

  async findOne(id: number): Promise<Scheduler> {
    const entity = await this.repo.findOne({
      where: { id },
      withDeleted: false,
    });

    if (!entity) {
      throw new NotFoundException(`Scheduler with ID ${id} not found`);
    }

    return entity;
  }

  async update(id: number, dto: UpdateSchedulerDto): Promise<Scheduler> {
    try {
      const entity = await this.findOne(id);

      // Validate scheduling logic if any scheduling fields are being updated
      if (this.hasSchedulingFields(dto)) {
        this.validateSchedulingLogic({ ...entity, ...dto } as CreateSchedulerDto);
      }

      // Check for duplicate name if name is being changed
      if (dto.name && dto.name !== entity.name) {
        const existing = await this.repo.findOne({
          where: {
            platformId: entity.platformId,
            name: dto.name,
          },
        });

        if (existing && existing.id !== id) {
          throw new BadRequestException(
            `Scheduler with name "${dto.name}" already exists for this platform`,
          );
        }
      }

      Object.assign(entity, dto);
      return await this.repo.save(entity);
    } catch (error) {
      this.logger.error(`Error updating scheduler ${id}: ${error.message}`);
      throw error;
    }
  }

  async remove(id: number): Promise<void> {
    try {
      const entity = await this.findOne(id);
      
      // Check if scheduler is being used in any campaigns
      // This is a placeholder - you can add actual checks for WhatsApp messages or push notifications
      await this.repo.softDelete(id);
    } catch (error) {
      this.logger.error(`Error deleting scheduler ${id}: ${error.message}`);
      throw error;
    }
  }

  async getStats(platformId: string): Promise<any> {
    const qb = this.repo.createQueryBuilder('scheduler');
    
    const total = await qb
      .where('scheduler.platformId = :platformId', { platformId: parseInt(platformId) })
      .getCount();

    const active = await qb
      .where('scheduler.platformId = :platformId', { platformId: parseInt(platformId) })
      .andWhere('scheduler.isActive = :isActive', { isActive: 1 })
      .getCount();

    const scheduledToday = await qb
      .where('scheduler.platformId = :platformId', { platformId: parseInt(platformId) })
      .andWhere('scheduler.scheduleDate = :today', { today: new Date().toISOString().split('T')[0] })
      .getCount();

    return { total, active, scheduledToday };
  }

  private validateSchedulingLogic(dto: CreateSchedulerDto): void {
    const hasScheduleTime = !!dto.scheduleTime;
    const hasScheduleDate = !!dto.scheduleDate;
    const hasScheduleRange = !!(dto.scheduleFromDate && dto.scheduleToDate);
    const hasAfterEvent = !!(dto.afterRegistrationMin || dto.afterApprovalMin);

    if (!hasScheduleTime && !hasScheduleDate && !hasScheduleRange && !hasAfterEvent) {
      throw new BadRequestException(
        'At least one scheduling method must be provided (time, date, date range, or after event)',
      );
    }

    // Validate date range
    if (dto.scheduleFromDate && dto.scheduleToDate) {
      const fromDate = new Date(dto.scheduleFromDate);
      const toDate = new Date(dto.scheduleToDate);
      
      if (fromDate > toDate) {
        throw new BadRequestException('scheduleFromDate must be before scheduleToDate');
      }
    }

    // Validate after registration/approval values
    if (dto.afterRegistrationMin && isNaN(parseInt(dto.afterRegistrationMin))) {
      throw new BadRequestException('afterRegistrationMin must be a valid number');
    }

    if (dto.afterApprovalMin && isNaN(parseInt(dto.afterApprovalMin))) {
      throw new BadRequestException('afterApprovalMin must be a valid number');
    }
  }

  private hasSchedulingFields(dto: UpdateSchedulerDto): boolean {
    return !!(dto.scheduleTime || dto.scheduleDate || dto.scheduleFromDate || 
              dto.scheduleToDate || dto.afterRegistrationMin || dto.afterApprovalMin);
  }
}