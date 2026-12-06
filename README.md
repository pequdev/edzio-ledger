<p><img src="docs/assets/edzio-logo.svg" alt="E.D.Z.I.O. logo: black pixel letters on lime, with a magenta bar" width="200"></p>

# EDZIO Ledger

A federated interface for the evidence of [EDZIO](https://github.com/pequdev/edzio), the research engine behind the [pequ.dev publications](https://pequ.dev/publications/):
every public claim with its source, its dates and its verdict (PASS, FAIL, UNKNOWN). It is built and released
on its own, and pequ.dev loads it at runtime through Module Federation, with a versioned contract and a static
fallback when it can't.

<p align="center"><img src="docs/assets/edzio-header.jpg" alt="A pixel-art researcher in front of a lime card of manifolds, vectors and formulas, one symbol hidden under a magenta bar" width="100%"></p>

Status: design. Start with [RFC-001](docs/rfc-001-edzio-ledger-remote.md).

Data: only claims the published reports already state. No private research data, no person-level data.

Licence: [MIT](LICENSE). The EDZIO name, logo and header graphic (`docs/assets/`) are © 2026 pequ.dev, all rights
reserved, and are not covered by the MIT licence.
