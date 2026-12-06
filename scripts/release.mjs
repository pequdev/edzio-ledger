// scripts/release.mjs: lays out one immutable release for GitHub Pages (RFC-001 §6) from dist/ into site/:
//   site/v<release>/            both containers (embedded.js, mf-manifest.json, react-19/…)
//   site/contract-<major>.json  the pointer a host follows: release, contract, manifest, sha256 of the manifest
// With --pages <dir> it merges into a checkout of the gh-pages branch instead, and refuses to overwrite a release
// that is already published (a release is never changed; a fix is a new version). --dry-run checks and prints.
import { createHash } from 'node:crypto';
import { cpSync, existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const args = process.argv.slice(2);
const dry = args.includes('--dry-run');
const pagesAt = args.indexOf('--pages');
const out = pagesAt >= 0 ? args[pagesAt + 1] : 'site';

const pkg = JSON.parse(readFileSync('package.json', 'utf8'));
const release = pkg.version;
const contract = pkg.contract;
const major = contract.split('.')[0];

for (const f of [
  'dist/mf-manifest.json',
  'dist/embedded.js',
  'dist/react-19/mf-manifest.json',
  'dist/react-19/embedded.js',
]) {
  if (!existsSync(f)) {
    console.error(`release: ${f} missing; run the build first`);
    process.exit(1);
  }
}

const target = join(out, `v${release}`);
if (existsSync(target)) {
  console.error(`release: ${target} is already published; bump the version`);
  process.exit(1);
}

const manifest = readFileSync('dist/mf-manifest.json');
const pointer = {
  release,
  contract,
  manifest: `v${release}/mf-manifest.json`,
  react19Manifest: `v${release}/react-19/mf-manifest.json`,
  sha256: createHash('sha256').update(manifest).digest('hex'),
};

if (dry) {
  console.log(`release (dry run): ${target}, contract-${major}.json →`, JSON.stringify(pointer));
  process.exit(0);
}

mkdirSync(target, { recursive: true });
cpSync('dist', target, { recursive: true });
writeFileSync(join(out, `contract-${major}.json`), `${JSON.stringify(pointer, null, 2)}\n`);
writeFileSync(join(out, '.nojekyll'), '');
const log = join(out, 'CHANGELOG.md');
const line = `- v${release} (contract ${contract}), ${new Date().toISOString().slice(0, 10)}\n`;
writeFileSync(log, (existsSync(log) ? readFileSync(log, 'utf8') : '# Releases\n\n') + line);
console.log(`release: ${target} and contract-${major}.json written`);
