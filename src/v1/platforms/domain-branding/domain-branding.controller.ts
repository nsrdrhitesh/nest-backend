// domain-branding.controller.ts
import { Controller, Get, Post, Body, Patch, Param, Delete, Query, HttpCode, HttpStatus, } from '@nestjs/common';
import { DomainBrandingService } from './domain-branding.service';
import { CreateDomainBrandingDto } from './dto/create-domain-branding.dto';
import { UpdateDomainBrandingDto } from './dto/update-domain-branding.dto';
import { DomainBrandingQueryDto } from './dto/domain-branding-query.dto';
import { PaginatedResponse } from '../../common/interfaces/paginated-response.interface';
import { DomainBranding } from './entities/domain-branding.entity';
import { ParseIntPipe } from '@nestjs/common';
import { Public } from '../../auth/decorators/public.decorator';

@Controller('v1/domain/branding')
export class DomainBrandingController {
  constructor(private readonly service: DomainBrandingService) {}
  
  @Post()
  @Public()
  async create(@Body() createDto: CreateDomainBrandingDto): Promise<DomainBranding> {
    // console.log('Received create request with data.');
    return this.service.create(createDto);
  }

  @Get('/:p_id')
  @Public()
  async findAll(
    @Param('p_id') p_id: string,
    @Query() query: DomainBrandingQueryDto,
  ): Promise<PaginatedResponse<DomainBranding>> {
    console.log('Received create request with data:');
    return this.service.findAll(p_id, query);
  }

  @Get(':p_id/:id')
  @Public()
  async findOne(@Param('id', ParseIntPipe) id: number): Promise<DomainBranding> {
    return this.service.findOne(id);
  }

  @Patch(':id')
  @Public()
  async update(
    @Param('id', ParseIntPipe) id: number,
    @Body() updateDto: UpdateDomainBrandingDto,
  ): Promise<DomainBranding> {
    return this.service.update(id, updateDto);
  }

  @Delete(':id')
  @Public()
  @HttpCode(HttpStatus.NO_CONTENT)
  async remove(@Param('id', ParseIntPipe) id: number): Promise<void> {
    await this.service.remove(id);
  }
}