import {
  Entity,
  Column,
  CreateDateColumn,
  PrimaryColumn,
} from 'typeorm';

@Entity('tbl_staff_roles')
export class StaffRole {
  @PrimaryColumn({ type: 'bigint', unsigned: true })
  user_id!: number;

  @PrimaryColumn({ type: 'bigint', unsigned: true })
  role_id!: number;

  @PrimaryColumn({ type: 'bigint', unsigned: true })
  platform_id!: number;

  @CreateDateColumn({ name: 'assigned_at', type: 'timestamp' })
  assigned_at!: Date;

  @Column({ name: 'assigned_by', type: 'bigint', unsigned: true, nullable: true })
  assigned_by!: number;

  @Column({ name: 'expires_at', type: 'timestamp', nullable: true })
  expires_at!: Date;
}