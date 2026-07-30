import { Controller, Get, Post, Put, Delete, Body, Param, ParseIntPipe } from '@nestjs/common';
import { MemberFieldsService } from './member-fields.service';
import { CreateMemberFieldDto } from '../dto/create-member-field.dto';
import { UpdateMemberFieldDto } from '../dto/update-member-field.dto';
import { Public } from '../../../auth/decorators/public.decorator';


@Controller('v1/member-fields')
export class MemberFieldsController {
  constructor(private readonly memberFieldsService: MemberFieldsService) {}

  @Get()
  @Public()
  async findAll() {
    return this.memberFieldsService.findAll();
  }

  @Get(':id')
  @Public()
  async findOne(@Param('id', ParseIntPipe) id: number) {
    return this.memberFieldsService.findOne(id);
  }

  @Post()
  @Public()
  async create(@Body() createDto: CreateMemberFieldDto) {
    return this.memberFieldsService.create(createDto);
  }

  @Put(':id')
  @Public()
  async update(@Param('id', ParseIntPipe) id: number, @Body() updateDto: UpdateMemberFieldDto) {
    return this.memberFieldsService.update(id, updateDto);
  }

  @Delete(':id')
  @Public()
  async delete(@Param('id', ParseIntPipe) id: number) {
    await this.memberFieldsService.delete(id);
    return { message: 'Member field deleted successfully' };
  }
}