import { IsNotEmpty, IsOptional, IsString, IsNumber, MinLength, Matches, IsEmail, IsMobilePhone } from 'class-validator';
import { Type } from 'class-transformer';

export class UpdateMemberBasicDto {
  @IsNumber()
  @IsNotEmpty()
  @Type(() => Number)
  member_id!: number;

  @IsNumber()
  @IsOptional()
  profile_for?: number;

  @IsString()
  @IsNotEmpty()
  first_name!: string;

  @IsString()
  @IsOptional()
  middle_name?: string;

  @IsString()
  @IsNotEmpty()
  last_name!: string;

  @IsString()
  @IsNotEmpty()
  @Matches(/^\d{4}-\d{2}-\d{2}$/, { message: 'Date of birth must be in YYYY-MM-DD format' })
  date_of_birth!: string;

  @IsNumber()
  @IsNotEmpty()
  gender!: number;

  @IsMobilePhone()
  @IsNotEmpty()
  mobile_no!: string;

  @IsString()
  @IsOptional()
  introduction!: string;
  
  @IsEmail()
  @IsNotEmpty()
  email!: string;

  @IsString()
  @IsOptional()
  @MinLength(6)
  @Matches(/(?=.*[a-z])(?=.*[A-Z])(?=.*\d)/, {
    message: 'Password must contain at least 1 uppercase, 1 lowercase, and 1 number',
  })
  password?: string;
}