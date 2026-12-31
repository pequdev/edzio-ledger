# RFC-001: EDZIO Ledger, a federated remote for pequ.dev

Status: **draft** (6 December 2026). Host: [pequ.dev](https://pequ.dev). Engine: EDZIO, the research engine
behind the [pequ.dev publications](https://pequ.dev/publications/).

## 1. Problem

pequ.dev ("the host") is a static React 16 + MUI v4 site built by Vite and deployed to GitHub
Pages. EDZIO's four publications state numbers that come from an evidence ledger, but a reader can't browse
that ledger: each claim with its source, its dates and its verdict (PASS, FAIL, UNKNOWN).

We want one interface that:
- ships and rolls back **independently** of the host;
- is written in TypeScript on a current React, while the host stays on React 16;
- never breaks the host page when it is missing, slow, broken or incompatible;
- is held to a **contract** that can't drift from EDZIO's JSON Schemas.

Non-goals: a framework, a server, authentication, person-level data, anything from `data/research/*`
that the public PDFs don't already state.

## 2. Constraints

| Constraint | Source |
|---|---|
| Host React 16, no upgrade in this work | the host's MUI v4 peer range |
| Static hosting only, no server | GitHub Pages |
| Content is prerendered for crawlers; client-only parts are skipped in the snapshot | the host's prerender step |
| Third-party requests never gate rendering | the host's rules |
| One contract: EDZIO's JSON Schemas are the source of truth | EDZIO's schemas and contract map |
| Public claims only: what the published reports already state; three of the four studies have a public claim set | EDZIO's report claims |

## 3. Options

| | Option | For | Against |
|---|---|---|---|
| A | **iframe** of a separately deployed page | total isolation, any stack | no shared styling or height, poor a11y and focus flow, no SEO for the content, a second scroll context |
| B | **Build-time package** (npm) consumed by the host | simplest, typed | releases only with the host: no independent deploy; React 19 code can't run in a React 16 tree |
| C | **Module Federation, React shared as a singleton** | one React, smallest bundle | impossible across React 16 and 19; a singleton mismatch fails at runtime |
| D | **Module Federation, framework-agnostic `mount(el, props) → unmount`**, the remote owns its React | independent deploy, isolates React versions, typed contract, a real failure surface to test | the remote ships its own React (about 60 kB gzip); two React trees on one page |

## 4. Decision

**D for the host, plus a second container that shares React for same-major consumers.**

- One build ships **two containers**, because `shared` is set per container, not per exposed module:
  - `edzio_ledger` at `/v<semver>/embedded.js`: exposes `./mount` and `./types`, `shared: {}`. For pequ.dev
    (React 16) and any host on another major.
  - `edzio_ledger_react19` at `/v<semver>/react-19/embedded.js`: exposes `./LedgerTable` and `./types`;
    `react`, `react-dom`, `react/jsx-runtime`, `react-dom/client` are consumed from the host as strict
    singletons (`import: false`, `requiredVersion` on React 19). For a TypeScript shell on React 19, in this repo.
- **Prior art:** Redpanda Console ships the same split (`rp_console` with `./BridgeApp`, a React 19 root in a
  React 18 host, `shared: {}`, and `rp_console_react19` with React consumed as a singleton;
  `frontend/src/federation/README.md` and `module-federation.config.ts`, read 6 Dec 2026, BSL, nothing
  copied). Their README also documents two traps this RFC adopts as rules (§6).
- Stack, close to Redpanda Console's public frontend, whose federation work is the closest prior art: React 19,
  TypeScript strict, Bun, Rsbuild with `@module-federation/rsbuild-plugin` and `@module-federation/bridge-react`,
  Rstest, TanStack Table and Virtual (Query in the stretch), Tailwind 4 with pequ.dev's design tokens, Biome, axe-core.

## 5. The contract

```ts
// ./types (generated types, then hand-written API)
export interface MountProps {
  claims: PublicClaim[];          // generated from EDZIO's claim schema
  locale: 'en' | 'pl';
  study?: 'euro' | 's3' | 'zalando' | 'tickmill' | 'federation' | '1global';
  onEvent?: (e: LedgerEvent) => void;   // mounted, filtered, error: the host's telemetry hook
}
export type Unmount = () => void;
export function mount(el: HTMLElement, props: MountProps): Unmount;
```

- **Types come from the schema.** EDZIO's JSON Schema for a public claim → TypeScript types at build time.
  A contract test validates the exported claims with both Python `jsonschema` and `ajv` (EDZIO's existing
  rule) and type-checks a fixture against the generated types. Built in BRO-239: `contract/` holds the schema
  copied verbatim from pequdev/edzio with its commit and sha256 (`contract/source.json`); `scripts/codegen.mjs`
  (run by `build`, `type:check` and `test`) writes `src/generated/public-claims.ts` and the fixtures as
  `satisfies PublicClaimSet`; `PublicClaim` in `src/types.ts` is the generated record with two refinements
  (`study` narrowed to the studies the remote has words for, `quote` optional within contract 1.x).
  `src/public-claims.contract.test.ts` runs ajv over `fixtures/public-claims/` and checks that the pointer a
  release writes (`src/pointer.ts`, shared with `scripts/release.mjs`) carries the package's contract.
- **Evidence and records (contract 1.2.0).** EDZIO's export gives each claim `evidence`: the study records behind
  it as public metadata (file, path, the file's sha256, the value when it is a number or the claim's own words, the
  nearest source address); the records stay private. The published sets in `fixtures/public-claims/` are those
  exports, so a claim's line there is its public record. A host may pass `record`, that line's GitHub address at the
  release tag; the Source column links each claim there. Claims of one study that share their wording (one sentence
  stating several values) show as one row with every check and record; counts stay in claims.
- **Who passes the data.** The host passes `claims` (already in its build as static JSON, prerendered as a
  plain table). The remote never fetches in the MVP, so the remote can't show data the host doesn't have.
  The stretch (B3) moves fetching into the remote with TanStack Query and a protobuf message checked against
  the same schema.
- **Evidence ledger (contract 1.8.0; the evidence log of 1.5.0).** Each release also holds
  `v<semver>/evidence/manifest.json`, a copy of `evidence/manifest.json` (every research file by tier, open or held). The
  host fetches it beside the release's `mf-manifest.json` and passes it as `evidence`. Claims and files are then rows of
  one table, with one filter bar and one count. Under Rule 1 an HTML page, bad JSON or another `schema` counts as absent,
  and the table shows the claims alone, as in 1.7. Open files link to the repository at the release tag. `EvidenceLog`
  stays exposed for React 19 hosts and renders the same table without claims.
- **What is empty (contract 1.9.0).** An evidence entry may carry `content` (`blank`: a form nobody filled in;
  `word-count`: another site's text, replaced by its length and hash) and `empty_fields` (columns without a value in any
  row). A blank form reads "Not filled in" instead of "Open", with its own filter option; the `filtered` event still
  reports `tier: 'open'`. A host on 1.8 that passes a newer manifest, or the reverse, only misses the notes.
- **Errata (contract 1.10.0).** The manifest may carry `errata`: the errors found after a study was published, each with
  its date, what was wrong, how it came out and what the study says now, per language (English is always there). They
  show in a small table under the ledger, and the summary line counts them and links there. A host on 1.9 that passes a
  newer manifest, or the reverse, only misses them.
- **Private studies (contract 1.8.0).** `visibility: 'private'` shows a notice and drops any claims or files passed with
  it. It is the second lock: a private study's claims and files never leave the host's export.
- **Versioning.** The contract is semver, separate from the release version. Major = a breaking change to
  `MountProps` or the claim shape. The host declares the contract major it speaks.

## 6. Release path and loading

- Every release is immutable at `/v<semver>/` (both containers and their `mf-manifest.json`).
- One **pointer file per contract major**, `/contract-1.json`:
  `{ "release": "1.4.2", "contract": "1.3.0", "manifest": "v1.4.2/mf-manifest.json", "react19Manifest": "v1.4.2/react-19/mf-manifest.json", "sha256": "…" }`, paths relative to the pointer.
- The host fetches the pointer (2 s timeout), checks `contract` against its own major, then the manifest,
  then loads the entry. Rollback = repoint. A `CHANGELOG.md` records each release and each repoint.
- **Rule 1, availability is not the HTTP status.** A static host can answer a missing file with an HTML page
  and 200. The host treats HTML content, a manifest that doesn't parse, a missing container global, an
  incompatible share scope or a failed module load as *unavailable*. (Learnt from Redpanda Console's README.)
- **Rule 2, check before executing.** The pointer and the manifest are read and checked before any remote
  script runs.
- **Fallback.** Any failure, a timeout (5 s total) or an error thrown inside the remote → an error boundary
  and the host's own static table of the same claims (built and prerendered by the host). The page reads
  the same with or without the remote; the remote adds filtering, sorting and virtualisation.
- **State for tests and the synthetic check.** The host's mount node carries
  `data-remote-state="loading|mounted|fallback"`, `data-remote-release`, `data-remote-ms`.
- **Prerender.** The remote never loads under `isPrerender()`; the snapshot holds the static table.

## 7. Tests: what, where, budget

| Level | What | Tool | Runs in | Budget |
|---|---|---|---|---|
| Unit | filters, sorting, formatting, verdict logic | Rstest | remote CI on every push | < 10 s |
| Component | table, filters, empty and error states; axe on each | Rstest (happy-dom), axe-core | remote CI | < 30 s |
| Contract | exported claims valid in `jsonschema` and `ajv`; generated types compile against fixtures; pointer `contract` matches the package | pytest (EDZIO), Rstest, `tsc` | host CI and remote CI | < 20 s |
| Federation | both containers built for real: names, exposes, who owns React, ASCII bundles, `ledger-format` shared at `^2.0.0` and not a singleton | Rstest federation config | remote CI | < 60 s |
| Consumers | the React 19 shell (`shell/`, lends one React) and the plain host (no React) in Chrome at 1440 and 375, en and pl: every published claim, no sideways scroll, axe with colour contrast; the skew test (the shell offers `ledger-format` 1.4.0, the remote needs 2.x → own copy, read from the share scope and logged) | Playwright (`scripts/consumers.mjs`) | remote CI | < 60 s |
| End to end | host + remote in Chrome at 1440 and 375: up, down, slow, broken, contract mismatch | Playwright (`npm run ledger:e2e` on the host) | host CI, against the host's fresh build and the live pointer | < 3 min |
| Real broken release | a deliberately broken build at `/preview/v0.0.0-broken/` (manifest changed after its sha256 was taken; `scripts/preview-broken.mjs`) with `/preview/contract-1.json`; the live host aimed at the preview path refuses it with `integrity`, recorded | Playwright (`ledger:synthetic --remote … --expect integrity` on the host) | production host, once per contract major | manual trigger |
| Synthetic check | live pequ.dev: mounted?, which release, how long | scheduled GitHub Actions + Playwright, opens an issue on failure; [runbook](runbook-synthetic-check.md) | production, every 6 h | < 2 min |

Lint policy as Redpanda Console does it: no real-time waits or polling loops in tests, no wall clock, no
unreasoned skips, reasons on every suppression, no `@ts-ignore`.

## 8. Agents

The remote is built mostly by Claude Code, under rules it can check by itself:
- `AGENTS.md` (stack, contract, the rules in §6 and §7, what not to touch: generated types);
- a small component registry with tokens, so UI work composes rather than invents;
- gates: `tsc`, Biome, the lint policy, Rstest, axe, visual snapshots.

**Measured evaluation:** 10 frozen tasks, a pass rate predicted and
frozen before the runs, per task first-time pass, retries and human fixes, a Brier score. Results are
published whatever they are: [eval/results.md](../eval/results.md) (BRO-240: 9 of 10 first time, predicted 79.5%).

## 9. Rollback and failure

| Failure | What the reader sees | What recovers it |
|---|---|---|
| Remote host down, slow | the static table | nothing needed; the synthetic check opens an issue |
| Bad release | the static table (contract or load failure) or a broken table (logic bug) | repoint `/contract-1.json` to the last good release |
| Breaking contract change | the static table, a console warning | publish under `/contract-2.json`; the host moves when it is ready |
| Host bug in the loader | the static table | the host's own release and rollback |

## 10. Wording rules

"Deployed and loaded on pequ.dev", never "running in production at scale". The synthetic check is a
synthetic check, not real-user monitoring. The bridge choice is credited to its prior art.

## 11. Open questions

1. RTV EURO AGD: build a public claim set from the Polish report's stated numbers, or show three studies.
2. ~~The TypeScript shell: a page in the remote's own Pages site, or a separate tiny repo?~~ Settled in BRO-240:
   in this repo under `shell/`, built into `dist-shell/` and served beside `dist/` by `scripts/serve.mjs`; not
   released.
3. The pointer, the manifest and the containers are served from the remote's own Pages site, so they are
   cross-origin for pequ.dev. GitHub Pages is expected to allow cross-origin GET; to verify before
   anything depends on it.
