# flakeguard-sandbox

Standalone, self-contained Playwright + TypeScript QA automation repository designed to stress-test and validate every classification path of the **FlakeGuard Triage & Auto-Heal SaaS**.

## Architecture

- **`app/`** — Local Express server (`http://localhost:4173`) serving Login, Dashboard, Catalog, Checkout, Settings, and Order History pages plus mock REST endpoints (`/api/login`, `/api/metrics`, `/api/catalog`, `/api/checkout`, `/api/orders`, `/api/settings`).
- **`pages/`** — Clean Page Object Model (`LoginPage`, `DashboardPage`, `CatalogPage`, `CheckoutPage`, `SettingsPage`) with single-occurrence `getByTestId` / `locator('#...')` targets for `computePatch` and Auto-Heal PR generation.
- **`tests/`** — 20 deterministic E2E tests across 4 specs:
  - `01-happy-path.spec.ts` (6 passing baseline tests)
  - `02-ui-drift.spec.ts` (6 auto-healable selector failures -> `UI_DRIFT`)
  - `03-flaky-env.spec.ts` (4 network/timing flakes -> `ENV_ISSUE` / `TIMING_FLAKE`)
  - `04-real-bugs.spec.ts` (4 genuine product regressions -> `REAL_BUG`)
- **`.github/workflows/playwright.yml`** — Runs Playwright in CI, uploads `report.json`, screenshots, and `trace.zip` on failure, and POSTs a signed failure bundle to `FLAKEGUARD_WEBHOOK_URL` via `scripts/report-to-flakeguard.mjs`.

## Local Execution

```bash
npm install
npx playwright install chromium
npx playwright test
```

Expected baseline result: **6 passed, 14 failed**.
