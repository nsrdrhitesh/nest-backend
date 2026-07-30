// staff-platform.entity.ts
import { Entity, Column, PrimaryColumn } from 'typeorm';

@Entity('tbl_staff_platforms')
export class StaffPlatform {
  @PrimaryColumn({ name: 'user_id', type: 'bigint', unsigned: true })
  userId: number;

  @PrimaryColumn({ name: 'platform_id', type: 'bigint', unsigned: true })
  platformId: number;

  @Column({ name: 'assigned_at', type: 'timestamp', default: () => 'CURRENT_TIMESTAMP' })
  assignedAt: Date;

  @Column({ name: 'assigned_by', type: 'bigint', nullable: true })
  assignedBy?: number;

  @Column({ name: 'access_level', type: 'tinyint', default: 1 })
  accessLevel: number;

  @Column({ name: 'expires_at', type: 'timestamp', nullable: true })
  expiresAt?: Date;
}

