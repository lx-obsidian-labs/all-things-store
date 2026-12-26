# All Things Store

**E-commerce application | LX Obsidian Labs**

**Stage:** To confirm. **Verification:** Repository structure and package scripts inspected; payment, order fulfilment and live deployment are not independently verified.

## Overview

A Next.js storefront project with application code in `src/`, assets in `public/`, and operational scripts in `scripts/`. The repository includes CJ-related synchronization, product-variant resolution and webhook-registration commands. Their presence does **not** mean the associated third-party services are currently connected or working.

## Documentation

- [Documentation index](docs/DOCS_INDEX.md)
- [Product specification](docs/PRODUCT_SPEC.md)
- [Architecture and integrations](docs/ARCHITECTURE.md)
- [Implementation status](docs/IMPLEMENTATION_STATUS.md)
- [Security and privacy](docs/SECURITY_AND_PRIVACY.md)
- [Testing and operations](docs/TESTING_AND_OPERATIONS.md)

## Development

```bash
npm ci
npm run dev
```

The manifest declares `npm run build`. It also declares `npm run lint` using `next lint`; verify that this command is supported by the installed Next.js version before treating lint as a passing check.
The manifest does not define a test script.

## Integration operations

Scripts `cj-sync`, `cj-resolve` and `cj-webhooks` may affect external services or inventory. **Do not run them against production accounts without reviewing the scripts, credentials, permissions and effects first.** Some scripts explicitly load `.env.local`.

## Acceptance and security checklist

- [ ] Confirm product catalogue, stock and pricing sources.
- [ ] Verify cart, checkout, order confirmation and refund/error handling.
- [ ] Validate payment provider webhooks and signature checks, if applicable.
- [ ] Check supplier API authorization, retries, idempotency and inventory consistency.
- [ ] Review customer data privacy, retention and logging.
- [ ] Run build and compatible lint/tests; record exact results.
- [ ] Confirm brand assets, product imagery rights and publication permissions.
- [ ] Document deployment, monitoring and rollback.

**Maintainer:** [LX Obsidian Labs](https://github.com/lx-obsidian-labs) · [Contact](mailto:vilanenathan@gmail.com)
