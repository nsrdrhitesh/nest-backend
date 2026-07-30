import { 
  IsInt, 
  IsString, 
  IsOptional, 
  IsNotEmpty, 
  MaxLength, 
  IsPositive,
  ValidateIf,
  IsIn
} from 'class-validator';
import { Type } from 'class-transformer';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';

// Constants for employment type IDs
export const EMPLOYMENT_TYPE = {
  GOVERNMENT_PUBLIC: 1,
  PRIVATE_SECTOR: 2,
  CIVIL_SERVICE: 3,
  DEFENCE: 4,
  BUSINESS_SELF_EMPLOYED: 5,
  FREELANCER: 6,
  STUDENT: 7,
  NOT_WORKING: 8,
  FARMING: 9,
} as const;

export class CreateMemberEducationProfessionDto {
  @ApiProperty({ description: 'Member ID (from params or auth)' })
  @IsInt()
  @IsPositive()
  @IsNotEmpty()
  @Type(() => Number)
  member_id: number;

  // ── Highest Education ─────────────────────────────────────
  @ApiProperty({ description: 'Highest Education ID from lookup table' })
  @IsInt()
  @IsPositive()
  @IsNotEmpty()
  @Type(() => Number)
  highest_education_id: number;

  @ApiPropertyOptional({ description: 'If "Other" education is selected' })
  @IsString()
  @IsOptional()
  @MaxLength(255)
  highest_education_other?: string | null;

  // ── Specialization ────────────────────────────────────────
  @ApiProperty({ description: 'Specialization ID from lookup table' })
  @IsInt()
  @IsPositive()
  @IsNotEmpty()
  @Type(() => Number)
  specification_id: number;

  @ApiPropertyOptional({ description: 'If "Other" specialization is selected' })
  @IsString()
  @IsOptional()
  @MaxLength(255)
  specification_other?: string | null;

  // ── Employment Type ───────────────────────────────────────
  @ApiProperty({ description: 'Employment Type ID' })
  @IsInt()
  @IsPositive()
  @IsNotEmpty()
  @Type(() => Number)
  @IsIn(Object.values(EMPLOYMENT_TYPE))
  employment_type_id: number;

  // ── Occupation ────────────────────────────────────────────
  @ApiPropertyOptional({ description: 'Occupation ID from lookup table' })
  @ValidateIf(o => 
    o.employment_type_id !== EMPLOYMENT_TYPE.STUDENT && 
    o.employment_type_id !== EMPLOYMENT_TYPE.NOT_WORKING
  )
  @IsInt()
  @IsPositive()
  @IsNotEmpty()
  @Type(() => Number)
  occupation_id?: number | null;

  // ── Business Fields ───────────────────────────────────────
  @ApiPropertyOptional({ description: 'Business Type ID (only for Self Employed / Business)' })
  @ValidateIf(o => o.employment_type_id === EMPLOYMENT_TYPE.BUSINESS_SELF_EMPLOYED)
  @IsInt()
  @IsPositive()
  @IsNotEmpty()
  @Type(() => Number)
  business_type_id?: number | null;

  @ApiPropertyOptional({ description: 'Business Location (only for Self Employed / Business)' })
  @ValidateIf(o => o.employment_type_id === EMPLOYMENT_TYPE.BUSINESS_SELF_EMPLOYED)
  @IsString()
  @IsNotEmpty()
  @MaxLength(255)
  business_location?: string | null;

  // ── Salaried Fields ───────────────────────────────────────
  @ApiPropertyOptional({ description: 'Designation (only for Salaried)' })
  @ValidateIf(o => 
    o.employment_type_id === EMPLOYMENT_TYPE.GOVERNMENT_PUBLIC ||
    o.employment_type_id === EMPLOYMENT_TYPE.PRIVATE_SECTOR ||
    o.employment_type_id === EMPLOYMENT_TYPE.CIVIL_SERVICE
  )
  @IsString()
  @IsNotEmpty()
  @MaxLength(150)
  designation?: string | null;

  @ApiPropertyOptional({ description: 'Company Name (only for Salaried)' })
  @ValidateIf(o => 
    o.employment_type_id === EMPLOYMENT_TYPE.GOVERNMENT_PUBLIC ||
    o.employment_type_id === EMPLOYMENT_TYPE.PRIVATE_SECTOR ||
    o.employment_type_id === EMPLOYMENT_TYPE.CIVIL_SERVICE
  )
  @IsString()
  @IsNotEmpty()
  @MaxLength(255)
  company_name?: string | null;

  @ApiPropertyOptional({ description: 'Job Title (only for Salaried)' })
  @ValidateIf(o => 
    o.employment_type_id === EMPLOYMENT_TYPE.GOVERNMENT_PUBLIC ||
    o.employment_type_id === EMPLOYMENT_TYPE.PRIVATE_SECTOR ||
    o.employment_type_id === EMPLOYMENT_TYPE.CIVIL_SERVICE
  )
  @IsString()
  @IsNotEmpty()
  @MaxLength(150)
  job_title?: string | null;

  // ── Work Mode & Location ──────────────────────────────────
  @ApiPropertyOptional({ description: 'Work Mode ID' })
  @ValidateIf(o => 
    o.employment_type_id !== EMPLOYMENT_TYPE.STUDENT && 
    o.employment_type_id !== EMPLOYMENT_TYPE.NOT_WORKING
  )
  @IsInt()
  @IsPositive()
  @IsNotEmpty()
  @Type(() => Number)
  work_mode_id?: number | null;

  @ApiPropertyOptional({ description: 'Work Location' })
  @ValidateIf(o => 
    o.employment_type_id !== EMPLOYMENT_TYPE.STUDENT && 
    o.employment_type_id !== EMPLOYMENT_TYPE.NOT_WORKING
  )
  @IsString()
  @IsOptional()
  @MaxLength(255)
  work_location?: string | null;

  // ── Annual Income ─────────────────────────────────────────
  @ApiPropertyOptional({ description: 'Annual Income ID from lookup table' })
  @ValidateIf(o => 
    o.employment_type_id !== EMPLOYMENT_TYPE.STUDENT && 
    o.employment_type_id !== EMPLOYMENT_TYPE.NOT_WORKING
  )
  @IsInt()
  @IsPositive()
  @IsNotEmpty()
  @Type(() => Number)
  annual_income_id?: number | null;

  @IsInt()
  @IsPositive()
  @IsNotEmpty()
  @Type(() => Number)
  total_wealth_id?: number | null;

}