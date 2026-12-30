# Hexad review of the AI assistant study (BRO-250)

Run 2026-12-08 on one frozen snapshot, sha256 `2218757e64c89cc173e20583d07d00982d6c90239680d80d45e08e59902054dd`
(read-only copy in `tmp/out/research/tickmill-ai/snapshot-2218757e/`: synthesis, experience design, backend story,
design-system map, App Store reviews, seen, pages-chrome, Agent Decalogue scores, literature). Briefs: the engine's
`lenses/prompts/` with the study addendum `tools/edzio/studies/tickmill-ai/prompts/hexad-addendum.md`, which re-aims
each role at a market scan plus a design concept. Outputs: `tmp/out/research/tickmill-ai/lens-runs/*.json`; referee:
`04_referee.py` → `lens-runs/referee.json`.

**Independence.** The roles ran on three Claude models (Sonnet: Casper, Melchior, Lilith; Opus: Balthasar,
Asmodeus; Haiku: Samael). They share a vendor and a snapshot, so agreement is still not independent corroboration
(ACHERON § 3.3). The owner decides; these are proposals.

## Referee (Nielsen 0–4 votes: Casper, Melchior, Balthasar, Samael, Asmodeus, Lilith)

| Target | Votes | Median | EII | Lane |
|---|---|---|---|---|
| R1 suitability | 3, 2, 3, –, 3, 1 | 3 | 0.40 | validate first |
| Loss screen | 3, 3, 3, –, 3, 2 | 3 | 0.20 | validate first |
| A10 earned autonomy | 3, 2, 3, –, 2, 2 | 2 | 0.24 | fix now |
| A2 limits outside the model | 1, 2, 2, –, 1, 2 | 2 | 0.24 | fix now |
| F2 client side not shown | 2, 3, 2, 2, 2, 3 | 2 | 0.24 | fix now |
| F3 leverage in plain language | 1, 2, 1, 2, 1, 2 | 1.5 | 0.25 | fix now |
| A6 the case against | 2, 2, 2, –, 3, 2 | 2 | 0.20 | validate first (Asmodeus) |
| F4 EU brokers stop at signals | 2, 2, 2, –, 3, 3 | 2 | 0.24 | validate first (Asmodeus) |
| F5 unexplained stop-outs | 2, 2, 2, –, 2, 3 | 2 | 0.20 | validate first (Asmodeus) |
| F1 agents only for builders | 1, 1, 1, 2, 2, 1 | 1 | 0.24 | park |

45 findings in all (Casper 8, Melchior 8, Balthasar 8, Samael 6, Asmodeus 8, Lilith 7).

## Findings and what changed

| # | Finding (roles) | Change |
|---|---|---|
| 1 | The 62% margin level on the Loss screen is impossible for the example client (0.10 lot EUR/USD at 1:10 uses about €1,085 of a €2,000 budget) (Casper) | Loss screen shows the sub-account's real margin use; the margin-call copy now belongs to the main account with higher leverage |
| 2 | −€29 against "risk about €28" is unexplained (Casper, Melchior) | Loss copy names the €1 and why (entry filled 1 pip higher) |
| 3 | "The plan worked as written" reassures after a loss, and setup never had the client write a rule (Melchior, Asmodeus) | Setup adds "Your rule"; loss copy says the rule fired and what the price did, without judging the outcome |
| 4 | Suggest and Ask first are personal recommendations, so suitability applies from level 1 (Balthasar, Asmodeus) | R1 and the control model: suitability before Suggest |
| 5 | The weekly loss limit is a trigger, not a cap; it can't stand in for "ability to bear losses" (Casper, Balthasar) | Stated as a trigger; setup shows the worst case in money and offers guaranteed stops |
| 6 | At Within limits, silence counts as consent (Balthasar) | An intent lapses unless the notification was delivered and the app opened since the last intent |
| 7 | Margin is per account while the budget is "ring-fenced" (Balthasar) | The assistant trades in a separate sub-account with its own margin |
| 8 | Control model: pause unreachable from Watch and Suggest; stale data mixed with pause; resume target unclear (Balthasar) | State diagram redrawn: pause from every level, resume to the previous level; stale data is a hold that clears itself |
| 9 | Shadow mode (2 weeks, about 10 proposals) can't tell skill from luck (Casper, Balthasar) | Shadow review copy shows counts and says the sample is too small; principle added to trade-offs |
| 10 | F2 is true by construction (signed-out pages) and the Decalogue scores repeat it (Samael, Lilith, Casper, Melchior) | F2 reworded as "not shown before sign-up"; Decalogue scores named as the same observation |
| 11 | F4 has a counter-reading: convergence on signals may be deliberate; it rests on home-page links only (Asmodeus, Lilith, Samael) | Both stated in F4 |
| 12 | F5 is one review, 16 months old, describing what looks like a gap or execution issue (all) | F5 marked as a signal; replay must show gaps and slippage |
| 13 | The concept lowers the activity a CFD broker earns on; bring-your-own-agent is a liability choice (Asmodeus) | New "Trade-offs the concept accepts" section |
| 14 | ACHERON and TVA are one author: patterns, not independent proof (Lilith) | Stated in the backend story and trade-offs |
| 15 | Three naming schemes for the levels (Melchior) | One scheme everywhere: Watch, Suggest, Ask first, Within limits |
| 16 | "this provider" in the assistant's first-person voice (Melchior) | The warning sits in Tickmill's warning box, never in the assistant's voice |
| 17 | "14" includes Tickmill (Casper) | "Tickmill and 13 competitors" |

## Left open (not changed)

- Bansal et al. 2021 shows that explanations raise acceptance; it does not show that a "case against" calibrates
  trust (Balthasar). A6 stays a hypothesis to test with traders.
- Capture routes are not recorded per site with locale and date in one table (Samael); a follow-up for BRO-249.
- Overlap between A8 and A10 (Lilith): kept as two checks, one about limits, one about autonomy.
