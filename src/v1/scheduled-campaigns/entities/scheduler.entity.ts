import { Entity, Column, PrimaryGeneratedColumn, CreateDateColumn, UpdateDateColumn, DeleteDateColumn, Index } from 'typeorm';

@Entity('tbl_schedulers')
@Index(['platformId', 'isActive'])
@Index(['platformId', 'scheduleDate'])
export class Scheduler {
  @PrimaryGeneratedColumn({ type: 'bigint', unsigned: true })
  id: number;

  @Column({ name: 'platform_id', type: 'bigint', unsigned: true })
  platformId: number;

  @Column({ length: 255 })
  name: string;

  @Column({ name: 'schedule_time', type: 'time', nullable: true })
  scheduleTime: string | null;

  @Column({ name: 'schedule_date', type: 'date', nullable: true })
  scheduleDate: Date | null;

  @Column({ name: 'schedule_from_date', type: 'date', nullable: true })
  scheduleFromDate: Date | null;

  @Column({ name: 'schedule_to_date', type: 'date', nullable: true })
  scheduleToDate: Date | null;

  @Column({ name: 'after_registration_min', type: 'varchar', length: 255, nullable: true })
  afterRegistrationMin: string | null;

  @Column({ name: 'after_approval_min', type: 'varchar', length: 255, nullable: true })
  afterApprovalMin: string | null;

  @Column({ name: 'is_active', type: 'tinyint', default: 0, comment: '1 = yes, 0 = No' })
  isActive: number;

  @CreateDateColumn({ name: 'created_at', type: 'timestamp', precision: 6 })
  createdAt: Date;

  @UpdateDateColumn({ name: 'updated_at', type: 'timestamp', precision: 6 })
  updatedAt: Date;

  @DeleteDateColumn({ name: 'deleted_at', type: 'timestamp', precision: 6, nullable: true })
  deletedAt: Date;

  @Column({ name: 'created_by', type: 'bigint', unsigned: true, nullable: true })
  createdBy: number;

  @Column({ name: 'updated_by', type: 'bigint', unsigned: true, nullable: true })
  updatedBy: number;

  @Column({ name: 'deleted_by', type: 'bigint', unsigned: true, nullable: true })
  deletedBy: number;
}