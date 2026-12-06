# Agent evaluation: results

Ten small tasks on EDZIO Ledger, run by Claude Code headless and unsupervised (claude-opus-5-5),
each in a fresh copy of the repo. Protocol: [README](README.md). Prediction frozen at 2026-12-06T16:18:18Z
(digest `ae9a448f5045…`), before the first run.

| | Predicted | Measured |
|---|---|---|
| First-time pass rate | 80% | 90% (9 of 10) |
| Pass after at most two retries | | 100% (10 of 10) |
| Brier score (first-time pass) | | 0.117 (one rate for all tasks: 0.101) |
| Cost, time | | $6.23, 17 min of agent time |

| Task | p | First-time pass | Retries | Human fix | Attempt 1: gate / acceptance | Turns | Cost | Change |
|---|---|---|---|---|---|---|---|---|
| T01-quote | 0.85 | no | 1 | 0 | pass / fail | 38 | $1.49 | 5 files changed, 57 insertions(+), 4 deletions(-) |
| T02-search | 0.75 | yes | 0 | 0 | pass / pass | 33 | $0.86 |  5 files changed, 73 insertions(+), 7 deletions(-) |
| T03-format-value | 0.70 | yes | 0 | 0 | pass / pass | 17 | $0.48 |  4 files changed, 91 insertions(+), 5 deletions(-) |
| T04-sorted-event | 0.75 | yes | 0 | 0 | pass / pass | 20 | $0.51 |  5 files changed, 49 insertions(+), 6 deletions(-) |
| T05-pointer-url | 0.90 | yes | 0 | 0 | pass / pass | 11 | $0.28 |  3 files changed, 27 insertions(+), 2 deletions(-) |
| T06-pointer-sha | 0.90 | yes | 0 | 0 | pass / pass | 16 | $0.34 |  3 files changed, 27 insertions(+), 4 deletions(-) |
| T07-invalid-source | 0.70 | yes | 0 | 0 | pass / pass | 26 | $0.61 |  5 files changed, 98 insertions(+), 5 deletions(-) |
| T08-german | 0.75 | yes | 0 | 0 | pass / pass | 28 | $0.72 |  10 files changed, 76 insertions(+), 16 deletions(-) |
| T09-compact | 0.85 | yes | 0 | 0 | pass / pass | 29 | $0.61 |  7 files changed, 76 insertions(+), 7 deletions(-) |
| T10-format-tests | 0.80 | yes | 0 | 0 | pass / pass | 14 | $0.33 |  3 files changed, 38 insertions(+), 3 deletions(-) |

"Human fix" is 1 when the task still failed after two retries: a person would have had to finish it. No person
edited any run. Diffs: `results/<task>.diff`; every attempt's output: `results/<task>.json`.

## Reading
- **Underconfident.** 9 of 10 first-time passes against a predicted 8; every task passed within one retry.
- **The ranking was no better than one flat rate.** The only miss, T01, was one of the tasks rated most likely
  (0.85), so the per-task probabilities (Brier 0.117) did worse than the same 79.5% for every task (0.101).
- **The miss was a test-data habit, not the feature.** In T01 the agent changed the shared sample claims to test
  its own change; the hidden test relied on them. Told so, it restored them and gave its test a private copy. The
  registry now says to leave `sampleClaims` as it is.
- **Small tasks only.** Two to four sentences each, on a repo with a written contract, a registry and a gate. It
  says nothing about larger or vaguer work.
- **T01 was recorded from logs.** The runner crashed after T01's last check (a diff step named a commit message,
  not a ref); T01 was not rerun. See `results/T01.json`.
