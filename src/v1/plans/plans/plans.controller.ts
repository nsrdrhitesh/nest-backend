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
import { PlansService } from './plans.service';
import { Plan } from '../entities/plan.entity';
import { CreatePlanDto } from './dto/create-plan.dto';
import { UpdatePlanDto } from './dto/update-plan.dto';
import { PlansQueryDto } from './dto/plans-query.dto';
import { PaginatedResponse } from '../../common/interfaces/paginated-response.interface';
import { Public } from '../../auth/decorators/public.decorator';

@Controller('v1/plans')
export class PlansController {
  constructor(private readonly plansService: PlansService) {}

  @Get()
  @Public()
  async findAll(@Query() query: PlansQueryDto): Promise<PaginatedResponse<Plan>> {
    return this.plansService.findAll(query);
  }

  @Get(':id')
  @Public()
  async findOne(
    @Param('id', ParseIntPipe) id: number,
    @Query('platformId', ParseIntPipe) platformId?: number,
  ): Promise<Plan> {
    return this.plansService.findOne(id, platformId);
  }

  @Post()
  @Public()
  async create(@Body() createPlanDto: CreatePlanDto): Promise<Plan> {
    return this.plansService.create(createPlanDto);
  }

  @Put(':id')
  @Public()
  async update(
    @Param('id', ParseIntPipe) id: number,
    @Body() updatePlanDto: UpdatePlanDto,
  ): Promise<Plan> {
    return this.plansService.update(id, updatePlanDto);
  }

  @Delete(':id')
  @Public()
  @HttpCode(HttpStatus.NO_CONTENT)
  async remove(@Param('id', ParseIntPipe) id: number): Promise<void> {
    await this.plansService.remove(id);
  }
}