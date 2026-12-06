// rsbuild.config.react19.ts: the `edzio_ledger_react19` container (./LedgerTable, React from the host) into
// dist/react-19/. Run after rsbuild.config.ts, whose clean step would remove this folder.
import { pluginModuleFederation } from '@module-federation/rsbuild-plugin';
import { defineConfig } from '@rsbuild/core';
import { pluginReact } from '@rsbuild/plugin-react';

import { ledgerReact19Federation } from './module-federation.config';
import { base } from './rsbuild.config';

export default defineConfig({
  ...base,
  source: { ...base.source, entry: { index: './src/react19-entry.ts' } },
  html: undefined,
  plugins: [pluginReact(), pluginModuleFederation(ledgerReact19Federation)],
  output: { ...base.output, cleanDistPath: true, distPath: { root: 'dist/react-19' } },
  tools: { htmlPlugin: false },
});
