# The market S3 Connected Health competes in (BRO-208, draft for BRO-212)

Public copy of twelve vendors, captured on 2 December 2026 (robots.txt respected, public pages only). Data:
`competitors.json`, `claims.json`, `identity.json`, `stylometry.json`. Every number below is in those files with its
URL and date. Offer rates are mentions per 1,000 words of a site's copy (menus and footers counted once). A rate of 0
means "not stated on the pages read", never "not offered".

## Five findings

1. **Nobody publishes a sourced outcome.** Across the twelve sites the extractor found no outcome claim that links to
   its source. Measured outcome phrases are rare everywhere; S3 has none, against 2.5 unmeasured ones ("improve
   outcomes", "better adherence") per 1,000 words. The first vendor to put a dated, sourced number on each case study
   owns the proof gap. *Caveat: the extractor is calibrated on synthetic sentences only (BRO-211); a real-copy sample
   is the next check.*
2. **Regulation is table stakes, not a difference.** S3 names nine regimes (ISO 13485, IEC 62304, IEC 62366, ISO 14971,
   ISO 27001, EU MDR, FDA, HIPAA, GDPR). Huma and Newel name nine, DataArt eight, BrightInsight seven. Naming is not
   holding: certificates are checked against the bodies' registers in BRO-209. Newel links its ISO 13485 and 27001
   certificates from its site; S3 links none.
3. **The market talks AI and speed; S3's copy talks neither.** S3 mentions AI 0.7 times per 1,000 words against a
   median of 4.4 for the other eleven (DataArt 16.3, Miquido 12.9, Spyrosoft 11.5, Huma 11.1). Speed to market: S3
   0.7 against a median of about 3. S3 sounds careful and regulated, never fast.
4. **The vendors do not fall into stable groups.** k-means on the offer matrix never reaches a stable split (best mean
   ARI 0.60 at five groups, below the 0.75 bar). The usual labels (platform, consultancy, software house) are
   positioning choices, not what the copy shows. S3 sits between platform and service: 26% of its offer mentions are
   platform words, against 79% at Huma and 81% at Medisafe. By function words its voice is closest to Cambridge
   Consultants (Delta 0.87): S3 reads like a consultancy that owns a platform.
5. **The field is consolidating into larger groups.** Medopad became Huma (2020); Voluntis is now Aptar Digital Health,
   inside AptarGroup (2021); Kaiku Health is inside Elekta (2020) and its product page now returns 404; Cambridge
   Consultants is inside Capgemini; Sagentia is a division of Science Group plc. Five of the eleven competitors are
   renamed or owned by a larger group. S3 is still independent (S3 Group, since the 2018 sale of its semiconductor arm).
   Each link is a hypothesis with sources and alternatives in `identity.json`, never a merge.

## Where S3 stands

**Strengths visible from outside**
- The broadest regulated scope stated: connected devices (3.3 per 1,000 words, second only to Aptar), DTx and SaMD,
  platform and services together.
- Scale proof: years, people and programmes are its strongest feature against the market (+1.4 sd).
- Ten therapy areas named, among the widest with Aptar.

**Gaps a buyer meets**
- No measured outcome and no sourced number: 22 numbers in its copy carry no source (team bios excluded).
- The weakest calls to action of the eleven profiled vendors (−1.4 sd): the copy explains but does not invite.
- Nothing about AI, against a field that leads with it.
- Platform (Affinial) is under-told: 26% platform share while Huma, Medisafe and BrightInsight lead with theirs.
- No certificate linked, while Newel publishes three.

## Limits

- Twelve home and offer pages per vendor at most; consultancies and software houses read on their health pages only.
- Rates measure copy, not capability. A vendor can do what its site does not say.
- Business figures come from filings, sites, press and aggregators, ranked by that precedence; conflicts stay visible
  (`conflicts` in `competitors.json`).
