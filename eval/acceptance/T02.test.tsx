import { afterEach, expect, test } from '@rstest/core';
import { cleanup, fireEvent, render, screen, within } from '@testing-library/react';

import { LedgerTable } from '../LedgerTable';
import { sampleClaims } from '../sample';

afterEach(cleanup);
const rows = () => within(screen.getByRole('table')).getAllByRole('row').slice(1);

test('T02: search keeps matching claims, ignores case, combines, counts and clears', () => {
  render(<LedgerTable claims={sampleClaims} locale="en" />);
  const search = screen.getByLabelText('Search') as HTMLInputElement;
  fireEvent.change(search, { target: { value: 'FAILS' } });
  expect(rows()).toHaveLength(1);
  expect(screen.getByText('Showing 1 of 3 claims')).toBeTruthy();
  fireEvent.change(search, { target: { value: 'synthetic' } });
  expect(rows()).toHaveLength(3);
  fireEvent.change(screen.getByLabelText('Study', { selector: 'select' }), { target: { value: 'tickmill' } });
  expect(rows()).toHaveLength(1);
  fireEvent.click(screen.getByRole('button', { name: 'Clear filters' }));
  expect(rows()).toHaveLength(3);
  expect((screen.getByLabelText('Search') as HTMLInputElement).value).toBe('');
});

test('T02: the Polish label', () => {
  render(<LedgerTable claims={sampleClaims} locale="pl" />);
  expect(screen.getByLabelText('Szukaj')).toBeTruthy();
});
