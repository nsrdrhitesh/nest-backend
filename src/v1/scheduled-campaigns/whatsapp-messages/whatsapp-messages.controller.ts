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
import { WhatsAppMessagesService } from './whatsapp-messages.service';
import { CreateWhatsAppMessageDto } from './dto/create-whatsapp-messages.dto';
import { UpdateWhatsAppMessageDto } from './dto/update-whatsapp-messages.dto';
import { WhatsAppMessagesQueryDto } from './dto/whatsapp-messages-query.dto';
import { PaginatedResponse } from '../../common/interfaces/paginated-response.interface';
import { WhatsAppMessage } from '../entities/whatsapp-message.entity';
import { Public } from '../../auth/decorators/public.decorator';
// import { Public } from 'src/v1/auth/decorators/public.decorator';

@Controller('v1/scheduled-campaigns/whatsapp-messages')
export class WhatsAppMessagesController {
  constructor(private readonly service: WhatsAppMessagesService) {}

  @Post()
  @Public()
  @HttpCode(HttpStatus.CREATED)
  create(@Body() createDto: CreateWhatsAppMessageDto): Promise<WhatsAppMessage> {
    return this.service.create(createDto);
  }

  @Get(':platformId')
  @Public()
  findAll(
    @Param('platformId') platformId: string,
    @Query() query: WhatsAppMessagesQueryDto,
  ): Promise<PaginatedResponse<WhatsAppMessage>> {
    return this.service.findAll(platformId, query);
  }

  @Get('stats/:platformId')
  @Public()
  getStats(@Param('platformId') platformId: string): Promise<any> {
    return this.service.getStats(platformId);
  }

  @Get(':platformId/:id')
  @Public()
  findOne(@Param('id', ParseIntPipe) id: number): Promise<WhatsAppMessage> {
    return this.service.findOne(id);
  }

  @Patch(':id')
  @Public()
  update(
    @Param('id', ParseIntPipe) id: number,
    @Body() updateDto: UpdateWhatsAppMessageDto,
  ): Promise<WhatsAppMessage> {
    return this.service.update(id, updateDto);
  }

  @Delete(':id')
  @Public()
  @HttpCode(HttpStatus.NO_CONTENT)
  remove(@Param('id', ParseIntPipe) id: number): Promise<void> {
    return this.service.remove(id);
  }
}