// src/modules/member-admin/dto/member-action.dto.ts
import { IsNotEmpty, IsOptional, IsString, IsNumber, IsDateString, Min, Max, IsIn } from 'class-validator';
import { Type } from 'class-transformer';

export class MemberActionDto {
  @IsNotEmpty()
  @IsNumber()
  @Type(() => Number)
  member_id!: number;

  // @IsNotEmpty()
  // @IsString()
  // @IsIn(['block', 'unblock', 'delete', 'restore', 'assign_plan', 
  //        'send_caste_verification', 'accept_caste', 'reject_caste', 
  //        'send_document_verification', 'accept_document', 'reject_document'])
  // action!: string;

  @IsNotEmpty()
  @IsString()
  @IsIn(['block', 'unblock', 'delete', 'restore', 'assign_plan', 'cancel_plan',
         'send_caste_verification', 'accept_caste', 'reject_caste', 
         'send_document_verification', 'accept_document', 'reject_document'])
  action!: string;

  @IsOptional()
  @IsString()
  reason?: string;

  // Plan related fields (optional)
  @IsOptional()
  @IsNumber()
  @Type(() => Number)
  plan_id?: number;

  @IsOptional()
  @IsString()
  plan_name?: string;

  @IsOptional()
  @IsNumber()
  @Type(() => Number)
  duration_id?: number;

  @IsOptional()
  @IsNumber()
  @Type(() => Number)
  duration_days?: number;

  @IsOptional()
  @IsNumber()
  @Type(() => Number)
  offer_id?: number;

  @IsOptional()
  @IsDateString()
  plan_start_date?: string;

  @IsOptional()
  @IsDateString()
  plan_end_date?: string;

  @IsOptional()
  @IsNumber()
  @Type(() => Number)
  plan_amount?: number;

  @IsOptional()
  @IsNumber()
  @Type(() => Number)
  discount_amount?: number;
}

export class MemberAdminQueryDto {
  @IsOptional()
  @Type(() => Number)
  @Min(1)
  page?: number = 1;

  @IsOptional()
  @Type(() => Number)
  @Min(1)
  @Max(100)
  limit?: number = 10;

  @IsOptional()
  @IsString()
  member_id?: string;

  @IsOptional()
  @IsString()
  @IsIn(['blocked', 'deleted', 'caste_pending', 'caste_verified', 'caste_rejected', 
         'document_pending', 'document_verified', 'document_rejected'])
  filter?: string;
}

export class UploadDocumentDto {
  @IsNotEmpty()
  @IsNumber()
  @Type(() => Number)
  member_id!: number;

  @IsNotEmpty()
  @IsString()
  @IsIn(['caste', 'document'])
  document_type!: string;
}