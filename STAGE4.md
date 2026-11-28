# Stage 4 — Monthly close & allocation

Adds a Monthly close navigation page with a monthly cash-flow summary, an estimate of surplus, a debt-payment allocation scenario input (simulation only), and a month-specific close checklist. The checklist is stored locally and keyed to the month.

Important: the summary uses actual income transactions if present; otherwise it falls back to the recurring/fixed income records. Expense transactions marked with EMI in the subcategory are excluded from non-loan expenses; recorded loan payments from the loan ledger are displayed separately. This is an estimate and may omit unrecorded living costs. The extra repayment field is not a payment action.
