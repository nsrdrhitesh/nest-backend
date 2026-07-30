import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { SchedulersService } from './schedulers.service';
import { SchedulersController } from './schedulers.controller';
import { Scheduler } from '../entities/scheduler.entity';

@Module({
  imports: [TypeOrmModule.forFeature([Scheduler])],
  controllers: [SchedulersController],
  providers: [SchedulersService],
  exports: [SchedulersService],
})
export class SchedulersModule {}