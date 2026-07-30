import { Entity, PrimaryGeneratedColumn, Column, Index } from 'typeorm';

@Entity('tbl_member_religion_profiles')
@Index(['member_id'], { unique: true })
export class MemberReligionProfile {
  @PrimaryGeneratedColumn()
  id!: number;

  @Column({ type: 'int', unsigned: false })
  member_id!: number;

  @Column({ type: 'int' })
  religion_id!: number;

  @Column({ type: 'int', default: 0 })
  caste_id!: number;

  @Column({ type: 'int', default: 0 })
  sub_caste_id!: number;

  @Column({ type: 'int', default: 0 })
  sub_sub_caste_id!: number;

  @Column({ type: 'int', default: 0 })
  mother_tongue_id!: number;

  @Column({ type: 'datetime', default: () => 'CURRENT_TIMESTAMP' })
  created_at!: Date;

  @Column({
    type: 'datetime',
    default: () => 'CURRENT_TIMESTAMP',
    onUpdate: 'CURRENT_TIMESTAMP',
  })
  updated_at!: Date;
}