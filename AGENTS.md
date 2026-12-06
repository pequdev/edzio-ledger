# AGENTS.md: how to work in EDZIO Ledger

Read [RFC-001](docs/rfc-001-edzio-ledger-remote.md) first. These rules hold for people and agents alike; the gates
below enforce most of them.

## What this is
A federated interface for EDZIO's public claims. One build ships two Module Federation containers
(`module-federation.config.ts`):
- `edzio_ledger` (`dist/`): `./mount` renders with its own React 19 into a node the host gives it; `shared: {}`.
- `edzio_ledger_react19` (`dist/react-19/`): `./LedgerTable` for React 19 hosts; React is consumed from the host
  (`import: false`, strict singleton), never bundled.

## Rules
- **Contract first.** `src/types.ts` is the API between host and remote. A breaking change bumps `contract` in
  `package.json` (major); an addition bumps its minor. Never break a contract inside a major.
- **Who owns React.** Never add `shared` entries to `edzio_ledger`; never let `edzio_ledger_react19` bundle React.
  `tests/containers.federation.test.ts` fails if either happens.
- **Releases are immutable.** A published `/v<semver>/` is never changed; a fix is a new version. Rollback means
  repointing `contract-<major>.json`.
- **Availability is not the HTTP status.** A static host can answer a missing file with HTML and 200; read the
  body (`readPointer` in `src/contract.ts`).
- **Data:** only public claims. The sample claims in `src/sample.ts` are synthetic; never add research data here.
- **Text:** interface strings live in `src/strings.ts`, in English and Polish. Accessible names come from there.
- **Accessibility:** WCAG 2.2 AA. Table semantics, captions, visible focus; axe runs in the component tests.
- **Tests:** no sleeps, no real-time waits, no polling loops, no `.only`, no unexplained skips; no `@ts-ignore`,
  no `any`, no non-null assertions.
- **Stable keys:** React keys come from data ids, never from indexes of dynamic lists or generated ids.
- **Generated code** (BRO-239: types from EDZIO's schema) is never edited by hand.

## Gates (run before every commit)
```bash
npx bun@1.4.5 install --frozen-lockfile
npx bun@1.4.5 run quality:gate   # Biome, typecheck, unit and component tests, build, container tests, release dry run
```
