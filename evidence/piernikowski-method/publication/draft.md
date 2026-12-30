# The Piernikowski Method: managing IT projects and people when models act

*Edition 6, the final edition, 24 Dec 2026, with ledger v0.6.8: the errata of R-025 corrected, no finding changed (D-051, R-026). Edition 5 (24 Dec 2026, ledger v0.6.7) added 30 single methods (chapter 4), seven tools (chapter 5), four more runs of the team graph (chapter 6), two more diagram tools, their history and figure F17 (chapter 9), three prototype tools (chapter 10) and the Decalogue on this study's own tickets (chapter 3) (D-046). The text of edition 5 has had mechanical checks (R-023) and one same-model review (R-024). The author's review of edition 6 was completed on 24 Dec 2026 (D-024). Corrected on 23 Dec 2026: Rocket Internet and Zalora are dated 2011 to 2012 in chapter 2 and in figures F6 and F12's table. Edition 4, 20 Dec 2026: five data charts, F6, F8, F10, F15 and F16, from the corpus files the chapters already cite (D-042, R-020). Edition 3 (20 Dec 2026) added Monte Carlo sweeps over the model's parameters (Table 6.1, D-041, R-019). Edition 2 (20 Dec 2026) scored the I-09 outcome (R-016), and its revision added Mermaid figures F2, F4, F13 and F18 (R-018). Edition 1 was final on 19 Dec 2026 (D-027). A Polish edition followed on 20 Dec 2026 (D-039). Edition 1 was reviewed by the author on 19 Dec 2026 (D-024).
Model reviews are same-model (one model in six roles, not independent). Numbers point to the corpus files they come from.*

## Summary

This study asks how IT projects and their people should be managed when models act as operational actors: they
propose, build and check work, and humans keep the decisions. It answers from three kinds of evidence: twenty years of
my own project record, read as a dated sequence; a graded register of 44 sources on eight families of project methods and the proposed one;
and a work ledger of 657 GitHub tickets planned with models: the first in Sep 2024, the other 656 since Dec 2025.

The short answer: run the work in one versioned system where every step leaves a record, let models propose and check,
keep a named person at each decision, and treat that person's intuition as a term that earns its weight from scored
outcomes. The study calls this the proposed method (M). On the evidence so far, scored partly on proxies from the work ledger (chapter 4), it sits in the middle band of the nine
rows (eight families and the proposed method), beside iterative delivery, validated learning and delivery measurement, behind plan-driven governance. It is
designed and partly demonstrated, not proven: it has records and model-run steps, no evidence of effect yet, and no
record of where a person decided against a model.

The motto is the method's rule: *in data we trust*. A claim counts when a record supports it; a model's output counts
when something outside the model has checked it.

## 1. The question and why it is new

Project methods assume that people do the work and tools hold the record. Scrum, Kanban, stage-gates and OKRs divide
labour among humans and give them rituals to coordinate. In my own practice since 2025, models have written tickets, code, tests, studies and
reviews. They are fast on closed briefs and weak on open problems, they do not get tired, and they agree with
themselves. A method that ignores this either wastes the speed or trusts the output too much.

The question has three parts:
- **Work.** Which steps can a model run, and what record must each step leave?
- **Decisions.** Where must a person decide, and how is that decision checked later?
- **People.** How does a lead route uncertain work to people and models without guessing, and without scoring people?

**Figure F3. The programme as a graph of tickets.** Nine of the root epic's twelve sub-tickets: six feed the publication, the team graph feeds the model and AI search feeds the page; the other three are not shown. Label: ticket structure as planned (D-006, D-011, D-027).

```mermaid
flowchart TB
  E[Root epic BRO-307] --> L[BRO-300 lens]
  E --> W[BRO-301 work ledger]
  E --> M[BRO-302 model]
  E --> G[BRO-305 team graph]
  E --> X[BRO-306 GitHub matrix]
  E --> F[BRO-308 flows as code]
  E --> R[BRO-309 prototypes]
  E --> S[BRO-304 AI search]
  L --> P[BRO-303 publication]
  W --> P
  M --> P
  G --> M
  X --> P
  F --> P
  R --> P
  P --> O1[PDF and Markdown copy]
  P --> O2[Page and cheat sheet]
  P --> O3[EDZIO Ledger evidence log]
  S --> O2
```

## 2. Twenty years, one method: the timeline

The study reads 18 case studies and 6 publications as one dated sequence (corpus/timeline.json, reviewed in R-004).
It is the record of one practitioner, so it shows how a method grew, not that it works elsewhere.

| Years | Work | What carried forward |
|---|---|---|
| 2006–2011 | PEQU.dsg, a freelance studio: covers, posters, car graphics, packaging | Craft and deadlines; dated by the studio's archived pages (Wayback Machine, 2008–2014) |
| 2011–2015 | Rocket Internet and its companies (Zalora, Lazada), Amerano, DropGifts, Ścigacz, nu3, Kiveda, Delivery Hero, ZenMate | Data-driven e-commerce at factory speed: shared components, A/B tests, mobile first |
| 2016–2018 | Siroop, a Swiss multi-vendor marketplace (Coop and Swisscom) | Design engineering inside a large programme |
| 2019–2021 | **A visible break.** No case study in this selection. The resume lists GG Brands (2019–2022, engineering), the portfolio repository starts in Aug 2019 and its data history in Dec 2019; a GG Brands case study existed in the data repository from Nov 2020 to Jul 2022 | Engineering practice and the repository that later held the ledger |
| 2022–2024 | Spool and KASU, DeFi protocols | Products where a wrong number costs money |
| 2025 | TVA, a research-first trading system | Research before build; repository from Apr 2025, 123 tickets |
| 2026 | ACHERON (a specification for forensic AI), EDZIO (a research engine), six studies, a prototype assistant | Models as operational actors; GitHub as the work system |

**The work-system lane.** Before 2024 the record does not say where work was planned. The ledger's first ticket is
from Sep 2024; TVA's tickets start in Dec 2025; ACHERON moved from Google Docs to GitHub in March 2026 (its first issue
is dated 18 Mar 2026). From then on, every case study and publication names GitHub as its work system. The method is
therefore about a year old in its GitHub form, and twenty years old in the habits it formalises.

**What the timeline cannot show.** It is a selection of published work, chosen to publish. The years without a case
study are shown as a gap, not filled.

**Figure F6. Twenty years in lanes.** 18 case studies by year, the 6 publications of December 2026 and the work system, GitHub from 2024-09; no case study from 2019 to 2021. Label: dates from the timeline; no model estimate.

![Timeline of case studies, publications and the work system, with a gap from 2019 to 2021](../figures/F6.png)

## 3. In data we trust: the evidence register and the review pattern

### The register

Every claim in this study is tied to a record: a graded source, a dated file, a ticket or a commit. Sources are graded
before use (corpus/../literature.json, 44 entries): A or B for peer-reviewed empirical work, C for weaker empirical
work, P for practice books, WP for working papers, N for norms and standards, M for the author's own method documents.
Each entry names the record it was checked against (Crossref, Open Library or the source's own page). A source that
failed the check was dropped, and figures that
could not be checked were rewritten without the number.

### The review pattern: MAGI and ACHIRAL

The review pattern comes from ACHERON (v. 17, § 10). Three lenses propose and three adversaries attack, on one frozen
snapshot:

| Role | Asks |
|---|---|
| Casper | What do the measurements say? |
| Melchior | Does the language claim more than the data? |
| Balthasar | What is the counterexample, and what should be asked next? |
| Samael | Is this an artefact of how the data were captured? |
| Asmodeus | What is the best case for leaving things as they are? |
| Lilith | Which findings are the same finding counted twice? |

In this study one model plays all six roles, so the reviews are not independent: agreement between them counts once.
They are proposals; the owner decides. Twenty-six review rounds ran in this programme (chapter 12). One of them (R-005)
found that the model's text claimed more than its numbers; its seven fixes weakened the wording, showed both denominators and repaired two bugs in the code.

**Figure F4. The review pattern.** One frozen snapshot, three lenses that propose and three adversaries that attack, then the owner's decision. Label: the pattern as set in D-013, from ACHERON v. 17, § 10; one model plays all six roles.

```mermaid
flowchart TB
  S[Frozen snapshot<br/>documents, data, tickets] --> MAGI
  subgraph MAGI[MAGI proposes]
    direction LR
    C[Casper<br/>measurements]
    M[Melchior<br/>wording against data]
    B[Balthasar<br/>counterexamples]
  end
  MAGI --> F[Graded findings<br/>P1 to P3, each with a fix]
  F --> ACH
  subgraph ACH[ACHIRAL attacks]
    direction LR
    SA[Samael<br/>capture artefacts]
    A[Asmodeus<br/>case for no change]
    L[Lilith<br/>findings counted twice]
  end
  ACH --> U[Each finding upheld,<br/>refuted or merged]
  U --> O{Owner decides}
  O --> R[Decision record D-nnn]
```

### Every gate has a label

| Gate | Label | Counts as |
|---|---|---|
| Tests, validators, the leak check, the fact check | Mechanical | A check that can fail |
| MAGI and ACHIRAL | Same-model review | One opinion, not six |
| The author's reading | Human, not independent | A person decides; not a peer review |

### The Programme Decalogue

The method's rules, written as ten checks a plan can PASS, FAIL or leave UNKNOWN (corpus/lens.json): named decision
owners; decision records; one versioned work system; problem before solution; riskiest assumption tested; small
batches by cost of delay; teams follow the dependencies; delivery measured on several dimensions; model output checked
before it counts; rules as acceptance criteria. A check without its input is UNKNOWN, never PASS. Applied to three
study plans, the checks passed 2, 3 and 6 times out of 10 (corpus/lens-examples.json); the newest plan passed most, which is what a method
learning from its own record should show, and also what a lens written by the same author would favour.

**Figure F8. The Programme Decalogue on three plans.** Dot matrix of the ten checks on three study plans: 2, 3 and 6 PASS; the model said FAIL 12 times, read as UNKNOWN because only plans were read. Label: same-model reading of plans, one reader.

![Dot matrix of ten Decalogue checks on three study plans, PASS or UNKNOWN](../figures/F8.png)

**The same checks on the tickets.** That reading saw plans only. For this study the checks were run again on its plan, its
13 tickets and every comment on them, the decision log included (corpus/lens-tickets.json).

| Verdict | Checks |
|---|---|
| Shown | Decision owners, decision records, one work system, small batches, teams follow dependencies, model output checked |
| Mixed | Riskiest assumption: named early, tested in the fourth session. Delivery measures: defined, but no saving can be claimed |
| No record found | Problem agreed before the solution; rules as acceptance criteria from the first ticket |

The study judges itself here, with one model reading. A second model
rejected four verdicts because their quotes did not show them. They stay in the file with the reason. Neither reading is
independent.

## 4. Eight families of methods and the proposed one, scored

The study groups project methods into eight families, adds the proposed method as a ninth row, and scores each on five criteria (corpus/methods.json):

- **C1 evidence of effect**, mechanical: the best grade among the family's own sources (A or B 3, C 2, P or WP 1, N or
  M 0);
- **C2 decision traceability**: who decided what, when and why, checkable later;
- **C3 agent operability**: a model can run the method's steps from text artefacts;
- **C4 human judgement kept**: the method names where a person decides and what a model may not decide;
- **C5 scale range**: from a team of 1 to 3 people to a multinational programme.

C2 to C5 are the median of three same-model lenses, scored 0 to 3. They are estimates, not measurements.

