# The assistant's backend: what ACHERON and TVA already prove (BRO-252)

The design promises (A1–A10 in `synthesis.md`, the control model in `experience-design.md`) need a backend that cannot
talk its way around them. Two of the owner's own systems already implement the patterns. This document maps each
promise to the mechanism, the source section or file, and what it does and does not prove.

**Limit of the claim.** ACHERON is a forensic contradiction engine (whitepaper v. 17, `pequdev/edzio`
`docs/acheron/`); TVA's bot is a paper and shadow observation boundary that "contains no broker execution"
(`tva/bot/__init__.py`). Neither has traded real money. The pitch is proven patterns, ported, not a production
trading backend. Both systems are the owner's own work: one author, so they show the patterns can be
built, not that they are independently proven (hexad review, Lilith).

## 1. Architecture

```mermaid
flowchart TB
  subgraph Client["TM Mob"]
    UI[Limits screen · intent sheet · replay · control centre]
  end
  subgraph Policy["Policy plane (not reachable from model text)"]
    REG[(Limit registry: budget, instruments, max loss, leverage, hours, level)]
    CTL[Controller: NOMINAL / ACTIVE / ESCALATED / COMMITTED / HALTED]
  end
  subgraph Reasoning["Reasoning plane"]
    OBS[Observation admission: complete bars, source clocks, nulls stay null]
    PRO[Proposer: the plan's rule fired]
    ADV[Adversary: the case against]
    REF[Referee: agreement, divergence, indeterminacy]
  end
  subgraph Execution["Execution boundary"]
    INT[Intent: size from max loss, TTL, deviation cap]
    CHK[Invariant check at intent and at execution]
    BRK[Broker order]
  end
  LED[(Bitemporal ledger: what was known, when)]
  UI -->|saves| REG
  OBS --> PRO --> REF
  OBS --> ADV --> REF
  REF --> CTL
  REG --> CHK
  CTL -->|act| INT --> CHK --> BRK
  CTL -->|ask| UI
  CTL -->|hold / halt| UI
  OBS & REF & INT & CHK & BRK --> LED
  LED -->|replay, counterfactual| UI
```

## 2. Promise → mechanism

