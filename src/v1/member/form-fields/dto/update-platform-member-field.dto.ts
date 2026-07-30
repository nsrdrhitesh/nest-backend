import { PartialType } from '@nestjs/mapped-types';
import { CreatePlatformMemberFieldDto } from './create-platform-member-field.dto';

export class UpdatePlatformMemberFieldDto extends PartialType(CreatePlatformMemberFieldDto) {}