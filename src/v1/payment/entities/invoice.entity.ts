import { Entity, Column, PrimaryGeneratedColumn, CreateDateColumn, UpdateDateColumn } from 'typeorm';

@Entity('tbl_invoices')
export class Invoice {
  @PrimaryGeneratedColumn()
  id!: number;

  @Column({ name: 'invoice_number', length: 50, unique: true })
  invoiceNumber!: string;

  @Column({ name: 'member_id' })
  memberId!: number;

  @Column({ name: 'payment_id' })
  paymentId!: number;

  @Column({ name: 'purchased_plan_id', nullable: true })
  purchasedPlanId!: number;

  @Column({ name: 'invoice_date', type: 'datetime' })
  invoiceDate!: Date;

  @Column({ name: 'due_date', type: 'datetime' })
  dueDate!: Date;

  @Column({ name: 'plan_name', length: 150 })
  planName!: string;

  @Column({ name: 'duration_days', nullable: true })
  durationDays!: number;

  @Column({ name: 'duration_text', length: 100, nullable: true })
  durationText!: string;

  @Column({ name: 'subtotal', type: 'decimal', precision: 10, scale: 2 })
  subtotal!: number;

  @Column({ name: 'discount_amount', type: 'decimal', precision: 10, scale: 2, default: 0 })
  discountAmount!: number;

  @Column({ name: 'discount_percentage', type: 'decimal', precision: 5, scale: 2, nullable: true })
  discountPercentage!: number;

  @Column({ name: 'offer_name', length: 200, nullable: true })
  offerName!: string;

  @Column({ name: 'tax_amount', type: 'decimal', precision: 10, scale: 2, default: 0 })
  taxAmount!: number;

  @Column({ name: 'tax_percentage', type: 'decimal', precision: 5, scale: 2, nullable: true })
  taxPercentage!: number;

  @Column({ name: 'total_amount', type: 'decimal', precision: 10, scale: 2 })
  totalAmount!: number;

  @Column({ name: 'payment_status', type: 'enum', enum: ['paid', 'pending', 'failed', 'refunded'], default: 'pending' })
  paymentStatus!: string;

  @Column({ name: 'payment_date', nullable: true, type: 'datetime' })
  paymentDate!: Date;

  @Column({ name: 'payment_method', length: 50, default: 'razorpay' })
  paymentMethod!: string;

  @Column({ name: 'transaction_id', length: 100, nullable: true })
  transactionId!: string;

  @Column({ name: 'invoice_pdf_path', length: 500, nullable: true })
  invoicePdfPath!: string;

  @Column({ name: 'invoice_html', type: 'longtext', nullable: true })
  invoiceHtml!: string;

  @Column({ name: 'billing_address', type: 'text', nullable: true })
  billingAddress!: string;

  @Column({ name: 'gst_number', length: 50, nullable: true })
  gstNumber!: string;

  @Column({ name: 'company_name', length: 200, nullable: true })
  companyName!: string;

  @Column({ name: 'notes', type: 'text', nullable: true })
  notes!: string;

  @CreateDateColumn({ name: 'created_at' })
  createdAt!: Date;

  @UpdateDateColumn({ name: 'updated_at' })
  updatedAt!: Date;
}