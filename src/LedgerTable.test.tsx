import { afterEach, describe, expect, rs, test } from '@rstest/core';
import { cleanup, fireEvent, render, screen, within } from '@testing-library/react';

import s3 from '../fixtures/public-claims/s3.json';
import tickmill from '../fixtures/public-claims/tickmill.json';
import zalando from '../fixtures/public-claims/zalando.json';
import { violations } from './axe';
import { LedgerTable, VIRTUALISE_FROM } from './LedgerTable';
import { manyClaims, sampleClaims } from './sample';
import type { PublicClaim } from './types';

afterEach(() => {
  cleanup();
  rs.restoreAllMocks();
});

// The real public export (pequdev/edzio export-public): 25 + 17 + 1 claims, every one backed by its source.
const published = [...s3.items, ...tickmill.items, ...zalando.items] as PublicClaim[];
const bodyRows = () => within(screen.getByRole('table')).getAllByRole('row').slice(1);

describe('LedgerTable', () => {
  test('one row per claim, with its evidence in words', () => {
    render(<LedgerTable claims={sampleClaims} locale="en" />);
    expect(bodyRows()).toHaveLength(sampleClaims.length);
    expect(screen.getByRole('columnheader', { name: /Evidence/ })).toBeTruthy();
    for (const word of ['Backed', 'Contradicted', 'No source']) {
      expect(within(screen.getByRole('table')).getByText(word)).toBeTruthy();
    }
    expect(screen.getByText('Showing 3 of 3 claims')).toBeTruthy();
  });

  test('the published claims: 43 claims in 37 rows (one per wording), all backed, every source on pequ.dev', () => {
    render(<LedgerTable claims={published} locale="en" />);
    expect(bodyRows()).toHaveLength(37);
    expect(screen.getByText('Showing 43 of 43 claims')).toBeTruthy();
    expect(within(screen.getByRole('table')).getAllByText('Backed')).toHaveLength(37);
    const hosts = new Set(screen.getAllByRole('link').map((a) => new URL(a.getAttribute('href') ?? '').hostname));
    expect([...hosts]).toEqual(['pequ.dev']);
  });

  test('a claim without a source says so in words, never an empty link', () => {
    render(<LedgerTable claims={sampleClaims} locale="en" />);
    expect(screen.getAllByRole('link')).toHaveLength(2);
    expect(screen.getByText('none')).toBeTruthy();
  });

  test('capture dates in the reader’s locale, the machine date in datetime', () => {
    render(<LedgerTable claims={sampleClaims} locale="pl" />);
    const time = screen.getAllByText(/2026/)[0];
    expect(time?.tagName).toBe('TIME');
    expect(time?.getAttribute('datetime')).toBe('2026-12-04T12:00:00Z');
    expect(time?.textContent).toMatch(/gru/);
  });

  test('filters by evidence, reports it, counts the options, and clears', () => {
    const onEvent = rs.fn();
    render(<LedgerTable claims={sampleClaims} locale="en" onEvent={onEvent} />);
    const evidence = screen.getByLabelText('Evidence');
    expect(within(evidence).getByRole('option', { name: 'Contradicted (1)' })).toBeTruthy();
    fireEvent.change(evidence, { target: { value: 'FAIL' } });
    expect(bodyRows()).toHaveLength(1);
    expect(onEvent).toHaveBeenLastCalledWith({ type: 'filtered', verdict: 'FAIL', shown: 1 });
    fireEvent.click(screen.getByRole('button', { name: 'Clear filters' }));
    expect(bodyRows()).toHaveLength(3);
    expect(onEvent).toHaveBeenLastCalledWith({ type: 'filtered', shown: 3 });
  });

  test('filter options follow the other filters, so no combination comes up empty', () => {
    render(<LedgerTable claims={sampleClaims} locale="en" />);
    fireEvent.change(screen.getByLabelText('Study'), { target: { value: 's3' } });
    const options = within(screen.getByLabelText('Evidence')).getAllByRole('option');
    expect(options.map((o) => o.textContent)).toEqual(['All', 'Backed (1)']);
    expect(bodyRows()).toHaveLength(1);
  });

  test('a study fixed by the host hides the study filter and wins', () => {
    render(<LedgerTable claims={published} locale="en" study="tickmill" />);
    expect(screen.queryByLabelText('Study')).toBeNull();
    expect(bodyRows()).toHaveLength(15);
    expect(screen.getByText('Showing 17 of 17 claims')).toBeTruthy();
    expect(screen.getByText('Showing 17 of 17 claims')).toBeTruthy();
  });

  test('a fixed study with nothing to show (Polish)', () => {
    render(<LedgerTable claims={sampleClaims} locale="pl" study="euro" />);
    expect(screen.getByText('Żadne twierdzenie nie pasuje do tych filtrów.')).toBeTruthy();
  });

  test('sorting: a button per column, aria-sort on the header', () => {
    render(<LedgerTable claims={sampleClaims} locale="en" />);
    const header = screen.getByRole('columnheader', { name: /Evidence/ });
    const button = within(header).getByRole('button', { name: 'Sort by Evidence' });
    expect(header.getAttribute('aria-sort')).toBeNull();
    fireEvent.click(button);
    expect(header.getAttribute('aria-sort')).toBe('ascending');
    expect(bodyRows().map((r) => r.getAttribute('data-index'))).toEqual(['0', '1', '2']);
    expect(within(bodyRows()[0] as HTMLElement).getByText('Backed')).toBeTruthy();
    fireEvent.click(button);
    expect(header.getAttribute('aria-sort')).toBe('descending');
    expect(within(bodyRows()[0] as HTMLElement).getByText('No source')).toBeTruthy();
  });

  test('loading, error and empty states', () => {
    const { rerender } = render(<LedgerTable claims={[]} locale="en" status="loading" />);
    expect(screen.getByRole('status').textContent).toBe('Loading claims…');
    rerender(<LedgerTable claims={[]} locale="en" status="error" />);
    expect(screen.getByRole('alert').textContent).toBe('The claims could not be loaded.');
    rerender(<LedgerTable claims={[]} locale="en" />);
    expect(screen.getByText('No claims to show.')).toBeTruthy();
  });

  test(`virtualises from ${VIRTUALISE_FROM} rows: a focusable region, a slice of rows, the full row count`, () => {
    // happy-dom has no layout: give the scroll region the size a browser would.
    rs.spyOn(HTMLElement.prototype, 'clientHeight', 'get').mockReturnValue(640);
    rs.spyOn(HTMLElement.prototype, 'clientWidth', 'get').mockReturnValue(1024);
    rs.spyOn(HTMLElement.prototype, 'offsetHeight', 'get').mockReturnValue(56);
    render(<LedgerTable claims={manyClaims(1000)} locale="en" />);
    const region = screen.getByRole('region', { name: 'Claims, scrollable' });
    expect(region.getAttribute('tabindex')).toBe('0');
    const table = within(region).getByRole('table');
    expect(table.getAttribute('aria-rowcount')).toBe('1001');
    const rendered = table.querySelectorAll('tbody tr:not(.edzio-ledger__spacer)');
    expect(rendered.length).toBeGreaterThan(0);
    expect(rendered.length).toBeLessThan(60);
    expect(rendered[0]?.getAttribute('aria-rowindex')).toBe('2');
  });

  test('below the threshold every row is in the DOM', () => {
    render(<LedgerTable claims={manyClaims(VIRTUALISE_FROM - 1)} locale="en" />);
    expect(screen.queryByRole('region')).toBeNull();
    expect(bodyRows()).toHaveLength(VIRTUALISE_FROM - 1);
  });

  test('no axe violations: table, filtered, Polish, virtualised, states', async () => {
    const cases = [
      <LedgerTable key="en" claims={published} locale="en" />,
      <LedgerTable key="pl" claims={sampleClaims} locale="pl" study="s3" />,
      <LedgerTable key="virtual" claims={manyClaims(500)} locale="en" />,
      <LedgerTable key="loading" claims={[]} locale="pl" status="loading" />,
      <LedgerTable key="error" claims={[]} locale="en" status="error" />,
    ];
    for (const ui of cases) {
      const { container, unmount } = render(ui);
      expect(await violations(container)).toEqual([]);
      unmount();
    }
  });

  test('one sentence stating several values is one row with every check, and a check filter finds it', () => {
    const base = { study: 's3' as const, unit: null, verdict: 'PASS' as const, quote: 'Two numbers: 18 and 12.' };
    const claims: PublicClaim[] = [
      {
        ...base,
        id: 's3:a',
        check: 'pages',
        claim: 'Two numbers: 18 and 12.',
        value: 18,
        source: { url: 'https://pequ.dev/p/', captured: '2026-12-04T12:00:00Z' },
        record: 'https://github.com/pequdev/edzio-ledger/blob/v0.2.0/fixtures/public-claims/s3.json#L12',
      },
      {
        ...base,
        id: 's3:b',
        check: 'market',
        claim: 'Two numbers: 18 and 12.',
        value: 12,
        source: { url: 'https://pequ.dev/p/', captured: '2026-12-04T12:00:00Z' },
        record: 'https://github.com/pequdev/edzio-ledger/blob/v0.2.0/fixtures/public-claims/s3.json#L40',
      },
    ];
    render(<LedgerTable claims={claims} locale="en" />);
    expect(bodyRows()).toHaveLength(1);
    expect(screen.getByText('pages, market')).toBeTruthy();
    expect(screen.getByText('Showing 2 of 2 claims')).toBeTruthy();
    const links = screen.getAllByRole('link');
    expect(links.map((a) => a.getAttribute('aria-label'))).toEqual(['s3.json, line 12', 's3.json, line 40']);
    expect(links[1]?.getAttribute('href')).toMatch(/s3\.json#L40$/);
    // Option counts come from TanStack's faceting, one value per claim in the row
    const checks = within(screen.getByLabelText('Check'))
      .getAllByRole('option')
      .map((o) => o.textContent);
    expect(checks).toEqual(['All', 'market (1)', 'pages (1)']);
    expect(within(screen.getByLabelText('Evidence')).getByRole('option', { name: 'Backed (2)' })).toBeTruthy();
    fireEvent.change(screen.getByLabelText('Check'), { target: { value: 'market' } });
    expect(bodyRows()).toHaveLength(1);
    expect(screen.getByText('Showing 1 of 2 claims')).toBeTruthy();
  });
});
