// The evidence manifest contract (BRO-311, contract 1.5.0): contract/evidence-manifest.schema.json is a verbatim copy
// of EDZIO's schema, pinned by commit and sha256 in contract/evidence-source.json; the real manifest in evidence/
// passes it, every open entry's file exists with the hash the manifest gives, and no held entry exposes a path.
import { createHash } from 'node:crypto';
import { existsSync, readFileSync } from 'node:fs';
import { describe, expect, test } from '@rstest/core';
import Ajv from 'ajv';
import schema from '../contract/evidence-manifest.schema.json';
import source from '../contract/evidence-source.json';
import manifest from '../evidence/manifest.json';
import type { EvidenceManifest } from './types';

const sha = (b: Buffer | string) => createHash('sha256').update(b).digest('hex');

describe('evidence manifest contract', () => {
  test('the schema copy is the pinned one', () => {
    expect(sha(readFileSync('contract/evidence-manifest.schema.json'))).toBe(source.sha256);
  });

  test('the real manifest passes the schema', () => {
    const validate = new Ajv({ allErrors: true, strict: false, allowUnionTypes: true }).compile(schema);
    expect(validate(manifest) ? [] : validate.errors).toEqual([]);
  });

  test('every open file is here with its hash; held entries carry no path', () => {
    const m = manifest as EvidenceManifest;
    for (const e of m.entries) {
      if (e.tier === 'open') {
        expect(e.path && existsSync(e.path)).toBe(true);
        expect(sha(readFileSync(e.path as string))).toBe(e.sha256);
      } else {
        expect(e.path).toBeUndefined();
        expect(e.reason?.length).toBeGreaterThan(2);
      }
    }
  });
});
