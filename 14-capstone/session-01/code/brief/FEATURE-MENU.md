# Feature menu

Choose **one** feature. Each touches the spec, the API, the shop, the pretend API and the tests. Sizes: **M** is a
complete capstone; **L** is bigger and can earn the "ambition" credit in the rubric if it's finished. A stretch
goal counts only once the feature itself meets [`REQUIREMENTS.md`](REQUIREMENTS.md).

The first user story of each is a starting point: your spec will have more, and your own rules.

| # | Feature | Size | Starting user story | What makes it interesting |
|---|---|---|---|---|
| 1 | **Order tracking** | M | As a customer, I want to see where my order is and when it changed, so that I don't have to call the shop | A status history with dates (embedded documents), allowed transitions (pending → packed → shipped → delivered; cancel only before shipping), a timeline on the order page, the admin's reason for a cancellation |
| 2 | **Back-in-stock alerts** | M | As a shopper, I want to leave my email on a sold-out product, so that I know when to come back | One sign-up per email and product, a list for the admin when stock goes from 0 to more, the email stored and never shown to others, unsubscribe |
| 3 | **Saved addresses** | M | As a returning customer, I want to pick a saved address at checkout, so that I don't type it again | Up to 5 addresses per account, a default one, checkout pre-filled, governorate rules reused, only the owner can see or change them |
| 4 | **Wishlist in my account** | M | As a customer, I want my wishlist on every device I sign in on, so that I can shop from my phone and my laptop | Today's wishlist lives in `localStorage`: merge it into the account on sign-in, keep guests working, the header count from the server |
| 5 | **Product questions** | M | As a shopper, I want to ask a question about a product and read the answers, so that I can decide before buying | Questions by signed-in customers, answers by admins only, unanswered questions listed for the admin, limits on length and how often one person can ask |
| 6 | **Sales dashboard** | M | As the store owner, I want to see sales by day and the best-selling products, so that I know what to restock | MongoDB aggregation pipelines (Course 09), a date range, totals that match the orders exactly, a chart and an accessible table of the same numbers |
| 7 | **Returns requests** | L | As a customer, I want to ask to return items from a delivered order, so that I get my money back without calling | Start from Course 12's `docs/returns/FEATURE.md` (RET-01 to RET-14): a 14-day window counted in business days, the delivery fee refunded only for a full return, the admin's approve and refuse |
| 8 | **Product management** | L | As a store admin, I want to add, edit and hide products with their images, so that I can change the catalogue myself | The API's create and delete exist: add the admin pages, image upload with size and type limits, hidden products kept for old orders, the catalogue's validation reused |
| 9 | **Arabic and right-to-left** | L | As a customer who reads Arabic, I want the whole shop in Arabic, so that I can shop in my language | Every string in message files, a language switch remembered across visits, `dir="rtl"` with Bootstrap's RTL build, numbers and money formatted for `ar-EG`, the API's messages in both languages |
| 10 | **Your own idea** | M or L | Write it in `PROPOSAL.md` | Approved by your instructor first: it must change the API and the shop, and have rules worth testing |

**Not on the menu:** coupons the admin manages (the worked example), and anything that only changes the look of a
page.

## How to choose

- Pick the one whose rules you can explain to a classmate in two sentences.
- Look at what already exists in your ShopLite: features 3, 4 and 8 change code you know well; 1, 2, 5 and 7 add new
  collections; 6 is mostly the database; 9 touches every page.
- If two classmates choose the same feature, that's fine: your specs, rules and code will differ.
