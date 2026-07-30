import { Entity, Column, PrimaryColumn, OneToMany } from 'typeorm';
import { Specialization } from './specialization.entity';

@Entity('tbl_specialization_group')
export class SpecializationGroup {
  @PrimaryColumn({ type: 'int', name: 'id' })
  id: number;

  @Column({ type: 'varchar', length: 255, name: 'name', nullable: true })
  name: string;

  // One-to-Many relationship with tbl_specialization
  @OneToMany(() => Specialization, (specialization) => specialization.specializationGroup)
  specializations: Specialization[];
}