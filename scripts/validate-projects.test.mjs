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

for (const key of ['constructor', 'toString', '__proto__']) {
  test(`rejects an unknown property named like an inherited one: ${key}`, () => {
    const project = JSON.parse(JSON.stringify(sample()).replace('"id"', `${JSON.stringify(key)}:"x","id"`));
    const errors = errorsFor(project);
    assert.ok(errors.some((e) => e.includes(`unknown property "${key}"`)), errors.join('\n'));
  });
}

test('reports a missing required field', () => {
  const project = sample();
  delete project.summary;
  const errors = errorsFor(project);
  assert.ok(errors.some((e) => e.includes('missing required "summary"')), errors.join('\n'));
});

test('fails on an unsupported schema keyword even when no data reaches it', () => {
  const altered = structuredClone(schema);
  altered.$defs.project.properties.evidence.items.properties.url.format = 'uri';
  assert.throws(() => validate({ schemaVersion: 1, projects: [sample()] }, altered), /Unsupported schema keyword "format"/);
});

for (const [label, overrides] of [
  ['service link', { links: { repository: null, service: 'https://github.com/example/private-repo', release: null } }],
  ['release link', { links: { repository: null, service: null, release: 'https://github.com/example/private-repo/releases' } }],
  ['evidence url', { links: { repository: null, service: null, release: null }, evidence: [{ label: 'x', url: 'https://github.com/example/private-repo/pull/1' }] }],
]) {
  test(`rejects a repository host in a private project's ${label}`, () => {
    const errors = errorsFor(sample({ visibility: 'private', ...overrides }));
    assert.ok(errors.some((e) => e.includes('must not link to a repository host')), errors.join('\n'));
  });
}

test('allows a private project with a non-repository service link', () => {
  const errors = errorsFor(sample({ visibility: 'private', links: { repository: null, service: 'https://example.com', release: null } }));
  assert.deepEqual(errors, []);
});
