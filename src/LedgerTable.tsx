// src/LedgerTable.tsx: the ledger as a table (BRO-240). TanStack Table owns filtering, faceting and sorting; this
// component owns the markup, the states and accessibility. A row is one sentence of a study: claims that share their
// wording (one sentence stating several values) show once, with every check, verdict and record they carry; counts
// stay in claims. With `evidence` (1.8.0) the study's files are rows of the same table: the Evidence ledger, one
// filter bar and one count. Open files link to their public edition at the release tag; held files show a hash and
// the reason, never a path. `visibility="private"` shows a notice and no data. Rows virtualise from VIRTUALISE_FROM
// rows up, with spacer rows so the markup stays a real table. Exposed by the React 19 container, and rendered by
// ./mount for hosts on another React major.
import {
  type ColumnFiltersState,
  columnFacetingFeature,
  columnFilteringFeature,
  constructFilterFn,
  createColumnHelper,
  createFacetedRowModel,
  createFacetedUniqueValues,
  createFilteredRowModel,
  createSortedRowModel,
  filterFn_equals,
  functionalUpdate,
  rowSortingFeature,
  type SortingState,
  sortFn_text,
  tableFeatures,
  useTable,
} from '@tanstack/react-table';
import { useVirtualizer } from '@tanstack/react-virtual';
import { formatCaptured, formatCount } from 'ledger-format';
import { type ReactNode, useId, useMemo, useRef, useState } from 'react';

import { Errata } from './Errata';
import { claimsStudy, defaultBaseUrl, entriesOf, errataOf, fileName, fileSize } from './evidence';
import './ledger.css';
import { type Strings, strings } from './strings';
import type { EvidenceEntry, EvidenceTier, LedgerItem, LedgerProps, PublicClaim, Study, Verdict } from './types';

// From this many rows the body renders only what is in view. Below it every row is in the DOM (find in page works).
export const VIRTUALISE_FROM = 200;
const ROW_ESTIMATE = 56;

// A claim's status is its verdict, a file's is its tier, or `blank` for an open form nobody filled in.
type Status = Verdict | EvidenceTier | 'blank';
const STATUS_ORDER: Record<Status, number> = { PASS: 0, FAIL: 1, UNKNOWN: 2, open: 3, blank: 4, held: 5 };
const fileStatus = (e: EvidenceEntry): Status => (e.content === 'blank' ? 'blank' : e.tier);
const FILTERED = ['study', 'type', 'check', 'verdict'] as const;
type Filtered = (typeof FILTERED)[number];
type ColumnId = 'claim' | Filtered | 'source' | 'captured';

// A row carries several checks and verdicts; a filter keeps it when one of them is the chosen value.
const contains = constructFilterFn({
  filter: (data: unknown, value: unknown) => Array.isArray(data) && data.includes(value),
  autoRemove: (value: unknown) => !value,
});

const features = tableFeatures({
  columnFilteringFeature,
  filteredRowModel: createFilteredRowModel(),
  filterFns: { equals: filterFn_equals, contains },
  columnFacetingFeature,
  facetedRowModel: createFacetedRowModel(),
  facetedUniqueValues: createFacetedUniqueValues(),
  rowSortingFeature,
  sortedRowModel: createSortedRowModel(),
  sortFns: { text: sortFn_text },
});

// One row of the table: the claims of one study that share their wording, or one file. A file's kind stands where a
// claim's check does.
export interface LedgerRow {
  id: string;
  type: LedgerItem;
  claim: string;
  study: string;
  checks: string[];
  verdicts: Status[];
  captured: string;
  claims: PublicClaim[];
  file?: EvidenceEntry;
}

