import {
  IsString,
  IsOptional,
  IsNotEmpty,
  IsNumber,
  IsBoolean,
  MaxLength,
  Min,
  IsIn,
} from 'class-validator';

export class CreatePlanFeatureDto {
  @IsNumber()
  @IsNotEmpty({ message: 'Platform ID is required' })
  platformId: number;

  @IsNumber()
  @IsNotEmpty({ message: 'Plan ID is required' })
  planId: number;

  @IsString()
  @MaxLength(200)
  @IsNotEmpty({ message: 'Feature name is required' })
  name: string;

  @IsOptional()
  @IsString()
  description?: string;

  @IsOptional()
  @IsString()
  @MaxLength(50)
  units?: string;

  @IsOptional()
  @IsIn([1, 2], { message: 'Status must be 1 (Active) or 2 (Inactive)' })
  status?: number = 1;

  @IsOptional()
  @IsNumber()
  sortOrder?: number = 0;
}