# Feature: Returns

| | |
|---|---|
| Status | Approved, 2026-12-20 |
| Owner | Product (ShopLite) |
| Code | `src/returns/` |
| Tests | `src/returns/*.test.ts`; acceptance criteria are traced with `npm run trace` |

## Goal

Customers can send items back within 14 days of delivery without phoning support, and get their money back on a
known date. Today every return is a phone call and a hand-written note, refunds take "a week or two", and support
spends about a third of its time on returns.

## Scope

In scope: requesting a return for some or all items of a delivered order, the checks on that request, the refund
amount, method and date, and the confirmation email.

Out of scope (later releases): exchanges, courier pick-up booking, partial refunds for damaged returns, returns of
orders placed by phone.

## Business rules

- **BR-1** A return can be requested until the end of the 14th day after delivery. Days are calendar days in Cairo,
  whatever the server's time zone: an order delivered at 00:30 on 2 December (Cairo) can be returned until
  16 December.
- **BR-2** Only delivered orders can be returned. Pending, packed, shipped and cancelled orders can't.
- **BR-3** For each item, the customer can return at most the quantity bought minus the quantity already returned.
- **BR-4** Opened audio products (earphones, headphones) can't be returned because the customer changed their mind,
  for hygiene reasons. They can be returned when faulty or when we sent the wrong item.
- **BR-5** The refund is the price of the returned items minus their share of the order's coupon discount. The share is
  in proportion to price and rounded to the nearest pound.
- **BR-6** The delivery fee is refunded only when every returned item is faulty or the wrong item (our mistake).
- **BR-7** Card payments are refunded to the card; cash on delivery is refunded to the customer's mobile wallet. The
  money must arrive within 7 business days of approval. Business days are Sunday to Thursday.

## User stories

### US-1 Request a return

As a **customer**, I want to **return items from a delivered order online**, so that **I don't have to call support
and wait on the phone**.

Priority: must. Acceptance criteria: RET-01 to RET-08.

### US-2 Know my refund

As a **customer**, I want to **see how much will be refunded, how and by when**, so that **I can check that I got
my money back**.

Priority: must. Acceptance criteria: RET-09 to RET-12.

### US-3 Get a confirmation

As a **customer**, I want an **email confirming my return**, so that **I have a record if something goes wrong**.

Priority: should. Acceptance criteria: RET-13, RET-14.

## Use case

### UC-1 Request a return

| | |
|---|---|
| Actor | Customer (signed in); the email service (secondary) |
| Goal | Send back some or all items of a delivered order and know the refund |
| Preconditions | The customer is signed in and owns the order |
| Trigger | The customer selects "Return items" on an order in their account |
| Postconditions | The return is saved, the refund is scheduled, and the customer has a confirmation email |

**Main flow**

1. The customer selects "Return items" on a delivered order.
2. The system lists the order's items with the quantity that can still be returned.
3. The customer chooses items and quantities, a reason for each (changed my mind, faulty, wrong item) and whether
   the packaging was opened.
4. The system checks the request against BR-1 to BR-4.
5. The system shows the refund: items, discount share, delivery, total, method and date (BR-5 to BR-7).
6. The customer confirms.
7. The system saves the return and emails the customer a confirmation with the return number.

**Alternative flows**

- 3a. The customer returns every remaining item: the system preselects all quantities.
- 5a. The refund method is a mobile wallet (cash on delivery): the system asks for the wallet number before step 6.

**Exceptions**

- 4a. The order isn't delivered, the 14 days have passed, a quantity is too high, or an opened audio product is
  returned for a change of mind: the system shows every problem at once and saves nothing.
- 1a. The order doesn't exist or isn't the customer's: the system shows "Order not found".
- 7a. The email can't be sent: the return is still saved; the system retries the email later.

## Acceptance criteria

### RET-01 A return within 14 days is accepted (US-1, BR-1)

- **Given** an order delivered on 2026-12-01 (Cairo)
- **When** the customer requests a return on 2026-12-15
- **Then** the request is accepted, with 2026-12-15 as the last day

