import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { WhatsAppMessagesService } from './whatsapp-messages.service';
import { WhatsAppMessagesController } from './whatsapp-messages.controller';
import { WhatsAppMessage } from '../entities/whatsapp-message.entity';

@Module({
  imports: [TypeOrmModule.forFeature([WhatsAppMessage])],
  controllers: [WhatsAppMessagesController],
  providers: [WhatsAppMessagesService],
  exports: [WhatsAppMessagesService],
})
export class WhatsAppMessagesModule {}