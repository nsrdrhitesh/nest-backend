import { PartialType } from '@nestjs/mapped-types';
import { CreateDomainSeoCodeDto } from './create-domain-seo-codes.dto';

export class UpdateDomainSeoCodeDto extends PartialType(CreateDomainSeoCodeDto) {}