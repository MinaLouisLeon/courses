# Feature: Order cancellation

| | |
|---|---|
| Status | Draft |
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

<!-- ### US-1 … -->

## Use case

<!-- ### UC-1 Cancel an order -->

## Acceptance criteria

<!-- ### CAN-01 … (US-1, BR-1) -->
