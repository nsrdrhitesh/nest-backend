import {
  IsString,
  IsOptional,
  IsNotEmpty,
  IsNumber,
  IsArray,
  IsDateString,
  IsIn,
  Min,
  Max,
} from 'class-validator';
import { Type } from 'class-transformer';

export class CreatePlanOfferDto {
  @IsNumber()
  @IsNotEmpty({ message: 'Platform ID is required' })
  platformId: number;

  @IsNumber()
  @IsNotEmpty({ message: 'Plan ID is required' })
  planId: number;

  @IsString()
  @IsNotEmpty({ message: 'Offer name is required' })
  name: string;

  @IsOptional()
  @IsString()
  description?: string;

  @IsIn([1, 2], { message: 'Discount type must be 1 (Percentage) or 2 (Fixed Amount)' })
  discountType: number;

  @IsNumber()
  @Min(0)
  @IsNotEmpty({ message: 'Discount value is required' })
  discountValue: number;

  // @IsArray()
  // @IsNotEmpty({ message: 'Applicable duration IDs are required' })
  // @Type(() => Number)
  // applicableDurationIds: number[];
  @IsOptional()
  @IsArray()
  @Type(() => Number)
  applicableDurationIds: number[] = [0];

  @IsOptional()
  @IsArray()
  @Type(() => Number)
  applicableDeviceCodes?: number[];

  @IsOptional()
  @IsDateString()
  startDate?: string;

  @IsOptional()
  @IsDateString()
  endDate?: string;

  @IsOptional()
  @IsIn([1, 2, 3, 4, 5], { message: 'Conflict handle must be 1-5' })
  conflictHandleDiscount?: number = 1;

  @IsOptional()
  isActive?: boolean = true;
}