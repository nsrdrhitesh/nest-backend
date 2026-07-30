import { 
  Controller, 
  Get, 
  Post, 
  Put, 
  Patch, // Add Patch import
  Body, 
  Param, 
  Delete, 
  Query,
  UseGuards,
  ParseIntPipe,
} from '@nestjs/common';
import { 
  ApiTags, 
  ApiOperation, 
  ApiResponse, 
  ApiBearerAuth, 
  ApiQuery,
  ApiParam,
} from '@nestjs/swagger';
import { PermissionsService } from './permissions.service';
import { PermissionResponseDto } from './dto/permission-response.dto';
import { PermissionCheckDto } from './dto/permission-check.dto';
import { RolePermissionsDto, UserPermissionsDto } from './dto/role-permissions.dto';
import { PermissionQueryDto } from './dto/permission-query.dto';
import { PaginatedResponse } from '../common/interfaces/paginated-response.interface';
import { CreatePermissionDto } from './dto/create-permission.dto'; // Create this DTO
import { UpdatePermissionDto } from './dto/update-permission.dto'; // Create this DTO
import { Public } from '../auth/decorators/public.decorator';

@ApiTags('permissions')
@Controller('v1/permissions')
@ApiBearerAuth()
export class PermissionsController {
  constructor(private readonly permissionsService: PermissionsService) {}

  // ============== PERMISSION CRUD ==============

  @Post()
  // @Roles('admin')
  @Public()
  @ApiOperation({ summary: 'Create a new permission' })
  @ApiResponse({ status: 201, description: 'Permission created', type: PermissionResponseDto })
  create(@Body() createData: CreatePermissionDto): Promise<PermissionResponseDto> {
    return this.permissionsService.create(createData);
  }

  @Get()
  // @Roles('admin', 'manager')
  @Public()
  @ApiOperation({ summary: 'Get all permissions with pagination' })
  @ApiResponse({ status: 200, description: 'List of permissions' })
  findAll(@Query() query: PermissionQueryDto): Promise<PaginatedResponse<PermissionResponseDto>> {
    return this.permissionsService.findAll(query);
  }

  @Get(':id')
  @Public()
  @ApiOperation({ summary: 'Get permission by ID' })
  @ApiResponse({ status: 200, description: 'Permission found', type: PermissionResponseDto })
  findOne(@Param('id', ParseIntPipe) id: number): Promise<PermissionResponseDto> {
    return this.permissionsService.findOne(id);
  }

  @Patch(':id')
  // @Roles('admin')
  @Public()
  @ApiOperation({ summary: 'Update permission' })
  @ApiResponse({ status: 200, description: 'Permission updated', type: PermissionResponseDto })
  update(
    @Param('id', ParseIntPipe) id: number,
    @Body() updateData: UpdatePermissionDto,
  ): Promise<PermissionResponseDto> {
    return this.permissionsService.update(id, updateData);
  }

  @Delete(':id')
  // @Roles('admin')
  @Public()
  @ApiOperation({ summary: 'Delete permission' })
  @ApiResponse({ status: 200, description: 'Permission deleted' })
  remove(@Param('id', ParseIntPipe) id: number): Promise<void> {
    return this.permissionsService.remove(id);
  }

  // ============== ROLE PERMISSIONS ==============

  @Get('role/:roleId')
  // @Roles('admin', 'manager')
  @Public()
  @ApiOperation({ summary: 'Get all permissions with role assignment status' })
  @ApiParam({ name: 'roleId', type: Number })
  @ApiResponse({ status: 200, description: 'Permissions with role status', type: [PermissionCheckDto] })
  getRolePermissions(@Param('roleId', ParseIntPipe) roleId: number): Promise<PermissionCheckDto[]> {
    return this.permissionsService.getRolePermissions(roleId);
  }

  @Put('role/:roleId')
  // @Roles('admin')
  @Public()
  @ApiOperation({ summary: 'Update role permissions (replace all)' })
  @ApiParam({ name: 'roleId', type: Number })
  @ApiResponse({ status: 200, description: 'Permissions updated', type: [PermissionCheckDto] })
  updateRolePermissions(
    @Param('roleId', ParseIntPipe) roleId: number,
    @Body() dto: RolePermissionsDto,
  ): Promise<PermissionCheckDto[]> {
    return this.permissionsService.updateRolePermissions(roleId, dto);
  }

  // ============== USER/STAFF PERMISSIONS ==============

