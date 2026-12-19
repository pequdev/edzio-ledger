// module-federation.config.ts: the two containers one build ships (RFC-001 §4). `shared` is set per container,
// not per exposed module, so the entry that brings its own React and the one that shares the host's React must be
// separate containers. Prior art: Redpanda Console's `rp_console` / `rp_console_react19` split.
import type { ModuleFederationOptions } from '@module-federation/rsbuild-plugin';
import { version as reactVersion } from 'react/package.json';
import { version as reactDomVersion } from 'react-dom/package.json';

import { version as formatVersion } from './packages/ledger-format/package.json';

export const REACT19_REQUIRED_VERSION = '^19.3.0';
export const FORMAT_REQUIRED_VERSION = '^2.0.0';

// For hosts on another React major (pequ.dev runs React 16): `./mount` renders with this bundle's own React.
// Nothing is shared, so no host React can leak in and no remote React can leak out.
export const ledgerFederation: ModuleFederationOptions = {
  name: 'edzio_ledger',
  filename: 'embedded.js',
  manifest: { fileName: 'mf-manifest.json' },
  exposes: {
    './mount': './src/mount.tsx',
    './types': './src/types.ts',
  },
  shared: {},
  dts: false,
};

const consumeReact19 = {
  import: false as const,
  singleton: true,
  strictVersion: true,
  requiredVersion: REACT19_REQUIRED_VERSION,
};

// For React 19 hosts: `./LedgerTable` renders inside the host's own tree and consumes its React (never bundles one).
// Its other shared library, ledger-format, it bundles and lends; a host's copy is used only if it satisfies 2.x.
export const ledgerReact19Federation: ModuleFederationOptions = {
  name: 'edzio_ledger_react19',
  filename: 'embedded.js',
  manifest: { fileName: 'mf-manifest.json' },
  exposes: {
    './LedgerTable': './src/LedgerTable.tsx',
    './EvidenceLog': './src/EvidenceLog.tsx',
    './types': './src/types.ts',
  },
  shared: {
    react: { ...consumeReact19, version: reactVersion },
    'react/jsx-runtime': { ...consumeReact19, version: reactVersion },
    'react-dom': { ...consumeReact19, version: reactDomVersion },
    'react-dom/client': { ...consumeReact19, version: reactDomVersion },
    // Shared but not a singleton: a host that offers ledger-format 2.x lends it; one that offers 1.x (the shell's
    // skew test) is refused, and the container loads the copy it carries.
    'ledger-format': { singleton: false, requiredVersion: FORMAT_REQUIRED_VERSION, version: formatVersion },
  },
  dts: false,
};
