
import { PartialType } from '@nestjs/mapped-types';
import { CreateWhatsAppMessageDto } from './create-whatsapp-messages.dto';

export class UpdateWhatsAppMessageDto extends PartialType(CreateWhatsAppMessageDto) {}
