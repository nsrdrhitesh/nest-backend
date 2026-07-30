import { Entity, Column, PrimaryGeneratedColumn, CreateDateColumn, UpdateDateColumn, DeleteDateColumn } from 'typeorm';

@Entity('tbl_push_credentials')
export class PushCredential {
  @PrimaryGeneratedColumn({ type: 'bigint', unsigned: true })
  id: number;

  @Column({ name: 'platform_id', type: 'bigint', unsigned: true })
  platformId: number;

  @Column({ name: 'credential_name', length: 150 })
  credentialName: string;

  @Column({ name: 'firebase_project_id', length: 150 })
  firebaseProjectId: string;

  @Column({ name: 'firebase_server_key', type: 'text' })
  firebaseServerKey: string;

  @Column({ name: 'firebase_app_id', length: 150, nullable: true })
  firebaseAppId: string;

  @Column({ name: 'vapid_key', type: 'text', nullable: true })
  vapidKey: string;

  @Column({ name: 'is_active', type: 'tinyint', default: 1 })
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