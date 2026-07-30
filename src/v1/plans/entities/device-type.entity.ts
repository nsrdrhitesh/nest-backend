import {
  Entity,
  Column,
  PrimaryGeneratedColumn,
  CreateDateColumn,
  UpdateDateColumn,
  DeleteDateColumn,
} from 'typeorm';

@Entity('tbl_device_types')
export class DeviceType {
  @PrimaryGeneratedColumn({ type: 'int' })
  id: number;

  @Column({
    type: 'bigint',
    unsigned: true,
    name: 'platform_id',
    comment: 'Reference to tbl_platforms',
  })
  platformId: number;

  @Column({
    type: 'varchar',
    length: 50,
    name: 'device_code',
    comment:
      'ios_app, ios_web, android_app, android_web, desktop_web',
  })
  deviceCode: string;

  @Column({
    type: 'varchar',
    length: 100,
    name: 'device_name',
  })
  deviceName: string;

  @Column({
    type: 'tinyint',
    width: 1,
    name: 'is_active',
    default: () => '1',
  })
  isActive: boolean;

  @CreateDateColumn({
    type: 'timestamp',
    name: 'created_at',
    default: () => 'CURRENT_TIMESTAMP',
  })
  createdAt: Date;

  @UpdateDateColumn({
    type: 'timestamp',
    name: 'updated_at',
    default: () => 'CURRENT_TIMESTAMP',
    onUpdate: 'CURRENT_TIMESTAMP',
  })
  updatedAt: Date;

  @DeleteDateColumn({
    type: 'timestamp',
    name: 'deleted_at',
    nullable: true,
  })
  deletedAt: Date | null;
}