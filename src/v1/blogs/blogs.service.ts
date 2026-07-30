import { Injectable, NotFoundException, BadRequestException, InternalServerErrorException, ConflictException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository, DataSource, QueryRunner } from 'typeorm';
import { Blog } from './entities/blog.entity';
import { Category } from './entities/category.entity'; // Add this import
import { CreateBlogDto } from './dto/create-blog.dto';
import { UpdateBlogDto } from './dto/update-blog.dto';
import { UpdateCategoryDto } from './dto/update-category.dto';
import { InjectDataSource } from '@nestjs/typeorm';
import { BlogQueryDto } from './dto/blog-query.dto';
import { CategoryQueryDto } from './dto/category-query.dto';
import { PaginatedResponse } from './interfaces/paginated-response.interface';
import { CreateCategoryDto } from './dto/create-category.dto';
import * as fs from 'fs/promises';
import * as path from 'path';


@Injectable()
export class BlogsService {
  constructor(
    @InjectRepository(Blog)
    private readonly blogRepository: Repository<Blog>,
    @InjectRepository(Category) // Inject Category repository
    private readonly categoryRepository: Repository<Category>,
    @InjectDataSource() // Add this decorator
    private dataSource: DataSource,
  ) {}

  async findAll(p_id, query: BlogQueryDto): Promise<PaginatedResponse<Blog>> {
    const {
      page = 1,
      limit = 10,
      statusId,
      search,
      categoryId,
      sortBy = 'createdAt',
      sortOrder = 'DESC',
      authorId,
    } = query;

    const skip = (page - 1) * limit;

    // Build query builder with relations
    let queryBuilder = this.blogRepository
      .createQueryBuilder('blog')
      .leftJoinAndSelect('blog.category', 'category'); // Join with category

    // Apply search condition
    if (search) {
      const searchTerm = `%${search}%`;
      queryBuilder.where(
        '(blog.title LIKE :search OR blog.slug LIKE :search OR blog.content LIKE :search)',
        { search: searchTerm }
      );
    }

    // Apply filters
    if (statusId !== undefined) {
      queryBuilder = queryBuilder.andWhere('blog.statusId = :statusId', { statusId });
    }

    if (categoryId !== undefined) {
      queryBuilder = queryBuilder.andWhere('blog.categoryId = :categoryId', { categoryId });
    }

    if (authorId !== undefined) {
      queryBuilder = queryBuilder.andWhere('blog.authorId = :authorId', { authorId });
    }

    const parsedPId = parseInt(p_id, 10);

    if (parsedPId !== 0) {
      queryBuilder = queryBuilder.andWhere(
        'blog.platform_id = :parentId',
        { parentId: parsedPId }
      );
    }

    // Get total count
    const total = await queryBuilder.getCount();

    // Apply pagination and sorting
    const data = await queryBuilder
      .orderBy(`blog.${sortBy}`, sortOrder as 'ASC' | 'DESC')
      .skip(skip)
      .take(limit)
      .getMany();

    const totalPages = Math.ceil(total / limit);

    return {
      data,
      meta: {
        page,
        limit,
        total,
        totalPages,
        hasNextPage: page < totalPages,
        hasPreviousPage: page > 1,
      },
    };
  }

  async getCategories(parsedPId, query: CategoryQueryDto): Promise<PaginatedResponse<Category>> {
    const {
      page = 1,
      limit = 10,
      search,
      sortOrder = 'ASC',
    } = query;

    const skip = (page - 1) * limit;

    let queryBuilder = this.categoryRepository
      .createQueryBuilder('category');

    if (parsedPId !== 0) {
      queryBuilder = queryBuilder.andWhere(
        'category.platform_id = :parentId',
        { parentId: parsedPId }
      );
    }

    if (search) {
      const searchTerm = `%${search}%`;
    
      queryBuilder = queryBuilder.andWhere(
        '(category.name LIKE :search OR category.slug LIKE :search)',
        { search: searchTerm }
      );
    }

    // Get total count
    const total = await queryBuilder.getCount();

    // Apply pagination and sorting
    const data = await queryBuilder
      .orderBy('category.name', sortOrder as 'ASC' | 'DESC')
      .skip(skip)
      .take(limit)
      .getMany();

    const totalPages = Math.ceil(total / limit);
      // // Get all categories with blog count
      //   const categories = await this.categoryRepository
      //     .createQueryBuilder('category')
      //     .leftJoin('category.blogs', 'blog', 'blog.statusId = :statusId', { statusId: 2 })
      //     .select([
      //       'category.id',
      //       'category.name',
      //       'category.slug',
      //       'COUNT(blog.id) as blogCount'
      //     ])
      //     .groupBy('category.id')
      //     .orderBy('category.name', 'ASC')
      //     .getRawMany();

      //   // Transform raw results
      //   return categories.map(item => ({
      //     id: item.category_id,
      //     name: item.category_name,
      //     slug: item.category_slug,
      //     blogCount: parseInt(item.blogCount) || 0,
      //   })) as any;
    return {
      data,
      meta: {
        page,
        limit,
        total,
        totalPages,
        hasNextPage: page < totalPages,
        hasPreviousPage: page > 1,
      },
    };
  }

