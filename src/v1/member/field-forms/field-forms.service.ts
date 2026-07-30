// src/modules/member-admin/member-admin.service.ts
import { Injectable, NotFoundException, BadRequestException, Logger } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository, LessThanOrEqual, MoreThanOrEqual } from 'typeorm';
import { MemberAdminAction } from './entities/member-admin-action.entity';
import { Payment } from '../../payment/entities/payment.entity';
import { MemberPurchasedPlan } from '../../payment/entities/member-purchased-plan.entity';
import { MemberFeatureUsage } from '../../payment/entities/member-feature-usage.entity';
import { Invoice } from '../../payment/entities/invoice.entity';
import { FeatureUsageHistory } from '../../payment/entities/feature-usage-history.entity';
import { MemberActionDto, MemberAdminQueryDto } from './dto/member-action.dto';

@Injectable()
export class MemberAdminService {
  private readonly logger = new Logger(MemberAdminService.name);

  constructor(
    @InjectRepository(MemberAdminAction)
    private readonly memberAdminRepository: Repository<MemberAdminAction>,
    @InjectRepository(Payment)
    private readonly paymentRepository: Repository<Payment>,
    @InjectRepository(MemberPurchasedPlan)
    private readonly purchasedPlanRepo: Repository<MemberPurchasedPlan>,
    @InjectRepository(MemberFeatureUsage)
    private readonly featureUsageRepo: Repository<MemberFeatureUsage>,
    @InjectRepository(Invoice)
    private readonly invoiceRepo: Repository<Invoice>,
    @InjectRepository(FeatureUsageHistory)
    private readonly usageHistoryRepo: Repository<FeatureUsageHistory>,
  ) {}

  async getMemberActions(memberId: number): Promise<MemberAdminAction> {
    let record = await this.memberAdminRepository.findOne({
      where: { member_id: memberId }
    });

    if (!record) {
      const newRecord = new MemberAdminAction();
      newRecord.member_id = memberId;
      newRecord.platform_id = 1;
      newRecord.is_blocked = 0;
      newRecord.is_deleted = 0;
      newRecord.caste_verification_status = 'not_submitted';
      newRecord.document_verification_status = 'not_submitted';
      record = await this.memberAdminRepository.save(newRecord);
    }

    return record;
  }

  async getAllMemberActions(query: MemberAdminQueryDto): Promise<any> {
    const { page = 1, limit = 10, filter } = query;
    const skip = (page - 1) * limit;

    const qb = this.memberAdminRepository.createQueryBuilder('admin');

    if (filter === 'blocked') {
      qb.andWhere('admin.is_blocked = :isBlocked', { isBlocked: 1 });
    } else if (filter === 'deleted') {
      qb.andWhere('admin.is_deleted = :isDeleted', { isDeleted: 1 });
    } else if (filter === 'caste_pending') {
      qb.andWhere('admin.caste_verification_status = :status', { status: 'pending' });
    } else if (filter === 'caste_verified') {
      qb.andWhere('admin.caste_verification_status = :status', { status: 'verified' });
    } else if (filter === 'caste_rejected') {
      qb.andWhere('admin.caste_verification_status = :status', { status: 'rejected' });
    } else if (filter === 'document_pending') {
      qb.andWhere('admin.document_verification_status = :status', { status: 'pending' });
    } else if (filter === 'document_verified') {
      qb.andWhere('admin.document_verification_status = :status', { status: 'verified' });
    } else if (filter === 'document_rejected') {
      qb.andWhere('admin.document_verification_status = :status', { status: 'rejected' });
    }

    qb.orderBy('admin.updated_at', 'DESC');

    const [data, total] = await qb.skip(skip).take(limit).getManyAndCount();

    return {
      data,
      meta: {
        page,
        limit,
        total,
        totalPages: Math.ceil(total / limit),
        hasNextPage: page < Math.ceil(total / limit),
        hasPreviousPage: page > 1
      }
    };
  }

