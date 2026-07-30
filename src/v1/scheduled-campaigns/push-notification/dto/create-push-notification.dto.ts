import { 
  IsNotEmpty, 
  IsString, 
  IsOptional, 
  IsInt, 
  Min, 
  Max, 
  IsIn, 
  IsUrl,
  IsArray,
  ArrayMaxSize,
  MaxLength
} from 'class-validator';
import { Transform, Type } from 'class-transformer';

export class CreatePushNotificationDto {
  @IsInt({ message: 'platformId must be a valid integer' })
  @Min(1, { message: 'platformId must be greater than or equal to 1' })
  @IsNotEmpty({ message: 'platformId is required' })
  @Transform(({ value }) => parseInt(value))
  platformId: number;

  @IsString({ message: 'name must be a string' })
  @IsNotEmpty({ message: 'name is required' })
  @Transform(({ value }) => value.trim())
  name: string;

  @IsInt({ message: 'schedulerId must be a valid integer' })
  @Min(1, { message: 'schedulerId must be greater than or equal to 1' })
  @IsNotEmpty({ message: 'schedulerId is required' })
  @Transform(({ value }) => parseInt(value))
  schedulerId: number;

  @IsInt({ message: 'conditionId must be a valid integer' })
  @Min(1, { message: 'conditionId must be greater than or equal to 1' })
  @IsNotEmpty({ message: 'conditionId is required' })
  @Transform(({ value }) => parseInt(value))
  conditionId: number;

  @IsString({ message: 'title must be a string' })
  @IsNotEmpty({ message: 'title is required' })
  @MaxLength(255, { message: 'title cannot exceed 255 characters' })
  @Transform(({ value }) => value.trim())
  title: string;

  @IsString({ message: 'message must be a string' })
  @IsNotEmpty({ message: 'message is required' })
  @MaxLength(505, { message: 'message cannot exceed 505 characters' })
  @Transform(({ value }) => value.trim())
  message: string;

  @IsOptional()
  @IsString()
  @MaxLength(150, { message: 'action cannot exceed 150 characters' })
  action?: string;

  @IsInt({ message: 'routeId must be a valid integer' })
  @Min(1, { message: 'routeId must be greater than or equal to 1' })
  @IsNotEmpty({ message: 'routeId is required' })
  @Transform(({ value }) => parseInt(value))
  routeId: number;

  @IsOptional()
  @IsString()
  strchr?: string;

  @IsOptional()
  @IsString()
  @MaxLength(250, { message: 'nImage cannot exceed 250 characters' })
  nImage?: string;

  @IsOptional()
  @IsArray({ message: 'variables must be an array' })
  @ArrayMaxSize(20, { message: 'variables cannot have more than 20 items' })
  variables?: string[];

  @IsOptional()
  @IsInt()
  @IsIn([0, 1], { message: 'isActive must be 0 or 1' })
  isActive?: number = 1;
}
