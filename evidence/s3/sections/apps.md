# Four connected-health apps, read from their store pages (BRO-210, draft for BRO-212)

The store listings of four apps were captured on 2 December 2026: the iTunes Lookup API, the App Store page and its
screenshots (GB), and the Google Play page in Chrome. The apps are NightBalance, which S3 built for Philips (its case
study names it), two competitors, Medisafe and Huma Care, and mySugr (Roche) as a benchmark. No app was installed and
no account was made. Data: `apps.json`, `patterns.json`, `rubric-scores.json`. The votes and the reason behind each
one are in `tools/edzio/studies/s3/app-ratings.yaml`.

Two S3-built apps have no public listing: TrackSMA (Biogen, a clinician tool used in APAC programmes) and MSdialog
(Merck, 2014). No public patient app of the partner Aptar Digital Health was found either. All three are recorded as
voids. They were not dropped, and they were not rated.

## In one paragraph

The one public app S3 built has gone quiet. NightBalance's last iOS update was on 19 October 2021, and it has no App
Store rating in the UK. On Play it has 10k+ installs and 5 reviews, and its last update was on 2 December 2024. Its
screens are clear: three numbers, three tabs, a pairing screen. But they show no goal and do not explain the numbers.
The rest of the field ships every two to three weeks. mySugr and Medisafe have thousands of ratings, and Huma Care
pairs tasks with articles that name an author and a date. In a pitch to pharma, the S3 portfolio shows good device
basics and a missing service layer: no updates, no feedback loop, nothing that tells a patient whether they are
doing well.

## Listing facts

| App | Built by | iOS rating (n) | Last iOS update | Median days between releases | Play rating, installs | Privacy label (iOS) |
| --- | --- | --- | --- | --- | --- | --- |
| NightBalance | S3 for Philips | none in GB (0) | 2021-10-19 | 286 (4 releases since 2019) | 3.0 from 5 reviews, 10k+ | Data Linked to You |
| Medisafe | Medisafe | 4.64 (13,483) | 2026-11-29 | 19.5 | 2.5, 5M+ | Data Not Linked to You |
| mySugr | mySugr (Roche) | 4.67 (4,712) | 2026-11-29 | 12.5 | 4.3, 5M+ | Data Linked to You |
| Huma Care | Huma | none in GB (0) | 2026-11-23 | 22 | no Play listing | Linked and Not Linked |

The release medians use the version history each App Store page shows (up to 25 releases). Medisafe's Play rating
(2.5) sits two stars below its iOS rating. Two of the three Play reviews the page shows are about the move to a
subscription. That is an anecdote, not a distribution: below 30 visible reviews, `apps.json` records topics as
missing. mySugr's Play data-safety section says it may share data with third parties.

## Ratings (three lenses, one model: not independent)

| App | MARS quality (A–D) | Engagement | Information | Worst Zhang severity | BCT seen | PSD seen |
| --- | --- | --- | --- | --- | --- | --- |
| mySugr | 3.9 | 4.2 | 4.0 | 2 (dense logbook) | 6 | 10 |
| Huma Care | 3.7 | 3.0 | 3.8 | 1 | 8 | 7 |
| Medisafe | 3.7 | 3.8 | 3.5 | 1 | 10 | 8 |
| NightBalance | 3.0 | 2.0 | 2.7 | 2 (pairing state, clinical words) | 4 | 4 |

MARS is the mean of section means A–D on a 1–5 scale. Items that need use (performance, gestures), the evidence base
and the subjective section E were not rated, and are left empty rather than set to zero. BCT and PSD count only what
the public screens show: a technique not seen is not counted as absent.

## Design Decalogue: what public screens cannot show

Most verdicts are UNKNOWN, and that is the result. A store page cannot show whether doses add up across screens and
exports (D2), whether a schedule survives a time-zone change (D1), or whether an insulin dose recommendation can be
overridden and is logged (D10, mySugr). Only a hands-on session can answer these, and they are the questions a
regulated design team should ask first. The lenses agreed on one PASS: NightBalance shows pairing as its own
state (D4). One lens (melchior) voted FAIL twice where the others said UNKNOWN. The consensus keeps the FAIL, so the
dissent is visible rather than averaged away:
- D8, NightBalance: no IFU in the listing, and no iOS update for five years;
- D9, Medisafe: a missed dose is sent to a friend by text or email, and the consent step is not shown.

## Limits

- Public listings and marketing screenshots only, so what is shown is the vendor's chosen story.
- No App Store reviews could be read: the pages showed none, and the RSS review feeds are disallowed by robots.txt.
- The ratings come from three lenses of one model. α is reported but is not a reliability figure. The double-coded
  sample planned in BRO-211 is still open.
