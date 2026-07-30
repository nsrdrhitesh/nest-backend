import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { DomainSeoCodesService } from './domain-seo-codes.service';
import { DomainSeoCodesController } from './domain-seo-codes.controller';
import { DomainSeoCode } from './entities/domain-seo-codes.entity';

@Module({
  imports: [TypeOrmModule.forFeature([DomainSeoCode])],
  controllers: [DomainSeoCodesController],
  providers: [DomainSeoCodesService],
  exports: [DomainSeoCodesService], // optional — if needed in other modules
})
export class DomainSeoCodesModule {}