// src/evidence.ts: helpers for the files of the Evidence ledger: where an open file's link points, how big it is,
// and the study id its claims use.
import { formatCount } from 'ledger-format';

import { RELEASE } from './release';
import type { Erratum, EvidenceEntry, EvidenceManifest, Study } from './types';

const REPO = 'https://github.com/pequdev/edzio-ledger/blob/';

// The manifest names a study by its public page; the claims of one study came earlier, under its working id.
const CLAIMS_ID: Record<string, Study> = { 'enterprise-mobile-portals': '1global' };

export function defaultBaseUrl(release: string = RELEASE): string {
  return `${REPO}${release.includes('dev') ? 'main' : `v${release}`}/`;
}

export function claimsStudy(id: string): string {
  return CLAIMS_ID[id] ?? id;
}

/** The entries of one study, open files first; every study's without `study`. */
export function entriesOf(manifest: EvidenceManifest | undefined, study?: string): EvidenceEntry[] {
  const own = (manifest?.entries ?? []).filter((e) => !study || claimsStudy(e.study) === claimsStudy(study));
  return [...own.filter((e) => e.tier === 'open'), ...own.filter((e) => e.tier === 'held')];
}

/** The errata of one study, oldest first; every study's without `study`. */
export function errataOf(manifest: EvidenceManifest | undefined, study?: string): Erratum[] {
  return (manifest?.errata ?? []).filter((e) => !study || claimsStudy(e.study) === claimsStudy(study));
}

/** An open file's name inside its study folder; a held file has only its id. */
export function fileName(e: EvidenceEntry): string {
  return e.tier === 'open' && e.path ? e.path.split('/').slice(2).join('/') : e.id;
}

export function fileSize(bytes: number, locale: string): string {
  if (bytes < 1024) return `${formatCount(bytes, locale)} B`;
  const kb = bytes / 1024;
  return kb < 1024 ? `${Math.round(kb)} KB` : `${(kb / 1024).toFixed(1)} MB`;
}
