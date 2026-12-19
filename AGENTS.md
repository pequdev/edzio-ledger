# AGENTS.md: how to work in EDZIO Ledger

Read [RFC-001](docs/rfc-001-edzio-ledger-remote.md) first. These rules hold for people and agents alike; the gates
below enforce most of them.

## What this is
A federated interface for EDZIO's public claims. One build ships two Module Federation containers
(`module-federation.config.ts`):
- `edzio_ledger` (`dist/`): `./mount` renders with its own React 19 into a node the host gives it; `shared: {}`.
- `edzio_ledger_react19` (`dist/react-19/`): `./LedgerTable` for React 19 hosts; React is consumed from the host
  (`import: false`, strict singleton), never bundled. It also shares `ledger-format` (`packages/ledger-format`)
  at `^2.0.0`, not as a singleton: a host's 2.x copy is borrowed, a 1.x copy is refused and its own is used.

Two consumers live in `shell/` and are never released: the React 19 shell (`rsbuild.config.shell.ts`, a Module
Federation host that lends React and offers `ledger-format` 1.4.0 for the skew test) and `shell/public/plain.html`
(no React, no federation runtime: the pequ.dev path). `scripts/serve.mjs` serves them with `dist/` under
`/remote/`; `scripts/consumers.mjs` checks both in Chrome.

## Rules
- **Contract first.** `src/types.ts` is the API between host and remote. A breaking change bumps `contract` in
  `package.json` (major); an addition bumps its minor. Never break a contract inside a major.
- **Who owns React.** Never add `shared` entries to `edzio_ledger`; never let `edzio_ledger_react19` bundle React.
  `tests/containers.federation.test.ts` fails if either happens.
- **Releases are immutable.** A published `/v<semver>/` is never changed; a fix is a new version. Rollback means
  repointing `contract-<major>.json`.
- **Availability is not the HTTP status.** A static host can answer a missing file with HTML and 200; read the
  body (`readPointer` in `src/contract.ts`).
- **Data:** public claims, and in `evidence/` only what a study's export script writes: open editions that passed its leak check, and `manifest.json`. Never hand-edit `evidence/`, never add a held file's content or path. The sample claims in `src/sample.ts` are synthetic.
- **Text:** interface strings live in `src/strings.ts`, in English and Polish. Accessible names come from there.
  The verdict column is **Evidence** / **Dowód** (Backed, Contradicted, No source): the evidence state of a
  number, never a score a company passed or failed.
- **Look:** `src/ledger.css`, from pequ.dev's tokens as `--edzio-*` custom properties a host may override. One
  meaning per verdict colour, and every verdict also in words. Rows become cards below 56rem of the ledger's
  own width (a container query), never by viewport.
- **Table:** TanStack Table v9 owns filtering, faceting and sorting; markup and accessibility are ours. Columns
  and features stay at module level. Rows virtualise from `VIRTUALISE_FROM` up, with spacer rows so the markup
  stays a table.
- **Accessibility:** WCAG 2.2 AA. Table semantics, captions, visible focus, sort buttons with `aria-sort`, labelled
  filters, a live count; axe runs in the component tests and, with colour contrast, in the consumer test.
- **Tests:** no sleeps, no real-time waits, no polling loops, no `.only`, no unexplained skips; no `@ts-ignore`,
  no `any`, no non-null assertions.
- **Stable keys:** React keys come from data ids, never from indexes of dynamic lists or generated ids.
- **Generated code** is never edited by hand: `src/generated/` (gitignored) comes from `scripts/codegen.mjs`
  (BRO-239), which `build`, `type:check` and `test` run. The schema in `contract/` is a verbatim copy from
  pequdev/edzio, checked against the sha256 in `contract/source.json`; take a new one with
  `node scripts/codegen.mjs --sync ../edzio`, never by editing it.

## Gates (run before every commit)
```bash
npx bun@1.4.5 install --frozen-lockfile
npx bun@1.4.5 run quality:gate   # Biome, typecheck, unit and component tests, build, container tests,
                                 # both consumers in Chrome at 1440 and 375 (axe), release dry run
```
