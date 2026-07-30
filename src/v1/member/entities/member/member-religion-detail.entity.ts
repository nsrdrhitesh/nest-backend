// src/modules/member/entities/member-religion-detail.entity.ts
import {
  Entity,
  Column,
  PrimaryGeneratedColumn,
  CreateDateColumn,
  UpdateDateColumn,
} from 'typeorm';

@Entity('tbl_member_religion_details')
export class MemberReligionDetail {
  @PrimaryGeneratedColumn({ type: 'int', unsigned: true })
  id!: number;

  @Column({ name: 'member_id', type: 'int', unsigned: true, nullable: false })
  memberId!: number;

  @Column({ name: 'manglik_status_id', type: 'int', unsigned: true, nullable: true })
  manglikStatusId!: number | null;

  @Column({ name: 'ras_id', type: 'int', unsigned: true, nullable: true })
  rasId!: number | null;

  @Column({ name: 'nakshtra_id', type: 'int', unsigned: true, nullable: true })
  nakshtraId!: number | null;

  @Column({ name: 'gan_id', type: 'int', unsigned: true, nullable: true })
  ganId!: number | null;

  @Column({ name: 'charan_id', type: 'int', unsigned: true, nullable: true })
  charanId!: number | null;

  @Column({ name: 'nadi_id', type: 'int', unsigned: true, nullable: true })
  nadiId!: number | null;

  @Column({ name: 'gotra_id', type: 'int', unsigned: true, nullable: true })
  gotraId!: number | null;

  @CreateDateColumn({ name: 'created_at', type: 'timestamp' })
  createdAt!: Date;

  @UpdateDateColumn({ name: 'updated_at', type: 'timestamp' })
  updatedAt!: Date;
}