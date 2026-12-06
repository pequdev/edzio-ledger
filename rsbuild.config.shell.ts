// rsbuild.config.shell.ts: the React 19 shell (shell/), the second consumer of the ledger (BRO-240). It is a Module
// Federation host that lends its React 19 to `edzio_ledger_react19` and offers ledger-format 1.4.0, which the remote
// must refuse (the skew test). Builds into dist-shell/; `scripts/serve.mjs` serves it beside dist/ under /remote/.
// Never released: it exists to prove the remote in a real host.
import { pluginModuleFederation } from '@module-federation/rsbuild-plugin';
import { defineConfig } from '@rsbuild/core';
import { pluginReact } from '@rsbuild/plugin-react';
import { version as reactVersion } from 'react/package.json';
import { version as reactDomVersion } from 'react-dom/package.json';

import { REACT19_REQUIRED_VERSION } from './module-federation.config';

const lendReact = { singleton: true, requiredVersion: REACT19_REQUIRED_VERSION };

export default defineConfig({
  source: { entry: { index: './shell/index.ts' } },
  html: { title: 'EDZIO Ledger: React 19 shell' },
  server: { publicDir: { name: 'shell/public' } },
  output: { cleanDistPath: true, distPath: { root: 'dist-shell' }, assetPrefix: '/', legalComments: 'none' },
  plugins: [
    pluginReact(),
    pluginModuleFederation({
      name: 'edzio_ledger_shell',
      remotes: {},
      shared: {
        react: { ...lendReact, version: reactVersion },
        'react/jsx-runtime': { ...lendReact, version: reactVersion },
        'react-dom': { ...lendReact, version: reactDomVersion },
        'react-dom/client': { ...lendReact, version: reactDomVersion },
        'ledger-format': {
          import: './shell/ledger-format-v1/index.ts',
          version: '1.4.0',
          requiredVersion: '^1.0.0',
          singleton: false,
        },
      },
      dts: false,
    }),
  ],
});
