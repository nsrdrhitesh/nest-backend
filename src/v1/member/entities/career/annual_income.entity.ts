import { Entity, Column, PrimaryColumn } from 'typeorm';

@Entity('tbl_annual_income')
export class AnnualIncome {

  @PrimaryColumn({ type: 'int', name: 'id' })
  id!: number;

  @Column({ type: 'varchar', length: 50, name: 'name', nullable: true })
  name!: string;

  @PrimaryColumn({ type: 'int', name: 'min' })
  min!: number;

  @PrimaryColumn({ type: 'int', name: 'max' })
  max!: number;

}