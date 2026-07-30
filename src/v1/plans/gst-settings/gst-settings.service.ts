import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { GstSetting } from '../entities/gst-setting.entity';
import { CreateGstSettingDto } from './dto/create-gst-setting.dto';
import { UpdateGstSettingDto } from './dto/update-gst-setting.dto';
import { GstSettingsQueryDto } from './dto/gst-settings-query.dto';
import { PaginatedResponse } from '../../common/interfaces/paginated-response.interface';

@Injectable()
export class GstSettingsService {
  constructor(
    @InjectRepository(GstSetting)
    private readonly gstSettingRepository: Repository<GstSetting>,
  ) {}

  async findAll(query: GstSettingsQueryDto): Promise<PaginatedResponse<GstSetting>> {
    const {
      page = 1,
      limit = 10,
      platformId,
      search,
      isActive,
      sortBy = 'createdAt',
      sortOrder = 'DESC',
    } = query;

    const skip = (page - 1) * limit;
    const qb = this.gstSettingRepository.createQueryBuilder('gst');

    // Filter by platform
    if (platformId) {
      qb.andWhere('gst.platformId = :platformId', { platformId });
    }

    // Search by name
    if (search) {
      qb.andWhere('gst.name LIKE :search', { search: `%${search}%` });
    }

    // Filter by active status
    if (isActive !== undefined) {
      qb.andWhere('gst.isActive = :isActive', { isActive: isActive ? 1 : 0 });
    }

    // Filter out deleted records
    qb.andWhere('gst.deletedAt IS NULL');

    const total = await qb.getCount();

    const data = await qb
      .orderBy(`gst.${sortBy}`, sortOrder as 'ASC' | 'DESC')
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

  async findOne(id: number, platformId?: number): Promise<GstSetting> {
    const queryBuilder = this.gstSettingRepository
      .createQueryBuilder('gst')
      .where('gst.id = :id', { id })
      .andWhere('gst.deletedAt IS NULL');

    if (platformId) {
      queryBuilder.andWhere('gst.platformId = :platformId', { platformId });
    }

    const setting = await queryBuilder.getOne();

    if (!setting) {
      throw new NotFoundException(`GST setting with ID ${id} not found`);
    }

    return setting;
  }

  async create(createGstSettingDto: CreateGstSettingDto): Promise<GstSetting> {
    const setting = this.gstSettingRepository.create({
      ...createGstSettingDto,
      isActive: createGstSettingDto.isActive ? 1 : 0,
    });
    return this.gstSettingRepository.save(setting);
  }

  async update(id: number, updateGstSettingDto: UpdateGstSettingDto): Promise<GstSetting> {
    const setting = await this.findOne(id);
    const updated = this.gstSettingRepository.merge(setting, {
      ...updateGstSettingDto,
      isActive: updateGstSettingDto.isActive !== undefined ? (updateGstSettingDto.isActive ? 1 : 0) : setting.isActive,
    });
    return this.gstSettingRepository.save(updated);
  }

  async remove(id: number): Promise<void> {
    const setting = await this.findOne(id);
    await this.gstSettingRepository.softRemove(setting);
  }
}