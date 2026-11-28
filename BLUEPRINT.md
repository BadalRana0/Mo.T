# Mo.T — Stage 2 Blueprint

## Product direction
Mo.T is a personal finance workspace focused on quick capture, clarity, savings/investment visibility, and goal-based planning. AI/API integration is explicitly out of scope for this stage.

## UX principles
- Dark, premium dashboard with restrained lime accent; use color semantically (green=income/positive, red=expense/over-budget, amber=attention, teal=assets).
- Mobile-first quick-entry; desktop dashboard density without clutter.
- Transactions must be logged in under 10 seconds; quick text-entry is optional.
- Avoid shame/guilt messaging. Spend Guard uses neutral language and offers user-controlled actions.
- Charts must be derived from actual records, never random/demo chart values once real user data exists.
- Period selection should default to current month and apply consistently across cards, charts, category breakdowns and budgets.
- Provide undo where practical and clear empty/loading/error states.

## Information architecture
1. Overview
2. Transactions
3. Analytics
4. Budgets
5. Savings & Investments
6. Goals & Affordability
7. Accounts
8. Spend Guard
9. Settings / Backup

## Dashboard
- Period selector (month, custom range)
- Income, expenses, net cash flow, savings rate, current account balance (when account balances are configured)
- Actual six-month income/expense/net chart
- Category spending breakdown
- Recent transaction list
- Investment/savings summary: portfolio value, total contributions/cost basis where entered, split by instrument
- Goal progress cards
- Spend Guard insight cards based on explicit rules

## Transaction model and classification
Transaction types: expense, income, transfer, investment_contribution, investment_withdrawal, debt_payment (optionally split principal/interest).
Required: amount, type, description, date, account, category where relevant. Optional: subcategory, merchant, notes, tags, attachment reference, recurring rule ID.

Transfers must not be income/expense. Credit-card settlement must not duplicate expenses. Investment contributions should not be counted as consumption; they move value from cash to an asset. Refunds should be linked or recorded as income/refund category with reporting rules to avoid misleading gross-spend figures.

## Categories (starter taxonomy)
Expense:
- Food & Dining: Groceries, Restaurants, Lunch, Snacks, Coffee, Delivery
- Transport: Public transport, Taxi, Petrol, Parking, Maintenance
- Bills & Utilities: Mobile, Internet, Electricity, Water, Gas, Subscriptions
- Shopping: Clothing, Electronics, Household, Accessories, Online
- Health: Doctor, Medicine, Hospital, Fitness
- Personal: Grooming, Personal care
- Education: Books, Courses, Certification
- Entertainment: Movies, Events, Gaming, Outings
- Financial Commitments: EMI, Loan principal, Interest, Insurance, Fees
- Family: Household support, Family, Gifts
- Travel: Flights, Hotels, Local travel
- Other: Miscellaneous
Income:
- Salary: Salary, Bonus, Variable pay
- Freelance: Projects, Consulting
- Business: Revenue
- Returns: Interest, Dividends, Realized gains
- Refunds/Reimbursements
- Gifts / Other
Investment asset classes: Mutual Funds, Stocks/ETFs, FD, RD, PPF, EPF, NPS, Gold, Bonds, Cash equivalents, Other.

## Savings & Investments
Each holding should support:
- Instrument type, name, institution/platform, account link
- Units (optional), purchase/cost basis, current valuation
- Invested/contributed amount vs current value
- Return amount and percentage (only when both values are provided)
- SIP/RD monthly contribution (optional)
- Rate (optional), maturity date (optional), start date, notes
- FD: principal, annual rate, maturity date, interest compounding assumption (optional)
- RD: monthly installment, rate, start date, maturity date, accumulated contributions
- Mutual fund: scheme, units, average cost (optional), current value
- PPF/EPF/NPS: contributions/current valuation; do not infer official balances
- Add contribution and withdrawal actions with transaction linkage
- Portfolio allocation chart and contribution-vs-value summary
- Manual valuation only for this stage; no broker/bank integration

