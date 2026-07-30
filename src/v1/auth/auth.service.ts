import {
  Injectable,
  UnauthorizedException,
  BadRequestException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { JwtService } from '@nestjs/jwt';
import { ConfigService } from '@nestjs/config';
import * as bcrypt from 'bcrypt';
import { v4 as uuidv4 } from 'uuid';
import { Staff } from './entities/staff.entity';
import { StaffRole } from './entities/staff-role.entity';
import { StaffPermission } from './entities/staff-permission.entity';
import { StaffPlatform } from './entities/staff-platform.entity';
import { Role } from './entities/role.entity';
import { RolePermission } from './entities/role-permission.entity';
import { Permission } from './entities/permission.entity';
import { Platform } from './entities/platform.entity';
import { TokenBlacklistService } from './token-blacklist.service';
import { LoginDto } from './dto/login.dto';

// Define the JWT payload interface
interface JwtPayload {
  sub: number;
  email: string;
  staffId: string;
  roles: string[];
  jti: string;
}

@Injectable()
export class AuthService {
  constructor(
    @InjectRepository(Staff)
    private staffRepository: Repository<Staff>,

    @InjectRepository(StaffRole)
    private staffRoleRepository: Repository<StaffRole>,

    @InjectRepository(StaffPermission)
    private staffPermissionRepository: Repository<StaffPermission>,

    @InjectRepository(StaffPlatform)
    private staffPlatformRepository: Repository<StaffPlatform>,

    @InjectRepository(Role)
    private roleRepository: Repository<Role>,

    @InjectRepository(RolePermission)
    private rolePermissionRepository: Repository<RolePermission>,

    @InjectRepository(Permission)
    private permissionRepository: Repository<Permission>,

    @InjectRepository(Platform)
    private platformRepository: Repository<Platform>,

    private jwtService: JwtService,
    private configService: ConfigService,
    private tokenBlacklistService: TokenBlacklistService,
  ) {}

  // ─── LOGIN ──────────────────────────────────────────────────────────────────

  async login(loginDto: LoginDto) {
    const { email, password } = loginDto;

    // 1. Find staff by email
    const staff = await this.staffRepository.findOne({
      where: { email, is_deleted: 0 },
    });

    if (!staff) {
      throw new UnauthorizedException('Invalid email or password.');
    }

    if (staff.status !== 'active') {
      throw new UnauthorizedException(
        'Your account is inactive. Please contact admin.',
      );
    }

    // 2. Verify password
    const isPasswordValid = await bcrypt.compare(password, staff.password);
    if (!isPasswordValid) {
      throw new UnauthorizedException('Invalid email or password.');
    }

    // 3. Get roles (distinct slugs from staff_roles via roles table)
    const staffRoles = await this.getStaffRoles(staff.id);
    const roleSlugs = staffRoles.map((r) => r.slug);

    // 4. Build JWT payload (same jti shared between access + refresh)
    const jti = this.generateJti();

    const jwtPayload: JwtPayload = {
      sub: staff.id,
      email: staff.email,
      staffId: staff.staff_id,
      roles: roleSlugs,
      jti,
    };

    // 5. Sign tokens
    const accessToken = this.jwtService.sign(jwtPayload as any, {
      expiresIn: this.configService.get<string>('JWT_EXPIRES_IN', '1h') as any,
    });

    const refreshToken = this.jwtService.sign(jwtPayload as any, {
      secret: this.configService.get<string>('JWT_REFRESH_SECRET'),
      expiresIn: this.configService.get<string>('JWT_REFRESH_EXPIRES_IN', '7d') as any,
    });

    // 6. Update last_login
    await this.staffRepository.update(staff.id, {
      last_login: new Date(),
    });

    // 7. Build full user response (matching your existing format)
    const userResponse = await this.buildUserResponse(staff, staffRoles);

    const expiresIn = this.parseExpiresIn(
      this.configService.get<string>('JWT_EXPIRES_IN', '1h'),
    );

    return {
      access_token: accessToken,
      refresh_token: refreshToken,
      user: userResponse,
      expiresIn,
    };
  }

  // ─── LOGOUT ─────────────────────────────────────────────────────────────────

  async logout(token: string): Promise<void> {
    if (!token) {
      throw new BadRequestException('No token provided.');
    }
    this.tokenBlacklistService.blacklist(token);
  }

  // ─── REFRESH TOKEN ──────────────────────────────────────────────────────────

  async refreshToken(refreshToken: string) {
    try {
      const payload = this.jwtService.verify(refreshToken, {
        secret: this.configService.get<string>('JWT_REFRESH_SECRET'),
      }) as JwtPayload;

      if (this.tokenBlacklistService.isBlacklisted(refreshToken)) {
        throw new UnauthorizedException(
          'Refresh token has been invalidated. Please login again.',
        );
      }

      const staff = await this.staffRepository.findOne({
        where: { id: payload.sub, is_deleted: 0 },
      });

      if (!staff || staff.status !== 'active') {
        throw new UnauthorizedException('Staff not found or inactive.');
      }

      const staffRoles = await this.getStaffRoles(staff.id);
      const roleSlugs = staffRoles.map((r) => r.slug);

      const jti = this.generateJti();
      const jwtPayload: JwtPayload = {
        sub: staff.id,
        email: staff.email,
        staffId: staff.staff_id,
        roles: roleSlugs,
        jti,
      };

      const newAccessToken = this.jwtService.sign(jwtPayload as any, {
        expiresIn: this.configService.get<string>('JWT_EXPIRES_IN', '1h') as any,
      });

      const newRefreshToken = this.jwtService.sign(jwtPayload as any, {
        secret: this.configService.get<string>('JWT_REFRESH_SECRET'),
        expiresIn: this.configService.get<string>(
          'JWT_REFRESH_EXPIRES_IN',
          '7d',
        ) as any,
      });

      // Blacklist old refresh token
      this.tokenBlacklistService.blacklist(refreshToken);

      const expiresIn = this.parseExpiresIn(
        this.configService.get<string>('JWT_EXPIRES_IN', '1h'),
      );

      return {
        access_token: newAccessToken,
        refresh_token: newRefreshToken,
        expiresIn,
      };
    } catch (error) {
      if (error instanceof UnauthorizedException) throw error;
      throw new UnauthorizedException(
        'Invalid or expired refresh token. Please login again.',
      );
    }
  }

  // ─── LOAD USER PERMISSIONS (called by middleware before each request) ────────

  async loadUserPermissions(
    userId: number,
    platformId?: number,
  ): Promise<Array<{ resource: string; action: string }>> {
    console.log("Okay 001");
    const allPermissions: Array<{ resource: string; action: string }> = [];
    console.log("Okay");
    // 1. Get role-based permissions (platform-scoped via tbl_staff_roles)
    const staffRoleEntries = await this.staffRoleRepository.find({
      where: { user_id: userId },
    });

    for (const staffRole of staffRoleEntries) {
      // If platformId filter is active, only include matching platform roles
      if (platformId && staffRole.platform_id !== platformId) {
        continue;
      }

      const rolePerms = await this.rolePermissionRepository.find({
        where: { role_id: staffRole.role_id },
      });

      for (const rp of rolePerms) {
        const perm = await this.permissionRepository.findOne({
          where: { id: rp.permission_id },
        });
        if (perm) {
          allPermissions.push({
            resource: perm.resource,
            action: perm.action,
          });
        }
      }
    }

    // 2. Get direct user permissions (tbl_staff_permissions)
    const directPerms = await this.staffPermissionRepository.find({
      where: { user_id: userId, is_granted: 1 },
    });

    for (const dp of directPerms) {
      if (platformId && dp.platform_id !== platformId) {
        continue;
      }

      const perm = await this.permissionRepository.findOne({
        where: { id: dp.permission_id },
      });
      if (perm) {
        allPermissions.push({ resource: perm.resource, action: perm.action });
      }
    }

    // Deduplicate
    const unique = allPermissions.filter(
      (p, index, self) =>
        index === self.findIndex((t) => t.resource === p.resource && t.action === p.action),
    );

    return unique;
  }

  // ─── PRIVATE HELPERS ────────────────────────────────────────────────────────

  private async getStaffRoles(staffId: number): Promise<Role[]> {
    const staffRoleEntries = await this.staffRoleRepository
      .createQueryBuilder('sr')
      .where('sr.user_id = :staffId', { staffId })
      .getMany();

    if (!staffRoleEntries.length) return [];

    const roleIds = [...new Set(staffRoleEntries.map((sr) => sr.role_id))];
    const roles = await this.roleRepository
      .createQueryBuilder('r')
      .where('r.id IN (:...roleIds)', { roleIds })
      .getMany();

    return roles;
  }

  private async buildUserResponse(staff: Staff, roles: Role[]) {
    // Build roles with their global permissions
    const rolesWithPermissions = await Promise.all(
      roles.map(async (role) => {
        const rolePerms = await this.rolePermissionRepository.find({
          where: { role_id: role.id },
        });

        const permissions = await Promise.all(
          rolePerms.map(async (rp) => {
            const perm = await this.permissionRepository.findOne({
              where: { id: rp.permission_id },
            });
            if (!perm) return null;
            return {
              id: perm.id,
              name: perm.name,
              resource: perm.resource,
              action: perm.action,
            };
          }),
        );

        return {
          id: role.id,
          name: role.name,
          slug: role.slug,
          permissions: permissions.filter(Boolean),
        };
      }),
    );

    // Remove duplicate roles
    const uniqueRoles = this.deduplicateRoles(rolesWithPermissions);

    // Build platforms with their platform-specific permissions
    const staffPlatforms = await this.staffPlatformRepository.find({
      where: { user_id: staff.id },
    });

    const platformsWithPermissions = await Promise.all(
      staffPlatforms.map(async (sp) => {
        const platform = await this.platformRepository.findOne({
          where: { id: sp.platform_id },
        });
        if (!platform) return null;

        // Get direct staff permissions for this specific platform
        const directPerms = await this.staffPermissionRepository.find({
          where: {
            user_id: staff.id,
            platform_id: sp.platform_id,
            is_granted: 1,
          },
        });

        const permissions = await Promise.all(
          directPerms.map(async (dp) => {
            const perm = await this.permissionRepository.findOne({
              where: { id: dp.permission_id },
            });
            if (!perm) return null;
            return {
              id: perm.id,
              name: perm.name,
              resource: perm.resource,
              action: perm.action,
            };
          }),
        );

        return {
          id: platform.id,
          name: platform.name,
          code: platform.code,
          permissions: permissions.filter(Boolean),
        };
      }),
    );

    return {
      id: staff.id,
      staffId: staff.staff_id,
      firstName: staff.first_name,
      lastName: staff.last_name,
      email: staff.email,
      phone: staff.phone,
      department: staff.department,
      status: staff.status,
      joinDate: staff.join_date,
      bio: staff.bio,
      profileImage: staff.profile_image,
      lastLogin: staff.last_login,
      createdAt: staff.created_at,
      updatedAt: staff.updated_at,
      roles: uniqueRoles,
      platforms: platformsWithPermissions.filter(Boolean),
    };
  }

  private deduplicateRoles(
    roles: Array<{
      id: number;
      name: string;
      slug: string;
      permissions: any[];
    }>,
  ) {
    const seen = new Set<number>();
    return roles.filter((role) => {
      if (seen.has(role.id)) return false;
      seen.add(role.id);
      return true;
    });
  }

  private generateJti(): string {
    return uuidv4().replace(/-/g, '').substring(0, 20);
  }

  private parseExpiresIn(expiresIn: string): number {
    const match = expiresIn.match(/^(\d+)([smhd])$/);
    if (!match) return 3600;

    const value = parseInt(match[1], 10);
    const unit = match[2];

    switch (unit) {
      case 's':
        return value;
      case 'm':
        return value * 60;
      case 'h':
        return value * 3600;
      case 'd':
        return value * 86400;
      default:
        return 3600;
    }
  }
}