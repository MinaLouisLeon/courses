# Task 01: a locale context

ShopLite needs English and Arabic. In `LocaleContext.tsx`:

1. **`LocaleProvider`** keeps the locale in state (starting at `initial`, default `"en"`) and provides a value
   with `locale`, `dir` (`"rtl"` for Arabic), `setLocale`, `t(key)` (from `messages.ts`) and `formatPrice(amount)`
   (`Intl.NumberFormat` with `"ar-EG"` or `"en-EG"`, style `currency`, currency `EGP`, no decimals). Memoize the
   value. Wrap the children in `<div lang={locale} dir={dir}>`.
2. **`useLocale()`** returns the value, and throws `useLocale must be used inside <LocaleProvider>` outside one.

`LocaleWidgets.tsx` is given.

```bash
npm run task tasks/01-locale     # type check, then 5 tests
```

Solution: `solutions/01-locale/`.
