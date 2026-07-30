// update-domain-branding.dto.ts
import { PartialType } from '@nestjs/mapped-types';
import { CreateDomainBrandingDto } from './create-domain-branding.dto';

export class UpdateDomainBrandingDto extends PartialType(CreateDomainBrandingDto) {}