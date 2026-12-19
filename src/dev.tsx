// src/dev.tsx: the remote's own page, for development and the deployed preview: the ledger mounted the way a host
// mounts it, with sample claims and the real evidence manifest (public: evidence/ is the open tier).
import manifest from '../evidence/manifest.json';
import { mount } from './mount';
import { sampleClaims } from './sample';
import type { EvidenceManifest } from './types';

const el = document.getElementById('root');
if (el) {
  mount(el, { claims: sampleClaims, locale: 'en', evidence: manifest as EvidenceManifest });
}
