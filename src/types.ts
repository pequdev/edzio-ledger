// src/types.ts: the contract between a host and EDZIO Ledger (RFC-001 §5). A claim's shape comes from EDZIO's
// public-claims schema through generated types (BRO-239, scripts/codegen.mjs); the two refinements below are the
// remote's API on top of the schema, everything else here is the stable API. Contract 1.1.0 (BRO-240) added the
// optional `quote` and `status`, and `check` and `shown` on the `filtered` event; 1.2.0 the optional `record`;
// 1.3.0 the `federation` study; 1.4.0 the `1global` study.
import type { PublicClaimRecord } from './generated/public-claims';

export type Verdict = PublicClaimRecord['verdict'];
// The studies the remote has words for. The schema allows any study id; a claim from another study is not part of
// contract 1.x.
export type Study = 'euro' | 's3' | 'zalando' | 'tickmill' | 'federation' | '1global';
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

export type MountProps = LedgerProps;
export type Unmount = () => void;
export type Mount = (el: HTMLElement, props: MountProps) => Unmount;
