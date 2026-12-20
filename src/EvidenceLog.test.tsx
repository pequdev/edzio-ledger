import { afterEach, describe, expect, rs, test } from '@rstest/core';
import { cleanup, fireEvent, render, screen, within } from '@testing-library/react';

import real from '../evidence/manifest.json';
import { violations } from './axe';
import { defaultBaseUrl, EvidenceLog } from './EvidenceLog';
import { strings } from './strings';
import type { EvidenceManifest } from './types';

afterEach(() => {
  cleanup();
  rs.restoreAllMocks();
});

const manifest = real as EvidenceManifest;
const open = manifest.entries.filter((e) => e.tier === 'open');
const held = manifest.entries.filter((e) => e.tier === 'held');
const bodyRows = () => within(screen.getByRole('table')).getAllByRole('row').slice(1);
const BASE = 'https://example.test/tree/v1/';

describe('EvidenceLog', () => {
  test('every file of the real manifest, open and held, with a summary in words', () => {
    render(<EvidenceLog manifest={manifest} locale="en" baseUrl={BASE} />);
    expect(bodyRows()).toHaveLength(manifest.entries.length);
    expect(screen.getByRole('heading', { level: 2, name: 'Evidence log' })).toBeTruthy();
    expect(
      screen.getByText(new RegExp(`${manifest.entries.length} files: ${open.length} open, ${held.length} held`)),
    ).toBeTruthy();
    expect(screen.getByRole('link', { name: 'Manifest (JSON)' }).getAttribute('href')).toBe(
      `${BASE}evidence/manifest.json`,
    );
  });

  test('open files link to their public edition; held files show no link and no path', () => {
    render(<EvidenceLog manifest={manifest} locale="en" baseUrl={BASE} />);
    const rows = bodyRows();
    const openRows = rows.filter((r) => r.getAttribute('data-tier') === 'open');
    const heldRows = rows.filter((r) => r.getAttribute('data-tier') === 'held');
    expect(openRows).toHaveLength(open.length);
    for (const r of openRows) {
      expect(within(r).getByRole('link').getAttribute('href')?.startsWith(`${BASE}evidence/`)).toBe(true);
      expect(within(r).getByText(/Open data, CC BY 4\.0/)).toBeTruthy();
    }
    for (const r of heldRows) {
      expect(within(r).queryByRole('link')).toBeNull();
      expect(r.textContent).not.toMatch(/\.json|\.png|\.pdf|\.md|research\//);
    }
  });

  test('filters by tier and study, with a live count and an event', () => {
    const onEvent = rs.fn();
    render(<EvidenceLog manifest={manifest} locale="en" baseUrl={BASE} onEvent={onEvent} />);
    fireEvent.change(screen.getByLabelText('Tier'), { target: { value: 'open' } });
    expect(bodyRows()).toHaveLength(open.length);
    expect(screen.getByText(`Showing ${open.length} of ${manifest.entries.length} files`)).toBeTruthy();
    expect(onEvent).toHaveBeenLastCalledWith({ type: 'evidence-filtered', tier: 'open', shown: open.length });
    fireEvent.change(screen.getByLabelText('Study'), { target: { value: 'euro' } });
    expect(screen.getByText('No files match these filters.')).toBeTruthy();
  });

  test('a study fixed by the host hides the study filter', () => {
    render(<EvidenceLog manifest={manifest} locale="en" study="piernikowski-method" baseUrl={BASE} />);
    expect(screen.queryByLabelText('Study')).toBeNull();
    const n = manifest.entries.filter((e) => e.study === 'piernikowski-method').length;
    expect(bodyRows()).toHaveLength(n);
  });

  test('Polish interface text, and no axe violations', async () => {
    const { container } = render(<EvidenceLog manifest={manifest} locale="pl" study="euro" baseUrl={BASE} />);
    expect(screen.getByRole('heading', { name: 'Rejestr dowodów' })).toBeTruthy();
    expect(screen.getByLabelText('Dostęp')).toBeTruthy();
    expect(await violations(container)).toEqual([]);
  });

  test('Polish kinds and held reasons, every one the manifest uses (BRO-311)', () => {
    render(<EvidenceLog manifest={manifest} locale="pl" baseUrl={BASE} />);
    const pl = strings.pl.evidence;
    for (const k of new Set(manifest.entries.map((e) => e.kind))) expect(pl.kinds[k]).toBeTruthy();
    for (const r of new Set(held.map((e) => e.reason ?? ''))) expect(pl.reasons[r]).toBeTruthy();
    expect(screen.getAllByText('rysunek').length).toBe(manifest.entries.filter((e) => e.kind === 'figure').length);
    expect(screen.queryByText('working file in a private repository')).toBeNull();
  });

  test('links point at the release tag, or main in development', () => {
    expect(defaultBaseUrl('0.6.0')).toBe('https://github.com/pequdev/edzio-ledger/blob/v0.6.0/');
    expect(defaultBaseUrl('0.0.0-dev')).toBe('https://github.com/pequdev/edzio-ledger/blob/main/');
  });
});
