import { Entity, Column, PrimaryColumn, ManyToOne, JoinColumn } from 'typeorm';
import { EducationGroup } from './education_group.entity';

@Entity('tbl_education')
export class Education {
  @PrimaryColumn({ type: 'int', name: 'id' })
  id: number;

  @Column({ type: 'int', name: 'education_group_id', nullable: true })
  educationGroupId: number;

  @Column({ type: 'varchar', length: 255, name: 'name', nullable: true })
  name: string;

  // Relationship with tbl_education_group
  @ManyToOne(() => EducationGroup, (educationGroup) => educationGroup.educations)
  @JoinColumn({ name: 'education_group_id' })
  educationGroup: EducationGroup;
}