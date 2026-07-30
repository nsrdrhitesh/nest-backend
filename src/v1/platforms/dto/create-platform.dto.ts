import { IsString, IsOptional, IsNotEmpty, IsBoolean, MaxLength, IsArray, ArrayUnique } from 'class-validator';
import { Type } from 'class-transformer';

export class CreatePlatformDto {
  @IsString()
  @MaxLength(100)
  @IsNotEmpty({ message: 'Platform name is required.' })
  name!: string;

  @IsString()
  @MaxLength(50)
  @IsNotEmpty({ message: 'Platform code is required.' })
  code!: string;

  @IsOptional()
  @IsString()
  description?: string;

  @IsOptional()
  @IsBoolean()
  is_active?: boolean = true;

  @IsOptional()
  @IsArray()
  @ArrayUnique()
  @Type(() => Number)
  religion_ids?: number[];

  @IsOptional()
  @IsArray()
  @ArrayUnique()
  @Type(() => Number)
  caste_ids?: number[];

  @IsOptional()
  @IsArray()
  @ArrayUnique()
  @Type(() => Number)
  country_ids?: number[];

  @IsOptional()
  @IsArray()
  @ArrayUnique()
  @Type(() => Number)
  state_ids?: number[];

  @IsOptional()
  @IsArray()
  @ArrayUnique()
  @Type(() => Number)
  mother_tongue_ids?: number[];
}