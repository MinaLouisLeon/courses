# Solution 02: heuristic evaluation of ShopLite milestone 2

Real problems in milestone 2, sorted by severity. Students will word them differently and may rate them a point
higher or lower; that's normal.

| # | Problem | Where | Heuristic | Severity | Recommendation |
|---|---|---|---|---|---|
| 1 | Only 9 governorates in the list (no Gharbia): Omar in Tanta cannot order at all | Checkout | Error prevention; match the real world | **4** | List all 27 governorates; consider type-to-filter |
| 2 | The mobile field rejects spaces and `+20` (`pattern="01[0125][0-9]{8}"`), the exact problem P4 described | Checkout | Error prevention; error recovery | **3** | Accept spaces, dashes and +20, normalise in code; keep the hint |
| 3 | Delivery cost is never shown before the cart; the product page says only "1–5 days"; the cart says "Free" with no rule | Product, cart | Visibility of system status; match the real world | **3** | Fee and delivery day on the product page; state the free-delivery threshold |
| 4 | "Add to cart" gives no confirmation, and the cart always shows the same two items | Product, cart | Visibility of system status | **3** | Confirm the add (message, count); real cart in the JavaScript course |
| 5 | Search doesn't filter anything; it just reloads the products page | Header | Visibility; match expectations | **3** | Real search in the JavaScript course; meanwhile, don't show a search box that does nothing |
| 6 | No order summary on the checkout page: you can't see what you're buying or the delivery fee while filling it in | Checkout | Recognition rather than recall | **2** | Summary with items, delivery and total at the top (mobile) or side (desktop) |
| 7 | Email is required, although most customers don't want an account (only 7 of 40 would create one first) | Checkout | Flexibility; minimalist design | **2** | Make email optional ("for the receipt") |
| 8 | To remove an item you set the quantity to 0 and press "Update cart"; there's no Remove button and no undo | Cart | User control and freedom | **2** | A Remove button per row, with undo |
| 9 | Specs use jargon ("2.4 GHz USB-C receiver") with no plain explanation | Product | Match the real world | **2** | "In plain words" summary before the table |
| 10 | No phone or WhatsApp contact in the header or near checkout | All | Help and documentation | **1** | Help link in the header; WhatsApp on product and checkout pages |

**What works well (say this too):** visible labels and "(required)" markers, a mobile hint with an example, cash on
delivery selected by default, the total repeated on the "Place order" button, the FAQ next to the decision on the
product page, a breadcrumb, and a clear focus ring.
