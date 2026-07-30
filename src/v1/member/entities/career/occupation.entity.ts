import { Entity, Column, PrimaryColumn, ManyToOne, JoinColumn } from 'typeorm';
import { OccupationGroup } from './occupation_group.entity';

@Entity('tbl_occupation')
export class Occupation {

  @PrimaryColumn({ type: 'int', name: 'id' })
  id: number;

  @Column({ type: 'int', name: 'occupation_group_id', nullable: true })
  occupationGroupId: number;

  @Column({ type: 'varchar', length: 255, name: 'name', nullable: true })
  name: string;

  @ManyToOne(() => OccupationGroup, (group) => group.occupations)
  @JoinColumn({ name: 'occupation_group_id' })
  occupationGroup: OccupationGroup;

}