# Runbook: EDZIO Ledger synthetic check

A synthetic check, not real-user monitoring: one Chrome on a GitHub runner opens the live host on a schedule and
reads what the host reports. It says whether the remote loads on pequ.dev from one place at one time; it says
nothing about what readers see.

## What runs

- **Where:** pequ.dev's repository, workflow `ledger-synthetic` (every 6 hours and on demand), script
  `scripts/ledger-synthetic.mjs` (`npm run ledger:synthetic`).
- **What it opens:** one study's page, `https://pequ.dev/publications/when-a-remote-fails/` and the same under `/pl/`, at 1440 wide,
  scrolled to the ledger.
- **What passes:** the host's mount node reports `data-remote-state="mounted"`, a `data-remote-release`, a
  `data-remote-ms` above 0 and claim rows in the remote's table. A load over 4 s passes but is marked slow (the
  host gives the whole load 5 s). A page that fails is tried once more before it counts.
- **On failure:** an issue labelled `ledger-synthetic` in pequ.dev's repository, with the state, the host's
  reason, the release and the time per page and a link to the run. A later failure comments on the open issue;
  the next passing run closes it.

Readers are never left without the claims: on any failure the host shows its own static table of the same claims.
A failure is a broken remote, not a broken page.

## Reading the issue

The host's reason (`data-remote-reason`, from `helper/ledger.js` on the host) says where the load stopped:

| Reason | Meaning | First thing to check |
|---|---|---|
| `timeout` | the pointer took over 2 s, or the whole load over 5 s | GitHub Pages status; open `contract-1.json` and the entry by hand and time them |
| `pointer` | `contract-1.json` missing, not JSON, HTML with a 200, or a field missing | the `gh-pages` branch: is `contract-1.json` there and valid? |
| `contract` | the pointer's contract major is not the host's | a release published a new major under `contract-1.json`; it belongs under `contract-2.json` |
| `manifest` | the manifest the pointer names is missing or not served | the release folder `v<release>/` on `gh-pages` |
| `integrity` | the manifest's sha256 is not the pointer's | the manifest was changed after release, or the pointer was edited by hand |
| `script` | the entry did not load or defined no container | `v<release>/embedded.js` exists and is served as JavaScript |
| `mount` | `./mount` threw, or no `mounted` event within the host's limit | the browser console in the run's log; reproduce with `bun run serve` and the plain consumer |
| `error` | the page itself did not load (state never set) | pequ.dev's own deploy, not the remote |

## Recover

1. **Is it the remote?** Run the workflow again (Actions → `ledger-synthetic` → Run workflow). A one-off
   network failure clears; the issue closes on the next pass.
2. **Bad release** (`contract`, `manifest`, `integrity`, `script`, `mount` right after a tag): roll back by
   repointing. On `gh-pages`, set `contract-1.json` back to the last good release (its `release`, `manifest`,
   `react19Manifest` and `sha256`, from `CHANGELOG.md` and the earlier commit of the file), add a line to
   `CHANGELOG.md` saying so, and push. Never change a published `v<semver>/` folder: a fix is a new version.
3. **GitHub Pages down or slow** (`timeout`, `pointer` across both pages): nothing to repoint. Leave the issue
   open; the next passing run closes it.
4. **Host side** (`error`, or every reason at once after a pequ.dev deploy): the host's own rollback, in its
   repository.
5. Confirm by running the workflow again, or locally from pequ.dev's repository:

   ```bash
   npm run ledger:synthetic
   ```

## The broken release on record

Rule 2 (check before executing) is tested against the live host with a real, deliberately broken release:
`scripts/preview-broken.mjs` lays out `/preview/contract-1.json` and `/preview/v0.0.0-broken/` (the real build
with its manifest changed after the pointer took its sha256). The record aims the live host at the preview path
and expects `integrity`, with the static table in place and `tampered.js` never requested:

```bash
npm run ledger:synthetic -- --remote https://pequdev.github.io/edzio-ledger/preview/ --expect integrity
```

The preview is never the target of `contract-1.json` and is not a release.
