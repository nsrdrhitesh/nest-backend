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
import { DurationsService } from './durations.service';
import { Duration } from '../entities/duration.entity';
import { CreateDurationDto } from './dto/create-duration.dto';
import { UpdateDurationDto } from './dto/update-duration.dto';
import { DurationsQueryDto } from './dto/durations-query.dto';
import { PaginatedResponse } from '../../common/interfaces/paginated-response.interface';
import { Public } from '../../auth/decorators/public.decorator';

@Controller('v1/durations')
export class DurationsController {
  constructor(private readonly durationsService: DurationsService) {}

  @Get()
  @Public()
  async findAll(@Query() query: DurationsQueryDto): Promise<PaginatedResponse<Duration>> {
    return this.durationsService.findAll(query);
  }

  @Get(':id')
  @Public()
  async findOne(
    @Param('id', ParseIntPipe) id: number,
    @Query('platformId', ParseIntPipe) platformId?: number,
  ): Promise<Duration> {
    return this.durationsService.findOne(id, platformId);
  }

  @Post()
  @Public()
  async create(@Body() createDurationDto: CreateDurationDto): Promise<Duration> {
    return this.durationsService.create(createDurationDto);
  }

  @Put(':id')
  @Public()
  async update(
    @Param('id', ParseIntPipe) id: number,
    @Body() updateDurationDto: UpdateDurationDto,
  ): Promise<Duration> {
    return this.durationsService.update(id, updateDurationDto);
  }

  @Delete(':id')
  @Public()
  @HttpCode(HttpStatus.NO_CONTENT)
  async remove(@Param('id', ParseIntPipe) id: number): Promise<void> {
    await this.durationsService.remove(id);
  }
}