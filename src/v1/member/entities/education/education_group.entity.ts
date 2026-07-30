import { Entity, Column, PrimaryColumn, OneToMany } from 'typeorm';
import { Education } from './education.entity';

@Entity('tbl_education_group')
export class EducationGroup {
  @PrimaryColumn({ type: 'int', name: 'id' })
  id: number;

  @Column({ type: 'varchar', length: 255, name: 'name', nullable: true })
  name: string;

  // One-to-Many relationship with tbl_education
  @OneToMany(() => Education, (education) => education.educationGroup)
  educations: Education[];
}