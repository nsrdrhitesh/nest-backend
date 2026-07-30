import { Entity, Column, PrimaryGeneratedColumn } from 'typeorm';

@Entity('tbl_manglik')
export class Manglik {
  
  @PrimaryGeneratedColumn()
  id!: number;

  @Column({ type: 'varchar', length: 50, nullable: true })
  name!: string;

}