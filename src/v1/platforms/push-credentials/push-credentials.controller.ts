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
import { PushCredentialsService } from './push-credentials.service';
import { CreatePushCredentialDto } from './dto/create-push-credential.dto';
import { UpdatePushCredentialDto } from './dto/update-push-credential.dto';
import { PushCredentialsQueryDto } from './dto/push-credentials-query.dto';
import { PaginatedResponse } from '../../common/interfaces/paginated-response.interface';
import { PushCredential } from './entities/push-credentials.entity';
import { Public } from '../../auth/decorators/public.decorator';
// import { Public } from 'src/v1/auth/decorators/public.decorator';

@Controller('v1/platforms/push-credentials')
export class PushCredentialsController {
  constructor(private readonly service: PushCredentialsService) {}

  @Post()
  @Public()
  create(@Body() createDto: CreatePushCredentialDto): Promise<PushCredential> {
    return this.service.create(createDto);
  }

  @Get(':platformId')
  @Public()
  findAll(
    @Param('platformId') platformId: string,
    @Query() query: PushCredentialsQueryDto,
  ): Promise<PaginatedResponse<PushCredential>> {
    return this.service.findAll(platformId, query);
  }

  @Get(':platformId/:id')
  @Public()
  findOne(@Param('id', ParseIntPipe) id: number): Promise<PushCredential> {
    return this.service.findOne(id);
  }

  @Patch(':id')
  @Public()
  update(
    @Param('id', ParseIntPipe) id: number,
    @Body() updateDto: UpdatePushCredentialDto,
  ): Promise<PushCredential> {
    return this.service.update(id, updateDto);
  }

  @Delete(':id')
  @Public()
  @HttpCode(HttpStatus.NO_CONTENT)
  remove(@Param('id', ParseIntPipe) id: number): Promise<void> {
    return this.service.remove(id);
  }
}