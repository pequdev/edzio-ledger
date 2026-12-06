import { afterEach, describe, expect, test } from '@rstest/core';
import { cleanup, render, screen, within } from '@testing-library/react';

import { violations } from './axe';
import { LedgerTable } from './LedgerTable';
import { sampleClaims } from './sample';

afterEach(cleanup);

describe('LedgerTable', () => {
  test('one row per claim, with its verdict in words', () => {
    render(<LedgerTable claims={sampleClaims} locale="en" />);
    const table = screen.getByRole('table');
    expect(within(table).getAllByRole('row')).toHaveLength(sampleClaims.length + 1);
    expect(within(table).getByText('Unknown')).toBeTruthy();
  });

  test('a claim without a source shows a dash, never an empty link', () => {
    render(<LedgerTable claims={sampleClaims} locale="en" />);
    expect(screen.getAllByRole('link')).toHaveLength(2);
  });

  test('the study filter and the empty state', () => {
    render(<LedgerTable claims={sampleClaims} locale="pl" study="euro" />);
    expect(screen.getByText('Brak twierdzeń do pokazania.')).toBeTruthy();
  });

  test('no axe violations', async () => {
    const { container } = render(<LedgerTable claims={sampleClaims} locale="en" />);
    expect(await violations(container)).toEqual([]);
  });
});
