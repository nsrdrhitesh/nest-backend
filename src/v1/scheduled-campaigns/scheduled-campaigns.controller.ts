// D:\Next-Nest\Matrimony\backedn-repo\src\v1\scheduled-campaigns\scheduled-campaigns.controller.ts
import { Controller, Get, Param, ParseIntPipe } from '@nestjs/common';
// import { RolesService } from './scheduled-campaigns.servicee';
import { ScheduledCampaignsService } from './scheduled-campaigns.service';
import { Public } from '../auth/decorators/public.decorator';

@Controller('v1/scheduled-campaigns')
export class ScheduledCampaignsController {
  constructor(private readonly service: ScheduledCampaignsService) {}

  @Get('stats/:platformId')
  @Public()
  async getCampaignStats(@Param('platformId', ParseIntPipe) platformId: number) {
    return this.service.getCampaignStats(platformId);
  }
}