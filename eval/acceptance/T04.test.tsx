import { afterEach, expect, rs, test } from '@rstest/core';
import { cleanup, fireEvent, render, screen } from '@testing-library/react';

import { LedgerTable } from '../LedgerTable';
import { sampleClaims } from '../sample';

afterEach(cleanup);

test('T04: sorted events through asc, desc and removal', () => {
  const onEvent = rs.fn();
  render(<LedgerTable claims={sampleClaims} locale="en" onEvent={onEvent} />);
  const button = screen.getByRole('button', { name: 'Sort by Claim' });
  fireEvent.click(button);
  expect(onEvent).toHaveBeenLastCalledWith({ type: 'sorted', column: 'claim', direction: 'asc' });
  fireEvent.click(button);
  expect(onEvent).toHaveBeenLastCalledWith({ type: 'sorted', column: 'claim', direction: 'desc' });
  fireEvent.click(button);
  expect(onEvent).toHaveBeenLastCalledWith({ type: 'sorted', column: 'claim', direction: null });
  expect(onEvent.mock.calls.filter((c) => (c[0] as { type: string }).type === 'sorted')).toHaveLength(3);
});
