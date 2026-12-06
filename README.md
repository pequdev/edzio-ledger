<p><img src="docs/assets/edzio-logo.svg" alt="E.D.Z.I.O. logo: black pixel letters on lime, with a magenta bar" width="200"></p>

# EDZIO Ledger

A federated interface for the evidence of [EDZIO](https://github.com/pequdev/edzio), the research engine behind the [pequ.dev publications](https://pequ.dev/publications/):
every public claim with its source, its dates and its verdict (PASS, FAIL, UNKNOWN). It is built and released
on its own, and pequ.dev loads it at runtime through Module Federation, with a versioned contract and a static
fallback when it can't.

<p align="center"><img src="docs/assets/edzio-header.jpg" alt="A pixel-art researcher in front of a lime card of manifolds, vectors and formulas, one symbol hidden under a magenta bar" width="100%"></p>

Status: scaffold (v0.1.0): both containers build with stubs, tests and CI in place. Design:
[RFC-001](docs/rfc-001-edzio-ledger-remote.md). Rules for people and agents: [AGENTS.md](AGENTS.md).

```bash
npx bun@1.4.5 install
npx bun@1.4.5 run dev            # the remote's own page with sample claims
npx bun@1.4.5 run quality:gate   # lint, typecheck, tests, build, container tests, release dry run
```

Releases: tag `v<version>` (matching `package.json`) and the release workflow publishes `/v<version>/` and moves
`/contract-<major>.json` on the `gh-pages` branch, served by GitHub Pages.

Data: only claims the published reports already state. No private research data, no person-level data.

Licence: [MIT](LICENSE). The EDZIO name, logo and header graphic (`docs/assets/`) are © 2026 pequ.dev, all rights
reserved, and are not covered by the MIT licence.
