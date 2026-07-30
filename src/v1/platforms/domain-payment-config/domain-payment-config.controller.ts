// src/v1/platforms/domain-payment-config/domain-payment-config.controller.ts
import {
  Body,
  Controller,
  Delete,
  Get,
  HttpCode,
  HttpStatus,
  Param,
  ParseIntPipe,
  Patch,
  Post,
  Query,
} from '@nestjs/common';
import { DomainPaymentConfigService } from './domain-payment-config.service';
import { CreateDomainPaymentConfigDto } from './dto/create-domain-payment-config.dto';
import { UpdateDomainPaymentConfigDto } from './dto/update-domain-payment-config.dto';
import { DomainPaymentConfigQueryDto } from './dto/domain-payment-config-query.dto';
import { PaginatedResponse } from '../../common/interfaces/paginated-response.interface';
import { DomainPaymentConfig } from './entities/domain-payment-config.entity';
import { Public } from '../../auth/decorators/public.decorator';

@Controller('v1/domain/payment-config')
export class DomainPaymentConfigController {
  constructor(private readonly service: DomainPaymentConfigService) {}

  @Post()
  @Public()
  async create(
    @Body() createDto: CreateDomainPaymentConfigDto,
  ): Promise<DomainPaymentConfig> {
    return this.service.create(createDto);
  }

  @Get('/:p_id')
  @Public()
  async findAll(
    @Param('p_id') p_id: string,
    @Query() query: DomainPaymentConfigQueryDto,
  ): Promise<PaginatedResponse<DomainPaymentConfig>> {
    return this.service.findAll(p_id, query);
  }

  @Get(':p_id/:id')
  @Public()
  async findOne(
    @Param('id', ParseIntPipe) id: number,
  ): Promise<DomainPaymentConfig> {
    return this.service.findOne(id);
  }

  @Patch(':id')
  @Public()
  async update(
    @Param('id', ParseIntPipe) id: number,
    @Body() updateDto: UpdateDomainPaymentConfigDto,
  ): Promise<DomainPaymentConfig> {
    return this.service.update(id, updateDto);
  }

  @Delete(':id')
  @Public()
  @HttpCode(HttpStatus.NO_CONTENT)
  async remove(@Param('id', ParseIntPipe) id: number): Promise<void> {
    await this.service.remove(id);
  }
}