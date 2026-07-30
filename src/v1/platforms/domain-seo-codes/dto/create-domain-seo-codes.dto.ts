import {
  IsInt,
  IsNotEmpty,
  IsString,
  IsIn,
  Min,
} from 'class-validator';

export class CreateDomainSeoCodeDto {
  @IsInt({ message: 'platformId must be a valid integer' })
  @Min(1, { message: 'platformId must be greater than or equal to 1' })
  @IsNotEmpty({ message: 'platformId is required' })
  platformId: number;

  @IsInt({ message: 'Account type must be a valid integer.' })
  @IsIn([1, 2, 3, 4, 5], {
    message: 'Account type must be one of: 1=facebook_pixel, 2=google_gtm, 3=google_analytics, 4=snapchat_pixel, 5=microsoft_clarity.',
  })
  @IsNotEmpty({ message: 'Account type is required.' })
  accountType: number;

  @IsString({ message: 'Account code must be a string.' })
  @IsNotEmpty({ message: 'Account code should not be empty.' })
  accountCode: string;

  @IsInt({ message: 'Position type must be a valid integer.' })
  @IsIn([1, 2, 3], {
    message: 'Position type must be one of: 1=header, 2=footer, 3=after_body.',
  })
  @IsNotEmpty({ message: 'Position type is required.' })
  positionType: number;
}