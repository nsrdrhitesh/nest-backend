import { PartialType } from '@nestjs/mapped-types';
import { CreateDomainSocialAccountDto } from './create-domain-social-accounts.dto';

export class UpdateDomainSocialAccountDto extends PartialType(CreateDomainSocialAccountDto) {}