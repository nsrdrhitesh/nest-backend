import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ScheduledCampaignsService } from './scheduled-campaigns.service';
import { ScheduledCampaignsController } from './scheduled-campaigns.controller';
import { WhatsAppMessage } from './entities/whatsapp-message.entity';
import { PushNotification } from './entities/push-notification.entity';
import { Scheduler } from './entities/scheduler.entity';

@Module({
  imports: [TypeOrmModule.forFeature([WhatsAppMessage, PushNotification, Scheduler])],
  controllers: [ScheduledCampaignsController],
    providers: [ScheduledCampaignsService],
})
export class ScheduledCampaignsModule {}
