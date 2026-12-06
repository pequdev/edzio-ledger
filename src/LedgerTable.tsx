// src/LedgerTable.tsx: the ledger as a table (a stub for BRO-238: plain semantic table, no filters yet; BRO-240
// brings TanStack Table, filters, sorting and virtualisation). Exposed by the React 19 container, and rendered by
// ./mount for hosts on another React major.
import { strings } from './strings';
import type { LedgerProps } from './types';

export function LedgerTable({ claims, locale, study }: LedgerProps) {
  const t = strings[locale];
  const rows = study ? claims.filter((c) => c.study === study) : claims;
  if (rows.length === 0) {
    return <p data-ledger-empty="">{t.empty}</p>;
  }
  return (
    <table data-ledger="">
      <caption>{t.caption}</caption>
      <thead>
        <tr>
          <th scope="col">{t.claim}</th>
          <th scope="col">{t.study}</th>
          <th scope="col">{t.check}</th>
          <th scope="col">{t.source}</th>
          <th scope="col">{t.captured}</th>
          <th scope="col">{t.verdict}</th>
        </tr>
      </thead>
      <tbody>
        {rows.map((c) => (
          <tr key={c.id}>
            <th scope="row">{c.claim}</th>
            <td>{c.study}</td>
            <td>{c.check}</td>
            <td>{c.source.url ? <a href={c.source.url}>{new URL(c.source.url).hostname}</a> : '—'}</td>
            <td>
              <time dateTime={c.source.captured}>{c.source.captured.slice(0, 10)}</time>
            </td>
            <td data-verdict={c.verdict}>{t.verdicts[c.verdict]}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

export default LedgerTable;
