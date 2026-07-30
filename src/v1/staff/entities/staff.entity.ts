import { Entity, Column, PrimaryGeneratedColumn, CreateDateColumn, UpdateDateColumn, OneToMany } from 'typeorm';
import { Exclude } from 'class-transformer';
import { UserRole } from '../../roles/entities/user-role.entity';
import { UserPlatform } from '../../platforms/entities/user-platform.entity';
import { StaffPermission } from './staff-permissions.entity';

@Entity('tbl_staff')
export class Staff {
  @PrimaryGeneratedColumn()
  id!: number;

  @Column({ name: 'staff_id', unique: true })
  staffId!: string;

  @Column({ name: 'first_name' })
  firstName!: string;

  @Column({ name: 'last_name' })
  lastName!: string;

  @Column({ unique: true })
  email!: string;

  @Column({ nullable: true })
  phone!: string;

  @Column()
  department!: string;

  @Column()
  @Exclude()
  password!: string;

  @Column()
  status!: string;

  @Column({ name: 'join_date' })
  joinDate!: Date;

  @Column({ type: 'text', nullable: true })
  bio!: string;

  @Column({ name: 'profile_image', type: 'text', nullable: true })
  profileImage!: string;

  @Column({ name: 'last_login', nullable: true })
  lastLogin!: Date;

  @Column({ name: 'is_deleted', default: false })
  isDeleted!: boolean;

  @Column({ name: 'deleted_at', nullable: true })
  deletedAt!: Date;

  @CreateDateColumn({ name: 'created_at' })
  createdAt!: Date;

  @UpdateDateColumn({ name: 'updated_at' })
  updatedAt!: Date;

  // Relations - Fix the join columns
  @OneToMany(() => UserRole, (userRole) => userRole.user, { cascade: true })
  userRoles!: UserRole[];

  @OneToMany(() => UserPlatform, (userPlatform) => userPlatform.user, { cascade: true })
  userPlatforms!: UserPlatform[];

  @OneToMany(() => StaffPermission, sp => sp.staff)
  staffPermissions!: StaffPermission[];

}