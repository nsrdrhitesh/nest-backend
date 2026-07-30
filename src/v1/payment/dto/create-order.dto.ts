import { IsNumber, IsOptional, IsPositive, Min } from 'class-validator';
import { Type } from 'class-transformer';

export class CreateOrderDto {
  @IsNumber()
  @IsPositive()
  @Type(() => Number)
  amount!: number;

  @IsNumber()
  @IsOptional()
  @Min(0)
  @Type(() => Number)
  discountAmount?: number;

  @IsNumber()
  @Type(() => Number)
  planId!: number;

  @IsNumber()
  @Type(() => Number)
  durationId!: number;

  @IsNumber()
  @IsOptional()
  @Type(() => Number)
  offerId?: number;

  @IsNumber()
  @Type(() => Number)
  memberId!: number;
}