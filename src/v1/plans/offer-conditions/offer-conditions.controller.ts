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
import { OfferConditionsService } from './offer-conditions.service';
import { OfferCondition } from '../entities/offer-condition.entity';
import { CreateOfferConditionDto } from './dto/create-offer-condition.dto';
import { UpdateOfferConditionDto } from './dto/update-offer-condition.dto';
import { OfferConditionsQueryDto } from './dto/offer-conditions-query.dto';
import { PaginatedResponse } from '../../common/interfaces/paginated-response.interface';
import { Public } from '../../auth/decorators/public.decorator';
import { DeviceType } from '../entities/device-type.entity';

@Controller('v1/offer-conditions')
export class OfferConditionsController {
  constructor(private readonly offerConditionsService: OfferConditionsService) {}

  @Get()
  @Public()
  async findAll(@Query() query: OfferConditionsQueryDto): Promise<PaginatedResponse<OfferCondition>> {
    return this.offerConditionsService.findAll(query);
  }

  @Get('device-types')
  @Public()
  async findAllDevieType(@Query() query: OfferConditionsQueryDto): Promise<PaginatedResponse<DeviceType>> {
    return this.offerConditionsService.findAllDevieType(query);
  }

  @Get(':id')
  @Public()
  async findOne(
    @Param('id', ParseIntPipe) id: number,
    @Query('platformId', ParseIntPipe) platformId?: number,
  ): Promise<OfferCondition> {
    return this.offerConditionsService.findOne(id, platformId);
  }

  @Post()
  @Public()
  async create(@Body() createOfferConditionDto: CreateOfferConditionDto): Promise<OfferCondition> {
    return this.offerConditionsService.create(createOfferConditionDto);
  }

  @Put(':id')
  @Public()
  async update(
    @Param('id', ParseIntPipe) id: number,
    @Body() updateOfferConditionDto: UpdateOfferConditionDto,
  ): Promise<OfferCondition> {
    return this.offerConditionsService.update(id, updateOfferConditionDto);
  }

  @Delete(':id')
  @Public()
  @HttpCode(HttpStatus.NO_CONTENT)
  async remove(@Param('id', ParseIntPipe) id: number): Promise<void> {
    await this.offerConditionsService.remove(id);
  }
}