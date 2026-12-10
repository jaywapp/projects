#!/usr/bin/env node
// Validates data/projects.json against schema/projects.schema.json plus contract rules
// that JSON Schema cannot express (unique ids, visibility/status link rules, forbidden content).
// Dependency-free on purpose: only the JSON Schema keywords used by our schema are supported,
// and any other keyword fails loudly instead of being ignored.

import { readFileSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const SUPPORTED_KEYWORDS = new Set([
  '$schema', '$id', '$defs', '$ref', 'title', 'description',
  'type', 'const', 'enum', 'pattern', 'minLength',
  'required', 'properties', 'additionalProperties', 'items',
]);

// Patterns that must never appear in public metadata. Keep messages generic so the
// report itself does not echo a leaked value.
export const FORBIDDEN_PATTERNS = [
  { name: 'private key block', re: /-----BEGIN [A-Z ]*PRIVATE KEY-----/ },
  { name: 'GitHub token', re: /\b(ghp|gho|ghu|ghs|ghr)_[A-Za-z0-9]{20,}|\bgithub_pat_[A-Za-z0-9_]{20,}/ },
  { name: 'Anthropic/OpenAI style API key', re: /\bsk-[A-Za-z0-9_-]{16,}/ },
  { name: 'AWS access key', re: /\bAKIA[0-9A-Z]{16}\b/ },
  { name: 'Google API key', re: /\bAIza[0-9A-Za-z_-]{35}\b/ },
  { name: 'Slack token', re: /\bxox[abprs]-[A-Za-z0-9-]{10,}/ },
  { name: 'JWT', re: /\beyJ[A-Za-z0-9_-]{10,}\.[A-Za-z0-9_-]{10,}\.[A-Za-z0-9_-]{10,}/ },
  { name: 'credential assignment', re: /\b(password|passwd|secret|api[_-]?key|token)\s*[:=]\s*\S+/i },
  { name: 'non-https URL', re: /\bhttp:\/\//i },
  { name: 'local or private network host', re: /\b(localhost|127\.0\.0\.1|0\.0\.0\.0|10\.\d{1,3}\.\d{1,3}\.\d{1,3}|192\.168\.\d{1,3}\.\d{1,3}|172\.(1[6-9]|2\d|3[01])\.\d{1,3}\.\d{1,3})\b|\.(local|internal|corp|lan)\b/i },
  { name: 'local file path', re: /\b[A-Za-z]:[\\/]|file:\/\/|\/Users\/|\/home\// },
  { name: 'email address', re: /[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}/ },
  { name: 'phone number', re: /\b01[016789]-?\d{3,4}-?\d{4}\b/ },
];

const REPOSITORY_HOST = /^https:\/\/([A-Za-z0-9-]+\.)*(github\.com|githubusercontent\.com|gitlab\.com|bitbucket\.org)(\/|$)/i;

function typeOf(value) {
  if (value === null) return 'null';
  if (Array.isArray(value)) return 'array';
  if (Number.isInteger(value)) return 'integer';
  return typeof value;
}

function matchesType(value, type) {
  const actual = typeOf(value);
  if (type === 'number') return actual === 'number' || actual === 'integer';
  return actual === type;
}

function resolveRef(root, ref) {
  if (!ref.startsWith('#/')) throw new Error(`Unsupported $ref: ${ref}`);
  return ref.slice(2).split('/').reduce((node, key) => {
    if (node == null || !(key in node)) throw new Error(`Unresolvable $ref: ${ref}`);
    return node[key];
  }, root);
}

// Walks the whole schema up front so an unsupported keyword fails even when no data reaches it.
export function assertSupportedSchema(schema, path = '#') {
  if (schema === null || typeof schema !== 'object' || Array.isArray(schema)) return;
  for (const key of Object.keys(schema)) {
    if (!SUPPORTED_KEYWORDS.has(key)) throw new Error(`Unsupported schema keyword "${key}" at ${path}`);
  }
  for (const group of ['properties', '$defs']) {
    for (const [key, child] of Object.entries(schema[group] ?? {})) {
      assertSupportedSchema(child, `${path}/${group}/${key}`);
    }
  }
  assertSupportedSchema(schema.items, `${path}/items`);
  assertSupportedSchema(schema.additionalProperties, `${path}/additionalProperties`);
}

export function validateSchema(value, schema, root = schema, path = '$', errors = []) {
  if (schema === root && path === '$') assertSupportedSchema(schema);
  if (schema.$ref) validateSchema(value, resolveRef(root, schema.$ref), root, path, errors);

  if (schema.type !== undefined) {
    const types = Array.isArray(schema.type) ? schema.type : [schema.type];
    if (!types.some((t) => matchesType(value, t))) {
      errors.push(`${path}: expected ${types.join('|')}, got ${typeOf(value)}`);
      return errors;
    }
  }
  if ('const' in schema && value !== schema.const) {
    errors.push(`${path}: must be ${JSON.stringify(schema.const)}`);
  }
  if (schema.enum && !schema.enum.includes(value)) {
    errors.push(`${path}: must be one of ${schema.enum.join(', ')}`);
  }
  if (typeof value === 'string') {
    if (schema.minLength !== undefined && value.length < schema.minLength) {
      errors.push(`${path}: shorter than ${schema.minLength}`);
    }
    if (schema.pattern && !new RegExp(schema.pattern, 'u').test(value)) {
      errors.push(`${path}: does not match ${schema.pattern}`);
    }
  }
  if (typeOf(value) === 'object') {
    for (const key of schema.required ?? []) {
      if (!Object.hasOwn(value, key)) errors.push(`${path}: missing required "${key}"`);
    }
    const props = schema.properties ?? {};
    for (const [key, child] of Object.entries(value)) {
      if (Object.hasOwn(props, key)) {
        validateSchema(child, props[key], root, `${path}.${key}`, errors);
      } else if (schema.additionalProperties === false) {
        errors.push(`${path}: unknown property "${key}"`);
      }
    }
  }
  if (Array.isArray(value) && schema.items) {
    value.forEach((item, i) => validateSchema(item, schema.items, root, `${path}[${i}]`, errors));
  }
  return errors;
}

function* walkStrings(value, path) {
  if (typeof value === 'string') {
    yield [path, value];
  } else if (Array.isArray(value)) {
    for (let i = 0; i < value.length; i++) yield* walkStrings(value[i], `${path}[${i}]`);
  } else if (value && typeof value === 'object') {
    for (const [key, child] of Object.entries(value)) {
      // The schema pointer is repo-relative tooling metadata, not project content.
      if (path === '$' && key === '$schema') continue;
      yield* walkStrings(child, `${path}.${key}`);
    }
  }
}

export function validateContract(data) {
  const errors = [];
  const projects = Array.isArray(data?.projects) ? data.projects : [];
  const seenIds = new Map();
  const seenRepos = new Map();

  projects.forEach((p, i) => {
    const at = `$.projects[${i}]`;
    if (typeof p?.id === 'string') {
      if (seenIds.has(p.id)) errors.push(`${at}.id: duplicate id "${p.id}" (also ${seenIds.get(p.id)})`);
      else seenIds.set(p.id, at);
    }
    const links = p?.links ?? {};
    if (typeof links.repository === 'string') {
      const key = links.repository.toLowerCase().replace(/\/+$/, '');
      if (seenRepos.has(key)) errors.push(`${at}.links.repository: duplicate repository (also ${seenRepos.get(key)})`);
      else seenRepos.set(key, at);
    }
    if (p?.visibility === 'private') {
      if (links.repository != null) {
        errors.push(`${at}.links.repository: private projects must not expose a repository link`);
      }
      // A repository address in any other URL field would expose the private repository just the same.
      const otherUrls = [
        ['links.service', links.service],
        ['links.release', links.release],
        ...(Array.isArray(p.evidence) ? p.evidence.map((e, j) => [`evidence[${j}].url`, e?.url]) : []),
      ];
      for (const [field, url] of otherUrls) {
        if (typeof url === 'string' && REPOSITORY_HOST.test(url)) {
          errors.push(`${at}.${field}: private projects must not link to a repository host`);
        }
      }
    }
    if (p?.status === 'operating' && links.service == null) {
      errors.push(`${at}: status "operating" requires links.service`);
    }
    if (p?.status === 'released' && links.repository == null && links.release == null) {
      errors.push(`${at}: status "released" requires links.repository or links.release`);
    }
    const confirmed = p?.features?.confirmed ?? [];
    const planned = p?.features?.planned ?? [];
    for (const item of planned) {
      if (confirmed.includes(item)) errors.push(`${at}.features: "${item}" is both confirmed and planned`);
    }
  });

  for (const [path, text] of walkStrings(data, '$')) {
    for (const { name, re } of FORBIDDEN_PATTERNS) {
      if (re.test(text)) errors.push(`${path}: forbidden content (${name})`);
    }
  }
  return errors;
}

export function validate(data, schema) {
  return [...validateSchema(data, schema), ...validateContract(data)];
}

function main() {
  const repoRoot = resolve(dirname(fileURLToPath(import.meta.url)), '..');
  const dataPath = resolve(repoRoot, process.argv[2] ?? 'data/projects.json');
  const schemaPath = resolve(repoRoot, 'schema/projects.schema.json');

  const data = JSON.parse(readFileSync(dataPath, 'utf8'));
  const schema = JSON.parse(readFileSync(schemaPath, 'utf8'));
  const errors = validate(data, schema);

  if (errors.length > 0) {
    console.error(`Invalid project metadata (${errors.length} error(s)):`);
    for (const e of errors) console.error(`  - ${e}`);
    process.exit(1);
  }
  console.log(`OK: ${data.projects.length} project(s) valid.`);
}

if (import.meta.url === pathToFileURL(process.argv[1] ?? '').href) main();
