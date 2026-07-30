// role.entity.ts
// ✅ Make sure property names MATCH what you use in service

import { Entity, Column, PrimaryGeneratedColumn, OneToMany } from 'typeorm';
import { UserRole } from './user-role.entity';
import { RolePermission } from '../../staff/entities/role-permissions.entity';


@Entity('tbl_roles')
export class Role {
  @PrimaryGeneratedColumn({ type: 'bigint', unsigned: true })
  id: number;

  @Column({ type: 'char', length: 36, unique: true })
  uuid: string;

  @Column({ type: 'varchar', length: 100 })
  name: string;

  @Column({ type: 'varchar', length: 100, unique: true })
  slug: string;

  @Column({ type: 'text', nullable: true })
  description?: string;

  // 👇 IMPORTANT: keep camelCase in entity, map to snake_case column
  @Column({
    name: 'is_system',
    type: 'tinyint',
    width: 1,
    default: 0,
  })
  isSystem: number;

  @Column({ name: 'created_at', type: 'timestamp', precision: 6 })
  createdAt: Date;

  @Column({ name: 'updated_at', type: 'timestamp', precision: 6 })
  updatedAt: Date;

    // Relations
  @OneToMany(() => UserRole, (userRole) => userRole.role)
  userRoles: UserRole[];

  @OneToMany(() => RolePermission, rp => rp.role)
  rolePermissions: RolePermission[];

}
