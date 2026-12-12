'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');
const { createApp } = require('../src/app');

async function withServer(run) {
  const server = createApp().listen(0);
  await new Promise((resolve) => server.once('listening', resolve));
  const base = `http://127.0.0.1:${server.address().port}`;
  try {
    await run(base);
  } finally {
    await new Promise((resolve) => server.close(resolve));
  }
}

test('GET /health answers ok', async () => {
  await withServer(async (base) => {
    const res = await fetch(`${base}/health`);
    assert.equal(res.status, 200);
    assert.deepEqual(await res.json(), { status: 'ok' });
  });
});

test('GET /totals returns totals per category', async () => {
  await withServer(async (base) => {
    const res = await fetch(`${base}/totals`);
    assert.deepEqual(await res.json(), { hardware: 128, supplies: 43 });
  });
});

test('GET /low-stock uses the threshold query parameter', async () => {
  await withServer(async (base) => {
    const res = await fetch(`${base}/low-stock?threshold=5`);
    assert.deepEqual((await res.json()).map((item) => item.name), ['Glue']);
  });
});
