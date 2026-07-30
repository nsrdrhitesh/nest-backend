import { Entity, Column, PrimaryGeneratedColumn } from 'typeorm';

@Entity('tbl_music')
export class Music {
  
  @PrimaryGeneratedColumn()
  id!: number;

  @Column({ type: 'varchar', length: 50, nullable: true })
  name!: string;

}