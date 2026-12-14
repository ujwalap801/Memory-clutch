const assert = require('node:assert/strict');
const { randomUUID } = require('node:crypto');
const test = require('node:test');
const { NestFactory } = require('@nestjs/core');
const { DatabaseModule } = require('../dist/modules/database/database.module');
const {
  DatabaseService,
} = require('../dist/modules/database/database.service');
const {
  IdentityRepository,
} = require('../dist/modules/database/identity.repository');

async function withFixture(run) {
  const app = await NestFactory.createApplicationContext(DatabaseModule, {
    logger: false,
    abortOnError: false,
  });
  const rollback = new Error('rollback test fixture');

  try {
    assert.ok(app.get(IdentityRepository));
    try {
      await app.get(DatabaseService).$transaction(async (store) => {
        const first = await store.user.create({
          data: { email: `${randomUUID()}@example.test`, displayName: 'Alex' },
        });
        const second = await store.user.create({
          data: { email: `${randomUUID()}@example.test`, displayName: 'Sam' },
        });
        const account = await store.authAccount.create({
          data: {
            userId: first.id,
            provider: 'google',
            providerSubject: randomUUID(),
          },
        });
        await run({ store, first, second, account });
        throw rollback;
      });
    } catch (error) {
      if (error !== rollback) {
        throw error;
      }
    }
  } finally {
    await app.close();
  }
}

test('scopes account reads and profile writes to the acting owner', async () => {
  await withFixture(async ({ store, first, second, account }) => {
    const repository = new IdentityRepository(store);
    assert.deepEqual(await repository.findAuthAccount(first.id, account.id), {
      id: account.id,
      provider: 'google',
    });
    assert.equal(await repository.findAuthAccount(second.id, account.id), null);
    await repository.updateDisplayName(second.id, 'Sam Updated');
    assert.equal((await repository.findProfile(first.id)).displayName, 'Alex');
    assert.equal(
      (await repository.findProfile(second.id)).displayName,
      'Sam Updated',
    );
  });
});

test('rejects attaching the same provider identity to a different user', async () => {
  await assert.rejects(
    withFixture(async ({ store, second, account }) => {
      await store.authAccount.create({
        data: {
          userId: second.id,
          provider: account.provider,
          providerSubject: account.providerSubject,
        },
      });
    }),
    { code: 'P2002' },
  );
});

test('rejects an identity with no owning user', async () => {
  await assert.rejects(
    withFixture(async ({ store }) => {
      await store.authAccount.create({
        data: {
          userId: randomUUID(),
          provider: 'google',
          providerSubject: randomUUID(),
        },
      });
    }),
    { code: 'P2003' },
  );
});

test('deleting one user removes only their auth accounts', async () => {
  await withFixture(async ({ store, first, second, account }) => {
    const other = await store.authAccount.create({
      data: {
        userId: second.id,
        provider: 'google',
        providerSubject: randomUUID(),
      },
    });
    await store.user.delete({ where: { id: first.id } });
    assert.equal(
      await store.authAccount.findUnique({ where: { id: account.id } }),
      null,
    );
    assert.ok(await store.authAccount.findUnique({ where: { id: other.id } }));
  });
});
