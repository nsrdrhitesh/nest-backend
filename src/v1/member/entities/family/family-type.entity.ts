import { Entity, Column, PrimaryGeneratedColumn } from 'typeorm';

@Entity('tbl_family_type')
export class FamilyType {
  
  @PrimaryGeneratedColumn()
  id!: number;

  @Column({ type: 'varchar', length: 50, nullable: true })
  name!: string;

}