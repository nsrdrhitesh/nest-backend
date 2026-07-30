import { Entity, Column, PrimaryGeneratedColumn } from 'typeorm';

@Entity('tbl_weight')
export class Weight {
  
  @PrimaryGeneratedColumn()
  id!: number;

  @Column({ type: 'varchar', length: 50, nullable: true })
  name!: string;

}