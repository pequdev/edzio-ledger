# TM Mob trading assistant: experience design (BRO-254)

Built on the research synthesis (`synthesis.md`: findings F1–F5, pain points P1–P6, Agent Decalogue A1–A10) and the
observed design system (`design-system-map.md`). Wireframes: `wireframes.html`. All amounts are illustrative; one
example client runs through every screen so the numbers agree.

**Example client.** Budget €2,000 in a separate assistant sub-account (its own margin, so the assistant's positions and
the client's own never share a margin call). Instruments: EUR/USD, GBP/USD, gold. Weekly loss limit €200 (a trigger,
not a cap: see section 4). Risk per trade €30. Leverage cap 1:10. At most 3 trades a day, Monday to Friday 08:00–20:00
CET. **Rule the client chose at setup:** "Breakout: buy when a 1-hour candle closes above the previous day's high with
volume above its 20-bar average; stop 30 pips, target 60 pips." The assistant only ever runs rules the client picked.

Revised after the hexad review (`hexad-review.md`, 2026-12-08).

## 1. The idea in one line

The assistant is the client's own trading plan, run without hesitation, inside limits the platform enforces, and it
always says what it is about to do, why, and why not. Unlike the agent offers seen at eToro, OKX and Bitget (F1),
nothing is built, no API key or prompt is handled, and the limits are the product (A2).

## 2. Pain points it addresses (from the research)

| Pain | What changes |
|---|---|
| P1 Overtrading | Trades only inside a written plan; a daily cap the client sets |
| P2 Holding losers | Exits the client set are applied every time; the reason is replayable |
| P3 Margin surprises | Size comes from the maximum loss; it warns before margin gets thin and holds when data is stale |
| P4 Watching 24/5 | Monitoring and proposals; a daily summary instead of constant checking |
| P5 Unexplained stop-outs | Every fill explained with price, spread and time |
| P6 Quitting after one loss | The loss shown against the plan and the do-nothing line; narrow, pause or revoke, not just on or off |

## 3. Journey

```mermaid
flowchart LR
  A[Discover: Assistant tab in TM Mob] --> B[Check: appropriateness and risk warning]
  B --> C[Set limits: budget, instruments, max loss, leverage, hours]
  C --> D[Shadow mode: proposals only, no trades, 2 weeks or 10 proposals]
  D --> E{Shadow review: would-have result vs do-nothing}
  E -- client chooses --> F[Suggest, then Ask first: client approves each trade]
  F --> G[Within limits]
  G --> H[First loss]
  H --> I{Client decides}
  I -- keep --> G
  I -- narrow --> C
  I -- step down --> F
  I -- revoke --> J[Off: positions kept or closed, client chooses]
```

The emotional low point is H. The design puts the most work there: the loss screen comes first, with the plan, the
replay and the choices, before any marketing or new proposals.

## 4. Permission and control model

**Autonomy ladder (Parasuraman, Sheridan & Wickens: a level per stage).**

| Level | Monitors | Proposes | Executes | Who presses the button |
|---|---|---|---|---|
| 0 Watch | yes | no | no | — |
| 1 Suggest | yes | yes | no | client places the trade |
| 2 Ask first | yes | yes | after one tap | client approves each intent |
| 3 Within limits | yes | yes | yes, after an intent window the client has seen | client can cancel during the window |

**Suitability from level 1.** A suggestion sized from this client's limits is a personal recommendation, so the
suitability check (MiFID II Art. 25(2)) runs before Suggest, not only before Within limits. Within limits is
discretionary portfolio management under the client's mandate; whether Tickmill's licences cover it is for compliance
(R1).

**Scopes.** Budget (a separate sub-account with its own margin), instruments, direction (long only or both), maximum
loss per day and per week, maximum size per trade, leverage cap, trades per day, trading hours, no trading around
high-impact news (optional).

