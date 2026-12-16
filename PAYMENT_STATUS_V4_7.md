# Celebriya v4.7 — Payment Status

**Status: Completely removed from the current public edition.**

There is no Plans page, paid plan, checkout, QR/UPI collection, payment form, payment gateway, subscription activation or payment webhook in v4.7. All 24 currently implemented greeting reveal experiences are free.

The earlier subscription schema is retained only as inert compatibility scaffolding. Browser clients cannot write subscription rows and no payment provider is connected.

A future paid edition must be treated as a separate feature release. It will require a properly managed merchant account, updated pricing/refund/renewal disclosures, a server-created checkout session, signature-verified and idempotent payment webhooks, payment reconciliation, and tests for success, cancellation, expiry and refunds. Never put banking identifiers, QR payloads, merchant secrets or webhook secrets in public frontend code.

This release cannot accept or verify a payment.
