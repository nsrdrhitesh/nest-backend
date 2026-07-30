import { Controller, Get, Query } from '@nestjs/common';
import { DashboardService } from './dashboard.service';
import { Public } from '../auth/decorators/public.decorator';

@Controller('v1/dashboard')
export class DashboardController {
  constructor(private readonly dashboardService: DashboardService) {}

  @Get('stats')
  @Public()
  async getStats(@Query('platform_id') platformId: string) {
    return this.dashboardService.getPlatformStats(Number(platformId));
  }
}
// v1/dashboard/stats