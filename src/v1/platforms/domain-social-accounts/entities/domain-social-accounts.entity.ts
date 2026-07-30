import { Entity, Column, PrimaryGeneratedColumn, CreateDateColumn, UpdateDateColumn } from 'typeorm';

@Entity('tbl_domain_social_accounts')
export class DomainSocialAccount {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ default: 0 })
  platform_id: number;

  @Column({ length: 500 })
  account_url: string;

  @Column({ length: 255, nullable: true })
  icon_class: string;

  @Column({ default: 0 })
  display_order: number;

  @Column({ default: 0, comment: '1=Active, 2=Inactive' })
  status: number;

  @CreateDateColumn()
  created_at: Date;

  @UpdateDateColumn()
  updated_at: Date;
}