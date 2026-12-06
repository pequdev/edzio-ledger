import { expect, test } from '@rstest/core';

import * as contract from '../contract';

test('T05: pointerUrl', () => {
  const pointerUrl = (contract as unknown as { pointerUrl: (b: string, c: string) => string }).pointerUrl;
  expect(pointerUrl('https://x.dev/ledger', '1.4.2')).toBe('https://x.dev/ledger/contract-1.json');
  expect(pointerUrl('https://x.dev/ledger/', '1.4.2')).toBe('https://x.dev/ledger/contract-1.json');
  expect(pointerUrl('https://pequdev.github.io/edzio-ledger/', '2.0.0')).toBe(
    'https://pequdev.github.io/edzio-ledger/contract-2.json',
  );
  expect(() => pointerUrl('https://x.dev/', 'latest')).toThrow(Error);
  expect(() => pointerUrl('https://x.dev/', '1.2')).toThrow(Error);
});
