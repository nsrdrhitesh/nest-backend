import { Injectable, NestMiddleware } from '@nestjs/common';
import { Request, Response, NextFunction } from 'express';
import { JwtService } from '@nestjs/jwt';
import { ConfigService } from '@nestjs/config';
import { AuthService } from '../../auth/auth.service';

@Injectable()
export class PermissionsMiddleware implements NestMiddleware {
  constructor(
    private jwtService: JwtService,
    private configService: ConfigService,
    private authService: AuthService,
  ) {}

  async use(req: Request, res: Response, next: NextFunction) {
    try {
      const authHeader = req.headers.authorization;
      if (!authHeader || !authHeader.startsWith('Bearer ')) {
        return next();
      }

      const token = authHeader.split(' ')[1];
      const payload = this.jwtService.verify(token, {
        secret: this.configService.get<string>('JWT_SECRET'),
      });

      if (payload?.sub) {
        // Extract platform_id from request if present
        const platformId =
          (req.params as any)?.platform_id ||
          (req.query as any)?.platform_id ||
          (req.body as any)?.platform_id ||
          req.headers['x-platform-id'];

        const parsedPlatformId = platformId
          ? parseInt(platformId as string, 10)
          : undefined;

        // Load and attach permissions to request
        const permissions = await this.authService.loadUserPermissions(
          payload.sub,
          parsedPlatformId,
        );

        (req as any).userPermissions = permissions;
      }
    } catch {
      // Token invalid/expired — let guards handle it
    }

    next();
  }
}