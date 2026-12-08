# Screenshots for the manual pages

Scripts that produce the screenshots and UI labels of the online guides from a **local** Claimity stack. They are
not part of the build or of CI; run them by hand when the web app's screens or labels change.

| Guide            | Page                                  | Images in `public/assets/<locale>/manual/` |
| ---------------- | ------------------------------------- | ------------------------------------------ |
| `expert-export`  | `app/[locale]/manual/expert/export/`  | `expert-export/` (11 per language)         |
| `insurer-import` | `app/[locale]/manual/insurer/import/` | `insurer-import/` (10 per language)        |

| Script                       | What it does                                                                                   |
| ---------------------------- | ---------------------------------------------------------------------------------------------- |
| `labels.mjs`                 | Rewrites each guide's `ui-labels.ts` from the web app's locale files (all four languages)      |
| `capture-expert-export.mjs`  | Takes the screenshots of the expert-export guide as PNG into a temp folder                     |
| `capture-insurer-import.mjs` | Takes the screenshots of the insurer-import guide as PNG into a temp folder                    |
| `convert.mjs`                | Converts the PNGs to WebP in `public/assets/…` and rewrites each guide's `screenshots.ts`      |
| `common.mjs`                 | Shared paths: the list of guides (`GUIDES`), temp folders, the web app's directory and locales |
| `browser-tools.mjs`          | Shared browser helpers: session, demo user, cropping and hiding of page parts for a screenshot |

## Requirements

- The Claimity web app repository is checked out and its local stack runs (default `http://localhost:3000`).
- `npm ci` was run in the web app's `apps/frontend` (the scripts use its `esbuild` and `sharp`) and here.
- Fresh sessions: in `apps/frontend` run `npx playwright test --project=setup`. It writes `e2e/.auth/expert.json`
  and `e2e/.auth/insurer.json`; sessions expire after a few hours.
- Expert export: the expert organization has at least one accepted case.
- Insurer import: the signed-in insurer user is an administrator of the organization. No connection has to exist.

## Run

```bash
export CLAIMITY_FRONTEND_DIR=/path/to/claimityWebApp/apps/frontend

node scripts/manual-screenshots/labels.mjs
node scripts/manual-screenshots/capture-expert-export.mjs    # all languages; or: … de fr
node scripts/manual-screenshots/capture-insurer-import.mjs   # all languages; or: … de fr
node scripts/manual-screenshots/convert.mjs                  # all guides; or: convert.mjs insurer-import
npm run typecheck
```

Optional: `CLAIMITY_URL` (another local address), `CLAIM_ID` (expert export: a specific case instead of the first
one found).

## Demo data

The screenshots are published, the local test data is not meant to be. The capture scripts therefore answer the
relevant requests in the browser themselves; nothing is written to the database and no external system is called.

- `capture-expert-export.mjs` stubs the export forms, the target and the external reference and replaces the
  content of the case, the people and the insurer by sample values before the page sees them.
- `capture-insurer-import.mjs` stubs everything below `/api/insurers/<org>/external/…`: a sample connection, two
  queries, the answer of the claims system, the mapping with a value table and the prefilled draft.
- Both overwrite the signed-in user's name and e-mail in the sidebar and the organization's name.

Look through the images in the temp folder (printed path `…/claimity-manual-screenshots/<guide>/<locale>/`) before
running `convert.mjs`, in case a new screen shows data the script does not replace yet.

## When the app changes

The scripts find elements by the app's own labels and by a few ids. If a step times out, that element was renamed
or moved; adjust the step in the capture script. `capture-insurer-import.mjs` then also writes `_error.png` into
the temp folder: the page as it looked when the step failed.

A new label for a guide: add its key to the guide's list in `labels.mjs`, run it, and use `ui.<key>` in
`messages/*.ts`.

A new guide: add it to `GUIDES` in `common.mjs`, add its label keys to `labels.mjs` and write a
`capture-<guide>.mjs` on top of `browser-tools.mjs`.
