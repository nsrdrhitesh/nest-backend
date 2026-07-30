import { Entity, Column, PrimaryGeneratedColumn } from 'typeorm';

@Entity('tbl_ras')
export class Ras {
  
  @PrimaryGeneratedColumn()
  id!: number;

  @Column({ type: 'varchar', length: 50, nullable: true })
  name!: string;

}