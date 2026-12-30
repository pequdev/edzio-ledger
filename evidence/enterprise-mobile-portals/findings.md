# 1GLOBAL Enterprise Portal: competitors and the public surface (15 Dec 2026)

## The question

What do enterprise buyers see about a global mobile portal before they sign, and where does 1GLOBAL's Enterprise Portal stand against six competitors?

## Method

- **Competitors:** 7 providers, each read through its business page and up to 4 linked feature, pricing or integration pages (29 pages in all; corrected 18 Dec 2026 from 31, against the stored capture). The tool is `tools/edzio/studies/1global/01_capabilities.mjs`, run in Chrome.
- **Matching:** each capability was matched by keyword. Every match below was then checked against its quote; the false ones were dropped.
- **Not shown is not missing:** a missing capability means the public pages don't show it. It never means the product lacks it.

## Who sells what

| Provider | What it sells to businesses | Main audience |
|---|---|---|
| 1GLOBAL | One contract, one platform for a global mobile estate; an Enterprise Portal; the Jamf and Intune integrations | Multinational enterprises |
| BetterRoaming | An eSIM data plan for teams, with one global data pool and invoice | Enterprise travel |
| emnify | IoT connectivity with a self-service portal, an API and alerts | IoT fleets (the portal benchmark) |
| Airalo Partners | eSIMs for resellers and enterprises, with an API, integrations and SSO | Partners and resellers |
| Holafly Business | Unlimited-data travel eSIMs, managed in the "Holafly Business Center" | Business travel |
| Ubigi Business | Roaming data with "centralized management, full cost control" | Business travel |
| Vodafone Business | An incumbent operator; a device dashboard in Unified Device Security | Large enterprises |

## What each provider shows publicly (checked against quotes)

| Capability | 1GLOBAL | BetterRoaming | emnify | Airalo | Holafly | Ubigi | Vodafone |
|---|---|---|---|---|---|---|---|
| Portal or dashboard | ✓ RN | · | ✓ public walk-through | · | ✓ | ✓ | ✓ device security only |
| Usage and spend alerts | ✗ not yet (RN) | · | ✓ | · | · | · ("cost control", no alerts named) | · |
| Invoices / one invoice | ✓ RN | ✓ | · | · | ✓ | · | · |
| User roles | ✓ RN (Admin, IT, Reporting) | · | · | · | · | · | · |
| SSO | ✓ RN | · | · | ✓ | · | · | · |
| MDM: Jamf and Intune | ✓ | ✓ | · | · | · | · | · |
| API for customers | ✓ | · | ✓ | ✓ | · | · | · |
| Reports and analytics | ✓ RN (geographic, out of bundle) | · | ✓ | · | ✓ usage | · | · |
| Zero-touch eSIM | ✓ | · | · | · | · | · | · |
| Pooled data | ✓ | ✓ | · | · | · | · | · |
| Public prices | ✗ "Request plan" | · | ✓ | · | ✓ | ✓ | · |

RN means the capability appears only in 1GLOBAL's product release notes, not on its enterprise sales pages.

## Findings

1. **The portal's best features aren't on the sales pages.** Role-based permissions, SSO, multi-account views and geographic and out-of-bundle insights appear only in the release notes ("Enterprise Portal - Preview", 8 Jun 2026). The enterprise pages sell the network, MDM and the API. A buyer comparing providers would not see the portal.
4. **emnify sets the bar for showing a portal.** It publishes a portal walk-through, alerts and plans with prices. A public tour of the Enterprise Portal would answer "what will my IT team actually use?" before a sales call.
5. **No public prices.** The enterprise plans show bundles (for example "500 GB per month, 35 countries, suitable for 200 employees") with "Request plan" instead of a price. That's normal for this market, but a cost estimate in the portal, such as spend by country or out-of-bundle cost, could do that job for existing customers.

## The public pages, measured (1GLOBAL)

- **Loads:** 23 of 24 answered 200. The portal preview page answered 403 once at 1440 and 200 at 375, so probably bot protection.
- **Speed:** LCP from 228 to 1,360 ms, median 328 ms. No horizontal overflow at 375.
- **Accessibility (axe, WCAG 2.2 AA):** every page has 1 or 2 serious violations at one width or more (some were clean at 375).
  - `target-size`: 11 of 12 pages;
  - `color-contrast`: 3 pages;
  - `scrollable-region-focusable`: 1 page.

  No page was clean at both widths. The repeated `target-size` points to a shared component, probably the header or footer, so one fix would reach almost every page.
- **SEO:** both the Enterprise launch note and the API authentication docs have no meta description. The MDM webinar page has no `h1`, and the authentication docs have two.

## The public API, mapped to the portal

