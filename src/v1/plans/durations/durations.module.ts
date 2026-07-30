import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { DurationsService } from './durations.service';
import { DurationsController } from './durations.controller';
import { Duration } from '../entities/duration.entity';

@Module({
  imports: [TypeOrmModule.forFeature([Duration])],
  controllers: [DurationsController],
  providers: [DurationsService],
  exports: [DurationsService],
})
export class DurationsModule {}