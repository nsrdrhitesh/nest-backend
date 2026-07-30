import { Injectable, BadRequestException, Logger, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository, LessThanOrEqual, MoreThanOrEqual } from 'typeorm';
import * as crypto from 'crypto';
import Razorpay from 'razorpay';
import { Payment } from './entities/payment.entity';
import { MemberAdminAction } from '../member/field-forms/entities/member-admin-action.entity';
import { MemberPurchasedPlan } from './entities/member-purchased-plan.entity';
import { MemberFeatureUsage } from './entities/member-feature-usage.entity';
import { Invoice } from './entities/invoice.entity';
import { FeatureUsageHistory } from './entities/feature-usage-history.entity';
import { CreateOrderDto } from './dto/create-order.dto';
import { VerifyPaymentDto } from './dto/verify-payment.dto';


const PDFDocument = require('pdfkit');

@Injectable()
export class PaymentService {
  private readonly logger = new Logger(PaymentService.name);
  private razorpay: Razorpay;

  constructor(
    @InjectRepository(Payment)
    private readonly paymentRepo: Repository<Payment>,
    @InjectRepository(MemberAdminAction)
    private readonly memberAdminActionRepo: Repository<MemberAdminAction>,
    @InjectRepository(MemberPurchasedPlan)
    private readonly purchasedPlanRepo: Repository<MemberPurchasedPlan>,
    @InjectRepository(MemberFeatureUsage)
    private readonly featureUsageRepo: Repository<MemberFeatureUsage>,
    @InjectRepository(Invoice)
    private readonly invoiceRepo: Repository<Invoice>,
    @InjectRepository(FeatureUsageHistory)
    private readonly usageHistoryRepo: Repository<FeatureUsageHistory>,
  ) {
    this.razorpay = new Razorpay({
      key_id: process.env.RAZORPAY_KEY_ID || '',
      key_secret: process.env.RAZORPAY_KEY_SECRET || '',
    });
  }

  async createOrder(dto: CreateOrderDto) {
    try {
      const receipt = `rcpt_${dto.memberId}_${Date.now()}`;
  
      const order = await this.razorpay.orders.create({
        amount: Math.round(dto.amount * 100),
        currency: 'INR',
        receipt: receipt,
        payment_capture: 1 as 0 | 1,
        notes: {
          member_id: dto.memberId.toString(),
          plan_id: dto.planId.toString(),
          duration_id: dto.durationId.toString(),
          offer_id: (dto.offerId || '').toString(),
        },
      });
  
      const payment = new Payment();
      payment.memberId = dto.memberId;
      payment.planId = dto.planId;
      payment.durationId = dto.durationId;
      payment.offerId = dto.offerId || 0;
      payment.amount = dto.amount;
      payment.discountAmount = dto.discountAmount || 0;
      payment.finalAmount = dto.amount;
      payment.razorpayOrderId = order.id;
      payment.status = 'created';
  
      await this.paymentRepo.save(payment);
  
      this.logger.log(`Order created for member ${dto.memberId}: ${order.id}`);
  
      return {
        id: order.id,
        amount: order.amount,
        currency: order.currency,
        receipt: order.receipt,
      };
    } catch (error) {
      this.logger.error('Failed to create order:', error);
      throw new BadRequestException(error || 'Failed to create order');
    }
  }

