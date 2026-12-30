// src/EvidenceLog.tsx: the files alone, kept for React 19 hosts on contract 1.5 to 1.7. Since 1.8.0 claims and files
// are one table (LedgerTable with `evidence`); this renders that table without claims, under its own heading.
import { useId } from 'react';

import { LedgerTable } from './LedgerTable';
import { strings } from './strings';
import type { EvidenceLogProps, LedgerEvent, Study } from './types';

export { defaultBaseUrl } from './evidence';

const NO_CLAIMS: never[] = [];

export function EvidenceLog({ manifest, locale, study, baseUrl, onEvent }: EvidenceLogProps) {
  const id = useId();
  const forward = (e: LedgerEvent) =>
    onEvent?.(
      e.type === 'filtered'
        ? { type: 'evidence-filtered', study: e.study, tier: e.tier, kind: e.check, shown: e.shown }
        : e,
    );
  return (
    <section aria-labelledby={id} lang={locale}>
      <h2 id={id}>{strings[locale].ledger.heading}</h2>
      <LedgerTable
        claims={NO_CLAIMS}
        locale={locale}
        study={study as Study | undefined}
        evidence={manifest}
        evidenceBaseUrl={baseUrl}
        onEvent={forward}
      />
    </section>
  );
}

export default EvidenceLog;
