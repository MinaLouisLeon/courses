# Feature: Order cancellation

| | |
|---|---|
| Status | Approved, 2026-12-22 |
| Code | `solutions/02-tdd/cancellation.ts` (Task 02) |
| Owner | Product (ShopLite) |

## Goal

Customers can cancel an order on the website until it ships, instead of phoning support.

## Scope

In scope: cancelling a whole order before it ships, the handling fee, the refund, the stock and the coupon.

Out of scope: cancelling part of an order; cancelling after shipping (that's a return).

## Business rules

- **BR-1** An order can be cancelled while it is pending or packed. Shipped, delivered and already cancelled orders can't be.
- **BR-2** Cancelling a pending order is free. Cancelling a packed order costs a 25 EGP handling fee.
- **BR-3** Cancelling within 30 minutes of placing the order is always free, even when it's packed.
- **BR-4** Card payments are refunded (the total minus any fee) within 3 business days of the cancellation. Cash on delivery orders pay no fee and have nothing to refund.
- **BR-5** A coupon used on a cancelled order can be used again.
- **BR-6** Every item of a cancelled order goes back into stock.

## User stories

### US-1 Cancel my order

As a **customer**, I want to **cancel an order on the website before it ships**, so that **I don't have to phone
support or refuse the courier**.

Priority: must. Acceptance criteria: CAN-01 to CAN-05.

### US-2 Get my money back

As a **customer who paid by card**, I want to **know what will be refunded and by when**, so that **I can check that
the money arrived**.

Priority: must. Acceptance criteria: CAN-06 to CAN-08.

### US-3 Keep stock and coupons right

As the **store manager**, I want **cancelled items back in stock and coupons usable again**, so that **we don't lose
sales or get complaints about "used" coupons**.

Priority: should. Acceptance criteria: CAN-09, CAN-10.

## Use case

### UC-1 Cancel an order

| | |
|---|---|
| Actor | Customer (signed in); the payment provider (secondary) |
| Goal | Cancel a whole order that hasn't shipped |
| Preconditions | The customer is signed in and owns the order |
| Trigger | The customer selects "Cancel order" on an order in their account |
| Postconditions | The order is cancelled, the items are back in stock, the coupon is free again and any refund is scheduled |

**Main flow**

1. The customer selects "Cancel order".
2. The system shows the fee (if any), the refund and the refund date.
3. The customer confirms.
4. The system cancels the order, restocks the items, releases the coupon and starts the refund.
5. The system shows the confirmation.

**Alternative flows**

- 2a. Cash on delivery: the system shows "Nothing to pay or refund".

**Exceptions**

- 1a. The order has shipped or been delivered: the system explains that it can be returned after delivery instead.
- 1b. The order is already cancelled: the system says so and changes nothing.

## Acceptance criteria

### CAN-01 A pending order is cancelled free (US-1, BR-1, BR-2)

- **Given** a pending card order of 1,800 EGP placed 2 hours ago
- **When** the customer cancels it
- **Then** it is cancelled with no fee and 1,800 EGP refunded

### CAN-02 A packed order keeps a 25 EGP fee (US-1, BR-2)

- **Given** a packed card order placed 2 hours ago
- **When** the customer cancels it
- **Then** a 25 EGP handling fee is kept

### CAN-03 Free within 30 minutes, even when packed (US-1, BR-3)

- **Given** a packed card order
- **When** the customer cancels it 5 minutes, exactly 30 minutes, or 31 minutes after ordering
- **Then** the fee is 0, 0 and 25 EGP

### CAN-04 Shipped and delivered orders can't be cancelled (US-1, BR-1)

- **Given** a shipped order, and a delivered one
- **When** the customer tries to cancel
- **Then** both are refused with "too-late"

### CAN-05 A cancelled order can't be cancelled again (US-1, BR-1)

- **Given** an order that is already cancelled
- **When** the customer tries to cancel it
- **Then** it is refused with "already-cancelled"

### CAN-06 Card refunds are the total minus the fee (US-2, BR-4)

- **Given** a packed card order of 1,800 EGP placed 2 hours ago
- **When** it is cancelled
- **Then** 1,775 EGP is refunded to the card

### CAN-07 The refund arrives within 3 business days (US-2, BR-4)

- **Given** a card order cancelled on Thursday 2026-12-24
- **When** the refund date is set
- **Then** it is Tuesday 2026-12-29: 3 business days, skipping Friday and Saturday

### CAN-08 Cash on delivery: no fee, no refund (US-2, BR-2, BR-4)

- **Given** a packed cash-on-delivery order placed 2 hours ago
- **When** it is cancelled
- **Then** the fee is 0, the refund is 0 and there is no refund date

### CAN-09 The coupon can be used again (US-3, BR-5)

- **Given** an order that used the coupon WELCOME10
- **When** it is cancelled
- **Then** WELCOME10 is released for the customer to use again

### CAN-10 Every item goes back into stock (US-3, BR-6)

- **Given** an order of 2 mice and 1 keyboard
- **When** it is cancelled
- **Then** 2 mice and 1 keyboard go back into stock
