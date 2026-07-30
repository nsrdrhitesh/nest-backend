import { IsString, IsNumber, IsOptional, IsNotEmpty } from 'class-validator';
import { Type } from 'class-transformer';

export class VerifyPaymentDto {
  @IsString()
  @IsNotEmpty()
  razorpay_order_id!: string;

  @IsString()
  @IsNotEmpty()
  razorpay_payment_id!: string;

  @IsString()
  @IsNotEmpty()
  razorpay_signature!: string;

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