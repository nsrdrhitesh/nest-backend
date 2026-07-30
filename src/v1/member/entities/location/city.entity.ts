// src/entities/city.entity.ts
import { Entity, Column, PrimaryColumn, Index } from 'typeorm';

@Entity('tbl_city')
export class City {
  @PrimaryColumn({ type: 'int', unsigned: false }) // no AUTO_INCREMENT in your DDL → using as primary key
  city_id: number;

  @Column({ type: 'varchar', length: 255, nullable: true })
  name: string;

  @Column({ type: 'varchar', length: 255, nullable: true })
  name_hi: string;

  @Column({ type: 'varchar', length: 255, nullable: true })
  name_mr: string;

  @Column({ type: 'int', nullable: true })
  state_id: number;

  @Column({ type: 'tinyint', nullable: true })
  isFavourite: number; // tinyint(4) → usually 0/1, but kept as number
}