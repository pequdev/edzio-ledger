// The Evidence ledger (contract 1.8.0): claims and files in one table, over the real manifest and public claims.
import { afterEach, describe, expect, rs, test } from '@rstest/core';
import { cleanup, fireEvent, render, screen, within } from '@testing-library/react';

import real from '../evidence/manifest.json';
import s3 from '../fixtures/public-claims/s3.json';
import { violations } from './axe';
import { EvidenceLog } from './EvidenceLog';
import { defaultBaseUrl, entriesOf } from './evidence';
import { LedgerTable } from './LedgerTable';
import { strings } from './strings';
import type { EvidenceManifest, PublicClaim } from './types';

afterEach(() => {
  cleanup();
  rs.restoreAllMocks();
});

const manifest = real as EvidenceManifest;
const claims = s3.items as PublicClaim[];
const files = entriesOf(manifest, 's3');
const open = files.filter((e) => e.tier === 'open');
const held = files.filter((e) => e.tier === 'held');
const total = claims.length + files.length;
// The ledger's own table; the errata have one below it (Errata.test.tsx)
const bodyRows = () =>
  within(screen.getByRole('table', { name: /^Claims/ }))
    .getAllByRole('row')
    .slice(1);
const ofType = (type: string) => bodyRows().filter((r) => r.getAttribute('data-type') === type);
const BASE = 'https://example.test/tree/v1/';

