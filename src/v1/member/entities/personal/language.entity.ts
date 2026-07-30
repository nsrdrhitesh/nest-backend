// src/languages/entities/language.entity.ts
import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  Index,
  CreateDateColumn,
  UpdateDateColumn,
} from 'typeorm';

@Entity('tbl_language')  // table name = 'language' (matches your CREATE TABLE)
export class Language {
  @PrimaryGeneratedColumn({ type: 'bigint', unsigned: true })
  id: string;  // bigint → string in JS/TS to avoid precision loss

  @Column({ type: 'varchar', length: 50, unique: true, nullable: false })
  name: string;

  @Column({
    type: 'varchar',
    length: 5,
    unique: true,
    nullable: false,
    comment: 'ISO language code',
  })
  code: string;

  @Column({ type: 'smallint', unsigned: true, default: 0 })
  display_order: number;

  @Column({ type: 'tinyint', unsigned: true, default: 1, width: 1 })
  is_active: boolean;  // TINYINT(1) → boolean in TypeORM

  @CreateDateColumn({ type: 'timestamp', default: () => 'CURRENT_TIMESTAMP' })
  created_at: Date;

  @UpdateDateColumn({
    type: 'timestamp',
    default: () => 'CURRENT_TIMESTAMP',
    onUpdate: 'CURRENT_TIMESTAMP',
  })
  updated_at: Date;

}