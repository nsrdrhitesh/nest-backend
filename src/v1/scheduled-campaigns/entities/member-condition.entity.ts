// D:\Next-Nest\Matrimony\backedn-repo\src\v1\platforms\member-conditions\entities\member-condition.entity.ts
import { Entity, Column, PrimaryGeneratedColumn, CreateDateColumn, UpdateDateColumn, DeleteDateColumn, Index } from 'typeorm';

@Entity('tbl_scheduler_member_condition')
@Index(['platformId', 'isActive'])
export class MemberCondition {
  @PrimaryGeneratedColumn({ type: 'bigint', unsigned: true })
  id!: number;

  @Column({ name: 'platform_id', type: 'bigint', unsigned: true })
  platformId!: number;

  @Column({ length: 255 })
  name!: string;

  @Column({ type: 'json', nullable: true, comment: 'JSON array: [1,2] where 1=bride, 2=groom' })
  gender: any;

  @Column({ name: 'on_behalf', type: 'json', nullable: true, comment: 'JSON array: [1,2] where 1=myself, 2=on behalf of someone else' })
  onBehalf: any;

  @Column({ type: 'json', nullable: true, comment: 'JSON array of country IDs' })
  country: any;

  @Column({ type: 'json', nullable: true, comment: 'JSON array of state IDs' })
  state: any;

  @Column({ type: 'json', nullable: true, comment: 'JSON array of city IDs' })
  city: any;

  @Column({ type: 'json', nullable: true, comment: 'JSON array of religion IDs' })
  religion: any;

  @Column({ type: 'json', nullable: true, comment: 'JSON array of caste IDs' })
  caste: any;

  @Column({ type: 'json', nullable: true, comment: 'JSON array of occupation IDs' })
  occupation: any;

  @Column({ type: 'json', nullable: true, comment: 'JSON array of education IDs' })
  education: any;

  @Column({ name: 'member_device_type', type: 'json', nullable: true, comment: 'JSON array: [1,2] where 1=android, 2=ios' })
  memberDeviceType: any;

  @Column({ name: 'approve_status', type: 'json', nullable: true, comment: 'JSON array: [1,2] where 1=approved, 2=pending' })
  approveStatus: any;

  @Column({ name: 'plan_purchased', type: 'json', nullable: true, comment: 'JSON array of plan IDs' })
  planPurchased: any;

  @Column({ name: 'approve_from_date', type: 'date', nullable: true })
  approveFromDate!: Date | null;

  @Column({ name: 'approve_to_date', type: 'date', nullable: true })
  approveToDate!: Date | null;

  @Column({ name: 'member_from_date', type: 'date', nullable: true })
  memberFromDate!: Date | null;

  @Column({ name: 'member_to_date', type: 'date', nullable: true })
  memberToDate!: Date | null;

  @Column({ name: 'member_incomplete_from', type: 'json', nullable: true, comment: 'JSON array of incomplete steps' })
  memberIncompleteFrom: any;

  @Column({ name: 'marital_status', type: 'json', nullable: true, comment: 'JSON array: [1,2,3] where 1=single, 2=divorced, 3=widowed' })
  maritalStatus: any;

  @Column({ name: 'member_age_min', type: 'int', default: 0 })
  memberAgeMin!: number;

  @Column({ name: 'member_age_max', type: 'int', default: 0 })
  memberAgeMax!: number;

  @Column({ name: 'is_active', type: 'tinyint', default: 1, comment: '1 = yes, 0 = no' })
  isActive!: number;

  @CreateDateColumn({ name: 'created_at', type: 'timestamp', precision: 6 })
  createdAt!: Date;

  @UpdateDateColumn({ name: 'updated_at', type: 'timestamp', precision: 6 })
  updatedAt!: Date;

  @DeleteDateColumn({ name: 'deleted_at', type: 'timestamp', precision: 6, nullable: true })
  deletedAt!: Date;

  @Column({ name: 'created_by', type: 'bigint', unsigned: true, nullable: true })
  createdBy!: number;

  @Column({ name: 'updated_by', type: 'bigint', unsigned: true, nullable: true })
  updatedBy!: number;

  @Column({ name: 'deleted_by', type: 'bigint', unsigned: true, nullable: true })
  deletedBy!: number;
}