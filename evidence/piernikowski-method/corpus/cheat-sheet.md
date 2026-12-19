# The Programme Decalogue: ten checks for running a complex IT programme when models act as operational actors

Any IT programme with several teams, markets or regulators: a platform migration, a multi-market product, an enterprise portal, a design system. From a team of 3 to a multinational programme.

| # | Check | Ask for this record | Method family |
|---|---|---|---|
| PD1 | Named decision owners | every gate names the person who decides, the criteria, and what a model may not decide | F6 |
| PD2 | Decision records | each decision is recorded with its author, time, reason, expected outcome and a date to check it; a revision is a new record | F6, M |
| PD3 | One versioned work system | tickets, documents, diagrams and decisions live in one versioned system and link to each other | M |
| PD4 | Problem before solution | the problem, its users and the question are written down and agreed before a solution is built | F1 |
| PD5 | Riskiest assumption tested | the assumption that would sink the work is named and tested first, by experiment where traffic allows | F3 |
| PD6 | Small batches by cost of delay | work ships in small, time-boxed batches ordered by cost of delay, with a stated minimum release | F4, F2 |
| PD7 | Teams follow the dependencies | team and ticket boundaries match the technical and market dependencies, and the dependencies are recorded | F7 |
| PD8 | Delivery measured on several dimensions | outcome measures are defined before the work (lead time, rework, decisions reversed, escaped defects), never one activity count | F8 |
| PD9 | Model output checked before it counts | a model's output is checked by another lens, a test or a person before it counts, and same-model reviews are labelled as not independent | M |
| PD10 | Rules are acceptance criteria | accessibility, data-protection and AI rules are acceptance criteria from the first ticket, not a late audit | N |

**Verdicts.** PASS: the programme's own records show it. FAIL: the records show the opposite, or the step is skipped. UNKNOWN: no record was found; never read as PASS.

Verdicts are read from a programme's records (plans, tickets, decision logs), never from conversations or impressions. The lens checks a programme, never a person.

**Worked examples** (our own programmes, read from their plans): zalando-design-systems: PD1 UNKNOWN, PD2 UNKNOWN, PD3 PASS, PD4 UNKNOWN, PD5 UNKNOWN, PD6 UNKNOWN, PD7 PASS, PD8 UNKNOWN, PD9 UNKNOWN, PD10 UNKNOWN; enterprise-mobile-portals: PD1 UNKNOWN, PD2 UNKNOWN, PD3 PASS, PD4 PASS, PD5 UNKNOWN, PD6 UNKNOWN, PD7 UNKNOWN, PD8 UNKNOWN, PD9 PASS, PD10 UNKNOWN; piernikowski-method: PD1 PASS, PD2 PASS, PD3 PASS, PD4 UNKNOWN, PD5 UNKNOWN, PD6 UNKNOWN, PD7 PASS, PD8 PASS, PD9 PASS, PD10 UNKNOWN
