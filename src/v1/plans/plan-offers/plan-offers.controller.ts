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
import { PlanOffersService } from './plan-offers.service';
import { PlanOffer } from '../entities/plan-offer.entity';
import { CreatePlanOfferDto } from './dto/create-plan-offer.dto';
import { UpdatePlanOfferDto } from './dto/update-plan-offer.dto';
import { PlanOffersQueryDto } from './dto/plan-offers-query.dto';
import { PaginatedResponse } from '../../common/interfaces/paginated-response.interface';
import { Public } from '../../auth/decorators/public.decorator';
import { DefaultValuePipe } from '@nestjs/common';

@Controller('v1/plan-offers')
export class PlanOffersController {
  constructor(private readonly planOffersService: PlanOffersService) {}

  @Get()
  @Public()
  async findAll(@Query() query: PlanOffersQueryDto): Promise<PaginatedResponse<PlanOffer>> {
    return this.planOffersService.findAll(query);
  }

  // @Get(':id')
  // @Public()
  // async findOne(
  //   @Param('id', ParseIntPipe) id: number,
  //   @Query('platformId', ParseIntPipe) platformId?: number,
  //   @Query('planId', ParseIntPipe) planId?: number,
  // ): Promise<PlanOffer> {
  //   return this.planOffersService.findOne(id, platformId, planId);
  // }

  @Get(':id')
  @Public()
  async findOne(
    @Param('id', ParseIntPipe) id: number,
    @Query('platformId', new ParseIntPipe({ optional: true })) platformId?: number,
    @Query('planId', new ParseIntPipe({ optional: true })) planId?: number,
  ): Promise<PlanOffer> {
    return this.planOffersService.findOne(id, platformId, planId);
  }

  // @Get(':id')
  // @Public()
  // async findOne(
  //   @Param('id', ParseIntPipe) id: number,
  //   @Query('platformId', new DefaultValuePipe(null), ParseIntPipe) platformId?: number,
  //   @Query('planId', new DefaultValuePipe(null), ParseIntPipe) planId?: number,
  // ): Promise<PlanOffer> {
  //   return this.planOffersService.findOne(id, platformId, planId);
  // }

  @Post()
  @Public()
  async create(@Body() createPlanOfferDto: CreatePlanOfferDto): Promise<PlanOffer> {
    return this.planOffersService.create(createPlanOfferDto);
  }

  @Put(':id')
  @Public()
  async update(
    @Param('id', ParseIntPipe) id: number,
    @Body() updatePlanOfferDto: UpdatePlanOfferDto,
  ): Promise<PlanOffer> {
    return this.planOffersService.update(id, updatePlanOfferDto);
  }

  @Delete(':id')
  @Public()
  @HttpCode(HttpStatus.NO_CONTENT)
  async remove(@Param('id', ParseIntPipe) id: number): Promise<void> {
    await this.planOffersService.remove(id);
  }
}