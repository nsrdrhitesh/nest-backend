import { Module } from '@nestjs/common';
import { JwtModule } from '@nestjs/jwt';
import { PassportModule } from '@nestjs/passport';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { TypeOrmModule } from '@nestjs/typeorm';
import { AuthController } from './auth.controller';
import { AuthService } from './auth.service';
import { JwtStrategy } from './jwt.strategy';
import { TokenBlacklistService } from './token-blacklist.service';
import { JwtAuthGuard } from './jwt-auth.guard';
import { PermissionsGuard } from './permissions.guard';

// Entities
import { Staff } from './entities/staff.entity';
import { StaffRole } from './entities/staff-role.entity';
import { StaffPermission } from './entities/staff-permission.entity';
import { StaffPlatform } from './entities/staff-platform.entity';
import { Role } from './entities/role.entity';
import { RolePermission } from './entities/role-permission.entity';
import { Permission } from './entities/permission.entity';
import { Platform } from './entities/platform.entity';

@Module({
  imports: [
    PassportModule.register({ defaultStrategy: 'jwt' }),
    JwtModule.registerAsync({
      imports: [ConfigModule],
      useFactory: (configService: ConfigService) => ({
        secret: configService.get<string>('JWT_SECRET'),
        signOptions: {
          expiresIn: configService.get<string>('JWT_EXPIRES_IN', '1h') as any, // Type assertion to fix the error
        },
      }),
      inject: [ConfigService],
    }),
    TypeOrmModule.forFeature([
      Staff,
      StaffRole,
      StaffPermission,
      StaffPlatform,
      Role,
      RolePermission,
      Permission,
      Platform,
    ]),
  ],
  controllers: [AuthController],
  providers: [
    AuthService,
    JwtStrategy,
    TokenBlacklistService,
    JwtAuthGuard,
    PermissionsGuard,
  ],
  exports: [
    AuthService,
    JwtAuthGuard,
    PermissionsGuard,
    TokenBlacklistService,
    JwtModule,
  ],
})
export class AuthModule {}