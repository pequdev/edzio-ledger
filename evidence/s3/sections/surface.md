# S3's public surface, read as a buying journey (BRO-209, draft for BRO-212)

Eighteen public pages of s3connectedhealth.com captured in Chrome on 2 December 2026 at 1440 and 375 px, with axe
(WCAG 2.2 AA and best practice). Plus the Internet Archive history of the home, Platform and About pages from 2017,
and a tracking probe with no consent given. Data: `ia.json`, `findings.json`, `rubric-scores.json`,
`consistency.json`, `history.json`, `personas.json`, `journeys.json`, `predictions.json`. No form was sent.

## In one paragraph

The site tells a buyer what S3 does, but not what it has proven, what it holds, or what to do next. Each buyer role
meets the gap at a different step:
- the pharma lead and the medtech PM at the case studies, which give no outcome number and no date;
- the regulatory lead at the compliance page: nine standards, no certificate, and one misnamed (IEC 60601-1 appears
  as "ISO 60601-1");
- procurement at the footer, which has no accessibility statement.

Every template fails axe at critical or serious level. The positioning has not changed since 2022: "The specialist
digital health partner for life sciences companies".

## The regulated-vendor Decalogue

| Check | Verdict | What was seen |
| --- | --- | --- |
| V1 Claims consistent | FAIL | The platform page says "20 years' experience" in 2022 and still in 2026 |
| V2 Certifications backed | UNKNOWN | No certification body or number on the page; the public registers are not yet searched |
| V3 Outcomes sourced | FAIL | No measured outcome phrase; 2.5 unmeasured ones per 1,000 words |
| V4 Accessible documents | UNKNOWN | The white papers are behind forms, and no form is sent |
| V5 Consent before tracking | PASS | No analytics cookie before consent; Tag Manager and HubSpot scripts do load |
| V6 Accessibility statement | FAIL | None linked on any of the 18 pages |
| V7 Contact path per role | FAIL | Pharma and medtech yes, candidates via Careers; no partner or press path |
| V8 Dated evidence | FAIL | No publication date on the case study or the case-study list |
| V9 Intended-use clarity | FAIL | Affinial is "developed as a medical device", with no class or intended purpose stated |

A check without its input is UNKNOWN, never PASS. These are observations about public pages, not legal conclusions.

## Findings (severity 0–4, three lenses, one model: not independent)

- **Fix now** (lenses agree, no open challenge):
  - S3-A11Y-1: "Read More" 71 times, one with no target (3);
  - S3-A11Y-2: the accessibility baseline (3);
  - S3-A11Y-3: tap targets on mobile (2);
  - S3-A11Y-4: no accessibility statement (2).
- **Validate first** (an open business question):
  - S3-EV-1: no outcomes and no dates (3). Contracts may forbid publishing.
  - S3-REG-2: Affinial's device status (3). It may describe the process only.
  - S3-REG-1: certificates and the misnamed standard (2). Details may go out under NDA.
  - S3-CTA-1: one form for every buyer (2).
  - S3-IA-1: dead menu headers (2).
  - S3-CON-1: the frozen experience count (1).

## How the positioning changed (Internet Archive)

- 2017: "Cloud Based Therapy Management".
- 2018–2019: "Digital Patient Engagement Strategies".
- 2020: "Pioneers in Digital Therapy Management & Connected Medical Devices".
- 2021: "Digital Health Solutions and Connected Medical Devices".
- 2022–2026: "The specialist digital health partner for life sciences companies", unchanged for four years.
- The Affinial platform page has existed since 2022.

## Buyer journeys (simulated, synthetic personas, frozen predictions)

| Journey | Completion | Steepest drop |
| --- | --- | --- |
| Pharma brand lead shortlists a partner | 42% | proof (case studies) |
| Medtech PM checks fit | 54% | proof (case studies) |
| RA/QA lead does due diligence | 77% | accessibility and security answers |
| Procurement and IT security | 72% | accessibility and security answers |

Most simulated drops are time-budget stops. The testable prediction is how long each answer takes to find: the first
five moderated sessions score it with Brier against `predictions.json` (sha256 frozen).

## Limits

- Eighteen pages and one case study in depth; the blog, events and white papers are out of scope.
- axe finds about a third of WCAG issues; no manual screen-reader pass yet.
- Flesch scores are left out: card grids and headline fragments make them meaningless (one page scores −222).
- The lenses are one model: their agreement is not independence.
- The journeys are simulations to test, not measurements.
