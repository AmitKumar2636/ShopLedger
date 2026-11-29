# ShopLedger contributor guide

## Stack

- Node.js with Express and `body-parser`; browser UI is static HTML, CSS, and vanilla JavaScript.
- Application state is stored in `data/db.json` through synchronous JSON reads and writes.
- `server.js` serves `public/` and mounts APIs below `/api`.

## Module map

- `routes/products.js` — lists products (including sellable stock) and active coupons.
- `routes/orders.js` — lists, creates, and cancels orders.
- `routes/customers.js` — lists customers/settlements and records Khata settlements.
- `routes/reports.js` — serves dashboard, GST reconciliation, pricing preview, and admin export.
- `lib/store.js` — reads/writes the JSON datastore and appends audit records.
- `lib/inventory.js` — finds products, computes sellable stock, checks/deducts/releases stock, and summarizes inventory.
- `lib/orders.js` — creates, retrieves, cancels, filters, and sorts orders.
- `lib/pricing.js` — computes subtotals, coupon discounts, line GST, and order totals.
- `lib/tax.js` — resolves GST rates and splits CGST/SGST.
- `lib/coupons.js` — normalizes, validates, calculates, and lists coupons.
- `lib/ledger.js` — manages customer balances, Khata charges/reversals, and settlements.
- `lib/invoice.js` — computes invoice figures and renders printable invoice HTML.
- `lib/reports.js` — builds dashboard and invoice-versus-ledger GST reconciliation data.
- `lib/dates.js` — creates and normalizes date strings and determines fiscal years.

## Commands

- Start the app: `node server.js`
- Run Node's test runner: `node --test`

## Rules

1. Write characterization tests before changing behaviour.
2. Change only the module(s) the ticket is about.
3. Tests never read or write `data/db.json`; use in-memory data.
4. Add no dependencies.
5. Make the smallest fix that works.

## Current ticket

Invoice total and GST breakdown do not match what the customer was billed.
