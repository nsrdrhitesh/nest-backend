import { Entity, Column, PrimaryGeneratedColumn } from 'typeorm';

@Entity('tbl_gan')
export class Gan {
  
  @PrimaryGeneratedColumn()
  id!: number;

  @Column({ type: 'varchar', length: 50, nullable: true })
  name!: string;

}