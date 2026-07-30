import {
  Entity,
  Column,
  PrimaryGeneratedColumn,
  CreateDateColumn,
  UpdateDateColumn
} from 'typeorm';

@Entity('tbl_member')
export class Member {

  @PrimaryGeneratedColumn()
  id!: number;

  @Column()
  mobile_no!: string;

  @Column()
  email!: string;

  @Column()
  profile_for!: number;

  @Column()
  gender!: number;

  @Column()
  first_name!: string;

  @Column()
  middle_name!: string;

  @Column()
  last_name!: string;

  @Column({ type: 'date' })
  date_of_birth!: string;

  @Column()
  field_password!: string;

  @Column()
  field_hash_password!: string;

  @CreateDateColumn()
  created_at!: Date;

  @UpdateDateColumn()
  updated_at!: Date;
}