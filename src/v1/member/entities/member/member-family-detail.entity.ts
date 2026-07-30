import { Entity, Column, PrimaryGeneratedColumn, CreateDateColumn, UpdateDateColumn } from 'typeorm';

@Entity('tbl_member_family_details')
export class MemberFamilyDetail {
  @PrimaryGeneratedColumn()
  id!: number;

  @Column({ name: 'member_id', type: 'bigint' })
  memberId!: number;

  @Column({ name: 'father_name', type: 'varchar', length: 255, nullable: true })
  fatherName!: string;

  @Column({ name: 'mother_name', type: 'varchar', length: 255, nullable: true })
  motherName!: string;

  @Column({ name: 'manglik_status_id', type: 'int', nullable: true })
  manglikStatusId!: number;

  @Column({ name: 'father_occupation_id', type: 'int', nullable: true })
  fatherOccupationId!: number;

  @Column({ name: 'mother_occupation_id', type: 'int', nullable: true })
  motherOccupationId!: number;

  @Column({ name: 'number_of_brothers_id', type: 'int', nullable: true })
  numberOfBrothersId!: number;

  @Column({ name: 'number_of_married_brothers_id', type: 'int', nullable: true })
  numberOfMarriedBrothersId!: number;

  @Column({ name: 'number_of_sisters_id', type: 'int', nullable: true })
  numberOfSistersId!: number;

  @Column({ name: 'number_of_married_sisters_id', type: 'int', nullable: true })
  numberOfMarriedSistersId!: number;

  @Column({ name: 'mobile_no', type: 'varchar', length: 20, nullable: true })
  mobileNo!: string;

  @Column({ name: 'parents_mobile_no', type: 'varchar', length: 20, nullable: true })
  parentsMobileNo!: string;

  @Column({ name: 'family_type_id', type: 'int', nullable: true })
  familyTypeId!: number;

  @Column({ name: 'family_assets_ids', type: 'text', nullable: true })
  familyAssetsIds!: string; // comma-separated IDs, e.g. "1,2,3"

  @Column({ name: 'living_with_parents_id', type: 'int', nullable: true })
  livingWithParentsId!: number;

  @Column({ name: 'family_status_id', type: 'int', nullable: true })
  familyStatusId!: number;

  @CreateDateColumn({ name: 'created_at' })
  createdAt!: Date;

  @UpdateDateColumn({ name: 'updated_at' })
  updatedAt!: Date;
}