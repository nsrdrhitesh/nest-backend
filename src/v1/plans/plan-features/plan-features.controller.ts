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
import { PlanFeaturesService } from './plan-features.service';
import { PlanFeature } from '../entities/plan-feature.entity';
import { CreatePlanFeatureDto } from './dto/create-plan-feature.dto';
import { UpdatePlanFeatureDto } from './dto/update-plan-feature.dto';
import { PlanFeaturesQueryDto } from './dto/plan-features-query.dto';
import { PaginatedResponse } from '../../common/interfaces/paginated-response.interface';
import { Public } from '../../auth/decorators/public.decorator';

@Controller('v1/plan-features')
export class PlanFeaturesController {
  constructor(private readonly planFeaturesService: PlanFeaturesService) {}

  @Get()
  @Public()
  async findAll(@Query() query: PlanFeaturesQueryDto): Promise<PaginatedResponse<PlanFeature>> {
    return this.planFeaturesService.findAll(query);
  }

  @Get(':id')
  @Public()
  async findOne(
    @Param('id', ParseIntPipe) id: number,
    @Query('platformId', new ParseIntPipe({ optional: true })) platformId?: number,
    @Query('planId', new ParseIntPipe({ optional: true })) planId?: number,
  ): Promise<PlanFeature> {
    return this.planFeaturesService.findOne(id, platformId, planId);
  }

    //   @Get(':id')
    //   @Public()
    //   async findOne(
    //     @Param('id', ParseIntPipe) id: number,
    //     @Query('platformId', ParseIntPipe) platformId?: number,
    //     @Query('planId', ParseIntPipe) planId?: number,
    //   ): Promise<PlanFeature> {
    //     return this.planFeaturesService.findOne(id, platformId, planId);
    //   }

  @Post()
  @Public()
  async create(@Body() createPlanFeatureDto: CreatePlanFeatureDto): Promise<PlanFeature> {
    return this.planFeaturesService.create(createPlanFeatureDto);
  }

  @Put(':id')
  @Public()
  async update(
    @Param('id', ParseIntPipe) id: number,
    @Body() updatePlanFeatureDto: UpdatePlanFeatureDto,
  ): Promise<PlanFeature> {
    return this.planFeaturesService.update(id, updatePlanFeatureDto);
  }

  @Delete(':id')
  @Public()
  @HttpCode(HttpStatus.NO_CONTENT)
  async remove(@Param('id', ParseIntPipe) id: number): Promise<void> {
    await this.planFeaturesService.remove(id);
  }
}