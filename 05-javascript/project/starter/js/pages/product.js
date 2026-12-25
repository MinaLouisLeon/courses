// Product pages: Add to cart without leaving the page.
// 1. Select form.buy (some pages, like the headphones, have no buy form: check for null)
// 2. On submit: preventDefault, addItem(readCart(), id, qty), writeCart, and a role="status" message
//    "Added 2 × Arc LED desk lamp to your cart. View cart (3)"
// 3. Delivery estimate: a governorate <select> (fillSelect + GOVERNORATES) and the fee and days for this product
