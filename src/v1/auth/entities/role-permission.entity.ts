import {
  Entity,
  Column,
  CreateDateColumn,
  PrimaryColumn,
} from 'typeorm';

@Entity('tbl_role_permissions')
export class RolePermission {
  @PrimaryColumn({ type: 'bigint', unsigned: true })
  role_id!: number;

  @PrimaryColumn({ type: 'bigint', unsigned: true })
  permission_id!: number;

  @CreateDateColumn({ name: 'granted_at', type: 'timestamp' })
  granted_at!: Date;

  @Column({ name: 'granted_by', type: 'bigint', unsigned: true, nullable: true })
  granted_by!: number;

  @Column({ type: 'text', nullable: true })
  notes!: string;

  @Column({ name: 'expires_at', type: 'timestamp', nullable: true })
  expires_at!: Date;
}