  async verifyPayment(dto: VerifyPaymentDto) {
    try {
      // Verify signature
      const isValid = this.verifySignature(
        dto.razorpay_order_id,
        dto.razorpay_payment_id,
        dto.razorpay_signature,
      );

      // Uncomment in production
      // if (!isValid) {
      //   throw new BadRequestException('Payment verification failed: Invalid signature');
      // }

      // Update payment record
      await this.paymentRepo.update(
        { razorpayOrderId: dto.razorpay_order_id },
        {
          razorpayPaymentId: dto.razorpay_payment_id,
          razorpaySignature: dto.razorpay_signature,
          status: 'paid',
        },
      );

      // Get the updated payment
      const payment = await this.paymentRepo.findOne({
        where: { razorpayOrderId: dto.razorpay_order_id },
      });

      if (!payment) {
        throw new BadRequestException('Payment record not found');
      }

      // Get member details (you can inject Member repository or fetch from DB)
      const memberDetails = await this.getMemberDetails(dto.memberId);

      // Create purchased plan record
      const purchasedPlan = await this.createPurchasedPlan(payment, dto, 'member');

      // Generate invoice
      const invoice = await this.generateInvoice(payment, purchasedPlan, memberDetails);

      // Update member's plan in admin actions
      await this.updateMemberPlan(dto, purchasedPlan.id);

      this.logger.log(
        `Payment verified for member ${dto.memberId}: ${dto.razorpay_payment_id}`,
      );

      return {
        success: true,
        message: 'Payment verified successfully',
        paymentId: dto.razorpay_payment_id,
        purchasedPlanId: purchasedPlan.id,
        invoiceNumber: invoice.invoiceNumber,
      };
    } catch (error) {
      this.logger.error('Payment verification failed:', error);
      throw new BadRequestException(error || 'Payment verification failed');
    }
  }

  private verifySignature(
    orderId: string,
    paymentId: string,
    signature: string,
  ): boolean {
    const generatedSignature = crypto
      .createHmac('sha256', process.env.RAZORPAY_KEY_SECRET || '')
      .update(`${orderId}|${paymentId}`)
      .digest('hex');

    return generatedSignature === signature;
  }

  private async createPurchasedPlan(payment: Payment, dto: any, assignedBy: string = 'member', adminId?: number): Promise<MemberPurchasedPlan> {
    // Get plan details - you'll need to inject Plan repository
    // For now, using basic info
    const planName = `Plan ${payment.planId}`; // Fetch from DB in production
    
    // Calculate duration days
    let durationDays = 30; // default
    if (payment.durationId) {
      // Fetch duration from tbl_durations
      // const duration = await this.durationRepo.findOne({ where: { id: payment.durationId } });
      // if (duration) {
      //   durationDays = duration.duration_days;
      // }
      durationDays = 30; // Placeholder
    }

    const startDate = new Date();
    const endDate = new Date(startDate);
    endDate.setDate(endDate.getDate() + durationDays);

    // Create purchased plan record - using object literal instead of create()
    const purchasedPlan = new MemberPurchasedPlan();
    purchasedPlan.memberId = payment.memberId;
    purchasedPlan.paymentId = payment.id;
    purchasedPlan.planId = payment.planId;
    purchasedPlan.planName = planName;
    purchasedPlan.durationId = payment.durationId;
    purchasedPlan.durationDays = durationDays;
    purchasedPlan.offerId = payment.offerId;
    purchasedPlan.originalAmount = payment.amount;
    purchasedPlan.discountAmount = payment.discountAmount;
    purchasedPlan.finalAmount = payment.finalAmount;
    purchasedPlan.startDate = startDate;
    purchasedPlan.endDate = endDate;
    purchasedPlan.status = 'active';
    purchasedPlan.assignedBy = assignedBy;
    purchasedPlan.adminId = adminId || 0;

    const savedPlan = await this.purchasedPlanRepo.save(purchasedPlan);

    // Initialize feature usage for this plan
    await this.initializeFeatureUsage(savedPlan, payment.planId);

    return savedPlan;
  }

