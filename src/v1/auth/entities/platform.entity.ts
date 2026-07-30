import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  UpdateDateColumn,
} from 'typeorm';

@Entity('tbl_platforms')
export class Platform {
  @PrimaryGeneratedColumn({ type: 'bigint', unsigned: true })
  id!: number;

  @Column({ type: 'char', length: 36, unique: true })
  uuid!: string;

  @Column({ length: 100 })
  name!: string;

  @Column({ length: 50, unique: true })
  code!: string;

  @Column({ type: 'text', nullable: true })
  description!: string;

  @Column({ name: 'is_active', type: 'tinyint', default: 1 })
  is_active!: number;

  @CreateDateColumn({ name: 'created_at', type: 'timestamp', precision: 6 })
  created_at!: Date;

  @UpdateDateColumn({ name: 'updated_at', type: 'timestamp', precision: 6 })
  updated_at!: Date;

  @Column({ name: 'deleted_at', type: 'timestamp', precision: 6, nullable: true })
  deleted_at!: Date;

  @Column({ name: 'deleted_by', type: 'bigint', unsigned: true, nullable: true })
  deleted_by!: number;
}