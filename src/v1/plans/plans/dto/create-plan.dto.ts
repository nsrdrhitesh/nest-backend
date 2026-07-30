import {
  IsString,
  IsOptional,
  IsNotEmpty,
  IsNumber,
  IsArray,
  IsBoolean,
  MaxLength,
  Min,
} from 'class-validator';
import { Type } from 'class-transformer';

export class CreatePlanDto {
  @IsNumber()
  @IsNotEmpty({ message: 'Platform ID is required' })
  platformId: number;

  @IsString()
  @MaxLength(150)
  @IsNotEmpty({ message: 'Plan name is required' })
  name: string;

  @IsString()
  @MaxLength(150)
  @IsNotEmpty({ message: 'Plan slug is required' })
  slug: string;

  @IsOptional()
  @IsString()
  description?: string;

  @IsNumber()
  @Min(0)
  @IsNotEmpty({ message: 'Monthly price is required' })
  monthlyPrice: number;

  @IsOptional()
  @IsArray()
  @Type(() => Number)
  deviceTypeIds?: number[];

  @IsOptional()
  @IsArray()
  @Type(() => Number)
  durationIds?: number[];

  @IsOptional()
  @IsBoolean()
  isActive?: boolean = true;

  @IsOptional()
  @IsNumber()
  sortOrder?: number = 0;
}