// D:\Next-Nest\Matrimony\backedn-repo\src\v1\scheduled-campaigns\scheduled-campaigns.service.ts
import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository, IsNull, Between } from 'typeorm';
import { WhatsAppMessage } from './entities/whatsapp-message.entity';
import { PushNotification } from './entities/push-notification.entity';
import { Scheduler } from './entities/scheduler.entity';

@Injectable()
export class ScheduledCampaignsService {
  constructor(
    @InjectRepository(WhatsAppMessage)
    private whatsAppMessageRepo: Repository<WhatsAppMessage>,
    @InjectRepository(PushNotification)
    private pushNotificationRepo: Repository<PushNotification>,
    @InjectRepository(Scheduler)
    private schedulerRepo: Repository<Scheduler>,
  ) {}

  async getCampaignStats(platformId: number): Promise<any> {
    try {
      // Get total WhatsApp messages count
      const totalWhatsApp = await this.whatsAppMessageRepo.count({
        where: { platformId, deletedAt: IsNull() }
      });

      // Get total Push notifications count
      const totalPush = await this.pushNotificationRepo.count({
        where: { platformId, deletedAt: IsNull() }
      });

      const totalCampaigns = totalWhatsApp + totalPush;

      // Get active campaigns
      const activeWhatsApp = await this.whatsAppMessageRepo.count({
        where: { platformId, isActive: 1, deletedAt: IsNull() }
      });

      const activePush = await this.pushNotificationRepo.count({
        where: { platformId, isActive: 1, deletedAt: IsNull() }
      });

      const activeCampaigns = activeWhatsApp + activePush;

      // Get scheduled for today
      const today = new Date();
      today.setHours(0, 0, 0, 0);
      const tomorrow = new Date(today);
      tomorrow.setDate(tomorrow.getDate() + 1);

      const scheduledToday = await this.schedulerRepo.count({
        where: {
          platformId,
          isActive: 1,
          deletedAt: IsNull(),
          scheduleDate: Between(today, tomorrow)
        }
      });

      // Get pending approval campaigns
      const pendingApproval = await this.whatsAppMessageRepo.count({
        where: { 
          platformId, 
          isActive: 0, 
          deletedAt: IsNull() 
        }
      });

      // Calculate success rate
      const successRate = totalCampaigns > 0 
        ? Math.round((activeCampaigns / totalCampaigns) * 100)
        : 0;

      return {
        success: true,
        data: {
          totalCampaigns,
          activeCampaigns,
          scheduledToday,
          pendingApproval,
          successRate
        },
        timestamp: new Date().toISOString(),
        path: `/v1/scheduled-campaigns/stats/${platformId}`
      };
    } catch (error) {
      return {
        success: false,
        message: error.message,
        timestamp: new Date().toISOString(),
        path: `/v1/scheduled-campaigns/stats/${platformId}`
      };
    }
  }
}