  async createCategories(createCategoryDto: CreateCategoryDto): Promise<Category> {
    // Check if category with same name already exists
    const existingCategory = await this.categoryRepository.findOne({
      where: { name: createCategoryDto.name },
    });

    if (existingCategory) {
      throw new Error('Category with this name already exists');
    }

    const category = this.categoryRepository.create(createCategoryDto);
    return this.categoryRepository.save(category);
  }

  async getStats(p_id): Promise<any> {
    const parsedPId = parseInt(p_id, 10);
    // Get basic counts
    const totalBlogs = await this.blogRepository.count({
      where: { platform: { id: parsedPId } },
    });
    
    const publishedBlogs = await this.blogRepository.count({
      where: {
        statusId: 2,
        platform: { id: parsedPId },
      },
    });
    
    const draftBlogs = await this.blogRepository.count({
      where: {
        statusId: 1,
        platform: { id: parsedPId },
      },
    });

    // Get aggregated stats
    const stats = await this.blogRepository
      .createQueryBuilder('blog')
      .leftJoin('blog.category', 'category')
      .where('blog.platform_id = :parentId', { parentId: parsedPId })
      .select([
        'SUM(blog.likes) as totalLikes',
        'COUNT(CASE WHEN blog.statusId = 2 THEN 1 END) as publishedCount',
        'COUNT(CASE WHEN blog.statusId = 1 THEN 1 END) as draftCount',
        'COUNT(DISTINCT blog.categoryId) as totalCategories',
        'COUNT(DISTINCT blog.authorId) as totalAuthors'
      ])
      .getRawOne();

    // Get top 5 categories (updated to use category table)
    const topCategories = await this.categoryRepository
      .createQueryBuilder('category')
      .leftJoin('category.blogs', 'blog')
      .select(['category.name', 'COUNT(blog.id) as count'])
      .where('blog.statusId = :statusId', { statusId: 2 })
        .andWhere('category.platform_id = :parentId', { parentId: parsedPId })
      .groupBy('category.id')
      .orderBy('count', 'DESC')
      .limit(5)
      .getRawMany();

    // Get recent published blogs
    const recentBlogs = await this.blogRepository
      .createQueryBuilder('blog')
      .leftJoinAndSelect('blog.category', 'category')
      .select(['blog.id', 'blog.title', 'blog.publishedAt', 'category.name'])
        .where('blog.platform_id = :parentId', { parentId: parsedPId })
      .where('blog.statusId = :statusId', { statusId: 2 })
      .orderBy('blog.publishedAt', 'DESC')
      .limit(5)
      .getMany();

    return {
      summary: {
        totalBlogs,
        publishedBlogs,
        draftBlogs,
        totalLikes: parseInt(stats.totalLikes) || 0,
        totalCategories: parseInt(stats.totalCategories) || 0,
        totalAuthors: parseInt(stats.totalAuthors) || 0,
      },
      topCategories: topCategories.map(item => ({
        category: item.category_name,
        count: parseInt(item.count) || 0
      })),
      recentBlogs: recentBlogs.map(blog => ({
        id: blog.id,
        title: blog.title,
        publishedAt: blog.publishedAt,
        category: blog.category?.name || null
      })),
      updatedAt: new Date()
    };
  }

  async findOne(id: number): Promise<Blog> {
    const blog = await this.blogRepository.findOne({
      where: { id },
      // relations: ['category'], // Include category relation
    });

    if (!blog) {
      throw new NotFoundException(`Blog with ID ${id} not found`);
    }

    return blog;
  }

