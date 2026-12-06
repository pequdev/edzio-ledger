# Measured agent evaluation (BRO-240)

How well does Claude Code build this repo on its own, under the rules it is given ([AGENTS.md](../AGENTS.md), the
[component registry](../docs/component-registry.md), Biome and the quality gate)? Ten small, frozen tasks answer it
with numbers, and the numbers are published whatever they are (RFC-001 §8).

## Protocol
1. **Tasks** (`tasks/`): ten briefs of two to four sentences, written as a maintainer would file them: features,
   a contract helper, a bug, a locale, tests.
2. **Hidden acceptance tests** (`acceptance/`), one per task, written with the briefs and checked to fail on the
   starting code for the reason the brief names. The agent never sees them.
3. **Prediction** (`prediction.json`): the probability of a first-time pass per task, frozen before any run, tied
   to the briefs and tests by a sha256 digest (`node eval/tasks.mjs`). `run.mjs` refuses to start if it doesn't
   match.
4. **Runs** (`node eval/run.mjs`): each task in a fresh copy of the repo (tracked and unignored files, without
   `eval/`) with its own git baseline, `claude -p` headless, project settings only, no MCP servers, edits accepted,
   shell limited to bun, `git diff`, `git status` and `ls`, $8 and 40 minutes per attempt.
5. **Checks** after each attempt: the full quality gate, then the hidden test (copied in, run, removed).
6. **Retries**: a failed attempt is resumed with the failure output (gate tail, or the failed acceptance test), at
   most twice. Nobody edits a run.
7. **Score** (`node eval/score.mjs` → [results.md](results.md)): first-time pass, retries, human fixes needed,
   cost, and the Brier score of the prediction on first-time pass.

A first-time pass means the gate and the hidden test both pass after the first attempt, with no feedback.
