---
name: CivicShield
description: Dopis a doručenka – every task is a letter on the desk, every decision leaves a receipt slip.
colors:
  desk: "#ede6d8"
  paper: "#faf6ee"
  white: "#ffffff"
  ink: "#2e2a24"
  mute: "#665c4d"
  line: "#dcd2c0"
  rule: "#e9e1d2"
  pen: "#33507f"
  pen-hover: "#294268"
  pen-tint: "#e9e6e2"
  stamp: "#a03826"
  stamp-tint: "#f5e3da"
  slip: "#e6ecd6"
  slip-ink: "#3b5622"
  slip-edge: "#c2cfa4"
  note: "#f2e3b0"
  note-ink: "#5e4a08"
typography:
  display:
    fontFamily: "Atkinson Hyperlegible, system-ui, sans-serif"
    fontSize: "34px"
    fontWeight: 700
    lineHeight: 1.25
    letterSpacing: "-0.01em"
  headline:
    fontFamily: "Atkinson Hyperlegible, system-ui, sans-serif"
    fontSize: "28px"
    fontWeight: 700
    lineHeight: 1.375
    letterSpacing: "-0.01em"
  title:
    fontFamily: "Atkinson Hyperlegible, system-ui, sans-serif"
    fontSize: "1.5rem"
    fontWeight: 700
    lineHeight: "2rem"
    letterSpacing: "-0.01em"
  subject:
    fontFamily: "Atkinson Hyperlegible, system-ui, sans-serif"
    fontSize: "1.25rem"
    fontWeight: 700
    lineHeight: 1.375
  body:
    fontFamily: "Atkinson Hyperlegible, system-ui, sans-serif"
    fontSize: "1.125rem"
    fontWeight: 400
    lineHeight: "1.75rem"
    fontFeature: "tnum"
  letter-text:
    fontFamily: "Atkinson Hyperlegible, system-ui, sans-serif"
    fontSize: "1.125rem"
    fontWeight: 400
    lineHeight: 1.625
  label:
    fontFamily: "Atkinson Hyperlegible, system-ui, sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: "1.5rem"
  stamp:
    fontFamily: "Atkinson Hyperlegible, system-ui, sans-serif"
    fontSize: "1rem"
    fontWeight: 700
    letterSpacing: "0.025em"
rounded:
  sm: "0.125rem"
  md: "0.375rem"
  lg: "0.5rem"
  xl: "0.75rem"
  2xl: "1rem"
  full: "9999px"
spacing:
  xs: "0.25rem"
  sm: "0.5rem"
  md: "1rem"
  lg: "1.25rem"
  xl: "1.5rem"
  2xl: "2rem"
  section: "2.5rem"
  sheet: "760px"
components:
  button-primary:
    backgroundColor: "{colors.pen}"
    textColor: "{colors.white}"
    typography: "{typography.body}"
    rounded: "{rounded.xl}"
    padding: "0.5rem 1.75rem"
    height: "3.5rem"
  button-primary-hover:
    backgroundColor: "{colors.pen-hover}"
  button-outline:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.pen}"
    rounded: "{rounded.xl}"
    padding: "0.5rem 1.25rem"
    height: "3rem"
  button-text:
    textColor: "{colors.pen}"
    typography: "{typography.body}"
    height: "3rem"
  button-text-quiet:
    textColor: "{colors.mute}"
    typography: "{typography.body}"
    height: "3rem"
  letter-sheet:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink}"
    rounded: "{rounded.xl}"
    padding: "1.25rem"
  address-window:
    backgroundColor: "{colors.white}"
    rounded: "{rounded.md}"
    padding: "0.75rem 1rem 1rem"
  stamp-today:
    textColor: "{colors.stamp}"
    typography: "{typography.stamp}"
    rounded: "{rounded.md}"
    padding: "0.125rem 0.5rem"
  receipt-slip:
    backgroundColor: "{colors.slip}"
    textColor: "{colors.slip-ink}"
    rounded: "{rounded.xl}"
    width: "520px"
  sheet-blocked:
    backgroundColor: "{colors.stamp-tint}"
    textColor: "{colors.stamp}"
    rounded: "{rounded.xl}"
    padding: "1rem"
  sheet-locked:
    backgroundColor: "{colors.pen-tint}"
    textColor: "{colors.ink}"
    rounded: "{rounded.md}"
    padding: "1rem"
  demo-note:
    backgroundColor: "{colors.note}"
    textColor: "{colors.note-ink}"
    typography: "{typography.label}"
    rounded: "{rounded.md}"
    padding: "0.5rem 1rem"
  nav-tab:
    textColor: "{colors.mute}"
    typography: "{typography.body}"
    height: "3.5rem"
    padding: "0 1rem"
  nav-tab-active:
    textColor: "{colors.ink}"
  nav-count:
    textColor: "{colors.ink}"
    typography: "{typography.label}"
    rounded: "{rounded.full}"
    padding: "0 0.5rem"
  language-switch-active:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.white}"
    rounded: "{rounded.md}"
    height: "2.75rem"
  input-search:
    backgroundColor: "{colors.white}"
    textColor: "{colors.ink}"
    rounded: "{rounded.xl}"
    height: "3.5rem"
    padding: "0 1rem"
