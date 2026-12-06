// src/types.ts: the contract between a host and EDZIO Ledger (RFC-001 §5). `PublicClaim` is a hand-written stub
// until BRO-239 generates it from EDZIO's JSON Schema; everything else here is the stable API.
export type Verdict = 'PASS' | 'FAIL' | 'UNKNOWN';
export type Study = 'euro' | 's3' | 'zalando' | 'tickmill';
export type Locale = 'en' | 'pl';

export interface PublicClaim {
  id: string;
  study: Study;
  check: string;
  claim: string;
  value: string | number | null;
  unit: string | null;
  source: { url: string | null; captured: string };
  verdict: Verdict;
}

export type LedgerEvent =
  | { type: 'mounted'; release: string; ms: number }
  | { type: 'filtered'; study?: Study; verdict?: Verdict }
  | { type: 'error'; message: string };

export interface LedgerProps {
  claims: PublicClaim[];
  locale: Locale;
  study?: Study;
  onEvent?: (event: LedgerEvent) => void;
}

export type MountProps = LedgerProps;
export type Unmount = () => void;
export type Mount = (el: HTMLElement, props: MountProps) => Unmount;
