import {
  Entity,
  Column,
  CreateDateColumn,
  PrimaryColumn,
} from 'typeorm';

@Entity('tbl_staff_platforms')
export class StaffPlatform {
  @PrimaryColumn({ type: 'bigint', unsigned: true })
  user_id!: number;

  @PrimaryColumn({ type: 'bigint', unsigned: true })
  platform_id!: number;

  @CreateDateColumn({ name: 'assigned_at', type: 'timestamp' })
  assigned_at!: Date;

  @Column({ name: 'assigned_by', type: 'bigint', unsigned: true, nullable: true })
  assigned_by!: number;

  @Column({ name: 'access_level', type: 'tinyint', default: 1 })
  access_level!: number;

  @Column({ name: 'expires_at', type: 'timestamp', nullable: true })
  expires_at!: Date;
}