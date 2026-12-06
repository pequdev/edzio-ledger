`packages/ledger-format` has no tests. Add Rstest tests for it next to the package (`formatCaptured` with valid dates
in English and Polish and an invalid date, which is returned as given; `formatCount`), and make `bun run test` run
them.