1GLOBAL publishes one API, **Connect** (`/telco-as-a-service/docs`). It's 22 pages (corrected 18 Dec 2026 from 24, against the stored capture): overview, platform (authentication, environments, capping, conventions) and 12 recipes. The tool is `tools/edzio/studies/1global/02_api_map.mjs`. Connect is made for brands that build telecom into their own products. The release notes say the new portal runs on "a new API framework (also available to customers)". Whether that is Connect isn't public, so treat this map as what the platform can do, not the portal's own back end.

|---|---|---|
| Usage and spend alerts ("not available in the new portal yet") | Notifications: `USAGE_THRESHOLD` "triggered upon 80% of usage", `SUBSCRIPTION_END`, `DOWNLOAD_PROGRESS`, through a webhook "not global for all SIMs", so each SIM is registered | The event already exists. An enterprise alert needs thresholds per account that the customer sets, and spend in money, not one fixed 80% per SIM |
| Subscriptions, usage | Subscription lifecycle (`PENDING`, `ACTIVE`, `DEPLETED`, `EXPIRED`); Check usage | Lets the portal show where each subscription stands in near real time |
| Orders (SIM swap, suspend) | Order lifecycle (`ACCEPTED`, `FULFILLING`, `COMPLETED`, `FAILED`); cancelling an order; top-ups; activating a pSIM; a new eSIM with its QR code | Order tracking and self-service orders follow from these states. Swap and suspend aren't named in the recipes |
| SIM assignment ("not available … yet") | eSIM profile lifecycle by ICCID; nothing about users or assignment | Assigning a SIM to a person probably sits in the portal or MDM layer, not in Connect |
| Reports and analytics | Subscriptions reports, with filters | A base for the portal's reports and exports |
| Catalogue | Product catalogue | Plans shown and ordered in the portal |

One small finding for the docs: the notification type is written `SUBSCRITPION_END` once and `SUBSCRIPTION_END` four times on the same page.

## How the providers write (stylometric profile)

![Heatmap of stylometric features per provider](stylometry-heatmap.png)

Made as in the EURO study:
- **Measures:** rates per 1,000 words on the same pages as the matrix, with z-scores against the group mean of the 7 providers and a voice archetype per provider.
- **Features:** the general ones come from EDZIO's English pack; five telecom ones were added: technical, cost and billing, control and insight, security, travel.
- **Files:** `stylometry.json` (schema-checked) and the chart above; the tool is `tools/edzio/studies/1global/04_stylometry.py`.

| Provider | Voice (archetype) | Strongest features (z) |
|---|---|---|
| 1GLOBAL | technical: network, eSIM, API | scale claims +2.4, technical +1.7, superlatives +1.5 |
| BetterRoaming | cost | imperatives −2.0, word length −1.5, cost +1.4 |
| emnify | control | numeric outcomes +2.4, control and insight +1.5 |
| Airalo Partners | security | hedges +1.5, security +1.5, we +1.1 |
| Holafly Business | travel | travel +2.2, we −1.9, word length −1.6 |
| Ubigi Business | cost | sentence length −2.0, you −1.8, cost +1.5 |
| Vodafone Business | security | security +1.6, control +1.4, hedges +1.4 |

**Reading:** 1GLOBAL writes about itself and its infrastructure. It says "we" more than "you" (+1.0 against −0.6), and it is below the group on control and insight (−0.6) and on cost (−0.5). Those are the themes an IT admin or finance owner buys a portal for, and where emnify, Vodafone, Ubigi and BetterRoaming lead. This fits finding 1: the portal's value isn't in the copy. The numeric-outcomes feature comes from the health pack, so read emnify's +2.4 as a lot of figures, not as proven outcomes.

## Alerts already run as a service (BRO-283, 18 Dec 2026)

1GLOBAL's public enterprise support ([High Usage Alert Overview](https://www.1global.com/support/enterprise/high-usage-alert-overview))
describes **High Usage Alerts** and **Spend Alerts** already in service:
- usage alerts when **10% of each plan allowance remains** (default), for voice, text and data;
- spend alerts when out-of-bundle spend passes a set level, **in the home country's currency**;
- SMS to the end user, email to the account administrator or bill-payer; shared plans alert the administrator only;
- alert profiles are changed **by calling 1GLOBAL Customer Service**.

