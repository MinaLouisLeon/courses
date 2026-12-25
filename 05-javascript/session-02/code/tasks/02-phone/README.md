# Task 02: fix the phone number field

The UX audit found that ShopLite's checkout rejects phone numbers with spaces (severity 3). Write `normalizePhone` and
`isValidMobile` so that "010 1234 5678", "+20 10 1234 5678" and "010-1234-5678" are all accepted. ShopLite milestone 3
uses your logic.

## Check your work

```bash
cd 02-phone
node --test
```

Every test should pass. Read the failure messages: they show the input, what your function returned and what was expected.
