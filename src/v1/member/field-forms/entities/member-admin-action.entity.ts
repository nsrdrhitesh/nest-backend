// src/modules/member-admin/entities/member-admin-action.entity.ts
import { Entity, Column, PrimaryGeneratedColumn, CreateDateColumn, UpdateDateColumn } from 'typeorm';

@Entity('tbl_member_admin_actions')
export class MemberAdminAction {
  @PrimaryGeneratedColumn({ type: 'bigint', unsigned: true })
  id!: number;

  @Column({ type: 'int', default: 1 })
  platform_id!: number;

  @Column({ type: 'bigint', unsigned: true })
  member_id!: number;

  @Column({ type: 'tinyint', default: 0 })
  is_blocked!: number;

  @Column({ type: 'datetime', nullable: true })
  blocked_at!: Date | null;

  @Column({ type: 'bigint', unsigned: true, nullable: true })
  blocked_by!: number | null;

  @Column({ type: 'text', nullable: true })
  block_reason!: string | null;

  @Column({ type: 'datetime', nullable: true })
  unblocked_at!: Date | null;

  @Column({ type: 'bigint', unsigned: true, nullable: true })
  unblocked_by!: number | null;

  @Column({ type: 'tinyint', default: 0 })
  is_deleted!: number;

  @Column({ type: 'datetime', nullable: true })
  deleted_at!: Date | null;

  @Column({ type: 'bigint', unsigned: true, nullable: true })
  deleted_by!: number | null;

  @Column({ type: 'text', nullable: true })
  delete_reason!: string | null;

  @Column({ type: 'datetime', nullable: true })
  restored_at!: Date | null;

  @Column({ type: 'bigint', unsigned: true, nullable: true })
  restored_by!: number | null;

  // Plan fields - ALL need explicit types!
  @Column({ name: 'current_plan_id', type: 'int', nullable: true })
  current_plan_id!: number | null;

  @Column({ name: 'current_plan_name', type: 'varchar', length: 255, nullable: true })
  current_plan_name!: string | null;

  @Column({ name: 'plan_start_date', type: 'date', nullable: true })  // Added type: 'date'
  plan_start_date!: Date | null;

  @Column({ name: 'plan_end_date', type: 'date', nullable: true })    // Changed to 'date' to match DB
  plan_end_date!: Date | null;

  @Column({ name: 'plan_amount', type: 'decimal', precision: 10, scale: 2, nullable: true })
  plan_amount!: number | null;

  @Column({ name: 'plan_duration_id', type: 'int', nullable: true })
  plan_duration_id!: number | null;

  @Column({ name: 'plan_duration_days', type: 'int', nullable: true })
  plan_duration_days!: number | null;

  @Column({ name: 'plan_offer_id', type: 'int', nullable: true })
  plan_offer_id!: number | null;

  @Column({ name: 'plan_discount_amount', type: 'decimal', precision: 10, scale: 2, nullable: true })
  plan_discount_amount!: number | null;

  @Column({ name: 'plan_assigned_at', type: 'datetime', nullable: true })  // Added type: 'datetime'
  plan_assigned_at!: Date | null;

  @Column({ name: 'plan_assigned_by', type: 'bigint', unsigned: true, nullable: true })
  plan_assigned_by!: number | null;

  @Column({ name: 'plan_payment_id', type: 'int', nullable: true })
  plan_payment_id!: number | null;

  // Cancelled plan fields
  @Column({ name: 'cancelled_plan_id', type: 'int', nullable: true })
  cancelled_plan_id!: number | null;

  @Column({ name: 'cancelled_plan_name', type: 'varchar', length: 255, nullable: true })
  cancelled_plan_name!: string | null;

  @Column({ name: 'plan_cancelled_at', type: 'datetime', nullable: true })
  plan_cancelled_at!: Date | null;

  @Column({ name: 'plan_cancelled_by', type: 'int', nullable: true })
  plan_cancelled_by!: number | null;

  // Caste verification
  @Column({ name: 'caste_verification_status', type: 'varchar', length: 50, default: 'not_submitted' })
  caste_verification_status!: string;

  @Column({ name: 'caste_verification_document_path', type: 'varchar', length: 500, nullable: true })
  caste_verification_document_path!: string | null;

  @Column({ name: 'caste_verification_document_name', type: 'varchar', length: 255, nullable: true })
  caste_verification_document_name!: string | null;

  @Column({ name: 'caste_verification_submitted_at', type: 'datetime', nullable: true })
  caste_verification_submitted_at!: Date | null;

  @Column({ name: 'caste_verification_verified_at', type: 'datetime', nullable: true })
  caste_verification_verified_at!: Date | null;

  @Column({ name: 'caste_verification_rejected_at', type: 'datetime', nullable: true })
  caste_verification_rejected_at!: Date | null;

  @Column({ name: 'caste_verification_verified_by', type: 'bigint', unsigned: true, nullable: true })
  caste_verification_verified_by!: number | null;

  @Column({ name: 'caste_verification_rejected_by', type: 'bigint', unsigned: true, nullable: true })
  caste_verification_rejected_by!: number | null;

  @Column({ name: 'caste_verification_rejection_reason', type: 'text', nullable: true })
  caste_verification_rejection_reason!: string | null;

  @Column({ name: 'caste_verification_flag_sent_at', type: 'datetime', nullable: true })
  caste_verification_flag_sent_at!: Date | null;

  @Column({ name: 'caste_verification_flag_sent_by', type: 'bigint', unsigned: true, nullable: true })
  caste_verification_flag_sent_by!: number | null;

  // Document verification
  @Column({ name: 'document_verification_status', type: 'varchar', length: 50, default: 'not_submitted' })
  document_verification_status!: string;

  @Column({ name: 'document_verification_document_path', type: 'varchar', length: 500, nullable: true })
  document_verification_document_path!: string | null;

  @Column({ name: 'document_verification_document_name', type: 'varchar', length: 255, nullable: true })
  document_verification_document_name!: string | null;

  @Column({ name: 'document_verification_submitted_at', type: 'datetime', nullable: true })
  document_verification_submitted_at!: Date | null;

  @Column({ name: 'document_verification_verified_at', type: 'datetime', nullable: true })
  document_verification_verified_at!: Date | null;

  @Column({ name: 'document_verification_rejected_at', type: 'datetime', nullable: true })
  document_verification_rejected_at!: Date | null;

  @Column({ name: 'document_verification_verified_by', type: 'bigint', unsigned: true, nullable: true })
  document_verification_verified_by!: number | null;

  @Column({ name: 'document_verification_rejected_by', type: 'bigint', unsigned: true, nullable: true })
  document_verification_rejected_by!: number | null;

  @Column({ name: 'document_verification_rejection_reason', type: 'text', nullable: true })
  document_verification_rejection_reason!: string | null;

  @Column({ name: 'document_verification_flag_sent_at', type: 'datetime', nullable: true })
  document_verification_flag_sent_at!: Date | null;

  @Column({ name: 'document_verification_flag_sent_by', type: 'bigint', unsigned: true, nullable: true })
  document_verification_flag_sent_by!: number | null;

  @CreateDateColumn({ name: 'created_at', type: 'timestamp' })
  created_at!: Date;

  @UpdateDateColumn({ name: 'updated_at', type: 'timestamp' })
  updated_at!: Date;
}