// Integration test: needs a Postgres server (the service container in CI).
// Connection comes from the standard PG* environment variables
// (PGHOST, PGPORT, PGUSER, PGPASSWORD, PGDATABASE).
const test = require('node:test');
const assert = require('node:assert');
const { Client } = require('pg');
const { orderTotal } = require('../index.js');

test('stock rows round-trip through Postgres and price an order', async () => {
  const client = new Client();
  await client.connect();
  try {
    await client.query('CREATE TEMP TABLE stock (sku text PRIMARY KEY, price numeric(8,2), qty int)');
    await client.query(
      'INSERT INTO stock (sku, price, qty) VALUES ($1, $2, $3), ($4, $5, $6)',
      ['TENT-2P', 149.5, 3, 'MUG-STEEL', 12.25, 10]
    );
    const { rows } = await client.query('SELECT sku, price::float AS price, qty FROM stock ORDER BY sku');
    assert.strictEqual(rows.length, 2);
    const lines = rows.map((r) => ({ price: r.price, qty: 1 }));
    assert.strictEqual(orderTotal(lines), 161.75);
    const version = await client.query('SHOW server_version');
    console.log(`Postgres server version ${version.rows[0].server_version}`);
  } finally {
    await client.end();
  }
});
