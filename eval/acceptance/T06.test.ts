import { expect, test } from '@rstest/core';

import { readPointer } from '../contract';

const base = { release: '0.2.0', contract: '1.1.0', manifest: 'v0.2.0/mf-manifest.json' };
const hex = 'a51e8ffd606ae9efec328f69c0b8b52f574064b6a91b354fd27747e18dd929ec';

test('T06: sha256 must be 64 lowercase hex characters', () => {
  expect(readPointer(JSON.stringify({ ...base, sha256: hex }))).not.toBeNull();
  expect(readPointer(JSON.stringify({ ...base, sha256: 'abc' }))).toBeNull();
  expect(readPointer(JSON.stringify({ ...base, sha256: hex.toUpperCase() }))).toBeNull();
  expect(readPointer(JSON.stringify({ ...base, sha256: `${hex}0` }))).toBeNull();
  expect(readPointer(JSON.stringify({ ...base, sha256: hex.replace('a', 'g') }))).toBeNull();
});
