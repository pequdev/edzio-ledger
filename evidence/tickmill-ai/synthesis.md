# Tickmill AI trading assistant: research synthesis (BRO-250)

Read 2026-12-08, public signed-out pages only. Sources: `tools/edzio/studies/tickmill-ai/seen.yaml`,
`pages-chrome.yaml`, `agent-decalogue.yaml`, `literature.yaml`; captures in `tmp/out/research/tickmill-ai/`.
Status: revised after the hexad review (`hexad-review.md`); Tickmill and 13 competitors, all 14 home pages read. Literature marked to-verify is not cited as evidence yet.

## 1. What the market shows

| Level | Who | Boundary | Who builds the agent |
|---|---|---|---|
| L4 agent within limits | eToro (Agent Portfolios, gradual rollout), OKX (Agent TradeKit), Bitget (Agent Hub) | a funded sub-account and an API key | the client (MCP or API) |
| L3 copy or delegated | eToro CopyTrader, AvaTrade, Bitget, Bybit, OKX bots | the copied trader's strategy, an allocation | the platform or another trader |
| L2 rule automation | Binance recurring buys, Pepperstone and Tickmill via MetaTrader | the rule | the client |
| L1 signals | Tickmill Signal Centre, AvaTrade signals, IG signals (with ProRealTime and algorithmic trading pages) | none | — |
| L0 none linked | Plus500, Admirals, XTB, CMC Markets, Trading 212 | — | — |

**F1. Agents exist, but only for builders.** All three L4 offers ask the client to bring or build an agent and hand it
an API key. The safety model is a ring-fenced balance; OKX says the security of the keys is the client's
responsibility; Bitget's setup is "paste the prompt and the agent completes authorization automatically".

**F2. The client's side of autonomy is not shown before sign-up.** The signed-out pages of all 14 sites show no
limit setup, intent preview, reasoning view, pause or revoke control, agent track record or loss handling. These
screens usually sit behind login, so this says what a prospective client can judge before committing money, not what
the products lack. The Agent Decalogue scores for the three L4 offers (all 30 UNKNOWN) are the same observation, not a
second one.

**F3. Leverage in plain language.** Bitget's showcase prompts open 5x leveraged shorts from one sentence. An assistant
that accepts natural language needs limits the language cannot move (A2).

**F4. EU CFD brokers stop at signals** (from home-page links only; five sites showed no matching link at all). Tickmill, IG, Pepperstone, CMC, Plus500, Admirals, XTB, Trading 212: signals, MetaTrader automation or
nothing. AvaTrade's AvaProtect (insuring one trade against loss for a fee paid up front) is the one product built
around the moment after a loss. **Counter-reading (Asmodeus):** eight regulated brokers converging on signals may be a
deliberate choice about liability and licences, not a gap; the concept has to answer why Tickmill should carry
that risk.

