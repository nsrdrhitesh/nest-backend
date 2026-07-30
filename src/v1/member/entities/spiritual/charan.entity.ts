import { Entity, Column, PrimaryGeneratedColumn } from 'typeorm';

@Entity('tbl_charan')
export class Charan {
  
  @PrimaryGeneratedColumn()
  id!: number;

  @Column({ type: 'varchar', length: 50, nullable: true })
  name!: string;

}