  async performAction(actionDto: MemberActionDto, adminId: number): Promise<any> {
    const { 
      member_id, 
      action, 
      reason, 
      plan_id, 
      plan_name, 
      duration_id,
      duration_days,
      offer_id,
      plan_start_date, 
      plan_end_date, 
      plan_amount,
      discount_amount 
    } = actionDto;

    let record = await this.memberAdminRepository.findOne({
      where: { member_id }
    });

    if (!record) {
      const newRecord = new MemberAdminAction();
      newRecord.member_id = member_id;
      newRecord.platform_id = 1;
      newRecord.is_blocked = 0;
      newRecord.is_deleted = 0;
      newRecord.caste_verification_status = 'not_submitted';
      newRecord.document_verification_status = 'not_submitted';
      record = await this.memberAdminRepository.save(newRecord);
    }

    switch (action) {
      case 'block':
        if (record.is_blocked) {
          throw new BadRequestException('Member is already blocked');
        }
        if (record.is_deleted) {
          throw new BadRequestException('Cannot block a deleted member');
        }
        record.is_blocked = 1;
        record.blocked_at = new Date();
        record.blocked_by = adminId;
        record.block_reason = reason || null;
        break;

      case 'unblock':
        if (!record.is_blocked) {
          throw new BadRequestException('Member is not blocked');
        }
        record.is_blocked = 0;
        record.unblocked_at = new Date();
        record.unblocked_by = adminId;
        break;

      case 'delete':
        if (record.is_deleted) {
          throw new BadRequestException('Member is already deleted');
        }
        record.is_deleted = 1;
        record.deleted_at = new Date();
        record.deleted_by = adminId;
        record.delete_reason = reason || null;
        break;

      case 'restore':
        if (!record.is_deleted) {
          throw new BadRequestException('Member is not deleted');
        }
        record.is_deleted = 0;
        record.restored_at = new Date();
        record.restored_by = adminId;
        break;

      case 'assign_plan':
        // Validate required plan fields
        if (!plan_id) {
          throw new BadRequestException('Plan ID is required');
        }
        if (!plan_name) {
          throw new BadRequestException('Plan name is required');
        }
        
        const startDate = plan_start_date ? new Date(plan_start_date) : new Date();
        let endDate = plan_end_date ? new Date(plan_end_date) : null;
        
        // Calculate end date from duration if not provided
        if (!endDate && duration_days) {
          endDate = new Date(startDate);
          endDate.setDate(endDate.getDate() + duration_days);
        } else if (!endDate) {
          // Default 30 days
          endDate = new Date(startDate);
          endDate.setDate(endDate.getDate() + 30);
        }

        const finalAmount = plan_amount || 0;
        const discountAmount = discount_amount || 0;
        const originalAmount = finalAmount + discountAmount;

        // 1. Update Member Admin Actions table
        record.current_plan_id = plan_id;
        record.current_plan_name = plan_name;
        record.plan_duration_id = duration_id || null;
        record.plan_duration_days = duration_days || null;
        record.plan_offer_id = offer_id || null;
        record.plan_start_date = startDate;
        record.plan_end_date = endDate;
        record.plan_amount = finalAmount;
        record.plan_discount_amount = discountAmount;
        record.plan_assigned_at = new Date();
        record.plan_assigned_by = adminId;

        await this.memberAdminRepository.save(record);

        // 2. Create Payment record for admin-assigned plans
        const paymentRecord = new Payment();
        paymentRecord.memberId = member_id;
        paymentRecord.planId = plan_id;
        paymentRecord.durationId = duration_id || 0;
        paymentRecord.offerId = offer_id || 0;
        paymentRecord.amount = originalAmount;
        paymentRecord.discountAmount = discountAmount;
        paymentRecord.finalAmount = finalAmount;
        paymentRecord.razorpayOrderId = `admin_assign_${member_id}_${Date.now()}`;
        paymentRecord.razorpayPaymentId = `admin_manual_${adminId}_${Date.now()}`;
        paymentRecord.razorpaySignature = '';
        paymentRecord.status = 'paid';
        paymentRecord.notes = JSON.stringify({
          assigned_by: 'admin',
          admin_id: adminId,
          assigned_from: 'member_detail_page',
          plan_name: plan_name,
          duration_days: duration_days,
          offer_id: offer_id || null,
          discount_amount: discountAmount,
          original_amount: originalAmount,
          timestamp: new Date().toISOString(),
        });

        const savedPayment = await this.paymentRepository.save(paymentRecord);

        // 3. Create Purchased Plan record
        const purchasedPlan = new MemberPurchasedPlan();
        purchasedPlan.memberId = member_id;
        purchasedPlan.paymentId = savedPayment.id;
        purchasedPlan.planId = plan_id;
        purchasedPlan.planName = plan_name;
        purchasedPlan.durationId = duration_id || 0;
        purchasedPlan.durationDays = duration_days || 0;
        purchasedPlan.offerId = offer_id || 0;
        purchasedPlan.originalAmount = originalAmount;
        purchasedPlan.discountAmount = discountAmount;
        purchasedPlan.finalAmount = finalAmount;
        purchasedPlan.startDate = startDate;
        purchasedPlan.endDate = endDate;
        purchasedPlan.status = 'active';
        purchasedPlan.assignedBy = 'admin';
        purchasedPlan.adminId = adminId;

        const savedPlan = await this.purchasedPlanRepo.save(purchasedPlan);

        // 4. Initialize feature usage for the plan
        await this.initializeFeatureUsageForAdminPlan(savedPlan, plan_id);

        // 5. Generate Invoice for admin-assigned plan
        const durationText = duration_days ? `${duration_days} Days` : 'Custom Plan';
        const invoiceNumber = `INV-ADMIN-${Date.now()}-${savedPayment.id}`;
        
        const invoice = new Invoice();
        invoice.invoiceNumber = invoiceNumber;
        invoice.memberId = member_id;
        invoice.paymentId = savedPayment.id;
        invoice.purchasedPlanId = savedPlan.id;
        invoice.invoiceDate = new Date();
        invoice.dueDate = new Date();
        invoice.planName = plan_name;
        invoice.durationDays = duration_days || 0;
        invoice.durationText = durationText;
        invoice.subtotal = originalAmount;
        invoice.discountAmount = discountAmount;
        invoice.discountPercentage = 0;
        invoice.offerName = '';
        invoice.taxAmount = 0;
        invoice.taxPercentage = 0;
        invoice.totalAmount = finalAmount;
        invoice.paymentStatus = 'paid';
        invoice.paymentDate = new Date();
        invoice.paymentMethod = 'admin_manual';
        invoice.transactionId = savedPayment.razorpayPaymentId;
        invoice.billingAddress = '';
        invoice.gstNumber = '';
        invoice.companyName = '';
        invoice.notes = `Plan assigned by Admin (ID: ${adminId}) - ${plan_name}`;

        const savedInvoice = await this.invoiceRepo.save(invoice);

        // Update the admin action to reference payment and plan
        record.plan_payment_id = savedPlan.id;
        await this.memberAdminRepository.save(record);

        this.logger.log(`Plan assigned by admin ${adminId} to member ${member_id}: ${plan_name}`);

        return {
          success: true,
          message: 'Plan assigned successfully by admin',
          data: {
            admin_action: record,
            payment: savedPayment,
            purchased_plan: savedPlan,
            invoice: savedInvoice
          }
        };

      case 'send_caste_verification':
        if (record.caste_verification_status === 'verified') {
          throw new BadRequestException('Caste already verified');
        }
        if (record.is_blocked || record.is_deleted) {
          throw new BadRequestException('Cannot send verification to blocked/deleted member');
        }
        record.caste_verification_flag_sent_at = new Date();
        record.caste_verification_flag_sent_by = adminId;
        if (record.caste_verification_status === 'not_submitted') {
          record.caste_verification_status = 'pending';
        }
        break;

      case 'accept_caste':
        if (record.caste_verification_status !== 'pending') {
          throw new BadRequestException('No pending caste verification found');
        }
        if (!record.caste_verification_document_path) {
          throw new BadRequestException('No document uploaded for verification');
        }
        record.caste_verification_status = 'verified';
        record.caste_verification_verified_at = new Date();
        record.caste_verification_verified_by = adminId;
        break;

      case 'reject_caste':
        if (record.caste_verification_status !== 'pending') {
          throw new BadRequestException('No pending caste verification found');
        }
        record.caste_verification_status = 'rejected';
        record.caste_verification_rejected_at = new Date();
        record.caste_verification_rejected_by = adminId;
        record.caste_verification_rejection_reason = reason || null;
        break;

      case 'send_document_verification':
        if (record.document_verification_status === 'verified') {
          throw new BadRequestException('Documents already verified');
        }
        if (record.is_blocked || record.is_deleted) {
          throw new BadRequestException('Cannot send verification to blocked/deleted member');
        }
        record.document_verification_flag_sent_at = new Date();
        record.document_verification_flag_sent_by = adminId;
        if (record.document_verification_status === 'not_submitted') {
          record.document_verification_status = 'pending';
        }
        break;

      case 'accept_document':
        if (record.document_verification_status !== 'pending') {
          throw new BadRequestException('No pending document verification found');
        }
        if (!record.document_verification_document_path) {
          throw new BadRequestException('No document uploaded for verification');
        }
        record.document_verification_status = 'verified';
        record.document_verification_verified_at = new Date();
        record.document_verification_verified_by = adminId;
        break;

      case 'reject_document':
        if (record.document_verification_status !== 'pending') {
          throw new BadRequestException('No pending document verification found');
        }
        record.document_verification_status = 'rejected';
        record.document_verification_rejected_at = new Date();
        record.document_verification_rejected_by = adminId;
        record.document_verification_rejection_reason = reason || null;
        break;

      case 'cancel_plan':
        if (!record.current_plan_id) {
          throw new BadRequestException('Member does not have an active plan');
        }
        
        // Cancel the purchased plan record
        const activePlan = await this.purchasedPlanRepo.findOne({
          where: {
            memberId: member_id,
            status: 'active',
            endDate: MoreThanOrEqual(new Date())
          },
          order: { createdAt: 'DESC' }
        });

        if (activePlan) {
          await this.purchasedPlanRepo.update(
            { id: activePlan.id },
            {
              status: 'cancelled',
              cancelledAt: new Date(),
              cancelledBy: adminId,
              cancellationReason: reason || 'Cancelled by admin'
            }
          );
        }
        
        // Store cancelled plan info in notes before clearing
        record.cancelled_plan_id = record.current_plan_id;
        record.cancelled_plan_name = record.current_plan_name;
        record.plan_cancelled_at = new Date();
        record.plan_cancelled_by = adminId;
        
        // Clear plan information
        record.current_plan_id = 0;
        record.current_plan_name = '';
        record.plan_duration_id = null;
        record.plan_duration_days = null;
        record.plan_offer_id = null;
        record.plan_start_date = null;
        record.plan_end_date = null;
        record.plan_amount = 0;
        record.plan_discount_amount = null;
        
        this.logger.log(`Plan cancelled by admin ${adminId} for member ${member_id}`);
        break;

      default:
        throw new BadRequestException(`Unknown action: ${action}`);
    }

    await this.memberAdminRepository.save(record);
    return { 
      success: true, 
      message: `${action.replace(/_/g, ' ')} completed successfully`, 
      data: record 
    };
  }

