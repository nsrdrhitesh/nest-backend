import { Entity, Column, PrimaryGeneratedColumn } from 'typeorm';

@Entity('tbl_gender')
export class Gender {
  
  @PrimaryGeneratedColumn()
  id!: number;

  @Column({ type: 'varchar', length: 50, nullable: true })
  gender!: string;

}