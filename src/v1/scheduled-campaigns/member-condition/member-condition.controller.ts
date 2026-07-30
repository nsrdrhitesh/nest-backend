// member-conditions.controller.ts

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
} from '@nestjs/common';
import { MemberConditionsService } from './member-condition.service';
import { CreateMemberConditionDto } from './dto/create-member-condition.dto';
import { UpdateMemberConditionDto } from './dto/update-member-condition.dto';
import { MemberConditionsQueryDto } from './dto/member-conditions-query.dto';
import { PaginatedResponse } from '../../common/interfaces/paginated-response.interface';
import { MemberCondition } from '../entities/member-condition.entity';
import { Public } from '../../auth/decorators/public.decorator';
// import { Public } from 'src/v1/auth/decorators/public.decorator';

@Controller('v1/scheduled-campaigns/member-conditions')
export class MemberConditionsController {
  constructor(private readonly service: MemberConditionsService) {}

  @Post()
  @Public()
  @HttpCode(HttpStatus.CREATED)
  create(@Body() createDto: CreateMemberConditionDto): Promise<MemberCondition> {
    return this.service.create(createDto);
  }

  // ✅ FIX 1: Put specific routes first
  @Get('stats/:platformId')
  @Public()
  getStats(
    @Param('platformId', ParseIntPipe) platformId: number,
  ): Promise<any> {
    return this.service.getStats(platformId);
  }

  // ✅ FIX 2: include platformId for safety
  @Get(':platformId/:id')
  @Public()
  findOne(
    @Param('platformId', ParseIntPipe) platformId: number,
    @Param('id', ParseIntPipe) id: number,
  ): Promise<MemberCondition> {
    return this.service.findOne(platformId, id);
  }

  // ✅ FIX 3: generic route LAST
  @Get(':platformId')
  @Public()
  findAll(
    @Param('platformId', ParseIntPipe) platformId: number,
    @Query() query: MemberConditionsQueryDto,
  ): Promise<PaginatedResponse<MemberCondition>> {
    return this.service.findAll(platformId, query);
  }

  @Patch(':id')
  @Public()
  update(
    @Param('id', ParseIntPipe) id: number,
    @Body() updateDto: UpdateMemberConditionDto,
  ): Promise<MemberCondition> {
    return this.service.update(id, updateDto);
  }

  @Delete(':id')
  @Public()
  @HttpCode(HttpStatus.NO_CONTENT)
  remove(@Param('id', ParseIntPipe) id: number): Promise<void> {
    return this.service.remove(id);
  }
}