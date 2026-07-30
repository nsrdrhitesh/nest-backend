// src/entities/marital-status.entity.ts
import { Entity, PrimaryGeneratedColumn, Column, Index } from 'typeorm';

@Entity('tbl_marital_statuses')
export class MaritalStatus {
  @PrimaryGeneratedColumn({ type: 'bigint', unsigned: true })
  id: string;

  @Column({ type: 'varchar', length: 50, nullable: false, unique: true, comment: 'e.g. Never Married, Married' })
  @Index('idx_name_en')
  name_en: string;

  @Column({ type: 'tinyint', width: 1, default: 1, nullable: false })
  is_active: boolean;
}