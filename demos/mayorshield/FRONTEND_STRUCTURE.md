# Frontend structure

> **14 Nov 2026: out of date.** The team chose the MayorDesk design; the screens and files listed below (pages/, components/, i18n/cs.ts) were removed. The current layout is in [`README.md`](README.md) → Design. Sections 1 (who it is for) and the rules still apply.

**Read this before you (or Cursor) write frontend code.** It says which file each screen and part lives in. The files already exist and are empty on purpose, so nobody creates the same file twice and we avoid merge conflicts. The backend contract (endpoints and JSON) is in [`../municipal-backend/API_STRUCTURE.md`](../municipal-backend/API_STRUCTURE.md).

> Tip for Cursor: add both files to the chat (`@FRONTEND_STRUCTURE.md @API_STRUCTURE.md`) and say which screen you are building.

## 1. Who it is for

A mayor of a small town who is not technical. **If a 10-year-old could not use a screen, it is too complicated.**

1. **One question per screen:** "What do I need to do now?"
2. **Three piles, three colours.** Dnes (needs you today) · Tento týden · Může počkat. Strong colour only for "Dnes".
3. **One big button per card.** Approve is the big one; Edit and Reject are smaller.
4. **Plain Czech, short sentences.** No "classifier", "score", "API", "pending". All text lives in `src/i18n/cs.ts` (Czech, default) and `src/i18n/en.ts` (English); the CS/EN switch in the top bar changes language.
5. **Always say why.** Every email and card shows one line of reason ("Lhůta končí za 2 dny").
6. **Nothing is final without a click, and a click can be undone** for 5 seconds ("Vrátit").
7. **Phone first:** one column, buttons at least 44 px high, text at least 16 px.
8. **Never blame a person.** No scores, no "problem sender" lists. Labels describe the email, not the sender.
9. **Honest status:** demo or simulated parts carry a visible label.

## 2. Screens

```
Home  (/home, later "/")
┌──────────────────────────────────────────────┐
│ Dobré ráno. 2 věci na dnes, 4 odpovědi čekají │
│ ┌────────┐ ┌──────────────┐ ┌──────────────┐ │
│ │ DNES 2 │ │ TENTO TÝDEN 5│ │ MŮŽE POČKAT 14│ │
│ └────────┘ └──────────────┘ └──────────────┘ │
│ [  Schválit všechny 4 připravené odpovědi  ] │
│ Připravené odpovědi: card · card · card …    │
└──────────────────────────────────────────────┘
```

| Route | File | What it shows | Backend |
|---|---|---|---|
| `/home` | `pages/Home.tsx` | greeting line, three piles, bulk approve bar, ready replies | `GET /inbox/summary`, `GET /approvals?status=pending` |
| `/inbox/:pile` | `pages/Inbox.tsx` | emails in one pile | `GET /inbox/emails?pile=` |
| `/mail/:id` | `pages/MailDetail.tsx` | summary, numbered questions, reply draft, Approve / Edit / Reject | `GET /inbox/emails/{id}`, `/approvals/{id}/*` |
| `/approvals` | `pages/Approvals.tsx` | every card waiting for a click, all modules | `GET /approvals` |
| `/act106/:id/misuse` | `pages/MisuseSheet.tsx` | § 11a sheet: countdown, evidence for and against, decision | `/act106/requests/{id}/misuse-*` |
| `/facts` | `pages/Facts.tsx` | town facts | `/facts` |
| `/queue` | `pages/ReviewQueue.tsx` | flagged comments | `/social-media/queue` |
| `/claims` | `pages/Claims.tsx` | repeated claims and reply drafts | `/social-media/claims` |
| `/proof/:id` | `pages/ProofFile.tsx` | proof file | `/social-media/proof-files/{id}` |
| `/settings` | `pages/Settings.tsx` | mailbox and Facebook connection status | `GET /inbox/status` |

All these routes are **already registered in `src/App.tsx`**. The old scaffold pages (`Dashboard`, `Act106`, `SocialMedia`, `FactCheck`, `CitizenPortal`) still work; when `Home` is ready, make it the `/` route and remove `CitizenPortal` (we do not build a citizen portal).

