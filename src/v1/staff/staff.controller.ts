import { Controller, Get, Post, Body, Patch, Param, Delete, Query, UseGuards, ParseIntPipe } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse, ApiBearerAuth, ApiQuery } from '@nestjs/swagger';
import { StaffService } from './staff.service';
import { CreateStaffDto } from './dto/create-staff.dto';
import { UpdateStaffDto } from './dto/update-staff.dto';
import { StaffResponseDto } from './dto/staff-response.dto';
import { PaginatedResponse } from '../roles/interfaces/paginated-response.interface';
import { StaffQueryDto } from './dto/staff-query.dto';
import { Public } from '../auth/decorators/public.decorator';

@ApiTags('staff')
@Controller('v1/staff')
@ApiBearerAuth()
export class StaffController {
  constructor(private readonly staffService: StaffService) {}

  @Get()
  // @Roles('admin', 'manager')
  // @ApiOperation({ summary: 'Get all staff members with pagination' })
  @Public()
  async findAll(@Query() query: StaffQueryDto): Promise<PaginatedResponse<StaffResponseDto>> {
    return this.staffService.findAll(query);
  }

  @Get(':id')
  // @Roles('admin', 'manager')
  @Public()
  @ApiOperation({ summary: 'Get a staff member by ID' })
  @ApiResponse({ status: 200, description: 'Staff found', type: StaffResponseDto })
  findOne(@Param('id', ParseIntPipe) id: number): Promise<StaffResponseDto> {
    return this.staffService.findOne(id);
  }

  @Patch(':id')
  // @Roles('admin')
  @Public()
  @ApiOperation({ summary: 'Update a staff member' })
  @ApiResponse({ status: 200, description: 'Staff updated', type: StaffResponseDto })
  update(
    @Param('id', ParseIntPipe) id: number,
    @Body() updateStaffDto: UpdateStaffDto,
  ): Promise<StaffResponseDto> {
    return this.staffService.update(id, updateStaffDto);
  }

  @Delete(':id')
  // @Roles('admin')
  @Public()
  @ApiOperation({ summary: 'Delete a staff member (soft delete)' })
  @ApiResponse({ status: 200, description: 'Staff deleted successfully' })
  remove(@Param('id', ParseIntPipe) id: number): Promise<void> {
    return this.staffService.remove(id);
  }

  @Post()
  // @Roles('admin')
  @Public()
  @ApiOperation({ summary: 'Create a new staff member' })
  @ApiResponse({ status: 201, description: 'Staff created successfully', type: StaffResponseDto })
  create(@Body() createStaffDto: CreateStaffDto): Promise<StaffResponseDto> {
    return this.staffService.create(createStaffDto);
  }
}