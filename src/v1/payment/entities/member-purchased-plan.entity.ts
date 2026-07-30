import { Entity, Column, PrimaryGeneratedColumn, CreateDateColumn, UpdateDateColumn, ManyToOne, JoinColumn } from 'typeorm';
import { Payment } from './payment.entity';

@Entity('tbl_member_purchased_plans')
export class MemberPurchasedPlan {
  @PrimaryGeneratedColumn()
  id!: number;

  @Column({ name: 'member_id' })
  memberId!: number;

  @Column({ name: 'payment_id' })
  paymentId!: number;

  @Column({ name: 'plan_id' })
  planId!: number;

  @Column({ name: 'plan_name', length: 150 })
  planName!: string;

  @Column({ name: 'duration_id', nullable: true })
  durationId!: number;

  @Column({ name: 'duration_days', nullable: true })
  durationDays!: number;

  @Column({ name: 'offer_id', nullable: true })
  offerId!: number;

  @Column({ name: 'original_amount', type: 'decimal', precision: 10, scale: 2 })
  originalAmount!: number;

  @Column({ name: 'discount_amount', type: 'decimal', precision: 10, scale: 2, default: 0 })
  discountAmount!: number;

  @Column({ name: 'final_amount', type: 'decimal', precision: 10, scale: 2 })
  finalAmount!: number;

  @Column({ name: 'start_date', type: 'datetime' })
  startDate!: Date;

  @Column({ name: 'end_date', type: 'datetime' })
  endDate!: Date;

  @Column({ type: 'enum', enum: ['active', 'expired', 'cancelled', 'refunded'], default: 'active' })
  status!: string;

  @Column({ name: 'cancelled_at', nullable: true, type: 'datetime' })
  cancelledAt!: Date;

  @Column({ name: 'cancelled_by', nullable: true })
  cancelledBy!: number;

  @Column({ name: 'cancellation_reason', nullable: true, type: 'text' })
  cancellationReason!: string;

  @Column({ name: 'assigned_by', type: 'enum', enum: ['member', 'admin'], default: 'member' })
  assignedBy!: string;

  @Column({ name: 'admin_id', nullable: true })
  adminId!: number;

  @CreateDateColumn({ name: 'created_at' })
  createdAt!: Date;

  @UpdateDateColumn({ name: 'updated_at' })
  updatedAt!: Date;

  @ManyToOne(() => Payment)
  @JoinColumn({ name: 'payment_id' })
  payment!: Payment;
}