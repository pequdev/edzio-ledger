// src/dev.tsx: the remote's own page, for development and the deployed preview: the ledger mounted the way a host
// mounts it, with sample claims.
import { mount } from './mount';
import { sampleClaims } from './sample';

const el = document.getElementById('root');
if (el) {
  mount(el, { claims: sampleClaims, locale: 'en' });
}
