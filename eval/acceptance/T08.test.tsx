import { afterEach, expect, test } from '@rstest/core';
import { cleanup, render, screen, within } from '@testing-library/react';

import { violations } from '../axe';
import { LedgerTable } from '../LedgerTable';
import { sampleClaims } from '../sample';
import { strings } from '../strings';
import type { Locale } from '../types';

afterEach(cleanup);

test('T08: German interface, dates and evidence words', async () => {
  const de = 'de' as Locale;
  const { container } = render(<LedgerTable claims={sampleClaims} locale={de} />);
  expect(container.querySelector('.edzio-ledger')?.getAttribute('lang')).toBe('de');
  const table = screen.getByRole('table');
  expect(within(table).getAllByText(/Dez/).length).toBeGreaterThan(0);
  const s = (strings as unknown as Record<string, typeof strings.en>).de;
  if (!s) throw new Error('no de strings');
  for (const key of Object.keys(strings.en) as (keyof typeof strings.en)[]) {
    expect(typeof s[key]).toBe(typeof strings.en[key]);
  }
  expect(s.verdicts.PASS).not.toBe(strings.en.verdicts.PASS);
  expect(s.caption).not.toBe(strings.en.caption);
  expect(within(table).getByText(s.verdicts.PASS)).toBeTruthy();
  expect(await violations(container)).toEqual([]);
});
