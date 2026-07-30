// src/entities/blood-group.entity.ts
import { Entity, PrimaryGeneratedColumn, Column, Index } from 'typeorm';

@Entity('tbl_blood_groups')
export class BloodGroup {
  @PrimaryGeneratedColumn({ type: 'bigint', unsigned: true })
  id: string; // bigint → string in JS/TS to avoid precision issues

  @Column({ type: 'varchar', length: 10, nullable: false, unique: true, comment: 'e.g. A+, O-, AB+' })
  @Index('idx_name')
  name: string;

  @Column({ type: 'tinyint', width: 1, default: 1, nullable: false })
  is_active: boolean;
}