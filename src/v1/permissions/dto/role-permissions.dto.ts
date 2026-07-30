import { IsNumber, IsArray, IsOptional, IsString, IsBoolean } from 'class-validator';
import { Type } from 'class-transformer';

export class RolePermissionsDto {
  @IsNumber()
  @Type(() => Number)
  roleId: number;

  @IsArray()
  @IsNumber({}, { each: true })
  permissionIds: number[];

  @IsOptional()
  @IsString()
  notes?: string;
}

export class UserPermissionsDto {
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

export class UserPermissionQueryDto {
  @IsOptional()
  @Type(() => Number)
  platformId?: number;
}