import {
  IsString,
  IsOptional,
  IsNotEmpty,
  IsNumber,
  IsArray,
  IsBoolean,
  Min,
  Max,
} from 'class-validator';
import { Type } from 'class-transformer';

export class CreateGstSettingDto {
  @IsNumber()
  @IsNotEmpty({ message: 'Platform ID is required' })
  platformId: number;

  @IsString()
  @IsNotEmpty({ message: 'Name is required' })
  name: string;

  @IsNumber()
  @Min(0)
  @Max(100)
  @IsNotEmpty({ message: 'Percentage is required' })
  percentage: number;

  @IsOptional()
  @IsArray()
  @Type(() => Number)
  stateIds?: number[];

  @IsOptional()
  @IsArray()
  @Type(() => Number)
  countryIds?: number[];

  @IsOptional()
  @IsBoolean()
  isActive?: boolean = true;
}