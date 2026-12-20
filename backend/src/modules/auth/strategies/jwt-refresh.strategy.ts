import { Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { PassportStrategy } from '@nestjs/passport';
import type { Request } from 'express';
import { ExtractJwt, Strategy } from 'passport-jwt';
import { JwtPayload } from '../token.service.js';

export interface RefreshUser extends JwtPayload {
  refreshToken: string;
}

const refreshCookieExtractor = (req: Request): string | null =>
  (req?.cookies as Record<string, string> | undefined)?.refreshToken ?? null;

@Injectable()
export class JwtRefreshStrategy extends PassportStrategy(
  Strategy,
  'jwt-refresh',
) {
  constructor(configService: ConfigService) {
    super({
      jwtFromRequest: ExtractJwt.fromExtractors([refreshCookieExtractor]),
      ignoreExpiration: false,
      secretOrKey: configService.getOrThrow<string>('JWT_REFRESH_SECRET'),
      passReqToCallback: true,
    });
  }

  validate(req: Request, payload: JwtPayload): RefreshUser {
    return {
      sub: payload.sub,
      email: payload.email,
      sid: payload.sid,
      refreshToken: refreshCookieExtractor(req)!,
    };
  }
}
