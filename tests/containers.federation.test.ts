// tests/containers.federation.test.ts: the two built containers keep RFC-001's promises: names, exposes, and who
// owns React. Reads dist/ after `bun run build`.
import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

import { describe, expect, test } from '@rstest/core';

interface Manifest {
  id: string;
  name: string;
  exposes: { name: string }[];
  shared: { name: string; version: string; singleton: boolean; requiredVersion?: string }[];
}

const read = (dir: string): Manifest => JSON.parse(readFileSync(join(dir, 'mf-manifest.json'), 'utf8'));
const scripts = (dir: string): string[] =>
  readdirSync(dir, { recursive: true, encoding: 'utf8' })
    .filter((f) => f.endsWith('.js'))
    .map((f) => readFileSync(join(dir, f), 'utf8'));
// A React DOM renderer bundle defines createRoot; a container that only consumes React must not carry one.
const carriesReactDom = (dir: string, skip: string[] = []) =>
  readdirSync(dir, { recursive: true, encoding: 'utf8' })
    .filter((f) => f.endsWith('.js') && !skip.some((s) => f.startsWith(s)))
    .some((f) => readFileSync(join(dir, f), 'utf8').includes('createRoot'));

describe.skipIf(!existsSync('dist/react-19/mf-manifest.json'))('built containers', () => {
  test('edzio_ledger: ./mount and ./types, nothing shared, its own React', () => {
    const m = read('dist');
    expect(m.name).toBe('edzio_ledger');
    expect(m.exposes.map((e) => e.name).sort()).toEqual(['mount', 'types']);
    expect(m.shared).toEqual([]);
    expect(carriesReactDom('dist', ['react-19'])).toBe(true);
  });

  test('edzio_ledger_react19: ./LedgerTable, ./EvidenceLog and ./types, React consumed from the host as a singleton', () => {
    const m = read('dist/react-19');
    expect(m.name).toBe('edzio_ledger_react19');
    expect(m.exposes.map((e) => e.name).sort()).toEqual(['EvidenceLog', 'LedgerTable', 'types']);
    const react = m.shared.filter((s) => s.name.startsWith('react'));
    expect(react.length).toBeGreaterThan(0);
    for (const s of react) {
      expect(s.singleton).toBe(true);
      expect(s.requiredVersion).toBe('^19.3.0');
    }
    // The only other shared library: lent and borrowed at 2.x, never a singleton, so a 1.x host copy is refused.
    expect(m.shared.filter((s) => !s.name.startsWith('react'))).toEqual([
      expect.objectContaining({ name: 'ledger-format', version: '2.0.0', requiredVersion: '^2.0.0', singleton: false }),
    ]);
    expect(carriesReactDom('dist/react-19')).toBe(false);
    expect(scripts('dist/react-19').length).toBeGreaterThan(0);
  });
});

describe.skipIf(!existsSync('dist/react-19/mf-manifest.json'))('bundles', () => {
  test('every script is ASCII, so text survives a host page in any charset', () => {
    // biome-ignore lint/suspicious/noControlCharactersInRegex: the range is the point
    const nonAscii = /[^\x00-\x7F]/;
    expect([...scripts('dist'), ...scripts('dist/react-19')].filter((s) => nonAscii.test(s))).toEqual([]);
  });
});
