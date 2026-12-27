# FRESHLOOP 🌿

**FRESHLOOP** is a smart food-management app that helps households – starting with **students living alone or with roommates** – know what food they have at home, track expiry dates, and use products before they go to waste.

This repository contains the **first version (MVP)** defined in the project specification (updated version of 1.11.2026, after the lecturer's feedback). It is a mobile-first web app (installable on Android and iPhone home screens) with a Node.js server and a **Neon Postgres** database.

---

## MVP features (spec section 15)

| # | Feature | Where |
|---|---------|-------|
| 1 | Sign up and create a personal account with **email + password**, through **Neon Auth** | `src/pages/Auth.jsx`, `src/neonAuth.js`, `server/auth.js` |
| 2 | **Photograph / scan a supermarket receipt** (phone camera or image) | `src/pages/Scan.jsx` |
| 3 | **Recognise products** with OCR (text recognition) – names, quantities and prices – and show them for approval | Tesseract.js + `src/lib/receiptParser.js` |
| 4 | **Correct details, remove non-food items, add products manually** – nothing is added before the user confirms | Review step in `Scan.jsx`, `src/pages/AddItem.jsx` |
| 5 | **Enter expiry dates**, distinguishing **"use by"** from **"best before"** | `src/components/ItemForm.jsx` |
| 6 | **Inventory management** and quantity updates | `src/pages/Inventory.jsx`, `src/pages/ItemDetail.jsx` |
| 7 | Mark products as **consumed or thrown away** (reason optional) | `src/components/RemoveSheet.jsx` |
| 8 | **Expiry alerts**: 3 days before the date ("check how much is left") and on the date (status **"Needs check"**). Products are **never deleted automatically**. Each user chooses whether to get alerts. | `server/expiry.js`, `server/app.js`, `src/pages/Alerts.jsx` |
| 9 | **Dashboard** showing the inventory and the products that need attention, with the main add / update actions | `src/pages/Dashboard.jsx` |

### Added after the MVP: recipe suggestions (spec section 8)
`server/recipes.js` matches the products in the signed-in user's inventory (by name, in English or Hebrew) to a built-in recipe collection in `server/recipeData.js`. Recipes that use products close to their date come first, products past their "use by" date are never used, and each recipe shows its ingredients, what is missing and the preparation steps. After the user updates the quantity of a product close to its date, recipes that use it are shown on its page. Screens: `src/pages/Recipes.jsx`, `src/pages/RecipeDetail.jsx`.

The spec describes this feature as AI-based. This version uses fixed rules and a fixed collection, **not AI**: it needs no paid service or key, and no inventory data leaves the app.

The trust principles from the spec are built in:
- Expiry dates in this version are always **entered or confirmed by the user** – the app never presents a guess as a certain date.
- "Use by" items past their date are flagged as not to be used; "best before" items show an explanation that the date is about quality, with the limits of what the app can know.

The interface is available in **English and Hebrew** (with right-to-left layout).

### Planned for later stages (not in this MVP, per spec sections 8–12 and 19)
AI-generated recipes and recipe chat (preferences, ingredient substitutes), personal AI agent (text / voice / quick actions), smart shopping list, shared households with invite links and admins, Google / Apple / phone sign-in, AI-estimated shelf life, statistics and money-saving estimates, Arabic and Russian.

---

## Tech stack

- **Front end:** React 18 + Vite, React Router, lucide-react icons, mobile-first CSS (no UI framework)
- **OCR:** [Tesseract.js](https://github.com/naptha/tesseract.js) (Hebrew + English) – runs **on the device**, the photo is never uploaded
- **Sign-in:** [Neon Auth](https://neon.com/docs/auth/overview.md) (managed Better Auth) through `@neon/auth`. Passwords and sessions are handled by Neon Auth; users are stored in the `neon_auth` schema of the same database.
- **Back end:** Node.js + Express. Every API request carries a short-lived Neon Auth token (JWT) that the server verifies with `jose` against the branch's public keys.
- **Database:** [Neon](https://neon.com) serverless Postgres, through `@neondatabase/serverless` (connects over port 443, so it also works on networks that block port 5432). Tests use [PGlite](https://pglite.dev), an in-process Postgres, so they need no network.
- **Tests:** Vitest + Supertest
- **Installable app (PWA):** web manifest + service worker (also used for phone notifications)

## Project structure

```
freshloop/
├── server/
│   ├── index.js          # starts the server (also serves the built app in production)
│   ├── app.js            # REST API: auth, items, receipts, dashboard, recipes, notifications
│   ├── db.js             # Postgres schema + Neon connection
│   ├── auth.js           # verifies Neon Auth tokens, links them to the app's users table
│   ├── recipes.js        # matches the inventory to recipes and ranks them
│   ├── recipeData.js     # recipe collection and ingredient names (English / Hebrew)
│   └── expiry.js         # expiry status + alert rules (3 days before / on the day)
├── src/
│   ├── pages/            # Auth, Dashboard, Inventory, ItemDetail, AddItem, Scan, Recipes, RecipeDetail, Alerts, Settings
│   ├── components/       # BottomNav, ItemForm, RecipeCard, RemoveSheet, shared UI
│   ├── lib/              # receiptParser.js (OCR text -> products), format.js
│   ├── i18n.jsx          # English / Hebrew text
│   ├── neonAuth.js       # Neon Auth client + error messages
│   ├── auth.jsx          # login state (sign up / in / out through Neon Auth)
│   ├── notifications.jsx # unread alerts + phone notifications
│   └── styles.css        # design system (greens, whites, natural tones)
├── public/               # icon, manifest, service worker, samples/sample-receipt.svg
├── tests/                # unit + API tests
└── index.html
```

---

## Running the app

### 1. Requirements
- **Node.js 22.13 or newer** (LTS recommended) – download from <https://nodejs.org> or on Windows run `winget install OpenJS.NodeJS.LTS`.
- Internet connection the first time you scan a receipt (Tesseract downloads its Hebrew/English language data, then the browser caches it).

### 2. Install
```bash
npm install
```

### 2b. Connect to Neon
The data is stored in the Neon project **freshloop**. Copy `.env.example` to `.env` and set `DATABASE_URL` to the **pooled** connection string of a branch:
- Neon console → project *freshloop* → **Connect** → pick the branch → turn on *Connection pooling* → copy, or
- with the Neon CLI: `neon connection-string dev --project-id quiet-moon-71214997 --pooled`

Use the **`dev`** branch while developing and `production` only for the deployed app. Each team member can create their own branch (`neon branches create --name dev-<name>`) to experiment without affecting others. The tables are created automatically the first time the server starts.

Sign-in uses **Neon Auth** on the same branch. Each branch has its own Auth URL and its own users. Get it with `neon neon-auth status --project-id quiet-moon-71214997 --branch <branch>` (the *Base URL* line) and put it in `.env` twice: as `NEON_AUTH_BASE_URL` (for the server) and `VITE_NEON_AUTH_URL` (for the app). Neon Auth only accepts requests from trusted addresses: `localhost` works by default; add any other address the app runs on (for example the deployed site) with `neon neon-auth domain add https://your-site --branch <branch>`.

### 3. Start in development mode
```bash
npm run dev
```
This starts two things together:
- the API server on <http://localhost:3001>
- the app on **<http://localhost:5173>** ← open this one

Create an account and start adding products. Data is stored in the Neon branch from `DATABASE_URL`.

### 4. Open it on your phone
1. Connect the phone to the **same Wi-Fi** as the computer.
2. When `npm run dev` starts, Vite prints a `Network:` address such as `http://192.168.1.20:5173` – open it on the phone.
3. "Take photo" opens the phone camera directly. To install the app, use **Add to Home Screen** in the browser menu.
   (If Windows Firewall asks, allow Node.js on private networks.)

### 5. Production mode (single server)
```bash
npm run build     # builds the app into dist/
npm start         # serves app + API on http://localhost:3001
```
Set `DATABASE_URL`, `NEON_AUTH_BASE_URL` and `VITE_NEON_AUTH_URL` for the `production` branch (see `.env.example`) in your hosting provider before deploying anywhere public, and add the site's address as a Neon Auth trusted domain. Before real users sign up, set up your own e-mail sender (SMTP) in Neon Auth: https://neon.com/docs/auth/production-checklist.md

---

## Testing

### Automated tests
```bash
npm test
```
50 tests cover the expiry rules (3-day / expiry-day logic, statuses), the receipt parser (English, Hebrew, garbled OCR output), the recipe suggestions (product matching, ranking, missing ingredients, "use by" safety) and the API (sign-in checks, user separation, inventory, receipts, alerts, notification preference).

### Manual test scenario
1. **Register** a new account (try a short password and a duplicate email to see validation).
2. **Scan a receipt** – tap the green button in the middle of the bottom bar.
   No real receipt at hand? Use the demo receipt: open `http://localhost:5173/samples/sample-receipt.svg` on another screen and photograph it, or choose `public/samples/sample-receipt.svg` with **Choose image**.
3. On the review screen: remove *Dish soap* (not food), fix a name, add expiry dates – e.g. **today**, **in 2 days** and **in 10 days** – and switch one product to "Best before". Confirm.
4. **Dashboard**: the counters and "Needs your attention" now show the product expiring today (**Needs check**) and the one in 2 days (**Expiring soon**). The bell shows unread alerts.
5. **Alerts**: open an alert → the product page asks **"How much is left?"**. Lower the quantity and confirm.
6. Set a quantity to **0** → choose **Used it** or **Threw it away** (reason optional). Check **Inventory → History**.
7. **Add manually** a product without a date → it appears under "Missing expiry dates".
8. **Recipe ideas** (card on the dashboard): recipes that use the products closest to their date come first. Open one to see the ingredients, what is missing and the steps.
9. **Settings**: turn expiry alerts off/on, enable phone notifications, switch to **עברית**.

---

## Uploading to GitHub

1. Create a new **empty** repository on <https://github.com/new> (for example `freshloop`) – don't add a README there.
2. In this folder run:
   ```bash
   git init
   git add .
   git commit -m "FRESHLOOP MVP"
   git branch -M main
   git remote add origin https://github.com/<your-username>/freshloop.git
   git push -u origin main
   ```
`node_modules/`, `dist/` and `.env` (which holds the Neon password) are excluded by `.gitignore`, so no personal data or secrets are uploaded.

---

## Notes and current limitations

- **Alerts** are created by the server (3 days before / on the expiry date) and appear in the Alerts screen and on the bell. Phone notifications are shown while the app is open or in the background tab; real push notifications when the app is fully closed need a push service and are a later step.
- **OCR accuracy** depends on photo quality. That is why every scan goes through the review step, and products can always be added or corrected manually.
- **Prices** from receipts are saved per product, ready for the statistics stage.
- Dates are calculated in the server's local time zone.