**F5. Stop-outs nobody explains.** The UK App Store listing of the Tickmill app (4.4 out of 5 from 8 ratings; read
2026-12-08 in the researcher's browser from the listing page robots.txt allows, `appstore-reviews.yaml`) shows four
reviews. The one-star review: "stopped out for no reason—the price was nowhere near my stop-loss level". A four-star
review asks for a dark theme and calls the app "a bit outdated". Too few to count; one concrete pain the replay (A5)
answers. The review describes a fill at
"double the loss I had set", which points to a price gap or execution, so the replay must show gaps and slippage, not
only reasons. One review, 16 months old: a signal, not evidence. (A first pass used Apple's search API and review feeds, which robots.txt disallows; that data was deleted.)

## 1b. What the rules say (read 2026-12-08)

- **R1, suitability (MiFID II Art. 4(1)(8), 25(2)).** An assistant that trades at its own discretion within a client's
  mandate looks like portfolio management, which needs suitability: knowledge and experience, financial situation
  "including his ability to bear losses", objectives "including his risk tolerance". Design consequence: setup
  collects exactly these. Art. 25(2) also covers investment advice, so a suggestion sized from the client's limits
  needs suitability too: the check runs before Suggest, not only before Within limits. The weekly loss limit is a
  trigger, not a cap (gaps and slippage can pass it), so it cannot stand in for the ability to bear losses; setup
  asks that separately and states the worst case. Interpretation for Tickmill's compliance team, not a ruling.
- **R2, AI Act.** Annex III lists credit scoring, not trading or investment, so on this reading the assistant is not
  high-risk under Annex III; Art. 50(1) still requires telling people they deal with an AI. Art. 14(4) is the design
  standard anyway: decide not to use it, "disregard, override or reverse" its output, and a "stop" button that halts
  in a safe state (A7).
- **R3, ESMA (ESMA35-335435667-5924).** Decisions "remain the responsibility of management bodies", whether taken by
  people or AI; over-reliance by clients is named as a risk (A6, A10).

## 2. Pain points the assistant can realistically solve

| # | Pain in manual trading | Evidence | What the assistant does | Risk it adds |
|---|---|---|---|---|
| P1 | Overtrading, trades driven by attention | Barber & Odean 2000; Barber et al. 2022 | trades only inside a plan the client wrote; caps trades per day | automation can overtrade faster: cap it (A1, A8) |
| P2 | Holding losers, cutting winners | Shefrin & Statman 1985; Odean 1998 | applies exits the client set, without hesitation | client blames the assistant for exits: replay the rule (A5) |
| P3 | Leverage and margin surprises | Heimer & Simsek 2019 | sizes from the maximum loss, warns before margin gets thin | must hold when data is stale (A3) |
| P4 | Watching markets 24/5 | brief; F4 | monitors and proposes, acts within limits | silent failures: heartbeat and status |
| P5 | Not knowing why a stop triggered | F5 (one review) | explains each fill with price, spread and time | none |
| P6 | Abandoning a tool after one loss | Dietvorst 2015; Parasuraman & Riley 1997 | shows the loss in context of the plan and the do-nothing line; offers narrowing, not just on or off | over-trust if explanations persuade (Bansal 2021): show the case against (A6) |

## 2b. Trade-offs the concept accepts (from the review)

- **Commercial.** Daily caps, a leverage cap, cooling-off and step-downs lower the trading activity a CFD broker earns
  on. The bet is retention and trust over volume; it needs a business case, not only a design.
- **Liability.** Bring-your-own-agent (F1) leaves key security and decisions with the client on purpose. A native
  assistant moves that responsibility to Tickmill's management body (R3).
- **Evidence.** The backend patterns come from the owner's own ACHERON and TVA: one author, so they show the patterns
  can be built, not that they are independently proven. Neither has traded real money.
- **Shadow mode** cannot tell skill from luck in two weeks; it shows the range of outcomes instead of a verdict.

## 3. Design principles carried into BRO-254

1. **Limits are the product.** Setup is the core screen, not onboarding: budget, instruments, maximum loss, leverage
   cap, trades per day, hours. The retail loss-rate warning sits in the flow (ESMA 2018/796).
2. **Native, not bring-your-own.** Tickmill's difference to eToro, OKX and Bitget: the client never handles an API key
   or a prompt; limits live in the platform (A2).
3. **Autonomy ladder:** Watch → Suggest → Ask first → Within limits. Starts at Suggest in shadow mode;
   steps down by itself after a breach (A10).
4. **Say, do, explain:** intent with expiry, execution, replayable reasons, and always the strongest reason not to
   trade (A4–A6).
5. **Stop is one tap; tightening is instant, loosening waits** (A7, A8).
6. **Trust from honesty:** a track record with losses, fees and the do-nothing comparison (A9).

## 4. Backend story (for BRO-252)

ACHERON and TVA supply the mechanisms behind A2–A10: the registry no model text can change, invariants that fail
closed, preview records that are never trades, a deterministic sizing boundary, the bitemporal ledger and replay,
counterfactual comparison, the M.A.G.I./ACHIRAL proposal and its adversary, and the referee's act / ask / hold / halt.
Limit: TVA is paper trading and ACHERON a forensic engine; the pitch is proven patterns, not a production backend.

## 5. Open items

- Delegated Regulation 2017/565 Arts 54–56 (suitability procedure detail) not read.
- Store reviews only through permitted routes (the engine's `capture/appstore`: iTunes Lookup at the root path and
  the public listing pages); the review feeds are disallowed.
- axe results: rerun captures where `node_modules` is installed.