  // Existing create method
  // async create(createBlogDto: CreateBlogDto): Promise<Blog> {
  //   try {
  //     console.log('Creating blog with data:', createBlogDto);

  //     // Check if slug already exists
  //     const existingBlog = await this.blogRepository.findOne({
  //       where: { slug: createBlogDto.slug },
  //     });

  //     if (existingBlog) {
  //       // throw new ConflictException('Blog with this slug already exists');
  //     }

  //     // Generate schema code
  //     const schemaCode = await this.generateBlogSchema(createBlogDto);

  //     // Validate category exists if categoryId is provided
  //     if (createBlogDto.category) {
  //       const category = await this.categoryRepository.findOne({
  //         where: { id: createBlogDto.category },
  //       });

  //       if (!category) {
  //         throw new NotFoundException(`Category with ID ${createBlogDto.category} not found`);
  //       }
  //     }

  //     // Prepare blog data
  //     const blogData: Partial<Blog> = {
  //       title: createBlogDto.title,
  //       slug: createBlogDto.slug,
  //       content: createBlogDto.content,
  //       excerpt: createBlogDto.excerpt,
  //       authorId: 1, // You should get this from the logged-in user
  //       categoryId: createBlogDto.category,
  //       statusId: createBlogDto.status || 1,
  //       featuredImage: createBlogDto.featuredImage,
  //       tags: createBlogDto.tags,
  //       platformId: createBlogDto.platform_id,
  //       metaTitle: createBlogDto.metaTitle,
  //       metaDescription: createBlogDto.metaDescription,
  //       metaKeywords: createBlogDto.metaKeywords,
  //       alternateName: createBlogDto.alternateName,
  //       schemaCode: schemaCode,
  //       publishedAt: createBlogDto.publishAt || null, // Convert undefined to null
  //     };

  //     // Remove undefined values
  //     Object.keys(blogData).forEach(key => 
  //       blogData[key] === undefined && delete blogData[key]
  //     );

  //     const blog = this.blogRepository.create(blogData);
  //     const savedBlog = await this.blogRepository.save(blog);

  //     console.log('Blog saved successfully:', savedBlog.id);
  //     return savedBlog;

  //   } catch (error) {
  //     console.error('Error in create blog service:', error);
  //     throw error;
  //   }
  // }

   /**
   * Save base64 image to filesystem
   */
  // private async saveImageFromBase64(
  //   blogId: number,
  //   base64String: string,
  //   type: 'featured' | 'inline',
  //   index?: number,
  // ): Promise<string> {
  //   // Extract mime and data
  //   const matches = base64String.match(/^data:image\/(\w+);base64,(.+)$/);
  //   if (!matches || matches.length !== 3) {
  //     throw new BadRequestException('Invalid base64 image format');
  //   }
    
  //   const extension = matches[1];
  //   const base64Data = matches[2];
  //   const buffer = Buffer.from(base64Data, 'base64');

  //   // Determine folder and filename
  //   let relativeFolder: string;
  //   let filename: string;
    
  //   if (type === 'featured') {
  //     relativeFolder = `uploads/blogs/${blogId}`;
  //     filename = `featured_image.${extension}`;
  //   } else {
  //     relativeFolder = `uploads/blogs/${blogId}/inline_images`;
  //     filename = `image_${index}.${extension}`;
  //   }

  //   const absoluteFolder = path.join(process.cwd(), relativeFolder);
  //   const absolutePath = path.join(absoluteFolder, filename);

  //   // Ensure directory exists
  //   await fs.mkdir(absoluteFolder, { recursive: true });

  //   // Write file
  //   await fs.writeFile(absolutePath, buffer);

  //   // Return relative path for DB storage
  //   return path.join(relativeFolder, filename);
  // }

  /**
   * Replace placeholders like __IMAGE_1__ in content with actual image URLs
   */
  private replaceImagePlaceholders(content: string, imageUrls: string[]): string {
    if (!content) return content;
    let updated = content;
    for (let i = 0; i < imageUrls.length; i++) {
      const placeholder = `__INLINE_IMAGE_${i + 1}__`;
      updated = updated.split(placeholder).join(imageUrls[i]);
    }
    return updated;
  }


