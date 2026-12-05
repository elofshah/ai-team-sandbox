import assert from 'node:assert/strict';
import { test } from 'node:test';
import { normalizeLabels, sum } from '../src/sandbox.js';

test('sum adds positive, negative and fractional values', () => {
  assert.equal(sum([7, -2, 0.5]), 5.5);
});

test('sum returns zero for empty input', () => {
  assert.equal(sum([]), 0);
});

test('normalizeLabels removes blanks and duplicates in first-seen order', () => {
  const labels = Object.freeze([' Beta ', 'ALPHA', 'beta', ' ', 'Gamma']);
  assert.deepEqual(normalizeLabels(labels), ['beta', 'alpha', 'gamma']);
  assert.deepEqual(labels, [' Beta ', 'ALPHA', 'beta', ' ', 'Gamma']);
});

test('normalizeLabels returns an empty array for empty input', () => {
  assert.deepEqual(normalizeLabels([]), []);
});