/** Claims as rows: one per study and wording, in the order the claims come; ids from the first claim (stable keys). */
export function toRows(claims: PublicClaim[]): LedgerRow[] {
  const rows = new Map<string, LedgerRow>();
  for (const c of claims) {
    const key = `${c.study}\u0000${c.claim}`;
    const row = rows.get(key);
    if (!row) {
      rows.set(key, {
        id: c.id,
        type: 'claim',
        claim: c.claim,
        study: c.study,
        checks: [c.check],
        verdicts: [c.verdict],
        captured: c.source.captured,
        claims: [c],
      });
      continue;
    }
    row.claims.push(c);
    if (!row.checks.includes(c.check)) row.checks.push(c.check);
    if (!row.verdicts.includes(c.verdict)) row.verdicts.push(c.verdict);
    if (c.source.captured > row.captured) row.captured = c.source.captured;
  }
  for (const row of rows.values()) row.verdicts.sort((a, b) => STATUS_ORDER[a] - STATUS_ORDER[b]);
  return [...rows.values()];
}

const toFileRow = (e: EvidenceEntry): LedgerRow => ({
  id: `file:${e.id}`,
  type: 'file',
  claim: fileName(e),
  study: claimsStudy(e.study),
  checks: [e.kind],
  verdicts: [fileStatus(e)],
  captured: e.date,
  claims: [],
  file: e,
});

// What the filters and counts work on: one record per claim and per file.
type LedgerRecord = Record<Filtered, string>;
const toRecords = (r: LedgerRow): LedgerRecord[] =>
  r.file
    ? [{ study: r.study, type: r.type, check: r.file.kind, verdict: fileStatus(r.file) }]
    : r.claims.map((c) => ({ study: c.study, type: r.type, check: c.check, verdict: c.verdict }));

const firstStatus = (r: LedgerRow) => STATUS_ORDER[r.verdicts[0] ?? 'UNKNOWN'];

const helper = createColumnHelper<typeof features, LedgerRow>();
// Headers and cells are rendered below from `strings`, so the columns stay module-level and locale-free. Each filtered
// column gives TanStack's faceting one value per record in the row (getUniqueValues), so option counts are claims.
const columns = helper.columns([
  helper.accessor('claim', { sortFn: 'text' }),
  helper.accessor('study', {
    filterFn: 'equals',
    sortFn: 'text',
    getUniqueValues: (r) => toRecords(r).map((x) => x.study),
  }),
  helper.accessor('type', {
    filterFn: 'equals',
    sortFn: 'text',
    getUniqueValues: (r) => toRecords(r).map((x) => x.type),
  }),
  helper.accessor('checks', {
    id: 'check',
    filterFn: 'contains',
    getUniqueValues: (r) => toRecords(r).map((x) => x.check),
    sortDescFirst: false,
    sortFn: (a, b) => a.original.checks.join().localeCompare(b.original.checks.join()),
  }),
  helper.accessor((r) => r.file?.sha256 ?? r.claims[0]?.record ?? r.claims[0]?.source.url ?? '', {
    id: 'source',
    sortFn: 'text',
  }),
  helper.accessor('captured', { sortFn: 'text' }),
  helper.accessor('verdicts', {
    id: 'verdict',
    filterFn: 'contains',
    getUniqueValues: (r) => toRecords(r).map((x) => x.verdict),
    sortDescFirst: false,
    sortFn: (a, b) => firstStatus(a.original) - firstStatus(b.original),
  }),
]);

// Column names: the claims table's own, or the Evidence ledger's when files share the table.
const label = (t: Strings, col: ColumnId, files: boolean): string => {
  if (col === 'type') return t.ledger.type;
  if (!files || col === 'study') return t[col];
  const l = t.ledger;
  return { claim: l.item, check: l.kind, source: l.source, captured: l.date, verdict: l.status }[col];
};

const statusText = (t: Strings, s: Status): string => {
  if (s === 'blank') return t.ledger.blank;
  return isTier(s) ? t.ledger.tiers[s] : t.verdicts[s];
};
const studyText = (t: Strings, id: string): string =>
  t.ledger.studies[id] ?? (t.studies as Record<string, string>)[id] ?? id;
const kindText = (t: Strings, kind: string): string => t.ledger.kinds[kind] ?? kind;

