// shell/skew.ts: what the share scope says about ledger-format once the remote has loaded: which versions were
// offered, by whom, and which one the remote took. The skew test reads the line this returns.
interface ShareEntry {
  from: string;
  loaded?: boolean;
  useIn?: string[];
}
type Scope = Record<string, Record<string, Record<string, Record<string, ShareEntry>>>>;

export function describeSkew(pkg = 'ledger-format'): string {
  const share = (globalThis as { __FEDERATION__?: { __SHARE__?: Scope } }).__FEDERATION__?.__SHARE__ ?? {};
  const offered: string[] = [];
  const used: string[] = [];
  for (const host of Object.values(share)) {
    for (const [version, entry] of Object.entries(host.default?.[pkg] ?? {})) {
      offered.push(`${version} by ${entry.from}`);
      for (const user of entry.useIn ?? []) used.push(`${user} uses ${version} from ${entry.from}`);
    }
  }
  return `${pkg}: offered ${[...new Set(offered)].join(', ') || 'none'}; ${[...new Set(used)].join(', ') || 'no user yet'}`;
}
