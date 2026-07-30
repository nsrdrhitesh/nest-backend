import { Entity, Column, PrimaryColumn, OneToMany } from 'typeorm';
import { Occupation } from './occupation.entity';

@Entity('tbl_occupation_group')
export class OccupationGroup {

  @PrimaryColumn({ type: 'int', name: 'id' })
  id: number;

  @Column({ type: 'varchar', length: 100, name: 'name', nullable: true })
  name: string;

  @OneToMany(() => Occupation, (occupation) => occupation.occupationGroup)
  occupations: Occupation[];

}