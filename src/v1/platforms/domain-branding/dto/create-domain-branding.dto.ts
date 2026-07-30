// D:\Next-Nest\Matrimony\backedn-repo\src\v1\platforms\domain-branding\dto\create-domain-branding.dto.ts

import {
  IsInt,
  IsNotEmpty,
  IsOptional,
  IsString,
  MaxLength,
  IsUrl,
  Min,
} from 'class-validator';

export class CreateDomainBrandingDto {
  @IsInt()
  @Min(0, { message: 'platform_id must be a positive integer' })
  @IsNotEmpty({ message: 'platform_id is required' })
  platform_id: number;

  @IsString()
  @IsNotEmpty({ message: 'Site name should not be empty.' })
  @MaxLength(150, { message: 'Site name cannot be longer than 150 characters.' })
  site_name: string;

  @IsString()
  @IsOptional()
  // @IsUrl({}, { message: 'Logo must be a valid URL.' })
  // @MaxLength(500, { message: 'Logo URL cannot be longer than 500 characters.' })
  logo?: string;

  @IsString()
  @IsOptional()
  // @IsUrl({}, { message: 'Favicon must be a valid URL.' })
  // @MaxLength(500, { message: 'Favicon URL cannot be longer than 500 characters.' })
  favicon?: string;

  @IsString()
  @IsOptional()
  @MaxLength(50, { message: 'Primary color cannot be longer than 50 characters.' })
  primary_color?: string;

  @IsString()
  @IsOptional()
  @MaxLength(50, { message: 'Secondary color cannot be longer than 50 characters.' })
  secondary_color?: string;

  @IsString()
  @IsOptional()
  @MaxLength(50, { message: 'Ternary color cannot be longer than 50 characters.' })
  ternary_color?: string;

  @IsString()
  @IsOptional()
  @MaxLength(50, { message: 'Fourth color cannot be longer than 50 characters.' })
  fourth_color?: string;

  @IsString()
  @IsOptional()
  @MaxLength(50, { message: 'Fifth color cannot be longer than 50 characters.' })
  fifth_color?: string;

  @IsString()
  @IsOptional()
  @MaxLength(100, { message: 'Primary font family cannot be longer than 100 characters.' })
  primary_font_family?: string;

  @IsString()
  @IsOptional()
  @MaxLength(100, { message: 'Secondary font family cannot be longer than 100 characters.' })
  secondary_font_family?: string;

  @IsString()
  @IsOptional()
  @MaxLength(100, { message: 'Ternary font family cannot be longer than 100 characters.' })
  ternary_font_family?: string;

  @IsString()
  @IsOptional()
  @MaxLength(500, { message: 'Footer text cannot be longer than 500 characters.' })
  footer_text?: string;
}