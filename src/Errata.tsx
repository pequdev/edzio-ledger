// src/Errata.tsx: the errors found after a study was published (contract 1.10.0), under the ledger's table: what was
// wrong, how it came out, what the study says now. A study without errata shows nothing here.
import { formatCaptured } from 'ledger-format';

import { claimsStudy } from './evidence';
import { strings } from './strings';
import type { Erratum, ErratumText, Locale, Study } from './types';

const COLUMNS = ['wrong', 'found', 'now'] as const;

export function Errata({
  items,
  locale,
  id,
  showStudy,
}: {
  items: Erratum[];
  locale: Locale;
  id: string;
  showStudy: boolean;
}) {
  if (items.length === 0) return null;
  const t = strings[locale];
  const w = t.ledger.errata;
  const text = (field: ErratumText) => field[locale] ?? field.en;
  const name = (study: string) => t.studies[claimsStudy(study) as Study] ?? study;
  return (
    <table className="edzio-ledger__table edzio-ledger__errata" id={id} data-ledger-errata="">
      <caption>{w.caption}</caption>
      <thead>
        <tr>
          <th scope="col">{w.date}</th>
          {showStudy && <th scope="col">{t.study}</th>}
          {COLUMNS.map((c) => (
            <th key={c} scope="col">
              {w[c]}
            </th>
          ))}
        </tr>
      </thead>
      <tbody>
        {items.map((e) => (
          <tr key={e.id}>
            <td data-label={w.date} data-col="captured">
              <time dateTime={e.date}>{formatCaptured(e.date, locale)}</time>
            </td>
            {showStudy && (
              <td data-label={t.study} data-col="study">
                {name(e.study)}
              </td>
            )}
            {COLUMNS.map((c) => (
              <td key={c} data-label={w[c]}>
                {text(e[c])}
              </td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
  );
}
