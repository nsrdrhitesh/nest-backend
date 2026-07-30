import { Entity, Column, PrimaryGeneratedColumn, CreateDateColumn, UpdateDateColumn } from 'typeorm';

export enum FormType {
  REGISTRATION = 1,
  DETAIL = 2,
  BOTH = 3,
}

@Entity('tbl_platform_member_fields')
export class PlatformMemberField {
  @PrimaryGeneratedColumn({ type: 'bigint', unsigned: true })
  id!: number;

  @Column({ name: 'platform_id', type: 'bigint', unsigned: true })
  platformId!: number;

  @Column({ name: 'member_field_id', type: 'bigint', unsigned: true })
  memberFieldId!: number;

  @Column({ name: 'form_type_id', type: 'tinyint' })
  formTypeId!: FormType;

  @CreateDateColumn({ name: 'created_at', type: 'timestamp', precision: 6 })
  createdAt!: Date;

  @UpdateDateColumn({ name: 'updated_at', type: 'timestamp', precision: 6 })
  updatedAt!: Date;
}