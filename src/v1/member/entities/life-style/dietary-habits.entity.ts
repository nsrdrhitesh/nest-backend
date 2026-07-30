import { Entity, Column, PrimaryGeneratedColumn } from 'typeorm';

@Entity('tbl_dietary_habits')
export class DietaryHabits {
  
  @PrimaryGeneratedColumn()
  id!: number;

  @Column({ type: 'varchar', length: 50, nullable: true })
  name!: string;

}