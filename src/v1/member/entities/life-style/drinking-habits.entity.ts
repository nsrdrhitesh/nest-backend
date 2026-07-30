import { Entity, Column, PrimaryGeneratedColumn } from 'typeorm';

@Entity('tbl_drinking_habits')
export class DrinkingHabits {
  
  @PrimaryGeneratedColumn()
  id!: number;

  @Column({ type: 'varchar', length: 50, nullable: true })
  name!: string;

}