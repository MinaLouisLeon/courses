# Task 01: write the spec for order cancellation

The shop owner's request, from a voice note:

> "People ring us to cancel all the time. Let them cancel on the website while we haven't shipped. If it's already
> packed we lose money repacking it, so keep 25 pounds, unless they cancel within half an hour of ordering, that's
> fine, it happens. Cash orders, nothing to charge, obviously. Card orders get their money back in three working
> days. And put the stock back and let them use their coupon again, people complain about that."

The business rules are already agreed (they're in `FEATURE.md`). Write the rest of the spec in `FEATURE.md`:

1. **Three user stories** (`### US-1 …`) in the form "As a …, I want …, so that …": at least one for the customer
   cancelling, one about getting the money back, and one for the store (stock and coupons).
2. **One use case** (`### UC-1 Cancel an order`) with Actor, Goal, Preconditions, Trigger and Postconditions, a main
   flow of at least 3 numbered steps, and exceptions (shipped, already cancelled).
3. **At least 8 acceptance criteria** (`### CAN-01 Title (US-1, BR-1)`), each with **Given**, **When**, **Then** and
   real values. Together they must check every business rule, including the boundary: is exactly 30 minutes free?
   Use the amounts (25 EGP), the 30 minutes and the 3 business days in your examples.

Check it as often as you like:

    npm run task tasks/01-spec

The checker can't judge whether your criteria are *right*, only whether they're complete and testable. Compare
yours with `solutions/01-spec/FEATURE.md` afterwards: Task 02 builds the code from that one.
