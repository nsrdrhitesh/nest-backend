import { IsNotEmpty, IsString, IsOptional, IsInt, Min, Max, IsIn } from 'class-validator';
import { Transform } from 'class-transformer';

export class CreatePushCredentialDto {
  @IsInt({ message: 'platformId must be a valid integer' })
  @Min(1, { message: 'platformId must be greater than or equal to 1' })
  @IsNotEmpty({ message: 'platformId is required' })
  @Transform(({ value }) => parseInt(value))
  platformId: number;

  @IsString({ message: 'credentialName must be a string' })
  @IsNotEmpty({ message: 'credentialName is required' })
  credentialName: string;

  @IsString({ message: 'firebaseProjectId must be a string' })
  @IsNotEmpty({ message: 'firebaseProjectId is required' })
  firebaseProjectId: string;

  @IsString({ message: 'firebaseServerKey must be a string' })
  @IsNotEmpty({ message: 'firebaseServerKey is required' })
  firebaseServerKey: string;

  @IsOptional()
  @IsString()
  firebaseAppId?: string;

  @IsOptional()
  @IsString()
  vapidKey?: string;

  @IsOptional()
  @IsInt()
  @IsIn([0, 1], { message: 'isActive must be 0 or 1' })
  isActive?: number = 1;
}