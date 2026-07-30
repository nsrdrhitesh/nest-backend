import { Entity, Column, PrimaryGeneratedColumn } from 'typeorm';

@Entity('tbl_interest')
export class Interests {
  
  @PrimaryGeneratedColumn()
  id!: number;

  @Column({ type: 'varchar', length: 50, nullable: true })
  name!: string;

}