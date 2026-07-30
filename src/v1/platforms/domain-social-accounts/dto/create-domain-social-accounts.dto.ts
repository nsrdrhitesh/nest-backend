import {
  IsInt,
  IsNotEmpty,
  IsOptional,
  IsString,
  IsUrl,
  MaxLength,
  Min,
} from 'class-validator';

export class CreateDomainSocialAccountDto {
  @IsInt()
  @Min(0, { message: 'platform_id must be a positive integer' })
  platform_id: number;

  @IsString()
  @IsNotEmpty({ message: 'Account url should not be empty.' })
  @MaxLength(500, { message: 'Account url cannot be longer than 500 characters.' })
  @IsUrl(
    { require_protocol: true, require_valid_protocol: true },
    { message: 'Account url must be a valid URL.' },
  )
  account_url: string;

  @IsString()
  @IsOptional()
  @MaxLength(255, { message: 'icon_class cannot be longer than 255 characters' })
  icon_class?: string;

  @IsInt()
  @Min(0, { message: 'display_order must be >= 0' })
  @IsOptional()
  display_order?: number;

  @IsInt()
  @Min(0, { message: 'status must be >= 0' })
  @IsOptional()
  status?: number; // 1 = Active, 2 = Inactive
}