  private async initializeFeatureUsageForAdminPlan(purchasedPlan: MemberPurchasedPlan, planId: number) {
    // Fetch plan features - you'll need to inject PlanFeature repository
    // This is a placeholder - in production, fetch from tbl_plan_features
    const features = [
      { id: 1, name: 'Profile Views', units: '100/month' },
      { id: 2, name: 'Send Interests', units: '50/month' },
      { id: 3, name: 'Chat Messages', units: 'Unlimited' },
    ];

    for (const feature of features) {
      let totalUnits = feature.units;
      let resetFrequency = 'monthly';
      
      if (totalUnits !== 'Unlimited') {
        const match = totalUnits.match(/(\d+)\/(\w+)/);
        if (match) {
          totalUnits = match[1];
          const frequency = match[2].toLowerCase();
          if (frequency === 'day') resetFrequency = 'daily';
          else if (frequency === 'week') resetFrequency = 'weekly';
          else if (frequency === 'month') resetFrequency = 'monthly';
        }
      } else if (totalUnits === 'Unlimited') {
        totalUnits = 'Unlimited';
        resetFrequency = 'never';
      }

      const now = new Date();
      let nextResetDate = new Date();
      if (resetFrequency === 'daily') {
        nextResetDate.setDate(nextResetDate.getDate() + 1);
      } else if (resetFrequency === 'weekly') {
        nextResetDate.setDate(nextResetDate.getDate() + 7);
      } else if (resetFrequency === 'monthly') {
        nextResetDate.setMonth(nextResetDate.getMonth() + 1);
      }

      const featureUsage = new MemberFeatureUsage();
      featureUsage.memberId = purchasedPlan.memberId;
      featureUsage.purchasedPlanId = purchasedPlan.id;
      featureUsage.featureId = feature.id;
      featureUsage.featureName = feature.name;
      featureUsage.totalUnits = totalUnits;
      featureUsage.usedUnits = 0;
      featureUsage.resetFrequency = resetFrequency;
      featureUsage.lastResetDate = now;
      featureUsage.nextResetDate = nextResetDate;

      await this.featureUsageRepo.save(featureUsage);
    }
  }

