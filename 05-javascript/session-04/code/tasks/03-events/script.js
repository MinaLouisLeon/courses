// Task 03: events. Add listeners so every part of the page works. The price is 350 EGP.
const PRICE = 350;

// 1. Quantity: #plus adds 1, #minus subtracts 1, never below 1 or above 5.
//    After every change, #line-total shows the price × qty, e.g. "700 EGP".
//    Typing in #qty (the input event) must also update the total.

// 2. Keyboard: ArrowUp/ArrowDown in #qty already work in number inputs. Add "+" and "-" keys too
//    (keydown, event.key). Call event.preventDefault() so the character isn't typed.

// 3. Favourites: clicking #fav toggles aria-pressed between "true" and "false",
//    and the text between "♥ In favourites" and "♡ Add to favourites".

// 4. Tooltip: show #tip (hidden = false) on mouseenter AND focus of #info; hide it on mouseleave AND blur.

// 5. Colours: ONE click listener on #colours (event delegation). Clicking a colour button sets
//    #chosen to its data-colour and gives only that button aria-pressed="true" (the others "false").

// 6. Form: on submit, stop the page reloading, put "We'll email you at <email>." into #message, and reset the form.
