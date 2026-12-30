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
import type { EvidenceEntry, EvidenceManifest } from './types';

const sha = (b: Buffer | string) => createHash('sha256').update(b).digest('hex');

const isEmpty = (v: unknown): boolean =>
  v == null || (typeof v === 'string' && !v.trim()) || (typeof v === 'object' && Object.keys(v as object).length === 0);

// RFC 4180: quoted cells may hold commas, line breaks and doubled quotes
function csvRows(text: string): string[][] {
  const rows: string[][] = [[]];
  for (const m of text.matchAll(/("(?:[^"]|"")*"|[^",\r\n]*)(,|\r?\n|$)/g)) {
    const [, cell = '', end = ''] = m;
    rows[rows.length - 1]?.push(cell.startsWith('"') ? cell.slice(1, -1).replace(/""/g, '"') : cell);
    if (end.includes('\n')) rows.push([]);
    if (!end) break;
  }
  return rows.filter((r) => r.length > 1 || r[0]);
}

function lists(o: unknown, name = ''): [string, Record<string, unknown>[]][] {
  if (Array.isArray(o)) {
    const rows = o.length > 1 && o.every((x) => x && typeof x === 'object' && !Array.isArray(x));
    return rows ? [[name, o as Record<string, unknown>[]]] : [];
  }
  return o && typeof o === 'object' ? Object.entries(o).flatMap(([k, v]) => lists(v, k)) : [];
}

function gaps(path: string): Pick<EvidenceEntry, 'content' | 'empty_fields'> {
  const none = { content: undefined, empty_fields: undefined };
  if (/\.txt$/.test(path)) {
    const counted = /^\[\d+ words, sha256 [0-9a-f]{64}\]\s*$/.test(readFileSync(path, 'utf8'));
    return { ...none, content: counted ? 'word-count' : undefined };
  }
  if (path.endsWith('.csv')) {
    const [head = [], ...rows] = csvRows(readFileSync(path, 'utf8'));
    const empty = head.filter((_, i) => rows.every((r) => isEmpty(r[i])));
    return {
      content: empty.length > 0 && head.length - empty.length <= 2 ? 'blank' : undefined,
      empty_fields: empty.length ? empty : undefined,
    };
  }
  if (!path.endsWith('.json')) return none;
  const empty = lists(JSON.parse(readFileSync(path, 'utf8'))).flatMap(([name, items]) =>
    [...new Set(items.flatMap((x) => Object.keys(x)))]
      .filter((k) => items.every((x) => isEmpty(x[k])))
      .map((k) => (name && name !== 'items' ? `${name}.${k}` : k)),
  );
  return { ...none, empty_fields: empty.length ? [...new Set(empty)] : undefined };
}

describe('evidence manifest contract', () => {
  test('the schema copy is the pinned one', () => {
    expect(sha(readFileSync('contract/evidence-manifest.schema.json'))).toBe(source.sha256);
  });

  test('the real manifest passes the schema', () => {
    const validate = new Ajv({ allErrors: true, strict: false, allowUnionTypes: true }).compile(schema);
    expect(validate(manifest) ? [] : validate.errors).toEqual([]);
  });

  // The same rules as bro's tools/edzio/evidence-export.py `gaps`: a file with empty columns can't be released unnoted
  test('the manifest says what is empty in every open file', () => {
    for (const e of (manifest as EvidenceManifest).entries.filter((x) => x.tier === 'open')) {
      expect({ id: e.id, content: e.content, empty_fields: e.empty_fields }).toEqual({
        id: e.id,
        ...gaps(e.path as string),
      });
    }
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
