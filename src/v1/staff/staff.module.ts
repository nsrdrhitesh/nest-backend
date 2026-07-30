import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Staff } from './entities/staff.entity';
import { StaffService } from './staff.service';
import { StaffController } from './staff.controller';
import { Role } from '../roles/entities/role.entity';
import { Platform } from '../platforms/entities/platform.entity';
import { UserRole } from '../roles/entities/user-role.entity';
import { UserPlatform } from '../platforms/entities/user-platform.entity';

@Module({
  imports: [
    TypeOrmModule.forFeature([Staff, Role, Platform, UserRole, UserPlatform]),
  ],
  controllers: [StaffController],
  providers: [StaffService],
  exports: [StaffService],
})
export class StaffModule {}