// A record on GitHub: …/<file>.json#L<line>. Anything else is not a record.
const RECORD = /\/([^/#]+\.json)#L(\d+)$/;

function addressLink(url: string): ReactNode {
  const address = new URL(url);
  // Break long addresses after a slash, never inside a word.
  const parts = `${address.hostname}${address.pathname === '/' ? '' : address.pathname.replace(/\/$/, '')}`.split('/');
  return (
    <a href={url}>
      {parts.map((part, i) => (
        // biome-ignore lint/suspicious/noArrayIndexKey: the parts of one fixed address, never reordered
        <span key={i}>
          {i > 0 && '/'}
          {part}
          {i < parts.length - 1 && <wbr />}
        </span>
      ))}
    </a>
  );
}

// Each claim's record, grouped by file: "s3.json L12, L40". Claims without a record link to their source once.
function sourceCell(r: LedgerRow, t: Strings): ReactNode {
  const files = new Map<string, { href: string; line: string; id: string }[]>();
  const others = new Set<string>();
  for (const c of r.claims) {
    const m = c.record ? RECORD.exec(c.record) : null;
    if (c.record && m?.[1] && m[2]) {
      files.set(m[1], [...(files.get(m[1]) ?? []), { href: c.record, line: m[2], id: c.id }]);
    } else if (c.source.url) {
      others.add(c.source.url);
    }
  }
  if (files.size === 0 && others.size === 0) return <span className="edzio-ledger__none">{t.noSource}</span>;
  return (
    <span className="edzio-ledger__sources">
      {[...files].map(([file, lines]) => (
        <span key={file} className="edzio-ledger__record">
          <span className="edzio-ledger__file">{file}</span>{' '}
          {lines.map((l, i) => (
            <span key={l.id}>
              {i > 0 && ', '}
              <a href={l.href} aria-label={t.line(file, l.line)}>
                {t.lineShort(l.line)}
              </a>
            </span>
          ))}
        </span>
      ))}
      {[...others].map((url) => (
        <span key={url}>{addressLink(url)}</span>
      ))}
    </span>
  );
}

// ISO dates in a claim never break at their hyphens ("2026-11-" / "29").
const DATE = /(\d{4}-\d\d-\d\d)/;
function keepDates(text: string): ReactNode {
  const parts = text.split(DATE);
  if (parts.length === 1) return text;
  // A date is its own key: the same date twice in one claim would be one fact stated twice
  return parts.map((part) =>
    DATE.test(part) ? (
      <span key={part} className="edzio-ledger__date">
        {part}
      </span>
    ) : (
      part
    ),
  );
}

// What a reader finds empty in an open file (contract 1.9.0)
function emptyNote(e: EvidenceEntry, t: Strings): string {
  if (e.content === 'blank') return t.ledger.blankNote;
  if (e.content === 'word-count') return t.ledger.wordCount;
  return e.empty_fields?.length ? t.ledger.emptyFields(e.empty_fields.join(', ')) : '';
}

// A file: its name, linked when it is open, with what is empty in it; a held file says why it is held.
function fileCell(e: EvidenceEntry, t: Strings, base: string): ReactNode {
  if (e.tier === 'open' && e.path) {
    const note = emptyNote(e, t);
    return (
      <>
        <a href={`${base}${e.path}`} className="edzio-ledger__path">
          {fileName(e)}
        </a>
        {note && <span className="edzio-ledger__note">{note}</span>}
      </>
    );
  }
  return (
    <>
      <span className="edzio-ledger__path">{e.id}</span>
      <span className="edzio-ledger__note">{t.ledger.reasons[e.reason ?? ''] ?? e.reason}</span>
    </>
  );
}

function hashCell(e: EvidenceEntry, t: Strings, locale: string): ReactNode {
  const facts = [e.rows == null ? '' : t.ledger.rows(formatCount(e.rows, locale)), fileSize(e.bytes, locale)];
  return (
    <span>
      <code className="edzio-ledger__hash">{e.sha256.slice(0, 12)}</code>
      <span className="edzio-ledger__note">{facts.filter(Boolean).join(', ')}</span>
    </span>
  );
}

function cell(col: ColumnId, r: LedgerRow, t: Strings, locale: string, base: string): ReactNode {
  switch (col) {
    case 'claim':
      // Claims are English in every locale; the mark tells a screen reader so (WCAG 3.1.2)
      return r.file ? fileCell(r.file, t, base) : <span lang="en">{keepDates(r.claim)}</span>;
    case 'study':
      return studyText(t, r.study);
    case 'type':
      return t.ledger.types[r.type];
    case 'check':
      return r.file ? kindText(t, r.file.kind) : r.checks.join(', ');
    case 'source':
      return r.file ? hashCell(r.file, t, locale) : sourceCell(r, t);
    case 'captured':
      return <time dateTime={r.captured}>{formatCaptured(r.captured, locale)}</time>;
    case 'verdict':
      return (
        <span className="edzio-ledger__verdicts">
          {r.verdicts.map((v) => (
            <span key={v} className="edzio-ledger__verdict" data-verdict={v}>
              {statusText(t, v)}
            </span>
          ))}
        </span>
      );
  }
}

const isTier = (s: string | undefined): s is EvidenceTier => s === 'open' || s === 'held';

const ariaSort = (dir: false | 'asc' | 'desc') =>
  dir === 'asc' ? 'ascending' : dir === 'desc' ? 'descending' : undefined;

const matches = (records: LedgerRecord[], filters: ColumnFiltersState) =>
  records.filter((r) => filters.every((f) => r[f.id as Filtered] === f.value)).length;

export function LedgerTable({
  claims,
  locale,
  study,
  status = 'ready',
  evidence,
  evidenceBaseUrl,
  visibility = 'public',
  onEvent,
}: LedgerProps) {
  const t = strings[locale];
  const id = useId();
  const scrollRef = useRef<HTMLElement>(null);
  const [sorting, setSorting] = useState<SortingState>([]);
  const [chosen, setChosen] = useState<ColumnFiltersState>([]);
  // A study fixed by the host always wins over a study chosen in the filter.
  const withStudy = (filters: ColumnFiltersState): ColumnFiltersState =>
    study ? [...filters.filter((f) => f.id !== 'study'), { id: 'study', value: claimsStudy(study) }] : filters;
  const columnFilters = withStudy(chosen);
  const grouped = useMemo(
    () => (visibility === 'private' ? [] : [...toRows(claims), ...entriesOf(evidence, study).map(toFileRow)]),
    [claims, evidence, study, visibility],
  );
  const records = useMemo(() => grouped.flatMap(toRecords), [grouped]);
  const files = Boolean(evidence);
  const base = evidenceBaseUrl ?? defaultBaseUrl();
  // The errata follow the study the reader is looking at, fixed by the host or chosen in the filter
  const seen = columnFilters.find((f) => f.id === 'study')?.value as string | undefined;
  const errata = errataOf(evidence, seen);
  const latest = grouped.reduce((day, r) => (r.file && r.captured > day ? r.captured : day), '');

  const table = useTable({
    features,
    columns,
    data: grouped,
    getRowId: (r) => r.id,
    state: { sorting, columnFilters },
    onSortingChange: (u) => setSorting((prev) => functionalUpdate(u, prev)),
    onColumnFiltersChange: (u) => setChosen(functionalUpdate(u, columnFilters)),
  });

  const rows = table.getRowModel().rows;
  const virtual = rows.length >= VIRTUALISE_FROM;
  const virtualizer = useVirtualizer({
    count: virtual ? rows.length : 0,
    getScrollElement: () => scrollRef.current,
    estimateSize: () => ROW_ESTIMATE,
    getItemKey: (i) => rows[i]?.id ?? i,
    overscan: 8,
    initialRect: { width: 1024, height: 640 },
  });

  const state = (text: string, attrs: Record<string, string>) => (
    <div className="edzio-ledger" lang={locale}>
      <p className="edzio-ledger__state" {...attrs}>
        {text}
      </p>
    </div>
  );
  if (visibility === 'private') {
    return (
      <div className="edzio-ledger" lang={locale}>
        <p className="edzio-ledger__state" data-ledger-visibility="private">
          <span className="edzio-ledger__verdict" data-verdict="private">
            {t.ledger.private}
          </span>{' '}
          {t.ledger.privateNote}
        </p>
      </div>
    );
  }
  if (status === 'loading') return state(t.loading, { role: 'status', 'data-ledger-state': 'loading' });
  if (status === 'error') return state(t.error, { role: 'alert', 'data-ledger-state': 'error' });
  if (grouped.length === 0) return state(files ? t.ledger.empty : t.empty, { 'data-ledger-empty': '' });

  const filterValue = (filters: ColumnFiltersState, col: Filtered) =>
    filters.find((f) => f.id === col)?.value as string | undefined;
  const apply = (next: ColumnFiltersState) => {
    setChosen(next);
    const all = withStudy(next);
    // A blank form is an open file: its event says so, as in 1.8.0
    const value = filterValue(all, 'verdict');
    const status = value === 'blank' ? 'open' : value;
    onEvent?.({
      type: 'filtered',
      study: filterValue(all, 'study') as Study | undefined,
      verdict: isTier(status) ? undefined : (status as Verdict | undefined),
      check: filterValue(all, 'check'),
      ...(files && { item: filterValue(all, 'type') as LedgerItem | undefined }),
      ...(isTier(status) && { tier: status }),
      shown: matches(records, all),
    });
  };
  const choose = (col: Filtered, value: string) =>
    apply([...chosen.filter((f) => f.id !== col), ...(value ? [{ id: col, value }] : [])]);

  const optionText = (col: Filtered, value: string): string => {
    if (col === 'study') return studyText(t, value);
    if (col === 'verdict') return statusText(t, value as Status);
    if (col === 'type') return t.ledger.types[value as LedgerItem];
    return kindText(t, value);
  };
  // One study needs no study column, and claims alone need no type.
  const hidden = (col: ColumnId) => (col === 'study' && Boolean(study)) || (col === 'type' && !files);
  const filterControl = (col: Filtered) => {
    if (hidden(col)) return null;
    const facets = table.getColumn(col)?.getFacetedUniqueValues() ?? new Map<unknown, number>();
    const counts = new Map<string, number>([...facets].map(([v, n]) => [String(v), n]));
    const chosenValue = filterValue(columnFilters, col);
    if (chosenValue && !counts.has(chosenValue)) counts.set(chosenValue, 0);
    const values = [...counts.keys()].sort((a, b) =>
      col === 'verdict'
        ? STATUS_ORDER[a as Status] - STATUS_ORDER[b as Status]
        : optionText(col, a).localeCompare(optionText(col, b), locale),
    );
    const selectId = `${id}-${col}`;
    return (
      <div className="edzio-ledger__filter" key={col}>
        <label htmlFor={selectId}>{label(t, col, files)}</label>
        <select
          id={selectId}
          value={filterValue(columnFilters, col) ?? ''}
          onChange={(e) => choose(col, e.target.value)}
        >
          <option value="">{t.all}</option>
          {values.map((v) => (
            <option key={v} value={v}>
              {`${optionText(col, v)} (${formatCount(counts.get(v) ?? 0, locale)})`}
            </option>
          ))}
        </select>
      </div>
    );
  };

  const total = matches(records, withStudy([]));
  const ofStatus = (s: Status) => matches(records, withStudy([{ id: 'verdict', value: s }]));
  const boxed = virtual || files;
  const items = virtual ? virtualizer.getVirtualItems() : [];
  const first = items[0];
  const last = items[items.length - 1];
  const padTop = first ? first.start : 0;
  const padBottom = last ? virtualizer.getTotalSize() - last.end : 0;
  const shown = virtual
    ? items.map((v) => ({ row: rows[v.index], index: v.index }))
    : rows.map((row, index) => ({ row, index }));
  const headers = (table.getHeaderGroups()[0]?.headers ?? []).filter((h) => !hidden(h.column.id as ColumnId));

  const body = (
    <table
      className="edzio-ledger__table"
      data-ledger=""
      data-virtual={virtual ? '' : undefined}
      aria-rowcount={virtual ? rows.length + 1 : undefined}
    >
      <caption>{files ? t.ledger.caption : t.caption}</caption>
      <thead>
        <tr aria-rowindex={virtual ? 1 : undefined}>
          {headers.map((h) => {
            const col = h.column.id as ColumnId;
            const dir = h.column.getIsSorted();
            return (
              <th key={h.id} scope="col" aria-sort={ariaSort(dir)} data-col={col}>
                <button
                  type="button"
                  className="edzio-ledger__sort"
                  onClick={h.column.getToggleSortingHandler()}
                  aria-label={t.sortBy(label(t, col, files))}
                >
                  {label(t, col, files)}
                  <span aria-hidden="true" className="edzio-ledger__arrow" data-dir={dir || undefined} />
                </button>
              </th>
            );
          })}
        </tr>
      </thead>
      <tbody>
        {padTop > 0 && (
          // biome-ignore lint/a11y/noAriaHiddenOnFocusable: a spacer row holds nothing focusable; hidden so it isn't read as a row
          <tr aria-hidden="true" className="edzio-ledger__spacer">
            <td colSpan={headers.length} style={{ height: padTop }} />
          </tr>
        )}
        {shown.map(({ row, index }) => {
          if (!row) return null;
          const c = row.original;
          return (
            <tr
              key={row.id}
              data-index={index}
              data-type={c.type}
              aria-rowindex={virtual ? index + 2 : undefined}
              ref={virtual ? virtualizer.measureElement : undefined}
            >
              {headers.map((h) => {
                const col = h.column.id as ColumnId;
                return col === 'claim' ? (
                  <th key={col} scope="row" data-label={label(t, col, files)} data-col={col}>
                    {cell(col, c, t, locale, base)}
                  </th>
                ) : (
                  <td key={col} data-label={label(t, col, files)} data-col={col}>
                    {cell(col, c, t, locale, base)}
                  </td>
                );
              })}
            </tr>
          );
        })}
        {padBottom > 0 && (
          // biome-ignore lint/a11y/noAriaHiddenOnFocusable: a spacer row holds nothing focusable; hidden so it isn't read as a row
          <tr aria-hidden="true" className="edzio-ledger__spacer">
            <td colSpan={headers.length} style={{ height: padBottom }} />
          </tr>
        )}
      </tbody>
    </table>
  );

  return (
    <div className="edzio-ledger" lang={locale}>
      {evidence && (
        <p className="edzio-ledger__summary">
          {t.ledger.summary(
            formatCount(matches(records, withStudy([{ id: 'type', value: 'claim' }])), locale),
            formatCount(ofStatus('open') + ofStatus('blank'), locale),
            formatCount(ofStatus('held'), locale),
            ofStatus('blank') ? formatCount(ofStatus('blank'), locale) : '',
          )}{' '}
          {latest && t.ledger.made(evidence.licence.open_data, formatCaptured(latest, locale))}{' '}
          <a href={`${base}evidence/manifest.json`}>{t.ledger.manifest}</a>
          {errata.length > 0 && (
            <>
              {'. '}
              <a href={`#${id}-errata`}>{t.ledger.errata.count(formatCount(errata.length, locale))}</a>
            </>
          )}
        </p>
      )}
      <fieldset className="edzio-ledger__filters">
        <legend>{files ? t.ledger.filters : t.filters}</legend>
        {FILTERED.map(filterControl)}
        {chosen.length > 0 && (
          <button type="button" className="edzio-ledger__clear" onClick={() => apply([])}>
            {t.clear}
          </button>
        )}
      </fieldset>
      <p className="edzio-ledger__count" aria-live="polite">
        {(files ? t.ledger : t).shown(formatCount(matches(records, columnFilters), locale), formatCount(total, locale))}
      </p>
      {rows.length === 0 ? (
        <p className="edzio-ledger__state" data-ledger-empty="">
          {files ? t.ledger.noMatch : t.noMatch}
        </p>
      ) : boxed ? (
        <section
          ref={scrollRef}
          className="edzio-ledger__scroll"
          // biome-ignore lint/a11y/noNoninteractiveTabindex: a scrollable region must take keyboard focus (WCAG 2.1.1)
          tabIndex={0}
          aria-label={files ? t.ledger.region : t.region}
        >
          {body}
        </section>
      ) : (
        body
      )}
      <Errata items={errata} locale={locale} id={`${id}-errata`} showStudy={!seen} />
    </div>
  );
}

export default LedgerTable;
