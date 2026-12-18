import { Prisma } from '../../generated/prisma/client.js';

export const publicUserSelect = {
  id: true,
  name: true,
  email: true,
  createdAt: true,
} satisfies Prisma.UserSelect;

export const refreshSelect = {
  id: true,
  email: true,
  hashedRefreshToken: true,
} satisfies Prisma.UserSelect;