---

# Design System: CivicShield

## Overview

**Creative North Star: "Dopis a doručenka" (the letter and the receipt)**

Every task is a letter lying on a soft beige desk, and every decision tears off a receipt slip. The mayor of a small Czech town reads one letter at a time on warm paper, sees its legal deadline drawn to scale, signs the prepared answer with one blue button, and gets a green slip he can take back for a few seconds. The world borrows from the town office's own objects: the podatelna stamp, the ruled address window of an envelope, the tear-off doručenka.

The screen is calm and low-glare by design: beige desk, cream paper, warm dark ink, a single muted blue for the act of deciding. Colour is a signal, never decoration. Density is low: one centered column of sheets (760px), large type (18px root), 44px+ targets, plain tabs across the top. No dashboards, no list/detail split, no badges in strong colour.

Sheets are flat rectangles with gently curved corners and a hairline border. Depth comes from paper-on-desk tone, not shadows. The one piece of choreography is the receipt slip: it rises once and its countdown drains.

**Key Characteristics:**
- Paper sheets (cream) on a beige desk, separated by tone and a hairline, never by shadow.
- Ruled address window at the top of every letter: who and what, before anything else.
- One solid blue action per screen, at the sheet's bottom right.
- Red means "today/urgent", green means "done", yellow means "demo/simulated". Nothing else gets those colours.
- Deadlines are drawn as segmented bars at the true legal scale (15 days to answer, 7 days for § 11a).
- Decisions leave stacked receipt slips with a pending verb, the object's name, and an undo countdown.

## Colors

A warm, low-glare paper palette: two beige neutrals, warm ink, and four signal colours each bound to exactly one meaning.

### Primary
- **Fountain-Pen Blue** (pen): the only action colour. Solid fill on the one primary button per screen, outline on secondary letter actions, link and text-button colour, active-tab underline, focus ring, caret and native accent. Hover deepens to **Blotted Pen** (pen-hover).
- **Pen Wash** (pen-tint): quiet background for explanatory notes, e.g. the locked sheet ("decide § 11a first") and "fact missing" hints.

### Secondary
- **Podatelna Brick** (stamp): reserved for "needs you today" and urgency. The rotated DNES stamp, the urgent Facebook banner, deadline bars and day counts at 2 days or fewer, the urgent tab count, the blocked-sheet text. **Stamp Blush** (stamp-tint) backs the blocked state.

### Tertiary
- **Receipt Green** (slip) with **Receipt Ink** (slip-ink) and **Perforation** (slip-edge): only for what is done. Receipt slips, handled letters, "sent / hidden / published" confirmations.
- **Notice Yellow** (note) with **Notice Ink** (note-ink): only for "ukázka / simulace", the honest demo and simulation notes.

### Neutral
- **Beige Desk** (desk): page background, sticky top bar (95% with backdrop blur), `theme-color`.
- **Letter Paper** (paper): every sheet, card and the active Facebook sub-tab.
- **White** (white): the address window (at 60%), open text areas, search field, original-letter view, inactive language switch.
- **Warm Ink** (ink): all body text and headings; the active language button fill; at 70% the filled days of a calm deadline bar, at 10% the empty days and the neutral tab count chip.
- **Faded Ink** (mute): secondary text, sender lines, inactive tabs, "why" captions. Meets 4.5:1 on paper.
- **Sheet Edge** (line): sheet borders, top-bar border, tab rule.
- **Ruled Line** (rule): the address window border and in-sheet dividers.

Supporting one-offs in the stylesheet: selection `#d8dde6`, the highlighted trigger words in a comment (`mark`, `#dfe4ec`, 3px radius), scrollbar thumb `#c9bda8`.

### Named Rules
**The One Meaning Rule.** Brick red appears only for "today" or urgent; receipt green only for done; notice yellow only for demo or simulated. If a colour would need a second meaning, use ink or mute instead.

**The One Pen Rule.** Fountain-pen blue is the only action colour, and only one element per screen gets it as a solid fill. Every other action is an outline, an underlined text button, or quiet mute text.

## Typography

**Display Font:** Atkinson Hyperlegible (with system-ui, sans-serif)
**Body Font:** Atkinson Hyperlegible (with system-ui, sans-serif)

