import assert from 'node:assert/strict';
import type { Server } from 'http';
import { after, before, test } from 'node:test';
import app from '../src/app.js';
import { APP_SLUG } from '../src/config.js';

let server: Server;
let baseUrl: string;

before(async () => {
  process.env.APP_VERSION = 'test';

  await new Promise<void>((resolve, reject) => {
    server = app.listen(0, '127.0.0.1', (error?: Error) => {
      if (error) {
        reject(error);
        return;
      }

      resolve();
    });
  });

  const address = server.address();

  if (!address || typeof address === 'string') {
    throw new Error('Could not determine the test server port');
  }

  baseUrl = `http://127.0.0.1:${address.port}`;
});

after(() => {
  delete process.env.APP_VERSION;
  server.close();
});

test('GET /api/health returns ok', async () => {
  const response = await fetch(`${baseUrl}/api/health`);

  assert.equal(response.status, 200);

  const body = (await response.json()) as Record<string, unknown>;

  assert.equal(body.status, 'ok');
  assert.equal(body.service, APP_SLUG);
  assert.equal(body.version, 'test');
  assert.equal(typeof body.uptimeSeconds, 'number');
});