import { Entity, Column, PrimaryGeneratedColumn, CreateDateColumn, UpdateDateColumn, ManyToOne, JoinColumn } from 'typeorm';
import { Category } from './category.entity';

@Entity('tbl_blogs')
export class Blog {
  @PrimaryGeneratedColumn()
  id!: number;

  @Column({ type: 'varchar', length: 255 })
  title!: string;

  @Column({ type: 'varchar', length: 255, unique: true })
  slug!: string;

  @Column({ type: 'text' })
  content!: string;

  @Column({ type: 'varchar', length: 500, nullable: true })
  excerpt!: string;

  @Column({ name: 'author_id' })
  authorId!: number;

  @Column({ name: 'category_id', nullable: true })
  categoryId!: number;

  @Column({ name: 'platform_id', nullable: true })
  platformId!: number;

  @ManyToOne(() => Category, { nullable: true })
  @JoinColumn({ name: 'category_id' })
  category!: Category;

  @ManyToOne(() => Category, { nullable: true })
  @JoinColumn({ name: 'platform_id' })
  platform!: Category;

  @Column({ name: 'status_id', default: 1 })
  statusId!: number;

  // @Column({ name: 'featured_image', nullable: true })
  // featuredImage!: string;
  @Column({ name: 'featured_image', nullable: true }) // Add nullable: true
  featuredImage!: string; 

  @Column({ type: 'json', nullable: true })
  tags!: string[];

  @Column({ default: 0 })
  likes!: number;

  @Column({ name: 'meta_title', type: 'varchar', length: 255, nullable: true })
  metaTitle!: string;

  @Column({ name: 'alternate_name', type: 'varchar', length: 255, nullable: true })
  alternateName!: string;

  @Column({ name: 'meta_description', type: 'varchar', length: 500, nullable: true })
  metaDescription!: string;

  @Column({ name: 'meta_keywords', type: 'varchar', length: 500, nullable: true })
  metaKeywords!: string;

  @Column({ name: 'schema_code', type: 'varchar', length: 2000, nullable: true })
  schemaCode!: string;

  @Column({ name: 'published_at', type: 'timestamp', nullable: true })
  publishedAt!: Date | null;

  @CreateDateColumn({ name: 'created_at' })
  createdAt!: Date;

  @UpdateDateColumn({ name: 'updated_at' })
  updatedAt!: Date;
}