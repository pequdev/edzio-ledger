// eval/score.mjs: scores the recorded runs against the frozen prediction and writes eval/results.md. Brier score on
// first-time pass: mean of (p − outcome)², 0 is perfect, 0.25 is a coin flip at p = 0.5. Published whatever it says.
import { existsSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

import { tasks } from './tasks.mjs';

const HERE = dirname(fileURLToPath(import.meta.url));
const prediction = JSON.parse(readFileSync(join(HERE, 'prediction.json'), 'utf8'));
const results = tasks()
  .map((t) => join(HERE, 'results', `${t.id}.json`))
  .filter(existsSync)
  .map((f) => JSON.parse(readFileSync(f, 'utf8')));

const n = results.length;
const first = results.filter((r) => r.firstTimePass).length;
const final = results.filter((r) => r.passed).length;
const brier = results.reduce((s, r) => s + (r.predicted - (r.firstTimePass ? 1 : 0)) ** 2, 0) / n;
const baseline = results.reduce((s, r) => s + (prediction.predicted_pass_rate - (r.firstTimePass ? 1 : 0)) ** 2, 0) / n;
const cost = results.reduce((s, r) => s + r.cost, 0);
const minutes = results.reduce((s, r) => s + r.seconds, 0) / 60;
const pct = (x) => `${Math.round(x * 100)}%`;

const rows = results.map((r) => {
  const a = r.attempts[0];
  const brief =
    tasks()
      .find((t) => t.id === r.id)
      ?.file.replace(/\.md$/, '') ?? r.id;
  return `| ${brief} | ${r.predicted.toFixed(2)} | ${r.firstTimePass ? 'yes' : 'no'} | ${r.retries} | ${r.humanFixNeeded ? 1 : 0} | ${a.gate ? 'pass' : 'fail'} / ${a.acceptance ? 'pass' : 'fail'} | ${r.attempts.reduce((s, x) => s + (x.turns ?? 0), 0)} | $${r.cost.toFixed(2)} | ${r.stat} |`;
});

const md = `# Agent evaluation: results

Ten small tasks on EDZIO Ledger, run by Claude Code headless and unsupervised (${[...new Set(results.flatMap((r) => r.attempts.flatMap((a) => a.models)))].join(', ') || 'model not reported'}),
each in a fresh copy of the repo. Protocol: [README](README.md). Prediction frozen at ${prediction.frozen_at}
(digest \`${prediction.digest.slice(0, 12)}…\`), before the first run.

| | Predicted | Measured |
|---|---|---|
| First-time pass rate | ${pct(prediction.predicted_pass_rate)} | ${pct(first / n)} (${first} of ${n}) |
| Pass after at most two retries | | ${pct(final / n)} (${final} of ${n}) |
| Brier score (first-time pass) | | ${brier.toFixed(3)} (one rate for all tasks: ${baseline.toFixed(3)}) |
| Cost, time | | $${cost.toFixed(2)}, ${Math.round(minutes)} min of agent time |

| Task | p | First-time pass | Retries | Human fix | Attempt 1: gate / acceptance | Turns | Cost | Change |
|---|---|---|---|---|---|---|---|---|
${rows.join('\n')}

"Human fix" is 1 when the task still failed after two retries: a person would have had to finish it. No person
edited any run. Diffs: \`results/<task>.diff\`; every attempt's output: \`results/<task>.json\`.
`;
writeFileSync(join(HERE, 'results.md'), md);
console.log(`scored ${n} tasks: first-time ${first}/${n}, final ${final}/${n}, Brier ${brier.toFixed(3)}`);
