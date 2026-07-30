import { Entity, Column, PrimaryColumn } from 'typeorm';

@Entity('tbl_business_type')
export class BusinessType {

  @PrimaryColumn({ type: 'int', name: 'id' })
  id: number;

  @Column({ type: 'varchar', length: 100, name: 'name' })
  name: string;

  @Column({ type: 'tinyint', name: 'status', default: 1 })
  status: number;

}