**Character:** One legibility-first family for everything, loaded at 400, 400 italic and 700. Hierarchy comes from size and bold alone; tabular numerals are on globally so dates and day counts line up.

The root font size is 18px, so every rem value below is 18px-based (1.125rem body = 20.25px). Headings h1–h3 balance their wrapping and tighten to -0.01em.

### Hierarchy
- **Display** (700, 34px, 1.25): the one sentence at the top of a screen ("Dnes na vás čekají 3 dopisy."), and the Facebook/Fakta page titles.
- **Headline** (700, 28px, 1.375): the subject of the letter in hand, inside its address window.
- **Title** (700, 1.5rem): section heads within the column ("Pošta", "Facebook").
- **Subject** (700, 1.25rem, 1.375): letter subjects in a list, Facebook item titles and quotes, urgent banner title.
- **Body** (400, 1.125rem): the working size for reasons, buttons, tabs, prose. Letter and reply text use 1.625 leading.
- **Label** (400/700, 1rem): sender lines, "why" captions, deadline labels, tab counts, demo notes. This is the floor.
- **Stamp** (700, 1rem, uppercase, 0.025em): the DNES stamp only.

### Named Rules
**The 18px Floor Rule.** Nothing a user must read is smaller than 1rem (18px). Size steps go up from there, never down.

## Layout

A sticky top bar (desk at 95%, hairline bottom border) holds the product name, town and the CS/EN switch on one row, the five tabs on the next, inside a 72rem container with 1rem gutters (2rem from 768px).

Below it, `main` pads 2rem top (3rem from 768px) and 8rem bottom so receipt slips never cover the last action. Content is one centered column, `max-width: 760px` (the sheet width). Sheets stack with 1rem gaps; sections are separated by 2.5–3rem. Sheets pad 1.25rem, 1.5rem from 768px.

The reading view of one letter is the only two-column layout: from 1024px the letter sits left and the prepared answer sheet right (1.5rem gap); below that they stack, letter first.

Responsive behaviour: at phone width primary buttons go full width, the address window and the DNES stamp stack (stamp above), deadline bars stack instead of sitting in two columns, and the receipt slip trims its padding and hides its icon. Breakpoints are Tailwind's defaults (640, 768, 1024px).

## Elevation & Depth

Flat. Depth is paper on desk: cream sheets on a beige ground, each with a 1px warm border. There is no shadow vocabulary. The only layering is the sticky top bar (translucent desk with a small backdrop blur) and the receipt slips, which float fixed at the bottom centre above everything (z-50) and are separated by their green fill and edge, not by a shadow.

### Named Rules
**The Paper-on-Desk Rule.** Separate surfaces by tone and a hairline, never by shadow. A sheet that needs more presence gets a stronger border (pen at 30% for an undecided answer, stamp at 40% for the § 11a decision), not elevation.

## Shapes

Gently curved rectangles. Sheets, slips, primary buttons and the search field use 0.75rem corners; the ruled address window, stamp and notes use a tighter 0.375rem, which reads as an inset window cut into the sheet. Larger panels (Facts cards, Settings box, urgent banner) use the same 0.75rem; there is no 1rem corner. Tab counts are full pills. Deadline segments use 0.125rem.

Two recurring paper devices: the **ruled address window** (white at 60% inside a 1px rule border) and the **perforation**, a 2px dashed slip-edge line across the top of every receipt slip (also used, in line colour, above the read-only history).

## Components

### Buttons
Large, plain, confident; one solid per screen.
- **Shape:** gently curved (0.75rem), at least 3.5rem tall for the primary, 3rem for the rest.
- **Primary:** fountain-pen blue fill, white bold body text, 0.5rem × 1.75rem padding; full width on phones, auto from 640px. Placed at the bottom right of its sheet.
- **Hover / Focus:** hover deepens to pen-hover. Focus everywhere is a 3px pen outline offset 3px with 6px radius. Disabled drops to 60% opacity.
- **Outline:** 2px pen border, pen text, used for every letter in a list except the one in hand, and for the second choice in a pair.
- **Text buttons:** underlined body-size text, pen for "edit text", "back", "show original"; mute (hover ink) for the refusal ("Neodesílat").

### Navigation (top tabs)
- Five plain tabs (Dnes · Pošta · Facebook · Fakta · Nastavení), each a 2px-stroke icon, body-size label, and a neutral count.
- **Default:** mute text, hover ink. **Active:** bold ink with a 0.25rem pen bar along the bottom, rounded on top; `aria-current="page"`.
- **Counts:** ink at 10% fill, bold ink, full pill, at least 1.75rem wide. Counts are neutral on every tab; urgency is never signalled in the nav.
- **Language switch:** a white segmented pair (CS / EN) with a line border; the active code is filled ink with white text; each button is 2.75rem square minimum.
- On phones the tabs wrap; the bar stays sticky.

