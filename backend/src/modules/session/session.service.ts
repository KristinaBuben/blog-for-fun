import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service.js';

export interface SessionData {
  id: string;
  userId: string;
  hashedRefreshToken: string;
  expiresAt: Date;
  userAgent?: string;
  ip?: string;
}

@Injectable()
export class SessionService {
  constructor(private readonly prisma: PrismaService) {}

  create(data: SessionData) {
    return this.prisma.session.create({ data });
  }

  findById(id: string) {
    return this.prisma.session.findUnique({
      where: { id },
      include: { user: { select: { email: true } } },
    });
  }

  async rotate(
    id: string,
    oldHash: string,
    newHash: string,
    expiresAt: Date,
  ): Promise<boolean> {
    const { count } = await this.prisma.session.updateMany({
      where: { id, hashedRefreshToken: oldHash },
      data: { hashedRefreshToken: newHash, expiresAt },
    });
    return count === 1;
  }

  async delete(id: string): Promise<void> {
    await this.prisma.session.deleteMany({ where: { id } });
  }

  async deleteAllForUser(userId: string): Promise<void> {
    await this.prisma.session.deleteMany({ where: { userId } });
  }
}
