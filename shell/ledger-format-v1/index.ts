// shell/ledger-format-v1: the 1.x API of ledger-format, offered by the shell to the share scope for the skew test.
// Never imported by the remote: it asks for ^2.0.0, so it must load its own copy.
export const VERSION = '1.4.0';

export function formatDate(iso: string): string {
  return iso.slice(0, 10);
}
