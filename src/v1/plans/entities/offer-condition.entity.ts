import {
  Entity,
  Column,
  PrimaryGeneratedColumn,
  CreateDateColumn,
  UpdateDateColumn,
  DeleteDateColumn,
  ManyToOne,
  JoinColumn,
} from 'typeorm';
import { Platform } from '../../platforms/entities/platform.entity';

@Entity('tbl_offer_conditions')
export class OfferCondition {
  @PrimaryGeneratedColumn()
  id!: number;

  @Column({ name: 'platform_id', type: 'bigint' })
  platformId!: number;

  @ManyToOne(() => Platform)
  @JoinColumn({ name: 'platform_id' })
  platform!: Platform;

  @Column({ type: 'varchar', length: 255 })
  name!: string;

  @Column({ name: 'min_age', type: 'smallint', unsigned: true, nullable: true })
  minAge!: number | null;

  @Column({ name: 'max_age', type: 'smallint', unsigned: true, nullable: true })
  maxAge!: number | null;

  @Column({ type: 'json', nullable: true, comment: 'Array of gender IDs [1,2,3]' })
  gender!: number[] | null;

  @Column({ type: 'json', nullable: true, comment: 'Array of city IDs' })
  city!: number[] | null;

  @Column({ type: 'json', nullable: true, comment: 'Array of state IDs' })
  state!: number[] | null;

  @Column({ type: 'json', nullable: true, comment: 'Array of country IDs' })
  country!: number[] | null;

  @Column({ name: 'religion_ids', type: 'json', nullable: true, comment: 'Array of city IDs' })
  religionIds!: number[] | null;

  @Column({ name: 'caste_ids', type: 'json', nullable: true, comment: 'Array of state IDs' })
  casteIds!: number[] | null;

  @Column({ name: 'mother_tongue_ids', type: 'json', nullable: true, comment: 'Array of country IDs' })
  motherTongueIds!: number[] | null;

  @Column({ name: 'min_annual_income', type: 'int', precision: 15, scale: 2, nullable: true })
  minAnnualIncome!: number | null;

  @Column({ name: 'max_annual_income', type: 'int', precision: 15, scale: 2, nullable: true })
  maxAnnualIncome!: number | null;

  @Column({ name: 'min_wealth', type: 'int', precision: 15, scale: 2, nullable: true })
  minWealth!: number | null;

  @Column({ name: 'max_wealth', type: 'int', precision: 15, scale: 2, nullable: true })
  maxWealth!: number | null;

  @Column({ type: 'tinyint', default: 0, comment: '0: Both, 1: NRI only' })
  nri!: number;

  @Column({ name: 'applicable_plan_ids', type: 'json', nullable: true })
  applicablePlanIds!: number[] | null;

  @Column({ name: 'applicable_discount_ids', type: 'json', nullable: true })
  applicableDiscountIds!: number[] | null;

  @Column({ name: 'applicable_device_codes', type: 'json', nullable: true })
  applicableDeviceCodes!: number[] | null;

  @Column({ name: 'plan_start_time_after_approval', type: 'smallint', unsigned: true, nullable: true })
  planStartTimeAfterApproval!: number | null;

  @Column({ name: 'plan_end_time_after_approval', type: 'smallint', unsigned: true, nullable: true })
  planEndTimeAfterApproval!: number | null;

  @Column({ name: 'timespan_reg_approval_gt', type: 'smallint', unsigned: true, nullable: true })
  timespanRegApprovalGt!: number | null;

  @Column({ name: 'timespan_reg_approval_lt', type: 'smallint', unsigned: true, nullable: true })
  timespanRegApprovalLt!: number | null;

  @Column({ name: 'plan_start_date', type: 'datetime', nullable: true })
  planStartDate!: Date | null;

  @Column({ name: 'plan_end_date', type: 'datetime', nullable: true })
  planEndDate!: Date | null;

  @Column({ name: 'registration_start_time', type: 'smallint', unsigned: true, nullable: true })
  registrationStartTime!: number | null;

  @Column({ name: 'registration_end_time', type: 'smallint', unsigned: true, nullable: true })
  registrationEndTime!: number | null;

  @Column({ name: 'after_approval_date', type: 'datetime', nullable: true })
  afterApprovalDate!: Date | null;

  @Column({ name: 'before_approval_date', type: 'datetime', nullable: true })
  beforeApprovalDate!: Date | null;

  @Column({ name: 'after_registration_date', type: 'datetime', nullable: true })
  afterRegistrationDate!: Date | null;

  @Column({ name: 'before_registration_date', type: 'datetime', nullable: true })
  beforeRegistrationDate!: Date | null;

  @Column({ name: 'condition_short_order', type: 'smallint', default: 0 })
  conditionShortOrder!: number;

  @Column({ name: 'is_active', type: 'tinyint', default: 1 })
  isActive!: number;

  @CreateDateColumn({ name: 'created_at' })
  createdAt!: Date;

  @UpdateDateColumn({ name: 'updated_at' })
  updatedAt!: Date;

  @DeleteDateColumn({ name: 'deleted_at', nullable: true })
  deletedAt!: Date;
}