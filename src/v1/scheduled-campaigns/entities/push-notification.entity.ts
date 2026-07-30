import { Entity, Column, PrimaryGeneratedColumn, CreateDateColumn, UpdateDateColumn, DeleteDateColumn, Index } from 'typeorm';

@Entity('tbl_push_notification_data')
@Index(['platformId', 'isActive'])
@Index(['schedulerId', 'conditionId', 'routeId'])
export class PushNotification {
  @PrimaryGeneratedColumn({ type: 'bigint', unsigned: true })
  id: number;

  @Column({ name: 'platform_id', type: 'bigint', unsigned: true })
  platformId: number;

  @Column({ length: 255 })
  name: string;

  @Column({ name: 'scheduler_id', type: 'bigint', unsigned: true })
  schedulerId: number;

  @Column({ name: 'condition_id', type: 'bigint', unsigned: true })
  conditionId: number;

  @Column({ length: 255 })
  title: string;

  @Column({ length: 505 })
  message: string;

  @Column({ length: 150, nullable: true })
  action: string;

  @Column({ name: 'route_id', type: 'bigint', unsigned: true })
  routeId: number;

  @Column({ type: 'text', nullable: true })
  strchr: string;

  @Column({ name: 'n_image', length: 250, nullable: true })
  nImage: string;

  @Column({ type: 'json', nullable: true })
  variables: any;

  @Column({ name: 'is_active', type: 'tinyint', default: 1, comment: '0 = no, 1 = yes' })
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