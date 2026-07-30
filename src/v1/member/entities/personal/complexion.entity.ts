import { Entity, Column, PrimaryGeneratedColumn } from 'typeorm';

@Entity('tbl_complexion')
export class Complexion {
  
  @PrimaryGeneratedColumn()
  id!: number;

  @Column({ type: 'varchar', length: 50, nullable: true })
  name!: string;

}