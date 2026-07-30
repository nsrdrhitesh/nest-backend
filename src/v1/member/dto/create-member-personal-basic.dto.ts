import { IsNumber, IsString, IsOptional, IsIn, IsNotEmpty, Min, ValidateIf } from 'class-validator';
import { Type } from 'class-transformer';

export class CreateMemberPersonalBasicDto {
  @IsNumber()
  @IsNotEmpty()
  @Min(1)
  @Type(() => Number)
  member_id!: number;

  @IsNumber()
  @IsOptional()
  @Type(() => Number)
  height_id?: number;

  @IsNumber()
  @IsOptional()
  @Type(() => Number)
  weight_id?: number;

  @IsNumber()
  @IsOptional()
  @Type(() => Number)
  blood_group_id?: number;

  @IsNumber()
  @IsOptional()
  @Type(() => Number)
  complexion_id?: number;

  @IsNumber()
  @IsOptional()
  @Type(() => Number)
  lens?: number;

  @IsNumber()
  @IsOptional()
  @Type(() => Number)
  spectacles?: number;

  @IsNumber()
  @IsOptional()
  @Type(() => Number)
  marital_status_id?: number;

  @IsNumber()
  @IsOptional()
  @Type(() => Number)
  have_child_id?: number;

  @IsNumber()
  @IsOptional()
  @Type(() => Number)
  number_of_child_id?: number;

  @IsNumber()
  @Type(() => Number)
  birth_place_id?: number;

  @IsString()
  @IsOptional()
  birth_time?: string;

  // Accept both string "yes"/"no" OR number 1/0
  @ValidateIf(o => typeof o.has_disability === 'string')
  @IsIn(['yes', 'no'], { message: 'has_disability must be either "yes" or "no" when provided as string' })
  @ValidateIf(o => typeof o.has_disability === 'number')
  @IsIn([0, 1], { message: 'has_disability must be either 0 or 1 when provided as number' })
  @IsNotEmpty()
  has_disability!: string | number;

  @IsString()
  @IsOptional()
  disability_details?: string;
}