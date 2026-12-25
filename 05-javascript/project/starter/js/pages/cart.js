// The cart page: render the table from readCart() and the catalogue.
// 1. render(): rows with the name, price, a quantity input (data-id) and a Remove button (data-remove);
//    subtotal, delivery and total; the "Deliver to" select; an empty state
// 2. ONE "change" listener and ONE "click" listener on #cart (event delegation)
// 3. Remove shows "Removed X. Undo" in #cart-status; Undo puts the line back (restoreItem)
// 4. Keep the keyboard focus where it was after each render
