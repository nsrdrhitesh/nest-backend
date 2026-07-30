import {
  IsString,
  IsOptional,
  IsNotEmpty,
  IsNumber,
  IsArray,
  IsDateString,
  IsBoolean,
  Min,
  Max,
  Validate,
  ValidatorConstraint,
  ValidatorConstraintInterface,
  ValidationArguments,
} from 'class-validator';
import { Type, Transform } from 'class-transformer';

// Custom validator for min/max range validation
@ValidatorConstraint({ name: 'isLessThanOrEqual', async: false })
class IsLessThanOrEqualConstraint implements ValidatorConstraintInterface {
  validate(maxValue: number, args: ValidationArguments) {
    const [minField] = args.constraints;
    const minValue = (args.object as any)[minField];
    if (minValue === undefined || maxValue === undefined) {
      return true;
    }
    return maxValue >= minValue;
  }

  defaultMessage(args: ValidationArguments) {
    const [minField] = args.constraints;
    return `${args.property} must be greater than or equal to ${minField}`;
  }
}

export class CreateOfferConditionDto {
  @IsNumber()
  @IsNotEmpty({ message: 'Platform ID is required' })
  platformId!: number;

  @IsString()
  @IsNotEmpty({ message: 'Condition name is required' })
  name!: string;

  // Age Range
  @IsOptional()
  @IsNumber()
  @Min(18, { message: 'Minimum age must be at least 18' })
  @Max(100, { message: 'Minimum age cannot exceed 100' })
  minAge?: number;

  @IsOptional()
  @IsNumber()
  @Min(18, { message: 'Maximum age must be at least 18' })
  @Max(100, { message: 'Maximum age cannot exceed 100' })
  @Validate(IsLessThanOrEqualConstraint, ['minAge'])
  maxAge?: number;

  @IsOptional()
  @IsArray()
  @Type(() => Number)
  @IsNumber({}, { each: true, message: 'Each gender value must be a number' })
  gender?: number[];

  // Location fields - Match frontend field names
  @IsOptional()
  @IsArray()
  @Type(() => Number)
  @IsNumber({}, { each: true, message: 'Each city ID must be a number' })
  cityIds?: number[];  // Changed from city to cityIds

  @IsOptional()
  @IsArray()
  @Type(() => Number)
  @IsNumber({}, { each: true, message: 'Each state ID must be a number' })
  stateIds?: number[];  // Changed from state to stateIds

  @IsOptional()
  @IsArray()
  @Type(() => Number)
  @IsNumber({}, { each: true, message: 'Each country ID must be a number' })
  countryIds?: number[];  // Changed from country to countryIds

  @IsOptional()
  @IsArray()
  @Type(() => Number)
  @IsNumber({}, { each: true, message: 'Each city ID must be a number' })
  religionIds?: number[];  // Changed from city to cityIds

  @IsOptional()
  @IsArray()
  @Type(() => Number)
  @IsNumber({}, { each: true, message: 'Each state ID must be a number' })
  casteIds?: number[];  // Changed from state to stateIds

  @IsOptional()
  @IsArray()
  @Type(() => Number)
  @IsNumber({}, { each: true, message: 'Each country ID must be a number' })
  motherTongueIds?: number[];  // Changed from country to countryIds

  // Income Range
  // @IsOptional()
  // @IsNumber()
  // @Min(0, { message: 'Minimum annual income ID must be a positive number' })
  // minAnnualIncomeId?: number;
  @IsOptional()
  @Transform(({ value }) => {
    if (value === undefined || value === null || value === '') return undefined;
    return typeof value === 'string' ? parseInt(value, 10) : value;
  })
  @IsNumber({}, { message: 'Minimum annual income ID must be a number' })
  @Min(0, { message: 'Minimum annual income ID must be a positive number' })
  minAnnualIncomeId?: number;


  // @IsOptional()
  // @IsNumber()
  // @Min(0, { message: 'Maximum annual income ID must be a positive number' })
  // @Validate(IsLessThanOrEqualConstraint, ['minAnnualIncomeId'])
  // maxAnnualIncomeId?: number;

  @IsOptional()
  @Transform(({ value }) => {
    if (value === undefined || value === null || value === '') return undefined;
    return typeof value === 'string' ? parseInt(value, 10) : value;
  })
  @IsNumber({}, { message: 'Maximum annual income ID must be a number' })
  @Min(0, { message: 'Maximum annual income ID must be a positive number' })
  @Validate(IsLessThanOrEqualConstraint, ['minAnnualIncomeId'])
  maxAnnualIncomeId?: number;

