import { describe, expect, test } from '@rstest/core';

import { compatible, readPointer } from './contract';

describe('compatible', () => {
  test('same major loads; an older minor loads with a warning', () => {
    expect(compatible('1.2.0', '1.2.3')).toEqual({ ok: true });
    expect(compatible('1.2.0', '1.5.0')).toEqual({ ok: true });
    expect(compatible('1.2.0', '1.1.0')).toMatchObject({ ok: true, warning: expect.any(String) });
  });

  test('another major or an unreadable version falls back', () => {
    expect(compatible('1.0.0', '2.0.0')).toMatchObject({ ok: false });
    expect(compatible('1.0.0', 'latest')).toMatchObject({ ok: false });
  });
});

describe('readPointer', () => {
  const pointer = { release: '0.1.0', contract: '1.0.0', manifest: '/v0.1.0/mf-manifest.json', sha256: 'abc' };

  test('a complete pointer is read', () => {
    expect(readPointer(JSON.stringify(pointer))).toEqual(pointer);
  });

  test('an HTML page served with status 200 is not a pointer', () => {
    expect(readPointer('<!doctype html><title>404</title>')).toBeNull();
  });

  test('broken JSON or a missing field is not a pointer', () => {
    expect(readPointer('{"release": ')).toBeNull();
    expect(readPointer(JSON.stringify({ ...pointer, sha256: '' }))).toBeNull();
  });
});
