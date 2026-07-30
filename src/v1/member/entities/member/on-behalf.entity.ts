import { Entity, Column, PrimaryGeneratedColumn } from 'typeorm';

@Entity('tbl_on_behalf')
export class OnBehalf {

  @PrimaryGeneratedColumn()
  id!: number;

  @Column({
    type: 'varchar',
    length: 255,
    nullable: true,
  })
  on_behalf!: string;

}