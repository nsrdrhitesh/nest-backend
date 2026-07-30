import { IsString, IsOptional, IsNumber, IsArray, IsDate, IsBoolean, IsUrl } from 'class-validator';
import { Type } from 'class-transformer';

export class CreateCategoryDto {
  @IsString()
  name: string;

  @IsString()
  slug: string;

  @IsString()
  description: string;

  @IsNumber()
  platform_id: number;
}