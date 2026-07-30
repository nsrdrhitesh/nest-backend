import { Entity, Column, PrimaryGeneratedColumn } from 'typeorm';

@Entity('tbl_nakshtra')
export class Nakshtra {
  
  @PrimaryGeneratedColumn()
  id!: number;

  @Column({ type: 'varchar', length: 50, nullable: true })
  name!: string;

}