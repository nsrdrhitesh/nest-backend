import { IsNotEmpty, IsString, MaxLength } from 'class-validator';

export class CreateMemberFieldDto {
  @IsNotEmpty()
  @IsString()
  @MaxLength(255)
  name!: string;

  @IsNotEmpty()
  @IsString()
  @MaxLength(255)
  fieldKey!: string;
}