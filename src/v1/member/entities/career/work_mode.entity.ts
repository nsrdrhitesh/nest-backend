import { Entity, Column, PrimaryColumn } from 'typeorm';

@Entity('tbl_work_mode')
export class WorkMode {

  @PrimaryColumn({ type: 'int', name: 'id' })
  id: number;

  @Column({ type: 'varchar', length: 50, name: 'name', nullable: true })
  name: string;

}