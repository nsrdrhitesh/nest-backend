import { Entity, Column, PrimaryGeneratedColumn } from 'typeorm';

@Entity('tbl_no_of_chidls')
export class NoOfChild {
  
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ type: 'varchar', length: 50, nullable: true })
  name: string;

}