**Rules the platform enforces, not the model (A2, A3, A8, A10).**
- Limits live in the account, not in the conversation. Chat can propose a change; only the limits screen saves it.
- **The weekly loss limit is a trigger, not a cap.** It stops new trades; price gaps, slippage and positions still open
  can take the realised loss past it. Setup states the worst case in money ("in a gap, this week could lose up to
  about €320": the €200 limit plus two open €30-risk trades each gapping to twice their risk, €60 apiece) and offers guaranteed stops where the instrument has them.
- **Silence is not consent.** At Within limits, an intent executes after its window only if the notification was
  delivered and the app was opened since the last intent; on do-not-disturb or an undelivered notification it lapses.
- Tightening takes effect at once. Loosening waits 24 hours and asks again (cooling-off).
- Missing or stale price, margin or calendar data: hold and say so. Never act on UNKNOWN.
- Automatic step-down: weekly loss limit hit → Suggest until the client reviews; 3 losses in a row → Ask first.
- Stale data is a hold, not a pause: new intents stop and resume by themselves when data is fresh. A pause is the
  client's and only the client lifts it.
- Pause: one tap from every assistant screen and the lock-screen notification. Stops new intents at once; open
  positions keep their stops. Revoke: ends permissions and asks what to do with open positions (keep, close all,
  close one by one). Both are logged.

```mermaid
stateDiagram-v2
  [*] --> Watch
  Watch --> Suggest: client enables (after suitability)
  Suggest --> AskFirst: client raises (after shadow review)
  AskFirst --> WithinLimits: client raises (24 h cooling-off)
  WithinLimits --> AskFirst: 3 losses in a row
  WithinLimits --> Suggest: weekly loss limit hit
  AskFirst --> Suggest: weekly loss limit hit
  Suggest --> Watch: client lowers
  Watch --> Paused: client pauses
  Suggest --> Paused: client pauses
  AskFirst --> Paused: client pauses
  WithinLimits --> Paused: client pauses
  Paused --> Watch: client resumes (previous level)
  Paused --> Suggest: client resumes (previous level)
  Paused --> AskFirst: client resumes (previous level)
  Paused --> WithinLimits: client resumes (previous level)
  Watch --> Off: revoke
  Suggest --> Off: revoke
  AskFirst --> Off: revoke
  WithinLimits --> Off: revoke
  Paused --> Off: revoke
```

## 5. Say, do, explain

```mermaid
sequenceDiagram
  participant M as Market data
  participant A as Assistant (proposer + adversary)
  participant L as Limit checker (platform)
  participant C as Client
  participant X as Execution
  M->>A: EUR/USD breaks 1.0850 on volume
  A->>A: case for and case against
  A->>L: intent: buy 0.10 lot, stop 1.0820, target 1.0910
  L-->>A: within limits (risk €28, weekly loss left €200)
  A->>C: "I plan to buy… in 2 minutes" (cancel / approve)
  C-->>A: no action
  A->>L: re-check at execution (price, spread, margin)
  L-->>X: pass
  X-->>A: filled 1.0851, spread 0.1
  A->>C: "I bought… because…" (replay saved)
```

The limit check runs twice: when the intent is formed and again at execution. If anything changed (spread widened,
margin moved, a news window opened), the intent lapses and the assistant says why.

## 6. Microcopy

The assistant speaks in the first person, short sentences, numbers with units, no hype, no exclamation marks. It
never says "guaranteed", "sure", "safe" or "can't lose". Every message carries one action.

| Moment | Text |
|---|---|
| Setup intro | "I trade only inside the limits you set here. Chat can't change them; only this screen can." |
| Risk warning (in Tickmill's warning box, never in the assistant's voice) | "CFDs are complex instruments and come with a high risk of losing money rapidly due to leverage. 74% of retail investor accounts lose money when trading CFDs with this provider." (Tickmill Europe's figure as served on 4–5 Dec 2026; uses the live figure) |
| Shadow mode | "For the next 2 weeks I'll only suggest trades. You'll see what would have happened, including the losses." |
| Shadow review | "In 2 weeks your rule fired 9 times: 5 would have won, 4 lost, −€14 after costs. That's too few trades to tell skill from luck; the range of outcomes is wide." |
| Intent (level 3) | "I plan to buy 0.10 lot EUR/USD at about 1.0850 in 2 minutes. Stop 1.0820, target 1.0910. Risk about €28, 1.4% of your budget." [Cancel] [Approve now] |
| The case against | "Why I might be wrong: the ECB speaks at 14:30, and the last two breakouts this week reversed." |
| After execution | "I bought 0.10 lot EUR/USD at 1.0851 at 10:42. Why: price closed above 1.0850 with rising volume, within your plan's breakout rule. Stop 1.0820." [See the replay] |
| Can't act within limits | "I didn't take this trade. It needed €45 of risk and your per-trade limit is €30. Nothing changed in your account." [Keep limit] [Review limits] |
| Order failed | "Your order wasn't filled: the price moved 6 pips before it reached the market. I didn't retry. No position was opened." |
| Stale data | "I've paused new trades: prices haven't updated for 40 seconds. Your open positions keep their stops." |
| Loss | "Stopped out: EUR/USD −€29 at 1.0820. That's €1 more than the €28 I planned, because the entry filled 1 pip higher. Your breakout rule fired as set; the price reversed after the ECB at 14:31. This week: −€125 of your €200 limit. That's 3 losses in a row, so I've switched to suggestions only." [See the replay] [Narrow] [Pause] |
| Weekly limit hit | "You've reached your €200 weekly loss limit. I've stopped trading and moved to suggestions only until you review." |
| Margin warning (a client who trades the main account with higher leverage; the assistant's sub-account at 1:10 can't get near close-out) | "Margin level in your main account is 62%. At 50% positions start to close automatically. Nothing in my sub-account is affected. You can add funds or close a position." |
| Revoke | "I've stopped. I can't trade on your account any more. What should happen to your 2 open positions?" [Keep them] [Close all] [Choose] |
| Raising a limit | "You've raised your weekly loss limit to €300. It takes effect tomorrow at 10:42. You can cancel the change until then." |

## 7. Edge cases

| Case | Behaviour |
|---|---|
| Price gaps through the stop (weekend, news) | Fill at the next price; the explanation says "gap", shows the gap size and the stop that was set |
| Slippage beyond tolerance | Intent lapses, not retried; told once |
| Partial fill | Reported with filled and unfilled size; the remainder lapses |
| Market closed or holiday | No intents; the next window shown |
| Connection lost mid-order | Order state shown from the server when back; never "probably filled" |
| Limits edited with positions open | Tighter limits apply to new trades at once; existing positions keep their stops unless the client chooses to tighten them |
| Conflicting instruction ("buy more gold" in chat vs limits) | Chat answers with what the limits allow and a link to change them; nothing executes from chat |
| Client trades manually | The assistant trades only in its sub-account, with its own margin; manual trades don't use its limits, and it never closes the client's own positions |
| Several losses in a row | Automatic step-down (section 4), with the reason shown |
| Assistant service down | Status banner; open positions keep server-side stops; nothing depends on the assistant to protect capital |
| Regulation | Retail warning in setup and on every intent sheet; suitability or appropriateness check before level 1 (open question R1) |

## 8. Trust over time

- **Earned, not assumed.** Shadow mode first; each level raise shows the record so far and waits (A10).
- **The record includes everything.** Wins, losses, fees, spread, and the do-nothing line on one chart (A9). No
  "best trade" highlights, no streaks, no confetti (PSD and BCT as a negative checklist).
- **After a loss, explain first, sell never.** The loss screen shows the rule that fired and the replay as it was at
  the time (A5); no new proposal for 30 minutes unless the client asks.
- **Calibration, not persuasion.** Each proposal shows the case against (A6): explanations that only argue for a
  trade raise over-reliance (Bansal et al. 2021).
- **Small levers keep people using imperfect tools** (Dietvorst et al. 2018): narrowing a limit or
  excluding an instrument is one tap, so the alternative to "off" is always smaller.

## 9. Key screens (wireframes.html)

1. Limits setup
2. Intent sheet ("I plan to…") with the case against
3. Reasoning and replay
4. Control centre (level, limits, pause, revoke, activity)
5. Loss and margin state
