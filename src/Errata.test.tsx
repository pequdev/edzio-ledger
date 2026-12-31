// The errata of a published study (contract 1.10.0), over the real manifest.
import { afterEach, describe, expect, test } from '@rstest/core';
import { cleanup, render, screen, within } from '@testing-library/react';

import real from '../evidence/manifest.json';
import s3 from '../fixtures/public-claims/s3.json';
import { violations } from './axe';
import { errataOf } from './evidence';
import { LedgerTable } from './LedgerTable';
import type { EvidenceManifest, PublicClaim } from './types';

afterEach(cleanup);

const manifest = real as EvidenceManifest;
const claims = s3.items as PublicClaim[];
const errata = () => document.querySelector('[data-ledger-errata]');

describe('errata', () => {
  test('a study shows its own errata, counted and linked in the summary line', async () => {
    const own = errataOf(manifest, 'euro');
    expect(own.length).toBeGreaterThan(0);
    const { container } = render(<LedgerTable claims={[]} evidence={manifest} locale="en" study="euro" />);
    const table = screen.getByRole('table', { name: /^Errata/ });
    expect(within(table).getAllByRole('row')).toHaveLength(own.length + 1);
    expect(table.textContent).toContain(own[0]?.now.en);
    const link = screen.getByRole('link', { name: `Errata: ${own.length}.` });
    expect(link.getAttribute('href')).toBe(`#${table.id}`);
    expect(await violations(container)).toEqual([]);
  });

  test('they read in Polish, and in English where a language is missing', () => {
    const own = errataOf(manifest, 'euro').map((e, i) => (i ? e : { ...e, wrong: { en: 'only English' } }));
    render(<LedgerTable claims={[]} evidence={{ ...manifest, errata: own }} locale="pl" study="euro" />);
    expect(errata()?.textContent).toContain('only English');
    expect(errata()?.textContent).toContain(own[1]?.wrong.pl);
  });

  test('the mobile portals keep theirs under the id their claims use', () => {
    expect(errataOf(manifest, '1global')).toEqual(errataOf(manifest, 'enterprise-mobile-portals'));
    expect(errataOf(manifest, '1global').length).toBeGreaterThan(0);
  });

  test('every study together names the study of each row', () => {
    render(<LedgerTable claims={claims} evidence={manifest} locale="en" />);
    const table = screen.getByRole('table', { name: /^Errata/ });
    expect(within(table).getByRole('columnheader', { name: 'Study' })).toBeTruthy();
    expect(within(table).getAllByText('Enterprise mobile portals').length).toBeGreaterThan(0);
  });

  test('a study without errata, an older manifest and a private study show none', () => {
    render(<LedgerTable claims={claims} evidence={manifest} locale="en" study="s3" />);
    expect(errata()).toBeNull();
    cleanup();
    render(<LedgerTable claims={[]} evidence={{ ...manifest, errata: undefined }} locale="en" study="euro" />);
    expect(errata()).toBeNull();
    cleanup();
    render(<LedgerTable claims={[]} evidence={manifest} locale="en" study="euro" visibility="private" />);
    expect(errata()).toBeNull();
  });
});
