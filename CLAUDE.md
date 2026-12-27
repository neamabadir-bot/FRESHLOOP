# CLAUDE.md

Guidance for Claude Code when working in this repository.

## What this is

FRESHLOOP is a mobile-first web app that helps students keep track of the food they have at home and use it before it expires. It is a university project. The scope is the first version (MVP) in the project specification plus recipe suggestions (spec section 8); `README.md` lists the features and what is left for later stages. Don't add features that are not in the specification.

## Commands

```bash
npm install
npm run dev      # API on http://localhost:3001, app on http://localhost:5173 (open this one)
npm test         # all tests (Vitest)
npx vitest run tests/receiptParser.test.js   # one test file
npm run build    # production build into dist/
npm start        # serves dist/ and the API from one server
```

`npm run dev` needs a `.env` file; copy `.env.example` and follow README section 2b. The tests need neither `.env` nor a network connection.

## Architecture

- `src/`: React 18 + Vite. `src/api.js` sends every request to `/api` with the user's Neon Auth token. Vite proxies `/api` to port 3001 in development.
- `server/`: Express API. `app.js` holds all routes and exports `createApp(db, options)`, so tests can pass in their own database, date and token check. `index.js` starts it.
- **Database:** Neon Postgres. The schema is the `SCHEMA` string in `server/db.js` and runs every time the server starts, so each statement must be safe to run repeatedly.
- **Sign-in:** Neon Auth. The browser talks to it directly and passwords never reach this server. `server/auth.js` verifies the token and links it to a row in `users` through `auth_user_id`.
- **Receipt scanning:** Tesseract.js runs in the browser. `src/lib/receiptParser.js` turns the text into products.
- **Recipes:** `server/recipes.js` matches inventory product names to `server/recipeData.js` with fixed rules, not AI. A new ingredient needs its names in both languages.

## Rules that must keep working

- Nothing from a receipt is saved before the user reviews and confirms it.
- Expiry dates are entered or confirmed by the user. Never show an estimate as a certain date.
- "Use by" (safety) and "best before" (quality) are different and stay separate.
- Alerts are created 3 days before the date and on the date, and only for users who have alerts turned on.
- Products are never removed automatically. On the expiry date they get the status "needs check".
- Recipes never use a product past its "use by" date.
- Every query on a user's data filters by `user_id`.

## Conventions

- All text on screen goes through `src/i18n.jsx`, in both English and Hebrew. Hebrew is right-to-left, so use logical CSS (`inset-inline-start`, `text-align: start`).
- Colours are CSS variables at the top of `src/styles.css`.
- Dates are `YYYY-MM-DD` strings without a time zone.

## Neon

The project is `quiet-moon-71214997` (freshloop).

- `dev` branch: development. Local `.env` files point here.
- `production` branch: only for the deployed app. Never use it for development or testing.
- Each branch has its own Neon Auth URL and its own users. `DATABASE_URL` and the two auth variables must come from the same branch.
- `VITE_NEON_AUTH_URL` is built into the app by `npm run build`, so it must be set before building.
- Starting the server changes the schema of the database it is connected to. Check which branch that is first.

## Deployment

The app runs on Railway, in the project FRESHLOOP, as one service (`freshloop`) with two environments:

| Git branch | Railway environment | Neon branch | Site |
|---|---|---|---|
| `dev` | dev | `dev` | https://freshloop-dev.up.railway.app |
| `main` | production | `production` | https://freshloop-production-a3c53a44.up.railway.app |

- Each environment is set to deploy when its Git branch is updated.
- The environment variables are stored in Railway. After changing `VITE_NEON_AUTH_URL`, the app has to be built again.
- If a site's address changes, add the new one as a trusted domain in Neon Auth on the matching branch, or sign-in stops working.

## Workflow

1. Create a branch from an up-to-date `dev`. Don't commit to `dev` or `main` directly.
2. Run `npm test` and `npm run build`.
3. Open a pull request into `dev`. GitHub Actions runs the same checks.
4. After the merge, check the change on the dev site.
5. Open a pull request from `dev` into `main` to release it to production.

Merge a pull request only after the project owner approves it.

Never commit `.env`, connection strings or passwords. This repository is public.
