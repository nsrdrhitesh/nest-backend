import { Entity, Column, PrimaryColumn, ManyToOne, JoinColumn } from 'typeorm';
import { SpecializationGroup } from './specialization_group.entity';

@Entity('tbl_specialization')
export class Specialization {

  @PrimaryColumn({ type: 'int', name: 'id' })
  id: number;

  @Column({ type: 'int', name: 'specialization_group_id', nullable: true })
  specializationGroupId: number;

  @Column({ type: 'varchar', length: 255, name: 'name', nullable: true })
  name: string;

  @ManyToOne(() => SpecializationGroup, (group) => group.specializations)
  @JoinColumn({ name: 'specialization_group_id' })
  specializationGroup: SpecializationGroup;

}