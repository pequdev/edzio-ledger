// scripts/consumers.mjs: both consumers in the installed Chrome (BRO-240). Serves dist/ and dist-shell/, then for the
// React 19 shell and the plain host, at 1440 and 375 wide, in English and Polish: all 43 published claims render (37
// rows, one per wording), no
// sideways scroll, rows are a table at 1440 and cards at 375, and axe (WCAG 2.2 AA, colour contrast included) finds
// nothing. The shell also proves the skew: it offers ledger-format 1.4.0, the remote refuses it and uses its own 2.x.
// Screenshots go to out/consumers/. Needs `bun run build` and `bun run build:shell` first.
import { mkdir, readFile } from 'node:fs/promises';
import { chromium } from 'playwright-core';

import { serve } from './serve.mjs';

const PORT = Number(process.env.CONSUMERS_PORT ?? 3012);
const CLAIMS = 43;
const ROWS = 37; // claims sharing a sentence show as one row
const TICKMILL_ROWS = 15;
const OUT = 'out/consumers';
const axeSource = await readFile('node_modules/axe-core/axe.min.js', 'utf8');

const server = await serve(PORT);
const browser = await chromium.launch({ channel: process.env.CHROME_CHANNEL ?? 'chrome' });
await mkdir(OUT, { recursive: true });
const failures = [];
const check = (name, ok, detail = '') => {
  console.log(`${ok ? 'ok  ' : 'FAIL'} ${name}${detail ? `: ${detail}` : ''}`);
  if (!ok) failures.push(name);
};

const cases = [];
for (const width of [1440, 375]) {
  for (const locale of ['en', 'pl']) {
    cases.push({ consumer: 'shell', width, locale, url: '/' });
    cases.push({ consumer: 'plain', width, locale, url: `/plain.html?locale=${locale}` });
  }
}

try {
  for (const c of cases) {
    const name = `${c.consumer} ${c.width} ${c.locale}`;
    const page = await browser.newPage({ viewport: { width: c.width, height: 900 } });
    const logs = [];
    page.on('console', (m) => logs.push(m.text()));
    page.on('pageerror', (e) => logs.push(`pageerror: ${e.message}`));
    await page.goto(`http://127.0.0.1:${PORT}${c.url}`);
    if (c.consumer === 'shell' && c.locale === 'pl') await page.getByRole('button', { name: 'Polski' }).click();
    await page
      .locator('[data-ledger] tbody tr')
      .nth(ROWS - 1)
      .waitFor();

    const rows = await page.locator('[data-ledger] tbody tr').count();
    check(`${name}: ${CLAIMS} claims in ${ROWS} rows`, rows === ROWS, `${rows} rows`);
    const count = await page.locator('.edzio-ledger__count').textContent();
    check(`${name}: count says ${CLAIMS} claims`, (count ?? '').includes(`${CLAIMS} `), count ?? '');
    const lang = await page.locator('.edzio-ledger').getAttribute('lang');
    check(`${name}: interface in ${c.locale}`, lang === c.locale, `lang=${lang}`);
    const { scroll, inner, display } = await page.evaluate(() => ({
      scroll: document.documentElement.scrollWidth,
      inner: window.innerWidth,
      display: getComputedStyle(document.querySelector('[data-ledger] tbody tr')).display,
    }));
    check(`${name}: no sideways scroll`, scroll <= inner, `scrollWidth ${scroll}, viewport ${inner}`);
    const expected = c.width < 900 ? 'grid' : 'table-row';
    check(`${name}: rows as ${expected === 'grid' ? 'cards' : 'a table'}`, display === expected, display);

    await page.addScriptTag({ content: axeSource });
    const found = await page.evaluate(async () => {
      const r = await window.axe.run(document.querySelector('.edzio-ledger'), {
        runOnly: { type: 'tag', values: ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa', 'best-practice'] },
      });
      return r.violations.map((v) => `${v.id} (${v.nodes.length})`);
    });
    check(`${name}: axe clean`, found.length === 0, found.join(', '));

    if (c.consumer === 'shell') {
      const skew = await page.locator('#skew').textContent();
      check(
        `${name}: skew refused`,
        /offered 1\.4\.0 by edzio_ledger_shell, 2\.0\.0 by edzio_ledger_react19; edzio_ledger_react19 uses 2\.0\.0 from edzio_ledger_react19$/.test(
          skew ?? '',
        ),
        skew ?? '',
      );
      check(
        `${name}: skew logged`,
        logs.some((l) => l.startsWith('[shell] ledger-format:')),
      );
    } else {
      const react = await page.evaluate(() => typeof window.React);
      const events = await page.locator('#events').textContent();
      check(`${name}: no React on the page`, react === 'undefined');
      check(`${name}: mounted reported`, (events ?? '').includes('"type":"mounted"'), events ?? '');
    }
    if (c.width === 1440 && c.locale === 'en') {
      await page.getByLabel('Study', { exact: true }).selectOption('tickmill');
      const filtered = await page.locator('[data-ledger] tbody tr').count();
      check(`${name}: study filter`, filtered === TICKMILL_ROWS, `${filtered} rows`);
      await page.getByRole('button', { name: 'Sort by Claim' }).focus();
      await page.keyboard.press('Enter');
      const sort = await page.getByRole('columnheader', { name: /Claim/ }).getAttribute('aria-sort');
      check(`${name}: sort from the keyboard`, sort === 'ascending', `aria-sort=${sort}`);
      await page.getByRole('button', { name: 'Clear filters' }).click();
    }
    check(`${name}: no page errors`, !logs.some((l) => l.startsWith('pageerror')), logs.join(' | '));
    await page.screenshot({ path: `${OUT}/${c.consumer}-${c.width}-${c.locale}.png`, fullPage: false });
    await page.close();
  }
} finally {
  await browser.close();
  server.close();
}

console.log(failures.length ? `consumers: ${failures.length} failed` : `consumers: all ${cases.length} cases pass`);
process.exit(failures.length ? 1 : 0);
