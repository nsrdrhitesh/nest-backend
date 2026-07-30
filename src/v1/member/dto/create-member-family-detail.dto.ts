import { IsOptional, IsString, IsNumber, IsArray, ValidateNested, IsNotEmpty } from 'class-validator';
import { Type } from 'class-transformer';

export class CreateMemberFamilyDetailDto {
  @IsNumber()
  @IsNotEmpty()
  member_id!: number;

  @IsOptional()
  @IsString()
  father_name?: string;

  @IsOptional()
  @IsString()
  mother_name?: string;

  @IsOptional()
  @IsNumber()
  manglik_status_id?: number;

  @IsOptional()
  @IsNumber()
  father_occupation_id?: number;

  @IsOptional()
  @IsNumber()
  mother_occupation_id?: number;

  @IsOptional()
  @IsNumber()
  number_of_brothers_id?: number;

  @IsOptional()
  @IsNumber()
  number_of_married_brothers_id?: number;

  @IsOptional()
  @IsNumber()
  number_of_sisters_id?: number;

  @IsOptional()
  @IsNumber()
  number_of_married_sisters_id?: number;

  @IsOptional()
  @IsString()
  mobile_no?: string;

  @IsOptional()
  @IsString()
  parents_mobile_no?: string;

  @IsOptional()
  @IsNumber()
  family_type_id?: number;

  @IsOptional()
  @IsArray()
  @IsNumber({}, { each: true })
  family_assets_ids?: number[]; // array of IDs from frontend

  @IsOptional()
  @IsNumber()
  living_with_parents_id?: number;

  @IsOptional()
  @IsNumber()
  family_status_id?: number;
}