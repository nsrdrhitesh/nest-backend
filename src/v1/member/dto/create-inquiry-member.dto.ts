import { IsEmail, IsNotEmpty, Matches } from 'class-validator';

export class CreateInquiryMemberDto {

  @IsNotEmpty()
  profile_for: number;

  @IsNotEmpty()
  @Matches(/^[6-9]\d{9}$/, {
    message: 'Mobile number must be valid Indian number',
  })
  mobile_no: string;

  @IsEmail({}, { message: 'Invalid email format' })
  email: string;

  @IsNotEmpty()
  gender: number;
}