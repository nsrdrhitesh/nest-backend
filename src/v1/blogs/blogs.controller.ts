
import { 
  Controller, 
  Get, 
  Post, 
  Put, 
  Patch,
  Delete, 
  Body, 
  Param, 
  Query, 
  ParseIntPipe, 
  HttpCode, 
  HttpStatus 
} from '@nestjs/common';
import { BlogsService } from './blogs.service';
import { Blog } from './entities/blog.entity';
import { Category } from './entities/category.entity'; // Add this import
import { CreateBlogDto } from './dto/create-blog.dto';
import { CreateCategoryDto } from './dto/create-category.dto';
import { UpdateBlogDto } from './dto/update-blog.dto';
import { UpdateCategoryDto } from './dto/update-category.dto';
import { BlogQueryDto } from './dto/blog-query.dto';
import { CategoryQueryDto } from './dto/category-query.dto';
import { PaginatedResponse } from './interfaces/paginated-response.interface';
import { Public } from '../auth/decorators/public.decorator';
import { ApiBearerAuth, ApiTags } from '@nestjs/swagger';
import { RequirePermission } from '../auth/decorators/permission.decorator';
import { CurrentUser } from '../auth/decorators/current-user.decorator';

@ApiTags('Blogs')
@ApiBearerAuth()
@Controller('v1/blogs')
export class BlogsController {
  constructor(private readonly blogsService: BlogsService) {}

  // @Get()
  // @RequirePermission('blogs', 'index')
  // findAll(@CurrentUser() user: any) {
  //   return { user, blogs: [] };
  // }

  // ============ GET Routes ============
  @Get('/:p_id')
  @RequirePermission('blogs', 'index')
  async findAll(
    @CurrentUser() user: any,
    @Param('p_id') p_id: string,
    @Query() query: BlogQueryDto): Promise<PaginatedResponse<Blog>> {
    return this.blogsService.findAll(p_id, query);
  }
  
  // STATIC ROUTE - MUST COME BEFORE PARAMETERIZED ROUTES
  @Get('stats/:p_id')
  @Public()
  async getStats(@Param('p_id') p_id: string) {
    return this.blogsService.getStats(p_id);
  }

  // STATIC ROUTE - MUST COME BEFORE PARAMETERIZED ROUTES   CategoryQueryDto
  @Get('categories/:p_id')
  @Public()
  async getCategories(
    @Param('p_id') p_id: string,
    @Query() query: CategoryQueryDto,
  ): Promise<PaginatedResponse<Category>> {

    const parsedPId = parseInt(p_id, 10);
    console.log('Received PId:', p_id, 'Parsed PId:', parsedPId);

    return this.blogsService.getCategories(parsedPId, query);
  }
  // @Get('categories')
  // @Public()
  // async getCategories(@Query() query: CategoryQueryDto): Promise<PaginatedResponse<Category>> { // Changed return type
  //   return this.blogsService.getCategories(query);
  // }

  @Post('categories')
  @Public()
  async createCategories(@Body() createCategoryDto: CreateCategoryDto): Promise<Category> {
    return this.blogsService.createCategories(createCategoryDto);
  }

  // NEW ROUTE: Get single category by ID
  @Get('categories/:p_id/:id')
  @Public()
  async getCategoryById(@Param('id', ParseIntPipe) id: number): Promise<Category> {
    return this.blogsService.getCategoryById(id);
  }

  @Get('slug/:slug')
  @Public()
  async findBySlug(@Param('slug') slug: string): Promise<Blog> {
    return this.blogsService.findBySlug(slug);
  }

  @Get(':p_id/:id')
  @Public()
  async findOne(@Param('id', ParseIntPipe) id: number): Promise<Blog> {
    return this.blogsService.findOne(id);
  }

  // ============ POST Routes ============
  // @Post()
  // @Public()
  // async create(@Body() createBlogDto: CreateBlogDto): Promise<Blog> {
  //   return this.blogsService.create(createBlogDto);
  // }

  @Post()
  // @Public()
  @RequirePermission('blogs', 'create')
  @HttpCode(HttpStatus.CREATED)
  async create(@Body() createBlogDto: CreateBlogDto) {
    console.log('Received CreateBlogDto:');
    return this.blogsService.create(createBlogDto);
  }

  // @Post()
  // // @Public() // if you have a public decorator
  // async create(@Body() createBlogDto: CreateBlogDto) {
  //   return this.blogsService.create(createBlogDto);
  // }

  @Post(':id/like')
  @Public()
  async incrementLikes(@Param('id', ParseIntPipe) id: number): Promise<Blog> {
    return this.blogsService.incrementLikes(id);
  }

  // ============ PUT Routes ============
  // @Put(':id')
  // @Public()
  // async update(
  //   @Param('id', ParseIntPipe) id: number,
  //   @Body() updateBlogDto: UpdateBlogDto,
  // ): Promise<Blog> {
  //   return this.blogsService.update(id, updateBlogDto);
  // }

  // PATCH method for partial updates
  @Patch(':id')
  // @Public()
  @RequirePermission('blogs', 'edit')
  @HttpCode(HttpStatus.OK)
  async update(
    @Param('id', ParseIntPipe) id: number,
    @Body() updateBlogDto: UpdateBlogDto,
  ): Promise<Blog> {
    return this.blogsService.update(id, updateBlogDto);
  }

  @Patch('categories/:id')
  @Public()
  @HttpCode(HttpStatus.OK)
  async updateCategory(
    @Param('id', ParseIntPipe) id: number,
    @Body() updateCategoryDto: UpdateCategoryDto,
  ): Promise<Category> {
    return this.blogsService.updateCategory(id, updateCategoryDto);
  }



  // ============ DELETE Routes ============
  @Delete(':id')
  @Public()
  @HttpCode(HttpStatus.NO_CONTENT)
  async remove(@Param('id', ParseIntPipe) id: number): Promise<void> {
    return this.blogsService.remove(id);
  }
}