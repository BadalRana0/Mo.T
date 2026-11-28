# Mo.T

A local-first personal finance workspace built with HTML, CSS and vanilla JavaScript. No build step or package installation is required.

## Run locally

1. Download or clone this repository.
2. Open `index.html` in a modern browser.
3. Financial records remain in that browser profile's local storage under the legacy `moneyos_data` key for compatibility with existing local records.

For a local static server, run `python3 -m http.server 8000` from this folder and open `http://localhost:8000`.

## Current features

- Dark/light theme toggle with local preference persistence.
- Dashboard, transactions, accounts, investments, budgets, goals and analytics views.
- Loan centre with payment logging and an illustrative extra-repayment scenario.
- JSON backup/restore, transaction CSV export and account/credit-card reconciliation.
- Monthly close with monthly cash-flow summary, estimated surplus and month-specific checklist.
- Undo support for selected destructive actions.

## Data, privacy and limitations

- This is a browser-only prototype. There is no backend, account login, encryption layer, or cloud synchronization.
- Financial records are stored in the browser's `localStorage` on the current device/browser profile.
- This repository is public, so its source code is visible to anyone. Do not commit financial exports, populated backups, account details, credentials or other personal data. See `.gitignore` and `SECURITY.md`.
- A public source repository does not automatically publish data stored in a visitor's browser, but the app has no account-level access control or server-side security. Anyone with access to a device/browser profile may be able to access records there.
- Loan balances, interest splits and payoff projections are estimates. Reconcile against lender statements and foreclosure quotes before making financial decisions.
- Monthly close surplus is an estimate and may omit unrecorded expenses. The extra debt repayment field is simulation-only and does not record a payment or change loan balances.
- Some older interactions still use browser prompts. This project is not yet a production-grade financial application.

## Project files

- `index.html` — application shell
- `styles-01.css`, `styles-02.css`, `styles-03.css` — layout, themes and responsive styling
- `app.js` — ordered application loader
- `app-01.js` … `app-12.js` — application logic and local data model, loaded sequentially
- `BLUEPRINT.md` — product and implementation blueprint
- `STAGE4.md` — Stage 4 scope and calculation notes
- `CHANGELOG.md` — release history
- `SECURITY.md` — privacy and repository hygiene notes

## Current release

Stage 4 — Monthly close & allocation. See `STAGE4.md` for calculation assumptions.
