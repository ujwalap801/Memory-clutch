import { Inject, Injectable } from '@nestjs/common';
import type { Prisma } from '../../generated/prisma/client';
import { DatabaseService } from './database.service';

type IdentityStore = Pick<Prisma.TransactionClient, 'user' | 'authAccount'>;

const profileFields = {
  id: true,
  email: true,
  displayName: true,
  timezone: true,
} as const;

@Injectable()
export class IdentityRepository {
  constructor(@Inject(DatabaseService) private readonly store: IdentityStore) {}

  findProfile(ownerId: string) {
    return this.store.user.findUnique({
      where: { id: ownerId },
      select: profileFields,
    });
  }

  updateDisplayName(ownerId: string, displayName: string | null) {
    return this.store.user.update({
      where: { id: ownerId },
      data: { displayName },
      select: profileFields,
    });
  }

  findAuthAccount(ownerId: string, accountId: string) {
    return this.store.authAccount.findUnique({
      where: { id: accountId, userId: ownerId },
      select: { id: true, provider: true },
    });
  }
}
