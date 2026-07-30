// src/members/entities/member-photo.entity.ts
import { Entity, Column, PrimaryGeneratedColumn, CreateDateColumn, Index } from 'typeorm';

@Entity('tbl_member_photos')
@Index('uniq_profile_per_member', ['memberId', 'type'], { unique: true, where: 'type = 1' })
export class MemberPhoto {
  @PrimaryGeneratedColumn()
  id!: number;

  @Column({ name: 'member_id' })
  memberId!: number;

  @Column({ name: 'image' })
  image!: string;

  @Column({ type: 'int' })
  type!: number; // 1=profile, 2=gallery

  @CreateDateColumn({ name: 'created_at' })
  createdAt!: Date;
}