// D:\Next-Nest\Matrimony\backedn-repo\src\v1\platforms\member-conditions\dto\create-member-condition.dto.ts
import { 
  IsNotEmpty, 
  IsString, 
  IsOptional, 
  IsInt, 
  Min, 
  Max, 
  IsIn, 
  IsDateString,
  IsArray,
  ArrayMaxSize,
  ValidateIf
} from 'class-validator';
import { Transform, Type } from 'class-transformer';

export class CreateMemberConditionDto {
  @IsInt({ message: 'platformId must be a valid integer' })
  @Min(1, { message: 'platformId must be greater than or equal to 1' })
  @IsNotEmpty({ message: 'platformId is required' })
  @Transform(({ value }) => parseInt(value))
  platformId: number;

  @IsString({ message: 'name must be a string' })
  @IsNotEmpty({ message: 'name is required' })
  @Transform(({ value }) => value.trim())
  name: string;

  @IsOptional()
  @IsArray({ message: 'gender must be an array' })
  @ArrayMaxSize(2, { message: 'gender cannot have more than 2 items' })
  gender?: number[];

  @IsOptional()
  @IsArray({ message: 'onBehalf must be an array' })
  @ArrayMaxSize(2, { message: 'onBehalf cannot have more than 2 items' })
  onBehalf?: number[];

  @IsOptional()
  @IsArray({ message: 'country must be an array' })
  country?: number[];

  @IsOptional()
  @IsArray({ message: 'state must be an array' })
  state?: number[];

  @IsOptional()
  @IsArray({ message: 'city must be an array' })
  city?: number[];

  @IsOptional()
  @IsArray({ message: 'religion must be an array' })
  religion?: number[];

  @IsOptional()
  @IsArray({ message: 'caste must be an array' })
  caste?: number[];

  @IsOptional()
  @IsArray({ message: 'occupation must be an array' })
  occupation?: number[];

  @IsOptional()
  @IsArray({ message: 'education must be an array' })
  education?: number[];

  @IsOptional()
  @IsArray({ message: 'memberDeviceType must be an array' })
  @ArrayMaxSize(2, { message: 'memberDeviceType cannot have more than 2 items' })
  memberDeviceType?: number[];

  @IsOptional()
  @IsArray({ message: 'approveStatus must be an array' })
  @ArrayMaxSize(2, { message: 'approveStatus cannot have more than 2 items' })
  approveStatus?: number[];

  @IsOptional()
  @IsArray({ message: 'planPurchased must be an array' })
  planPurchased?: number[];

  @IsOptional()
  @IsDateString({}, { message: 'approveFromDate must be a valid date' })
  approveFromDate?: string;

  @IsOptional()
  @IsDateString({}, { message: 'approveToDate must be a valid date' })
  approveToDate?: string;

  @IsOptional()
  @IsDateString({}, { message: 'memberFromDate must be a valid date' })
  memberFromDate?: string;

  @IsOptional()
  @IsDateString({}, { message: 'memberToDate must be a valid date' })
  memberToDate?: string;

  @IsOptional()
  @IsArray({ message: 'memberIncompleteFrom must be an array' })
  memberIncompleteFrom?: number[];

  @IsOptional()
  @IsArray({ message: 'maritalStatus must be an array' })
  @ArrayMaxSize(3, { message: 'maritalStatus cannot have more than 3 items' })
  maritalStatus?: number[];

  @IsOptional()
  @IsInt()
  @Min(0)
  memberAgeMin: number = 0;

  @IsOptional()
  @IsInt()
  @Min(0)
  memberAgeMax: number = 0;

  @IsOptional()
  @IsInt()
  @IsIn([0, 1], { message: 'isActive must be 0 or 1' })
  isActive?: number = 1;

  // Custom validation for age range
  @ValidateIf(o => o.memberAgeMin > 0 && o.memberAgeMax > 0)
  validateAgeRange() {
    if (this.memberAgeMin > this.memberAgeMax) {
      throw new Error('memberAgeMin must be less than or equal to memberAgeMax');
    }
    return true;
  }

  // Custom validation for date ranges
  @ValidateIf(o => o.approveFromDate && o.approveToDate)
  validateApproveDateRange() {
    if (!this.approveFromDate || !this.approveToDate) return true;
  
    if (new Date(this.approveFromDate) > new Date(this.approveToDate)) {
      throw new Error('approveFromDate must be before approveToDate');
    }
    return true;
  }

  @ValidateIf(o => o.memberFromDate && o.memberToDate)
  validateMemberDateRange() {
    if (!this.memberFromDate || !this.memberToDate) return true;
  
    if (new Date(this.memberFromDate) > new Date(this.memberToDate)) {
      throw new Error('memberFromDate must be before memberToDate');
    }
    return true;
  }
}



