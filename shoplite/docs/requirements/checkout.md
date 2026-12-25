# Feature: Cart and checkout

| | |
|---|---|
| Status | Approved, milestone 9 (written down after the fact, from the code and the earlier courses' decisions) |
| Owner | Product (ShopLite) |
| Code | `src/lib/cart.ts`, `checkout.ts`, `delivery.ts`, `phone.ts`; `src/features/checkout/`; `api/src/lib/`, `api/src/services/orders.ts` |
| Tests | `src/lib/checkout.acceptance.test.ts`, `src/features/checkout/coupon.test.tsx`, `api/test/coupons.test.ts`, `src/features/checkout/validation.test.ts`, `api/test/orders.test.ts`; traced with `npm run trace` |

## Goal

A customer anywhere in Egypt can fill a cart, see exactly what they'll pay before paying, and place an order that
the warehouse can fulfil, paying by card or cash on delivery.

## Scope

In scope: the cart, coupons, delivery fees and times, payment methods, the checkout form and placing the order.

Out of scope: accounts (see the API's docs), returns, order history, the admin panel.

## Business rules

- **BR-1** A cart line holds 1 to 5 units of a product. Adding more stops at 5; setting 0 removes the line.
- **BR-2** A removed line can be put back with Undo, in the place it had.
- **BR-3** Coupons, in any letter case and with spaces around them: WELCOME10 takes 10% off the subtotal, rounded to
  the nearest pound; SAVE200 takes 200 EGP off subtotals of 1,000 EGP or more; FREESHIP makes delivery free. Any
  other code is refused. *Since the capstone these are the seeded starter coupons; the admin manages coupons as
  described in `coupons.md`, and an order is sent only with a coupon the API has accepted.*
- **BR-4** Delivery costs 60 EGP to Cairo, Giza and Alexandria (1–2 business days) and 85 EGP to the other 24
  governorates (3–5 business days). It is free when the subtotal after the discount is 1,000 EGP or more. Until a
  governorate is chosen, no fee is shown.
- **BR-5** Cash on delivery is available for totals up to and including 5,000 EGP; larger orders are paid by card.
- **BR-6** The mobile number is an Egyptian mobile (010, 011, 012 or 015, then 8 digits), typed with or without
  spaces, dashes, +20 or 0020.
- **BR-7** The server recalculates prices, discounts and totals from its own database, and takes the stock for every
  line at once: if any product has run out, nothing is taken and the order is refused.
- **BR-8** Orders are numbered SL-1001, SL-1002… without gaps or repeats.

## User stories

### US-1 Build my cart

As a **shopper**, I want to **add, change and remove items in my cart, and undo a removal**, so that **I can decide
at my own pace without losing what I chose**.

Priority: must. Acceptance criteria: CHK-01 to CHK-03.

### US-2 Use a coupon

As a **shopper with a coupon**, I want to **enter it at checkout and see the saving straight away**, so that **I know
the price before I pay**.

Priority: must. Acceptance criteria: CHK-04 to CHK-07.

### US-3 Know the delivery cost

As a **shopper outside Cairo**, I want to **see the delivery fee and time for my governorate before I order**, so
that **there are no surprises at the door**.

Priority: must. Acceptance criteria: CHK-08 to CHK-10.

### US-4 Pay on delivery

As a **shopper without a card**, I want to **pay cash when the order arrives**, so that **I can buy without a card**.

Priority: must. Acceptance criteria: CHK-11.

### US-5 Place my order

As a **shopper**, I want my **order accepted only if it can really be delivered**, so that **I'm not told days later
that something was out of stock**.

Priority: must. Acceptance criteria: CHK-12 to CHK-15.

## Use case

### UC-1 Place an order

| | |
|---|---|
| Actor | Shopper (signed in or guest); the ShopLite API (secondary) |
| Goal | Turn the cart into an order |
| Preconditions | The cart has at least one product |
| Trigger | The shopper selects "Checkout" on the cart page |
| Postconditions | The order is saved with a number, the stock is taken, the cart is empty and the confirmation page shows the order |

**Main flow**

1. The shopper opens the checkout page; the summary shows the subtotal.
2. The shopper enters their name, mobile, email (optional), governorate, city and street.
3. The system shows the delivery fee and days for the governorate (BR-4).
4. The shopper enters a coupon (optional) and selects Apply; the system updates the discount and total (BR-3).
5. The shopper chooses card or cash on delivery and accepts the policy.
6. The system checks the form and sends the order to the API.
7. The API recalculates the order, takes the stock and numbers it (BR-7, BR-8).
8. The system empties the cart and shows the confirmation with the order number.

**Alternative flows**

- 4a. FREESHIP: the delivery fee becomes 0.
- 5a. The total is above 5,000 EGP: cash on delivery can't be chosen (BR-5).

**Exceptions**

- 6a. A field is missing or wrong: the system names every problem next to its field and sends nothing.
- 7a. A product ran out since it was added: the API refuses the order, nothing is taken, and the system says which
  product sold out.
- 7b. The API can't be reached: the system keeps the form and the cart and asks the shopper to try again.

## Acceptance criteria

### CHK-01 A line stops at 5 units (US-1, BR-1)

- **Given** a cart with 4 mice
- **When** the shopper adds 3 more
- **Then** the cart has 5 mice

### CHK-02 Setting 0 removes the line (US-1, BR-1)

- **Given** a cart with a mouse and a keyboard
- **When** the shopper sets the mouse to 0
- **Then** only the keyboard is left

### CHK-03 Undo puts a line back in its place (US-1, BR-2)

- **Given** a cart of a mouse, a keyboard and a lamp
- **When** the shopper removes the keyboard, then selects Undo
- **Then** the cart is mouse, keyboard, lamp again

### CHK-04 WELCOME10 takes 10%, in any case (US-2, BR-3)

- **Given** a subtotal of 1,055 EGP
- **When** the shopper enters " welcome10 "
- **Then** the discount is 106 EGP (105.5 rounded)

### CHK-05 SAVE200 needs 1,000 EGP (US-2, BR-3)

- **Given** subtotals of 999 and 1,000 EGP
- **When** the shopper enters SAVE200
- **Then** the discounts are 0 and 200 EGP

### CHK-06 FREESHIP makes delivery free (US-2, BR-3, BR-4)

- **Given** a 500 EGP order to Aswan, which costs 85 EGP to deliver
- **When** the shopper enters FREESHIP
- **Then** the delivery is 0 and the total is 500 EGP

### CHK-07 Unknown coupons are refused (US-2, BR-3)

- **Given** the checkout form
- **When** the shopper applies HALFPRICE, or places the order with a code they didn't apply
- **Then** the coupon field says "This coupon doesn't exist." or "Select Apply to use this coupon, or clear the field." and the order isn't sent

### CHK-08 Delivery costs 60 EGP near the warehouse and 85 EGP elsewhere (US-3, BR-4)

- **Given** a 999 EGP order
- **When** it goes to Cairo, Giza or Alexandria, or to Gharbia
- **Then** delivery is 60 EGP in 1–2 business days, or 85 EGP in 3–5

### CHK-09 Free delivery from 1,000 EGP after the discount (US-3, BR-4)

- **Given** a 1,050 EGP order to Giza with WELCOME10 (945 after the discount), and a 1,000 EGP order to Aswan
- **When** the summary is shown
- **Then** the first pays 60 EGP delivery and the second pays 0

### CHK-10 No fee before a governorate is chosen (US-3, BR-4)

- **Given** a 500 EGP cart
- **When** no governorate is chosen yet
- **Then** the delivery is 0 and the total is 500 EGP

### CHK-11 Cash on delivery up to 5,000 EGP (US-4, BR-5)

- **Given** totals of exactly 5,000 EGP and 5,001 EGP
- **When** the shopper chooses cash on delivery
- **Then** the first is allowed and the second shows "Cash on delivery is for orders up to 5,000 EGP. Please pay by card."

### CHK-12 Mobile numbers in the ways people type them (US-5, BR-6)

- **Given** "010 1234 5678", "+20 10 1234 5678", "0020 11-1234-5678" and "015 1234 5678"
- **When** the shopper enters each one
- **Then** all are accepted, and "013 1234 5678" and "010 1234 567" are refused

### CHK-13 Every problem is named at once (US-5)

- **Given** an empty checkout form with a short mobile, a broken email and an unknown coupon
- **When** the shopper places the order
- **Then** the fields fullName, mobile, email, governorate, city, street, payment, coupon and terms each show their message

### CHK-14 Sold-out products stop the whole order (US-5, BR-7)

- **Given** an order with headphones that have just sold out
- **When** it reaches the API
- **Then** the API answers 409 naming the product, and no stock is taken

### CHK-15 The server prices and numbers the order (US-5, BR-7, BR-8)

- **Given** the first order of the day: 2 mice with WELCOME10, delivered to Gharbia
- **When** it reaches the API
- **Then** it is SL-1001 with subtotal 700, discount 70, delivery 85 and total 715 EGP, and 2 mice are taken from stock

## Non-functional requirements

- **NFR-1** The summary updates as the shopper types, without a request to the server.
- **NFR-2** The checkout works at 320 px wide and with a keyboard only.
- **NFR-3** Amounts are whole Egyptian pounds everywhere.

## Glossary

| Term | Meaning |
|---|---|
| Subtotal | The sum of price × quantity for every line, before discount and delivery |
| Near governorates | Cairo, Giza and Alexandria |
| COD | Cash on delivery |

## Open questions

- Should WELCOME10 be limited to a customer's first order? Partly answered by `coupons.md`: every coupon can now
  have a number of uses and an end date; a limit per customer is still open.
- Does FREESHIP combine with another coupon? Only one coupon can be entered today.
- Is the 5,000 EGP cash limit before or after delivery? Today it's the total, after delivery.
