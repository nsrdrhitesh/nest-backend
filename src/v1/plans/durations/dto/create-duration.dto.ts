import {
  IsString,
  IsOptional,
  IsNotEmpty,
  IsNumber,
  IsBoolean,
  Min,
  Max,
} from 'class-validator';

export class CreateDurationDto {
  @IsNumber()
  @IsNotEmpty({ message: 'Platform ID is required' })
  platformId: number;

  @IsNumber()
  @Min(1)
  @Max(1095)
  @IsNotEmpty({ message: 'Duration days is required' })
  durationDays: number;

  @IsString()
  @IsNotEmpty({ message: 'Display name is required' })
  displayName: string;

  @IsOptional()
  @IsString()
  description?: string;

  @IsOptional()
  @IsBoolean()
  isActive?: boolean = true;

  @IsOptional()
  @IsNumber()
  sortOrder?: number = 0;
}