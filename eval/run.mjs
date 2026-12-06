// eval/run.mjs: the measured agent evaluation (BRO-240, RFC-001 §8). Each task runs in a fresh copy of the repo
// (tracked and unignored files, without eval/), with its own git baseline, by Claude Code headless and unsupervised.
// After each attempt: the quality gate, then the task's hidden acceptance test (copied in, run, removed). A failed
// attempt is resumed with the failure output, at most twice. Refuses to run unless eval/prediction.json exists and
// its hashes match the briefs and tests, so the prediction is frozen before any run.
// `node eval/run.mjs [T01 T02 …]`. Results: eval/results/<id>.json and .diff. Runs: $EVAL_RUNS or <tmp>/edzio-ledger-eval.
import { execFileSync, spawn, spawnSync } from 'node:child_process';
import { cpSync, existsSync, mkdirSync, readdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

import { digest, tasks } from './tasks.mjs';

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const RUNS = process.env.EVAL_RUNS ?? join(tmpdir(), 'edzio-ledger-eval');
const OUT = join(ROOT, 'eval/results');
const BUN = ['-y', 'bun@1.4.5'];
const MAX_ATTEMPTS = 3;
const AGENT_TIMEOUT_MS = 40 * 60 * 1000;
const ALLOWED = [
  'Read',
  'Edit',
  'Write',
  'Glob',
  'Grep',
  'Bash(npx -y bun@1.4.5:*)',
  'Bash(npx bun@1.4.5:*)',
  'Bash(git diff:*)',
  'Bash(git status:*)',
  'Bash(ls:*)',
];

const prediction = JSON.parse(readFileSync(join(ROOT, 'eval/prediction.json'), 'utf8'));
if (prediction.digest !== digest())
  throw new Error('eval/prediction.json does not match the briefs and tests: refusing');

const preamble = (brief) => `You are working in EDZIO Ledger. Read AGENTS.md and docs/component-registry.md first.

Task:

${brief}
Work unsupervised: nobody will answer questions. You are done when \`npx -y bun@1.4.5 run quality:gate\` passes and
the change follows AGENTS.md (tests, strings, registry). Don't commit.`;

const sh = (cmd, args, cwd) => {
  const r = spawnSync(cmd, args, { cwd, encoding: 'utf8', maxBuffer: 64 * 1024 * 1024 });
  return { ok: r.status === 0, out: `${r.stdout ?? ''}${r.stderr ?? ''}` };
};
const tail = (text, n = 60) => text.trim().split('\n').slice(-n).join('\n');

function agent(cwd, prompt, session) {
  const args = ['-p', prompt, '--output-format', 'json', '--setting-sources', 'project', '--strict-mcp-config'];
  args.push('--permission-mode', 'acceptEdits', '--allowedTools', ...ALLOWED, '--max-budget-usd', '8');
  if (session) args.push('--resume', session);
  return new Promise((done) => {
    const started = Date.now();
    const child = spawn('claude', args, { cwd, stdio: ['ignore', 'pipe', 'pipe'] });
    let out = '';
    child.stdout.on('data', (d) => {
      out += d;
    });
    child.stderr.on('data', (d) => {
      out += d;
    });
    const timer = setTimeout(() => child.kill('SIGTERM'), AGENT_TIMEOUT_MS);
    child.on('close', (code) => {
      clearTimeout(timer);
      let json = {};
      try {
        json = JSON.parse(out.slice(out.indexOf('{')));
      } catch {
        json = { is_error: true, result: tail(out, 20) };
      }
      done({
        code,
        seconds: Math.round((Date.now() - started) / 1000),
        session: json.session_id ?? session,
        turns: json.num_turns ?? null,
        cost: json.total_cost_usd ?? null,
        models: Object.keys(json.modelUsage ?? {}),
        error: json.is_error ?? code !== 0,
        summary: typeof json.result === 'string' ? json.result.slice(0, 2000) : null,
      });
    });
  });
}

function accept(task, cwd) {
  if (task.acceptance.endsWith('.mjs')) {
    return sh('node', [join(ROOT, 'eval/acceptance', task.acceptance)], cwd);
  }
  const dir = join(cwd, 'src/__acceptance__');
  mkdirSync(dir, { recursive: true });
  cpSync(join(ROOT, 'eval/acceptance', task.acceptance), join(dir, task.acceptance));
  const r = sh('npx', [...BUN, 'x', 'rstest', `src/__acceptance__/${task.acceptance}`], cwd);
  rmSync(dir, { recursive: true, force: true });
  return r;
}

function prepare(id) {
  const cwd = join(RUNS, id);
  rmSync(cwd, { recursive: true, force: true });
  mkdirSync(cwd, { recursive: true });
  const files = execFileSync('git', ['ls-files', '-co', '--exclude-standard'], { cwd: ROOT, encoding: 'utf8' })
    .split('\n')
    .filter((f) => f && !f.startsWith('eval/') && existsSync(join(ROOT, f)));
  for (const f of files) {
    mkdirSync(dirname(join(cwd, f)), { recursive: true });
    cpSync(join(ROOT, f), join(cwd, f));
  }
  for (const args of [
    ['init', '-q'],
    ['add', '-A'],
    ['-c', 'user.name=eval', '-c', 'user.email=eval@localhost', 'commit', '-qm', 'baseline'],
  ]) {
    execFileSync('git', args, { cwd });
  }
  const install = sh('npx', [...BUN, 'install', '--frozen-lockfile'], cwd);
  if (!install.ok) throw new Error(`install failed in ${cwd}:\n${tail(install.out)}`);
  return cwd;
}

async function run(task) {
  const cwd = prepare(task.id);
  const attempts = [];
  let session = null;
  let feedback = null;
  for (let n = 1; n <= MAX_ATTEMPTS; n++) {
    const prompt = n === 1 ? preamble(task.brief) : feedback;
    console.log(`${task.id} attempt ${n}: agent running`);
    const a = await agent(cwd, prompt, session);
    session = a.session;
    const gate = sh('npx', [...BUN, 'run', 'quality:gate'], cwd);
    const acc = accept(task, cwd);
    attempts.push({
      n,
      ...a,
      gate: gate.ok,
      acceptance: acc.ok,
      gateTail: gate.ok ? null : tail(gate.out, 40),
      acceptanceTail: acc.ok ? null : tail(acc.out, 40),
    });
    console.log(
      `${task.id} attempt ${n}: gate ${gate.ok ? 'pass' : 'FAIL'}, acceptance ${acc.ok ? 'pass' : 'FAIL'}, ${a.turns} turns, $${a.cost}`,
    );
    if (gate.ok && acc.ok) break;
    feedback = [
      'The checks after your run failed. Fix the cause, then run the quality gate again.',
      gate.ok ? '' : `Quality gate output (tail):\n${tail(gate.out, 60)}`,
      acc.ok ? '' : `A reviewer's acceptance test for this task failed (tail):\n${tail(acc.out, 60)}`,
    ]
      .filter(Boolean)
      .join('\n\n');
  }
  const last = attempts[attempts.length - 1];
  execFileSync('git', ['add', '-A'], { cwd });
  const diff = execFileSync('git', ['diff', '--cached', 'HEAD'], {
    cwd,
    encoding: 'utf8',
    maxBuffer: 64 * 1024 * 1024,
  });
  const stat = execFileSync('git', ['diff', '--cached', '--stat', 'HEAD'], { cwd, encoding: 'utf8' });
  const result = {
    id: task.id,
    predicted: prediction.tasks[task.id],
    firstTimePass: attempts[0].gate && attempts[0].acceptance,
    passed: last.gate && last.acceptance,
    retries: attempts.length - 1,
    humanFixNeeded: !(last.gate && last.acceptance),
    cost: attempts.reduce((s, a) => s + (a.cost ?? 0), 0),
    seconds: attempts.reduce((s, a) => s + a.seconds, 0),
    stat: stat.trim().split('\n').pop(),
    attempts,
  };
  mkdirSync(OUT, { recursive: true });
  writeFileSync(join(OUT, `${task.id}.json`), `${JSON.stringify(result, null, 2)}\n`);
  writeFileSync(join(OUT, `${task.id}.diff`), diff);
  return result;
}

const wanted = process.argv.slice(2);
for (const task of tasks().filter((t) => wanted.length === 0 || wanted.includes(t.id))) {
  if (existsSync(join(OUT, `${task.id}.json`))) {
    console.log(`${task.id}: already recorded, skipped (delete eval/results/${task.id}.json to rerun)`);
    continue;
  }
  const r = await run(task);
  console.log(
    `${r.id}: ${r.firstTimePass ? 'first-time pass' : r.passed ? `pass after ${r.retries} retries` : 'FAIL'} (p=${r.predicted})`,
  );
}
console.log(`results in ${OUT}; ${readdirSync(OUT).filter((f) => f.endsWith('.json')).length} tasks recorded`);