### Letter Sheet (signature)
- **Container:** paper, 1px line border, 0.75rem corners, 1.25rem padding (1.5rem from 768px). The whole sheet is one link; hover lifts the paper to white at 70%.
- **Address window:** sender line in mute label size, subject in bold below, inside the ruled window.
- **DNES stamp:** for letters due today only. 2px stamp border, stamp text, bold uppercase, rotated −2°, beside the window (above it on phones).
- **Reason:** one plain sentence in body size.
- **Deadline bars:** one segmented bar per legal clock, one segment per day of the full legal period (15 for an answer, 7 for § 11a). Filled days are ink at 70%, empty days ink at 10%; at 2 days or fewer the filled days and the count turn brick. Exposed as `role="meter"`.
- **Action:** bottom right. Solid for the letter in hand (`primary`), outline for the rest.
- **Done:** a handled letter becomes a receipt-green sheet with slip-edge border and no action.

### Approval Sheet
The outgoing sheet for every proposed action: mail reply, Facebook reply, hiding a comment, publishing a fact.
- **Container:** paper, 0.75rem corners; border pen at 30% while undecided, line and 80% opacity once decided.
- **Order:** mute title, optional ruled address window (recipient + subject), the text (editable in a 2px pen-bordered white textarea), a ruled "why" line with evidence, then the decision row.
- **Buttons follow `allowed_actions`:** approve renders the solid primary, edit an underlined pen text button, reject an underlined mute text button. Anything not allowed is not rendered. The row is right-aligned, wraps in reverse so the primary stays at the bottom right.
- **Blocked:** stamp-tint panel with stamp text and a bold "blocked" lead, and no send button.
- **Locked:** a pen-tint note replaces the whole button row when a prior decision is needed (the § 11a choice).
- **Approved / rejected:** a receipt-green line ("sending…" during the undo window, then the done verb) or a mute "not sent" line.

### Receipt Slip (signature)
- Green slip (slip fill, slip-edge border, slip-ink text), 0.75rem corners, up to 520px wide, fixed bottom centre.
- Opens with a dashed perforation line; carries a check icon, a bold message that names the object and uses a pending verb ("Odpověď pro … se odešle"), a countdown line, and a 2px-bordered "Vrátit" button.
- A 0.375rem drain bar along the bottom empties linearly over the undo window. The action runs only when the slip is gone.
- **Stacking:** slips stack bottom-up, up to three; slips with an undo are kept when a new one arrives, plain notices give way.
- **Motion:** `slip-in` rises 24px and fades in over 420ms on cubic-bezier(0.16, 1, 0.3, 1); disabled under reduced motion. `slip-drain` scales the bar from 1 to 0 from the left, linear, for the slip's full duration.

### Status and Notes
- **Demo note:** notice-yellow strip, notice ink, 0.375rem corners, label size, at the bottom of screens with simulated data.
- **Status label:** small pill in Settings, label size: neutral ink at 10% for working, yellow for demo and simulated. Green is not used, because working is not "done".
- **Missing fact:** the "Chybí fakt" hint on Fakta and Facebook is a pen-tint note, not yellow.
- **History:** a collapsible "Historie" under an item, separated by a dashed line rule, ending with a read-only line.

### Inputs / Fields
- **Search:** white field, 1px line border, 0.75rem corners, 3.5rem tall, mute search icon; the border turns pen while focused.
- **Textarea:** white, 2px pen border, 0.75rem corners, body size with relaxed leading.

## Do's and Don'ts

### Do:
- **Do** put every task on a paper sheet (#faf6ee) on the desk (#ede6d8), separated by a 1px line border.
- **Do** open every letter with the ruled address window: sender, then subject.
- **Do** draw legal deadlines as segmented bars at full legal scale (15 days, 7 days), turning brick only at 2 days or fewer.
- **Do** give each screen exactly one solid pen button, at the bottom right of its sheet.
- **Do** render only the actions in `allowed_actions`; explain a blocked or locked sheet in words instead of disabling buttons silently.
- **Do** confirm every decision with a receipt slip that names the object, uses a pending verb, and carries a countdown and "Vrátit".
- **Do** keep tab counts neutral (ink at 10%).
- **Do** keep text at 1rem (18px) or larger and targets at 2.75rem or larger.

### Don't:
- **Don't** use brick red for anything other than "today" or urgent.
- **Don't** use receipt green for anything other than done.
- **Don't** use notice yellow for anything other than demo or simulated.
- **Don't** add shadows to sheets, slips or buttons; use tone and border.
- **Don't** add a second solid blue button to a screen.
- **Don't** colour a tab count to signal urgency.
- **Don't** introduce a second typeface.
