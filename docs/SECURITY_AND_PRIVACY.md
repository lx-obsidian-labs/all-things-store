# Security and Privacy

## Payments and orders
Never trust client-calculated prices, product availability or payment status. Verify payment events server-side, validate webhook signatures, use idempotency keys and reconcile provider transactions against stored orders.

## Supplier integrations
Store API credentials in server-side secrets. Limit permissions, redact logs and define retry/backoff behavior. Treat supplier responses as untrusted input and validate product identifiers, prices and inventory.

## Customer data
Minimize personal data, protect addresses and contact details, define retention/deletion and restrict staff access. Do not expose private order data through predictable IDs or client-side-only checks.

## Operational scripts
Review the effects of cj-sync, cj-resolve and cj-webhooks before running. Use staging credentials, backups and dry-run support where possible. Record who executed a sync and its outcome.

## Release gate
Test authorization, payment/webhook forgery, duplicate events, supplier failures, rate limits, dependency vulnerabilities and secret scanning before public operation.
