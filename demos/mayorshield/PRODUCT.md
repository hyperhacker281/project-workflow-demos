# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

- **The mayor and one clerk of a small Czech town (about 500 residents), sharing the same screens equally.** The mayor is often part-time, older and not technical; the clerk is the office's only other person. (Confirmed 14 Nov 2026.)
- They use it at the **office computer during office hours** (desktop first, decision D34); a phone is the same responsive app for evenings and urgent alerts.
- Job: get through the day's official mail and the town's Facebook page without reading everything, meet legal deadlines, and never send anything wrong.

## Product Purpose

CivicShield reads the town mailbox and the town's own Facebook page, sorts what arrives, prepares answers from the town's published facts, and does nothing until a person clicks. Success: the mayor knows in seconds what needs them today, every legal deadline is met, and repeated questions are answered once and reused.

## Positioning

"Answer once": an answered question becomes a short public fact; the next information request asking the same thing gets a link, and the next rumour gets a calm reply built only from that fact. One shared fact base serves both Act 106 requests and Facebook. A person approves every single action.

## Operating Context

- **Mail (Zákon 106 / Act No. 106/1999 Coll.):** requests must be answered within 15 days; a possibly abusive request can only be refused under § 11a within 7 days of receipt. Emails are sorted into Dnes / Tento týden / Může počkat / Hotovo with a one-line reason, and into a category (Act 106 request, follow-up, other, spam).
- **Facebook (town page):** comments are sorted into seven categories; criticism is the normal default and is never hidden. Only threats, private information and spam can be hidden. Repeated claims are grouped; replies are built from facts and blocked if they contain a number that is in no fact.
- **Fakta:** shared town facts with source, version and a short link; approved answers can become facts.
- **Approve flow:** Schválit / Upravit / Zamítnout on every card; approve opens an undo window (email 10 s, bulk 15 s, Facebook reply 10 s, hide 5 s, publish fact 5 s); the action runs only after it. Every click is logged read-only (Historie).
- Backend contract: `municipal-backend/API_STRUCTURE.md` on the `backend` branch; design reference: `design/wireframes/civicshield-wireframe-v0.9.html` and `docs/demo-script.md` on `docs-design`.

## Capabilities and Constraints

- React 18 + TypeScript + Vite + Tailwind; services switch between sample data (`VITE_USE_MOCKS=true`) and the real API.
- Interface in Czech and English (switch kept, decision D36); content (emails, replies, facts, comments) stays Czech.
- Sending is off in the demo: approved replies show "Odesláno (ukázka)".
- Navigation sits at the **top of the screen** (confirmed 14 Nov 2026).
- Not yet available from the backend: approvals, inbox, facts, overview, audit, system status (sample data until then).

## Brand Commitments

- **Colours: soft beige, easy on the eyes** (user, 14 Nov 2026). Layout stays as built (top tabs) until the user asks to change it; a left navigation bar was raised and deferred.
- Product name **CivicShield**, team **Ypsilon** (D32). Demo town: invented "Obec Dolní Ukázkov".
- Wording: "Možný koordinovaný vzor" is the only wording for patterns – never "bot", "troll" or "attacker". Demo comments use invented Czech names (e.g. Jana Nováková), not real people.

## Evidence on Hand

- Invented demo data only (no real names, towns or organiser material). Union of Towns survey figures in the demo script (45.8 % say requests are a burden; 34.1 % report repeated social-media attacks).
- No measured time savings yet; "Ušetřeno" numbers are demo data and must be labelled so.

## Product Principles

1. **One question per screen:** "What do I need to do now?" The answer comes first, details on request.
2. **Nothing happens without a click, and every click can be undone briefly.**
3. **Always say why** – every item carries a one-line reason and, where it matters, its sources.
4. **Never blame a person:** no scores, no lists of problem senders; labels describe the message.
5. **Honest status:** anything simulated or demo is labelled.

## Accessibility & Inclusion

Older, non-technical users: large readable text (≥ 18 px body), plain Czech with no technical words on screen, tap/click targets ≥ 44 px, strong colour only for urgent items, never colour alone to carry meaning, full keyboard use.
