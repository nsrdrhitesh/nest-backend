// src/modules/member/dto/create-member-religion.dto.ts
import { IsOptional, IsNumber, IsPositive, ValidateIf, IsInt, Min, IsNotEmpty } from 'class-validator';
import { Type } from 'class-transformer';

export class CreateMemberReligionDto {
  @IsInt()
  @Min(1, { message: 'member_id must be a positive integer' })
  @IsNotEmpty()
  @Type(() => Number)
  memberId!: number;

  @IsOptional()
  @ValidateIf((o) => o.manglikStatusId !== null && o.manglikStatusId !== '')
  @Type(() => Number)
  @IsNumber()
  manglikStatusId?: number | null;

  @IsOptional()
  @ValidateIf((o) => o.rasId !== null && o.rasId !== '')
  @Type(() => Number)
  @IsNumber()
  rasId?: number | null;

  @IsOptional()
  @ValidateIf((o) => o.nakshtraId !== null && o.nakshtraId !== '')
  @Type(() => Number)
  @IsNumber()
  nakshtraId?: number | null;

  @IsOptional()
  @ValidateIf((o) => o.ganId !== null && o.ganId !== '')
  @Type(() => Number)
  @IsNumber()
  ganId?: number | null;

  @IsOptional()
  @ValidateIf((o) => o.charanId !== null && o.charanId !== '')
  @Type(() => Number)
  @IsNumber()
  charanId?: number | null;

  @IsOptional()
  @ValidateIf((o) => o.nadiId !== null && o.nadiId !== '')
  @Type(() => Number)
  @IsNumber()
  nadiId?: number | null;

  @IsOptional()
  @ValidateIf((o) => o.gotraId !== null && o.gotraId !== '')
  @Type(() => Number)
  @IsNumber()
  gotraId?: number | null;
}