  async updateCasteDocument(
    memberId: number, 
    documentPath: string, 
    documentName: string,
    adminId?: number
  ): Promise<void> {
    let record = await this.memberAdminRepository.findOne({
      where: { member_id: memberId }
    });

    if (!record) {
      const newRecord = new MemberAdminAction();
      newRecord.member_id = memberId;
      newRecord.platform_id = 1;
      newRecord.is_blocked = 0;
      newRecord.is_deleted = 0;
      newRecord.caste_verification_status = 'pending';
      newRecord.document_verification_status = 'not_submitted';
      record = await this.memberAdminRepository.save(newRecord);
    }

    record.caste_verification_document_path = documentPath;
    record.caste_verification_document_name = documentName;
    record.caste_verification_submitted_at = new Date();
    record.caste_verification_status = 'pending';
    record.caste_verification_rejected_at = null;
    record.caste_verification_rejected_by = null;
    record.caste_verification_rejection_reason = null;

    await this.memberAdminRepository.save(record);
    this.logger.log(`Caste document uploaded for member ${memberId}`);
  }

  async updateDocumentVerification(
    memberId: number, 
    documentPath: string, 
    documentName: string,
    adminId?: number
  ): Promise<void> {
    let record = await this.memberAdminRepository.findOne({
      where: { member_id: memberId }
    });

    if (!record) {
      const newRecord = new MemberAdminAction();
      newRecord.member_id = memberId;
      newRecord.platform_id = 1;
      newRecord.is_blocked = 0;
      newRecord.is_deleted = 0;
      newRecord.caste_verification_status = 'not_submitted';
      newRecord.document_verification_status = 'pending';
      record = await this.memberAdminRepository.save(newRecord);
    }

    record.document_verification_document_path = documentPath;
    record.document_verification_document_name = documentName;
    record.document_verification_submitted_at = new Date();
    record.document_verification_status = 'pending';
    record.document_verification_rejected_at = null;
    record.document_verification_rejected_by = null;
    record.document_verification_rejection_reason = null;

    await this.memberAdminRepository.save(record);
    this.logger.log(`Document uploaded for member ${memberId}`);
  }

