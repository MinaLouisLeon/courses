// Task 02: the phone field (a real bug from the ShopLite UX audit).
// Customers type numbers like "010 1234 5678", "+20 10 1234 5678" or "010-1234-5678" and the site rejects them.
// Write two functions, then run:  node --test

// normalizePhone(input)
//   Remove spaces and dashes. If it starts with "+20", replace that with "0". If it starts with "0020", same.
//   Return the result.   "010 1234 5678" → "01012345678"    "+20 10 1234 5678" → "01012345678"
export function normalizePhone(input) {
  // TODO: use a loop over the characters, or string methods like replaceAll and startsWith
}

// isValidMobile(input)
//   true if the normalized number has exactly 11 characters, every character is a digit,
//   and it starts with 010, 011, 012 or 015. Otherwise false.
//   Tip: loop over the characters and check each one is between "0" and "9".
export function isValidMobile(input) {
  // TODO
}
