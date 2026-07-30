import {
  Entity,
  Column,
  PrimaryGeneratedColumn,
  CreateDateColumn,
  UpdateDateColumn,
} from 'typeorm';

@Entity('tbl_member_inquiry')
export class InquiryMember {

  @PrimaryGeneratedColumn()
  id!: number;

  @Column()
  profile_for!: number;

  @Column({ length: 20 })
  mobile_no!: string;

  @Column({ length: 50 })
  email!: string;

  @Column()
  gender!: number;

  @Column({ default: 0 })
  member_id!: number;

  @CreateDateColumn({ type: 'datetime' })
  created_at!: Date;

  @UpdateDateColumn({ type: 'datetime' })
  updated_at!: Date;
}