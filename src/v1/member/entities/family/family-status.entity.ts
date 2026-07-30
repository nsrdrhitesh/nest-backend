import { Entity, Column, PrimaryGeneratedColumn } from 'typeorm';

@Entity('tbl_family_status')
export class FamilyStatus {
  
  @PrimaryGeneratedColumn()
  id!: number;

  @Column({ type: 'varchar', length: 50, nullable: true })
  name!: string;

}