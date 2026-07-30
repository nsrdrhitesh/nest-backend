// src/v1/platforms/domain-payment-config/dto/create-domain-payment-config.dto.ts
import {
  IsInt,
  IsNotEmpty,
  IsOptional,
  IsString,
  MaxLength,
  Min,
} from 'class-validator';

export class CreateDomainPaymentConfigDto {
  @IsInt({ message: 'platformId must be a valid integer' })
  @IsNotEmpty({ message: 'platformId is required' })
  @Min(1, { message: 'platformId must be at least 1' })
  platformId: number;

  @IsString({ message: 'Gateway name must be a string.' })
  @IsNotEmpty({ message: 'Gateway name is required.' })
  @MaxLength(225, { message: 'Gateway name cannot be longer than 225 characters.' })
  gatewayName: string;

  @IsString({ message: 'Merchant id must be a string.' })
  @IsOptional()
  @MaxLength(255, { message: 'Merchant id cannot be longer than 255 characters.' })
  merchantId?: string;

  @IsString({ message: 'Public key must be a string.' })
  @IsOptional()
  @MaxLength(255, { message: 'Public key cannot be longer than 255 characters.' })
  publicKey?: string;

  @IsString({ message: 'Secret key must be a string.' })
  @IsOptional()
  @MaxLength(255, { message: 'Secret key cannot be longer than 255 characters.' })
  secretKey?: string;

  @IsString({ message: 'Webhook secret must be a string.' })
  @IsOptional()
  @MaxLength(255, { message: 'Webhook secret cannot be longer than 255 characters.' })
  webhookSecret?: string;

  @IsInt({ message: 'Mode must be a valid integer.' })
  @IsNotEmpty({ message: 'Mode is required.' })
  @Min(1, { message: 'Mode must be at least 1 (1 = Test, 2 = Live).' })
  mode: number; // 1 = Test, 2 = Live

  @IsInt({ message: 'Status must be a valid integer.' })
  @IsNotEmpty({ message: 'Status is required.' })
  @Min(1, { message: 'Status must be at least 1 (1 = Active, 2 = Inactive).' })
  status: number; // 1 = Active, 2 = Inactive
}