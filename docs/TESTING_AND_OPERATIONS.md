# Testing and Operations

## Declared local commands
```bash
npm ci
npm run dev
npm run build
npm run lint
```

The lint script uses next lint; verify compatibility with the installed Next.js 15 toolchain before relying on it. Commands have not been executed in this review.

## Required tests
- Product and variant data validation.
- Cart totals, discounts, shipping and tax calculations.
- Payment success, decline, cancellation, refund and duplicate webhook.
- Webhook signature and idempotency.
- Supplier timeout, rate limit, malformed response and partial sync.
- Inventory race conditions and order reconciliation.
- Email delivery failure/retry and notification privacy.
- Customer data access/deletion and staff role enforcement.

## Operations
Document environment variable names, provider sandbox/production separation, scheduled job ownership, monitoring, alerting, backup/restore and rollback. Keep all credentials outside source control.

Do not run supplier sync or webhook registration against production during this review.
