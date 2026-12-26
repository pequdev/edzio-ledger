// src/types.ts: the contract between a host and EDZIO Ledger (RFC-001 §5). A claim's shape comes from EDZIO's
// public-claims schema through generated types (BRO-239, scripts/codegen.mjs); the two refinements below are the
// remote's API on top of the schema, everything else here is the stable API. Contract 1.1.0 (BRO-240) added the
// optional `quote` and `status`, and `check` and `shown` on the `filtered` event; 1.2.0 the optional `record`;
// 1.3.0 the `federation` study; 1.4.0 the `1global` study; 1.5.0 the `piernikowski-method` study and the evidence
// log (BRO-311): the manifest types, the optional `evidence` prop of ./mount and the `evidence-filtered` event; 1.6.0
// an evidence `file` may sit one folder below the study folder (D-038); 1.7.0 the `fan-commerce` study.
import type { PublicClaimRecord } from './generated/public-claims';

export type Verdict = PublicClaimRecord['verdict'];
// The studies the remote has words for. The schema allows any study id; a claim from another study is not part of
// contract 1.x.
export type Study =
  | 'euro'
  | 's3'
  | 'zalando'
  | 'tickmill'
  | 'federation'
  | '1global'
  | 'piernikowski-method'
  | 'fan-commerce';
export type Locale = 'en' | 'pl';

export type PublicClaim = Omit<PublicClaimRecord, 'study' | 'quote'> & {
  study: Study;
  // The verbatim words of the public edition that state the value. EDZIO's export always carries it; optional
  // so a host still sending the 1.0 shape stays type-compatible within contract 1.x.
  quote?: string;
  // Contract 1.2.0: the address of this claim's public record (its line in a published claim set on GitHub). The
  // Source column links there; without it, to the publication.
  record?: string;
};

export type LedgerEvent =
  | { type: 'mounted'; release: string; ms: number }
  | { type: 'filtered'; study?: Study; verdict?: Verdict; check?: string; shown: number }
  | { type: 'evidence-filtered'; study?: string; tier?: EvidenceTier; shown: number }
  | { type: 'error'; message: string };

// `ready` (default) renders the claims; `loading` and `error` let a host show the table's own states while it fetches.
export type LedgerStatus = 'ready' | 'loading' | 'error';

export interface LedgerProps {
  claims: PublicClaim[];
  locale: Locale;
  // Fixes the study: the table shows only its claims and hides the study filter.
  study?: Study;
  status?: LedgerStatus;
  onEvent?: (event: LedgerEvent) => void;
}

// Contract 1.5.0 (BRO-311): the evidence manifest, as EDZIO's evidence-manifest.schema.json defines it (a verbatim
// copy in contract/, pinned in contract/evidence-source.json; src/evidence.contract.test.ts checks the real one).
// Open entries are public editions with a path and licence; held entries list a file by hash and reason only.
export type EvidenceTier = 'open' | 'held';
export interface EvidenceEntry {
  id: string;
  study: string;
  tier: EvidenceTier;
  kind: string;
  sha256: string;
  bytes: number;
  rows?: number | null;
  date: string;
  path?: string;
  source_sha256?: string;
  licence?: string;
  reason?: string;
}
export interface EvidenceManifest {
  schema: 'evidence-manifest/1';
  generated_at: string;
  source_commit: string;
  licence: { open_data: string; code: string };
  note?: string;
  entries: EvidenceEntry[];
}
export interface EvidenceLogProps {
  manifest: EvidenceManifest;
  locale: Locale;
  // Fixes the study: the log shows only its files and hides the study filter.
  study?: string;
  // Where `path` resolves; defaults to this release's tag on GitHub, so a link never moves.
  baseUrl?: string;
  onEvent?: (event: LedgerEvent) => void;
}

// ./mount renders the claims table, and the evidence log below it when the host passes `evidence` (1.5.0).
export type MountProps = LedgerProps & { evidence?: EvidenceManifest; evidenceBaseUrl?: string };
export type Unmount = () => void;
export type Mount = (el: HTMLElement, props: MountProps) => Unmount;
