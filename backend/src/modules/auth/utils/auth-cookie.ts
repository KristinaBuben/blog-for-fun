import type { Response } from 'express';

const isProd = process.env.NODE_ENV === 'production';
const baseOptions = {
  httpOnly: true,
  secure: isProd,
  sameSite: isProd ? ('none' as const) : ('lax' as const),
  path: '/',
};

const ACCESS_MAX_AGE = 15 * 60 * 1000;
const REFRESH_MAX_AGE = 7 * 24 * 60 * 60 * 1000;

export function setAuthCookie(
  res: Response,
  tokens: { accessToken: string; refreshToken: string },
) {
  res.cookie('accessToken', tokens.accessToken, {
    ...baseOptions,
    maxAge: ACCESS_MAX_AGE,
  });
  res.cookie('refreshToken', tokens.refreshToken, {
    ...baseOptions,
    maxAge: REFRESH_MAX_AGE,
  });
}

export function clearAuthCookies(res: Response) {
  res.clearCookie('accessToken', baseOptions);
  res.clearCookie('refreshToken', baseOptions);
}
