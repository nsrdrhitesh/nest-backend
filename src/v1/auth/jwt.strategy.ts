import { Injectable, UnauthorizedException } from '@nestjs/common';
import { PassportStrategy } from '@nestjs/passport';
import { ExtractJwt, Strategy } from 'passport-jwt';
import { ConfigService } from '@nestjs/config';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Staff } from './entities/staff.entity';
import { StaffRole } from './entities/staff-role.entity';
import { StaffPermission } from './entities/staff-permission.entity';
import { RolePermission } from './entities/role-permission.entity';
import { Permission } from './entities/permission.entity';

export interface JwtPayload {
  sub: number;
  email: string;
  staffId: string;
  roles: string[];
  jti: string;
  iat: number;
  exp: number;
}

export interface UserPermission {
  resource: string;
  action: string;
  permissionId: number;
  isSensitive?: number;
}

@Injectable()
export class JwtStrategy extends PassportStrategy(Strategy) {
  constructor(
    private configService: ConfigService,
    @InjectRepository(Staff)
    private staffRepository: Repository<Staff>,
    @InjectRepository(StaffRole)
    private staffRoleRepository: Repository<StaffRole>,
    @InjectRepository(StaffPermission)
    private staffPermissionRepository: Repository<StaffPermission>,
    @InjectRepository(RolePermission)
    private rolePermissionRepository: Repository<RolePermission>,
    @InjectRepository(Permission)
    private permissionRepository: Repository<Permission>,
  ) {
    const jwtSecret = configService.get<string>('JWT_SECRET');
    if (!jwtSecret) {
      throw new Error('JWT_SECRET is not defined in environment variables');
    }

    super({
      jwtFromRequest: ExtractJwt.fromAuthHeaderAsBearerToken(),
      ignoreExpiration: false,
      secretOrKey: jwtSecret,
    });
  }

  async validate(payload: JwtPayload) {
    const staff = await this.staffRepository.findOne({
      where: { id: payload.sub, is_deleted: 0 },
    });

    if (!staff) {
      throw new UnauthorizedException('Staff not found or has been deleted');
    }

    if (staff.status !== 'active') {
      throw new UnauthorizedException('Staff account is not active');
    }

    // Get all permissions for the user
    const permissions = await this.getUserPermissions(staff.id);

    return {
      id: payload.sub,
      email: payload.email,
      staffId: payload.staffId,
      roles: payload.roles,
      jti: payload.jti,
      permissions: permissions,
      data: payload,
    };
  }

    private async getUserPermissions(userId: number): Promise<UserPermission[]> {
      // 1. Get all role IDs assigned to the user
      const staffRoles = await this.staffRoleRepository.find({
        where: { user_id: userId },
        select: ['role_id', 'platform_id'],
      });
    //   console.log("Okay 001", staffRoles);

      const roleIds = [...new Set(staffRoles.map(sr => sr.role_id))];
    //   console.log("Okay 002", roleIds);

      // 2. Get permissions from roles using query builder
      let rolePermissions: any[] = [];
      if (roleIds.length > 0) {
        rolePermissions = await this.rolePermissionRepository
          .createQueryBuilder('rp')
          .innerJoin('tbl_permissions', 'p', 'p.id = rp.permission_id')
          .select([
            'p.id as permission_id', 
            'p.resource as resource',  // Add alias 'as resource'
            'p.action as action',      // Add alias 'as action'
            'p.is_sensitive as is_sensitive'  // Add alias 'as is_sensitive'
          ])
          .where('rp.role_id IN (:...roleIds)', { roleIds })
          .andWhere('(rp.expires_at IS NULL OR rp.expires_at > NOW())')
          .getRawMany();
      }
    //   console.log("Okay 003", rolePermissions);

      // 3. Get direct user permissions using query builder
      const directPermissions = await this.staffPermissionRepository
        .createQueryBuilder('sp')
        .innerJoin('tbl_permissions', 'p', 'p.id = sp.permission_id')
        .select([
          'sp.is_granted as is_granted',  // Add alias 'as is_granted'
          'p.id as permission_id',
          'p.resource as resource',        // Add alias 'as resource'
          'p.action as action',            // Add alias 'as action'
          'p.is_sensitive as is_sensitive' // Add alias 'as is_sensitive'
        ])
        .where('sp.user_id = :userId', { userId })
        .andWhere('(sp.expires_at IS NULL OR sp.expires_at > NOW())')
        .getRawMany();
    //   console.log("Okay 004", directPermissions);
    
      // 4. Combine and process permissions
      const permissionMap = new Map<string, UserPermission>();

      // Add role-based permissions
      for (const rp of rolePermissions) {
        const key = `${rp.resource}:${rp.action}`;
        if (!permissionMap.has(key)) {
          permissionMap.set(key, {
            resource: rp.resource,
            action: rp.action,
            permissionId: rp.permission_id,
            isSensitive: rp.is_sensitive,
          });
        }
      }
    //   console.log("Okay 005", Array.from(permissionMap.values()));

      // Add/override with direct user permissions
      for (const sp of directPermissions) {
        const key = `${sp.resource}:${sp.action}`;

        // console.log(`Processing permission: ${key}, is_granted: ${sp.is_granted}`);

        if (sp.is_granted === 1) {
          permissionMap.set(key, {
            resource: sp.resource,
            action: sp.action,
            permissionId: sp.permission_id,
            isSensitive: sp.is_sensitive,
          });
        } else if (sp.is_granted === 0) {
          permissionMap.delete(key);
        }
      }
    //   console.log("Okay 006", Array.from(permissionMap.values()));

      return Array.from(permissionMap.values()).sort((a, b) => {
        if (a.resource === b.resource) {
          return a.action.localeCompare(b.action);
        }
        return a.resource.localeCompare(b.resource);
      });
    }

