// Checkout: the UX audit fixes.
// 1. Phone: setCustomValidity with isValidMobile on input; normalizePhone on blur; message in #mobile-error
// 2. Order summary in #summary: items, subtotal, discount, delivery, total (checkoutSummary)
// 3. Coupon field, governorate change → re-render; cash on delivery disabled above COD_LIMIT
// 4. Put the cart JSON and the total in the hidden inputs; the button says "Place order (1,005 EGP)"
// 5. On submit: sessionStorage.setItem("shoplite-order-placed", "1")
