import { Injectable, NotFoundException, BadRequestException, Logger } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository, Brackets } from 'typeorm';
import { WhatsAppMessage } from '../entities/whatsapp-message.entity';
import { CreateWhatsAppMessageDto } from './dto/create-whatsapp-messages.dto';
import { UpdateWhatsAppMessageDto } from './dto/update-whatsapp-messages.dto';
import { WhatsAppMessagesQueryDto } from './dto/whatsapp-messages-query.dto';
import { PaginatedResponse } from '../../common/interfaces/paginated-response.interface';

@Injectable()
export class WhatsAppMessagesService {
  private readonly logger = new Logger(WhatsAppMessagesService.name);

  constructor(
    @InjectRepository(WhatsAppMessage)
    private readonly repo: Repository<WhatsAppMessage>,
  ) {}

  async create(dto: CreateWhatsAppMessageDto): Promise<WhatsAppMessage> {
    try {
      // Check for duplicate name
      const existing = await this.repo.findOne({
        where: {
          platformId: dto.platformId,
          name: dto.name,
        },
      });

      if (existing) {
        throw new BadRequestException(
          `WhatsApp message with name "${dto.name}" already exists for this platform`,
        );
      }

      // Validate scheduler and condition exist (you can add repository checks here)
      await this.validateRelations(dto);

      const entity = this.repo.create(dto);
      return await this.repo.save(entity);
    } catch (error) {
      this.logger.error(`Error creating WhatsApp message: ${error.message}`);
      throw error;
    }
  }

  async findAll(
    platformId: string,
    query: WhatsAppMessagesQueryDto,
  ): Promise<PaginatedResponse<WhatsAppMessage>> {
    const { page = 1, limit = 10, search, sortOrder = 'desc', sortBy = 'createdAt' } = query;

    const qb = this.repo.createQueryBuilder('message');

    qb.where('message.platformId = :platformId', { platformId: parseInt(platformId) });

    if (search?.trim()) {
      qb.andWhere(
        new Brackets((qb) => {
          qb.where('message.name LIKE :search', { search: `%${search.trim()}%` });
        }),
      );
    }
      // .leftJoinAndSelect('message.scheduler', 'scheduler')
      // .leftJoinAndSelect('message.condition', 'condition')
    const [data, total] = await qb
      .leftJoinAndSelect('message.scheduler', 'scheduler')
      .leftJoinAndSelect('message.condition', 'condition')
      .orderBy(`message.${sortBy}`, sortOrder.toUpperCase() as 'ASC' | 'DESC')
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

  // async findOne(id: number): Promise<WhatsAppMessage> {
  //   const entity = await this.repo.findOne({
  //     where: { id },
  //     relations: ['scheduler', 'condition'],
  //   });

  //   if (!entity) {
  //     throw new NotFoundException(`WhatsApp message with ID ${id} not found`);
  //   }

  //   return entity;
  // }
  async findOne(id: number): Promise<WhatsAppMessage> {
    const entity = await this.repo
      .createQueryBuilder('message')
      .leftJoinAndSelect('message.scheduler', 'scheduler')
      .leftJoinAndSelect('message.condition', 'condition')
      .where('message.id = :id', { id })
      .getOne();
    
    if (!entity) {
      throw new NotFoundException(`WhatsApp message with ID ${id} not found`);
    }
  
    return entity;
  }

  async update(id: number, dto: UpdateWhatsAppMessageDto): Promise<WhatsAppMessage> {
    try {
      const entity = await this.findOne(id);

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
            `WhatsApp message with name "${dto.name}" already exists for this platform`,
          );
        }
      }

      // Validate relations if they're being updated
      if (dto.schedulerId || dto.conditionId) {
        await this.validateRelations(dto as CreateWhatsAppMessageDto);
      }

      Object.assign(entity, dto);
      return await this.repo.save(entity);
    } catch (error) {
      this.logger.error(`Error updating WhatsApp message ${id}: ${error.message}`);
      throw error;
    }
  }

  async remove(id: number): Promise<void> {
    try {
      const entity = await this.findOne(id);
      await this.repo.softDelete(id);
    } catch (error) {
      this.logger.error(`Error deleting WhatsApp message ${id}: ${error.message}`);
      throw error;
    }
  }

  async getStats(platformId: string): Promise<any> {
    const qb = this.repo.createQueryBuilder('message');
    
    const total = await qb
      .where('message.platformId = :platformId', { platformId: parseInt(platformId) })
      .getCount();

    const active = await qb
      .where('message.platformId = :platformId', { platformId: parseInt(platformId) })
      .andWhere('message.isActive = :isActive', { isActive: 1 })
      .getCount();

    return { total, active };
  }

  private async validateRelations(dto: CreateWhatsAppMessageDto): Promise<void> {
    // Here you would check if schedulerId and conditionId exist in their respective tables
    // This is a placeholder for actual validation logic
    if (dto.schedulerId) {
      // const scheduler = await schedulerRepo.findOne(dto.schedulerId);
      // if (!scheduler) throw new BadRequestException('Invalid scheduler ID');
    }
    if (dto.conditionId) {
      // const condition = await conditionRepo.findOne(dto.conditionId);
      // if (!condition) throw new BadRequestException('Invalid condition ID');
    }
  }
}