## Goals and affordability simulator
Goal fields: name, target amount, current amount, due date, priority, goal type, notes, linked account/holding (optional).
Simulator inputs: target price, current earmarked savings, monthly contribution, date, optional return assumption (clearly labelled estimate).
Output: estimated time to target and required monthly contribution for selected date. Separate affordability from liquidity: check cash reserves, recurring obligations and debts before offering a green status. Scenario labels: Comfortable, Stretch, Not advisable, based on user-configurable thresholds; avoid pretending this is regulated advice.
Purchase scenarios include total ownership cost where relevant (e.g. bike/car insurance, fuel, maintenance, EMI).

## Budgets and Spend Guard
- Budgets by category/subcategory per month
- Monthly actuals against budget and remaining amount
- Optional rollover, disabled by default
- Threshold alerts at 50/75/90/100%
- Spend Guard: budget overrun, unusually high category vs trailing average, recurring subscriptions, frequent small transactions. Rules transparent and user-adjustable.
- Suggestions are opportunity estimates, not asserted waste.

## Analytics
- Monthly and custom date ranges
- Actual income, expense, net cash flow, savings rate
- Six-month trends; category and subcategory breakdowns
- Month-over-month delta, clearly comparing equivalent periods
- Exclude transfers and investment flows from consumption metrics
- Include optional asset/debt overview, with explicit completeness caveat

## Accounts and reconciliation
Account types: bank, cash, UPI/wallet, credit card, savings account, investment account, other.
- Opening balance
- Current balance calculated from transaction flows or manually reconciled
- Transfers create paired records
- Credit-card transactions are expenses; bill settlement is a transfer
- Reconciliation view and discrepancy notes

## Backup and privacy
- JSON export/import with schema version
- CSV transaction export/import (preview, map columns, validation, duplicate check)
- Local prototype: browser local storage, user-visible backup warning
- Production: authentication, encrypted transport, database row-level security, server-side secrets; no API keys in frontend or repo
- No OpenAI/AI integration in Stage 2

## Suggested production architecture (later, after prototype validation)
- React + TypeScript + Vite
- Tailwind CSS; reusable component system
- Supabase Postgres + Auth + RLS
- Server functions only if/when integrations are introduced
- GitHub for source control; deploy static app to GitHub Pages initially if no server-side secrets/backend, or Vercel when backend functions are needed
- Unit tests for financial calculations; data migration tests; RLS tests before handling sensitive records

## Stage 2 build priorities
1. Replace random charts and all-time totals with date-filtered calculations.
2. Monthly selector and period-aware budget logic.
3. Robust transaction handling: transfer pairing, edit, delete, duplicate prevention.
4. Investment holdings schema and contribution/withdrawal ledger.
5. Goal projections and affordability scenarios.
6. CSV import preview, JSON backup restore.
7. Mobile layout refinements and accessibility (keyboard, focus, labels, contrast).
8. Testing and deployment instructions.

## Acceptance criteria
- Every displayed figure traces to stored records and a documented calculation.
- Transfers never count as income/expense.
- Investment contributions never count as consumption expenses.
- Monthly filters affect every relevant dashboard/analytics component consistently.
- Charts have no randomized values.
- Backup export/import round-trips data and includes a schema version.
- All app data remains user-controlled; deletion/export are easy to find.
- App remains usable on 360px mobile width.

## Claude Code master prompt
Build the Mo.T personal finance web app from this blueprint and the existing prototype in the repository. Preserve the premium dark UI direction with muted surfaces, subtle borders, restrained lime accents and clear semantic colors. Do not add OpenAI or other AI API integration. First inspect the repository and summarize its architecture; then implement in small milestones, keeping the app runnable after each milestone. Use React + TypeScript + Vite if converting the prototype, or keep the current vanilla implementation only if a migration plan is justified. Do not introduce a backend or secret keys in the frontend. Build actual financial calculations, period-aware analytics and budgets, transaction transfer semantics, investment contribution/withdrawal tracking, goal affordability projections, CSV import preview, JSON backup/restore, mobile responsiveness and accessibility. Add unit tests for financial calculations and document setup/deployment. Avoid fabricated chart data, unsupported financial claims, guilt-based language, and counting transfers or investment contributions as expenses. Ask before destructive data migrations; provide a backup path.
