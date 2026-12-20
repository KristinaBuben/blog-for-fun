import * as bcrypt from 'bcrypt';
import argon2 from 'argon2';
import { Injectable, UnauthorizedException } from '@nestjs/common';
import { RegisterDto } from './dto/request/register.dto.js';
import { TokensDto } from './dto/response/tokens.dto.js';
import { EmailAlreadyExistException } from './exceptions/email-already-exist.exception.js';
import { TokenService } from './token.service.js';
import { UserService } from '../user/user.service.js';
import { LoginDto } from './dto/request/login.dto.js';
import { ERROR_MESSAGES } from '../common/constants/error-messages.constants.js';
import { ARGON2_OPTIONS } from '../common/constants/argon2-option.constants.js';
import { randomUUID } from 'crypto';
import { SessionService } from '../session/session.service.js';

type SessionMeta = { userAgent?: string; ip?: string };

const REFRESH_TTL_MS = 7 * 24 * 60 * 60 * 1000;

@Injectable()
export class AuthService {
  constructor(
    private readonly tokenService: TokenService,
    private readonly userService: UserService,
    private readonly sessionService: SessionService,
  ) {}

  private async createSession(
    user: {
      id: string;
      email: string;
    },
    meta: SessionMeta,
  ): Promise<TokensDto> {
    const sid = randomUUID();
    const tokens = await this.tokenService.generateTokens({
      sub: user.id,
      email: user.email,
      sid,
    });
    await this.sessionService.create({
      id: sid,
      userId: user.id,
      hashedRefreshToken: await argon2.hash(
        tokens.refreshToken,
        ARGON2_OPTIONS,
      ),
      expiresAt: new Date(Date.now() + REFRESH_TTL_MS),
      ...meta,
    });

    return tokens;
  }

  async register(dto: RegisterDto, meta: SessionMeta): Promise<TokensDto> {
    const existingUser = await this.userService.findByEmail(dto.email);

    if (existingUser) {
      throw new EmailAlreadyExistException();
    }

    const hashedPassword = await bcrypt.hash(dto.password, 10);

    const newUser = await this.userService.create({
      name: dto.name,
      email: dto.email,
      password: hashedPassword,
    });

    return this.createSession(newUser, meta);
  }

  async login(dto: LoginDto, meta: SessionMeta): Promise<TokensDto> {
    const user = await this.userService.findByEmail(dto.email);

    if (!user) {
      throw new UnauthorizedException(ERROR_MESSAGES.INVALID_CREDENTIALS);
    }

    const isPasswordValid = await bcrypt.compare(dto.password, user.password);

    if (!isPasswordValid) {
      throw new UnauthorizedException(ERROR_MESSAGES.INVALID_CREDENTIALS);
    }

    return this.createSession(user, meta);
  }

  async getMe(userId: string) {
    const user = await this.userService.findById(userId);

    if (!user) {
      throw new UnauthorizedException(ERROR_MESSAGES.UNAUTHORIZED);
    }

    return user;
  }

  async refresh(
    userId: string,
    sid: string,
    refreshToken: string,
  ): Promise<TokensDto> {
    const session = await this.sessionService.findById(sid);

    if (
      !session ||
      session.userId !== userId ||
      session.expiresAt < new Date()
    ) {
      throw new UnauthorizedException(ERROR_MESSAGES.UNAUTHORIZED);
    }

    const ok = await argon2
      .verify(session.hashedRefreshToken, refreshToken)
      .catch(() => false);

    if (!ok) {
      await this.sessionService.delete(sid);
      throw new UnauthorizedException(ERROR_MESSAGES.UNAUTHORIZED);
    }

    const tokens = await this.tokenService.generateTokens({
      sub: userId,
      email: session.user.email,
      sid,
    });

    const rotated = await this.sessionService.rotate(
      sid,
      session.hashedRefreshToken,
      await argon2.hash(tokens.refreshToken, ARGON2_OPTIONS),
      new Date(Date.now() + REFRESH_TTL_MS),
    );

    if (!rotated) throw new UnauthorizedException();
    return tokens;
  }

  async logout(refreshToken: string): Promise<void> {
    const payload = await this.tokenService.verifyRefresh(refreshToken);
    if (payload?.sid) await this.sessionService.delete(payload.sid);
  }
}
