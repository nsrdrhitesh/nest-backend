import { Exclude, Expose } from 'class-transformer';

@Exclude()
export class PermissionCheckDto {
  @Expose()
  id: number;

  // @Expose()
  // uuid: string;

  @Expose()
  resource: string;

  @Expose()
  action: string;

  @Expose()
  name: string;

  @Expose()
  description: string;

  @Expose()
  isSensitive: boolean;

  @Expose()
  grantedBy: 'role' | 'user' | null;

  @Expose()
  isGranted: boolean;

  @Expose()
  platformId?: number; // Which platform this applies to (for user overrides)

  @Expose()
  roleIds?: number[]; // Which roles grant this permission (for role-based)
}