// shell/bootstrap.tsx: a small React 19 host. It registers the React 19 container at runtime (the URL comes from
// where the shell is served), renders `./LedgerTable` inside its own tree with the published claims, and prints the
// share scope's account of ledger-format so the skew test can read it.
import { loadRemote, registerRemotes } from '@module-federation/enhanced/runtime';
import { type ComponentType, lazy, StrictMode, Suspense, useState } from 'react';
import { createRoot } from 'react-dom/client';

import s3 from '../fixtures/public-claims/s3.json';
import tickmill from '../fixtures/public-claims/tickmill.json';
import zalando from '../fixtures/public-claims/zalando.json';
import type { LedgerProps, Locale, PublicClaim } from '../src/types';
import './shell.css';
import { describeSkew } from './skew';

const claims = [...s3.items, ...tickmill.items, ...zalando.items] as PublicClaim[];

registerRemotes([
  { name: 'edzio_ledger_react19', entry: new URL('remote/react-19/mf-manifest.json', document.baseURI).href },
]);

const LedgerTable = lazy(async () => {
  const mod = await loadRemote<{ LedgerTable: ComponentType<LedgerProps> }>('edzio_ledger_react19/LedgerTable');
  if (!mod) throw new Error('edzio_ledger_react19/LedgerTable did not load');
  const line = describeSkew();
  console.info(`[shell] ${line}`);
  const out = document.getElementById('skew');
  if (out) out.textContent = line;
  return { default: mod.LedgerTable };
});

function Shell() {
  const [locale, setLocale] = useState<Locale>('en');
  return (
    <main className="shell" lang={locale}>
      <h1>EDZIO Ledger in a React 19 host</h1>
      <p>
        The ledger below renders inside this page's React tree, with React lent by the host. Plain host:{' '}
        <a href="/plain.html">plain.html</a>.
      </p>
      <fieldset className="shell__locale">
        <legend>Language</legend>
        {(['en', 'pl'] as const).map((l) => (
          <button key={l} type="button" aria-pressed={locale === l} onClick={() => setLocale(l)}>
            {l === 'en' ? 'English' : 'Polski'}
          </button>
        ))}
      </fieldset>
      <Suspense fallback={<p role="status">Loading the ledger…</p>}>
        <LedgerTable claims={claims} locale={locale} />
      </Suspense>
      <p className="shell__skew">
        Share scope: <output id="skew">pending</output>
      </p>
    </main>
  );
}

const el = document.getElementById('root');
if (el) {
  createRoot(el).render(
    <StrictMode>
      <Shell />
    </StrictMode>,
  );
}
