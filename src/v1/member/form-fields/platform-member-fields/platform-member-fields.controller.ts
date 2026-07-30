import { Controller, Get, Post, Put, Delete, Body, Param, ParseIntPipe, Query } from '@nestjs/common';
import { PlatformMemberFieldsService } from './platform-member-fields.service';
import { CreatePlatformMemberFieldDto } from '../dto/create-platform-member-field.dto';
import { UpdatePlatformMemberFieldDto } from '../dto/update-platform-member-field.dto';
import { Public } from '../../../auth/decorators/public.decorator';
  

@Controller('v1/platform-member-fields')
export class PlatformMemberFieldsController {
  constructor(private readonly platformMemberFieldsService: PlatformMemberFieldsService) {}

  @Get()
  @Public()
  async findAll() {
    return this.platformMemberFieldsService.findAll();
  }

  @Get('platform/:platformId')
  @Public()
  async findByPlatform(
    @Param('platformId', ParseIntPipe) platformId: number,
    @Query('formTypeId') formTypeId?: string,
  ) {
    const formType = formTypeId ? parseInt(formTypeId) : undefined;
    return this.platformMemberFieldsService.findByPlatform(platformId, formType);
  }

  @Get(':id')
  @Public()
  async findOne(@Param('id', ParseIntPipe) id: number) {
    return this.platformMemberFieldsService.findOne(id);
  }

  @Post()
  @Public()
  async create(@Body() createDto: CreatePlatformMemberFieldDto) {
    return this.platformMemberFieldsService.create(createDto);
  }

  @Put(':id')
  @Public()
  async update(@Param('id', ParseIntPipe) id: number, @Body() updateDto: UpdatePlatformMemberFieldDto) {
    return this.platformMemberFieldsService.update(id, updateDto);
  }

  @Delete(':id')
  @Public()
  async delete(@Param('id', ParseIntPipe) id: number) {
    await this.platformMemberFieldsService.delete(id);
    return { message: 'Platform member field assignment deleted successfully' };
  }
}