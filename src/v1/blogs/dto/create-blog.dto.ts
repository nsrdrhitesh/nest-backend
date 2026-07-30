// create-blog.dto.ts
import { IsString, IsOptional, IsNumber, IsArray, IsDate } from 'class-validator';
import { Type, Transform } from 'class-transformer';

export class CreateBlogDto {
  @IsString()
  title!: string;

  @IsString()
  slug!: string;

  @IsString()
  content!: string;

  @IsString()
  @IsOptional()
  excerpt?: string;

  @IsNumber()
  @IsOptional()
  @Type(() => Number)
  @Transform(({ value }) => parseInt(value, 10))
  category?: number;

  @IsNumber()
  @IsOptional()
  @Type(() => Number)
  @Transform(({ value }) => parseInt(value, 10))
  status?: number;

  @IsString()
  @IsOptional()
  featuredImage?: string;

  @IsArray()
  @IsOptional()
  tags?: string[];

  @IsNumber()
  @IsOptional()
  likes?: number = 0;

  @IsString()
  @IsOptional()
  metaTitle?: string;

  @IsString()
  @IsOptional()
  alternateName?: string;

  @IsNumber()
  @Type(() => Number)
  @Transform(({ value }) => parseInt(value, 10))
  platform_id!: number;

  @IsString()
  @IsOptional()
  metaDescription?: string;

  @IsArray()
  @IsOptional()
  inline_images?: string[];

  @IsString()
  @IsOptional()
  metaKeywords?: string;

  @IsDate()
  @IsOptional()
  @Type(() => Date)
  publishAt?: Date;
}