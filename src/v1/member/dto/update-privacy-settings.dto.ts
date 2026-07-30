import { IsOptional, IsInt, Min, Max, IsIn, IsNotEmpty } from 'class-validator';
import { Type } from 'class-transformer';

export class UpdatePrivacySettingsDto {
//   @Type(() => Number)
//   @IsInt()
//   platform_id!: number;

//   @Type(() => Number)
//   @IsInt()
//   member_id!: number;
  @IsInt()
  @Min(1, { message: 'member_id must be a positive integer' })
  @IsNotEmpty()
  @Type(() => Number)
  memberId!: number;

  @IsOptional()
  @Type(() => Number)
  @IsIn([1, 2, 3])
  album_privacy?: number;

  @IsOptional()
  @Type(() => Number)
  @IsIn([1, 2, 3])
  profile_visibility?: number;

  @IsOptional()
  @Type(() => Number)
  @IsIn([1, 2, 3])
  profile_picture_visibility?: number;

  @IsOptional()
  @Type(() => Number)
  @IsIn([1, 2, 3])
  contact_number_visibility?: number;

  @IsOptional()
  @Type(() => Number)
  @IsIn([1, 2, 3])
  which_contact_number_visibility?: number;

  @IsOptional()
  @Type(() => Number)
  @IsIn([1, 2, 3])
  video_call_setting?: number;

  @IsOptional()
  @Type(() => Number)
  @IsIn([0, 1])
  show_in_search_results?: number;

  @IsOptional()
  @Type(() => Number)
  @IsIn([0, 1])
  show_online_status?: number;
}