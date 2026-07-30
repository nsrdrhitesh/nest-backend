import {
  Entity,
  Column,
  PrimaryGeneratedColumn,
  CreateDateColumn,
  UpdateDateColumn,
  DeleteDateColumn,
  Index,
  JoinColumn,
  ManyToOne,
} from 'typeorm';

import { Scheduler } from './scheduler.entity';
import { MemberCondition } from './member-condition.entity';

@Entity('tbl_whatsapp_messages')
@Index(['platformId', 'isActive'])
@Index(['schedulerId', 'conditionId'])
export class WhatsAppMessage {
  @PrimaryGeneratedColumn({ type: 'bigint', unsigned: true })
  id: number;

  @Column({ name: 'platform_id', type: 'bigint', unsigned: true })
  platformId: number;

  @Column({ length: 255 })
  name: string;

  @Column({ name: 'template_url', length: 500, nullable: true })
  templateUrl: string;

  @Column({ type: 'json', nullable: true })
  variables: any;

  // ✅ Keep raw FK columns (useful for performance / filtering)
  @Column({ name: 'scheduler_id', type: 'bigint', unsigned: true })
  schedulerId: number;

  @Column({ name: 'condition_id', type: 'bigint', unsigned: true })
  conditionId: number;

  // ✅ Proper relations
  @ManyToOne(() => Scheduler, { eager: false })
  @JoinColumn({ name: 'scheduler_id' })
  scheduler: Scheduler;

  @ManyToOne(() => MemberCondition, { eager: false })
  @JoinColumn({ name: 'condition_id' })
  condition: MemberCondition;

  @Column({
    name: 'is_active',
    type: 'tinyint',
    default: 1,
    comment: '0 = no, 1 = yes',
  })
  isActive: number;

  @CreateDateColumn({
    name: 'created_at',
    type: 'timestamp',
    precision: 6,
  })
  createdAt: Date;

  @UpdateDateColumn({
    name: 'updated_at',
    type: 'timestamp',
    precision: 6,
  })
  updatedAt: Date;

  @DeleteDateColumn({
    name: 'deleted_at',
    type: 'timestamp',
    precision: 6,
    nullable: true,
  })
  deletedAt: Date;

  @Column({ name: 'created_by', type: 'bigint', unsigned: true, nullable: true })
  createdBy: number;

  @Column({ name: 'updated_by', type: 'bigint', unsigned: true, nullable: true })
  updatedBy: number;

  @Column({ name: 'deleted_by', type: 'bigint', unsigned: true, nullable: true })
  deletedBy: number;
}