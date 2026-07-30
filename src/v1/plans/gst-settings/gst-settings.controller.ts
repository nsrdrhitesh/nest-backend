import {
  Controller,
  Get,
  Post,
  Put,
  Delete,
  Body,
  Param,
  Query,
  ParseIntPipe,
  HttpCode,
  HttpStatus,
} from '@nestjs/common';
import { GstSettingsService } from './gst-settings.service';
import { GstSetting } from '../entities/gst-setting.entity';
import { CreateGstSettingDto } from './dto/create-gst-setting.dto';
import { UpdateGstSettingDto } from './dto/update-gst-setting.dto';
import { GstSettingsQueryDto } from './dto/gst-settings-query.dto';
import { PaginatedResponse } from '../../common/interfaces/paginated-response.interface';
import { Public } from '../../auth/decorators/public.decorator';

@Controller('v1/gst-settings')
export class GstSettingsController {
  constructor(private readonly gstSettingsService: GstSettingsService) {}

  @Get()
  @Public()
  async findAll(@Query() query: GstSettingsQueryDto): Promise<PaginatedResponse<GstSetting>> {
    return this.gstSettingsService.findAll(query);
  }

  @Get(':id')
  @Public()
  async findOne(
    @Param('id', ParseIntPipe) id: number,
    @Query('platformId', ParseIntPipe) platformId?: number,
  ): Promise<GstSetting> {
    return this.gstSettingsService.findOne(id, platformId);
  }

  @Post()
  @Public()
  async create(@Body() createGstSettingDto: CreateGstSettingDto): Promise<GstSetting> {
    return this.gstSettingsService.create(createGstSettingDto);
  }

  @Put(':id')
  @Public()
  async update(
    @Param('id', ParseIntPipe) id: number,
    @Body() updateGstSettingDto: UpdateGstSettingDto,
  ): Promise<GstSetting> {
    return this.gstSettingsService.update(id, updateGstSettingDto);
  }

  @Delete(':id')
  @Public()
  @HttpCode(HttpStatus.NO_CONTENT)
  async remove(@Param('id', ParseIntPipe) id: number): Promise<void> {
    await this.gstSettingsService.remove(id);
  }
}