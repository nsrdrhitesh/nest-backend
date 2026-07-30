// src/v1/platforms/domain-payment-config/dto/domain-payment-config-query.dto.ts
import { IsInt, IsOptional, IsString, Min } from 'class-validator';
import { Type } from 'class-transformer';

export class DomainPaymentConfigQueryDto {
  @IsOptional()
  @IsString()
  search?: string; // search by gateway_name

  @IsOptional()
  @Type(() => Number)
  @IsInt()
  @Min(1)
  page?: number = 1;

  @IsOptional()
  @Type(() => Number)
  @IsInt()
  @Min(1)
  limit?: number = 10;

  @IsOptional()
  @Type(() => Number)
  @IsInt()
  platformId?: number;
}