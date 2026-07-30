import { PartialType } from '@nestjs/mapped-types';
import { CreateMemberFieldDto } from './create-member-field.dto';

export class UpdateMemberFieldDto extends PartialType(CreateMemberFieldDto) {}