  async create(createBlogDto: CreateBlogDto): Promise<Blog> {
    const queryRunner = this.dataSource.createQueryRunner();
    await queryRunner.connect();
    await queryRunner.startTransaction();

    try {
      console.log('Creating blog with data:', createBlogDto);

      // 1. Extract base64 fields
      const { featuredImage, inline_images, ...blogData } = createBlogDto;

      // 2. Check if slug already exists
      const existingBlog = await this.blogRepository.findOne({
        where: { slug: blogData.slug },
      });

      if (existingBlog) {
        throw new ConflictException('Blog with this slug already exists');
      }

      // 3. Validate category exists if categoryId is provided
      if (blogData.category) {
        const category = await this.categoryRepository.findOne({
          where: { id: blogData.category },
        });

        if (!category) {
          throw new NotFoundException(`Category with ID ${blogData.category} not found`);
        }
      }

      // 4. Generate schema code
      const schemaCode = await this.generateBlogSchema(blogData);

      // 5. Prepare blog data for initial save (without images)
      const initialBlogData: Partial<Blog> = {
        title: blogData.title,
        slug: blogData.slug,
        content: blogData.content, // Content with placeholders
        excerpt: blogData.excerpt,
        authorId: 1, // You should get this from the logged-in user
        categoryId: blogData.category,
        statusId: blogData.status || 1,
        tags: blogData.tags,
        platformId: blogData.platform_id,
        metaTitle: blogData.metaTitle,
        metaDescription: blogData.metaDescription,
        metaKeywords: blogData.metaKeywords,
        alternateName: blogData.alternateName,
        schemaCode: schemaCode,
        publishedAt: blogData.publishAt || null,
        // featuredImage will be updated later
      };

      // Remove undefined values
      Object.keys(initialBlogData).forEach(key => 
        initialBlogData[key] === undefined && delete initialBlogData[key]
      );

      // Create and save blog
      const blog = this.blogRepository.create(initialBlogData);
      const savedBlog = await queryRunner.manager.save(blog);
      const blogId = savedBlog.id;

      console.log('Blog saved successfully with ID:', blogId);

      // 6. Save featured image (if provided)
      let featuredImagePath: string | null = null;
      if (featuredImage) {
        featuredImagePath = await this.saveImageFromBase64(blogId, featuredImage, 'featured');
      }

      // 7. Save inline images and collect their URLs
      const inlineImageUrls: string[] = [];
      if (inline_images && inline_images.length) {
        for (let i = 0; i < inline_images.length; i++) {
          const imgBase64 = inline_images[i];
          const imagePath = await this.saveImageFromBase64(blogId, imgBase64, 'inline', i + 1);
          // Build public URL - adjust based on your static file serving configuration
          const publicUrl = `/${imagePath.replace(/\\/g, '/')}`;
          inlineImageUrls.push(publicUrl);
        }
      }

      // 8. Replace placeholders in content
      let finalContent = savedBlog.content;
      if (inlineImageUrls.length > 0) {
        finalContent = this.replaceImagePlaceholders(savedBlog.content, inlineImageUrls);
      }

      // 9. Update blog with featuredImage path and final content
      if (featuredImagePath) {
        savedBlog.featuredImage = featuredImagePath;
      }
      savedBlog.content = finalContent;
      await queryRunner.manager.save(savedBlog);

      // Commit transaction
      await queryRunner.commitTransaction();

      // Return the fully updated blog
      return savedBlog;

    } catch (error) {
      await queryRunner.rollbackTransaction();
      console.error('Error in create blog service:', error);
      
      if (error instanceof BadRequestException || 
          error instanceof NotFoundException || 
          error instanceof ConflictException) {
        throw error;
      }
      
      throw new InternalServerErrorException('Failed to create blog');
    } finally {
      await queryRunner.release();
    }
  }

async update(id: number, updateBlogDto: UpdateBlogDto): Promise<Blog> {
  const queryRunner = this.dataSource.createQueryRunner();
  await queryRunner.connect();
  await queryRunner.startTransaction();

  try {
    console.log(`Updating blog with ID ${id}`);
    
    // 1. Find existing blog
    const existingBlog = await this.blogRepository.findOne({
      where: { id },
    });

    if (!existingBlog) {
      throw new NotFoundException(`Blog with ID ${id} not found`);
    }

    // 2. Extract fields
    const { featuredImage, inline_images, ...updateData } = updateBlogDto;

    // 3. Check slug uniqueness if being updated
    if (updateData.slug && updateData.slug !== existingBlog.slug) {
      const blogWithSameSlug = await this.blogRepository.findOne({
        where: { slug: updateData.slug },
      });
      if (blogWithSameSlug && blogWithSameSlug.id !== id) {
        throw new ConflictException('Blog with this slug already exists');
      }
    }

    // 4. Validate category if being updated
    if (updateData.category) {
      const category = await this.categoryRepository.findOne({
        where: { id: updateData.category },
      });
      if (!category) {
        throw new NotFoundException(`Category with ID ${updateData.category} not found`);
      }
    }

    // 5. Handle Featured Image
    let featuredImagePath: string | null = existingBlog.featuredImage;

    if (featuredImage !== undefined) {
      if (featuredImage === "") {
        // Delete featured image
        if (existingBlog.featuredImage) {
          await this.deleteImageFile(existingBlog.featuredImage);
        }
        featuredImagePath = null;
      } else if (featuredImage.startsWith('data:image')) {
        // New base64 image - save it
        if (existingBlog.featuredImage) {
          await this.deleteImageFile(existingBlog.featuredImage);
        }
        featuredImagePath = await this.saveImageFromBase64(id, featuredImage, 'featured');
      }
      // else: keep existing image (featuredImage is the path string)
    }

    // 6. Handle Inline Images
    // Start with the content that will be saved (either updated or existing)
    let finalContent = updateData.content !== undefined ? updateData.content : existingBlog.content;
    
    // Extract old image URLs from existing blog content BEFORE any changes
    const oldImageUrls = this.extractImageUrlsFromContent(existingBlog.content);
    
    // Process new base64 images if provided (these are brand new images added in the editor)
    const newSavedUrls: string[] = [];
    if (inline_images && Array.isArray(inline_images) && inline_images.length > 0) {
      console.log(`Saving ${inline_images.length} new inline images`);
      for (let i = 0; i < inline_images.length; i++) {
        const imagePath = await this.saveImageFromBase64(id, inline_images[i], 'inline', i + 1);
        const publicUrl = `/${imagePath.replace(/\\/g, '/')}`;
        newSavedUrls.push(publicUrl);
      }
      // Replace placeholders in finalContent with the new URLs
      finalContent = this.replaceImagePlaceholders(finalContent, newSavedUrls);
    }
    
    // Extract all image URLs from the final content (after placeholder replacement)
    const newImageUrls = this.extractImageUrlsFromContent(finalContent);
    
    // Determine which old images are no longer referenced (orphaned)
    const imagesToDelete = oldImageUrls.filter(oldUrl => !newImageUrls.includes(oldUrl));
    
    // Delete orphaned images
    for (const imgUrl of imagesToDelete) {
      const imagePath = imgUrl.replace(/^\//, '');
      await this.deleteImageFile(imagePath);
      console.log(`Deleted orphaned image: ${imagePath}`);
    }
    
    console.log(`Old images: ${oldImageUrls.length}, New images: ${newImageUrls.length}, Deleted: ${imagesToDelete.length}`);

    // 7. Generate new schema code if needed
    let schemaCode = existingBlog.schemaCode;
    const shouldRegenerateSchema = 
      updateData.title !== undefined ||
      updateData.content !== undefined ||
      updateData.excerpt !== undefined ||
      updateData.tags !== undefined ||
      updateData.metaDescription !== undefined;

    if (shouldRegenerateSchema) {
      const mergedData: any = {
        title: updateData.title ?? existingBlog.title,
        slug: updateData.slug ?? existingBlog.slug,
        content: finalContent ?? existingBlog.content,
        excerpt: updateData.excerpt ?? existingBlog.excerpt,
        category: updateData.category ?? existingBlog.categoryId,
        status: updateData.status ?? existingBlog.statusId,
        featuredImage: featuredImagePath ?? existingBlog.featuredImage,
        tags: updateData.tags ?? existingBlog.tags,
        platform_id: updateData.platform_id ?? existingBlog.platformId,
        metaTitle: updateData.metaTitle ?? existingBlog.metaTitle,
        metaDescription: updateData.metaDescription ?? existingBlog.metaDescription,
        metaKeywords: updateData.metaKeywords ?? existingBlog.metaKeywords,
        alternateName: updateData.alternateName ?? existingBlog.alternateName,
        publishAt: updateData.publishAt ?? existingBlog.publishedAt,
      };
      schemaCode = await this.generateBlogSchema(mergedData);
    }

    // 8. Prepare update data
    const updatePayload: Partial<Blog> = {};
    if (updateData.title !== undefined) updatePayload.title = updateData.title;
    if (updateData.slug !== undefined) updatePayload.slug = updateData.slug;
    if (finalContent !== undefined) updatePayload.content = finalContent;
    if (updateData.excerpt !== undefined) updatePayload.excerpt = updateData.excerpt;
    if (updateData.category !== undefined) updatePayload.categoryId = updateData.category;
    if (updateData.status !== undefined) updatePayload.statusId = updateData.status;
    if (featuredImagePath !== undefined) updatePayload.featuredImage = featuredImagePath ?? '';
    if (updateData.tags !== undefined) updatePayload.tags = updateData.tags;
    if (updateData.platform_id !== undefined) updatePayload.platformId = updateData.platform_id;
    if (updateData.metaTitle !== undefined) updatePayload.metaTitle = updateData.metaTitle;
    if (updateData.metaDescription !== undefined) updatePayload.metaDescription = updateData.metaDescription;
    if (updateData.metaKeywords !== undefined) updatePayload.metaKeywords = updateData.metaKeywords;
    if (updateData.alternateName !== undefined) updatePayload.alternateName = updateData.alternateName;
    if (updateData.publishAt !== undefined) updatePayload.publishedAt = updateData.publishAt;
    if (shouldRegenerateSchema) updatePayload.schemaCode = schemaCode;

    // 9. Update blog
    Object.assign(existingBlog, updatePayload);
    const savedBlog = await queryRunner.manager.save(existingBlog);

    await queryRunner.commitTransaction();
    console.log(`Blog updated successfully: ${savedBlog.id}`);
    return savedBlog;

  } catch (error) {
    await queryRunner.rollbackTransaction();
    console.error('Error in update blog service:', error);
    if (error instanceof BadRequestException || 
        error instanceof NotFoundException || 
        error instanceof ConflictException) {
      throw error;
    }
    throw new InternalServerErrorException(`Failed to update blog: ${error}`);
  } finally {
    await queryRunner.release();
  }
}

// Helper method to delete image files
private async deleteImageFile(imagePath: string): Promise<void> {
  try {
    if (!imagePath) return;
    
    // Remove leading slash if present
    const cleanPath = imagePath.replace(/^\//, '');
    const absolutePath = path.join(process.cwd(), cleanPath);
    
    // Check if file exists before deleting
    try {
      await fs.access(absolutePath);
      await fs.unlink(absolutePath);
      console.log(`Deleted image: ${absolutePath}`);
    } catch (err) {
      console.log(`Image not found or already deleted: ${absolutePath}`);
    }
  } catch (error) {
    console.error(`Error deleting image ${imagePath}:`, error);
    // Don't throw - we don't want to fail the update if image deletion fails
  }
}

// Helper method to extract image URLs from content
private extractImageUrlsFromContent(content: string): string[] {
  if (!content) return [];
  const imageUrls: string[] = [];
  const imgRegex = /<img[^>]+src="([^">]+)"/g;
  let match;
  while ((match = imgRegex.exec(content)) !== null) {
    if (match[1] && !match[1].startsWith('data:image')) {
      imageUrls.push(match[1]);
    }
  }
  return imageUrls;
}

