// src/sample.ts: synthetic claims for the development page and the tests. Not research data: the real public set
// comes from EDZIO's export (BRO-239).
import type { PublicClaim } from './types';

export const sampleClaims: PublicClaim[] = [
  {
    id: 'sample-pass',
    study: 's3',
    check: 'sample',
    claim: 'A synthetic claim that passes',
    value: 1,
    unit: null,
    source: { url: 'https://example.com/a', captured: '2026-12-04T12:00:00Z' },
    verdict: 'PASS',
  },
  {
    id: 'sample-fail',
    study: 'zalando',
    check: 'sample',
    claim: 'A synthetic claim that fails',
    value: 0,
    unit: null,
    source: { url: 'https://example.com/b', captured: '2026-12-04T12:00:00Z' },
    verdict: 'FAIL',
  },
  {
    id: 'sample-unknown',
    study: 'tickmill',
    check: 'sample',
    claim: 'A synthetic claim without its input',
    value: null,
    unit: null,
    source: { url: null, captured: '2026-12-05T12:00:00Z' },
    verdict: 'UNKNOWN',
  },
];
