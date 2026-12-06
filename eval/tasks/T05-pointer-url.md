In `src/contract.ts`, add `pointerUrl(base: string, contract: string): string`, which returns the URL of the pointer
file for that contract's major version. A base with or without a trailing slash gives the same result:
`pointerUrl('https://x.dev/ledger', '1.4.2')` and `pointerUrl('https://x.dev/ledger/', '1.4.2')` both return
`'https://x.dev/ledger/contract-1.json'`. It throws an Error when the contract isn't a semver version.
