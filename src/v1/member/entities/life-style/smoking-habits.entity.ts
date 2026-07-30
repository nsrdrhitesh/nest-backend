import { Entity, Column, PrimaryGeneratedColumn } from 'typeorm';

@Entity('tbl_smoking_habits')
export class SmokingHabits {
  
  @PrimaryGeneratedColumn()
  id!: number;

  @Column({ type: 'varchar', length: 50, nullable: true })
  name!: string;

}