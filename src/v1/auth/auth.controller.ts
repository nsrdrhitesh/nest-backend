import {
  Controller,
  Post,
  Body,
  Req,
  HttpCode,
  HttpStatus,
} from '@nestjs/common';
import { ApiTags, ApiBearerAuth, ApiOperation } from '@nestjs/swagger';
import { AuthService } from './auth.service';
import { LoginDto } from './dto/login.dto';
import { RefreshTokenDto } from './dto/refresh-token.dto';
import { Public } from './decorators/public.decorator';
import type { Request } from 'express';

@ApiTags('Auth')
@Controller('auth')
export class AuthController {
  constructor(private readonly authService: AuthService) {}

  // ─── LOGIN ──────────────────────────────────────────────────────────────────

  @Public()
  @Post('login')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: 'Staff Login' })
  async login(@Body() loginDto: LoginDto, @Req() req: Request) {
    return await this.authService.login(loginDto);
    // return {
    //   data,
    // };
  }

  // ─── LOGOUT ─────────────────────────────────────────────────────────────────

  @ApiBearerAuth()
  @Post('logout')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: 'Staff Logout - destroys token' })
  async logout(@Req() req: Request) {
    const authHeader = req.headers.authorization;
    const token = authHeader?.split(' ')[1];
    if (!token) {
      return {
      success: false,
      data: { message: 'Logged out Fail. Token has been invalidated.' },
      timestamp: new Date().toISOString(),
      path: req.path,
    };
    }
    await this.authService.logout(token);

    return {
      success: true,
      data: { message: 'Logged out successfully. Token has been invalidated.' },
      timestamp: new Date().toISOString(),
      path: req.path,
    };
  }

  // ─── REFRESH TOKEN ──────────────────────────────────────────────────────────

  @Public()
  @Post('refresh')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: 'Refresh access token using refresh token' })
  async refresh(
    @Body() refreshTokenDto: RefreshTokenDto,
    @Req() req: Request,
  ) {
    const data = await this.authService.refreshToken(
      refreshTokenDto.refresh_token,
    );
    return {
      success: true,
      data,
      timestamp: new Date().toISOString(),
      path: req.path,
    };
  }
}