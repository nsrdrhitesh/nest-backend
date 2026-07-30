import { IsString, IsEmail, IsOptional, MinLength, Matches, IsDateString, IsIn, IsArray, IsNumber } from 'class-validator';

const departments = ['operations', 'marketing', 'sales', 'support', 'content', 'technical', 'hr', 'finance'];
const statuses = ['active', 'inactive', 'on-leave', 'suspended'];

export class CreateStaffDto {
  @IsString()
  firstName: string;

  @IsString()
  lastName: string;

  @IsEmail()
  email: string;

  @IsOptional()
  @IsString()
  phone?: string;

  @IsIn(departments)
  department: string;

  @IsString()
  @MinLength(8)
  @Matches(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/, {
    message: 'Password must contain at least one uppercase letter, one lowercase letter, one number and one special character'
  })
  password: string;

  @IsOptional()
  @IsIn(statuses)
  status?: string = 'active';

  @IsDateString()
  joinDate: string;

  @IsOptional()
  @IsString()
  bio?: string;

  @IsOptional()
  @IsString()
  profileImage?: string;

  // New fields for roles and platforms
  @IsArray()
  @IsNumber({}, { each: true })
  roleIds: number[];

  @IsArray()
  @IsNumber({}, { each: true })
  platformIds: number[];
}