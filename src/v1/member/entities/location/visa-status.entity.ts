import { Entity, Column, PrimaryColumn } from 'typeorm';

@Entity({ name: 'tbl_visa_status' })
export class VisaStatus {
  @PrimaryColumn({ name: 'id', type: 'int' })
  id: number;

  @Column({ name: 'name', type: 'varchar', length: 100, nullable: true })
  name: string | null;

  @Column({ name: 'status', type: 'tinyint', width: 1, default: 1 })
  status: number; // usually 0 = inactive, 1 = active
}