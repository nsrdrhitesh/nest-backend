// src/entities/member/member-education-profession.entity.ts

import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  UpdateDateColumn,
  DeleteDateColumn,
  Index,
} from 'typeorm';

@Entity('tbl_member_education_profession')
export class MemberEducationProfession {
  @PrimaryGeneratedColumn({ type: 'bigint', unsigned: true })
  id: string;

  @Column({ name: 'member_id', type: 'bigint', unsigned: true, nullable: false })
  @Index('idx_member_id')
  memberId: string;

  // Education
  @Column({ name: 'highest_education_id', type: 'int', unsigned: true, default: 0, nullable: false })
  highestEducationId: number;

  @Column({ name: 'highest_education_other', type: 'varchar', length: 255, nullable: true })
  highestEducationOther: string | null;

  @Column({ name: 'specification_id', type: 'int', unsigned: true, default: 0, nullable: false })
  specificationId: number;

  @Column({ name: 'specification_other', type: 'varchar', length: 255, nullable: true })
  specificationOther: string | null;

  // Employment & Occupation
  @Column({ name: 'employment_type_id', type: 'int', unsigned: true, default: 0, nullable: false })
  employmentTypeId: number;

  @Column({ name: 'occupation_id', type: 'int', unsigned: true, default: 0, nullable: false })
  occupationId: number;

  // Business (optional)
  @Column({ name: 'business_type_id', type: 'int', unsigned: true, nullable: true })
  businessTypeId: number | null;

  @Column({ name: 'business_location', type: 'varchar', length: 255, nullable: true })
  businessLocation: string | null;

  // Salaried fields
  @Column({ name: 'designation', type: 'varchar', length: 150, nullable: true })
  designation: string | null;

  @Column({ name: 'company_name', type: 'varchar', length: 255, nullable: true })
  companyName: string | null;

  @Column({ name: 'job_title', type: 'varchar', length: 150, nullable: true })
  jobTitle: string | null;

  // Work Mode & Location
  @Column({ name: 'work_mode_id', type: 'int', unsigned: true, default: 0, nullable: false })
  workModeId: number;

  @Column({ name: 'work_location', type: 'varchar', length: 255, nullable: true })
  workLocation: string | null;

  // Annual Income
  @Column({ name: 'annual_income_id', type: 'int', unsigned: true, default: 0, nullable: false })
  annualIncomeId: number;

  // Total Wealth
  @Column({ name: 'total_wealth_id', type: 'int', unsigned: true, default: 0, nullable: false })
  totalWealthId: number;
  
  // Timestamps
  @CreateDateColumn({ name: 'created_at' })
  createdAt: Date;

  @UpdateDateColumn({ name: 'updated_at' })
  updatedAt: Date;

  @DeleteDateColumn({ name: 'deleted_at', nullable: true })
  deletedAt: Date | null;
}