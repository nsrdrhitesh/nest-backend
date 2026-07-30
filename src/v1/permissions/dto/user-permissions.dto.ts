import { IsNumber, IsArray, IsOptional, Min } from 'class-validator';
import { Type } from 'class-transformer';

export class UserPermissionsQueryDto {
  @IsOptional()
  @Type(() => Number)
  @IsNumber()
  @Min(1)
  platformId?: number;
}

export class UpdateUserPermissionsDto {
  @IsNumber()
  @Type(() => Number)
  userId: number;

  @IsNumber()
  @Type(() => Number)
  platformId: number;

  @IsArray()
  @IsNumber({}, { each: true })
  grantedPermissionIds: number[];

  @IsArray()
  @IsNumber({}, { each: true })
  deniedPermissionIds: number[];
}