| Promise | Mechanism | Source | What it proves |
|---|---|---|---|
| Chat can't change limits (A2) | The registry is operator-controlled; "Pine statements and model text cannot alter it" | `tva/bot/observations.py` (module doc, `Registration`); ACHERON § 2.1 Limbus, policy and zero-trust control plane | The separation is built and tested in TVA; in TM Mob the client's limits screen takes the operator's place |
| Missing data means hold (A3) | `paper_intent` rejects on a halted feed, a stale quote, or a required external input missing, stale or changed since review (`risk_halt_or_stale_quote`, `required_external_missing_or_stale`, `external_context_changed`) | `tva/bot/risk.py`; ACHERON § 11.3: a check without input is UNKNOWN, never PASS | Fail-closed rejection paths exist and are named; each becomes a microcopy line ("I've paused new trades: prices haven't updated…") |
| Sizing from the client's loss budget (A1) | `RiskPolicy` (risk and exposure fractions, quote TTL, maximum entry deviation, maximum positions, no spot short by default); "all venue units and risk limits are inputs" | `tva/bot/risk.py` | Size is a deterministic function of limits and a fresh quote, not a model's choice |
| "I plan to…" is not a trade (A4) | Preview records are never canonical; identity is (source, symbol, interval, anchor), the highest revision wins, expiry on the receiver clock | `tva/bot/preview.py` | The intent window (cancel within 2 minutes) has a record type that cannot be mistaken for an order |
| The case against (A6) | The hexad: M.A.G.I. (Casper, Melchior, Balthasar) proposes, ACHIRAL (Samael, Asmodeus, Lilith) attacks; Asmodeus argues for the status quo | ACHERON § 10.1–10.6 | "Why I might be wrong" is a role with its own brief, not a disclaimer |
| No single model decides | `paper_intent` requires two reviews from different model families, both "accept"; either one vetoes (`reviews_missing_or_vetoed`) | `tva/bot/risk.py` | Dual veto is implemented; ACHERON § 3.3 explains why agreement between correlated models is not independent evidence |
| Act, ask, hold, halt | Controller states NOMINAL, ACTIVE, ESCALATED, COMMITTED, HALTED with priority-ordered guards; the Epistemic Indeterminacy Index routes uncertain results to a person | ACHERON § 11.4, § 12.1–12.2 | Maps to the ladder: COMMITTED = act within limits, ESCALATED = ask the client, ACTIVE = keep watching, HALTED = pause |
| Revoke means revoked (A7) | "New evidence does not automatically lift a human stop or restore revoked authority. Resumption requires a new authorized epoch" | ACHERON § 12.1.5 | A great signal can never re-enable a paused or revoked assistant |
| Explain after, as it was (A5) | Bitemporal ledger: valid time and transaction time, append-only versions, `as_of` views | ACHERON § 4.1.2, § 9.3.1; `edzio/evidence/ledger.py`; `tva/bot/replay.py` (replay without HTTP, credentials, model calls or orders) | The replay screen shows what was known at 10:42, not what is known now |
| Honest record (A9) | Offline counterfactual policy comparison on the same outcomes, every observed entity kept, including rejected ones; it says what it is not ("not … evidence of executable alpha") | `tva/bot/opportunities.py` | "Compare with doing nothing" has a method, and the method states its own limits |
| Calibrated, not persuasive (A9, A10) | Frozen predictions scored with Brier; calibration and error-rate disclosure | ACHERON § 3.4; `edzio/lenses/simulate.py`, `edzio/analysis/calibration.py`; EDZIO Ledger agent evaluation (9 of 10 first-time passes against a predicted 79.5%) | Shadow mode can show a track record with its uncertainty, the same way the owner reported his own agent evaluation |
| Contradictions surface (F3) | Minimal inconsistent sets, temporal infeasibility | ACHERON § 4.4.2; `edzio/evidence/consistency.py` | When the client's chat contradicts the limits, the conflict is detected and shown, not resolved silently |
| Data the assistant may not trust | Observation contract: complete bars only, explicit source clocks, missing values stay null, units never inferred | `tva/docs/contracts/PQ_BOT_OBSERVATION_V1.md` | Inputs carry their provenance, so A3 can tell stale from missing |

## 3. The talking points (for the presentation)

1. "Limits are enforced where the model can't reach them. I built that separation in my own trading research: the
   registry is operator-controlled, and model text cannot change it."
2. "The assistant fails closed. In my paper-trading boundary every way to be wrong has a name: stale quote, missing
   context, context changed since review, a vetoing reviewer. Each one is a screen state and a sentence."
3. "Two different models must agree before an intent exists, and either can veto. Agreement between copies of one
   model isn't independent evidence; ACHERON's jury-theorem chapter is about exactly that."
4. "A revoked assistant stays revoked. No market signal can restore authority; only the client can, explicitly."
5. "Every explanation is replayable as it was. The ledger keeps what was known and when, so a stop-out the client
   doesn't understand becomes a timeline."
6. "The track record is calibrated: predictions frozen in advance and scored, like the agent evaluation I ran on my
   own micro-frontend (9 of 10 first-time passes against my 79.5% forecast)."

## 4. Open

- ACHERON section numbers refer to whitepaper v. 17 in `pequdev/edzio` `docs/acheron/`; check they match the PDF
  before quoting.
- TVA is private: show behaviour and contracts, not code, unless the owner decides otherwise.
- Real execution adds what neither system covers: broker order states, partial fills, margin close-out, regulatory
  logging (AI Act, MiFID II record keeping). Named as gaps in the presentation.
