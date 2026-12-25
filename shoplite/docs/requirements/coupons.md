# Feature: Coupons the admin manages

| | |
|---|---|
| Status | Approved, capstone reference build (the worked example for Course 14) |
| Owner | Product (ShopLite) |
| Code | `api/src/models/Coupon.ts`, `api/src/services/coupons.ts`, `api/src/routes/coupons.ts`; `src/lib/checkout.ts`; `src/features/checkout/`; `src/features/admin/CouponsAdmin.tsx` |
| Tests | `api/test/coupons.test.ts`, `src/features/checkout/coupon.test.tsx`, `src/features/admin/CouponsAdmin.test.tsx`; traced with `npm run trace` |
| Replaces | BR-3 of `checkout.md` (three coupons written into the code) |

## Goal

The shop's staff can run a promotion without a developer: create a coupon, limit how long and how often it can be
used, switch it off, and see how many orders used it. Customers learn straight away whether their code works.

Today the three coupons (WELCOME10, SAVE200, FREESHIP) are written into the shop and the API, and the checkout spec
asks: "Should WELCOME10 be limited to a customer's first order?" This feature gives every coupon a usage limit and an
expiry date, which answers the question for promotions; a per-customer limit stays out of scope.

## Scope

In scope: coupons stored in the database; the admin's list, create, edit, switch off and delete; applying a coupon
at checkout; limits by date and by number of uses; the three starter coupons kept, with the same results.

Out of scope: a limit per customer, more than one coupon per order, coupons for some products or categories only,
automatic discounts without a code.

## Business rules

- **BR-1** A coupon has a code of 3 to 20 letters and digits, kept in capitals; customers may type it in any letter
  case and with spaces around it. Codes are unique.
- **BR-2** A coupon is one of three kinds: **percent** (1 to 90% off the subtotal, rounded to the nearest pound),
  **fixed** (an amount off, never more than the subtotal) or **freeship** (delivery costs 0). It may have a minimum
  subtotal: below it the coupon is accepted but saves 0 EGP.
- **BR-3** A customer can use a coupon only while it is active, before its expiry date (if it has one) and while its
  number of uses is below its limit (if it has one).
- **BR-4** An inactive coupon is answered exactly like a code that doesn't exist: "This coupon doesn't exist." An
  expired one says "This coupon has expired."; a used-up one says "This coupon has been used up."
- **BR-5** Each placed order takes one use. If the order fails after the use was taken, the use is given back. When
  one use is left and two orders arrive together, exactly one gets it.
- **BR-6** Only admins can see the list of coupons and their usage, or create, change and delete them. A coupon that
  has been used can't be deleted, only switched off; its code and its usage count can't be changed.
- **BR-7** The server works out the discount from its own copy of the coupon, never from the browser's.

## User stories

### US-1 Run a promotion

As a **store admin**, I want to **create a coupon with a discount, a minimum order, an end date and a number of uses**,
so that **I can run a promotion without asking a developer**.

Priority: must. Acceptance criteria: CPN-01, CPN-02, CPN-08.

### US-2 Stop or review a promotion

As a **store admin**, I want to **switch a coupon off and see how many orders used it**, so that **I can end a
promotion early and know whether it worked**.

Priority: must. Acceptance criteria: CPN-06, CPN-10, CPN-11.

### US-3 Know whether my code works

As a **shopper with a coupon**, I want to **apply it at checkout and see the saving, or why it doesn't work, before I
order**, so that **I know the price I'll pay**.

Priority: must. Acceptance criteria: CPN-03 to CPN-07, CPN-09, CPN-12.

## Use case

### UC-1 Create and use a coupon

| | |
|---|---|
| Actor | Store admin; shopper; the ShopLite API (secondary) |
| Goal | A promotion the admin set up is used by shoppers within its limits |
| Preconditions | The admin is signed in; the shopper has a cart |
| Trigger | The admin opens the Coupons section of Store admin |
| Postconditions | The coupon exists; each order that used it is counted |

**Main flow**

1. The admin enters a code, a kind, a value and optionally a minimum subtotal, an end date and a number of uses.
2. The API checks the coupon (BR-1, BR-2) and saves it; the list shows it with 0 uses.
3. A shopper types the code at checkout and selects Apply.
4. The API looks the code up and answers its kind, value and minimum (BR-3); the summary shows the discount.
5. The shopper places the order; the API works out the discount again and takes one use (BR-5, BR-7).
6. The admin's list shows the new number of uses.

**Alternative flows**

- 1a. The kind is freeship: the value is 0 and the field is hidden.
- 4a. The subtotal is below the minimum: the coupon is applied and the summary says how much more to spend.

