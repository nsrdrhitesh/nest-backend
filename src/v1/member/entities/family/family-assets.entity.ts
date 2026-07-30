import { Entity, Column, PrimaryGeneratedColumn } from 'typeorm';

@Entity('tbl_family_assets')
export class FamilyAssets {
  
  @PrimaryGeneratedColumn()
  id!: number;

  @Column({ type: 'varchar', length: 50, nullable: true })
  name!: string;

}