### RET-02 A return after 14 days is refused (US-1, BR-1)

- **Given** an order delivered on 2026-12-01 (Cairo)
- **When** the customer requests a return on 2026-12-16
- **Then** the request is refused with "window-closed" and the last day, 2026-12-15

### RET-03 Days are counted in Cairo (US-1, BR-1)

- **Given** an order delivered at 2026-12-01T22:30Z, which is 00:30 on 2 December in Cairo
- **When** the customer requests a return on 16 December (Cairo), on a server in any time zone
- **Then** the request is accepted, with 2026-12-16 as the last day

### RET-04 Only delivered orders can be returned (US-1, BR-2)

- **Given** an order that is shipped but not delivered
- **When** the customer requests a return
- **Then** the request is refused with "not-delivered"

### RET-05 No more than was bought and not yet returned (US-1, BR-3)

- **Given** an order with 2 mice, 1 of them already returned
- **When** the customer asks to return 2 mice
- **Then** the request is refused with "too-many", allowing 1

### RET-06 Items not in the order are refused (US-1, BR-3)

- **Given** an order without a lamp
- **When** the customer asks to return a lamp
- **Then** the request is refused with "unknown-item"

### RET-07 Opened audio products only for faults (US-1, BR-4)

- **Given** an order with headphones
- **When** the customer returns them opened because they changed their mind
- **Then** the request is refused with "hygiene"
- **And** the same headphones opened and faulty, or unopened for a change of mind, are accepted

### RET-08 Every problem is shown at once (US-1, BR-1, BR-3)

- **Given** an order delivered more than 14 days ago
- **When** the customer asks for too many mice and an item that isn't in the order
- **Then** the request is refused with all three problems

### RET-09 The refund subtracts the coupon's share (US-2, BR-5)

- **Given** an order of 2 mice at 350 and a keyboard at 1,450 (2,150) with a 200 discount
- **When** the customer returns 1 mouse
- **Then** the refund is 350 − 33 = 317 EGP (200 × 350 ÷ 2,150 = 32.6, rounded to 33)

### RET-10 Delivery is refunded only for our mistakes (US-2, BR-6)

- **Given** an order with an 85 EGP delivery fee
- **When** every returned item is faulty or the wrong item
- **Then** the 85 EGP is refunded
- **And** when any returned item is a change of mind, it isn't

### RET-11 The money goes back the way it came (US-2, BR-7)

- **Given** an order paid by card, and one paid cash on delivery
- **When** a return is accepted
- **Then** the card order is refunded to the card, and the cash order to a mobile wallet

### RET-12 The refund date skips the weekend (US-2, BR-7)

- **Given** a return approved on Thursday 2026-12-24
- **When** the refund date is calculated
- **Then** it is Monday 2027-01-04: 7 business days, skipping Fridays and Saturdays

### RET-13 An accepted return is saved and confirmed by email (US-3)

- **Given** a valid return request
- **When** it is accepted
- **Then** the return is saved once
- **And** one email goes to the customer with the return number, the total, the method and the date

### RET-14 Nothing is saved or sent for a refused or unknown order (US-3, BR-2)

- **Given** a request that is refused, or an order number that doesn't exist
- **When** the customer sends it
- **Then** nothing is saved and no email is sent

## Non-functional requirements

- **NFR-1** Checking a request takes under 50 ms; it's pure calculation, no network.
- **NFR-2** Amounts are whole Egyptian pounds; no floating-point totals reach the customer.
- **NFR-3** The rules don't depend on the server's time zone or clock: the current time is passed in.

## Glossary

| Term | Meaning |
|---|---|
| Return window | The days from delivery during which a return can be requested (BR-1) |
| Business day | Sunday to Thursday; Friday and Saturday are Egypt's weekend |
| Mobile wallet | Vodafone Cash, Orange Cash, Etisalat Cash or InstaPay |
| Our mistake | A faulty item or the wrong item sent |

## Open questions

- Should a customer be able to cancel a return before the courier collects it? (Product, by January.)
