# All Things Store — Architecture

**Evidence:** README and root package manifest inspected; application routes and external service configuration not audited.

## Declared stack
- Next.js 15, React 19 and TypeScript.
- PayPal React SDK, Resend and Upstash QStash dependencies.
- Next.js app source in src/, public assets in public/ and operational scripts in scripts/.

## Operational scripts
The package manifest declares:
- `cj-sync`: scripts/sync-cj-prices.mjs
- `cj-resolve`: scripts/resolve-cj-vids.mjs
- `cj-webhooks`: scripts/register-cj-webhooks.mjs

The latter two scripts load .env.local. Review each script and target environment before execution; they may change external supplier configuration or catalogue data.

## Integration boundaries to document
- Catalogue and supplier-of-record.
- Payment provider, webhook signature and order state transitions.
- Email notification provider and delivery retry.
- QStash scheduling/signature verification, if used.
- Persistence layer and transaction/idempotency strategy.

Package dependencies do not prove integrations are configured or deployed.
