const assert = require('node:assert/strict');
const test = require('node:test');
const { createApi } = require('../dist/main.js');

test('serves health endpoints under /api/v1 and closes cleanly', async () => {
  const app = await createApi();
  let url;

  try {
    await app.listen(0, '127.0.0.1');
    url = await app.getUrl();
    for (const endpoint of ['live', 'ready']) {
      const response = await fetch(`${url}/api/v1/health/${endpoint}`);
      assert.equal(response.status, 200);
      assert.deepEqual(await response.json(), { status: 'ok' });
    }

    for (const path of ['/health/live', '/api/v1/memories']) {
      const response = await fetch(`${url}${path}`);
      assert.equal(response.status, 404);
      await response.body.cancel();
    }

    const mutation = await fetch(`${url}/api/v1/health/ready`, {
      method: 'POST',
    });
    assert.equal(mutation.status, 404);
    await mutation.body.cancel();
  } finally {
    await app.close();
  }

  assert.equal(app.getHttpServer().listening, false);
});
