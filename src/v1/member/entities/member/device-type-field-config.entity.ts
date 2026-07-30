// src/modules/device-type-field/entities/device-type-field-config.entity.ts

import { Entity, Column, PrimaryGeneratedColumn, CreateDateColumn, UpdateDateColumn } from 'typeorm';

@Entity('tbl_platforms_device_member_field_config')
export class DeviceTypeFieldConfig {
  @PrimaryGeneratedColumn()
  id!: number;

  @Column({ name: 'platform_id', type: 'int' })
  platformId!: number;

  @Column({ name: 'device_type_id', type: 'int' })
  deviceTypeId!: number;

  @Column({ name: 'field_key', type: 'varchar', length: 100 })
  fieldKey!: string;

  @Column({ name: 'is_selected', type: 'boolean', default: true })
  isSelected!: boolean;

  @Column({ name: 'sort_order', type: 'int', default: 0 })
  sortOrder!: number;

  @CreateDateColumn({ name: 'created_at' })
  createdAt!: Date;

  @UpdateDateColumn({ name: 'updated_at' })
  updatedAt!: Date;
}