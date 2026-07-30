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
  HttpStatus 
} from '@nestjs/common';
import { PlatformsService } from './platforms.service';
import { Platform } from './entities/platform.entity';
import { CreatePlatformDto } from './dto/create-platform.dto';
import { UpdatePlatformDto } from './dto/update-platform.dto';
import { PlatformQueryDto } from './dto/platforms-query.dto';
import { PaginatedResponse } from './interfaces/paginated-response.interface';
import { Public } from '../auth/decorators/public.decorator';

@Controller('v1/platforms')
export class PlatformsController {
  constructor(private readonly platformsService: PlatformsService) {}

  @Get()
  @Public()
  async findAll(@Query() query: PlatformQueryDto): Promise<PaginatedResponse<Platform>> {
    return this.platformsService.findAll(query);
  }

  @Get(':id')
  @Public()
  async findOne(@Param('id', ParseIntPipe) id: number): Promise<Platform> {
    return this.platformsService.findOne(id);
  }

  @Post()
  @Public()
  async create(@Body() createPlatformDto: CreatePlatformDto): Promise<Platform> {
    return this.platformsService.create(createPlatformDto);
  }

  @Put(':id')
  @Public()
  async update(
    @Param('id', ParseIntPipe) id: number,
    @Body() updatePlatformDto: UpdatePlatformDto,
  ): Promise<Platform> {
    return this.platformsService.update(id, updatePlatformDto);
  }

  @Delete(':id')
  @Public()
  @HttpCode(HttpStatus.NO_CONTENT)
  async remove(@Param('id', ParseIntPipe) id: number): Promise<void> {
    await this.platformsService.remove(id);
  }
}