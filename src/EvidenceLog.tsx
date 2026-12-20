// src/EvidenceLog.tsx: the evidence log (BRO-311, contract 1.5.0), read like a pull request's file list: every
// research file behind the studies, dated and hashed. Open files link to their public edition at this release's tag;
// held files show kind, hash and the reason they are held, never a path. A plain table: a few hundred rows at most,
// filtered by study and tier, so no table library and no virtualisation. Rendered by ./mount below the claims when
// the host passes `evidence`, and exposed by the React 19 container.
import { formatCount } from 'ledger-format';
import { useId, useMemo, useState } from 'react';

import './ledger.css';
import { RELEASE } from './release';
import { type Strings, strings } from './strings';
import type { EvidenceEntry, EvidenceLogProps, EvidenceTier, Study } from './types';

const REPO = 'https://github.com/pequdev/edzio-ledger/blob/';
const TIERS: EvidenceTier[] = ['open', 'held'];

export function defaultBaseUrl(release: string = RELEASE): string {
  return `${REPO}${release.includes('dev') ? 'main' : `v${release}`}/`;
}

export function studyName(t: Strings, id: string): string {
  return t.evidence.studies[id] ?? (t.studies as Record<Study, string>)[id as Study] ?? id;
}

function size(bytes: number, locale: string): string {
  if (bytes < 1024) return `${formatCount(bytes, locale)} B`;
  const kb = bytes / 1024;
  return kb < 1024 ? `${Math.round(kb)} KB` : `${(kb / 1024).toFixed(1)} MB`;
}

function fileCell(e: EvidenceEntry, base: string) {
  if (e.tier === 'open' && e.path) {
    const name = e.path.split('/').slice(2).join('/');
    return (
      <a href={`${base}${e.path}`} className="edzio-ledger__file">
        {name}
      </a>
    );
  }
  return <span className="edzio-ledger__file">{e.id}</span>;
}

export function EvidenceLog({ manifest, locale, study, baseUrl, onEvent }: EvidenceLogProps) {
  const t = strings[locale];
  const te = t.evidence;
  const id = useId();
  const base = baseUrl ?? defaultBaseUrl();
  const [chosenStudy, setStudy] = useState('');
  const [tier, setTier] = useState<EvidenceTier | ''>('');
  const scope = useMemo(() => manifest.entries.filter((e) => !study || e.study === study), [manifest.entries, study]);
  const activeStudy = study ?? chosenStudy;
  const shown = scope.filter((e) => (!activeStudy || e.study === activeStudy) && (!tier || e.tier === tier));

  if (scope.length === 0) {
    return (
      <section className="edzio-ledger edzio-evidence" lang={locale} aria-labelledby={`${id}-h`}>
        <h2 id={`${id}-h`}>{te.heading}</h2>
        <p className="edzio-ledger__state" data-ledger-empty="">
          {te.empty}
        </p>
      </section>
    );
  }

  const count = (pred: (e: EvidenceEntry) => boolean) => formatCount(scope.filter(pred).length, locale);
  const report = (s: string, tr: EvidenceTier | '') => {
    const n = scope.filter((e) => (!(study ?? s) || e.study === (study ?? s)) && (!tr || e.tier === tr)).length;
    onEvent?.({ type: 'evidence-filtered', study: (study ?? s) || undefined, tier: tr || undefined, shown: n });
  };
  const studies = [...new Set(scope.map((e) => e.study))].sort((a, b) =>
    studyName(t, a).localeCompare(studyName(t, b), locale),
  );

  return (
    <section className="edzio-ledger edzio-evidence" lang={locale} aria-labelledby={`${id}-h`}>
      <h2 id={`${id}-h`}>{te.heading}</h2>
      <p className="edzio-evidence__summary">
        {te.summary(
          count(() => true),
          count((e) => e.tier === 'open'),
          count((e) => e.tier === 'held'),
          manifest.generated_at,
          manifest.source_commit,
        )}{' '}
        <a href={`${base}evidence/manifest.json`}>{te.manifest}</a>
      </p>
      <fieldset className="edzio-ledger__filters">
        <legend>{te.filters}</legend>
        {!study && (
          <div className="edzio-ledger__filter">
            <label htmlFor={`${id}-study`}>{te.study}</label>
            <select
              id={`${id}-study`}
              value={chosenStudy}
              onChange={(e) => {
                setStudy(e.target.value);
                report(e.target.value, tier);
              }}
            >
              <option value="">{t.all}</option>
              {studies.map((s) => (
                <option key={s} value={s}>
                  {`${studyName(t, s)} (${count((e) => e.study === s)})`}
                </option>
              ))}
            </select>
          </div>
        )}
        <div className="edzio-ledger__filter">
          <label htmlFor={`${id}-tier`}>{te.tier}</label>
          <select
            id={`${id}-tier`}
            value={tier}
            onChange={(e) => {
              const v = e.target.value as EvidenceTier | '';
              setTier(v);
              report(chosenStudy, v);
            }}
          >
            <option value="">{t.all}</option>
            {TIERS.map((v) => (
              <option key={v} value={v}>
                {`${te.tiers[v]} (${count((e) => e.tier === v)})`}
              </option>
            ))}
          </select>
        </div>
      </fieldset>
      <p className="edzio-ledger__count" aria-live="polite">
        {te.shown(formatCount(shown.length, locale), formatCount(scope.length, locale))}
      </p>
      {shown.length === 0 ? (
        <p className="edzio-ledger__state" data-ledger-empty="">
          {te.noMatch}
        </p>
      ) : (
        // biome-ignore lint/a11y/noNoninteractiveTabindex: a scrollable region must take keyboard focus (WCAG 2.1.1)
        <section className="edzio-ledger__scroll edzio-evidence__scroll" tabIndex={0} aria-label={te.region}>
          <table className="edzio-ledger__table" data-evidence="">
            <caption>{te.caption}</caption>
            <thead>
              <tr>
                {[te.file, te.study, te.tier, te.kind, te.rows, te.size, te.hash, te.terms].map((h) => (
                  <th key={h} scope="col">
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {shown.map((e) => (
                <tr key={e.id} data-tier={e.tier}>
                  <td data-label={te.file}>{fileCell(e, base)}</td>
                  <td data-label={te.study}>{studyName(t, e.study)}</td>
                  <td data-label={te.tier}>
                    <span className="edzio-evidence__tier" data-tier={e.tier}>
                      {te.tiers[e.tier]}
                    </span>
                  </td>
                  <td data-label={te.kind}>{te.kinds[e.kind] ?? e.kind}</td>
                  <td data-label={te.rows}>{e.rows == null ? '' : formatCount(e.rows, locale)}</td>
                  <td data-label={te.size}>{size(e.bytes, locale)}</td>
                  <td data-label={te.hash}>
                    <code className="edzio-evidence__hash">{e.sha256.slice(0, 12)}</code>
                  </td>
                  <td data-label={te.terms}>
                    {e.tier === 'open' ? te.licence(e.licence ?? '') : (te.reasons[e.reason ?? ''] ?? e.reason)}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </section>
      )}
    </section>
  );
}

export default EvidenceLog;