So the gap is not alerts but **managing them in the portal yourself**, which matches the launch note ("high usage
alert management … not available in the new portal yet"). Note the two thresholds: the support page's 10% remaining
(90% used) against the Connect API's `USAGE_THRESHOLD` at 80%. The v1 line "an enterprise alert needs thresholds per
account and spend in money" undersells what runs today; v2 (BRO-287) and the concept (BRO-286) start from this.

## Persona panel and MAGI review (BRO-284, 18 Dec 2026)

One model (Sonnet) read each provider's stored business pages as an IT admin, a finance controller and a travel
manager: 21 readings, 63 answers, every yes or no backed by a verbatim quote (none dropped). Model work, never people.
The panel saw the first 12,000 characters of each provider's text, so a late page may be missed.

**It caught two v1 matrix cells that the capture contradicts (already true on 15 Dec):**
- 1GLOBAL's enterprise page names the "1GLOBAL Connectivity Management Portal" and says "Our connectivity dashboards
  gives you a perfect overview of your employee usage". The cell "Portal or dashboard: pass (release notes)" should be
  "pass", and EP1 then passes.
- The same page says "Oversee eSIMs, users, administrators, and alerts worldwide with ease", while the launch note says
  high usage alert management is not in the new portal yet. "Usage and spend alerts: fail (not yet in the new portal)"
  undersells the sales page; with the support article (alerts run as a service, changed by calling), the accurate
  reading is: alerts are promised and run, their management is not yet self-service in the new portal.
- Still true: roles (Admin, IT, Reporting), SSO, multi-account views and geographic insights appear only in the
  release notes.

For finance, the panel found no answer on alerts or invoices in 1GLOBAL's pages, and "no" on public prices ("Request plan").

MAGI (one call, three readings) raised 4 objections, all from Casper: EP1's detail reads as a contradiction (see
above); EP9 for emnify and Ubigi passes from the matrix while the panel, reading less text, found no price; BetterRoaming
EP3 fails while EP4 passes (consistent: alerts documented, but only through people). Proposals, not applied.

## BetterRoaming shares 1GLOBAL's app publisher; apps in aggregate (BRO-285, 18 Dec 2026)

Google Play's developer page for **TP GLOBAL OPERATIONS Limited** lists four apps: BetterRoaming: eSIM for Travel
(`com.truphone.betterroaming`), My Truphone (`com.truphone.esim`), My 1GLOBAL (`com.my1global.my1global`) and 1GLOBAL
SIM Data Settings (`com.truphone.truapp`). 1GLOBAL's own site also calls a `truphone.com` endpoint. So BetterRoaming is
published by the same developer as 1GLOBAL's apps: a sister brand, not an outside competitor. v1 compared them as
competitors; the publication keeps that framing until the owner decides (BRO-287).

Apps each provider links (ratings in aggregate; Apple review text is not read, robots.txt):

| Provider | App | Store | Rating | Count / downloads |
| --- | --- | --- | --- | --- |
| 1GLOBAL | My Truphone | Play | 1.7 | 272 reviews, 50k+ |
| 1GLOBAL | My 1GLOBAL | Play | not shown | 1k+ |
| BetterRoaming | BetterRoaming | Play | not shown | 10k+ |
| Holafly | Holafly | Play / Apple | 4.9 / 4.79 | 106k reviews / 18,626 ratings |
| Ubigi | Ubigi | Play / Apple | 3.6 / 4.51 | 9.23k reviews / 5,358 ratings |
| Airalo | Airalo | Apple | 4.64 | 48,945 ratings |

The apps serve travellers more than enterprise admins; the few reviews a Play page shows (3 each) are a sample, never
a count of opinion. 1GLOBAL's newest app, My 1GLOBAL, has 1k+ downloads and too few reviews for a rating.

## Buying-readiness signals (BRO-289, 18 Dec 2026)

Each provider's linked security, trust, legal and status pages, plus security.txt (9 checks, quote-checked cells, a
recorded review that failed 8 rule hits and qualified 2). On the public pages read: **no provider shows SOC 2, a
sub-processor list, an SLA, a security contact or a trust centre**. 1GLOBAL shows ISO/IEC 27001 and a status page;
its "data processing agreement" quote is about its vendors, not one offered to customers. emnify states regional data
breakouts and runs a status page. Fail means not shown on the pages read, never "not held".

Also fixed on the way: the captures' own robots.txt check ignored Allow rules and longest match, so it skipped
allowed pages (Airalo, Holafly, Vodafone help). `robots.mjs` follows RFC 9309; help pages now read: emnify 26,
Holafly 12, Airalo 4, Vodafone 1. The Decalogue moved for Airalo (3 of 10) and Holafly (4); 1GLOBAL stays 7.

## Accessibility and the European Accessibility Act (BRO-290, 18 Dec 2026)

axe-core on 1GLOBAL's 12 audited business pages at 1440 and 375: all 24 loads answered this time.
- Serious violations: **target-size on 12 of 12 pages** (settles wave 2), color-contrast on 3 (/enterprise,
  /data-roaming-enterprise, the portal preview), scrollable-region-focusable on 1 (the API docs).
- Shared components: a `.text-blue` link style on all 12 pages and the country selector
  (`#autocomplete-button-Country`) on 6: one fix each would reach most of the pages.