  private async saveImageFromBase64(
    blogId: number,
    base64String: string,
    type: 'featured' | 'inline',
    index?: number,
  ): Promise<string> {
    try {
      console.log(`Saving ${type} image for blog ${blogId}, index: ${index}`);
      
      if (!base64String || typeof base64String !== 'string') {
        throw new BadRequestException('Image data is empty or invalid');
      }
    
      // Handle both formats: with and without data:image prefix
      let imageData = base64String;
      let extension = 'png';
      
      if (base64String.startsWith('data:image')) {
        const matches = base64String.match(/^data:image\/(\w+);base64,(.+)$/);
        if (!matches) {
          throw new BadRequestException('Invalid base64 image format');
        }
        extension = matches[1].toLowerCase();
        if (extension === 'jpeg') extension = 'jpg';
        imageData = matches[2];
      }
      
      const buffer = Buffer.from(imageData, 'base64');
      
      // Determine folder and filename with timestamp for uniqueness
      const timestamp = Date.now();
      const random = Math.random().toString(36).substring(2, 8);
      let relativeFolder: string;
      let filename: string;
      
      if (type === 'featured') {
        relativeFolder = `uploads/blogs/${blogId}`;
        filename = `featured_${timestamp}_${random}.${extension}`;
      } else {
        relativeFolder = `uploads/blogs/${blogId}/inline_images`;
        filename = `inline_${timestamp}_${random}_${index}.${extension}`;
      }
      
      const absoluteFolder = path.join(process.cwd(), relativeFolder);
      const absolutePath = path.join(absoluteFolder, filename);
      
      // Ensure directory exists
      await fs.mkdir(absoluteFolder, { recursive: true });
      
      // Write file
      await fs.writeFile(absolutePath, buffer);
      console.log(`File saved: ${absolutePath}`);
      
      return path.join(relativeFolder, filename);
      
    } catch (error) {
      console.error(`Error saving image: ${error}`);
      throw new InternalServerErrorException(`Failed to save image: ${error}`);
    }
  }

