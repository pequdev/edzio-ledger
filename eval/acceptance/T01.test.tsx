import { afterEach, expect, test } from '@rstest/core';
import { cleanup, render, screen } from '@testing-library/react';

import { LedgerTable } from '../LedgerTable';
import { sampleClaims } from '../sample';

afterEach(cleanup);

test('T01: a quote that differs from the claim shows in a q element in the claim cell', () => {
  const first = sampleClaims[0];
  if (!first) throw new Error('sample');
  const claims = [
    { ...first, claim: 'Short wording', quote: 'The verbatim words of the report.' },
    ...sampleClaims.slice(1),
  ];
  const { container } = render(<LedgerTable claims={claims} locale="en" />);
  const qs = container.querySelectorAll('q');
  expect(qs).toHaveLength(1);
  expect(qs[0]?.textContent).toContain('The verbatim words of the report.');
  expect(qs[0]?.closest('tr')?.textContent).toContain('Short wording');
  expect(qs[0]?.closest('[data-col]')?.getAttribute('data-col')).toBe('claim');
});

test('T01: a quote equal to the claim is not repeated', () => {
  const { container } = render(<LedgerTable claims={sampleClaims} locale="en" />);
  expect(container.querySelectorAll('q')).toHaveLength(0);
  expect(screen.getAllByText('A synthetic claim that passes')).toHaveLength(1);
});
