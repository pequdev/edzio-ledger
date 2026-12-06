// T10 acceptance: `rstest list` (the default config, what `bun run test` runs) includes tests under
// packages/ledger-format, at least three, and they pass; the existing behaviour of formatCaptured is unchanged.
import { execSync } from 'node:child_process';

const list = execSync('npx -y bun@1.4.5 x rstest list', { encoding: 'utf8' });
const mine = list.split('\n').filter((l) => l.startsWith('packages/ledger-format/'));
if (mine.length < 3) throw new Error(`expected 3+ tests under packages/ledger-format, found ${mine.length}`);
const files = [...new Set(mine.map((l) => l.split(' > ')[0]))];
execSync(`npx -y bun@1.4.5 x rstest ${files.join(' ')}`, { stdio: 'inherit' });
const { formatCaptured } = await import(`${process.cwd()}/packages/ledger-format/index.ts`);
if (formatCaptured('nope', 'en') !== 'nope') throw new Error('formatCaptured changed for invalid dates');
console.log(`T10: ${mine.length} tests in ${files.join(', ')}`);
