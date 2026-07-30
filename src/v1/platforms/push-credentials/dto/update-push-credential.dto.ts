import { PartialType } from '@nestjs/mapped-types';
import { CreatePushCredentialDto } from './create-push-credential.dto';

export class UpdatePushCredentialDto extends PartialType(CreatePushCredentialDto) {}