describe('the Evidence ledger', () => {
  test('one table holds the claims and the files of a study, with one count and one filter bar', () => {
    render(<LedgerTable claims={claims} evidence={manifest} locale="en" study="s3" evidenceBaseUrl={BASE} />);
    expect(screen.getAllByRole('table')).toHaveLength(1);
    expect(screen.getAllByRole('group')).toHaveLength(1);
    expect(ofType('file')).toHaveLength(files.length);
    expect(ofType('claim').length).toBeGreaterThan(0);
    expect(screen.getByText(`Showing ${total} of ${total} entries`)).toBeTruthy();
    expect(screen.getByText(new RegExp(`Claims: ${claims.length}. Open files: ${open.length}. Held`))).toBeTruthy();
    expect(screen.getByRole('link', { name: 'File list (JSON)' }).getAttribute('href')).toBe(
      `${BASE}evidence/manifest.json`,
    );
    expect(screen.queryByRole('columnheader', { name: /Study/ })).toBeNull();
  });

  test('open files link to their public edition; held files give a reason, no link and no path', () => {
    render(<LedgerTable claims={claims} evidence={manifest} locale="en" study="s3" evidenceBaseUrl={BASE} />);
    const openRows = ofType('file').filter((r) => within(r).queryByText('Open'));
    const heldRows = ofType('file').filter((r) => within(r).queryByText('Held'));
    expect(openRows).toHaveLength(open.length);
    expect(heldRows).toHaveLength(held.length);
    for (const r of openRows) {
      expect(within(r).getByRole('link').getAttribute('href')?.startsWith(`${BASE}evidence/s3/`)).toBe(true);
    }
    for (const r of heldRows) {
      expect(within(r).queryByRole('link')).toBeNull();
      expect(r.textContent).not.toMatch(/\.json|\.png|\.pdf|\.md|research\//);
    }
  });

  test('a form nobody filled in is not called open; a file names its empty fields', () => {
    const onEvent = rs.fn();
    const own = entriesOf(manifest, 'fan-commerce');
    const blank = own.filter((e) => e.content === 'blank');
    const opened = own.filter((e) => e.tier === 'open').length;
    render(
      <LedgerTable
        claims={[]}
        evidence={manifest}
        locale="en"
        study="fan-commerce"
        evidenceBaseUrl={BASE}
        onEvent={onEvent}
      />,
    );
    expect(blank.map((e) => e.id.split('/').pop())).toEqual([
      'stores-phone.csv',
      'stores-reasons.csv',
      'stores-route.csv',
    ]);
    expect(screen.getByText(new RegExp(`Open files: ${opened}, of which forms not filled in: 3\\.`))).toBeTruthy();
    const row = screen.getByRole('link', { name: 'operator/stores-phone.csv' }).closest('tr') as HTMLElement;
    expect(within(row).queryByText('Open')).toBeNull();
    expect(within(row).getByText('Not filled in')).toBeTruthy();
    expect(within(row).getByText(/never filled in/)).toBeTruthy();
    const codes = screen.getByRole('link', { name: 'stores-codes.csv' }).closest('tr') as HTMLElement;
    expect(within(codes).getByText('Left empty: operator_first')).toBeTruthy();
    expect(within(codes).getByText('Open')).toBeTruthy();
    fireEvent.change(screen.getByLabelText('Status'), { target: { value: 'blank' } });
    expect(bodyRows()).toHaveLength(3);
    expect(onEvent).toHaveBeenLastCalledWith({ type: 'filtered', study: 'fan-commerce', tier: 'open', shown: 3 });
  });

  test('filters by type and status, with a live count and an event', () => {
    const onEvent = rs.fn();
    render(<LedgerTable claims={claims} evidence={manifest} locale="en" study="s3" onEvent={onEvent} />);
    fireEvent.change(screen.getByLabelText('Type'), { target: { value: 'file' } });
    expect(bodyRows()).toHaveLength(files.length);
    expect(onEvent).toHaveBeenLastCalledWith({ type: 'filtered', study: 's3', item: 'file', shown: files.length });
    fireEvent.change(screen.getByLabelText('Status'), { target: { value: 'open' } });
    expect(screen.getByText(`Showing ${open.length} of ${total} entries`)).toBeTruthy();
    expect(onEvent).toHaveBeenLastCalledWith({
      type: 'filtered',
      study: 's3',
      item: 'file',
      tier: 'open',
      shown: open.length,
    });
  });

  test('a study whose claims and files carry different ids is one study', () => {
    render(<LedgerTable claims={[]} evidence={manifest} locale="en" study="1global" />);
    expect(bodyRows()).toHaveLength(manifest.entries.filter((e) => e.study === 'enterprise-mobile-portals').length);
  });

  test('a private study shows the notice and none of the data that came with it', () => {
    const { container } = render(
      <LedgerTable claims={claims} evidence={manifest} locale="en" study="s3" visibility="private" />,
    );
    expect(screen.getByText('Private')).toBeTruthy();
    expect(screen.queryByRole('table')).toBeNull();
    expect(screen.queryByRole('link')).toBeNull();
    expect(container.textContent).not.toContain(claims[0]?.claim ?? '');
    expect(container.textContent).not.toContain(open[0]?.sha256.slice(0, 12) ?? '');
  });

  test('an English claim is marked as English on a Polish page (WCAG 3.1.2)', () => {
    const { container } = render(<LedgerTable claims={claims} evidence={manifest} locale="pl" study="s3" />);
    const cells = container.querySelectorAll('tr[data-type="claim"] th');
    expect(cells.length).toBeGreaterThan(0);
    for (const c of cells) expect(c.querySelector('[lang="en"]')?.textContent).toBe(c.textContent);
  });

  test('Polish words for every kind and held reason the manifest uses (BRO-311)', () => {
    const pl = strings.pl.ledger;
    for (const k of new Set(manifest.entries.map((e) => e.kind))) expect(pl.kinds[k]).toBeTruthy();
    for (const e of manifest.entries) if (e.reason) expect(pl.reasons[e.reason]).toBeTruthy();
    render(<LedgerTable claims={claims} evidence={manifest} locale="pl" study="s3" />);
    expect(screen.getAllByText('Zastrzeżony')).toHaveLength(held.length);
  });

  test('no axe violations: English, Polish, private', async () => {
    const cases = [
      <LedgerTable key="en" claims={claims} evidence={manifest} locale="en" study="s3" />,
      <LedgerTable key="pl" claims={claims} evidence={manifest} locale="pl" study="s3" />,
      <LedgerTable key="private" claims={[]} locale="pl" study="s3" visibility="private" />,
    ];
    for (const ui of cases) {
      const { container, unmount } = render(ui);
      expect(await violations(container)).toEqual([]);
      unmount();
    }
  });

  test('EvidenceLog still renders the files alone for hosts on contract 1.5 to 1.7', () => {
    const onEvent = rs.fn();
    render(<EvidenceLog manifest={manifest} locale="en" study="s3" baseUrl={BASE} onEvent={onEvent} />);
    expect(screen.getByRole('heading', { level: 2, name: 'Evidence ledger' })).toBeTruthy();
    expect(bodyRows()).toHaveLength(files.length);
    fireEvent.change(screen.getByLabelText('Status'), { target: { value: 'held' } });
    expect(onEvent).toHaveBeenLastCalledWith({
      type: 'evidence-filtered',
      study: 's3',
      tier: 'held',
      shown: held.length,
    });
  });

  test('links point at the release tag, or main in development', () => {
    expect(defaultBaseUrl('0.6.0')).toBe('https://github.com/pequdev/edzio-ledger/blob/v0.6.0/');
    expect(defaultBaseUrl('0.0.0-dev')).toBe('https://github.com/pequdev/edzio-ledger/blob/main/');
  });
});
