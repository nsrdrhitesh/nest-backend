import {
  IsNotEmpty,
  MinLength,
  Matches
} from 'class-validator';

export class CreateMemberStep2Dto {

  @IsNotEmpty()
  table_inquiry_id: number;

  @IsNotEmpty()
  firstName: string;

  @IsNotEmpty()
  middleName: string;

  @IsNotEmpty()
  lastName: string;

  @IsNotEmpty()
  dateOfBirth: string;

  @IsNotEmpty()
  @MinLength(6)
  @Matches(/(?=.*[a-z])(?=.*[A-Z])(?=.*\d)/, {
    message:
      'Password must contain uppercase, lowercase and number',
  })
  password: string;
}