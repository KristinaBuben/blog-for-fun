import {
  Body,
  Controller,
  Get,
  HttpCode,
  HttpStatus,
  Post,
  Req,
  Res,
  UseGuards,
} from '@nestjs/common';
import {
  ApiBadRequestResponse,
  ApiBearerAuth,
  ApiConflictResponse,
  ApiCookieAuth,
  ApiCreatedResponse,
  ApiOkResponse,
  ApiOperation,
  ApiTags,
  ApiUnauthorizedResponse,
} from '@nestjs/swagger';
import type { Request, Response } from 'express';
import { AuthService } from './auth.service.js';
import { RegisterDto } from './dto/request/register.dto.js';
import { ERROR_MESSAGES } from '../common/constants/error-messages.constants.js';
import { API_OPERATION_DESCRIPTIONS } from '../common/constants/api-operation-description.js';
import { LoginDto } from './dto/request/login.dto.js';
import { JwtAuthGuard } from './guards/jwt-auth.guard.js';
import { SUCCESS_MESSAGES } from '../common/constants/success-messages.constants.js';
import { clearAuthCookies, setAuthCookie } from './utils/auth-cookie.js';
import { UserResponseDto } from './dto/response/user.dto.js';
import { JwtRefreshGuard } from './guards/jwt-refresh.guard.js';
import { RefreshUser } from './strategies/jwt-refresh.strategy.js';

export interface AuthenticatedRequest extends Request {
  user: {
    sub: string;
    email: string;
  };
}

@ApiTags('Auth')
@Controller('auth')
export class AuthController {
  constructor(private readonly authService: AuthService) {}

  @Get('me')
  @UseGuards(JwtAuthGuard)
  @ApiCookieAuth('access-cookie')
  @ApiBearerAuth('bearer')
  @ApiOperation({
    summary: API_OPERATION_DESCRIPTIONS.ME_SUMMARY,
    description: API_OPERATION_DESCRIPTIONS.ME_DESCRIPTION,
  })
  @ApiOkResponse({
    description: API_OPERATION_DESCRIPTIONS.CURRENT_USER,
    type: UserResponseDto,
  })
  @ApiUnauthorizedResponse({ description: ERROR_MESSAGES.UNAUTHORIZED })
  me(@Req() req: AuthenticatedRequest): Promise<UserResponseDto> {
    return this.authService.getMe(req.user.sub);
  }

  @Post('register')
  @ApiOperation({
    summary: API_OPERATION_DESCRIPTIONS.REGISTER_USER_SUMMARY,
    description: API_OPERATION_DESCRIPTIONS.REGISTER_USER_DESCRIPTION,
  })
  @ApiCreatedResponse({
    description: API_OPERATION_DESCRIPTIONS.REGISTERED_USER,
    schema: { example: { message: SUCCESS_MESSAGES.REGISTRATION } },
  })
  @ApiBadRequestResponse({
    description: ERROR_MESSAGES.INVALID_DATA,
  })
  @ApiConflictResponse({
    description: ERROR_MESSAGES.EMAIL_ALREADY_EXISTS,
  })
  async register(
    @Body() dto: RegisterDto,
    @Req() req: Request,
    @Res({ passthrough: true }) res: Response,
  ): Promise<{ message: string }> {
    const tokens = await this.authService.register(dto, {
      userAgent: req.headers['user-agent'],
      ip: req.ip,
    });
    setAuthCookie(res, tokens);
    return { message: SUCCESS_MESSAGES.REGISTRATION };
  }

  @Post('login')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({
    summary: API_OPERATION_DESCRIPTIONS.LOGIN_SUMMARY,
    description: API_OPERATION_DESCRIPTIONS.LOGIN_DESCRIPTION,
  })
  @ApiOkResponse({
    description: API_OPERATION_DESCRIPTIONS.AUTHENTICATED_USER,
    schema: { example: { message: SUCCESS_MESSAGES.LOGIN } },
  })
  @ApiUnauthorizedResponse({
    description: ERROR_MESSAGES.INVALID_CREDENTIALS,
  })
  async login(
    @Body() dto: LoginDto,
    @Req() req: Request,
    @Res({ passthrough: true }) res: Response,
  ): Promise<{ message: string }> {
    const tokens = await this.authService.login(dto, {
      userAgent: req.headers['user-agent'],
      ip: req.ip,
    });
    setAuthCookie(res, tokens);
    return { message: SUCCESS_MESSAGES.LOGIN };
  }

  @Post('refresh')
  @HttpCode(HttpStatus.OK)
  @UseGuards(JwtRefreshGuard)
  @ApiCookieAuth('refresh-cookie')
  @ApiOperation({
    summary: API_OPERATION_DESCRIPTIONS.REFRESH_SUMMARY,
    description: API_OPERATION_DESCRIPTIONS.REFRESH_DESCRIPTION,
  })
  @ApiUnauthorizedResponse({ description: ERROR_MESSAGES.UNAUTHORIZED })
  async refresh(
    @Req() req: Request & { user: RefreshUser },
    @Res({ passthrough: true }) res: Response,
  ): Promise<{ message: string }> {
    const tokens = await this.authService.refresh(
      req.user.sub,
      req.user.sid,
      req.user.refreshToken,
    );
    setAuthCookie(res, tokens);
    return { message: SUCCESS_MESSAGES.REFRESH };
  }

  @Post('logout')
  @HttpCode(HttpStatus.OK)
  @ApiCookieAuth('refresh-cookie')
  @ApiOperation({
    summary: API_OPERATION_DESCRIPTIONS.LOGOUT_USER_SUMMARY,
    description: API_OPERATION_DESCRIPTIONS.LOGOUT_USER_DESCRIPTION,
  })
  @ApiOkResponse({
    description: API_OPERATION_DESCRIPTIONS.LOGGED_OUT_USER,
  })
  async logout(
    @Req() req: Request,
    @Res({ passthrough: true }) res: Response,
  ): Promise<{ message: string }> {
    const refreshToken = (req.cookies as Record<string, string> | undefined)?.[
      'refreshToken'
    ];
    try {
      if (refreshToken) {
        await this.authService.logout(refreshToken);
      }
    } finally {
      clearAuthCookies(res);
    }

    return { message: SUCCESS_MESSAGES.LOGOUT };
  }
}
