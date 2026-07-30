import { Entity, Column, PrimaryGeneratedColumn } from 'typeorm';

@Entity('tbl_gotra')
export class Gotra {
  
  @PrimaryGeneratedColumn()
  id!: number;

  @Column({ type: 'varchar', length: 50, nullable: true })
  name!: string;

}