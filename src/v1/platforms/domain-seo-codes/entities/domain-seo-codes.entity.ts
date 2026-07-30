import { Entity, Column, PrimaryGeneratedColumn, CreateDateColumn, UpdateDateColumn } from 'typeorm';

@Entity('tbl_domain_seo_codes')
export class DomainSeoCode {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ name: 'platform_id' })
  platformId: number;

  @Column({
    type: 'int',
    name: 'account_type',
    comment: '1 = facebook_pixel, 2 = google_gtm, 3 = google_analytics, 4 = snapchat_pixel, 5 = microsoft_clarity',
  })
  accountType: number;

  @Column({
    type: 'int',
    name: 'account_code',
  })
  accountCode: string;

  @Column({
    type: 'int',
    name: 'position_type',
    comment: '1 = header, 2 = footer, 3 = after_body',
  })
  positionType: number;

  @CreateDateColumn({
    name: 'created_at',
  })
  createdAt: Date;

  @UpdateDateColumn({
    name: 'updated_at',
  })
  updatedAt: Date;
}