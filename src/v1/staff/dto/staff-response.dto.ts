import { Exclude, Expose, Type } from 'class-transformer';

class RoleInfo {
  @Expose()
  id: number;

  @Expose()
  name: string;

  @Expose()
  slug: string;
}

class PlatformInfo {
  @Expose()
  id: number;

  @Expose()
  name: string;

  @Expose()
  code: string;
}

@Exclude()
export class StaffResponseDto {
  @Expose()
  id: number;

  @Expose()
  staffId: string;

  @Expose()
  firstName: string;

  @Expose()
  lastName: string;

  @Expose()
  email: string;

  @Expose()
  phone: string;

  @Expose()
  department: string;

  @Expose()
  status: string;

  @Expose()
  joinDate: Date;

  @Expose()
  bio: string;

  @Expose()
  profileImage: string;

  @Expose()
  lastLogin: Date;

  @Expose()
  fullName: string;

  @Expose()
  createdAt: Date;

  @Expose()
  updatedAt: Date;

  @Expose()
  @Type(() => RoleInfo)
  roles: RoleInfo[];

  @Expose()
  @Type(() => PlatformInfo)
  platforms: PlatformInfo[];
}