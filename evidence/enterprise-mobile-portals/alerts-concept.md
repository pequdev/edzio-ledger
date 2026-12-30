# Usage and spend alerts in the enterprise portal: a concept (BRO-286)

Study `1global`, 18 Dec 2026. Built only on public, signed-out pages (sources at the end). Neutral: it describes a
capability any enterprise mobile portal could offer, starting from what 1GLOBAL already runs. Not a claim about
1GLOBAL's roadmap or internals.

## What already exists (public facts)

| Fact | Source |
| --- | --- |
| High Usage Alerts fire when **10% of each plan allowance remains**, for voice, text and data (the default threshold) | Support: High Usage Alert Overview |
| Spend Alerts fire when out-of-bundle spend passes a predefined level, **in the home country's currency** | same |
| Individual plans: SMS to the end user, email to the Account Administrator. Shared plans: the administrator gets in-bundle and spend alerts by email; end users get SMS only for spend | same |
| Alerts are free and on by default; "different alerting profiles" exist and are changed **by calling Customer Service**; accounts can opt out | same |
| The new Enterprise Portal launched without **high usage alert management** and **SIM assignment**, which the legacy portal had; "our team works to complete these gaps" | Release note: Enterprise Portal launch |
| The new portal has role-based permissions (**Admin, IT, Reporting**) and geographic and out-of-bundle insights | Release note: Enterprise Portal preview |
| The Connect API sends `USAGE_THRESHOLD` at a **fixed 80%** of a plan, through a webhook registered per SIM | Connect docs: notifications |
| The enterprise sales page promises to "oversee eSIMs, users, administrators, and alerts" | 1GLOBAL Enterprise page |

Two thresholds are public: 90% used on the support page, 80% in the API. Read together, the gap is not alerting but
**who can change an alert, and where**: today a phone call, not the portal.

## Who needs what (from the task map and the persona panel)

| Reader | Job | What blocks it today (public pages) |
| --- | --- | --- |
| Finance controller | Know before spend goes over budget, per cost centre or country | Sales pages answer nothing on alerts or invoices (panel); spend levels change by phone |
| IT admin | Set sensible thresholds per group (travellers, tablets, shared plans) and stop noise | Profiles are account-wide and changed by phone; end users on tablets may miss the SMS |
| Travel manager | Warn travellers before a trip's data runs out | Alerts are per plan, not per trip or traveller group |

## The concept: alert profiles you manage yourself

1. **Alerts page** in the portal: the profiles that apply today (account default, shared plans, individual plans),
   each with its usage threshold, spend level and currency, and who is told by SMS or email. Read-only for the
   Reporting role, editable for Admin.
2. **Edit a profile**: usage threshold as % remaining (default 10%), spend level in the account's currency,
   recipients (end-user SMS on or off; administrator and bill-payer emails), with a preview of who would have been
   alerted last month.
3. **Profiles per group**: apply a profile to a group of lines (a country, a cost centre, tablets), so the default
   stays for everyone else.
4. **Change log**: who changed which profile and when, visible to Admin and Reporting.
5. **API parity**: the same profiles readable and writable through the customer API, and an account-level
   threshold event beside the per-SIM `USAGE_THRESHOLD`, so a customer's own tools see what the portal sees.

What it deliberately does not do: invent new alert types, change billing, or alert on content. It moves an existing
service from the phone to the portal.

## How it could be measured

- Share of profile changes made in the portal against calls to Customer Service (target: most of them).
- Time from a request to a changed profile (today: a call; target: minutes).
- Out-of-bundle charges per line after an alert, against before.
- Opt-outs: whether self-service lowers them (alerts tuned instead of switched off).

## Open questions (only the team can answer)

1. Are the legacy portal's profiles the same as the support page's (10% remaining, home-currency spend)?
2. Is the 80% API threshold and the 90%-used support default the same mechanism or two?
3. Do customers mostly change thresholds, recipients or spend levels when they call?
4. Can profiles already differ by group in the platform, or only per account?

## Mock-up (owner's call)

Built 18 Dec 2026: `mockup/alerts.html`, one clickable screen (alerts page and edit panel) with synthetic data and generic names, imitating no
product. Admin edits a profile with a live "who would have been alerted last month" preview; the change is logged; the Reporting role sees the same page read-only. Checked at 1440 and 375.

## Sources (read 15 and 18 Dec 2026, signed out)

- https://www.1global.com/support/enterprise/high-usage-alert-overview
- https://www.1global.com/product-releases/b2b-portal/enterprise-launch
- https://www.1global.com/product-releases/b2b-portal/enterprise-portal-preview
- https://www.1global.com/telco-as-a-service/docs/recipes/notifications
- https://www.1global.com/enterprise
- Study data: `capture/2026-12-18/help.json`, `tasks.json`, `panel.json`; `capture/2026-12-15/release-notes.txt`
