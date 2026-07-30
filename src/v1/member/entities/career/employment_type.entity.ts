import { Entity, Column, PrimaryColumn } from 'typeorm';

@Entity('tbl_employment_type')
export class EmploymentType {

  @PrimaryColumn({ type: 'int', name: 'id' })
  id: number;

  @Column({ type: 'varchar', length: 50, name: 'name', nullable: true })
  name: string;

}