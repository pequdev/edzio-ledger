// src/LedgerTable.tsx: the ledger as a table (BRO-240). TanStack Table owns filtering, faceting and sorting; this
// component owns the markup, the states and accessibility. Rows virtualise from VIRTUALISE_FROM claims up, with
// spacer rows so the markup stays a real table. Exposed by the React 19 container, and rendered by ./mount for hosts
// on another React major.
import {
  type ColumnFiltersState,
  columnFacetingFeature,
  columnFilteringFeature,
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
import { type ReactNode, useId, useRef, useState } from 'react';

import './ledger.css';
import { type Strings, strings } from './strings';
import type { LedgerProps, PublicClaim, Study, Verdict } from './types';

// From this many rows the body renders only what is in view. Below it every row is in the DOM (find in page works).
export const VIRTUALISE_FROM = 200;
const ROW_ESTIMATE = 56;

const VERDICT_ORDER: Record<Verdict, number> = { PASS: 0, FAIL: 1, UNKNOWN: 2 };
const FILTERED = ['study', 'check', 'verdict'] as const;
type Filtered = (typeof FILTERED)[number];
type ColumnId = 'claim' | Filtered | 'source' | 'captured';

const features = tableFeatures({
  columnFilteringFeature,
  filteredRowModel: createFilteredRowModel(),
  filterFns: { equals: filterFn_equals },
  columnFacetingFeature,
  facetedRowModel: createFacetedRowModel(),
  facetedUniqueValues: createFacetedUniqueValues(),
  rowSortingFeature,
  sortedRowModel: createSortedRowModel(),
  sortFns: { text: sortFn_text },
});

const helper = createColumnHelper<typeof features, PublicClaim>();
// Headers and cells are rendered below from `strings`, so the columns stay module-level and locale-free.
const columns = helper.columns([
  helper.accessor('claim', { sortFn: 'text' }),
  helper.accessor('study', { filterFn: 'equals', sortFn: 'text' }),
  helper.accessor('check', { filterFn: 'equals', sortFn: 'text' }),
  helper.accessor((c) => c.source.url ?? '', { id: 'source', sortFn: 'text' }),
  helper.accessor((c) => c.source.captured, { id: 'captured', sortFn: 'text' }),
  helper.accessor('verdict', {
    filterFn: 'equals',
    sortFn: (a, b) => VERDICT_ORDER[a.original.verdict] - VERDICT_ORDER[b.original.verdict],
  }),
]);

const label = (t: Strings, col: ColumnId): string => t[col];

function sourceCell(c: PublicClaim, t: Strings): ReactNode {
  if (!c.source.url) return <span className="edzio-ledger__none">{t.noSource}</span>;
  const url = new URL(c.source.url);
  // Break long addresses after a slash, never inside a word.
  const parts = `${url.hostname}${url.pathname === '/' ? '' : url.pathname.replace(/\/$/, '')}`.split('/');
  return (
    <a href={c.source.url}>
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

function cell(col: ColumnId, c: PublicClaim, t: Strings, locale: string): ReactNode {
  switch (col) {
    case 'claim':
      return c.claim;
    case 'study':
      return t.studies[c.study];
    case 'check':
      return c.check;
    case 'source':
      return sourceCell(c, t);
    case 'captured':
      return <time dateTime={c.source.captured}>{formatCaptured(c.source.captured, locale)}</time>;
    case 'verdict':
      return (
        <span className="edzio-ledger__verdict" data-verdict={c.verdict}>
          {t.verdicts[c.verdict]}
        </span>
      );
  }
}

const ariaSort = (dir: false | 'asc' | 'desc') =>
  dir === 'asc' ? 'ascending' : dir === 'desc' ? 'descending' : undefined;

const matches = (claims: PublicClaim[], filters: ColumnFiltersState) =>
  claims.filter((c) => filters.every((f) => c[f.id as Filtered] === f.value)).length;

export function LedgerTable({ claims, locale, study, status = 'ready', onEvent }: LedgerProps) {
  const t = strings[locale];
  const id = useId();
  const scrollRef = useRef<HTMLElement>(null);
  const [sorting, setSorting] = useState<SortingState>([]);
  const [chosen, setChosen] = useState<ColumnFiltersState>([]);
  // A study fixed by the host always wins over a study chosen in the filter.
  const withStudy = (filters: ColumnFiltersState): ColumnFiltersState =>
    study ? [...filters.filter((f) => f.id !== 'study'), { id: 'study', value: study }] : filters;
  const columnFilters = withStudy(chosen);

  const table = useTable({
    features,
    columns,
    data: claims,
    getRowId: (c) => c.id,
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
  if (status === 'loading') return state(t.loading, { role: 'status', 'data-ledger-state': 'loading' });
  if (status === 'error') return state(t.error, { role: 'alert', 'data-ledger-state': 'error' });
  if (claims.length === 0) return state(t.empty, { 'data-ledger-empty': '' });

  const filterValue = (filters: ColumnFiltersState, col: Filtered) =>
    filters.find((f) => f.id === col)?.value as string | undefined;
  const apply = (next: ColumnFiltersState) => {
    setChosen(next);
    const all = withStudy(next);
    onEvent?.({
      type: 'filtered',
      study: filterValue(all, 'study') as Study | undefined,
      verdict: filterValue(all, 'verdict') as Verdict | undefined,
      check: filterValue(all, 'check'),
      shown: matches(claims, all),
    });
  };
  const choose = (col: Filtered, value: string) =>
    apply([...chosen.filter((f) => f.id !== col), ...(value ? [{ id: col, value }] : [])]);

  const optionText = (col: Filtered, value: string): string => {
    if (col === 'study') return t.studies[value as Study] ?? value;
    if (col === 'verdict') return t.verdicts[value as Verdict] ?? value;
    return value;
  };
  const filterControl = (col: Filtered) => {
    if (col === 'study' && study) return null;
    const counts = table.getColumn(col)?.getFacetedUniqueValues() ?? new Map<unknown, number>();
    const values = [...counts.keys()]
      .map(String)
      .sort((a, b) =>
        col === 'verdict'
          ? VERDICT_ORDER[a as Verdict] - VERDICT_ORDER[b as Verdict]
          : optionText(col, a).localeCompare(optionText(col, b), locale),
      );
    const selectId = `${id}-${col}`;
    return (
      <div className="edzio-ledger__filter" key={col}>
        <label htmlFor={selectId}>{label(t, col)}</label>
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

  const total = matches(claims, withStudy([]));
  const items = virtual ? virtualizer.getVirtualItems() : [];
  const first = items[0];
  const last = items[items.length - 1];
  const padTop = first ? first.start : 0;
  const padBottom = last ? virtualizer.getTotalSize() - last.end : 0;
  const shown = virtual
    ? items.map((v) => ({ row: rows[v.index], index: v.index }))
    : rows.map((row, index) => ({ row, index }));
  const headers = table.getHeaderGroups()[0]?.headers ?? [];

  const body = (
    <table
      className="edzio-ledger__table"
      data-ledger=""
      data-virtual={virtual ? '' : undefined}
      aria-rowcount={virtual ? rows.length + 1 : undefined}
    >
      <caption>{t.caption}</caption>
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
                  aria-label={t.sortBy(label(t, col))}
                >
                  {label(t, col)}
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
              aria-rowindex={virtual ? index + 2 : undefined}
              ref={virtual ? virtualizer.measureElement : undefined}
            >
              {headers.map((h) => {
                const col = h.column.id as ColumnId;
                return col === 'claim' ? (
                  <th key={col} scope="row" data-label={label(t, col)} data-col={col}>
                    {cell(col, c, t, locale)}
                  </th>
                ) : (
                  <td key={col} data-label={label(t, col)} data-col={col}>
                    {cell(col, c, t, locale)}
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
      <fieldset className="edzio-ledger__filters">
        <legend>{t.filters}</legend>
        {FILTERED.map(filterControl)}
        {chosen.length > 0 && (
          <button type="button" className="edzio-ledger__clear" onClick={() => apply([])}>
            {t.clear}
          </button>
        )}
      </fieldset>
      <p className="edzio-ledger__count" aria-live="polite">
        {t.shown(formatCount(rows.length, locale), formatCount(total, locale))}
      </p>
      {rows.length === 0 ? (
        <p className="edzio-ledger__state" data-ledger-empty="">
          {t.noMatch}
        </p>
      ) : virtual ? (
        // biome-ignore lint/a11y/noNoninteractiveTabindex: a scrollable region must take keyboard focus (WCAG 2.1.1)
        <section ref={scrollRef} className="edzio-ledger__scroll" tabIndex={0} aria-label={t.region}>
          {body}
        </section>
      ) : (
        body
      )}
    </div>
  );
}

export default LedgerTable;
