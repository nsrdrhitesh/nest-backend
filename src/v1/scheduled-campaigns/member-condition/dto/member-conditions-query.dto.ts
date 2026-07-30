// D:\Next-Nest\Matrimony\backedn-repo\src\v1\platforms\member-conditions\dto\member-conditions-query.dto.ts
import { IsInt, IsOptional, IsString, Min, IsIn } from 'class-validator';
import { Type } from 'class-transformer';

export class MemberConditionsQueryDto {
  @IsOptional()
  @IsString()
  search?: string;

  @IsOptional()
  @Type(() => Number)
  @IsInt()
  @Min(1)
  page?: number = 1;

  @IsOptional()
  @Type(() => Number)
  @IsInt()
  @Min(1)
  limit?: number = 10;

  @IsOptional()
  @IsIn(['asc', 'desc'], { message: 'sortOrder must be asc or desc' })
  sortOrder?: 'asc' | 'desc' = 'desc';

  @IsOptional()
  @IsIn(['createdAt', 'name', 'isActive'], { message: 'invalid sort field' })
  sortBy?: string = 'createdAt';
}