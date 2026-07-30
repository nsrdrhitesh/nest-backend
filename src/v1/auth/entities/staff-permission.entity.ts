import {
  Entity,
  Column,
  CreateDateColumn,
  PrimaryColumn,
} from 'typeorm';

@Entity('tbl_staff_permissions')
export class StaffPermission {
  @PrimaryColumn({ type: 'bigint', unsigned: true })
  user_id!: number;

  @PrimaryColumn({ type: 'bigint', unsigned: true })
  permission_id!: number;

  @PrimaryColumn({ type: 'bigint', unsigned: true })
  platform_id!: number;

  @CreateDateColumn({ name: 'assigned_at', type: 'timestamp' })
  assigned_at!: Date;

  @Column({ name: 'assigned_by', type: 'bigint', unsigned: true, nullable: true })
  assigned_by!: number;

  @Column({ name: 'is_granted', type: 'tinyint', default: 1 })
  is_granted!: number;

  @Column({ name: 'expires_at', type: 'timestamp', nullable: true })
  expires_at!: Date;
}