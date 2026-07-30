// src/v1/platforms/domain-payment-config/domain-payment-config.module.ts
import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { DomainPaymentConfig } from './entities/domain-payment-config.entity';
import { DomainPaymentConfigService } from './domain-payment-config.service';
import { DomainPaymentConfigController } from './domain-payment-config.controller';

@Module({
  imports: [TypeOrmModule.forFeature([DomainPaymentConfig])],
  controllers: [DomainPaymentConfigController],
  providers: [DomainPaymentConfigService],
  exports: [DomainPaymentConfigService],
})
export class DomainPaymentConfigModule {}