# Security and privacy

Mo.T is a browser-only personal finance prototype. It has no server-side storage, authentication, encryption service, or cloud synchronization.

## Repository hygiene

- Never commit financial backups, exports, account statements, account numbers, credentials, API keys, or personal records.
- Keep `.json`, `.csv`, `.backup`, and `.bak` exports out of version control.
- The source repository is public. A private deployment or local copy does not make data entered into a public hosted build private.

## Data handling

Financial records are stored in the active browser profile using `localStorage`. Clearing browser storage or changing browser/device can make records unavailable unless a backup has been exported. Keep backups in a secure personal location and do not upload them to this repository.

## Limitations

This project has not undergone a formal security audit and must not be treated as a production-grade financial system. Verify calculations against lender statements and official account records.
