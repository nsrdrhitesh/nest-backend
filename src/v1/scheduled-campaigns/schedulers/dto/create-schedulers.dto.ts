import { 
  IsNotEmpty, 
  IsString, 
  IsOptional, 
  IsInt, 
  Min, 
  Max, 
  IsIn, 
  IsDateString,
  Matches,
  ValidateIf
} from 'class-validator';
import { Transform, Type } from 'class-transformer';

export class CreateSchedulerDto {
  @IsInt({ message: 'platformId must be a valid integer' })
  @Min(1, { message: 'platformId must be greater than or equal to 1' })
  @IsNotEmpty({ message: 'platformId is required' })
  @Transform(({ value }) => parseInt(value))
  platformId: number;

  @IsString({ message: 'name must be a string' })
  @IsNotEmpty({ message: 'name is required' })
  @Matches(/^[a-zA-Z0-9\s\-_]+$/, { message: 'name can only contain letters, numbers, spaces, hyphens, and underscores' })
  name: string;

  @IsOptional()
  @IsString()
  @Matches(/^([0-1]?[0-9]|2[0-3]):[0-5][0-9]$/, { message: 'scheduleTime must be in HH:MM format' })
  scheduleTime?: string;

  @IsOptional()
  @IsDateString({}, { message: 'scheduleDate must be a valid date' })
  scheduleDate?: string;

  @IsOptional()
  @IsDateString({}, { message: 'scheduleFromDate must be a valid date' })
  scheduleFromDate?: string;

  @IsOptional()
  @IsDateString({}, { message: 'scheduleToDate must be a valid date' })
  scheduleToDate?: string;

  @IsOptional()
  @IsString()
  afterRegistrationMin?: string;

  @IsOptional()
  @IsString()
  afterApprovalMin?: string;

  @IsOptional()
  @IsInt()
  @IsIn([0, 1], { message: 'isActive must be 0 or 1' })
  isActive?: number = 1;

  // Custom validation: At least one scheduling method should be provided
  @ValidateIf(o => !o.scheduleTime && !o.scheduleDate && !o.scheduleFromDate && !o.afterRegistrationMin && !o.afterApprovalMin)
  validateScheduleMethod() {
    throw new Error('At least one scheduling method (time, date, date range, or after event) must be provided');
  }
}