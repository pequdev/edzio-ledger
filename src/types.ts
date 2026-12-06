// src/types.ts: the contract between a host and EDZIO Ledger (RFC-001 §5). `PublicClaim` is a hand-written mirror of
// EDZIO's public-claims schema until BRO-239 generates it; everything else here is the stable API. Contract 1.1.0
// (BRO-240) added the optional `quote` and `status`, and `check` and `shown` on the `filtered` event.
export type Verdict = 'PASS' | 'FAIL' | 'UNKNOWN';
export type Study = 'euro' | 's3' | 'zalando' | 'tickmill';
export type Locale = 'en' | 'pl';

export interface PublicClaim {
  id: string;
  study: Study;
  check: string;
  claim: string;
  // The verbatim words of the public edition that state the value. EDZIO's export always carries it; optional
  // so a host still sending the 1.0 shape stays type-compatible within contract 1.x.
  quote?: string;
  value: string | number | boolean | Array<string | number> | null;
  unit: string | null;
  source: { url: string | null; captured: string };
  verdict: Verdict;
}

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
