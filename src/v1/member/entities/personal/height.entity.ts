// src/entities/height.entity.ts
import { Entity, PrimaryGeneratedColumn, Column, Index } from 'typeorm';

@Entity('tbl_heights')
export class Height {
  @PrimaryGeneratedColumn({ type: 'int', unsigned: true })
  id: number;

  @Column({ type: 'varchar', length: 10, nullable: false, comment: "e.g. 5'6\", 6'0\"" })
  ft_value: string;

  @Column({ type: 'smallint', unsigned: true, nullable: false, comment: 'height in centimeters' })
  @Index('idx_cm')
  cm_value: number;

  @Column({ type: 'tinyint', width: 1, default: 1, nullable: false })
  is_active: boolean;
}