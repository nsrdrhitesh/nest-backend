import { Entity, Column, PrimaryGeneratedColumn } from 'typeorm';

@Entity('tbl_sports')
export class Sports {
  
  @PrimaryGeneratedColumn()
  id!: number;

  @Column({ type: 'varchar', length: 50, nullable: true })
  name!: string;

}