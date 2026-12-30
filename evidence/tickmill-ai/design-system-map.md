# Tickmill design system, as observed (BRO-253)

Read 2026-12-08 from https://www.tickmill.com/eu (desktop 1440 and mobile 375, computed styles; step `design`,
captures in `tmp/out/research/tickmill-ai/design/`). Tokens: `tickmill-tokens.yaml`. Observed values only: an outside
view sees what the page computes, not the team's intent or private token names. TM Mob itself was not inspected (it
needs an account); the mockup applies the web system to the app and says so.

## Architecture

- Tailwind CSS v4: 304 custom properties on `:root` (`--color-*`, `--text-*`, `--radius-*`, `--spacing: .25rem`).
- Semantic roles in daisyUI naming (`base-100/200/300`, `primary`, `secondary`, `accent`, `neutral`, `info`,
  `success`, `warning`, `error`, each with `-content`; `--radius-box`, `--radius-field`, `--radius-selector`).
  The library is inferred from the names, not confirmed.
- Colours defined in OKLCH; brand ramps `brand-red`, `brand-green`, `burgundy`, `beige`.
- Utility class scheme, no component class names: 52 buttons in 21 variants, 54 tiles in 16.
- Icons: Font Awesome 7 (custom properties for several families).

## Colour roles (hex converted from OKLCH)

| Role | Hex | Use on the site | Use in the assistant |
|---|---|---|---|
| base-100 | #390513 | dark burgundy page ground | app background (dark theme) |
| base-200 / 300 | #4a071a / #26030d | raised and sunken surfaces | cards, sheets |
| base-content | #fff7ee | warm off-white text | body text on dark |
| primary | #fe0043 | brand red: main calls to action | primary actions (confirm, set limits) |
| secondary | #fbaab8 | soft pink | secondary emphasis |
| accent | #0a8c3e | deep green | links, selected state |
| success | #26f880 | brand green, outline buttons with green glow | profit, "within limits", assistant active |
| warning | #e99607 | amber | approaching a limit, intent awaiting approval |
| error | #f83b00 | orange-red | loss limit hit, failed order, margin call |
| info | #7353ff | violet | the assistant's own voice (reasoning, "I plan to…") |
| neutral | #0c232f | dark teal product cards | data panels |
| beige 50–200 | #fff7ee… | light sections | light theme ground |

Design note: primary (red) and error (orange-red) are close in hue. In a trading app, red also means loss. The
assistant must not use brand red for "buy" next to red losses: actions use primary with a label, P/L uses success
and error with a sign (+/−) and never colour alone (WCAG 1.4.1).

## Type

- Body and UI: Poppins (first available after "Noto Sans SC" in the stack), 400 most used, 600 and 700 for emphasis.
- Display headings: Fraunces (serif), e.g. "Explore available products".
- Scale (`--text-*`): 12, 14, 16, 18, 20, 24, 30, 36, 48 px; most used 16, 18, 14.
- Line height base 1.5. Non-Latin scripts fall back to the Noto family and Zain (Arabic).

## Shape, space, motion

- Radii: `box` 2rem (cards, 32px most used), `field` .7rem, `selector` .5rem, full pills for buttons and chips.
- Spacing unit .25rem (4px grid). Containers from 16rem to 80rem.
- Elevation: soft green glow under success-outline buttons; standard Tailwind shadows elsewhere.
- Motion: 0.2s default, 0.3s and 0.45s for larger moves.

## Components seen

| Component | Look | Assistant use |
|---|---|---|
| Product card | neutral #0c232f, 32px radius, icon, title, copy, outline pill button, chips | strategy and limit summary cards |
| Outline pill button | success green border and text, glow, chevron | secondary actions ("See why") |
| Filled pill button | primary red | confirm, save limits |
| Chip | outlined pill, small caps text (MT4, MT5) | instrument and limit tags |
| Section bands | alternating burgundy, black, beige | separate control centre groups |
| Swiper carousel | pagination bullets | not used (motion and attention) |

## Open

- TM Mob screens are not public: confirm the app follows the web tokens (App Store screenshots, BRO-254).
- Logo: use from Tickmill's own press or brand page, not redrawn; check its usage terms before the mockup.
- Run axe once `node_modules` is installed in the worktree.
