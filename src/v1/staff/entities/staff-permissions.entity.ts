import { Entity, Column, PrimaryColumn, CreateDateColumn, UpdateDateColumn, OneToMany, ManyToOne, JoinColumn } from 'typeorm';

import { Permission } from '../../permissions/entities/permission.entity';
import { Staff } from './staff.entity';
import { Platform } from '../../platforms/entities/platform.entity';

@Entity('tbl_staff_permissions')
export class StaffPermission {

  @PrimaryColumn({ name: 'user_id', type: 'bigint', unsigned: true })
  userId!: number;

  @PrimaryColumn({ name: 'permission_id', type: 'bigint', unsigned: true })
  permissionId!: number;

  @PrimaryColumn({ name: 'platform_id', type: 'bigint', unsigned: true })
  platformId!: number;

  @Column({ name: 'assigned_at', type: 'timestamp', default: () => 'CURRENT_TIMESTAMP' })
  assignedAt!: Date;

  @Column({ name: 'assigned_by', type: 'bigint', unsigned: true, nullable: true })
  assignedBy?: number;

  @Column({ name: 'is_granted', type: 'tinyint', default: 1 })
  isGranted!: boolean;

  @Column({ name: 'expires_at', type: 'timestamp', nullable: true })
  expiresAt?: Date;

  // 🔗 Relations

  @ManyToOne(() => Staff, staff => staff.staffPermissions)
  @JoinColumn({ name: 'user_id' })
  staff!: Staff;

  @ManyToOne(() => Permission)
  @JoinColumn({ name: 'permission_id' })
  permission!: Permission;

  @ManyToOne(() => Platform)
  @JoinColumn({ name: 'platform_id' })
  platform!: Platform;
}
