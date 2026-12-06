// src/sample.ts: synthetic claims for the development page and the tests. Not research data: the real public set
// comes from EDZIO's export (BRO-239).
import type { PublicClaim } from './types';

export const sampleClaims: PublicClaim[] = [
  {
    id: 'sample-pass',
    study: 's3',
    check: 'sample',
    claim: 'A synthetic claim that passes',
    quote: 'A synthetic claim that passes',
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
    quote: 'A synthetic claim that fails',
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
    quote: 'A synthetic claim without its input',
    value: null,
    unit: null,
    source: { url: null, captured: '2026-12-05T12:00:00Z' },
    verdict: 'UNKNOWN',
  },
];

// `n` synthetic claims for the virtualisation tests: ids are stable, studies and verdicts cycle.
export function manyClaims(n: number): PublicClaim[] {
  const studies = ['s3', 'zalando', 'tickmill', 'euro'] as const;
  const verdicts = ['PASS', 'FAIL', 'UNKNOWN'] as const;
  return Array.from({ length: n }, (_, i) => ({
    id: `sample-${i}`,
    study: studies[i % studies.length] ?? 's3',
    check: `check-${i % 7}`,
    claim: `Synthetic claim ${i}`,
    quote: `Synthetic claim ${i}`,
    value: i,
    unit: null,
    source: { url: `https://example.com/${i}`, captured: '2026-12-04T12:00:00Z' },
    verdict: verdicts[i % verdicts.length] ?? 'UNKNOWN',
  }));
}
