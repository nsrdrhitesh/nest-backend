import { Entity, Column, PrimaryGeneratedColumn, CreateDateColumn, UpdateDateColumn, OneToMany } from 'typeorm';
import { UserRole } from '../../roles/entities/user-role.entity';
import { UserPlatform } from '../../platforms/entities/user-platform.entity';

@Entity('tbl_platforms')
export class Platform {
  @PrimaryGeneratedColumn()
  id!: number;

  @Column({ type: 'char', length: 36, unique: true })
  uuid!: string;

  @Column({ length: 100 })
  name!: string;

  @Column({ length: 50, unique: true })
  code!: string;

  @Column({ type: 'text', nullable: true })
  description!: string;

  @Column({ name: 'is_active', default: true })
  isActive!: boolean;

  // New fields for relations
  @Column({ type: 'json', nullable: true, name: 'religion_ids' })
  religionIds!: number[];

  @Column({ type: 'json', nullable: true, name: 'caste_ids' })
  casteIds!: number[];

  @Column({ type: 'json', nullable: true, name: 'country_ids' })
  countryIds!: number[];

  @Column({ type: 'json', nullable: true, name: 'state_ids' })
  stateIds!: number[];

  @Column({ type: 'json', nullable: true, name: 'mother_tongue_ids' })
  motherTongueIds!: number[];

  @CreateDateColumn({ name: 'created_at', type: 'timestamp' })
  createdAt!: Date;

  @UpdateDateColumn({ name: 'updated_at', type: 'timestamp' })
  updatedAt!: Date;

  @Column({ name: 'deleted_at', nullable: true, type: 'timestamp' })
  deletedAt!: Date;

  @Column({ name: 'deleted_by', nullable: true })
  deletedBy!: number;

  // Relations
  @OneToMany(() => UserRole, (userRole) => userRole.platform)
  userRoles!: UserRole[];

  @OneToMany(() => UserPlatform, (userPlatform) => userPlatform.platform)
  userPlatforms!: UserPlatform[];
}