**Exceptions**

- 2a. The code is already used or the value doesn't fit the kind: the form names the field and saves nothing.
- 4b. The code is unknown, inactive, expired or used up: the coupon field says why (BR-4) and no discount is shown.
- 5a. Someone took the last use since step 4: the order is refused with "This coupon has been used up.", nothing
  is taken from stock, and the shopper can remove the coupon and order again.

## Acceptance criteria

### CPN-01 The admin creates a coupon (US-1, BR-1, BR-6)

- **Given** a signed-in admin
- **When** they create SPRING15, percent, value 15, minimum 500 EGP, at most 100 uses, ending 2027-04-30
- **Then** the API answers 201 with the coupon and 0 uses, and the list shows it first

### CPN-02 Values that don't fit the kind are refused (US-1, BR-1, BR-2)

- **Given** a signed-in admin
- **When** they create a percent coupon of 95, a fixed coupon of 0, a code "AB", or a second WELCOME10
- **Then** the first three are refused with 400 naming the field, and the duplicate with 409 "That code is already used."

### CPN-03 The three starter coupons work as before (US-3, BR-2)

- **Given** the seeded WELCOME10, SAVE200 and FREESHIP
- **When** they are applied to subtotals of 1,055 EGP, 999 and 1,000 EGP, and 500 EGP to Aswan
- **Then** the discounts are 106 EGP, 0 and 200 EGP, and the Aswan delivery is 0

### CPN-04 Codes are found in any letter case (US-3, BR-1, BR-3)

- **Given** the active coupon WELCOME10
- **When** the shopper applies " welcome10 "
- **Then** the field says "WELCOME10 applied: 10% off." and the summary shows the discount

### CPN-05 Unknown and inactive codes look the same (US-3, BR-4)

- **Given** no coupon HALFPRICE, and SAVE200 switched off
- **When** the shopper applies each one
- **Then** both answer 404 and the field says "This coupon doesn't exist."

### CPN-06 Expired and used-up coupons say why (US-2, US-3, BR-3, BR-4)

- **Given** OLDSALE that ended yesterday, and LAST1 with 1 use of 1
- **When** the shopper applies each one
- **Then** both answer 410, with "This coupon has expired." and "This coupon has been used up."

### CPN-07 A fixed discount never goes below zero (US-3, BR-2)

- **Given** a fixed coupon of 500 EGP with no minimum
- **When** it is applied to a 350 EGP subtotal
- **Then** the discount is 350 EGP and the subtotal after the discount is 0

### CPN-08 Each order takes one use (US-1, BR-5, BR-7)

- **Given** SPRING15 with 0 uses, and an order of 2 mice (700 EGP) whose browser claims a 700 EGP discount
- **When** the order is placed with SPRING15
- **Then** the order's discount is 105 EGP and SPRING15 has 1 use

### CPN-09 The last use goes to one order only (US-3, BR-5)

- **Given** LAST1 with 0 uses of 1, and a mouse with stock
- **When** two orders with LAST1 arrive at the same time
- **Then** one is placed and the other is refused with 400 "This coupon has been used up.", its stock untouched

### CPN-10 Admins switch coupons off and see their usage (US-2, BR-6)

- **Given** SPRING15 with 3 uses
- **When** the admin unticks Active and saves
- **Then** the list shows SPRING15 as inactive with 3 uses, and checkout answers "This coupon doesn't exist."

### CPN-11 A used coupon can't be deleted (US-2, BR-6)

- **Given** SPRING15 with 3 uses and NEWCODE with none
- **When** the admin deletes each one
- **Then** SPRING15 is refused with 409 "SPRING15 has been used in 3 order(s). Deactivate it instead." and NEWCODE is gone (204)

### CPN-12 Only admins manage coupons (US-3, BR-6)

- **Given** a guest and a signed-in customer
- **When** they list, create, change or delete coupons
- **Then** the guest gets 401 and the customer 403, and nothing changes

## Non-functional requirements

- **NFR-1** The lookup is limited to 30 requests per 15 minutes per address, so codes can't be guessed one after another.
- **NFR-2** The coupon form and table work with a keyboard only and at 320 px wide; every field has a label and
  its own error message.

## Glossary

| Term | Meaning |
|---|---|
| Use | One placed order that applied the coupon |
| Active | Switched on by the admin; an inactive coupon can't be used and isn't shown to customers |
| Starter coupons | WELCOME10, SAVE200 and FREESHIP, seeded when there are no coupons |

## Open questions

- Should a coupon be limited to one use per customer? It needs customers to sign in to use coupons.
- Should the admin see which orders used a coupon, not only how many?
