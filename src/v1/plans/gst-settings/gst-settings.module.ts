import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { GstSettingsService } from './gst-settings.service';
import { GstSettingsController } from './gst-settings.controller';
import { GstSetting } from '../entities/gst-setting.entity';

@Module({
  imports: [TypeOrmModule.forFeature([GstSetting])],
  controllers: [GstSettingsController],
  providers: [GstSettingsService],
  exports: [GstSettingsService],
})
export class GstSettingsModule {}