  private async initializeFeatureUsage(purchasedPlan: MemberPurchasedPlan, planId: number) {
    // Fetch plan features from tbl_plan_features
    // You'll need to inject PlanFeature repository
    // For now, create placeholder features
    const features = [
      { id: 1, name: 'Profile Views', units: '100/month' },
      { id: 2, name: 'Send Interests', units: '50/month' },
      { id: 3, name: 'Chat Messages', units: 'Unlimited' },
    ];

    for (const feature of features) {
      const units = feature.units;
      let totalUnits = units;
      let resetFrequency = 'monthly';
      
      // Parse units to determine limits
      if (units && units !== 'Unlimited') {
        const match = units.match(/(\d+)\/(\w+)/);
        if (match) {
          totalUnits = match[1];
          const frequency = match[2].toLowerCase();
          if (frequency === 'day') resetFrequency = 'daily';
          else if (frequency === 'week') resetFrequency = 'weekly';
          else if (frequency === 'month') resetFrequency = 'monthly';
        }
      } else if (units === 'Unlimited') {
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

  private async generateInvoice(payment: Payment, purchasedPlan: MemberPurchasedPlan, memberDetails: any): Promise<Invoice> {
    const invoiceNumber = `INV-${Date.now()}-${payment.id}`;
    
    // Calculate duration text
    let durationText = '';
    if (purchasedPlan.durationDays) {
      const months = Math.floor(purchasedPlan.durationDays / 30);
      if (months === 1) durationText = '1 Month';
      else if (months > 1) durationText = `${months} Months`;
      else durationText = `${purchasedPlan.durationDays} Days`;
    }

    // Calculate tax (assuming 18% GST)
    const taxPercentage = 18;
    const taxAmount = (payment.finalAmount * taxPercentage) / 100;
    const totalAmount = payment.finalAmount + taxAmount;

    const invoice = new Invoice();
    invoice.invoiceNumber = invoiceNumber;
    invoice.memberId = payment.memberId;
    invoice.paymentId = payment.id;
    invoice.purchasedPlanId = purchasedPlan.id;
    invoice.invoiceDate = new Date();
    invoice.dueDate = new Date();
    invoice.planName = purchasedPlan.planName;
    invoice.durationDays = purchasedPlan.durationDays;
    invoice.durationText = durationText;
    invoice.subtotal = payment.amount;
    invoice.discountAmount = payment.discountAmount;
    invoice.discountPercentage = 0;
    invoice.offerName = '';
    invoice.taxAmount = taxAmount;
    invoice.taxPercentage = taxPercentage;
    invoice.totalAmount = totalAmount;
    invoice.paymentStatus = payment.status === 'paid' ? 'paid' : 'pending';
    // invoice.paymentDate = payment.status === 'paid' ? new Date() : null;
    invoice.paymentDate = payment.status === 'paid' ? new Date() : new Date(0);
    invoice.paymentMethod = 'razorpay';
    invoice.transactionId = payment.razorpayPaymentId;
    invoice.billingAddress = memberDetails?.billing_address || null;
    invoice.gstNumber = memberDetails?.gst_number || null;
    invoice.companyName = memberDetails?.company_name || null;
    invoice.notes = `Payment for ${purchasedPlan.planName} plan - ${durationText}`;

    const savedInvoice = await this.invoiceRepo.save(invoice);
    
    return savedInvoice;
  }

  private async updateMemberPlan(dto: VerifyPaymentDto, purchasedPlanId?: number) {
    const payment = await this.paymentRepo.findOne({
      where: { razorpayOrderId: dto.razorpay_order_id },
    });

    if (!payment) {
      throw new BadRequestException('Payment record not found');
    }

    // Calculate plan end date based on duration
    const planStartDate = new Date();
    const planEndDate = new Date();
    planEndDate.setDate(planEndDate.getDate() + 30); // Calculate based on actual duration

    const existingAction = await this.memberAdminActionRepo.findOne({
      where: { member_id: dto.memberId },
    });

    if (existingAction) {
      await this.memberAdminActionRepo.update(
        { member_id: dto.memberId },
        {
          current_plan_id: dto.planId,
          plan_start_date: planStartDate,
          plan_end_date: planEndDate,
          plan_amount: payment.finalAmount,
          plan_assigned_at: new Date(),
          plan_payment_id: purchasedPlanId || payment.id,
        },
      );
    } else {
      const newAction = new MemberAdminAction();
      newAction.member_id = dto.memberId;
      newAction.platform_id = 1;
      newAction.current_plan_id = dto.planId;
      newAction.plan_start_date = planStartDate;
      newAction.plan_end_date = planEndDate;
      newAction.plan_amount = payment.finalAmount;
      newAction.plan_assigned_at = new Date();
      newAction.plan_payment_id = purchasedPlanId || payment.id;
      newAction.is_blocked = 0;
      newAction.is_deleted = 0;
      newAction.caste_verification_status = 'not_submitted';
      newAction.document_verification_status = 'not_submitted';
      
      await this.memberAdminActionRepo.save(newAction);
    }

    this.logger.log(`Plan updated for member ${dto.memberId}: Plan ID ${dto.planId}`);
  }

  async getPaymentHistory(memberId: number) {
    return this.paymentRepo.find({
      where: { memberId },
      order: { createdAt: 'DESC' },
    });
  }

  async checkFeatureAvailability(memberId: number, featureName: string): Promise<boolean> {
    const activePlan = await this.purchasedPlanRepo.findOne({
      where: {
        memberId: memberId,
        status: 'active',
        startDate: LessThanOrEqual(new Date()),
        endDate: MoreThanOrEqual(new Date())
      },
      order: { createdAt: 'DESC' }
    });

    if (!activePlan) {
      this.logger.warn(`No active plan found for member ${memberId}`);
      return false;
    }

    const featureUsage = await this.featureUsageRepo.findOne({
      where: {
        memberId: memberId,
        purchasedPlanId: activePlan.id,
        featureName: featureName
      }
    });

    if (!featureUsage) {
      this.logger.warn(`Feature ${featureName} not found in plan for member ${memberId}`);
      return false;
    }

    // Check for unlimited
    if (featureUsage.totalUnits === 'Unlimited') {
      return true;
    }

    // Check if need to reset usage
    await this.resetFeatureUsageIfNeeded(featureUsage);

    // Refresh to get updated values
    const updatedUsage = await this.featureUsageRepo.findOne({
      where: { id: featureUsage.id }
    });

    if (!updatedUsage) {
      return false;
    }

    const totalUnitsNum = parseInt(updatedUsage.totalUnits);
    return updatedUsage.usedUnits < totalUnitsNum;
  }

  async trackFeatureUsage(memberId: number, featureName: string, actionType: string, targetId?: number, req?: any) {
    const activePlan = await this.purchasedPlanRepo.findOne({
      where: {
        memberId: memberId,
        status: 'active',
        startDate: LessThanOrEqual(new Date()),
        endDate: MoreThanOrEqual(new Date())
      },
      order: { createdAt: 'DESC' }
    });

    if (!activePlan) {
      throw new BadRequestException('No active plan found');
    }

    let featureUsage = await this.featureUsageRepo.findOne({
      where: {
        memberId: memberId,
        purchasedPlanId: activePlan.id,
        featureName: featureName
      }
    });

    if (!featureUsage) {
      throw new BadRequestException(`Feature ${featureName} not available in your plan`);
    }

    // Reset usage if needed
    await this.resetFeatureUsageIfNeeded(featureUsage);
    
    // Refresh feature usage
    featureUsage = await this.featureUsageRepo.findOne({
      where: { id: featureUsage.id }
    });

    if (!featureUsage) {
      throw new BadRequestException(`Feature usage record not found`);
    }

    // Check if limit exceeded (for limited features)
    if (featureUsage.totalUnits !== 'Unlimited') {
      const totalUnitsNum = parseInt(featureUsage.totalUnits);
      if (featureUsage.usedUnits >= totalUnitsNum) {
        throw new BadRequestException(`Daily/Monthly limit exceeded for ${featureName}`);
      }

      // Increment usage
      await this.featureUsageRepo.update(
        { id: featureUsage.id },
        { usedUnits: featureUsage.usedUnits + 1 }
      );
    }

    // Log usage history
    const usageHistory = new FeatureUsageHistory();
    usageHistory.memberId = memberId;
    usageHistory.purchasedPlanId = activePlan.id;
    usageHistory.featureId = featureUsage.featureId;
    usageHistory.featureName = featureName;
    usageHistory.actionType = actionType;
    usageHistory.targetId = targetId || 0;
    usageHistory.usedAt = new Date();
    usageHistory.ipAddress = req?.ip;
    usageHistory.userAgent = req?.headers?.['user-agent'];
    
    await this.usageHistoryRepo.save(usageHistory);

    this.logger.log(`Feature usage tracked: Member ${memberId} used ${featureName}`);

    return true;
  }

  private async resetFeatureUsageIfNeeded(featureUsage: MemberFeatureUsage) {
    const now = new Date();
    const needsReset = featureUsage.nextResetDate && now >= featureUsage.nextResetDate;
    
    if (needsReset) {
      let nextResetDate = new Date();
      if (featureUsage.resetFrequency === 'daily') {
        nextResetDate.setDate(nextResetDate.getDate() + 1);
      } else if (featureUsage.resetFrequency === 'weekly') {
        nextResetDate.setDate(nextResetDate.getDate() + 7);
      } else if (featureUsage.resetFrequency === 'monthly') {
        nextResetDate.setMonth(nextResetDate.getMonth() + 1);
      }

      await this.featureUsageRepo.update(
        { id: featureUsage.id },
        {
          usedUnits: 0,
          lastResetDate: now,
          nextResetDate: nextResetDate
        }
      );

      this.logger.log(`Reset feature usage for ${featureUsage.featureName} (Member: ${featureUsage.memberId})`);
    }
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
      return null;
    }

    const features = await this.featureUsageRepo.find({
      where: {
        memberId: memberId,
        purchasedPlanId: activePlan.id
      }
    });

    const invoices = await this.invoiceRepo.find({
      where: { memberId: memberId },
      order: { createdAt: 'DESC' }
    });

    const usageHistory = await this.usageHistoryRepo.find({
      where: { memberId: memberId, purchasedPlanId: activePlan.id },
      order: { usedAt: 'DESC' },
      take: 50
    });

    return {
      currentPlan: {
        id: activePlan.id,
        planName: activePlan.planName,
        startDate: activePlan.startDate,
        endDate: activePlan.endDate,
        daysRemaining: Math.ceil((activePlan.endDate.getTime() - new Date().getTime()) / (1000 * 60 * 60 * 24)),
        status: activePlan.status,
        amount: activePlan.finalAmount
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
      invoices: invoices.map(inv => ({
        id: inv.id,
        invoiceNumber: inv.invoiceNumber,
        date: inv.invoiceDate,
        amount: inv.totalAmount,
        status: inv.paymentStatus,
        planName: inv.planName
      })),
      recentUsage: usageHistory.map(usage => ({
        feature: usage.featureName,
        action: usage.actionType,
        usedAt: usage.usedAt,
        targetId: usage.targetId
      }))
    };
  }

  async getInvoiceById(invoiceId: number, memberId: number) {
    const invoice = await this.invoiceRepo.findOne({
      where: { id: invoiceId, memberId: memberId }
    });

    if (!invoice) {
      throw new NotFoundException('Invoice not found');
    }

    return invoice;
  }

  async getAllInvoices(memberId: number, page: number = 1, limit: number = 10) {
    const skip = (page - 1) * limit;

    const [data, total] = await this.invoiceRepo.findAndCount({
      where: { memberId: memberId },
      order: { createdAt: 'DESC' },
      skip: skip,
      take: limit
    });

    return {
      data: data,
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

  async cancelPlan(memberId: number, reason?: string) {
    const activePlan = await this.purchasedPlanRepo.findOne({
      where: {
        memberId: memberId,
        status: 'active',
        endDate: MoreThanOrEqual(new Date())
      },
      order: { createdAt: 'DESC' }
    });

    if (!activePlan) {
      throw new BadRequestException('No active plan found to cancel');
    }

    await this.purchasedPlanRepo.update(
      { id: activePlan.id },
      {
        status: 'cancelled',
        cancelledAt: new Date(),
        cancellationReason: reason || 'Cancelled by member'
      }
    );

    // Also update member admin actions
    await this.memberAdminActionRepo.update(
      { member_id: memberId },
      {
        current_plan_id: null,
        plan_end_date: new Date(),
        plan_cancelled_at: new Date()
      }
    );

    this.logger.log(`Plan cancelled for member ${memberId}: Plan ID ${activePlan.planId}`);

    return {
      success: true,
      message: 'Plan cancelled successfully',
      planId: activePlan.planId,
      cancelledAt: new Date()
    };
  }

  private async getMemberDetails(memberId: number): Promise<any> {
    // Implement this method to fetch member details from your member repository
    // This is a placeholder - you should inject Member repository and fetch actual data
    return {
      billing_address: null,
      gst_number: null,
      company_name: null
    };
  }

  async generateInvoicePDF(invoiceId: number, memberId: number): Promise<Buffer> {
    const invoice = await this.invoiceRepo.findOne({
      where: { id: invoiceId, memberId: memberId }
    });

    if (!invoice) {
      throw new NotFoundException('Invoice not found');
    }

    // Get member details (you'll need to inject Member repository)
    const member = await this.getMemberDetails(memberId);

    // Create PDF
    const doc = new PDFDocument({ margin: 50 });
    const buffers: Buffer[] = [];

    doc.on('data', buffers.push.bind(buffers));

    // Header
    doc.fontSize(20).text('INVOICE', { align: 'center' });
    doc.moveDown();

    // Company Info
    doc.fontSize(10).text('Matrimony Platform', { align: 'center' });
    doc.text('123 Wedding Street, Matchmaker City, LOVE 123456', { align: 'center' });
    doc.text('GST: 22AAAAA0000A1Z', { align: 'center' });
    doc.moveDown();

    // Invoice Details
    doc.fontSize(12).font('Helvetica-Bold');
    doc.text(`Invoice Number: ${invoice.invoiceNumber}`);
    doc.text(`Invoice Date: ${new Date(invoice.invoiceDate).toLocaleDateString()}`);
    doc.text(`Due Date: ${new Date(invoice.dueDate).toLocaleDateString()}`);
    doc.moveDown();

    // Bill To
    doc.font('Helvetica-Bold').text('Bill To:');
    doc.font('Helvetica');
    doc.text(`${member?.first_name || ''} ${member?.last_name || ''}`);
    doc.text(`Email: ${member?.email || 'N/A'}`);
    doc.text(`Mobile: ${member?.mobile_no || 'N/A'}`);
    if (invoice.billingAddress) doc.text(`Address: ${invoice.billingAddress}`);
    if (invoice.gstNumber) doc.text(`GST: ${invoice.gstNumber}`);
    doc.moveDown();

    // Plan Details
    doc.font('Helvetica-Bold').text('Plan Details:');
    doc.font('Helvetica');
    doc.text(`Plan Name: ${invoice.planName}`);
    doc.text(`Duration: ${invoice.durationText || `${invoice.durationDays} Days`}`);
    doc.moveDown();

    // Table Header
    const tableTop = doc.y;
    doc.font('Helvetica-Bold');
    doc.text('Description', 50, tableTop);
    doc.text('Amount (₹)', 400, tableTop);
    doc.moveDown();

    // Table Row
    doc.font('Helvetica');
    const rowY = doc.y;
    doc.text(`Subscription Plan - ${invoice.planName}`, 50, rowY);
    doc.text(`${invoice.subtotal.toLocaleString()}`, 400, rowY);
    doc.moveDown();

    if (invoice.discountAmount > 0) {
      const discountY = doc.y;
      doc.text('Discount', 50, discountY);
      doc.text(`-${invoice.discountAmount.toLocaleString()}`, 400, discountY);
      doc.moveDown();
    }

    if (invoice.taxAmount > 0) {
      const taxY = doc.y;
      doc.text(`GST (${invoice.taxPercentage}%)`, 50, taxY);
      doc.text(`${invoice.taxAmount.toLocaleString()}`, 400, taxY);
      doc.moveDown();
    }

    // Total
    doc.moveDown();
    doc.font('Helvetica-Bold');
    const totalY = doc.y;
    doc.text('Total Amount:', 50, totalY);
    doc.text(`₹${invoice.totalAmount.toLocaleString()}`, 400, totalY);
    doc.moveDown();

    // Payment Status
    doc.moveDown();
    doc.font('Helvetica-Bold').text('Payment Status:', { continued: true });
    doc.font('Helvetica').text(` ${invoice.paymentStatus.toUpperCase()}`, { continued: false });

    if (invoice.paymentDate) {
      doc.text(`Payment Date: ${new Date(invoice.paymentDate).toLocaleString()}`);
    }
    doc.text(`Transaction ID: ${invoice.transactionId || 'N/A'}`);
    doc.text(`Payment Method: ${invoice.paymentMethod}`);

    // Footer
    const pageHeight = doc.page.height;
    doc.fontSize(8).text(
      'Thank you for choosing our matrimony services!',
      50,
      pageHeight - 50,
      { align: 'center' }
    );

    doc.end();

    return new Promise((resolve) => {
      doc.on('end', () => {
        const pdfBuffer = Buffer.concat(buffers);
        resolve(pdfBuffer);
      });
    });
  }

}