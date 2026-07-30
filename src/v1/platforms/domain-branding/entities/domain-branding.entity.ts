// domain-branding.entity.ts
import { Column, CreateDateColumn, Entity, PrimaryGeneratedColumn, UpdateDateColumn } from 'typeorm';

@Entity('tbl_domain_branding')
export class DomainBranding {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  platform_id: number;

  @Column()
  site_name: string;

  @Column({ nullable: true })
  logo: string;

  @Column({ nullable: true })
  favicon: string;

  @Column({ nullable: true })
  primary_color: string;

  @Column({ nullable: true })
  secondary_color: string;

  @Column({ nullable: true })
  ternary_color: string;

  @Column({ nullable: true })
  fourth_color: string;

  @Column({ nullable: true })
  fifth_color: string;

  @Column({ nullable: true })
  primary_font_family: string;

  @Column({ nullable: true })
  secondary_font_family: string;

  @Column({ nullable: true })
  ternary_font_family: string;

  @Column({ type: 'text', nullable: true })
  footer_text: string;

  @CreateDateColumn()
  created_at: Date;

  @UpdateDateColumn()
  updated_at: Date;
}