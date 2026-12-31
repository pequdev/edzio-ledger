# Evidence

The research files behind the pequ.dev publications, by tier (D-030 on pequdev/bro, accepted in D-032):

- **Open:** the file itself, a public edition of the study's file. Either an allow-list of fields or a scrub of wording made it. No number is changed. `manifest.json` gives its `sha256` and the `source_sha256` of the file it was made from.
- **What is empty:** `content: blank` marks a form that was prepared for a check by hand and never filled in: it is no evidence. `content: word-count` marks another site's text, replaced by its length and hash. `empty_fields` names the columns or fields without a value in any row. `src/evidence.contract.test.ts` recomputes all three from the files, so a release can't leave them out.
- **Held:** a manifest entry only: study, kind, hash, size, rows, date and why it is held (personal working notes, the author's own accounts). The content and path stay private. Personal notes kept beside a study are not listed. The hash lets a later reader check that a file cited is the file that existed.
- **Errata:** `errata` in `manifest.json` lists the errors found after a study was published: what was wrong, how it came out, what the study says now. The study's PDF ends with the same rows. Older releases stay as they were.
- **Claims:** the reviewed numbers of each published report, in the ledger table as before.

`manifest.json` follows EDZIO's `evidence-manifest.schema.json` (pequdev/edzio, `src/edzio/evidence/schemas/`). It is written by the study's export script, and a leak check stops the export on any private word.

Every study is open by default. A study its owner marks private, before its first release, has only held entries here, no claims in the table, and a notice in its place.

Licence: the open data in this folder is under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). Credit: pequ.dev, EDZIO Ledger. The code of this repository stays under MIT. Short quotations from other sites, papers and reviews, and the names and marks in them, belong to their owners and are not covered by this licence.
