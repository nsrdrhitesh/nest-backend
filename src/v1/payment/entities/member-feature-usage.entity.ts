import { Entity, Column, PrimaryGeneratedColumn, CreateDateColumn, UpdateDateColumn } from 'typeorm';

@Entity('tbl_member_feature_usage')
export class MemberFeatureUsage {
  @PrimaryGeneratedColumn()
  id!: number;

  @Column({ name: 'member_id' })
  memberId!: number;

  @Column({ name: 'purchased_plan_id' })
  purchasedPlanId!: number;

  @Column({ name: 'feature_id' })
  featureId!: number;

  @Column({ name: 'feature_name', length: 200 })
  featureName!: string;

  @Column({ name: 'total_units', length: 50, nullable: true })
  totalUnits!: string;

  @Column({ name: 'used_units', default: 0 })
  usedUnits!: number;

  @Column({ name: 'reset_frequency', type: 'enum', enum: ['daily', 'weekly', 'monthly', 'never'], default: 'monthly' })
  resetFrequency!: string;

  @Column({ name: 'last_reset_date', nullable: true, type: 'datetime' })
  lastResetDate!: Date;

  @Column({ name: 'next_reset_date', nullable: true, type: 'datetime' })
  nextResetDate!: Date;

  @CreateDateColumn({ name: 'created_at' })
  createdAt!: Date;

  @UpdateDateColumn({ name: 'updated_at' })
  updatedAt!: Date;
}