| Band | Family | Total |
|---|---|---|
| Top | Plan-driven governance (PMBOK 7, Stage-Gate) | 11 |
| Middle | Iterative delivery (Scrum, Kanban, Shape Up) | 9 |
| Middle | Validated learning (Lean Startup, controlled experiments, HEART) | 9 |
| Middle | Delivery measurement (DORA, SPACE) | 9 |
| Middle | Proposed method: agent-operated work with an evidence register | 9 |
| Low | Discovery and design framing (Double Diamond, Design Sprint, opportunity trees) | 7 |
| Low | Flow, cost of delay and goals (WSJF, Theory of Constraints, OKR) | 7 |
| Low | Scaled agile (SAFe) | 7 |
| Low | Sense-making and organisation design (Cynefin, Team Topologies, Conway's law) | 7 |

**Reading.** Bands, not ranks: a one-point move is within the lenses' spread. Plan-driven governance leads on
traceability and named decisions, not on evidence of effect. No family scores above 2 on C1: the evidence that any
project method causes better outcomes is thin.

**The proposed method and its caps.** The first review (R-002) found that the proposed method was judged on its own
design: its criteria restate what it promises. Its C2 to C4 were therefore capped at 2 until real records showed them.
In PM S4 the caps were tested against the work ledger with rules fixed before the rescore (D-023): C2 lifted (12
tickets carry a decision log, every closed ticket is dated), C3 lifted (59% of 547 tickets outside a bulk migration
were created in batches, the proxy for model-run steps), and C4 stayed capped, because one account holds every ticket
and the record cannot show where a person decided. The method moved from 7 to 9. Its C1 is 0: records are not evidence
of effect.

**Figure F7. Methods against five criteria.** Same-model estimates for C2 to C5, the proposed method scored by the same model; bands: 11 top, 9 middle, 7 low; the proposed method has 0 for evidence. Label: C1 mechanical; C2 to C5 same-model estimates (one model in six roles).

![Heat map of nine method families scored on five criteria](../figures/F7.png)

### The same criteria, method by method

A family can hide the methods inside it. The scoring was therefore repeated for 30 single methods, with eight added
sources (corpus/methods-single.json, corpus/literature-extended.json). A method counts only sources that define or test
that method, so nothing is passed down from its family.

| Band | Methods, with the total out of 15 |
|---|---|
| Top | Architecture decision records 12, online controlled experiments 11, OKR 10, Stage-Gate 10, docs as code 10, continuous delivery 10 |
| Middle | Scrum 8, Kanban 8, HEART 8, SAFe 8, DORA measures 8, the proposed method 8 |
| Low | The other 18, from 7 down to 3 |

- **A family's band does not carry over.** Plan-driven governance leads the families with 11. On its own, Stage-Gate
  scores 10 and PMBOK 7 scores 6.
- **Methods that leave text behind come out ahead.** Decision records, docs as code and continuous delivery were not in
  the family table. Three of the five criteria reward records and steps a model can run, which is also what the proposed
  method was built around. The review lenses raised this, and it stands as a limit.
- **Evidence of effect is thin here too.** Only online experiments reach 3 on C1, on one observational study of start-ups.
  Seven more have a study or a review. The other 22 rest on practice, a standard or their author's own text.
- **The first place is contested.** All three attacking lenses scored decision records too high. The medians stay by the
  rule set earlier (D-018), so the table is read in bands.

The two tables come from separate runs of one model, so their totals are not compared point by point.

## 5. The work ledger: 657 tickets planned with models on GitHub

The ledger covers 657 tickets in six repositories, from Sep 2024 to Dec 2026 (corpus/work-ledger.json). Its fields were
fixed and published before mining (pequdev/bro#443).

| Measure | Value |
|---|---|
| Tickets, closed | 657, 414 |
| Median time to close | 0.18 days |
| Created in batches (5 or more within 10 minutes) | 65% |
| Closed by a pull request | 29% |
| With a decision log | 12 |

What the ledger shows: planning with models is fast and granular. Half of the 414 closed tickets closed within 0.18 days (about four hours), and 243 of the 657 are still open; the working practice is that a model drafts tickets in batches and a person reviews and closes them. What it cannot show is that practice itself: one account holds every ticket, so who
proposed is a proxy (the batch flag), and that flag also catches the March 2026 migration of 110 ACHERON tickets from
Google Docs. Work planned outside GitHub before then is not in the ledger.

**GitHub as the work system: the measured case.** Setting up this programme took 72 GitHub operations (issues,
sub-issues, dependencies, milestones, linked branches) in 317 seconds of agent API time (D-008). A keystroke-level
estimate of the same structural steps done by hand in a web interface (Card, Moran and Newell 1980: one mental step,
four pointing and clicking steps and twenty keystrokes per operation) gives 875 seconds, 2.8 times longer. The two
numbers are not of one kind: one is the measured time of a model calling an API, the other an estimate of a person
clicking, with every operation given the same steps. Writing the text is left out on both sides. The comparison with
GitLab, Jira with Confluence, Notion and Google Workspace follows a pre-registered matrix
(corpus/github-matrix-prereg.json): its tools, criteria, weights and refutation rule were fixed before any vendor page
was read. The thesis fails at a scale where GitHub is not first, against GitLab and the best click-driven tool, under
at least two of the three weight sets.

**Figure F10. The measured case.** 72 operations: 317 seconds of agent API time against a keystroke estimate of 875; per tool, GitHub's 5 tasks take 43.8 seconds by the same estimate. Label: agent time measured (D-008); hand times keystroke-level estimates.

![Bar charts of agent API time against keystroke estimates, for 72 operations and per tool](../figures/F10.png)

**The matrix result: undecided.** The five tools were read from their own pricing and help pages on 19 December 2026
(corpus/github-matrix-sources.json). The pre-registration said nothing about gaps: prices in three currencies,
"contact sales" prices and features no page stated. Two rule sets fill that in. D-036 was written after the pages were
read and before any score: it converts prices at the ECB rate of 18 December, allows one second read of the gaps, and
scores whatever is still unknown both ways, once at its worst for that tool and once at its best. D-037 was written
after scoring, when the review R-010 found the rules applied unevenly: the second read is now recorded fact by fact,
any cell no page states is unknown for every tool, and where a price and the audit log depend on the same plan they
are scored as a pair. GitHub passes at a scale only if it comes first even when its own unknowns are at their worst
and everyone else's at their best.

| Weights | GitHub's unknowns at best | GitHub's unknowns at worst |
|---|---|---|
| Equal | GitHub first | Google Workspace first |
| Start-up (time and cost) | GitHub first | GitHub first up to 50 people; Google Workspace first at 1,000+ |
| Enterprise (coverage, history, audit) | GitHub first | Google Workspace first, GitLab also ahead of GitHub |

The rows hold for teams of 1 to 3 and of 10 to 50 people, and for a programme of 1,000 or more except where the cell
says otherwise. GitHub does not pass the test at any scale, and it is not refuted either, because it comes first under
every weight set when its unknowns resolve its way. In seven of the nine scale and weight cells the bounds decide who
comes first (corpus/github-matrix.json). The open facts per tool, counting each task no page states plus history,
audit and price where open: GitHub 2, GitLab 2, Jira with Confluence 1, Notion 5, Google Workspace 7.

What the matrix does show:
- **One GitHub fact decides teams of up to 50.** GitHub's open facts are which plans carry sub-issues, issue
  dependencies and branches created from an issue (together they set its price), and whether the audit log can be
  exported on a plan below Enterprise (its docs describe a JSON or CSV export but name no plan; the audit log API is
  Enterprise only). With the export fact alone at its best and everything else adverse, GitHub is first under all
  three weight sets at 1 to 3 and 10 to 50 people. The three plan facts alone change no cell. At 1,000 or more
  neither is enough.
- **GitHub and GitLab are a click apart** where both are documented. GitHub's five tasks take 43.8 seconds in the
  same-model keystroke estimate, all native. GitLab's three documented tasks take the same steps within one click; the
  pages read did not state a description history (T3) or line comments on a merge-request diff (T5), so those two
  are open. The pre-registration said what a close result with GitLab means: the case is for version-controlled work,
  not for GitHub as a brand.
- **Jira with Confluence, the click-driven tool with one open fact, scores below GitHub in every cell.** It needs its
  Premium plans for approvals (USD 26.72 a seat for the two; Confluence Approvals from a summary of its help page) and
  a third-party Marketplace app for Mermaid. Its five tasks take 54.0 seconds.
- **Notion and Google Workspace lead only on their unknowns.** Notion's audit log is on its Enterprise plan, a
  "contact sales" price, and no page read states Mermaid or an approval step. Google Workspace documents subtasks in
  Google Tasks, but no page read states a blocking link, a milestone, a branch link or Mermaid, and its Drive
  approvals page returned "not found". Every cell it takes comes from those gaps scored at their best, with its
  unlisted Enterprise price at 1,000 or more.

Limits. The keystroke counts are same-model estimates from written procedures, not timed runs. Prices are list prices
read on one day and converted at one day's rate. Some facts come from a model's summary of a long page rather than a
quote; the sources file marks each one. The weights were not changed after the data came in; the gap rules were
(D-037), and both rule sets are in the decision log. A further read aimed only at GitHub's open facts would favour one
tool, so the matrix is published as it stands, with the facts that would decide it.

**Figure F16. The GitHub matrix by scale and weight set.** Heat map of the pre-registered matrix: GitHub is first in every column when its unknowns are at best, and in one or none when they are at worst. Label: vendor pages read on the date; k1 keystroke counts are same-model estimates from written procedures, not timed runs; unknowns scored both ways.

![Heat map of five tools' scores by weight set and GitHub's unknowns, with large-team values](../figures/F16.png)

### Seven tools: Linear and Azure DevOps added

Two tools were missing from the matrix. An amendment, written before any of their pages was read (D-045), added Linear as
a click-driven tool and Azure DevOps as a second control beside GitLab. Tasks, criteria, weights and rules did not
change. The pages were read on 24 December 2026, with a second read by a model that saw the pages and not the scores
(corpus/github-matrix-extended.json, corpus/second-read.json).

The verdict is still undecided at every scale, and the case for GitHub is weaker:
- **GitHub at its worst now leads nowhere.** With five tools (figure F16) it kept the start-up weights up to 50 people. With seven, the
  bounds decide all nine cells.
- **The export fact decides less.** At its best, with everything else adverse, it now puts GitHub first only for 10 to 50
  people under equal weights.
- **Azure DevOps is the closest match.** It documents all five tasks and is the only one of the seven with no open fact.
  Its tasks take 51.6 seconds in the keystroke estimate against GitHub's 43.8, mainly because a milestone means setting an
  iteration path.
- **Linear documents three of the five tasks.** Its branch name is copied into a connected GitHub, so it works beside a
  code host. No page read states a line diff or an approval for documents. Four of its facts are open.

This supports the reading above: the case is for work under version control, not for GitHub as a brand.

**Figure F9. The work ledger by quarter.** Stacked bar chart of 657 tickets by quarter opened, closed against still open; most fall in the last quarter of 2026, with 414 closed in all. Label: counts from GitHub; no model estimate.

![Stacked bar chart of tickets per quarter, closed and open](../figures/F9.png)

## 6. The model: intuition as a term that earns its weight

The method keeps a person at each decision. The question is how much that person's first judgement should count against
the evidence register. The model answers with one formula (docs: the model, edzio.lenses.operator; the run is in corpus/model-run.json):

w = v · max(0, 2·E[θ] − 1)

- θ is the operator's hit rate, learned from scored outcomes. Accounts written after the fact count half.
- v is how valid the environment is for intuition: the geometric mean of regularity, feedback and practice, the
  conditions Kahneman and Klein (2009) name for intuitive expertise.
- A coin-flip record gives no weight; an environment without feedback gives no weight, whatever the record.

**The decision record.** The operator writes a first judgement before seeing any model output, and it is never edited.
The model proposes; the adversaries attack; the operator decides; on the check date the outcome is read from sources
and scored. The engine refuses any later change to a record's date, first judgement, model proposal, expectation or
prospective flag.

**Figure F13. The life of a decision record.** From the first judgement to the score; the engine refuses any change to a locked field. Label: states and fields as enforced in edzio.lenses.operator (R-005, D-034).

```mermaid
stateDiagram-v2
  [*] --> Recorded: first judgement written
  Recorded --> Proposed: model proposal
  Proposed --> Decided: owner decides
  Decided --> Due: check date reached
  Due --> Scored: outcome read from sources
  Scored --> [*]
  note right of Recorded
    Locked once written: date, first judgement,
    model proposal, expectation, check date,
    probability, prospective flag, owner's words
  end note
  note right of Scored
    Decision, outcome and score:
    written once, then fixed
  end note
```

**The result for this practitioner.** All eleven cases are scored from sources: 9 hits, 2 misses, two of them
prospective (corpus/intuition-record.json). The decision record D-021 counted nine. The prospective hit I-10 was
added on 19 Dec, a day before its check date (R-006). I-09, the scope cut of D-017, was scored on 20 Dec, a day before
its date, once both parts were settled: PM S2 ran inside one 5-hour window and the release shipped on 19 Dec, two days
early. The weight is 0.34 to 0.45 depending on the declared regularity, counting closed tickets only (0.29 to 0.45 when open tickets count as no feedback, as in figure F11), and its 90% band runs from 0.005 to 0.69
(20,000 Monte Carlo draws), so its lower end is close to 0. Only two cases were scored after the decision, so the record cannot yet tell skill
from hindsight. The rule follows: check the first judgement against the register before acting on it, and keep scoring.

**What moves the weight.** Each parameter was varied on its own around the run above, with the same random draws in
every cell (5,000 each), and a full grid then crossed all five: 1,800 cells (corpus/model-run.json, `sweeps`).
Regularity, the one input declared rather than measured, moves the median most. The discount for accounts written after
the fact barely moves the median, though it moves the band's lower end: 0 when those accounts are dropped, 0.081 when
they count in full. Across the grid the median runs from 0.121 to 0.797. It is above 0.5 in 13.5% of the cells, and
the band's lower end clears 0.05 in 17.9%. The headline holds, and the next measurement should be regularity.

**Table 6.1. What moves the weight.** Median weight when one parameter varies and the rest stay at the run above. Label: model sensitivity, not evidence about the operator.

| Parameter | Values tried | Median weight | Swing |
|---|---|---|---|
| Regularity (declared) | 0.1 to 0.9 | 0.255 to 0.530 | 0.275 |
| Prior on the hit rate | Beta(2,2), Beta(1,1), Beta(0.5,0.5) | 0.342 to 0.492 | 0.150 |
| Feedback proxy | Closed within 3 to 30 days, of closed or of all tickets | 0.342 to 0.433 | 0.091 |
| Practice cap | 100, 1,000 or 10,000 tickets | 0.386 to 0.433 | 0.047 |
| Discount for accounts written after the fact | 0 to 1 | 0.423 to 0.439 | 0.016 |

**Not yet tested.** No record carries a model proposal yet, so the override rate is unknown. The six checks in the run
test the code against its formula, not the model against the world.

### The team graph

A lead reads a team by intuition: who absorbs ambiguity, who needs a closed brief, where uncertainty piles up before a
deadline. The team graph writes that reading down (corpus/team-graph.json). Each node (a role, never a named person in this study) has a Markov
blanket (what reaches it and what it emits) and a declared capacity for open uncertainty. Each ticket carries its
uncertainty as normalised entropy. The lead routes work; overload is the uncertainty routed beyond capacity.

In a synthetic run of 2,000 sprints with five roles, one of them a model agent with low capacity for open problems,
routing by capacity had lower overload than routing by role and ticket count in 89.5% of sprints. That win holds by
construction and is a check of the code. The useful observation is that spreading uncertainty evenly did slightly worse
than counting tickets.

**Why spreading uncertainty evenly did worse.** The published run kept no load per role, so it could not say. Four more
runs on the same seed do (corpus/team-graph-nodes.json). The model agent has the lowest capacity, and it also takes three
of the four kinds of work. Changing one at a time gives this mean overload per sprint for the whole team:

| The model agent | Fewest tickets | Even uncertainty | Spare capacity, largest first |
|---|---|---|---|
| As declared: capacity 2.0, three kinds | 0.78 | 0.83 | 0.17 |
| Capacity 3.0, three kinds | 0.23 | 0.14 | 0.05 |
| Capacity 2.0, one kind | 1.09 | 1.08 | 0.90 |
| Capacity 3.0, one kind | 0.91 | 0.89 | 0.88 |

Even routing does worse only in the declared case, where one role has both the low capacity and the many kinds. The gaps
are small, so the four cases ran again on 20 seeds. Even routing was worse on all 20 as declared, by 0.04 to 0.07, and on
none in the other three cases. The order belongs to this one synthetic team. It is no rule, and no evidence about real teams.

**Boundaries.** Capacities are declared with the member and open to correction, never inferred from text, voice, video
or biometrics. The graph never feeds decisions on recruitment, pay, promotion or dismissal. In the author's reading of the EU AI Act
(not legal advice), task allocation based on individual traits falls under Annex III point 4, so use on named people
needs a legal review first.

**Figure F11. Planning weight for one operator's decisions.** Model output, not a score of a person: 90% band 0.005 to 0.69 over 20,000 draws, median 0.428; six proxy estimates 0.29 to 0.45. Label: model output from proxies; retrospective prior, 2 prospective outcomes.

![Dot chart of a planning weight for one operator's decisions, with its band](../figures/F11.png)

**Figure F12. The intuition record.** Eleven first judgements: 9 hits and 2 misses, nine scored in hindsight and two prospective hits, each scored before its check date. Label: scores read from sources (D-021); retrospective accounts weigh half; I-10 and I-09 were scored a day before their check dates, when the outcome was settled (R-006, chapter 12).

![Unit chart of eleven first judgements scored hit, miss or pending](../figures/F12.png)

**Figure F14. Synthetic team graph: overload by routing policy.** Code check, not a finding (R-005): in a synthetic five-role team, routing by declared capacity gives overload 0.17, by kind 0.78 and 0.83, round-robin 0.53, random 1.19. Label: synthetic simulation; the win holds by construction.

![Bar chart of overload by routing policy in a synthetic team](../figures/F14.png)

## 7. Seven premises, and how far each holds

Each premise, its status and its sources are in corpus/premises.json.

| Premise | Status |
|---|---|
| Models can be trusted as operational actors (a model-assisted Lean proof of the Riemann hypothesis, Nov 2026) | Ungraded context (D-014): its sources were read through an agent, not directly. As read: the formal proof was machine-checked and human-guided; trust comes from the apparatus that checks the output, not from the model |
| AI crawlers request this site heavily | Supported for crawlers: 1,940 sampled requests from 8 AI crawlers in 29 days (corpus/crawl-summary.json) |
| Ścigacz succeeded on intuition, without formal research | Scored from sources: 11 of 11 cases, 9 hits, 2 misses; the two prospective hits (I-10, I-09) were scored a day before their check dates (R-006) |
| Three years of planning with AI | Not shown by the ledger: 27 months from the first GitHub ticket, and 656 of 657 tickets since Dec 2025 |
| GitHub is enough as the work system at every scale | Undecided under the pre-registered rule: first under every weight set if its unstated facts resolve its way; with them at their worst, first nowhere among seven tools (among the first five, only under start-up weights up to 50 people) |
| A team's uncertainty can be written as notation | Notation and a synthetic run; not a measurement |
| Decision records turn intuition into a calibrated term | Built; two prospective outcomes scored |

**Figure F15. AI crawlers on the site.** 1,940 sampled requests from 8 AI crawlers in 29 days, nearly half for assets; 120 asked for the Markdown copies, 1410 answered 200. Label: Cloudflare sampled counts; no model estimate.

![Three bar charts of AI crawler requests to the site: by crawler, by target and by answer](../figures/F15.png)

## 8. How this study was run: GitOps and the decision log

This study was run with the method it describes. Every artefact had one home in Git: tickets for intent, a branch per
ticket for work, a data repository committed before the code that points to it, scripts that rerun every number, and
decision records as comments on the ticket concerned. A model drafted, built and checked; the author decided; every
decision was written down with its reason before the work moved on.

| Layer | Home | Check |
|---|---|---|
| Intent | One root ticket with 12 sub-tickets and their dependencies | Dated, linked, closed by the author |
| Work | A branch per ticket, merged through pull requests | Traces to its ticket |
| Data | A data repository, pinned by commit | A data contract validated on every change |
| Method | Re-runnable study scripts and tested engine modules | Fixed seeds; rescoring without a model call |
| Decisions | 77 records: 51 decisions and 26 reviews | An index rebuilt from the tickets |
| Judgement | The intuition record | First judgements locked; scored on their check dates |

**Figure F2. GitOps layers.** Each layer of the programme has one home in Git and a check that can fail; the seventh layer, release, closes the programme. Label: layers as set in D-029.

```mermaid
flowchart LR
  G[(Git: one home<br/>per artefact)]
  G --> I[Intent<br/>tickets] --> I2[Dated, linked,<br/>closed by the author]
  G --> W[Work<br/>a branch per ticket] --> W2[Traces to its ticket]
  G --> D[Data<br/>repository pinned by commit] --> D2[Data contract<br/>on every change]
  G --> M[Method<br/>re-runnable scripts] --> M2[Fixed seeds, rescoring<br/>without a model call]
  G --> R[Decisions<br/>D-nnn and R-nnn records] --> R2[Index rebuilt<br/>from the tickets]
  G --> J[Judgement<br/>the intuition record] --> J2[First judgements locked,<br/>scored on check dates]
  G --> L[Release<br/>merge, ledger release, site] --> L2[Tagged once, immutable;<br/>a correction is a new release]
```

**The loop.** It runs idea, record, proposal, attack, decision and update. Where a decision predicts something, it
adds a check date and a score. The loop was not there from the start. It took shape over the first fifteen records,
when the log convention, the review pattern and the evidence register were set. The first seven records were written
down together, after the decisions they record. From the thirteenth record on, records of every kind followed the
convention, though only some went through a review of their own: 26 reviews cover the plan, the timeline, the
methods (two), the model, the GitOps record, the figures, the flows, the prototypes, the GitHub matrix, the data
chapter, the closing chapter, the release work, the whole publication, its page, edition 2, the Polish edition, the Mermaid figures, edition 3,
the data charts, the closing pull requests, the team graph module, edition 5 (two), the whole programme and edition 6. The kinds were:
- scope: a cut of the research to ship on time, and a split of the drafting session;
- method: the timeline rules, the cap test and the model;
- evidence: which exports to keep and which to derive;
- boundaries: scores read from sources only, never from a profile of a person;
- the reviews themselves.

Of the 77 records, 53 were posted on one working day, 19 Dec 2026, between 06:25 and 17:32 UTC; the other nine followed on 20 Dec, with editions 2 to 4, the Polish edition and the Mermaid figures. Fifteen more came on 24 Dec, with the closing reviews, the team graph module and editions 5 and 6 (index rebuilt at release).

**What it found about itself:**
- **Formats.** The record formats are mixed. 21 records are table rows, 51 have their own heading, and 5 sit inside another record (R-005, D-040, D-047 and D-051). An index rebuilt from the tickets recovers all of them. New records use one format, except R-018, logged inside D-040, R-023 and R-024, logged inside D-047, and R-026, logged inside D-051.
- **Speed.** The programme was set up in 72 GitHub operations (the measured case in corpus/work-ledger.json).
- **The weak point.** One account holds every ticket, and no record yet shows the author rejecting a model's proposal.
  The record shows decisions made, not decisions changed.

**Figure F1. The decision loop.** Flow from a ticket through a first judgement, a model proposal, the owner's decision, the logged record and a dated check that scores the judgement. Label: loop as designed and run from D-013 (shaped across D-008 to D-015); scoring so far: 9 accounts, 2 prospective (F11).

```mermaid
flowchart LR
  T[Ticket] --> J[First judgement<br/>written before the model answers]
  J --> P[Model proposal<br/>same-model MAGI and ACHIRAL]
  P --> D{Owner decides}
  D --> L[Decision log<br/>own heading, locked fields]
  L --> W[Work in Git<br/>branch, commit, PR]
  L --> K[Check date]
  K --> S[Score: hit or miss]
  S --> J
```

**Figure F5. Decisions and reviews by kind.** Bar chart of 77 logged records by kind: review 26, method 16, record 15, input 10, scope 7, boundary 3. Label: counts of logged records; the kind tag is the author's.

![Bar chart of logged decisions and reviews by kind](../figures/F5.png)

## 9. Flows as code: diagrams that live in the repository

The author spent half of his career as a designer, so this chapter does not argue that design is gone. Its claim is
narrower. Process maps, user journeys and project relationships can be written as text, kept in Git beside the work
they describe, and drawn, reviewed and checked by a model. The format here is Mermaid: a few lines of text that a
renderer turns into a flowchart, a sequence or a state diagram.

**Where it runs.** GitHub has rendered Mermaid in Markdown since 14 February 2022. Its documentation lists issues,
discussions, pull requests, wikis and Markdown files. A diagram in a ticket or a pull request is read and commented on
where the decision is made, with no export step.

**How much of it this study uses.** The pequ.dev case studies hold 26 Mermaid diagrams and the publications 2. The plan
and study documents hold 6 more in 3 files, and seven figures in this study (F1, F2, F3, F4, F13, F17 and F18) are drawn from Mermaid source. The first
diagram was committed on 13 November 2026, and 26 commits have changed a line that holds one since. On every test run,
in CI too, the site parses every diagram in every language with Mermaid's own parser, so a broken edge fails the run
before a reader sees it. A parse check proves the syntax, not that the diagram is true.

**A worked example.** F1 draws the decision loop, from the first judgement through the check date and score back to
the next judgement. In the figures review (R-007), one reviewer read the edges as text and set them against F11,
which then reported one prospective outcome. The finding: the check-and-score edges may have run once at most, while the
drawing showed a routine cycle. The reviewer had not seen the decision log, and the finding stayed open in the review.
The author changed F1's label in response, to say what ran and what was only designed. Because the diagram is text, a
reviewer could set it against the record edge by edge, like any other claim.

**What does not work yet.** In the site's data a diagram is one JSON string. Git then shows any change as one changed
line, and the reviewer has to compare the two versions by eye. In Markdown each edge is its own line and the diff is
exact, which is why the diagrams in this draft are Markdown blocks.

**The four tools, as their vendors describe them.** Read on 19 December 2026 from the vendors' pricing and help pages
(corpus/flows-tools.json). Prices and features change, and a blank cell means the page did not say.

| | Miro | FigJam | Lucidchart | draw.io | Mermaid in GitHub |
|---|---|---|---|---|---|
| Free | 3 editable boards | Unlimited drafts | 3 editable documents, 75 shapes each | Free, no sign-up | Not priced here |
| Cheapest paid | Starter, USD 8 per member a month, yearly | Collab seat, USD 3 a month (billing not stated) | Individual, USD 9 a month, yearly | None | Not priced here |
| Version history | Board history from Starter | Every 30 minutes; 30 days on the free plan | Revision history from Team | Wherever the file is stored | Every commit, with a line diff in Markdown |
| Live workshops | Timer, voting, private mode | Shared timer, voting, cursor chat | | | None listed |
| Mermaid | Listed among diagram shapes (Business); on the canvas via MCP (Starter) | | Diagram as code (Mermaid 11.14, English only) | Insert as shapes or SVG, source kept | Native |
| AI generation | Diagrams from a prompt | Boards and diagrams from a prompt | | | Through a model, not priced here |

GitHub's plan prices and the cost of a model were not read, so the last column is unpriced, not free. A blank cell
means the page read did not say, not that the tool lacks the feature.

**Two more tools.** Whimsical and Visio were read on 24 December 2026 (corpus/flows-tools-extended.json).

| | Whimsical | Visio |
|---|---|---|
| Free | Yes, with 7 days of history | |
| Cheapest paid | Pro, USD 10 per editor a month, yearly | Plan 1, USD 5 per user a month, as listed |
| Version history | 90 days on Pro, unlimited on Business | |
| Mermaid | Supported on boards | |
| Export | | Word, PowerPoint and SVG |

**What the tables show.** Four of the six tools now accept Mermaid. Flows as code does not compete with the
whiteboards so much as feed them: the same text can sit in the repository, render in a pull request and open on a
canvas.

**Figure F17. One process, two places to keep it.** The same change to a flow, made on a canvas and as text in the repository. Label: the author's reading of the documented steps, not a timed comparison.

```mermaid
%%{init: {"flowchart": {"rankSpacing": 24, "nodeSpacing": 110, "padding": 8}}}%%
flowchart TB
  idea[A flow needs to change] --> where{{Where does it live?}}
  where -->|On a canvas| canvas[Edit the shapes]
  canvas --> version[The tool saves a version]
  version --> export[Export or link it to the ticket]
  export --> eye[Reviewer compares by eye]
  where -->|In the repository| text[Edit the Mermaid text]
  text --> commit[Git saves a commit]
  commit --> check[Parser checks the syntax]
  check --> diff[Reviewer reads a line diff]
  eye --> decide{{Person decides}}
  diff --> decide
  decide -->|Approved| record[Decision logged on the ticket]
  decide -->|Changes asked| idea
```

| Step | On a canvas | As text in the repository |
|---|---|---|
| Change | Drag and connect shapes | Edit a line, or ask a model to |
| History | Kept by the tool, for as long as the plan allows | Every commit |
| Check before review | None stated on the pages read | The parser: syntax only, not whether the flow is true |
| Review | Comments on the canvas | A line diff and comments in the pull request |
| Better at | Workshops and early sketches | Flows the team has decided on |

**How the tools got here.** Drawing came first, then sharing, then text.

| Year | Event | Source |
|---|---|---|
| 1992 | Visio 1.0 ships | Wikipedia |
| 2005 | The makers of draw.io begin building diagramming software | Maker |
| 2008 | Lucidchart's first release | Wikipedia |
| 2011 | Miro starts, as RealtimeBoard | Maker |
| 2014 | Mermaid's first version | Repository |
| 2021 | FigJam is introduced | Maker |
| 2022 | GitHub renders Mermaid in Markdown | Maker |

**Where the whiteboards win.**
- **Live workshops.** Miro and FigJam ship facilitation tools: timers, voting, private mode and live cursors. GitHub's
  diagram documentation describes rendering only.
- **People who do not write code** (the author's reading, not from the vendor pages). A whiteboard needs no syntax.
  Mermaid needs a few rules, or a model that writes them and a person who checks the result.
- **Free-form thinking** (the author's reading). A sticky note can sit anywhere on a canvas. A Mermaid diagram needs a
  structure first.

**The working rule.** Sketch and run workshops on a whiteboard. Once a flow becomes something the team decides on,
move it into the repository as text, beside the ticket, and let review, diffs and checks work on it there.

*Limits: vendor pages read on one day, without testing the products. Miro's help page on board history refused the
request, so its retention is not verified. No page read states whether versions can be compared as text. Two
dates in the history rest on Wikipedia, because the makers' pages could not be read. Same-model review (R-008: one
model in six roles, not independent).*

## 10. Model-built prototypes that people extend

This chapter does not say that design or development is over. It proposes a different starting point for a
prototype: a coded one, built with a model inside automated accessibility gates, which designers and front-end
developers then judge, extend and own. The people keep the judgement, the system and the extension. The evidence
below shows the first half of that on one prototype. The second half, a designer and a developer taking it over, has
not been run yet.

**What a Figma prototype is.** Figma describes its prototypes as interactive flows of frames and connections, on all
plans. Advanced prototyping adds variables and if/else logic. The prototyping guide says nothing about production code.
Figma now also offers Figma Make, which generates "a functional prototype or web app" from a prompt and keeps it
editable on the canvas. Make comes with the Full seat, listed at USD 16 a month on the Professional plan (billing
period not stated) with 3,000 AI credits a month, and can publish the result as a website. Use in a local codebase is marked "coming soon", and the page does not name a framework.

**What the rules ask for.** WCAG 2.2 is a W3C Recommendation, in its current edition dated 12 December 2024. It added
nine success criteria to 2.1 and removed one. The European Commission lists banking services and e-commerce among
the services the European Accessibility Act covers. Whether a given product falls under the Act is a legal question this
study does not answer. The prototype below treats WCAG as a gate from its first screen.

**What automated checks can and cannot do.** In Deque's study of more than 2,000 of its own audits, automated tests
found 57.38% of the issues, counted by volume. Counted by criteria instead, the automated issues fell under 16 of the
50 WCAG 2.1 AA criteria. Both are the vendor's own figures for its own rules. Either way, a share of the work needs a
person.

**Evidence from this work.**
- **The TM Mob assistant prototype** (a concept for a broker's app, built with AI agents in December 2026 on a simulated broker).
  Every screen and dialog passes axe, colour contrast included, at 1440 and 375 pixels wide, in English and Polish and
  in both themes, with no violations reported. How many contrast results axe could not decide is not recorded. A
  browser test walks setup, trade intent, override, loss and revoke with the keyboard alone. The
  two-minute decision timer can be paused or extended, because a time limit people cannot change fails WCAG 2.2.1. Its
  accessibility statement says what the checks cannot: it has not been tested with screen-reader, braille or
  low-vision traders.
- **How it was built.** With a coding model, inside a working-rules file whose gates "hold for people
  and agents alike". The repository is private, and its single commit lists the model as co-author. Because the
  history is one commit, it does not record how much code the model wrote first time and how much the author
  changed.
- **The host it runs in.** The prototype is a Module Federation remote that pequ.dev loads at runtime, with a picture
  of its screens in place if it fails. The federation study behind that pattern ran 440 fault-injection runs against
  four host patterns.
- **The site's own audit** (November 2026). axe-core ran over 37 routes at two widths, 74 page loads in English and
  Polish. It found two serious rules on the home page and landmark problems on 72 of the 74 loads, all fixed to zero
  violations. It also missed three unnamed social links, because the menu was closed during the scan; a separate
  probe that opened the menu found them. And it marked 3,615 contrast results as undecided, which were reviewed by
  hand and led to one contrast finding.

The audit is the honest centre of this chapter. A model-built prototype that passes axe has passed the part a
machine can see. The rest is still a person's work: opening the menu, reading the contrast over an image, and above
all testing with the people the product is for.

**A proposed hand-off workflow, not yet run with a designer or developer.** On the TM Mob prototype only the first
steps ran: the brief's rules, the model build and the automated gates, with the keyboard test.

```mermaid
flowchart LR
  B[Brief with rules<br/>WCAG 2.2 AA, product limits] --> M[Model builds<br/>coded prototype]
  M --> A[Automated gates<br/>axe, keyboard paths, both widths]
  A -->|fails| M
  A --> D[Designer review<br/>flows, visual craft, tone]
  D -->|changes| M
  D --> F[Developer extends<br/>tests travel with the code]
  F --> U[Testing with people<br/>incl. assistive technology]
```

The rules for each hand-off:
- The brief states the rules before any screen exists.
- The gates run on every change, not once.
- The designer can send the prototype back as often as needed.
- The developer receives the tests with the code.
- No prototype is called accessible until people who use assistive technology have tried it.

**Four design tools beside it.** The question is what a developer or an accessibility check gets to work with. Framer,
Axure RP and ProtoPie were read on 24 December 2026, with Figma's accessibility page (corpus/prototypes-extended.json).

| | What comes out | Accessibility, as documented |
|---|---|---|
| Framer | A website, with React code components | Semantic tags from text styles and an accessibility panel; contrast is checked outside the tool |
| Axure RP | HTML | Tab order follows the Outline pane; outside checkers can read the page (the vendor's blog, 2017) |
| ProtoPie | An interactive prototype, with handoff recordings on paid plans | No page found |
| Figma | An interactive prototype | Prototypes can be read with a screen reader, on the desktop only |

Framer and Axure RP put out HTML, which a checker can read. Axure's page is from 2017 and was not verified for the
current version. In the author's reading that is still less than a prototype built from the product's own
components, which has to pass the same tests as the product. The accessibility of Figma Make's output was not read.

**Where Figma wins.**
- **Exploration.** Many directions side by side on one canvas, cheaply thrown away (the author's reading).
- **Visual craft.** Type, spacing and colour judged by eye and adjusted directly, before anything is coded (the
  author's reading).
- **The hand-off it already has.** Dev Mode gives developers generated code and assets on the
  paid plans, and annotations carry the designer's context.
- **It is moving towards code too.** Figma Make produces code-backed prototypes. The question for a team is less
  "Figma or code" than where the source of truth lives once a flow is decided.

*Limits: vendor pages read on 19 and 24 December 2026, without testing any of the products. Axure's accessibility text is
from 2017 and is not verified for version 11. A synthetic mock-up is left for later. The
cost of a model was not priced. The prototype's evidence comes from one person's concept work, not a product in use.
Same-model review (R-009: one model in six roles, not independent).*

## 11. Data and where to find it

Every file this study rests on is listed in one manifest in EDZIO Ledger release 0.6.8 (contract
1.6.0), with every file of the six studies published before it and of the prototype in chapter 10: 286 files,
generated on 2026-12-24 from commit 7705376 of the private data repository. Each file sits in one of three tiers (D-030, accepted in
D-032). Each entry carries its sha256, its size, its row count where the file is a table, and the date of the export
(2026-12-24 for every entry here). A reader who hashes a file and gets the manifest's sha256 holds the file the
chapter cites; a changed file would show a different hash.

- **Claims.** Claims the published reports already state, shown in the ledger's claims table on the publications page.
  The reviews behind them are same-model or by the author (chapter 12), never peer review. Release
  0.6.8 holds 156 claims for 7 studies, every study with a public edition.
- **Open data.** 72 files of this study, under CC BY 4.0 (the code stays MIT).
  49 are identical to the private file. The other
  23 are public editions: wording scrubbed or fields allow-listed,
  numbers unchanged. `source_sha256` is the hash of the private file; a reader can see whether the two match but cannot
  check an edited file against a source that stays private.
- **Listed, held privately.** 214 files, listed with their hash, size, rows, date and the reason they are held,
  never their content or path.

**Figure F18. The data map.** Every file of the release by tier: claims, open data, held privately. Label: counts from the manifest of EDZIO Ledger 0.6.8 (D-030, D-032).

```mermaid
flowchart LR
  S[Private data repository<br/>commit 7705376] --> L[EDZIO Ledger 0.6.8<br/>immutable release]
  L --> C[Claims: 156<br/>for 7 studies]
  L --> M[Manifest: 286 files<br/>each with its sha256]
  M --> O[Open data: 72 files, CC BY 4.0<br/>49 identical, 23 public editions]
  M --> H[Held privately: 214 files<br/>hash, size, rows, date, reason]
  O --> R[A reader hashes a file<br/>and compares the manifest]
```

The manifest is at https://pequdev.github.io/edzio-ledger/v0.6.8/evidence/manifest.json, sha256
`2e036729f171436e8ef4b8924c238eff3b0f9de83b673a9630d82f0f8d326439`.
An open file is at https://raw.githubusercontent.com/pequdev/edzio-ledger/v0.6.8/ followed by its `path` in the manifest. Each release is immutable at its version (the ledger's
RFC-001); a correction is a new release. Held files of the earlier studies are counted below, not listed one by one;
the manifest lists each with its hash. The publications page will link the ledger's view of this study.

**Table 11.1. Files by study and tier, EDZIO Ledger v0.6.8.**

| Study | Claims | Open | Held | Why held (files) |
|---|---|---|---|---|
| This study | 13 | 72 | 19 | working file in a private repository (8); raw site logs (3); the owner's own accounts (2); working file in a private repository; public editions are on pequ.dev (2); draft; the published edition replaces it (2); the owner's own accounts; F12 publishes a derived per-case table (D-035) (1); refers to private tickets and a private lens throughout (1) |
| What an enterprise sees before the portal | 25 | 0 | 62 | working file in a private repository (41); third-party content (copyright) (20); working file in a private repository; public editions are on pequ.dev (1) |
| Connected health from the outside | 25 | 0 | 34 | working file in a private repository (28); working file in a private repository; public editions are on pequ.dev (6) |
| Design systems at scale | 1 | 0 | 25 | working file in a private repository (19); working file in a private repository; public editions are on pequ.dev (6) |
| What a trader sees before money moves | 17 | 0 | 21 | working file in a private repository (18); working file in a private repository; public editions are on pequ.dev (3) |
| The model-built prototype (chapter 10) | not a study | 0 | 20 | working file in a private repository (20) |
| Where shoppers hesitate | 27 | 0 | 18 | working file in a private repository (14); working file in a private repository; public editions are on pequ.dev (4) |
| When a remote fails | 48 | 0 | 15 | working file in a private repository (13); working file in a private repository; public editions are on pequ.dev (2) |

**Table 11.2. The open data of this study.** Hashes are shortened to 12 characters; the manifest has them in full.
"Cited in" lists the chapters whose text names the file, its figure or its review record. "Edition" says whether the
open file is identical to the private one or an edited copy.

| File | Kind | Rows | Size | Cited in | sha256 | Edition |
|---|---|---|---|---|---|---|
| [literature.json](https://raw.githubusercontent.com/pequdev/edzio-ledger/v0.6.8/evidence/piernikowski-method/literature.json) | corpus | 44 | 38 KiB | 3, 12 | `f16db02ef58b` | edited |
| [corpus/timeline.json](https://raw.githubusercontent.com/pequdev/edzio-ledger/v0.6.8/evidence/piernikowski-method/corpus/timeline.json) | corpus | 24 | 15 KiB | 2 | `bafb3d3ff477` | edited |
| [corpus/methods.json](https://raw.githubusercontent.com/pequdev/edzio-ledger/v0.6.8/evidence/piernikowski-method/corpus/methods.json) | corpus | 9 | 31 KiB | 4 | `9808f0748180` | edited |
| [corpus/lens.json](https://raw.githubusercontent.com/pequdev/edzio-ledger/v0.6.8/evidence/piernikowski-method/corpus/lens.json) | corpus | 10 | 4 KiB | 3 | `b704c75958b8` | edited |
| [corpus/lens-examples.json](https://raw.githubusercontent.com/pequdev/edzio-ledger/v0.6.8/evidence/piernikowski-method/corpus/lens-examples.json) | corpus |  | 10 KiB | 3 | `df84ba72b62c` | edited |
| [corpus/github-matrix-prereg.json](https://raw.githubusercontent.com/pequdev/edzio-ledger/v0.6.8/evidence/piernikowski-method/corpus/github-matrix-prereg.json) | corpus |  | 3 KiB | 5 | `08e2cf5361f9` | edited |
| [corpus/premises.json](https://raw.githubusercontent.com/pequdev/edzio-ledger/v0.6.8/evidence/piernikowski-method/corpus/premises.json) | corpus |  | 5 KiB | 7 | `e6243e4544a0` | edited |
| [corpus/work-ledger.json](https://raw.githubusercontent.com/pequdev/edzio-ledger/v0.6.8/evidence/piernikowski-method/corpus/work-ledger.json) | corpus | 657 | 213 KiB | 5, 8 | `85b51037b57f` | identical |
| [corpus/model-run.json](https://raw.githubusercontent.com/pequdev/edzio-ledger/v0.6.8/evidence/piernikowski-method/corpus/model-run.json) | corpus |  | 8 KiB | 6, 12 | `b0e0d6002535` | identical |
| [corpus/team-graph.json](https://raw.githubusercontent.com/pequdev/edzio-ledger/v0.6.8/evidence/piernikowski-method/corpus/team-graph.json) | corpus |  | 3 KiB | 6 | `df9fe3e55fa5` | edited |
| [corpus/crawl-summary.json](https://raw.githubusercontent.com/pequdev/edzio-ledger/v0.6.8/evidence/piernikowski-method/corpus/crawl-summary.json) | corpus |  | 2 KiB | 7 | `ed6569b88a8e` | edited |
| [corpus/decisions.json](https://raw.githubusercontent.com/pequdev/edzio-ledger/v0.6.8/evidence/piernikowski-method/corpus/decisions.json) | corpus | 77 | 39 KiB | 12 | `109eafe31d12` | edited |
| [corpus/timeline-review.json](https://raw.githubusercontent.com/pequdev/edzio-ledger/v0.6.8/evidence/piernikowski-method/corpus/timeline-review.json) | corpus | 6 | 32 KiB | 2, 12 | `97b341b59f3e` | identical |
| [corpus/model-review.json](https://raw.githubusercontent.com/pequdev/edzio-ledger/v0.6.8/evidence/piernikowski-method/corpus/model-review.json) | corpus | 6 | 48 KiB | 3, 6, 8, 12 | `ad795f6c172b` | edited |
| [corpus/gitops-review.json](https://raw.githubusercontent.com/pequdev/edzio-ledger/v0.6.8/evidence/piernikowski-method/corpus/gitops-review.json) | corpus | 6 | 40 KiB | 6, 7, 12 | `cc240b09a150` | edited |
| [corpus/figures-review.json](https://raw.githubusercontent.com/pequdev/edzio-ledger/v0.6.8/evidence/piernikowski-method/corpus/figures-review.json) | corpus | 6 | 37 KiB | 9, 12 | `21181948d5c4` | identical |
| [corpus/flows-tools.json](https://raw.githubusercontent.com/pequdev/edzio-ledger/v0.6.8/evidence/piernikowski-method/corpus/flows-tools.json) | corpus |  | 7 KiB | 9, 12 | `d1edceb965e7` | edited |
| [corpus/flows-review.json](https://raw.githubusercontent.com/pequdev/edzio-ledger/v0.6.8/evidence/piernikowski-method/corpus/flows-review.json) | corpus | 6 | 46 KiB | 9, 12 | `e53993b13078` | identical |
| [corpus/prototypes-sources.json](https://raw.githubusercontent.com/pequdev/edzio-ledger/v0.6.8/evidence/piernikowski-method/corpus/prototypes-sources.json) | corpus |  | 7 KiB | 12 | `e9955cda27d5` | edited |
| [corpus/prototypes-review.json](https://raw.githubusercontent.com/pequdev/edzio-ledger/v0.6.8/evidence/piernikowski-method/corpus/prototypes-review.json) | corpus | 6 | 37 KiB | 10, 12 | `4482e88f27ac` | edited |
| [corpus/github-matrix-sources.json](https://raw.githubusercontent.com/pequdev/edzio-ledger/v0.6.8/evidence/piernikowski-method/corpus/github-matrix-sources.json) | corpus |  | 20 KiB | 5, 12 | `70f29c1bd723` | identical |
| [corpus/github-matrix.json](https://raw.githubusercontent.com/pequdev/edzio-ledger/v0.6.8/evidence/piernikowski-method/corpus/github-matrix.json) | corpus |  | 23 KiB | 5, 12 | `ca21362d2da6` | identical |
| [corpus/matrix-review.json](https://raw.githubusercontent.com/pequdev/edzio-ledger/v0.6.8/evidence/piernikowski-method/corpus/matrix-review.json) | corpus | 6 | 50 KiB | 5, 12 | `ecf7c1902e20` | identical |
| [corpus/closing-review.json](https://raw.githubusercontent.com/pequdev/edzio-ledger/v0.6.8/evidence/piernikowski-method/corpus/closing-review.json) | corpus | 6 | 44 KiB | 12 | `1cc1ec06d497` | edited |
| [corpus/data-review.json](https://raw.githubusercontent.com/pequdev/edzio-ledger/v0.6.8/evidence/piernikowski-method/corpus/data-review.json) | corpus | 6 | 50 KiB | chapter 11 only | `05b9a144cc1f` | edited |
| [corpus/release-review.json](https://raw.githubusercontent.com/pequdev/edzio-ledger/v0.6.8/evidence/piernikowski-method/corpus/release-review.json) | corpus | 6 | 41 KiB | chapter 11 only | `d43739966bf4` | identical |
| [corpus/final-review.json](https://raw.githubusercontent.com/pequdev/edzio-ledger/v0.6.8/evidence/piernikowski-method/corpus/final-review.json) | corpus | 6 | 42 KiB | chapter 11 only | `3dda1c1cf978` | identical |
| [corpus/page-review.json](https://raw.githubusercontent.com/pequdev/edzio-ledger/v0.6.8/evidence/piernikowski-method/corpus/page-review.json) | corpus | 6 | 38 KiB | chapter 11 only | `33ae862bec62` | identical |
| [corpus/edition2-check.json](https://raw.githubusercontent.com/pequdev/edzio-ledger/v0.6.8/evidence/piernikowski-method/corpus/edition2-check.json) | corpus |  | 2 KiB | chapter 11 only | `c51f8a0f5f35` | edited |
| [corpus/polish-check.json](https://raw.githubusercontent.com/pequdev/edzio-ledger/v0.6.8/evidence/piernikowski-method/corpus/polish-check.json) | corpus |  | 3 KiB | chapter 11 only | `b46456572ccb` | edited |
| [corpus/mermaid-check.json](https://raw.githubusercontent.com/pequdev/edzio-ledger/v0.6.8/evidence/piernikowski-method/corpus/mermaid-check.json) | corpus |  | 4 KiB | chapter 11 only | `235b949a732f` | edited |
| [corpus/edition3-check.json](https://raw.githubusercontent.com/pequdev/edzio-ledger/v0.6.8/evidence/piernikowski-method/corpus/edition3-check.json) | corpus |  | 3 KiB | chapter 11 only | `eeb3972d1449` | edited |
| [corpus/charts-check.json](https://raw.githubusercontent.com/pequdev/edzio-ledger/v0.6.8/evidence/piernikowski-method/corpus/charts-check.json) | corpus |  | 4 KiB | chapter 11 only | `d99b7012bb17` | edited |
| [corpus/methods-single.json](https://raw.githubusercontent.com/pequdev/edzio-ledger/v0.6.8/evidence/piernikowski-method/corpus/methods-single.json) | corpus | 30 | 50 KiB | 4 | `c3f1110ebc5e` | identical |
| [corpus/literature-extended.json](https://raw.githubusercontent.com/pequdev/edzio-ledger/v0.6.8/evidence/piernikowski-method/corpus/literature-extended.json) | corpus | 8 | 6 KiB | 4, 12 | `cdda53faef57` | identical |
| [corpus/github-matrix-extended.json](https://raw.githubusercontent.com/pequdev/edzio-ledger/v0.6.8/evidence/piernikowski-method/corpus/github-matrix-extended.json) | corpus |  | 29 KiB | 5 | `357a7bca8d47` | identical |
| [corpus/github-matrix-extended-sources.json](https://raw.githubusercontent.com/pequdev/edzio-ledger/v0.6.8/evidence/piernikowski-method/corpus/github-matrix-extended-sources.json) | corpus |  | 8 KiB | chapter 11 only | `ae64068ab41c` | identical |
| [corpus/flows-tools-extended.json](https://raw.githubusercontent.com/pequdev/edzio-ledger/v0.6.8/evidence/piernikowski-method/corpus/flows-tools-extended.json) | corpus |  | 5 KiB | 9 | `9576cbab0afa` | identical |
| [corpus/prototypes-extended.json](https://raw.githubusercontent.com/pequdev/edzio-ledger/v0.6.8/evidence/piernikowski-method/corpus/prototypes-extended.json) | corpus |  | 4 KiB | 10 | `caf2dec634d8` | identical |
| [corpus/team-graph-nodes.json](https://raw.githubusercontent.com/pequdev/edzio-ledger/v0.6.8/evidence/piernikowski-method/corpus/team-graph-nodes.json) | corpus |  | 9 KiB | 6 | `89c7dc086080` | edited |
| [corpus/second-read.json](https://raw.githubusercontent.com/pequdev/edzio-ledger/v0.6.8/evidence/piernikowski-method/corpus/second-read.json) | corpus |  | 22 KiB | 5, 12 | `19620659538f` | identical |
| [corpus/edition5-check.json](https://raw.githubusercontent.com/pequdev/edzio-ledger/v0.6.8/evidence/piernikowski-method/corpus/edition5-check.json) | corpus |  | 5 KiB | chapter 11 only | `2405ef79a599` | identical |
| [corpus/edition6-check.json](https://raw.githubusercontent.com/pequdev/edzio-ledger/v0.6.8/evidence/piernikowski-method/corpus/edition6-check.json) | corpus |  | 2 KiB | chapter 11 only | `5b43aa529955` | identical |
| [corpus/cheat-sheet.md](https://raw.githubusercontent.com/pequdev/edzio-ledger/v0.6.8/evidence/piernikowski-method/corpus/cheat-sheet.md) | corpus |  | 3 KiB | chapter 11 only | `6e119cb5abc2` | identical |
| [figures/figures.json](https://raw.githubusercontent.com/pequdev/edzio-ledger/v0.6.8/evidence/piernikowski-method/figures/figures.json) | figure | 13 | 21 KiB | chapter 11 only | `9cc170f9e4fa` | identical |
| [figures/figures-pl.json](https://raw.githubusercontent.com/pequdev/edzio-ledger/v0.6.8/evidence/piernikowski-method/figures/figures-pl.json) | figure | 13 | 22 KiB | chapter 11 only | `37755254fa8f` | identical |
| [figures/F10-pl.png](https://raw.githubusercontent.com/pequdev/edzio-ledger/v0.6.8/evidence/piernikowski-method/figures/F10-pl.png) | figure |  | 129 KiB | chapter 11 only | `41177f580dd4` | identical |
| [figures/F10.png](https://raw.githubusercontent.com/pequdev/edzio-ledger/v0.6.8/evidence/piernikowski-method/figures/F10.png) | figure |  | 123 KiB | 5 | `8a467006270b` | identical |
| [figures/F11-pl.png](https://raw.githubusercontent.com/pequdev/edzio-ledger/v0.6.8/evidence/piernikowski-method/figures/F11-pl.png) | figure |  | 134 KiB | chapter 11 only | `46a54a4e47d8` | identical |
| [figures/F11.png](https://raw.githubusercontent.com/pequdev/edzio-ledger/v0.6.8/evidence/piernikowski-method/figures/F11.png) | figure |  | 111 KiB | 6, 12 | `8643bfac8327` | identical |
| [figures/F12-pl.png](https://raw.githubusercontent.com/pequdev/edzio-ledger/v0.6.8/evidence/piernikowski-method/figures/F12-pl.png) | figure |  | 65 KiB | chapter 11 only | `ce2a21598dfc` | identical |
| [figures/F12.png](https://raw.githubusercontent.com/pequdev/edzio-ledger/v0.6.8/evidence/piernikowski-method/figures/F12.png) | figure |  | 60 KiB | 6, 12 | `23ed03850c02` | identical |
| [figures/F14-pl.png](https://raw.githubusercontent.com/pequdev/edzio-ledger/v0.6.8/evidence/piernikowski-method/figures/F14-pl.png) | figure |  | 76 KiB | chapter 11 only | `d79091ece560` | identical |
| [figures/F14.png](https://raw.githubusercontent.com/pequdev/edzio-ledger/v0.6.8/evidence/piernikowski-method/figures/F14.png) | figure |  | 66 KiB | 6 | `f7bed36fe086` | identical |
| [figures/F15-pl.png](https://raw.githubusercontent.com/pequdev/edzio-ledger/v0.6.8/evidence/piernikowski-method/figures/F15-pl.png) | figure |  | 163 KiB | chapter 11 only | `fc1f59ef1199` | identical |
| [figures/F15.png](https://raw.githubusercontent.com/pequdev/edzio-ledger/v0.6.8/evidence/piernikowski-method/figures/F15.png) | figure |  | 158 KiB | 7, 12 | `f4879204e463` | identical |
| [figures/F16-pl.png](https://raw.githubusercontent.com/pequdev/edzio-ledger/v0.6.8/evidence/piernikowski-method/figures/F16-pl.png) | figure |  | 143 KiB | chapter 11 only | `1f471a27aae5` | identical |
| [figures/F16.png](https://raw.githubusercontent.com/pequdev/edzio-ledger/v0.6.8/evidence/piernikowski-method/figures/F16.png) | figure |  | 133 KiB | 5, 12 | `a2c64ce39a35` | identical |
| [figures/F5-pl.png](https://raw.githubusercontent.com/pequdev/edzio-ledger/v0.6.8/evidence/piernikowski-method/figures/F5-pl.png) | figure |  | 50 KiB | chapter 11 only | `5c2662b32b1b` | identical |
| [figures/F5.png](https://raw.githubusercontent.com/pequdev/edzio-ledger/v0.6.8/evidence/piernikowski-method/figures/F5.png) | figure |  | 42 KiB | 8, 12 | `98b3b3111394` | identical |
| [figures/F6-pl.png](https://raw.githubusercontent.com/pequdev/edzio-ledger/v0.6.8/evidence/piernikowski-method/figures/F6-pl.png) | figure |  | 113 KiB | chapter 11 only | `5a028571d7b5` | identical |
| [figures/F6.png](https://raw.githubusercontent.com/pequdev/edzio-ledger/v0.6.8/evidence/piernikowski-method/figures/F6.png) | figure |  | 111 KiB | 2, 12 | `f674b7cc1ad5` | identical |
| [figures/F7-pl.png](https://raw.githubusercontent.com/pequdev/edzio-ledger/v0.6.8/evidence/piernikowski-method/figures/F7-pl.png) | figure |  | 148 KiB | chapter 11 only | `6f44b1142d5a` | identical |
| [figures/F7.png](https://raw.githubusercontent.com/pequdev/edzio-ledger/v0.6.8/evidence/piernikowski-method/figures/F7.png) | figure |  | 130 KiB | 4 | `72478d4a8dfa` | identical |
| [figures/F8-pl.png](https://raw.githubusercontent.com/pequdev/edzio-ledger/v0.6.8/evidence/piernikowski-method/figures/F8-pl.png) | figure |  | 153 KiB | chapter 11 only | `039b962290aa` | identical |
| [figures/F8.png](https://raw.githubusercontent.com/pequdev/edzio-ledger/v0.6.8/evidence/piernikowski-method/figures/F8.png) | figure |  | 141 KiB | 3 | `8b445f468c3b` | identical |
| [figures/F9-pl.png](https://raw.githubusercontent.com/pequdev/edzio-ledger/v0.6.8/evidence/piernikowski-method/figures/F9-pl.png) | figure |  | 64 KiB | chapter 11 only | `c8846d45192f` | identical |
| [figures/F9.png](https://raw.githubusercontent.com/pequdev/edzio-ledger/v0.6.8/evidence/piernikowski-method/figures/F9.png) | figure |  | 56 KiB | 5 | `52fcfc779f9f` | identical |
| [figures/F1-pl.svg](https://raw.githubusercontent.com/pequdev/edzio-ledger/v0.6.8/evidence/piernikowski-method/figures/F1-pl.svg) | figure |  | 22 KiB | chapter 11 only | `3cfb433f499b` | identical |
| [figures/F1.svg](https://raw.githubusercontent.com/pequdev/edzio-ledger/v0.6.8/evidence/piernikowski-method/figures/F1.svg) | figure |  | 22 KiB | 8, 9 | `a32678e050b4` | identical |
| [figures/F3-pl.svg](https://raw.githubusercontent.com/pequdev/edzio-ledger/v0.6.8/evidence/piernikowski-method/figures/F3-pl.svg) | figure |  | 34 KiB | chapter 11 only | `ba6cfa991159` | identical |
| [figures/F3.svg](https://raw.githubusercontent.com/pequdev/edzio-ledger/v0.6.8/evidence/piernikowski-method/figures/F3.svg) | figure |  | 34 KiB | 1 | `e83274396221` | identical |

**Table 11.3. This study's files held privately.** 19 files; the reason is the manifest's own.

| Manifest id | Kind | Rows | Size | Reason | sha256 |
|---|---|---|---|---|---|
| held/001 | site log | 72 | 4 KiB | raw site logs | `00c6f9783d37` |
| held/002 | site log | 153 | 7 KiB | raw site logs | `03d5475fca2c` |
| held/003 | site log | 14 | 2 KiB | raw site logs | `25ed57850ab1` |
| held/004 | corpus | 6 | 30 KiB | working file in a private repository | `89f15dddea22` |
| held/005 | corpus |  | 38 KiB | working file in a private repository | `3071e665c626` |
| held/006 | corpus | 11 | 12 KiB | the owner's own accounts; F12 publishes a derived per-case table (D-035) | `c97a71e01ad9` |
| held/007 | corpus | 10 | 13 KiB | working file in a private repository | `a321521130cc` |
| held/008 | corpus | 36 | 16 KiB | the owner's own accounts | `429a3467036a` |
| held/009 | corpus |  | 67 KiB | the owner's own accounts | `4ec3185d5c65` |
| held/010 | corpus | 6 | 62 KiB | refers to private tickets and a private lens throughout | `cd0150988006` |
| held/011 | corpus | 6 | 32 KiB | working file in a private repository | `7c73362a657a` |
| held/012 | corpus | 24 | 126 KiB | working file in a private repository | `879fcfb56888` |
| held/013 | corpus | 6 | 34 KiB | working file in a private repository | `e70b0bf6bcb7` |
| held/014 | document |  | 1683 KiB | working file in a private repository; public editions are on pequ.dev | `715e3ccce47e` |
| held/015 | document |  | 1555 KiB | working file in a private repository; public editions are on pequ.dev | `eb17ad26db60` |
| held/016 | working data | 13 | 4 KiB | working file in a private repository | `1adecd918c70` |
| held/017 | draft |  | 103 KiB | draft; the published edition replaces it | `8431a04fda5a` |
| held/018 | draft |  | 97 KiB | draft; the published edition replaces it | `002ffc07a4ca` |
| held/019 | working data | 22 | 15 KiB | working file in a private repository | `e0327d977faa` |

The reasons are the manifest's own. "Working file in a private repository", the reason for most held files, means a
file the work used and of which no public edition was made; some have a public edition on pequ.dev instead. The
intuition record is held/006 (`c97a71e01ad9`), held as the
owner's own accounts (D-032). Its summary numbers appear in chapter 6, and its per-case table is open in
figures/figures.json and drawn in figure F12 (D-035).

## 12. Limits, sources and the review record

### What this study cannot show

- **One author, one account.** Every ticket, record and commit comes from one workspace. Who proposed a ticket is a
  proxy (the batch flag, chapter 5), and no record yet shows the author rejecting a model's proposal. The record shows
  decisions made, not decisions changed.
- **Reviews that are not independent.** One model played all six review roles, so agreement between them counts once.
  The author's review (D-024) is a person deciding, not a peer review, and it counts only once his verdict is posted: he
  approved the whole publication on 19 Dec 2026, after the summary and chapters 1 to 7 (D-028). That was edition 1. On 20 Dec he approved the Polish edition (D-039). On 24 Dec he completed his review of edition 6, which holds the text added in edition 5. No reviewer outside the programme has read the study.
- **Few outcomes.** The intuition record scores eleven cases, and only two of them were predicted before their outcomes
  (chapter 7). I-10 was scored on the day it was predicted and I-09 the day after, each a day before its check date
  (R-006); both outcomes were settled when scored. The planning
  weight in chapter 6 is model output with a wide band, not a calibrated measure.
- **Estimates, not timings.** The keystroke counts in chapter 5 are same-model estimates from written procedures. The
  317 seconds of agent time is measured; the 875 seconds by hand is not.
- **Undecided where it matters most.** The GitHub matrix neither confirms nor refutes the thesis at any scale. Its
  pre-registration fixed the criteria, weights and refutation rule before any vendor page was read, but not how to
  score gaps. The gap rules were written after the pages were read and before scoring (D-036), and changed once
  after scoring (D-037).
- **Proposals not yet run.** The hand-off workflow in chapter 10 has not been run with a designer or a developer. The
  team graph in chapter 6 uses synthetic, role-level nodes, and its routing result holds by construction.
- **Hindsight.** Every case-study text was written in 2026, so the timeline compares eras on plain decision titles,
  not on how the work was described at the time.
- **Law.** The reading of the EU AI Act in this study is the author's view, not legal advice.

### Sources

Sources fall into four kinds, each kept in its own file with its URL and date:
- **Literature:** 44 graded entries (corpus/../literature.json), each naming the record it was checked against:
  Crossref, Open Library or the source's own page. 26 were checked on 19 December 2026; 18 were carried over
  unchanged from earlier studies (chapter 3). Eight more, for the single methods in chapter 4, were checked on 24
  December 2026 and are listed apart in the references.
- **Vendor pages:** read on 19 December 2026, quoted where the page allowed it, with "not stated" where it did not
  (corpus/flows-tools.json, corpus/prototypes-sources.json, corpus/github-matrix-sources.json). The tools added in
  edition 5 were read on 24 December 2026, and a second read corrected two of 38 facts (corpus/second-read.json). Some facts come from
  a model's summary of a long page; the files mark which.
- **The study's own records:** tickets, commits, the work ledger and the decision index, rebuilt by script
  (corpus/decisions.json).
- **The author's answers,** recorded on the tickets in his words, lightly edited for grammar (D-012).

Chapter 11 lists every dataset by tier: open, claims only, or held privately with the reason.

### The review record

Twenty-six review rounds ran: fifteen on 19 December 2026, five on 20 December (R-016 to R-020) and six on 24 December (R-021 to R-026). Each has its own script and output file
(D-034, in the R-006 row). They are listed with what each changed.

| Review | What it read | What changed |
|---|---|---|
| R-001 | The plan | All 11 proposals accepted (D-014): a minimum release, a pre-registered GitHub matrix, role-level team graph nodes, outcome measures, first judgements with check dates, labelled gates |
| R-002 | The methods matrix | The study's own method had scored itself first. Grades borrowed from studies that do not test a family were removed, and the method was capped as "designed, not demonstrated" (D-018) |
| R-003 | The fixed matrix, round 2 | Bands instead of ranks, since one point sits inside the lenses' spread. The review stopped there: another round would measure the same model's noise |
| R-004 | The timeline | Six rules: three accepted as proposed, two extended with dated records, and the ACHERON start date answered by the author (D-019) |
| R-005 | The model and the team graph | Seven fixes (D-026): weaker wording, both denominators, "implementation checks, not validation", and two provenance bugs in the intuition record's code |
| R-006 | GitOps and the decision log | Comment times to the minute, record formats counted by id, the loop dated from when it took shape. Its first run used the timeline review's prompt and output file (found by R-007); under D-034, R-004's file was restored and R-005 and R-006 were rerun with their own (data commit 0748a0a) |
| R-007 | The figures | Five captions and labels rewritten so a code check does not read as a finding and no figure reads as a score of a person |
| R-008 | Chapter 9, flows as code | A worked example that claimed more than its source, an unpriced column that read as free, and two whiteboard points labelled as the author's reading |
| R-009 | Chapter 10, prototypes | The model-built claim checked against the repository, the workflow marked "not yet run", vendor figures restored to their caveats |
| R-010 | The chapter 5 matrix | Gap rules applied evenly, price and audit paired by plan, a one-at-a-time run (D-037). The verdict stayed undecided |
| R-011 | Chapter 12, limits, sources and the review record | Six fixes: the summary no longer says only R-010 changed a score, the R-006 rerun and the moved cell cite their data commits, and the literature check, the pre-registration, the author's review and I-10 got their limits |
| R-012 | Chapter 11, data and where to find it | Seven fixes, all from the manifest: the open-file link rule, 16 of 32 open files marked identical to their private source, the export date named as such, claims missing from 0.6.2 said plainly, the review label, the intuition record named by its manifest id, and the release rule sourced |
| R-013 | The release work: Polish figures, the PDF against the draft, the claims of an earlier study | Six problems: the I-10 caveat carried into F12, an erratum with its cause for the corrected figure, claim labels cut to their quotes, a word-fidelity gate on the PDF, the Polish table translated; one proposal refuted, since the claim values are already read from their source |
| R-014 | The whole publication before release: the draft, the PDF word check, the decision index and the review records | Nine problems: the author-review wording in chapters 9 and 10, the Riemann premise marked ungraded as D-014 decided, the intuition counts explained, open tickets stated beside the cycle time, the ledger's span, eight families plus the proposed method, F3's sub-tickets, the decision index of the last release, the proxy behind the middle band; per-chapter citations left for v2 |
| R-015 | The publication page: its Markdown and search fields against the publication | Seven problems: the claims put in the next release, the reviews called proposals, the measured side of the 2.8 ratio, the method's design kept apart from the findings and its hedges kept, the early I-10 score, the gap rules of the GitHub matrix; the 52 records left for the next release |
| R-016 | Edition 2: the I-09 outcome against the draft, the page, figures F1, F11 and F12 and the claim quotes (mechanical, no model) | 18 of 18 checks pass after two fixes: a sentence in chapter 9 put in the past tense, and the cover quote left to the PDF check |
| R-017 | The Polish edition against the English edition 2: numbers per chapter, typography, figures (mechanical, no model) | 21 of 21 checks pass after three fixes: version numbers accepted in dotted form, list semicolons turned into commas, a chapter 9 table shortened to fit the page |
| R-018 | Mermaid figures F2, F4, F13 and F18 against their sources, in both editions (mechanical, no model) | 30 of 30 checks pass after a fix to the check's own caption pattern. F4 was redrawn top to bottom once the rendered page was read |
| R-019 | Edition 3: Table 6.1 and the sweep text against corpus/model-run.json, the record counts, F5 and this chapter against the rebuilt decision index (mechanical, no model) | 25 of 25 checks pass once the index holds this record and F5 is rebuilt from it (13 of 25 when the record was posted) |
| R-020 | Edition 4: the data charts F6, F8, F10, F15 and F16 against their corpus files, their figure blocks in both editions, the page gallery and the Polish register (mechanical, no model) | 24 of 24 checks pass once the index holds this record (23 of 24 when the record was posted), after two fixes from the first run: a stale Polish gallery image, and raw publication ids in F6's table |
| R-021 | The closing pull requests of the programme (one round, same model) | Nine distinct findings. The model rerun's date and its count of departures are now computed, the wording of D-043 is corrected and its missing changes are logged. Two findings were refuted: the image check and the script loader |
| R-022 | The team graph as an engine module (one round, same model) | The cause given in D-044 corrected after four more runs, every result per node returned with the limits on its use, only a software agent may carry a configuration vector, and the published run pinned by a test |
| R-023 | Edition 5: the new text of both editions against its corpus files (mechanical, no model) | 32 of 32 checks pass |
| R-024 | Edition 5: the new text of both editions (one round, same model) | Six fixes in the text and one finding refuted. The team graph ran again on 20 seeds, since the first text rested on one |
| R-025 | The whole programme: both editions, the page, the claims, the code and the logs (one round, same model) | 28 findings, of which 12 upheld, 10 in part and 6 refuted. Two figure texts on the page still had an earlier count or release. The errata it listed are corrected in edition 6 |
| R-026 | Edition 6: each correction in both editions, and the data files against edition 5 (mechanical, no model) | 21 of 21 checks pass |

**What the reviews found, taken together.** The finding most often repeated was the text claiming more than its
evidence; the fixes weakened claims, added sources and labels. Some rounds changed more than words. R-001 changed the
plan (D-014). R-002 re-scored the methods matrix and moved the study's own method from first place to the low band
(D-018). R-010 made the matrix's gap rules even across the five tools (D-037); under GitHub's worst bounds it lost the
start-up cell at 1,000 or more people (corpus/github-matrix.json, data commits 1a7a700 and 2e4eab6). Three reviews also
found faults in the study's own machinery: code that locked too little (R-005), records with no time (R-006) and a
review script that wrote over another's output (R-007). A review run by the same model that wrote the text finds what that
model can see. What it cannot see is the job of the outside reader this study does not yet have.

**Correction, 23 Dec 2026.** Earlier copies dated Rocket Internet and Zalora 2010 to 2012. The author joined Rocket in
August 2011 and worked there full-time until October 2012, also on Zalora. The table in chapter 2 and figure F6 are
corrected. Ledger releases up to 0.6.6 carry the earlier dates; 0.6.7 and 0.6.8 (chapter 11) have the corrected ones. No score, claim or conclusion
changes.

## References

The 44 entries of the evidence register (chapter 3, literature.json), by first author. The grade is the register's own (A meta-analysis, or a large randomised field experiment; B preregistered or replicated experiments, or a large observational study with a strong design; C a single experiment, a correlational or development study, or a review without new data; WP working paper, not yet peer-reviewed; N normative: a standard, law or regulator's guidance; states a requirement, not evidence of effect; P practice: an expert method, book or industry survey without a published method; M the owner's own method (ACHERON); never cited as evidence); the date is when the entry was last checked against its record.

Amershi, S.; Weld, D.; Vorvoreanu, M.; Fourney, A.; et al. (2019). Guidelines for Human-AI Interaction. CHI 2019. https://doi.org/10.1145/3290605.3300233 Grade C; checked 2026-12-08.

Anderson DJ (2010). Kanban. Blue Hole Press. https://openlibrary.org/isbn/9780984521401 Grade P; checked 2026-12-19.

Cagan M (2017). Inspired. Wiley. https://openlibrary.org/isbn/9781119387503 Grade P; checked 2026-12-19.

Card SK, Moran TP, Newell A (1980). The keystroke-level model for user performance time with interactive systems. Communications of the ACM. https://doi.org/10.1145/358886.358895 Grade C; checked 2026-12-19.

Cataldo M, Herbsleb JD, Carley KM (2008). Socio-technical congruence. Proceedings of the Second ACM-IEEE International Symposium on Empirical Software Engineering and Measurement. https://doi.org/10.1145/1414004.1414008 Grade C; checked 2026-12-19.

Conway ME (1968). How Do Committees Invent?. Datamation 14(4), April 1968. https://www.melconway.com/Home/Committees_Paper.html Grade P; checked 2026-12-04.

Cooper RG (1990). Stage-gate systems: A new tool for managing new products. Business Horizons. https://doi.org/10.1016/0007-6813(90)90040-I Grade P; checked 2026-12-19.

Design Council (2005). The Double Diamond. Design Council (UK). https://www.designcouncil.org.uk/our-resources/the-double-diamond/ Grade P; checked 2026-12-19.

Dietvorst, B. J.; Simmons, J. P.; Massey, C. (2015). Algorithm aversion: People erroneously avoid algorithms after seeing them err. Journal of Experimental Psychology: General 144(1). https://doi.org/10.1037/xge0000033 Grade B; checked 2026-12-08.

Dingsøyr T, Nerur S, Balijepally V, Moe NB (2012). A decade of agile methodologies: Towards explaining agile software development. Journal of Systems and Software. https://doi.org/10.1016/j.jss.2012.02.033 Grade C; checked 2026-12-19.

Doerr J (2018). Measure What Matters. Portfolio. https://openlibrary.org/isbn/9780525536222 Grade P; checked 2026-12-19.

Edmondson A (1999). Psychological Safety and Learning Behavior in Work Teams. Administrative Science Quarterly 44(2), 350–383. https://doi.org/10.2307/2666999 Grade C; checked 2026-12-04.

ETSI, CEN, CENELEC (2021). EN 301 549 V3.2.1 Accessibility requirements for ICT products and services. Harmonised European Standard. https://www.etsi.org/deliver/etsi_en/301500_301599/301549/03.02.01_60/en_301549v030201p.pdf Grade N; checked 2026-12-04.

European Parliament and Council (2019). Directive (EU) 2019/882 on the accessibility requirements for products and services. Official Journal of the European Union L 151. https://eur-lex.europa.eu/legal-content/EN/TXT/HTML/?uri=CELEX:32019L0882 Grade N; checked 2026-12-05.

European Parliament and Council (2024). Regulation (EU) 2024/1689 (Artificial Intelligence Act). Official Journal of the European Union. https://eur-lex.europa.eu/eli/reg/2024/1689/oj Grade N; checked 2026-12-08.

Forsgren N, Humble J, Kim G (2018). Accelerate: The Science of Lean Software and DevOps. IT Revolution Press. https://openlibrary.org/isbn/9781942788331 Grade C; checked 2026-12-04.

Forsgren N, Storey M-A, Maddila C, Zimmermann T, Houck B, Butler J (2021). The SPACE of Developer Productivity. ACM Queue. https://doi.org/10.1145/3454122.3454124 Grade P; checked 2026-12-19.

Gentle A (2017). Docs Like Code. Lulu. https://openlibrary.org/search?q=docs+like+code+gentle Grade P; checked 2026-12-19.

Gilardi, F., Alizadeh, M., Kubli, M. (2023). ChatGPT outperforms crowd workers for text-annotation tasks. Proceedings of the National Academy of Sciences 120(30). https://doi.org/10.1073/pnas.2305016120 Grade C; checked 2026-12-11.

Goldratt EM, Cox J (1986). The Goal. North River Press. https://openlibrary.org/isbn/0884270610 Grade P; checked 2026-12-19.

Hayes AF, Krippendorff K (2007). Answering the call for a standard reliability measure for coding data. Commun Methods Meas 1(1):77–89. https://doi.org/10.1080/19312450709336664 Grade P; checked 2026-12-02.

Humble J, Farley D (2010). Continuous Delivery. Addison-Wesley. https://openlibrary.org/isbn/9780321601919 Grade P; checked 2026-12-19.

Kahneman D, Klein G (2009). Conditions for intuitive expertise: A failure to disagree. American Psychologist. https://doi.org/10.1037/a0016755 Grade C; checked 2026-12-19.

Kalliamvakou, E., Gousios, G., Blincoe, K., Singer, L., German, D. M., Damian, D. (2014). The promises and perils of mining GitHub. Proceedings of the 11th Working Conference on Mining Software Repositories (MSR 2014), 92–101. https://doi.org/10.1145/2597073.2597074 Grade C; checked 2026-12-11.

Kirchhoff M, Parr T, Palacios E, Friston K, Kiverstein J (2018). The Markov blankets of life: autonomy, active inference and the free energy principle. Journal of The Royal Society Interface. https://doi.org/10.1098/rsif.2017.0792 Grade C; checked 2026-12-19.

Knapp J, Zeratsky J, Kowitz B (2016). Sprint. Simon & Schuster. https://openlibrary.org/isbn/9781501121746 Grade P; checked 2026-12-19.

Kohavi R, Tang D, Xu Y (2020). Trustworthy Online Controlled Experiments. Cambridge University Press. https://openlibrary.org/isbn/9781108724265 Grade P; checked 2026-12-19.

Kurtz CF, Snowden DJ (2003). The new dynamics of strategy: Sense-making in a complex and complicated world. IBM Systems Journal. https://doi.org/10.1147/sj.423.0462 Grade P; checked 2026-12-19.

Lee, J. D.; See, K. A. (2004). Trust in Automation: Designing for Appropriate Reliance. Human Factors 46(1). https://doi.org/10.1518/hfes.46.1.50_30392 Grade C; checked 2026-12-08.

Nygard M (2011). Documenting Architecture Decisions. Cognitect blog. https://www.cognitect.com/blog/2011/11/15/documenting-architecture-decisions Grade P; checked 2026-12-19.

Parasuraman, R.; Sheridan, T. B.; Wickens, C. D. (2000). A model for types and levels of human interaction with automation. IEEE Transactions on Systems, Man, and Cybernetics, Part A 30(3). https://doi.org/10.1109/3468.844354 Grade C; checked 2026-12-08.

pequ.dev (2026). ACHERON whitepaper v17, § 11.3 and § 13.1. unpublished whitepaper. https://pequ.dev/ Grade M; checked 2026-12-02.

Project Management Institute (2021). A Guide to the Project Management Body of Knowledge (PMBOK Guide), Seventh Edition. Project Management Institute. https://openlibrary.org/isbn/9781628256642 Grade N; checked 2026-12-19.

Reinertsen DG (2009). The Principles of Product Development Flow. Celeritas Publishing. https://openlibrary.org/isbn/9781935401001 Grade P; checked 2026-12-19.

Ries E (2011). The Lean Startup. Crown Business. https://openlibrary.org/isbn/9780307887894 Grade P; checked 2026-12-19.

Rodden K, Hutchinson H, Fu X (2010). Measuring the user experience on a large scale. Proceedings of the SIGCHI Conference on Human Factors in Computing Systems. https://doi.org/10.1145/1753326.1753687 Grade C; checked 2026-12-19.

Scaled Agile, Inc. (2023). SAFe Framework. framework.scaledagile.com. https://framework.scaledagile.com/ Grade P; checked 2026-12-19.

Schwaber K, Sutherland J (2020). The Scrum Guide. scrumguides.org. https://scrumguides.org/scrum-guide.html Grade P; checked 2026-12-19.

Serrador P, Pinto JK (2015). Does Agile work? A quantitative analysis of agile project success. International Journal of Project Management. https://doi.org/10.1016/j.ijproman.2015.01.006 Grade C; checked 2026-12-19.

Singer R (2019). Shape Up: Stop Running in Circles and Ship Work that Matters. Basecamp. https://basecamp.com/shapeup Grade P; checked 2026-12-19.

Skelton M, Pais M (2019). Team Topologies: Organizing Business and Technology Teams for Fast Flow. IT Revolution Press. https://openlibrary.org/isbn/9781942788812 Grade P; checked 2026-12-04.

Taibi, D., Mezzalira, L. (2022). Micro-Frontends: Principles, Implementations, and Pitfalls. ACM SIGSOFT Software Engineering Notes 47(4), 25–29. https://doi.org/10.1145/3561846.3561853 Grade C; checked 2026-12-11.

Torres T (2021). Continuous Discovery Habits. Product Talk LLC. https://www.producttalk.org/continuous-discovery-habits/ Grade P; checked 2026-12-02.

W3C (2023). Web Content Accessibility Guidelines (WCAG) 2.2. W3C Recommendation. https://www.w3.org/TR/WCAG22/ Grade N; checked 2026-12-05.

### Added in edition 5

The 8 sources added for the single methods (chapter 4, corpus/literature-extended.json). Abstracts or catalogue records were read, not full texts.

Ahmad MO, Markkula J, Oivo M (2013). Kanban in software development: A systematic literature review. Euromicro SEAA. https://doi.org/10.1109/seaa.2013.28 Grade C; checked 2026-12-24.

Beck K (1999). Embracing change with extreme programming. Computer. https://doi.org/10.1109/2.796139 Grade P; checked 2026-12-24.

Brown T (2009). Change by Design. HarperBusiness. https://openlibrary.org/works/OL2329685W Grade P; checked 2026-12-24.

Koning R, Hasan S, Chatterji A (2022). Experimentation and Start-up Performance: Evidence from A/B Testing. Management Science. https://doi.org/10.1287/mnsc.2021.4209 Grade B; checked 2026-12-24.

Mabin VJ, Balderstone SJ (2003). The performance of the theory of constraints methodology. International Journal of Operations & Production Management. https://doi.org/10.1108/01443570310476636 Grade C; checked 2026-12-24.

Poppendieck M, Poppendieck T (2003). Lean Software Development. Addison-Wesley. https://openlibrary.org/works/OL9188185W Grade P; checked 2026-12-24.

Stray V, Gundelsby JH, Ulfsnes R, Moe NB (2022). How agile teams make Objectives and Key Results (OKRs) work. ICSSP. https://doi.org/10.1145/3529320.3529332 Grade C; checked 2026-12-24.

Verwijs C, Russo D (2023). A Theory of Scrum Team Effectiveness. ACM Transactions on Software Engineering and Methodology. https://doi.org/10.1145/3571849 Grade C; checked 2026-12-24.

## S6b: still to write

- The cheat sheet, the `publications.json` entry, the PDF and its Markdown copy, the page, ledger claims.
- The author's review per chapter (D-024), the fact check, stylometry and the leak check.
