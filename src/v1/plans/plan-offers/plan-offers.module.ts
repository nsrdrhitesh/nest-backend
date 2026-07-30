import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { PlanOffersService } from './plan-offers.service';
import { PlanOffersController } from './plan-offers.controller';
import { PlanOffer } from '../entities/plan-offer.entity';

@Module({
  imports: [TypeOrmModule.forFeature([PlanOffer])],
  controllers: [PlanOffersController],
  providers: [PlanOffersService],
  exports: [PlanOffersService],
})
export class PlanOffersModule {}