import {
  Injectable,
  CanActivate,
  ExecutionContext,
  ForbiddenException,
} from '@nestjs/common';
import { Reflector } from '@nestjs/core';
import { PERMISSION_KEY, PermissionRequirement } from './decorators/permission.decorator';
import { IS_PUBLIC_KEY } from './decorators/public.decorator';


@Injectable()
export class PermissionsGuard implements CanActivate {
  constructor(private reflector: Reflector) {}

  canActivate(context: ExecutionContext): boolean {
    // Check if route is public
    const isPublic = this.reflector.getAllAndOverride<boolean>(IS_PUBLIC_KEY, [
      context.getHandler(),
      context.getClass(),
    ]);
    // console.log("Okay Test Data Here...001");
    if (isPublic) {
      return true;
    }

    // Get required permission for this route
    const requiredPermission = this.reflector.getAllAndOverride<PermissionRequirement>(
      PERMISSION_KEY,
      [context.getHandler(), context.getClass()],
    );

    // If no permission decorator, allow access (only JWT auth required)
    if (!requiredPermission) {
      return true;
    }

    const request = context.switchToHttp().getRequest();
    // const user = request.user;
    // console.log("Okay Test Data Here...001", request.userPermissions);
    // if (!user) {
    //   throw new ForbiddenException('Authentication required.');
    // }

    const user = request.user;
    console.log("Okay Test Data Here...001", user?.permissions);
    if (!user) {
      throw new ForbiddenException('Authentication required.');
    }

    // Get permissions from user object (populated by JWT strategy)
    const userPermissions: Array<{ resource: string; action: string }> =
      user.permissions || [];

    // console.log("Okay Test Data Here...002", request);
    // Attach user's full permission data from request
    // (populated by AuthService.getPermissionsFromToken)
    // const userPermissions: Array<{ resource: string; action: string }> =
    //   request.userPermissions || [];
    console.log("Okay Test Data Here...003", userPermissions);
    const platformId = this.extractPlatformId(request);
    console.log("Okay Demo 001:- ", userPermissions, requiredPermission, user, platformId);
    const hasPermission = this.checkPermission(
      userPermissions,
      requiredPermission,
      user,
      platformId,
    );
    console.log("Okay Demo 002:- ", hasPermission);
    if (!hasPermission) {
      throw new ForbiddenException(
        `You do not have permission to perform '${requiredPermission.action}' on '${requiredPermission.resource}'.`,
      );
    }

    return true;
  }

  private extractPlatformId(request: any): number | null {
    // Try to get platform_id from params, query, or body
    const platformId =
      request.params?.platform_id ||
      request.query?.platform_id ||
      request.body?.platform_id ||
      request.headers?.['x-platform-id'];

    return platformId ? parseInt(platformId, 10) : null;
  }

  private checkPermission(
    userPermissions: Array<{ resource: string; action: string }>,
    required: PermissionRequirement,
    user: any,
    platformId: number | null,
  ): boolean {
    // Super Admin bypass - if user has super-admin role, allow everything
    if (user.roles && user.roles.includes('super-admin')) {
      return true;
    }

    // Check if user has the required permission in their flat permission list
    return userPermissions.some(
      (p) => p.resource === required.resource && p.action === required.action,
    );
  }
}