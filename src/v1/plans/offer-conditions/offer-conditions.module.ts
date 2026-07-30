import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { OfferConditionsService } from './offer-conditions.service';
import { OfferConditionsController } from './offer-conditions.controller';
import { OfferCondition } from '../entities/offer-condition.entity';
import { DeviceType } from '../entities/device-type.entity';

@Module({
  imports: [TypeOrmModule.forFeature([OfferCondition, DeviceType])],
  controllers: [OfferConditionsController],
  providers: [OfferConditionsService],
  exports: [OfferConditionsService],
})
export class OfferConditionsModule {}