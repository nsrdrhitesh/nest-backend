// src/v1/platforms/domain-payment-config/entities/domain-payment-config.entity.ts
import { Column, CreateDateColumn, Entity, PrimaryGeneratedColumn, UpdateDateColumn } from 'typeorm';

@Entity('tbl_domain_payment_config')
export class DomainPaymentConfig {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ name: 'platform_id' })
  platformId: number;

  @Column({ name: 'gateway_name', length: 225 })
  gatewayName: string;

  @Column({ name: 'merchant_id', length: 255, nullable: true })
  merchantId?: string;

  @Column({ name: 'public_key', length: 255, nullable: true })
  publicKey?: string;

  @Column({ name: 'secret_key', length: 255, nullable: true })
  secretKey?: string;

  @Column({ name: 'webhook_secret', length: 255, nullable: true })
  webhookSecret?: string;

  @Column({ type: 'int', comment: '1=Test, 2=Live' })
  mode: number;

  @Column({ type: 'int', comment: '1=Active, 2=Inactive' })
  status: number;

  @CreateDateColumn({ name: 'created_at' })
  createdAt: Date;

  @UpdateDateColumn({ name: 'updated_at' })
  updatedAt: Date;
}