# Component registry

What exists, so new work composes from it instead of inventing (RFC-001 §8). Update this page in the same change
that adds or changes a part.

## Components
| Part | File | Use |
|---|---|---|
| `LedgerTable` | `src/LedgerTable.tsx` | The ledger. Props: `claims`, `locale`, `study?` (fixes the study, hides its filter), `status?` (`ready`, `loading`, `error`), `evidence?` (the file manifest: files become rows of the same table), `evidenceBaseUrl?`, `visibility?` (`private` shows a notice and no data), `onEvent?`. Columns are module-level TanStack Table v9 definitions; headers and cells render from `strings`. |
| `mount` | `src/mount.tsx` | Renders `LedgerTable` with this bundle's React into a host node; one root per node; reports `mounted` once after commit; returns `unmount`. |
| `strings` | `src/strings.ts` | Every interface string, `en` and `pl`. Accessible names come from here. |
| `ledger-format` | `packages/ledger-format/index.ts` | `formatCaptured(iso, locale)`, `formatCount(n, locale)`. Shared through federation at `^2.0.0`. |
| `contract` | `src/contract.ts` | `parse`, `compatible(expected, offered)`, `readPointer(body)`. |
| `sample` | `src/sample.ts` | `sampleClaims` (three synthetic claims: one per verdict, one without a source), `manyClaims(n)`. |
| `violations` | `src/axe.ts` | axe-core on a rendered node, for component tests. |

## Tokens (`src/ledger.css`)
Custom properties on `.edzio-ledger`, from pequ.dev's tokens; a host may override them.

| Token | Value | Meaning |
|---|---|---|
| `--edzio-ink` | `rgb(12 12 12)` | text, rules, borders |
| `--edzio-paper` | `rgb(255 255 255)` | background |
| `--edzio-muted` | `rgb(84 84 84)` | labels, captions, counts |
| `--edzio-rule` | `rgb(12 12 12 / 0.16)` | row lines |
| `--edzio-primary` | `rgb(217 28 92)` | Contradicted; focus ring |
| `--edzio-secondary` | `rgb(214 222 35)` | Backed |
| `--edzio-font` | Helvetica Neue stack | everything |

## Class names
BEM under `edzio-ledger`: `__filters`, `__filter`, `__clear`, `__count`, `__state`, `__scroll`, `__table`, `__sort`,
`__arrow`, `__spacer`, `__none`, `__verdict` (with `data-verdict`). Cells carry `data-col` and `data-label`; the
card layout (below 56rem of the ledger's width) reads `data-label`.

## Patterns
- A new string: add it to both locales in `strings.ts`; never write interface text in a component.
- A new column: add the accessor to `columns` (module level), its label key to `strings`, its cell to `cell()`.
- A new event: add it to `LedgerEvent` in `src/types.ts` (a contract minor bump) and emit it from an event handler
  or an effect, never during render.
- Test data: never change `sampleClaims`; other tests rely on it. Copy it and change the copy in your test.
- A new state or variant: a component test with axe (`violations`) in the same change.
