// eval/tasks.mjs: the frozen task set: briefs (eval/tasks/) and hidden acceptance tests (eval/acceptance/), and the
// digest that ties eval/prediction.json to them.
import { createHash } from 'node:crypto';
import { readdirSync, readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const HERE = dirname(fileURLToPath(import.meta.url));

export function tasks() {
  const tests = readdirSync(join(HERE, 'acceptance'));
  return readdirSync(join(HERE, 'tasks'))
    .filter((f) => f.endsWith('.md'))
    .sort()
    .map((file) => {
      const id = file.slice(0, 3);
      const acceptance = tests.find((t) => t.startsWith(`${id}.`));
      if (!acceptance) throw new Error(`no acceptance test for ${id}`);
      return { id, file, brief: readFileSync(join(HERE, 'tasks', file), 'utf8'), acceptance };
    });
}

export function digest() {
  const h = createHash('sha256');
  for (const t of tasks()) {
    h.update(`${t.file}\0${t.brief}\0${t.acceptance}\0`);
    h.update(readFileSync(join(HERE, 'acceptance', t.acceptance)));
  }
  return h.digest('hex');
}

if (process.argv[1] === fileURLToPath(import.meta.url)) console.log(digest());
