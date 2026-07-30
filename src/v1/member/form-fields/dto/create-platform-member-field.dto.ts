import { IsNotEmpty, IsNumber, IsEnum } from 'class-validator';
import { Type } from 'class-transformer';
import { FormType } from '../entities/platform-member-field.entity'; // adjust path

export class CreatePlatformMemberFieldDto {
  @IsNotEmpty()
  @IsNumber()
  @Type(() => Number)
  platformId!: number;

  @IsNotEmpty()
  @IsNumber()
  @Type(() => Number)
  memberFieldId!: number;

  @IsNotEmpty()
  @IsEnum(FormType)
  @Type(() => Number)
  formTypeId!: FormType;
}