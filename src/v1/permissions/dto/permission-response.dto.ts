import { Exclude, Expose } from 'class-transformer';

@Exclude()
export class PermissionResponseDto {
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
  createdAt: Date;

  @Expose()
  updatedAt: Date;
}