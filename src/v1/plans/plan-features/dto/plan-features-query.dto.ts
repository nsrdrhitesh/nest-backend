import { IsOptional, IsNumber, IsString, Min, Max, IsIn } from 'class-validator';
import { Type } from 'class-transformer';

export class PlanFeaturesQueryDto {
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
  @Type(() => Number)
  @IsNumber()
  @IsIn([1, 2])
  status?: number;

  @IsOptional()
  @IsString()
  @IsIn(['name', 'units', 'sortOrder', 'createdAt'])
  sortBy?: string = 'sortOrder';

  @IsOptional()
  @IsString()
  @IsIn(['ASC', 'DESC'])
  sortOrder?: string = 'ASC';
}