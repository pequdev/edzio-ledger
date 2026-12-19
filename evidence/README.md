# Evidence

The research files behind the pequ.dev publications, by tier (D-030 on pequdev/bro, accepted in D-032):

- **Open:** the file itself, a public edition of the study's file. Either an allow-list of fields or a scrub of wording made it. No number is changed. `manifest.json` gives its `sha256` and the `source_sha256` of the file it was made from.
- **Held:** a manifest entry only: study, kind, hash, size, rows, date and why it is held (third-party content, the author's own accounts, private repositories). The content and path stay private. The hash lets a later reader check that a file cited is the file that existed.
- **Claims:** the reviewed numbers of each published report, in the ledger table as before.

`manifest.json` follows EDZIO's `evidence-manifest.schema.json` (pequdev/edzio, `src/edzio/evidence/schemas/`). It is written by the study's export script, and a leak check stops the export on any private word.

Licence: the open data in this folder is under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). Credit: pequ.dev, EDZIO Ledger. The code of this repository stays under MIT.