  @Get('user/:userId')
  // @Roles('admin', 'manager')
  @Public()
  @ApiOperation({ summary: 'Get all permissions for a user (including role-based)' })
  @ApiParam({ name: 'userId', type: Number })
  @ApiQuery({ name: 'platformId', required: false, type: Number })
  @ApiResponse({ status: 200, description: 'User permissions with sources', type: [PermissionCheckDto] })
  getUserPermissions(
    @Param('userId', ParseIntPipe) userId: number,
    @Query('platformId') platformId?: number,
  ): Promise<PermissionCheckDto[]> {
    return this.permissionsService.getUserPermissions(userId, platformId ? +platformId : undefined);
  }

  @Put('user/:userId')
  // @Roles('admin')
  @Public()
  @ApiOperation({ summary: 'Update user permissions for a specific platform' })
  @ApiParam({ name: 'userId', type: Number })
  @ApiResponse({ status: 200, description: 'User permissions updated', type: [PermissionCheckDto] })
  updateUserPermissions(
    @Param('userId', ParseIntPipe) userId: number,
    @Body() dto: UserPermissionsDto,
  ): Promise<PermissionCheckDto[]> {
    return this.permissionsService.updateUserPermissions(userId, dto);
  }

  // @Get('user/:userId')
  // @Public()
  // @ApiOperation({ summary: 'Get all permissions for a user (including role-based)' })
  // @ApiParam({ name: 'userId', type: Number })
  // @ApiQuery({ name: 'platformId', required: false, type: Number })
  // @ApiResponse({ status: 200, description: 'User permissions with sources', type: [PermissionCheckDto] })
  // getUserPermissions(
  //   @Param('userId', ParseIntPipe) userId: number,
  //   @Query('platformId') platformId?: number,
  // ): Promise<PermissionCheckDto[]> {
  //   return this.permissionsService.getUserPermissions(userId, platformId ? +platformId : undefined);
  // }


  // @Post('user/:userId')
  // // @Roles('admin')
  // @Public()
  // @ApiOperation({ summary: 'Create user permissions for a specific platform' })
  // @ApiParam({ name: 'userId', type: Number })
  // @ApiResponse({ status: 201, description: 'User permissions created', type: [PermissionCheckDto] })
  // createUserPermissions(
  //   @Param('userId', ParseIntPipe) userId: number,
  //   @Body() dto: UserPermissionsDto,
  // ): Promise<PermissionCheckDto[]> {
  //   return this.permissionsService.createUserPermissions(userId, dto);
  // }

  // ============== PERMISSION CHECKING ==============

  @Post('check/user/:userId')
  // @Roles('admin', 'manager')
  @Public()
  @ApiOperation({ summary: 'Check if user has specific permissions' })
  @ApiParam({ name: 'userId', type: Number })
  @ApiQuery({ name: 'platformId', required: false, type: Number })
  @ApiResponse({ status: 200, description: 'Permission check results' })
  async checkUserPermissions(
    @Param('userId', ParseIntPipe) userId: number,
    @Body() permissions: { resource: string; action: string }[],
    @Query('platformId') platformId?: number,
  ): Promise<Record<string, boolean>> {
    return this.permissionsService.checkUserPermissions(
      userId,
      permissions,
      platformId ? +platformId : undefined,
    );
  }

  @Get('check/user/:userId/:resource/:action')
  // @Roles('admin', 'manager')
  @Public()
  @ApiOperation({ summary: 'Check if user has a specific permission' })
  @ApiParam({ name: 'userId', type: Number })
  @ApiParam({ name: 'resource', type: String })
  @ApiParam({ name: 'action', type: String })
  @ApiQuery({ name: 'platformId', required: false, type: Number })
  @ApiResponse({ status: 200, description: 'Permission check result' })
  async checkUserPermission(
    @Param('userId', ParseIntPipe) userId: number,
    @Param('resource') resource: string,
    @Param('action') action: string,
    @Query('platformId') platformId?: number,
  ): Promise<{ granted: boolean }> {
    const granted = await this.permissionsService.checkUserPermission(
      userId,
      resource,
      action,
      platformId ? +platformId : undefined,
    );
    return { granted };
  }

  // user/platforms/:userId
  @Get('user/platforms/:userId')
  // @Roles('admin', 'manager')
  @Public()
  @ApiOperation({ summary: 'Get all platforms a user has permissions on' })
  @ApiParam({ name: 'userId', type: Number })
  @ApiResponse({ status: 200, description: 'List of platform IDs' })
  async getUserPlatforms(@Param('userId', ParseIntPipe) userId: number): Promise<number[]> {
    return this.permissionsService.getUserPlatforms(userId);
  }
  
}