import { PartialType } from '@nestjs/mapped-types';
import { CreateWhatsAppCredentialDto } from './create-whatsapp-credential.dto';

export class UpdateWhatsAppCredentialDto extends PartialType(CreateWhatsAppCredentialDto) {}