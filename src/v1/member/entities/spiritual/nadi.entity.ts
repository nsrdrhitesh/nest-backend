import { Entity, Column, PrimaryGeneratedColumn } from 'typeorm';

@Entity('tbl_nadi')
export class Nadi {
  
  @PrimaryGeneratedColumn()
  id!: number;

  @Column({ type: 'varchar', length: 50, nullable: true })
  name!: string;

}