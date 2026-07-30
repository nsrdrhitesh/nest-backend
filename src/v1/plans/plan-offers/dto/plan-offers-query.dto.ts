import { IsOptional, IsNumber, IsString, Min, Max, IsIn, IsBoolean, IsDateString } from 'class-validator';
import { Type } from 'class-transformer';

export class PlanOffersQueryDto {
  @IsOptional()
  @Type(() => Number)
  @IsNumber()
  @Min(1)
  page?: number = 1;

  @IsOptional()
  @Type(() => Number)
  @IsNumber()
  @Min(1)
  @Max(100)
  limit?: number = 10;

  @IsOptional()
  @Type(() => Number)
  @IsNumber()
  platformId?: number;

  @IsOptional()
  @Type(() => Number)
  @IsNumber()
  planId?: number;

  @IsOptional()
  @IsString()
  search?: string;

  @IsOptional()
  @Type(() => Boolean)
  @IsBoolean()
  isActive?: boolean;

  @IsOptional()
  @IsIn([1, 2])
  discountType?: number;

  @IsOptional()
  @IsIn([1, 2, 3, 4, 5])
  conflictHandleDiscount?: number;

  @IsOptional()
  @IsString()
  @IsIn(['name', 'discountValue', 'startDate', 'endDate', 'createdAt'])
  sortBy?: string = 'createdAt';

  @IsOptional()
  @IsString()
  @IsIn(['ASC', 'DESC'])
  sortOrder?: string = 'DESC';
}