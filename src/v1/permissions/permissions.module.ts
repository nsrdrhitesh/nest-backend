import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Permission } from './entities/permission.entity';
import { RolePermission } from './entities/role-permission.entity';
import { StaffPermission } from './entities/staff-permission.entity';
import { PermissionsService } from './permissions.service';
import { PermissionsController } from './permissions.controller';

// Import entities from other modules
import { UserRole } from '../roles/entities/user-role.entity';
import { UserPlatform } from '../platforms/entities/user-platform.entity';
import { StaffPlatform } from './entities/staff-platform.entity';


@Module({
  imports: [
    TypeOrmModule.forFeature([
      Permission, 
      RolePermission, 
      StaffPermission,
      UserRole,      // Add this
      UserPlatform,   // Add this
      StaffPlatform,
    ]),
  ],
  controllers: [PermissionsController],
  providers: [PermissionsService],
  exports: [PermissionsService],
})
export class PermissionsModule {}