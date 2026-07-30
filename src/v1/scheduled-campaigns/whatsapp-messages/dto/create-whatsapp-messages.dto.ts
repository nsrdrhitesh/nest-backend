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
  ArrayMaxSize
} from 'class-validator';
import { Transform, Type } from 'class-transformer';

export class CreateWhatsAppMessageDto {
  @IsInt({ message: 'platformId must be a valid integer' })
  @Min(1, { message: 'platformId must be greater than or equal to 1' })
  @IsNotEmpty({ message: 'platformId is required' })
  @Transform(({ value }) => parseInt(value))
  platformId: number;

  @IsString({ message: 'name must be a string' })
  @IsNotEmpty({ message: 'name is required' })
  @Transform(({ value }) => value.trim())
  name: string;

  @IsOptional()
  @IsUrl({}, { message: 'templateUrl must be a valid URL' })
  templateUrl?: string;

  @IsOptional()
  @IsArray({ message: 'variables must be an array' })
  @ArrayMaxSize(20, { message: 'variables cannot have more than 20 items' })
  variables?: string[];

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

  @IsOptional()
  @IsInt()
  @IsIn([0, 1], { message: 'isActive must be 0 or 1' })
  isActive?: number = 1;
}
