import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { PaymentController } from './payment.controller';
import { PaymentService } from './payment.service';
import { Payment } from './entities/payment.entity';
// import { MemberAdminAction } from '../field-forms/entities/member-admin-action.entity';
import { MemberAdminAction } from '../member/field-forms/entities/member-admin-action.entity';
import { MemberPurchasedPlan } from './entities/member-purchased-plan.entity';
import { MemberFeatureUsage } from './entities/member-feature-usage.entity';
import { Invoice } from './entities/invoice.entity';
import { FeatureUsageHistory } from './entities/feature-usage-history.entity';

@Module({
  imports: [
    TypeOrmModule.forFeature([Payment, MemberAdminAction, MemberAdminAction, MemberPurchasedPlan, 
      MemberFeatureUsage, Invoice, FeatureUsageHistory]),
  ],
  controllers: [PaymentController],
  providers: [PaymentService],
  exports: [PaymentService],
})
export class PaymentModule {}