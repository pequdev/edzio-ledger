<p><img src="docs/assets/edzio-logo.svg" alt="E.D.Z.I.O. logo: black pixel letters on lime, with a magenta bar" width="200"></p>

# EDZIO Ledger

A federated interface for the evidence of [EDZIO](https://github.com/pequdev/edzio), the research engine behind the [pequ.dev publications](https://pequ.dev/publications/):
every public claim with its source, its capture date and its evidence (backed, contradicted, no source). It is built
and released
on its own, and pequ.dev loads it at runtime through Module Federation, with a versioned contract and a static
fallback when it can't.

<p align="center"><img src="docs/assets/edzio-header.jpg" alt="A pixel-art researcher in front of a lime card of manifolds, vectors and formulas, one symbol hidden under a magenta bar" width="100%"></p>

Status: the table (BRO-240): filters, sorting, states and virtualisation on TanStack Table, pequ.dev's tokens,
WCAG 2.2 AA; two consumers in this repo (a React 19 shell that lends its React, and a plain page without React),
checked in Chrome at 1440 and 375. Design:
[RFC-001](docs/rfc-001-edzio-ledger-remote.md). Rules for people and agents: [AGENTS.md](AGENTS.md).

```bash
npx bun@1.4.5 install
npx bun@1.4.5 run dev            # the remote's own page with sample claims
npx bun@1.4.5 run build && npx bun@1.4.5 run build:shell
npx bun@1.4.5 run serve          # http://127.0.0.1:3011/ (React 19 shell) and /plain.html (plain host)
npx bun@1.4.5 run quality:gate   # lint, typecheck, tests, build, container and consumer tests, release dry run
```

Agent evaluation: ten frozen tasks run by Claude Code unsupervised, prediction frozen first; 9 of 10 passed
first time, 10 of 10 within one retry, Brier 0.117. [Results](eval/results.md), [protocol](eval/README.md).

The consumer test drives the installed Chrome (`CHROME_CHANNEL` to pick another); screenshots land in
`out/consumers/`.

Releases: tag `v<version>` (matching `package.json`) and the release workflow publishes `/v<version>/` and moves
`/contract-<major>.json` on the `gh-pages` branch, served by GitHub Pages.

Data: the claims the published reports state, and in `evidence/` the open editions of the research files with a manifest of every file by tier (open or held; [evidence/README.md](evidence/README.md)). No private research data, no person-level data. Open data is CC BY 4.0.

Licence: [MIT](LICENSE). The EDZIO name, logo and header graphic (`docs/assets/`) are © 2026 pequ.dev, all rights
reserved, and are not covered by the MIT licence.
