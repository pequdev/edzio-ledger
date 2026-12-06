import { afterEach, expect, rs, test } from '@rstest/core';
import { cleanup, render, screen, within } from '@testing-library/react';

import { LedgerTable } from '../LedgerTable';
import { sampleClaims } from '../sample';

afterEach(cleanup);

test('T07: an invalid source URL renders as text, the table survives, one error event', () => {
  const first = sampleClaims[0];
  if (!first) throw new Error('sample');
  const claims = [{ ...first, source: { ...first.source, url: 'not a url' } }, ...sampleClaims.slice(1)];
  const onEvent = rs.fn();
  render(<LedgerTable claims={claims} locale="en" onEvent={onEvent} />);
  expect(within(screen.getByRole('table')).getAllByRole('row')).toHaveLength(4);
  expect(screen.getByText('not a url')).toBeTruthy();
  expect(screen.getAllByRole('link')).toHaveLength(1);
  const errors = onEvent.mock.calls.filter((c) => (c[0] as { type: string }).type === 'error');
  expect(errors).toHaveLength(1);
  expect(typeof (errors[0]?.[0] as { message?: unknown } | undefined)?.message).toBe('string');
});
