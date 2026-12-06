import { expect, test } from '@rstest/core';

import type { PublicClaim } from './types';

// Contract 1.x: a claim in the 1.0 shape (no `quote`) is still a valid PublicClaim. tsc checks this file.
const v1_0: PublicClaim = {
  id: 's3:example',
  study: 's3',
  check: 'example',
  claim: 'A claim in the 1.0 shape',
  value: 1,
  unit: null,
  source: { url: null, captured: '2026-12-04T12:00:00Z' },
  verdict: 'UNKNOWN',
};

test('a 1.0-shaped claim is a valid 1.x PublicClaim', () => {
  expect(v1_0.quote).toBeUndefined();
});
