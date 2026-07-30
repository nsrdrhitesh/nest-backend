import { Entity, Column, PrimaryGeneratedColumn } from 'typeorm';

@Entity('tbl_dress_style')
export class DressStyle {
  
  @PrimaryGeneratedColumn()
  id!: number;

  @Column({ type: 'varchar', length: 50, nullable: true })
  name!: string;

}