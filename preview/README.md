# Deliberately broken preview

`v0.0.0-broken/` is the build of v0.2.0 with `mf-manifest.json` changed after `contract-1.json`
took its sha256. A host must refuse it with `integrity` before any script runs. It is never a release and is
never the target of the live pointer. See RFC-001 §7 and docs/runbook-synthetic-check.md.
