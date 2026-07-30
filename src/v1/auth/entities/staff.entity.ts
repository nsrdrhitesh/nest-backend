import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  UpdateDateColumn,
} from 'typeorm';
import { Exclude } from 'class-transformer';

@Entity('tbl_staff')
export class Staff {
  @PrimaryGeneratedColumn()
  id!: number;

  @Column({ unique: true })
  email!: string;

  @Exclude()
  @Column()
  password!: string;

  @Column({ name: 'staff_id' })
  staff_id!: string;

  @Column({ name: 'first_name' })
  first_name!: string;

  @Column({ name: 'last_name' })
  last_name!: string;

  @Column({ nullable: true })
  phone!: string;

  @Column({ nullable: true, type: 'text' })
  bio!: string;

  @Column({ name: 'profile_image', nullable: true, type: 'text' })
  profile_image!: string;

  @Column()
  department!: string;

  @Column()
  status!: string;

  @Column({ name: 'join_date', type: 'datetime' })
  join_date!: Date;

  @Column({ name: 'last_login', type: 'datetime', nullable: true })
  last_login!: Date;

  @Column({ name: 'is_deleted', type: 'tinyint', default: 0 })
  is_deleted!: number;

  @Column({ name: 'deleted_at', type: 'datetime', nullable: true })
  deleted_at!: Date;

  @CreateDateColumn({ name: 'created_at', type: 'datetime' })
  created_at!: Date;

  @UpdateDateColumn({ name: 'updated_at', type: 'datetime' })
  updated_at!: Date;
}