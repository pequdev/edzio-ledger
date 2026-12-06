// scripts/preview-broken.mjs: a deliberately broken release at a preview path (RFC-001 §7, "Real broken release";
// BRO-241). It is the real build from dist/, with its mf-manifest.json changed after the pointer's sha256 was taken,
// the way a corrupted or tampered upload would be. The changed manifest names an entry, tampered.js, that throws
// and sets a flag if it ever runs. A host that follows rule 2 (check before executing) refuses the release with
// `integrity` and never requests tampered.js.
//   site/preview/contract-1.json       pointer: release 0.0.0-broken, the package's contract, the ORIGINAL sha256
//   site/preview/v0.0.0-broken/        dist/ with the changed manifest and tampered.js
//   site/preview/README.md             what this is
// With --pages <dir> it writes into a checkout of the gh-pages branch instead. The preview is not a release: it is
// never pointed at by /contract-<major>.json and may be rewritten. To record the refusal on the live host, from bro:
//   npm run ledger:synthetic -- --remote https://pequdev.github.io/edzio-ledger/preview/ --expect integrity
import { createHash } from 'node:crypto';
import { cpSync, existsSync, mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const args = process.argv.slice(2);
const pagesAt = args.indexOf('--pages');
const out = join(pagesAt >= 0 ? args[pagesAt + 1] : 'site', 'preview');
const RELEASE = '0.0.0-broken';

if (!existsSync('dist/mf-manifest.json')) {
  console.error('preview-broken: dist/mf-manifest.json missing; run the build first');
  process.exit(1);
}

const pkg = JSON.parse(readFileSync('package.json', 'utf8'));
const major = pkg.contract.split('.')[0];
const original = readFileSync('dist/mf-manifest.json');
const manifest = JSON.parse(original.toString('utf8'));
manifest.metaData.remoteEntry.name = 'tampered.js';
const changed = `${JSON.stringify(manifest, null, 2)}\n`;

const target = join(out, `v${RELEASE}`);
rmSync(out, { recursive: true, force: true });
mkdirSync(target, { recursive: true });
cpSync('dist', target, { recursive: true });
writeFileSync(join(target, 'mf-manifest.json'), changed);
writeFileSync(
  join(target, 'tampered.js'),
  "window.__edzioLedgerTampered = true;\nthrow new Error('EDZIO Ledger preview: tampered.js ran; the host skipped its integrity check');\n",
);
const pointer = {
  release: RELEASE,
  contract: pkg.contract,
  manifest: `v${RELEASE}/mf-manifest.json`,
  sha256: createHash('sha256').update(original).digest('hex'),
};
writeFileSync(join(out, `contract-${major}.json`), `${JSON.stringify(pointer, null, 2)}\n`);
writeFileSync(
  join(out, 'README.md'),
  [
    '# Deliberately broken preview',
    '',
    `\`v${RELEASE}/\` is the build of v${pkg.version} with \`mf-manifest.json\` changed after \`contract-${major}.json\``,
    'took its sha256. A host must refuse it with `integrity` before any script runs. It is never a release and is',
    'never the target of the live pointer. See RFC-001 §7 and docs/runbook-synthetic-check.md.',
    '',
  ].join('\n'),
);
const sha = createHash('sha256').update(changed).digest('hex');
console.log(
  `preview-broken: ${out}/contract-${major}.json → v${RELEASE} (pointer ${pointer.sha256.slice(0, 12)}…, served ${sha.slice(0, 12)}…)`,
);
