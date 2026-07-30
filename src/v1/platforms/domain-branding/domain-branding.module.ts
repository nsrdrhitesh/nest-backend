// domain-branding.module.ts
import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { DomainBranding } from './entities/domain-branding.entity';
import { DomainBrandingService } from './domain-branding.service';
import { DomainBrandingController } from './domain-branding.controller';

@Module({
  imports: [TypeOrmModule.forFeature([DomainBranding])],
  controllers: [DomainBrandingController],
  providers: [DomainBrandingService],
  exports: [DomainBrandingService],
})
export class DomainBrandingModule {}