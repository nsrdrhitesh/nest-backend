// D:\Next-Nest\Matrimony\backedn-repo\src\v1\platforms\whatsapp-credentials\dto\create-whatsapp-credential.dto.ts
import { IsNotEmpty, IsString, IsOptional, IsInt, Min, Max, IsIn } from 'class-validator';
import { Transform } from 'class-transformer';

export class CreateWhatsAppCredentialDto {
  @IsInt({ message: 'platformId must be a valid integer' })
  @Min(1, { message: 'platformId must be greater than or equal to 1' })
  @IsNotEmpty({ message: 'platformId is required' })
  @Transform(({ value }) => parseInt(value))
  platformId: number;

  @IsString({ message: 'credentialName must be a string' })
  @IsNotEmpty({ message: 'credentialName is required' })
  credentialName: string;

  @IsString({ message: 'phoneNumber must be a string' })
  @IsNotEmpty({ message: 'phoneNumber is required' })
  phoneNumber: string;

  @IsString({ message: 'phoneNumberId must be a string' })
  @IsNotEmpty({ message: 'phoneNumberId is required' })
  phoneNumberId: string;

  @IsString({ message: 'whatsappBusinessAccountId must be a string' })
  @IsNotEmpty({ message: 'whatsappBusinessAccountId is required' })
  whatsappBusinessAccountId: string;

  @IsString({ message: 'accessToken must be a string' })
  @IsNotEmpty({ message: 'accessToken is required' })
  accessToken: string;

  @IsOptional()
  @IsString()
  templateNamespace?: string;

  @IsOptional()
  @IsString()
  twoFactorSecret?: string;

  @IsOptional()
  @IsInt()
  @IsIn([0, 1], { message: 'isActive must be 0 or 1' })
  isActive?: number = 1;
}