    // private async getUserPermissions(userId: number): Promise<UserPermission[]> {
    //   // 1. Get all role IDs assigned to the user
    //   const staffRoles = await this.staffRoleRepository.find({
    //     where: { user_id: userId },
    //     select: ['role_id', 'platform_id'],
    //   });
    //   console.log("Okay 001", staffRoles);
    //   const roleIds = [...new Set(staffRoles.map(sr => sr.role_id))];
    //   console.log("Okay 002", roleIds);
    //   // 2. Get permissions from roles using query builder
    //   let rolePermissions: any[] = [];
    //   if (roleIds.length > 0) {
    //     rolePermissions = await this.rolePermissionRepository
    //       .createQueryBuilder('rp')
    //       .innerJoin('tbl_permissions', 'p', 'p.id = rp.permission_id')
    //       .select(['p.id as permission_id', 'p.resource', 'p.action', 'p.is_sensitive'])
    //       .where('rp.role_id IN (:...roleIds)', { roleIds })
    //       .andWhere('(rp.expires_at IS NULL OR rp.expires_at > NOW())')
    //       .getRawMany();
    //   }
    //   console.log("Okay 003", rolePermissions);
    //   // 3. Get direct user permissions using query builder
    //   const directPermissions = await this.staffPermissionRepository
    //     .createQueryBuilder('sp')
    //     .innerJoin('tbl_permissions', 'p', 'p.id = sp.permission_id')
    //     .select(['sp.is_granted', 'p.id as permission_id', 'p.resource', 'p.action', 'p.is_sensitive'])
    //     .where('sp.user_id = :userId', { userId })
    //     .andWhere('(sp.expires_at IS NULL OR sp.expires_at > NOW())')
    //     .getRawMany();
    //   console.log("Okay 004", directPermissions);
    //   // 4. Combine and process permissions
    //   const permissionMap = new Map<string, UserPermission>();

    //   // Add role-based permissions
    //   for (const rp of rolePermissions) {
    //     const key = `${rp.resource}:${rp.action}`;
    //     if (!permissionMap.has(key)) {
    //       permissionMap.set(key, {
    //         resource: rp.resource,
    //         action: rp.action,
    //         permissionId: rp.permission_id,
    //         isSensitive: rp.is_sensitive,
    //       });
    //     }
    //   }
    //   console.log("Okay 005", permissionMap);
    //   // Add/override with direct user permissions
    //   for (const sp of directPermissions) {
    //     const key = `${sp.resource}:${sp.action}`;

    //     if (sp.is_granted === 1) {
    //       permissionMap.set(key, {
    //         resource: sp.resource,
    //         action: sp.action,
    //         permissionId: sp.permission_id,
    //         isSensitive: sp.is_sensitive,
    //       });
    //     } else if (sp.is_granted === 0) {
    //       permissionMap.delete(key);
    //     }
    //   }
    //   console.log("Okay 006", permissionMap);
    //   return Array.from(permissionMap.values()).sort((a, b) => {
    //     if (a.resource === b.resource) {
    //       return a.action.localeCompare(b.action);
    //     }
    //     return a.resource.localeCompare(b.resource);
    //   });
    // }
}