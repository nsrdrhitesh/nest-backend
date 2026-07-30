import { Type } from 'class-transformer';
import { IsInt, IsNotEmpty, Min, Max } from 'class-validator';

export class UploadPhotoDto {
  @Type(() => Number)
  @IsInt()
  @IsNotEmpty()
  memberId: number;

  @Type(() => Number)
  @IsInt()
  @Min(1)
  @Max(2)
  @IsNotEmpty()
  type: number;
}