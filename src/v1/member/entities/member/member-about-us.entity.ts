// src/members/entities/member-photo.entity.ts
import { Entity, Column, PrimaryGeneratedColumn, CreateDateColumn, Index } from 'typeorm';

@Entity('tbl_member_about_us')
@Index('uniq_profile_per_member', ['memberId', 'introduction'])
export class MemberAboutUs {
  @PrimaryGeneratedColumn()
  id!: number;

  @Column({ name: 'member_id' })
  memberId!: number;

  @Column()
  introduction!: string;

  @CreateDateColumn({ name: 'created_at' })
  createdAt!: Date;

@CreateDateColumn({ name: 'updated_at' })
  updatedAt!: Date;
}