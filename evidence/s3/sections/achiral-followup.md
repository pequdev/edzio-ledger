# ACHIRAL follow-up, 30 December 2026

These findings got no adversary's answer in the recorded review, and the record gives no reason. They were attacked later, against the saved captures, by one model that also knew the results: this is not independent and not part of the original review. `findings.json` is unchanged.

## S3-A11Y-3: Mobile: tap targets too small on every page

| Role | Objection | Outcome | Answer |
|---|---|---|---|
| Lilith | The 252 nodes repeat one menu. | merged | Right about the count. It is 14 links in one shared template, seen on 18 pages. One fix clears them all. |
| Samael | WCAG 2.5.8 excepts a small target when the same page has an equivalent one that passes. | merged | 8 of the 14 links also exist on the page at a size axe passes, so the exception may cover them. 6 have no such twin. |

**Ruling:** The finding holds, but narrower: 6 links fail with no equivalent. Severity 2 kept.

## S3-A11Y-4: No accessibility statement

| Role | Objection | Outcome | Answer |
|---|---|---|---|
| Samael | The check looked only for links; the statement could be plain text. | refuted | None of the 18 saved pages contains the word. Pages outside the capture were not read. |
| Asmodeus | S3 sells to businesses, so the European Accessibility Act may not ask it for a statement. | unresolved | The study can't settle the law's scope. The finding says what is missing, not that S3 breaks a rule. |

**Ruling:** The finding holds as a fact. Whether S3 owes a statement stays open.

## S3-CON-1: The experience count on the platform page has not moved since 2022

| Role | Objection | Outcome | Answer |
|---|---|---|---|
| Asmodeus | “20 years” is a round number in marketing copy, not a count. | merged | The contradiction needs the study's declared reading (20, give or take one year). Read as “at least 20”, it agrees with “over 20 years” on the About page. |

**Ruling:** The unchanged line is a fact. The contradiction is conditional. Severity 1 kept.

## Effect on the study

S3-A11Y-4 now carries an open question. Under the study's own rule an open question keeps an opportunity out of “fix now”, so O1 (the accessibility baseline) would move to “validate first” if the synthesis ran again. The frozen files still say “fix now”. The public page and the public PDF do not print that label.
