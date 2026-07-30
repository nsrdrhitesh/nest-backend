import { Entity, Column, PrimaryGeneratedColumn } from 'typeorm';

@Entity('tbl_living_with_parents')
export class LivingWithParents {
  
  @PrimaryGeneratedColumn()
  id!: number;

  @Column({ type: 'varchar', length: 50, nullable: true })
  name!: string;

}