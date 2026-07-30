import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
  Query,
  HttpCode,
  HttpStatus,
  ParseIntPipe,
  UseGuards,
} from '@nestjs/common';
import { SchedulersService } from './schedulers.service';
import { CreateSchedulerDto } from './dto/create-schedulers.dto';
import { UpdateSchedulerDto } from './dto/update-schedulers.dto';
import { SchedulersQueryDto } from './dto/schedulers-query.dto';
import { PaginatedResponse } from '../../common/interfaces/paginated-response.interface';
import { Scheduler } from '../entities/scheduler.entity';
import { Public } from '../../auth/decorators/public.decorator';
// import { Public } from 'src/v1/auth/decorators/public.decorator';

@Controller('v1/scheduled-campaigns/schedulers')
export class SchedulersController {
  constructor(private readonly service: SchedulersService) {}

  @Post()
  @Public()
  @HttpCode(HttpStatus.CREATED)
  create(@Body() createDto: CreateSchedulerDto): Promise<Scheduler> {
    return this.service.create(createDto);
  }

  @Get(':platformId')
  @Public()
  findAll(
    @Param('platformId') platformId: string,
    @Query() query: SchedulersQueryDto,
  ): Promise<PaginatedResponse<Scheduler>> {
    return this.service.findAll(platformId, query);
  }

  @Get('stats/:platformId')
  @Public()
  getStats(@Param('platformId') platformId: string): Promise<any> {
    return this.service.getStats(platformId);
  }

  @Get(':platformId/:id')
  @Public()
  findOne(@Param('id', ParseIntPipe) id: number): Promise<Scheduler> {
    return this.service.findOne(id);
  }

  @Patch(':id')
  @Public()
  update(
    @Param('id', ParseIntPipe) id: number,
    @Body() updateDto: UpdateSchedulerDto,
  ): Promise<Scheduler> {
    return this.service.update(id, updateDto);
  }

  @Delete(':id')
  @Public()
  @HttpCode(HttpStatus.NO_CONTENT)
  remove(@Param('id', ParseIntPipe) id: number): Promise<void> {
    return this.service.remove(id);
  }
}