  async getMemberPlanDetails(memberId: number) {
    const activePlan = await this.purchasedPlanRepo.findOne({
      where: {
        memberId: memberId,
        status: 'active',
        startDate: LessThanOrEqual(new Date()),
        endDate: MoreThanOrEqual(new Date())
      },
      relations: ['payment'],
      order: { createdAt: 'DESC' }
    });

    if (!activePlan) {
      return {
        hasActivePlan: false,
        message: 'No active plan found'
      };
    }

    const features = await this.featureUsageRepo.find({
      where: {
        memberId: memberId,
        purchasedPlanId: activePlan.id
      }
    });

    const invoices = await this.invoiceRepo.find({
      where: { memberId: memberId },
      order: { createdAt: 'DESC' },
      take: 5
    });

    return {
      hasActivePlan: true,
      currentPlan: {
        id: activePlan.id,
        planName: activePlan.planName,
        startDate: activePlan.startDate,
        endDate: activePlan.endDate,
        daysRemaining: Math.ceil((activePlan.endDate.getTime() - new Date().getTime()) / (1000 * 60 * 60 * 24)),
        status: activePlan.status,
        amount: activePlan.finalAmount,
        assignedBy: activePlan.assignedBy,
        assignedAt: activePlan.createdAt
      },
      features: features.map(f => ({
        name: f.featureName,
        total: f.totalUnits,
        used: f.usedUnits,
        remaining: f.totalUnits === 'Unlimited' ? 'Unlimited' : parseInt(f.totalUnits) - f.usedUnits,
        resetFrequency: f.resetFrequency,
        nextResetDate: f.nextResetDate,
        usagePercentage: f.totalUnits !== 'Unlimited' ? (f.usedUnits / parseInt(f.totalUnits)) * 100 : 0
      })),
      recentInvoices: invoices
    };
  }
}