# All Things Store — Product Specification

## Product intent
All Things Store is a Next.js e-commerce application. The README describes product discovery and supplier synchronization workflows, including CJ-related price synchronization, product-variant resolution and webhook registration.

## User roles to validate
- Shopper: browse products and complete a purchase.
- Store operator: maintain catalogue, pricing, stock and fulfilment.
- Integration operator: configure supplier and payment integrations.

Confirm the actual role model against application source before treating this as implemented.

## Core workflows requiring acceptance tests
- Product listing, detail, variant and availability.
- Cart calculation and checkout.
- Payment authorization, confirmation, refund and cancellation.
- Supplier product/price/stock synchronization.
- Order fulfilment, shipment status and customer notifications.
- Webhook registration, signature validation and idempotent processing.

## Non-goals until verified
Do not claim a payment provider, supplier integration, automated fulfilment or live store is operational solely because a package or script exists.

## Acceptance
Use sandbox accounts and controlled products. Verify price consistency, inventory race conditions, duplicate webhook delivery, failed payments, refunds, order reconciliation and customer-data deletion.
