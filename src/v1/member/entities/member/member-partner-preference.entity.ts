import { 
    Entity, 
    Column, 
    PrimaryGeneratedColumn, 
    CreateDateColumn, 
    UpdateDateColumn,
    ManyToOne,
    JoinColumn,
    BeforeInsert,
    BeforeUpdate
} from 'typeorm';
import { Member } from './member.entity';

@Entity('tbl_member_partner_preferences')
export class MemberPartnerPreference {
    @PrimaryGeneratedColumn()
    id!: number;

    @Column({ name: 'member_id' })
    memberId!: number;

    @ManyToOne(() => Member)
    @JoinColumn({ name: 'member_id' })
    member!: Member;

    @Column({ name: 'min_age' })
    minAge!: number;

    @Column({ name: 'max_age' })
    maxAge!: number;

    @Column({ name: 'manglik_id' })
    manglikStatusId!: number;

    @Column({ name: 'min_height_id' })
    minHeightId!: number;

    @Column({ name: 'max_height_id' })
    maxHeightId!: number;

    @Column({ name: 'min_income_id' })
    minIncomeId!: number;

    @Column({ name: 'max_income_id' })
    maxIncomeId!: number;

    @Column({ name: 'min_wealth_id' })
    minWealthId!: number;

    @Column({ name: 'max_wealth_id' })
    maxWealthId!: number;

    @Column({ name: 'religion_ids', type: 'text' })
    religionIds!: string;

    @Column({ name: 'caste_ids', type: 'text' })
    casteIds!: string;

    @Column({ name: 'sub_caste_ids', type: 'text' })
    subCasteIds!: string;

    @Column({ name: 'mother_tongue_ids', type: 'text' })
    motherTongueIds!: string;

    @Column({ name: 'marital_status_ids', type: 'text' })
    maritalStatusIds!: string;

    @Column({ name: 'education_ids', type: 'text' })
    educationIds!: string;

    @Column({ name: 'occupation_ids', type: 'text' })
    occupationIds!: string;

    @Column({ name: 'country_ids', type: 'text' })
    countryIds!: string;

    @Column({ name: 'state_ids', type: 'text' })
    stateIds!: string;

    @Column({ name: 'city_ids', type: 'text' })
    cityIds!: string;

    @CreateDateColumn({ name: 'created_at' })
    createdAt!: Date;

    @UpdateDateColumn({ name: 'updated_at' })
    updatedAt!: Date;

    // Helper methods to convert between string and array
    getReligionIdsArray(): number[] {
        return this.religionIds ? JSON.parse(this.religionIds) : [];
    }

    getCasteIdsArray(): number[] {
        return this.casteIds ? JSON.parse(this.casteIds) : [];
    }

    getMotherTongueIdsArray(): number[] {
        return this.motherTongueIds ? JSON.parse(this.motherTongueIds) : [];
    }

    getMaritalStatusIdsArray(): number[] {
        return this.maritalStatusIds ? JSON.parse(this.maritalStatusIds) : [];
    }

    getEducationIdsArray(): number[] {
        return this.educationIds ? JSON.parse(this.educationIds) : [];
    }

    getOccupationIdsArray(): number[] {
        return this.occupationIds ? JSON.parse(this.occupationIds) : [];
    }

    getCountryIdsArray(): number[] {
        return this.countryIds ? JSON.parse(this.countryIds) : [];
    }

    getStateIdsArray(): number[] {
        return this.stateIds ? JSON.parse(this.stateIds) : [];
    }

    getCityIdsArray(): number[] {
        return this.cityIds ? JSON.parse(this.cityIds) : [];
    }

    // Helper methods to set from array
    setReligionIdsArray(ids: number[]): void {
        this.religionIds = JSON.stringify(ids);
    }

    setCasteIdsArray(ids: number[]): void {
        this.casteIds = JSON.stringify(ids);
    }

    setMotherTongueIdsArray(ids: number[]): void {
        this.motherTongueIds = JSON.stringify(ids);
    }

    setMaritalStatusIdsArray(ids: number[]): void {
        this.maritalStatusIds = JSON.stringify(ids);
    }

    setEducationIdsArray(ids: number[]): void {
        this.educationIds = JSON.stringify(ids);
    }

    setOccupationIdsArray(ids: number[]): void {
        this.occupationIds = JSON.stringify(ids);
    }

    setCountryIdsArray(ids: number[]): void {
        this.countryIds = JSON.stringify(ids);
    }

    setStateIdsArray(ids: number[]): void {
        this.stateIds = JSON.stringify(ids);
    }

    setCityIdsArray(ids: number[]): void {
        this.cityIds = JSON.stringify(ids);
    }

    // Validate ranges
    @BeforeInsert()
    @BeforeUpdate()
    validateRanges() {
        if (this.minAge > this.maxAge) {
            throw new Error('Minimum age cannot be greater than maximum age');
        }
        if (this.minHeightId > this.maxHeightId) {
            throw new Error('Minimum height ID cannot be greater than maximum height ID');
        }
        if (this.minIncomeId > this.maxIncomeId) {
            throw new Error('Minimum income ID cannot be greater than maximum income ID');
        }
    }
}