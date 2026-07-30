import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { WhatsAppCredentialsService } from './whatsapp-credentials.service';
import { WhatsAppCredentialsController } from './whatsapp-credentials.controller';
import { WhatsAppCredential } from './entities/whatsapp-credentials.entity';

@Module({
  imports: [TypeOrmModule.forFeature([WhatsAppCredential])],
  controllers: [WhatsAppCredentialsController],
  providers: [WhatsAppCredentialsService],
  exports: [WhatsAppCredentialsService],
})
export class WhatsAppCredentialsModule {}