import { IsInt, Min, IsNotEmpty, IsOptional } from 'class-validator';
import { Type } from 'class-transformer';

export class CreateMemberReligionProfileDto {
  @IsInt()
  @Min(1, { message: 'member_id must be a positive integer' })
  @IsNotEmpty()
  @Type(() => Number)
  member_id: number;

  @IsInt()
  @Min(1, { message: 'religion_id is required and must be positive' })
  @Type(() => Number)
  religion_id: number;

  @IsInt()
  @Min(0)
  @IsOptional()
  @Type(() => Number)
  caste_id?: number = 0;

  @IsInt()
  @Min(0)
  @IsOptional()
  @Type(() => Number)
  sub_caste_id?: number = 0;

  @IsInt()
  @Min(0)
  @IsOptional()
  @Type(() => Number)
  sub_sub_caste_id?: number = 0;

  @IsInt()
  @Min(1, { message: 'mother_tongue_id is required and must be positive' })
  @Type(() => Number)
  mother_tongue_id: number;
}