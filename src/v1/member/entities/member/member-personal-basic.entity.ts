import { Entity, Column, PrimaryGeneratedColumn, CreateDateColumn, UpdateDateColumn } from 'typeorm';

@Entity('tbl_member_personal_basic')
export class MemberPersonalBasic {
  @PrimaryGeneratedColumn()
  id!: number;

  @Column({ name: 'member_id' })
  memberId!: number;

  @Column({ name: 'height_id', nullable: true })
  heightId!: number;

  @Column({ name: 'weight_id', nullable: true })
  weightId!: number;

  @Column({ name: 'blood_group_id', nullable: true })
  bloodGroupId!: number;

  @Column({ name: 'marital_status_id', nullable: true })
  maritalStatusId!: number;

  @Column({ name: 'have_child_id', nullable: true })
  haveChildId!: number;

  @Column({ name: 'number_of_child_id', nullable: true })
  numberOfChildId!: number;

  @Column({ name: 'birth_place_id', nullable: true })
  birthPlaceId!: number;

  @Column({ name: 'birth_time', type: 'time', nullable: true })
  birthTime!: string;

  @Column({ name: 'has_disability', type: 'tinyint', default: 0 })
  hasDisability!: number;

  @Column({ name: 'disability_details', type: 'text', nullable: true })
  disabilityDetails!: string;

  @Column({ name: 'complexion_id', type: 'tinyint', default: 0 })
  complexionId!: number;

  @Column({ type: 'tinyint', default: 0 })
  lens!: number;

  @Column({ type: 'tinyint', default: 0 })
  spectacles!: number;
  
  @CreateDateColumn({ name: 'created_at' })
  createdAt!: Date;

  @UpdateDateColumn({ name: 'updated_at' })
  updatedAt!: Date;
}