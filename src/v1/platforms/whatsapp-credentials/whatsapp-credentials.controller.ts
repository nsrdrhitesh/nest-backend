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
import { WhatsAppCredentialsService } from './whatsapp-credentials.service';
import { CreateWhatsAppCredentialDto } from './dto/create-whatsapp-credential.dto';
import { UpdateWhatsAppCredentialDto } from './dto/update-whatsapp-credential.dto';
import { WhatsAppCredentialsQueryDto } from './dto/whatsapp-credentials-query.dto';
import { PaginatedResponse } from '../../common/interfaces/paginated-response.interface';
import { WhatsAppCredential } from './entities/whatsapp-credentials.entity';
import { Public } from '../../auth/decorators/public.decorator';
// import { Public } from 'src/v1/auth/decorators/public.decorator';

@Controller('v1/platforms/whatsapp-credentials')
export class WhatsAppCredentialsController {
  constructor(private readonly service: WhatsAppCredentialsService) {}

  @Post()
  @Public()
  create(@Body() createDto: CreateWhatsAppCredentialDto): Promise<WhatsAppCredential> {
    return this.service.create(createDto);
  }

  @Get(':platformId')
  @Public()
  findAll(
    @Param('platformId') platformId: string,
    @Query() query: WhatsAppCredentialsQueryDto,
  ): Promise<PaginatedResponse<WhatsAppCredential>> {
    return this.service.findAll(platformId, query);
  }

  @Get(':platformId/:id')
  @Public()
  findOne(@Param('id', ParseIntPipe) id: number): Promise<WhatsAppCredential> {
    return this.service.findOne(id);
  }

  @Patch(':id')
  @Public()
  update(
    @Param('id', ParseIntPipe) id: number,
    @Body() updateDto: UpdateWhatsAppCredentialDto,
  ): Promise<WhatsAppCredential> {
    return this.service.update(id, updateDto);
  }

  @Delete(':id')
  @Public()
  @HttpCode(HttpStatus.NO_CONTENT)
  remove(@Param('id', ParseIntPipe) id: number): Promise<void> {
    return this.service.remove(id);
  }
}