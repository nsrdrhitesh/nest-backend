// src/modules/member-residence/entities/member-residence.entity.ts

import { Entity, Column, PrimaryGeneratedColumn, CreateDateColumn, UpdateDateColumn } from 'typeorm';

@Entity('tbl_member_residence_info')
export class MemberResidence {
    @PrimaryGeneratedColumn()
    id!: number;

    @Column({ name: 'citizenship_id' })
    citizenshipId!: number;

    @Column({ name: 'is_abroad', type: 'tinyint', default: 0 })
    isAbroad!: number;

    @Column({ name: 'is_same_as_permanent', type: 'tinyint', default: 0 })
    isSameAsPermanent!: number;

    @Column({ name: 'is_ready_to_relocate', type: 'tinyint', default: 0 })
    isReadyToRelocate!: number;

    @Column({ name: 'member_id', unique: true })
    memberId!: number;

    @Column({ name: 'permanent_city_id', nullable: true })
    permanentCityId!: number;

    @Column({ name: 'permanent_country_id', nullable: true })
    permanentCountryId!: number;

    @Column({ name: 'permanent_state_id', nullable: true })
    permanentStateId!: number;

    @Column({ name: 'present_city_id', nullable: true })
    presentCityId!: number;

    @Column({ name: 'present_country_id', nullable: true })
    presentCountryId!: number;

    @Column({ name: 'present_state_id', nullable: true })
    presentStateId!: number;

    @Column({ name: 'visa_status_id', nullable: true })
    visaStatusId!: number;

    @CreateDateColumn({ name: 'created_at' })
    createdAt!: Date;

    @UpdateDateColumn({ name: 'updated_at' })
    updatedAt!: Date;
}