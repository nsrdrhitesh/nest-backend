// src/modules/member-residence/dto/member-residence.dto.ts

import { IsNotEmpty, IsNumber, IsString, IsOptional, IsBoolean, Min, Max } from 'class-validator';
import { Type } from 'class-transformer';

export class CreateMemberResidenceDto {
    @IsNotEmpty()
    @IsNumber()
    @Type(() => Number)
    citizenship_id: number;

    @IsOptional()
    @IsString()
    current_residence?: string;

    @IsOptional()
    @IsNumber()
    @Min(0)
    @Max(1)
    @Type(() => Number)
    is_abroad?: number;

    @IsOptional()
    @IsNumber()
    @Min(0)
    @Max(1)
    @Type(() => Number)
    is_nri?: number;

    @IsOptional()
    @IsNumber()
    @Min(0)
    @Max(1)
    @Type(() => Number)
    is_same_as_permanent?: number;

    @IsOptional()
    @IsNumber()
    @Min(0)
    @Max(1)
    @Type(() => Number)
    is_ready_to_relocate?: number;

    @IsNotEmpty()
    @IsNumber()
    @Type(() => Number)
    member_id: number;

    @IsOptional()
    @IsNumber()
    @Type(() => Number)
    permanent_city_id?: number;

    @IsOptional()
    @IsNumber()
    @Type(() => Number)
    permanent_country_id?: number;

    @IsOptional()
    @IsNumber()
    @Type(() => Number)
    permanent_state_id?: number;

    @IsOptional()
    @IsNumber()
    @Type(() => Number)
    present_city_id?: number;

    @IsOptional()
    @IsNumber()
    @Type(() => Number)
    present_country_id?: number;

    @IsOptional()
    @IsNumber()
    @Type(() => Number)
    present_state_id?: number;

    @IsOptional()
    @IsNumber()
    @Type(() => Number)
    visa_status_id?: number;

    @IsOptional()
    @IsNumber()
    @Type(() => Number)
    visa_type_id?: number;
}

export class UpdateMemberResidenceDto {
    @IsOptional()
    @IsNumber()
    @Type(() => Number)
    citizenship_id?: number;

    @IsOptional()
    @IsString()
    current_residence?: string;

    @IsOptional()
    @IsNumber()
    @Min(0)
    @Max(1)
    @Type(() => Number)
    is_abroad?: number;

    @IsOptional()
    @IsNumber()
    @Min(0)
    @Max(1)
    @Type(() => Number)
    is_nri?: number;

    @IsOptional()
    @IsNumber()
    @Min(0)
    @Max(1)
    @Type(() => Number)
    is_same_as_permanent?: number;

    @IsOptional()
    @IsNumber()
    @Type(() => Number)
    permanent_city_id?: number;

    @IsOptional()
    @IsNumber()
    @Type(() => Number)
    permanent_country_id?: number;

    @IsOptional()
    @IsNumber()
    @Type(() => Number)
    permanent_state_id?: number;

    @IsOptional()
    @IsNumber()
    @Type(() => Number)
    present_city_id?: number;

    @IsOptional()
    @IsNumber()
    @Type(() => Number)
    present_country_id?: number;

    @IsOptional()
    @IsNumber()
    @Type(() => Number)
    present_state_id?: number;

    @IsOptional()
    @IsNumber()
    @Type(() => Number)
    visa_status_id?: number;

    @IsOptional()
    @IsNumber()
    @Type(() => Number)
    visa_type_id?: number;
}