  // Generate JSON-LD schema markup for the blog
  private async generateBlogSchema(blogData: CreateBlogDto): Promise<string> {
    const currentDate = new Date().toISOString();
    
    // Get author information (you might want to fetch this from a users repository)
    const authorName = 'Your Blog Author';
    
    // Get category name if available
    let categoryName = '';
    if (blogData.category) {
      try {
        const category = await this.categoryRepository.findOne({
          where: { id: blogData.category },
        });
        categoryName = category?.name || '';
      } catch (error) {
        console.error('Error fetching category for schema:', error);
      }
    }

    // Handle publishAt - it could be Date, null, or undefined
    let publishDate = currentDate;
    if (blogData.publishAt) {
      publishDate = blogData.publishAt.toISOString();
    }

    // Base schema structure for a BlogPosting
    const schema: any = {
      '@context': 'https://schema.org',
      '@type': 'BlogPosting',
      'headline': blogData.title,
      'description': blogData.metaDescription || blogData.excerpt || blogData.content.substring(0, 160),
      'image': blogData.featuredImage || '',
      'datePublished': publishDate,
      'dateModified': currentDate,
      'author': {
        '@type': 'Person',
        'name': authorName
      },
      'publisher': {
        '@type': 'Organization',
        'name': 'Your Organization Name',
        'logo': {
          '@type': 'ImageObject',
          'url': 'https://yourwebsite.com/logo.png'
        }
      },
      'mainEntityOfPage': {
        '@type': 'WebPage',
        '@id': `https://yourwebsite.com/blog/${blogData.slug}`
      }
    };

    // Add keywords/tags if available
    if (blogData.tags && blogData.tags.length > 0) {
      schema['keywords'] = blogData.tags.join(', ');
    }

    // Add category if available
    if (categoryName) {
      schema['articleSection'] = categoryName;
    }

    return JSON.stringify(schema, null, 2);
  }

  async remove(id: number): Promise<void> {
    const blog = await this.findOne(id);
    await this.blogRepository.remove(blog);
  }

  async findBySlug(slug: string): Promise<Blog> {
    const blog = await this.blogRepository.findOne({
      where: { slug },
      relations: ['category'], // Include category relation
    });

    if (!blog) {
      throw new NotFoundException(`Blog with slug ${slug} not found`);
    }

    return blog;
  }

  async incrementLikes(id: number): Promise<Blog> {
    const blog = await this.findOne(id);
    blog.likes += 1;
    return await this.blogRepository.save(blog);
  }

  // Add a method to get a single category by ID
  async getCategoryById(id: number): Promise<Category> {
    const category = await this.categoryRepository.findOne({
      where: { id },
      // relations: ['tbl_blogs'],
    });

    if (!category) {
      throw new NotFoundException(`Category with ID ${id} not found`);
    }

    return category;
  }

  async updateCategory(id: number, updateCategoryDto: UpdateCategoryDto): Promise<Category> {
    const category = await this.getCategoryById(id);

    // Merge and save the updated category data
    const updatedCategory = this.categoryRepository.merge(category, updateCategoryDto);
    return await this.categoryRepository.save(updatedCategory);
  }
}