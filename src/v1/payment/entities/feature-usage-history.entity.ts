import { Entity, Column, PrimaryGeneratedColumn } from 'typeorm';

@Entity('tbl_feature_usage_history')
export class FeatureUsageHistory {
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

  @Column({ name: 'action_type', length: 100 })
  actionType!: string;

  @Column({ name: 'target_id', nullable: true })
  targetId!: number;

  @Column({ name: 'used_at', type: 'datetime' })
  usedAt!: Date;

  @Column({ name: 'ip_address', length: 45, nullable: true })
  ipAddress!: string;

  @Column({ name: 'user_agent', type: 'text', nullable: true })
  userAgent!: string;
}