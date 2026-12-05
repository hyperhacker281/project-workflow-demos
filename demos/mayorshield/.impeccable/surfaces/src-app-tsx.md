---
version: 1
slug: "src-app-tsx"
primary_target: "src/App.tsx"
related_targets: []
---

# Surface: CivicShield app (all screens)

Mode: Operate. Users: mayor and one clerk of a ~500-resident Czech town, office computer, daylight. Task: see what needs them today, read each letter or comment, send or decline the prepared answer, keep legal deadlines. Constraints: PRODUCT.md (plain Czech, ≥18 px, ≥44 px targets, red only for today/urgent, nav at the top, CS/EN switch). User steer: "keep it simple".

## Direction contract

THESIS: Every task is a letter on the desk and every decision leaves a receipt slip. Refuses the admin-inbox default of a list pane, a detail pane, badges and dashboards.

OWN-WORLD: Warm letter paper (#faf6ee) on a soft beige desk (#ede6d8) – beige pinned by the user on 14 Nov for low glare; warm dark ink (#2e2a24); one muted blue (#33507f) for the action; brick red (#a03826) reserved for "needs you today"; receipt-green slips (#e6ecd6) for what is done; pale yellow (#f2e3b0) only for "ukázka/simulace". Sheets are plain rectangles (12 px corners) with a ruled address window; no textures, no shadows. Atkinson Hyperlegible throughout.

STORY: The mayor sees one sentence saying how many letters wait, reads each as a letter, sees the deadline drawn to scale, sends the prepared reply with one button, gets a receipt slip he can undo, and learns nothing happens without his click.

FIRST VIEWPORT: Top bar of plain tabs with counts (Dnes · Pošta · Facebook · Fakta · Nastavení), language at right. Centered column ~760 px: date, then "Dnes na vás čekají 3 dopisy." at 34 px. Below, letter sheets stacked; each shows sender and subject in the address window, one plain reason, a deadline bar scaled to the legal limit, and one big blue "Přečíst a odpovědět" at the sheet's bottom right.

FORM: Dopis a doručenka, grounded list #4 (podatelna stamp, úřední deska, wall calendar, letter and receipt, zpravodaj, obecní rozhlas, enamel signs); seed key c9ed5878 (re-roll 1). Signature interaction: sending tears off a receipt slip with a live countdown and "Vrátit"; raises: one letter owns the reading view, deadline bars to exact scale, tabs show every section's count, only the item in hand in full colour.

FINISH: unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, DESIGN.md, and every shipping raster carrying its provenance
