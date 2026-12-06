import { afterEach, expect, test } from '@rstest/core';
import { cleanup, render, screen, within } from '@testing-library/react';
import type { ComponentProps } from 'react';

import { LedgerTable } from '../LedgerTable';
import { sampleClaims } from '../sample';

afterEach(cleanup);
type Props = ComponentProps<typeof LedgerTable> & { compact?: boolean };
const Table = LedgerTable as (p: Props) => ReturnType<typeof LedgerTable>;

test('T09: compact hides Check and Source', () => {
  const { container } = render(<Table claims={sampleClaims} locale="en" compact />);
  const table = screen.getByRole('table');
  expect(within(table).getAllByRole('columnheader')).toHaveLength(4);
  expect(screen.queryByRole('button', { name: 'Sort by Check' })).toBeNull();
  expect(screen.queryByRole('button', { name: 'Sort by Source' })).toBeNull();
  expect(container.querySelectorAll('tbody [data-col="check"], tbody [data-col="source"]')).toHaveLength(0);
  expect(screen.queryAllByRole('link')).toHaveLength(0);
  expect(within(table).getAllByRole('row')).toHaveLength(4);
});

test('T09: without compact, all six columns', () => {
  render(<Table claims={sampleClaims} locale="en" />);
  expect(within(screen.getByRole('table')).getAllByRole('columnheader')).toHaveLength(6);
});