## 3. Files

```
src/
├── pages/            one file per screen (table above)
├── components/       shared parts
│   ├── PileCard.tsx        one pile on the home screen
│   ├── MailRow.tsx         one email in a list
│   ├── ApprovalCard.tsx    draft + reason + evidence + three buttons (same for every module)
│   ├── BulkApproveBar.tsx  "Schválit všech N odpovědí" + confirm
│   ├── DeadlineChip.tsx    "zbývají 2 dny"
│   ├── CategoryBadge.tsx   plain label for a category
│   ├── HighlightedText.tsx text with trigger_spans highlighted
│   ├── ReplyDraft.tsx      editable draft; blocked state shows why
│   ├── UndoToast.tsx       5-second "Vrátit"
│   ├── StatusLabel.tsx     working / simulated / demo
│   └── EmptyState.tsx      "Hotovo, nic na vás nečeká"
├── services/
│   ├── client.ts     the one axios instance
│   ├── inbox.ts      /inbox/*
│   ├── approvals.ts  /approvals/*
│   ├── act106.ts     /act106/*
│   ├── facts.ts      /facts/*
│   ├── social.ts     /social-media/*
│   ├── mock/         invented sample data, same shapes as the API
│   └── api.ts        old scaffold file: leave it, move calls out step by step
├── types/            one file per area, matching the backend JSON
└── i18n/            cs.ts + en.ts: every label and sentence; index.tsx: useI18n()
```

## 4. Rules that avoid merge conflicts

1. **One file, one owner at a time.** Say in the team chat which file you are taking.
2. **Do not edit `App.tsx`** for a new route: they are all there. Do not put new calls into `services/api.ts`: use the file for your area.
3. **No text inside components.** Add the label to `i18n/cs.ts` **and** `i18n/en.ts` (the build fails if en.ts misses a key), then read it with `const { t } = useI18n(); t.piles.today`. Every request already sends `Accept-Language` (set in `services/client.ts`), so the backend's `reason`, `headline` and similar sentences arrive in the chosen language; a screen that shows them should put `lang` from `useI18n()` in its fetch `useEffect` dependencies so it reloads after a switch.
4. **Types come from the backend contract.** If a shape must change, the backend owner changes `API_STRUCTURE.md` first.
5. One pull request per screen, into `frontend`. Commit format: `feat(frontend): home screen piles`.

## 5. Working before the backend is ready

- `VITE_USE_MOCKS=true` (default in `.env.example`): each service function returns data from `services/mock/<area>.ts`.
- When an endpoint is real, switch that one function to `client.ts` and say so in the pull request.
- Mock data is invented: invented names, invented Czech emails and comments.

## 5a. Tracking backend changes

```bash
npm run backend:changes          # new backend commits since your last check + endpoint status
npm run backend:changes -- --all # everything not yet in this branch
```

It fetches `origin`, lists backend commits on every other branch, the API and schema files that differ from `frontend`, and which endpoints in `API_STRUCTURE.md` already exist in code on `backend`. Use it to decide which service function can stop using mocks. It never merges or pushes.

## 6. Behaviour to get right

| Thing | Rule |
|---|---|
| Buttons | Shown only if the card's `allowed_actions` lists them |
| Blocked draft | Shows `blocked_reason`, no Approve button |
| Approve | Card disappears, "Vrátit" toast for 5 seconds, then it is final |
| Bulk approve | Confirm step: "Odeslat 4 odpovědi? Každá jde zvlášť svému žadateli." |
| Demo sending | `reply_status = sent_demo` shows "Odesláno (ukázka)" |
| Deadlines | Words, not dates only: "zbývají 2 dny" |
| § 11a sheet | Two columns, "pro" and "proti"; no total, no traffic light |
| Colours | Criticism and ordinary mail are neutral; strong colour only for threats and "Dnes" |

## 7. Run

```bash
cd municipal-frontend
cp .env.example .env
npm install
npm run dev      # http://localhost:5173
```
