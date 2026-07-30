import { Entity, Column, ManyToOne, JoinColumn, PrimaryColumn } from 'typeorm';
import { Staff } from '../../staff/entities/staff.entity';
import { Platform } from './platform.entity';

@Entity('tbl_staff_platforms')
export class UserPlatform {
  @PrimaryColumn({ name: 'user_id' })
  userId: number;

  @PrimaryColumn({ name: 'platform_id' })
  platformId: number;

  @Column({ name: 'assigned_at', type: 'timestamp', default: () => 'CURRENT_TIMESTAMP' })
  assignedAt: Date;

  @Column({ name: 'assigned_by', nullable: true })
  assignedBy: number;

  @Column({ name: 'access_level', default: 1 })
  accessLevel: number;

  @Column({ name: 'expires_at', nullable: true, type: 'timestamp' })
  expiresAt: Date;

  // Relations
  @ManyToOne(() => Staff, (staff) => staff.userPlatforms, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'user_id' })
  user: Staff;

  @ManyToOne(() => Platform, (platform) => platform.userPlatforms, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'platform_id' })
  platform: Platform;
}