- 1GLOBAL's [accessibility statement](https://www.1global.com/legal/accessibility-statement), last updated on
  28.05.2026, says the site "aims to meet" **WCAG 2.1 Level AA**. Target size (2.5.8) is a WCAG 2.2 criterion, so
  those failures don't contradict the stated target; the contrast failures (1.4.3, in 2.1 AA) do. The EAA's
  harmonised standard, EN 301 549 v3.2.1, incorporates WCAG 2.1 AA.
- Statements: only 1GLOBAL and Ubigi link one from the business page (Ubigi's cites French law, no WCAG level).
- axe finds about a third of WCAG problems; 12 pages are a sample, not a conformance audit.

## Friction on the way to sales (BRO-291, 18 Dec 2026)

From each business page, the first call to action that leads to people, followed until a form with an email field
(read, never filled or submitted; robots.txt first):

| Provider | Clicks | Fields | Required | Asks to qualify the lead |
| --- | --- | --- | --- | --- |
| 1GLOBAL | 0 (form on the business page) | 6 | 6 | no (name, email, company, country, phone) |
| emnify | 1 | 10 | 8 | SIMs in the next 12 months, how you heard of it |
| Holafly | 1 ("For Business" → partners site) | 9 | 7 | travelling employees; terms must be accepted |
| Ubigi | 1 | 9 | 9 | books a demo slot: date and time |
| Vodafone | 2 | 6 | 6 | a free-text enquiry |
| Airalo | 1 | 7 | none marked | a free-text "about your business" |
| BetterRoaming | — | — | — | no form: an email link only |

1GLOBAL has the shortest path (no click) but asks nothing about fleet size or use, and requires a phone number, so
the first conversation has to qualify the lead; prices stay behind "Request plan" (the panel). emnify and Holafly
size the lead in the form; Ubigi skips a round trip by booking the slot. Holafly's `/business/` is a blog category;
its sales path starts at the "For Business" link.

## MAGI review (15 Dec 2026)

A single-model review by Claude in the MAGI/ACHIRAL roles: three coders and two adversaries. It is model work, not independent reviewers, and not the owner's check. Each claim was checked against its quote and data. Fixes applied:

- **P1:** finding 3 said only 1GLOBAL and BetterRoaming name both Jamf and Intune. emnify's own launch release names Intune, Omnissa and Jamf (for IoT). Now limited to the pages read, with emnify noted.
- **P1:** Vodafone's "portal" came from a device-security product. The cell now says "device security only".
- **P1:** Ubigi's "cost control" was counted as an alert. It is now not counted.
- **P2:** "every page has 1 or 2 violations" now says "at one width or more", since some pages were clean at 375.
- **P2:** the voice profile's samples mix page types. Now noted in the limits.
- **Held:** the release-note quotes, the API notification facts (80% threshold, registered per SIM, the event-name typo), and the audit figures. Each was checked against its source text.

## Limits

- Public pages only, read once on 15 Dec 2026. No signed-in portal, no customer data.
- The matrix shows what each provider publishes, not what it offers. Keyword matching found the candidates, and a person checked the quotes. Three false matches were dropped (1GLOBAL "SIM swap", Holafly "alerts", BetterRoaming "trial").
- The competitors differ in audience (IoT, partners, travel), so this compares how each presents a portal, not the products themselves.
- The voice profile measures the published copy of a few pages per provider, and each sample mixes page types (Holafly's includes a discount-code page, Vodafone's two security products). It describes writing, never people, and the audiences differ.
- axe finds about a third of WCAG problems. This is a sample of 12 pages, not an audit of the site.

## Sources

- 1GLOBAL: [Enterprise](https://www.1global.com/enterprise) · [Enterprise plans](https://www.1global.com/data-roaming-enterprise) · [Enterprise Portal - Preview](https://www.1global.com/product-releases/b2b-portal/enterprise-portal-preview) · [Enterprise Portal - Launch](https://www.1global.com/product-releases/b2b-portal/enterprise-launch) · [Jamf partnership](https://www.1global.com/partnerships/jamf) · [Jamf: zero-touch eSIM with 1GLOBAL](https://www.jamf.com/blog/zero-touch-deployment-esim-jamf-pro-1global-jnuc-2024/)
- Competitors: [BetterRoaming Enterprise](https://betterroaming.com/enterprise) · [emnify](https://www.emnify.com) · [emnify portal walk-through](https://www.emnify.com/portal-walk-through) · [Airalo Partners](https://partners.airalo.com) · [Holafly Business](https://esim.holafly.com/business/) · [Ubigi Business](https://business.ubigi.com/u4b-enterprise-connectivity/) · [Vodafone Business](https://www.vodafone.com/business)
