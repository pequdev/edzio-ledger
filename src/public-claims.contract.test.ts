// The contract between EDZIO's export and this remote (BRO-239, RFC-001 §5 and §7). ajv is EDZIO's own second
// validator (its contract tests compare Python's jsonschema with ajv); here it checks the real export in fixtures/
// against the schema the types are generated from. tsc checks the same fixtures against the generated types
// (src/generated/fixtures.ts) and that the generated record is a PublicClaim.
import { readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, test } from '@rstest/core';
import Ajv from 'ajv';

import schema from '../contract/public-claims.schema.json';
import pkg from '../package.json';
import { compatible, readPointer } from './contract';
import * as typed from './generated/fixtures';
import type { PublicClaimRecord, PublicClaimSet } from './generated/public-claims';
import { pointerFile, pointerFor } from './pointer';
import type { PublicClaim } from './types';

const ajv = new Ajv({ allErrors: true, strict: true, allowUnionTypes: true });
const validate = ajv.compile<PublicClaimSet>(schema);
const dir = 'fixtures/public-claims';
const fixtures = readdirSync(dir)
  .filter((f) => f.endsWith('.json'))
  .map((f) => ({ file: f, data: JSON.parse(readFileSync(join(dir, f), 'utf8')) as unknown }));
const errors = () => (validate.errors ?? []).map((e) => `${e.instancePath} ${e.message}`);

// Compile-time half: every generated record, with `study` narrowed, is a PublicClaim the table accepts.
const asClaim = (r: PublicClaimRecord & { study: PublicClaim['study'] }): PublicClaim => r;

describe('public claims contract', () => {
  test('the real export is in fixtures, one file per public study', () => {
    expect(fixtures.map((f) => f.file).sort()).toEqual([
      '1global.json',
      'euro.json',
      'fan-commerce.json',
      'federation.json',
      'piernikowski-method.json',
      's3.json',
      'tickmill.json',
      'zalando.json',
    ]);
    expect(Object.keys(typed).sort()).toEqual([
      '_1global',
      'euro',
      'fanCommerce',
      'federation',
      'piernikowskiMethod',
      's3',
      'tickmill',
      'zalando',
    ]);
  });

  test.each(fixtures)('$file is valid against EDZIO’s schema (ajv)', ({ data }) => {
    expect(validate(data) ? [] : errors()).toEqual([]);
  });

  test('ajv refuses what the schema refuses', () => {
    const [first] = fixtures;
    const set = structuredClone(first?.data) as PublicClaimSet;
    const item = set.items[0];
    if (!item) throw new Error('a fixture without items');
    const { quote: _, ...noQuote } = item;
    expect(validate({ ...set, items: [{ ...item, verdict: 'MAYBE' }] })).toBe(false);
    expect(validate({ ...set, items: [noQuote] })).toBe(false);
    expect(validate({ ...set, items: [{ ...item, extra: 1 }] })).toBe(false);
  });

  test('every exported claim carries a quote and a study the remote has words for', () => {
    const studies: string[] = [
      'euro',
      's3',
      'zalando',
      'tickmill',
      'federation',
      '1global',
      'piernikowski-method',
      'fan-commerce',
    ] satisfies PublicClaim['study'][];
    for (const set of Object.values(typed)) {
      for (const item of set.items) {
        expect(studies).toContain(item.study);
        expect(item.quote.length).toBeGreaterThan(0);
        expect(asClaim({ ...item, study: item.study as PublicClaim['study'] }).id).toBe(item.id);
      }
    }
  });
});

describe('pointer contract', () => {
  const pointer = pointerFor(pkg, new TextEncoder().encode('{"metaData":{}}'));

  test('the pointer a release writes carries the package’s contract and version', () => {
    expect(pointer.contract).toBe(pkg.contract);
    expect(pointer.release).toBe(pkg.version);
    expect(pointer.manifest).toBe(`v${pkg.version}/mf-manifest.json`);
    expect(pointerFile(pkg.contract)).toBe(`contract-${pkg.contract.split('.')[0]}.json`);
  });

  test('a host of the package’s contract reads it and may load it', () => {
    expect(readPointer(JSON.stringify(pointer))).toEqual(pointer);
    expect(compatible(pkg.contract, pointer.contract)).toEqual({ ok: true });
  });
});
