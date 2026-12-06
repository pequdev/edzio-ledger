// src/mount.tsx: the framework-agnostic entry for hosts on another React major (RFC-001 §5). The host hands over
// a DOM node; the remote renders into it with its own React 19 root and returns the unmount function. Props can be
// passed again by calling mount on the same node: the root is reused, not remounted.
import { createRoot, type Root } from 'react-dom/client';

import { LedgerTable } from './LedgerTable';
import { RELEASE } from './release';
import type { Mount, MountProps } from './types';

const roots = new WeakMap<HTMLElement, Root>();

export const mount: Mount = (el: HTMLElement, props: MountProps) => {
  const started = performance.now();
  let root = roots.get(el);
  if (!root) {
    root = createRoot(el);
    roots.set(el, root);
  }
  root.render(<LedgerTable {...props} />);
  props.onEvent?.({ type: 'mounted', release: RELEASE, ms: Math.round(performance.now() - started) });
  return () => {
    roots.get(el)?.unmount();
    roots.delete(el);
  };
};

export default mount;
