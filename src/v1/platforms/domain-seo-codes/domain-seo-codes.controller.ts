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
} from '@nestjs/common';
import { DomainSeoCodesService } from './domain-seo-codes.service';
import { CreateDomainSeoCodeDto } from './dto/create-domain-seo-codes.dto';
import { UpdateDomainSeoCodeDto } from './dto/update-domain-seo-codes.dto';
import { DomainSeoCodesQueryDto } from './dto/domain-seo-codes-query.dto';
import { PaginatedResponse } from '../../common/interfaces/paginated-response.interface';
import { DomainSeoCode } from './entities/domain-seo-codes.entity';
import { ParseIntPipe } from '@nestjs/common';
import { Public } from '../../auth/decorators/public.decorator';

@Controller('v1/domain/seo-codes')
export class DomainSeoCodesController {
  constructor(private readonly service: DomainSeoCodesService) {}

  @Post()
  @Public()
  create(@Body() createDto: CreateDomainSeoCodeDto): Promise<DomainSeoCode> {
    return this.service.create(createDto);
  }

  @Get('/:p_id')
  @Public()
  findAll(
    @Param('p_id') p_id: string,
    @Query() query: DomainSeoCodesQueryDto,
  ): Promise<PaginatedResponse<DomainSeoCode>> {
    return this.service.findAll(p_id, query);
  }

  @Get(':p_id/:id')
  @Public()
  findOne(@Param('id', ParseIntPipe) id: number): Promise<DomainSeoCode> {
    return this.service.findOne(id);
  }

  @Patch(':id')
  @Public()
  update(
    @Param('id', ParseIntPipe) id: number,
    @Body() updateDto: UpdateDomainSeoCodeDto,
  ): Promise<DomainSeoCode> {
    return this.service.update(id, updateDto);
  }

  @Delete(':id')
  @Public()
  @HttpCode(HttpStatus.NO_CONTENT)
  remove(@Param('id', ParseIntPipe) id: number): Promise<void> {
    return this.service.remove(id);
  }
}