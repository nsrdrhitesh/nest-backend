// src/v1/platforms/domain-payment-config/dto/update-domain-payment-config.dto.ts
import { PartialType } from '@nestjs/mapped-types';
import { CreateDomainPaymentConfigDto } from './create-domain-payment-config.dto';

export class UpdateDomainPaymentConfigDto extends PartialType(CreateDomainPaymentConfigDto) {}