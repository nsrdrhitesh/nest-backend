import {
  IsInt,
  IsOptional,
  IsArray,
  IsNumber,
  ArrayMaxSize,IsNotEmpty,Min
} from 'class-validator';
import { Type } from 'class-transformer';

export class CreateMemberLifestyleDto {
  @IsInt()
  @Min(1, { message: 'member_id must be a positive integer' })
  @IsNotEmpty()
  @Type(() => Number)
  memberId!: number;

  @IsOptional()
  @IsInt()
  dietary_habit_id?: number;

  @IsOptional()
  @IsInt()
  smoking_habit_id?: number;

  @IsOptional()
  @IsInt()
  drinking_habit_id?: number;

  @IsOptional()
  @IsInt()
  mother_tongue_id?: number;

  @IsOptional()
  @IsArray()
  @IsNumber({}, { each: true })
  @ArrayMaxSize(50)
  languages_known_ids?: number[];

  @IsOptional()
  @IsArray()
  @IsNumber({}, { each: true })
  @ArrayMaxSize(50)
  hobbies_ids?: number[];

  @IsOptional()
  @IsArray()
  @IsNumber({}, { each: true })
  @ArrayMaxSize(50)
  interests_ids?: number[];

  @IsOptional()
  @IsArray()
  @IsNumber({}, { each: true })
  @ArrayMaxSize(50)
  dress_style_ids?: number[];

  @IsOptional()
  @IsArray()
  @IsNumber({}, { each: true })
  @ArrayMaxSize(50)
  sports_ids?: number[];

  @IsOptional()
  @IsArray()
  @IsNumber({}, { each: true })
  @ArrayMaxSize(50)
  favourite_music_ids?: number[];

  @IsOptional()
  @IsArray()
  @IsNumber({}, { each: true })
  @ArrayMaxSize(50)
  favourite_food_ids?: number[];
}