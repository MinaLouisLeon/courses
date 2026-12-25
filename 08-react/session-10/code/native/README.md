# ShopLite mobile (Expo + React Native)

The storefront for phones: a product list with search, product screens, and a cart, built with React Native
components (`View`, `Text`, `Image`, `Pressable`, `FlatList`) and Expo Router (one file per screen in `src/app/`).

```bash
npm install
npm start               # scan the QR code with the Expo Go app (Android, iOS), or press a / i for an emulator
npm run web             # the same app in a browser (react-native-web)
npm test                # Jest + React Native Testing Library
npm run typecheck
```

| Path | What's inside |
|---|---|
| `src/app/` | Screens: `_layout.tsx` (stack navigator + providers), `index.tsx`, `product/[id].tsx`, `cart.tsx` |
| `src/components/ProductList.tsx` | Search + `FlatList`, and its tests |
| `src/cart/` | The same reducer and context pattern as the web cart |
| `assignments/homework-ten/` | Build the cart screen |

Releasing to the stores: `npx eas-cli build` builds signed Android and iOS apps in the cloud, `npx eas-cli submit`
uploads them, and `npx eas-cli update` ships JavaScript-only fixes without a store review.
