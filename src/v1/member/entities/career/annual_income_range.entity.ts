import { Entity, Column, PrimaryColumn } from 'typeorm';

@Entity('tbl_annual_income_range')
export class AnnualIncomeRange {

  @PrimaryColumn({ type: 'int', name: 'id' })
  id!: number;

  @Column({ type: 'varchar', length: 50, name: 'name', nullable: true })
  name!: string;

}