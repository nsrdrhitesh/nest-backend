import { Entity, Column, PrimaryGeneratedColumn } from 'typeorm';

@Entity('tbl_favourite_food')
export class FavouriteFood {
  
  @PrimaryGeneratedColumn()
  id!: number;

  @Column({ type: 'varchar', length: 50, nullable: true })
  name!: string;

}