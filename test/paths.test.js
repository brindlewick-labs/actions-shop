const test = require('node:test');
const assert = require('node:assert');
const { reportPath } = require('../lib/paths.js');

test('report paths always use forward slashes', () => {
  assert.strictEqual(reportPath('coverage'), 'reports/coverage.txt');
});
