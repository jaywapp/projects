import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { validate } from './validate-projects.mjs';

const repoRoot = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const schema = JSON.parse(readFileSync(resolve(repoRoot, 'schema/projects.schema.json'), 'utf8'));
const data = JSON.parse(readFileSync(resolve(repoRoot, 'data/projects.json'), 'utf8'));

function sample(overrides = {}) {
  return {
    id: 'sample-project',
    name: 'Sample',
    visibility: 'public',
    status: 'unknown',
    category: 'utility',
    summary: 'sample',
    techStack: [],
    links: { repository: 'https://github.com/example/sample', service: null, release: null },
    features: { confirmed: [], planned: [] },
    lastUpdated: null,
    lastVerifiedAt: null,
    ...overrides,
  };
}

function errorsFor(...projects) {
  return validate({ schemaVersion: 1, projects }, schema);
}

test('committed data is valid', () => {
  assert.deepEqual(validate(data, schema), []);
});

test('a minimal sample is valid', () => {
  assert.deepEqual(errorsFor(sample()), []);
});

test('rejects duplicate ids', () => {
  const errors = errorsFor(sample(), sample({ links: { repository: null, service: null, release: null } }));
  assert.ok(errors.some((e) => e.includes('duplicate id')), errors.join('\n'));
});

test('rejects ids that are not kebab-case', () => {
  const errors = errorsFor(sample({ id: 'Sample_Project' }));
  assert.ok(errors.some((e) => e.includes('.id: does not match')), errors.join('\n'));
});

test('rejects status values outside the enum', () => {
  const errors = errorsFor(sample({ status: 'done' }));
  assert.ok(errors.some((e) => e.includes('.status: must be one of')), errors.join('\n'));
});

test('rejects unknown properties', () => {
  const errors = errorsFor(sample({ internalNote: 'x' }));
  assert.ok(errors.some((e) => e.includes('unknown property "internalNote"')), errors.join('\n'));
});

test('rejects a repository link on a private project', () => {
  const errors = errorsFor(sample({ visibility: 'private' }));
  assert.ok(errors.some((e) => e.includes('private projects must not expose')), errors.join('\n'));
});

test('requires a service link for operating projects', () => {
  const errors = errorsFor(sample({ status: 'operating' }));
  assert.ok(errors.some((e) => e.includes('requires links.service')), errors.join('\n'));
});

test('rejects a feature listed as both confirmed and planned', () => {
  const errors = errorsFor(sample({ features: { confirmed: ['a'], planned: ['a'] } }));
  assert.ok(errors.some((e) => e.includes('both confirmed and planned')), errors.join('\n'));
});

for (const [label, text] of [
  ['GitHub token', 'ghp_' + 'a'.repeat(36)],
  ['API key', 'sk-' + 'b'.repeat(24)],
  ['private network host', 'see https://192.168.0.10/admin'],
  ['localhost', 'run at localhost:3000'],
  ['local path', 'cloned to D:\\work\\repo'],
  ['email', 'contact someone@example.com'],
  ['plain http URL', 'http://example.com'],
]) {
  test(`flags forbidden content: ${label}`, () => {
    const errors = errorsFor(sample({ summary: text }));
    assert.ok(errors.some((e) => e.includes('forbidden content')), errors.join('\n'));
  });
}
