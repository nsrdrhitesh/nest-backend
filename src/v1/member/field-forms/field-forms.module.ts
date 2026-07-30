// src/modules/member-admin/member-admin.module.ts
import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { MemberAdminController } from './field-forms.controller';
import { MemberAdminService } from './field-forms.service';
import { MemberAdminAction } from './entities/member-admin-action.entity';
import { Payment } from '../../payment/entities/payment.entity';

import { MemberPurchasedPlan } from '../../payment/entities/member-purchased-plan.entity';
import { MemberFeatureUsage } from '../../payment/entities/member-feature-usage.entity';
import { Invoice } from '../../payment/entities/invoice.entity';
import { FeatureUsageHistory } from '../../payment/entities/feature-usage-history.entity';

@Module({
  imports: [TypeOrmModule.forFeature([MemberAdminAction, Payment, 
    MemberPurchasedPlan, MemberFeatureUsage, Invoice, FeatureUsageHistory])],
  controllers: [MemberAdminController],
  providers: [MemberAdminService],
  exports: [MemberAdminService]
})
export class MemberAdminModule {}