  // Wealth Range
  // @IsOptional()
  // @IsNumber()
  // @Min(0, { message: 'Minimum wealth ID must be a positive number' })
  // minWealthId?: number;
  @IsOptional()
  @Transform(({ value }) => {
    if (value === undefined || value === null || value === '') return undefined;
    return typeof value === 'string' ? parseInt(value, 10) : value;
  })
  @IsNumber({}, { message: 'Minimum wealth ID must be a number' })
  @Min(0, { message: 'Minimum wealth ID must be a positive number' })
  minWealthId?: number;



  // @IsOptional()
  // @IsNumber()
  // @Min(0, { message: 'Maximum wealth ID must be a positive number' })
  // @Validate(IsLessThanOrEqualConstraint, ['minWealthId'])
  // maxWealthId?: number;
  @IsOptional()
  @Transform(({ value }) => {
    if (value === undefined || value === null || value === '') return undefined;
    return typeof value === 'string' ? parseInt(value, 10) : value;
  })
  @IsNumber({}, { message: 'Maximum wealth ID must be a number' })
  @Min(0, { message: 'Maximum wealth ID must be a positive number' })
  @Validate(IsLessThanOrEqualConstraint, ['minWealthId'])
  maxWealthId?: number;

  // NRI Status - Transform from number to boolean
  @IsOptional()
  @Transform(({ value }) => {
    if (typeof value === 'number') return value === 1;
    if (typeof value === 'string') return value === 'true' || value === '1';
    return value;
  })
  @IsBoolean({ message: 'NRI status must be a boolean' })
  nri?: boolean;

  // Applicable Plans
  @IsOptional()
  @IsArray()
  @Type(() => Number)
  @IsNumber({}, { each: true, message: 'Each plan ID must be a number' })
  applicablePlanIds?: number[];

  // Applicable Offers/Discounts
  @IsOptional()
  @IsArray()
  @Type(() => Number)
  @IsNumber({}, { each: true, message: 'Each offer ID must be a number' })
  applicableDiscountIds?: number[];

  // Applicable Device Codes
  @IsOptional()
  @IsArray()
  @Type(() => Number)
  @IsNumber({}, { each: true, message: 'Each device code must be a number' })
  applicableDeviceCodes?: number[];

  // Timing Rules
  @IsOptional()
  @IsNumber()
  @Min(0, { message: 'Plan start time after approval must be a positive number' })
  planStartTimeAfterApproval?: number;

  @IsOptional()
  @IsNumber()
  @Min(0, { message: 'Plan end time after approval must be a positive number' })
  @Validate(IsLessThanOrEqualConstraint, ['planStartTimeAfterApproval'])
  planEndTimeAfterApproval?: number;

  // Registration to Approval Timespan
  @IsOptional()
  @IsNumber()
  @Min(0, { message: 'Timespan greater than must be a positive number' })
  timespanRegApprovalGt?: number;

  @IsOptional()
  @IsNumber()
  @Min(0, { message: 'Timespan less than must be a positive number' })
  @Validate(IsLessThanOrEqualConstraint, ['timespanRegApprovalGt'])
  timespanRegApprovalLt?: number;

  // Date Ranges
  @IsOptional()
  @IsDateString({}, { message: 'Plan start date must be a valid date string' })
  planStartDate?: string;

  @IsOptional()
  @IsDateString({}, { message: 'Plan end date must be a valid date string' })
  planEndDate?: string;

  // Registration Time Restrictions
  @IsOptional()
  @IsNumber()
  @Min(0, { message: 'Registration start time must be a positive number' })
  registrationStartTime?: number;

  @IsOptional()
  @IsNumber()
  @Min(0, { message: 'Registration end time must be a positive number' })
  @Validate(IsLessThanOrEqualConstraint, ['registrationStartTime'])
  registrationEndTime?: number;

  // Approval & Registration Dates
  @IsOptional()
  @IsDateString({}, { message: 'After approval date must be a valid date string' })
  afterApprovalDate?: string;

  @IsOptional()
  @IsDateString({}, { message: 'Before approval date must be a valid date string' })
  beforeApprovalDate?: string;

  @IsOptional()
  @IsDateString({}, { message: 'After registration date must be a valid date string' })
  afterRegistrationDate?: string;

  @IsOptional()
  @IsDateString({}, { message: 'Before registration date must be a valid date string' })
  beforeRegistrationDate?: string;

  // Order and Status - Transform from number to boolean
  @IsOptional()
  @IsNumber()
  @Min(0, { message: 'Condition short order must be a positive number' })
  conditionShortOrder?: number;

  @IsOptional()
  @Transform(({ value }) => {
    if (typeof value === 'number') return value === 1;
    if (typeof value === 'string') return value === 'true' || value === '1';
    return value;
  })
  @IsBoolean({ message: 'Active status must be a boolean' })
  isActive?: boolean;
}