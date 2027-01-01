const test = require('node:test');
const assert = require('node:assert');
const { lineTotal, orderTotal } = require('../index.js');

test('line total multiplies price by quantity', () => {
  assert.strictEqual(lineTotal(2.5, 4), 10);
});
test('order total adds every line', () => {
  assert.strictEqual(orderTotal([{ price: 1.2, qty: 2 }, { price: 3, qty: 1 }]), 5.4);
});
test('negative quantity is rejected', () => {
  assert.throws(() => lineTotal(1, -1));
});
