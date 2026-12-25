---
track: React Track
course: React
courseShort: RE
courseNo: "08"
session: 10
title: Advanced Topics
subtitle: React Native, server-side rendering, static generation, and how to deploy each
glyph: "R"
version: "1.0"
objectives:
  - Explain how React Native renders native components, and build screens with Expo, Expo Router and StyleSheet
  - Test React Native components with React Native Testing Library, and know how apps reach the stores
  - Explain client-side rendering, server-side rendering and hydration, and their effect on speed and SEO
  - Render React on the server by hand and with React Router framework mode, with loaders, meta tags and caching
  - Generate static pages at build time, and choose per page between SSG, SSR and client rendering
  - Compare deployment targets and release strategies such as previews, blue-green, canary and feature flags
prerequisites:
  - "Sessions 1–9, especially Session 3 (React Router) and Session 9 (building and deploying an app)"
  - "Node.js and npm basics"
materials:
  - "`slides.pptx`: presentation deck"
  - "`code/native/`: ShopLite for phones with Expo and Expo Router; `npm start` and scan the QR code with Expo Go, or `npm run web`"
  - "`code/basics/`: SSR and SSG with nothing but React (`renderToString`, `hydrateRoot`, `prerender`); tasks 01 and 02"
  - "`code/framework/`: ShopLite's storefront in React Router framework mode, with SSR, prerendered pages and a Dockerfile"
  - "`code/native/assignments/homework-ten/`: the cart screen in React Native"
outline:
  - React Native
  - Server-Side Rendering (SSR)
  - Static Site Generation (SSG)
  - Deployment Strategies
flow:
  - "React Native and Expo: components, styling, navigation, testing"
  - "CSR vs SSR; rendering on the server and hydrating; task 01"
  - "SSR with a framework: loaders, meta, caching"
  - "Static site generation by hand and with prerender; task 02"
  - "Where and how to deploy; homework ten"
titleNotes: |
  Everything so far ran in the browser, rendered by JavaScript after the page loaded. Today React leaves that box:
  on phones as a real native app, on the server so the first HTML already contains the page, and at build time so
  pages are plain files on a CDN. Then we look at how each of those is deployed and released safely.
agendaNotes: |
  Four outline topics. Three small projects: native/ (Expo), basics/ (SSR and SSG by hand, the two tasks) and
  framework/ (React Router framework mode). The homework is a React Native screen.
---

# Advanced Topics

React is a way of describing UI as components; **where** those components turn into pixels is a separate choice. In
a browser single-page app (Sessions 1–9), JavaScript builds the DOM after the page loads: **client-side rendering
(CSR)**. **React Native** renders the same kind of components to real iOS and Android views. **Server-side rendering
(SSR)** runs the components on a server and sends finished HTML, which the browser then makes interactive. **Static
site generation (SSG)** renders pages once, at build time, into files. Each choice changes how the app is deployed.

::: ar
React طريقة لوصف الواجهة كـ components، وأين تتحول هذه الـ components إلى بكسلات اختيار منفصل. في تطبيق الصفحة الواحدة يبني JavaScript الصفحة بعد تحميلها، وهذا client-side rendering. و React Native يرسم نفس نوع الـ components كواجهات iOS و Android حقيقية. و SSR يشغّل الـ components على الخادم ويرسل HTML جاهزاً، و SSG يرسم الصفحات مرة واحدة وقت البناء كملفات. وكل اختيار يغيّر طريقة النشر.
:::

```slide
type: cards
title: Where React renders
cards:
  - title: "CSR"
    text: "In the browser, after the JavaScript loads. Sessions 1–9."
    icon: "○"
  - title: "React Native"
    text: "Real iOS and Android views, from the same React."
    icon: "◐"
    color: teal
  - title: "SSR"
    text: "On the server, per request: HTML first, then hydration."
    icon: "●"
  - title: "SSG"
    text: "At build time, into files a CDN serves."
    icon: "↓"
    color: teal
notes: |
  Same components, same hooks, same state. What changes is when and where they run.
```

```slide
type: section
title: React Native
subtitle: Native apps for iOS and Android, written in React
```

## React Native

### How it works

**React Native** uses React's component model, hooks and state, but instead of rendering HTML elements it renders
**native views**: a `<View>` becomes an `android.view.View` or a `UIView`, a `<Text>` a native text view. Your
JavaScript runs on the phone in **Hermes**, a JavaScript engine made for React Native. In the **New Architecture**
(the default since React Native 0.76 and the only one in current versions), JavaScript calls native code directly
through **JSI** (JavaScript Interface), and the **Fabric** renderer lays out and draws the views; the old
asynchronous "bridge" is gone.

What you share with the web:

- React itself: components, props, state, hooks, context, reducers (ShopLite mobile reuses the cart reducer as is).
- Business logic in plain TypeScript: API clients, validation, formatting.
- Libraries that don't touch the DOM: TanStack Query, Redux Toolkit, Zod.

What's different:

| Web | React Native |
|---|---|
| `<div>`, `<span>`, `<p>` | `<View>`, `<Text>` (all text must be inside `<Text>`) |
| `<img>` | `<Image source={require("./lamp.jpg")}>` or `{ uri }` |
| `<input>` | `<TextInput value onChangeText>` |
| `<button>`, `onClick` | `<Pressable onPress>` |
| Long lists in the DOM | `<FlatList data renderItem keyExtractor>` (virtualized, Session 7) |
| `<div style="overflow: auto">` | `<ScrollView>` |
| CSS files, classes | `StyleSheet.create({ … })` objects, camelCase properties, numbers in density-independent pixels |
| Block layout by default | **Flexbox** for everything, `flexDirection: "column"` by default |
| URLs and React Router | **Expo Router** (files in `src/app/`) or React Navigation |
| `localStorage` | `expo-sqlite`'s key-value store, AsyncStorage, `expo-secure-store` for secrets |
| ARIA attributes | `accessibilityRole`, `accessibilityLabel`, `accessibilityState` (and `role`, `aria-*` props) |

### Expo

**Expo** is the framework the React Native team recommends for new apps. It provides the tooling (`npx expo start`),
hundreds of native modules (camera, location, notifications, secure storage), **Expo Router**, and cloud services to
build and publish apps (EAS). You don't need Xcode or Android Studio to start: the **Expo Go** app on a phone runs
your project by scanning a QR code.

```bash
npx create-expo-app@latest shoplite-mobile --template blank-typescript
cd shoplite-mobile
npx expo install expo-router react-native-safe-area-context react-native-screens expo-linking expo-constants
npm start        # a QR code for Expo Go; a / i for an Android emulator or the iOS simulator; w for the web
```

`npx expo install` picks the versions that match your Expo SDK, which matters because native modules must match the
native code in the app.

### Components and styles

```tsx
export function ProductList({ products, onSelect }: Props) {
  const [query, setQuery] = useState("");
  const shown = products.filter((p) => p.name.toLowerCase().includes(query.trim().toLowerCase()));
  return (
    <View style={styles.screen}>
      <TextInput style={styles.search} accessibilityLabel="Search products" value={query} onChangeText={setQuery} />
      <FlatList
        data={shown}
        keyExtractor={(p) => p.id}
        ListEmptyComponent={<Text>No products match “{query}”.</Text>}
        renderItem={({ item }) => (
          <Pressable accessibilityRole="button" accessibilityLabel={`${item.name}, ${formatEGP(item.price)}`}
                     onPress={() => onSelect(item.id)} style={({ pressed }) => [styles.row, pressed && styles.pressed]}>
            <Image source={PRODUCT_IMAGES[item.id]} style={styles.thumb} />
            <Text style={styles.name}>{item.name}</Text>
          </Pressable>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.paper },
  row: { flexDirection: "row", gap: 12, padding: 16, minHeight: 72 },
  pressed: { backgroundColor: "#f1efe9" },
  thumb: { width: 72, height: 54, borderRadius: 6 },
  name: { fontSize: 16, fontWeight: "600" },
});
```

Styles are plain objects; an array combines them (`[styles.row, pressed && styles.pressed]`). There's no cascade:
each component gets only the styles you give it (text styles inherit only inside nested `<Text>`). Design for touch:
targets of at least 44 × 44 points (iOS) or 48 dp (Android), and safe areas around notches
(`react-native-safe-area-context`).

### Navigation with Expo Router

Expo Router turns files into screens, like Next.js and React Router's file routes:

```text
src/app/
  _layout.tsx        the root layout: providers and a Stack navigator
  index.tsx          "/"            the product list
  product/[id].tsx   "/product/lamp" a dynamic route
  cart.tsx           "/cart"         presented as a modal
```

```tsx
// _layout.tsx
<CartProvider>
  <Stack screenOptions={{ headerRight: () => <CartLink /> }}>
    <Stack.Screen name="index" options={{ title: "ShopLite" }} />
    <Stack.Screen name="cart" options={{ title: "Your cart", presentation: "modal" }} />
  </Stack>
</CartProvider>

// index.tsx
<ProductList products={PRODUCTS} onSelect={(id) => router.push(`/product/${id}`)} />

// product/[id].tsx
const { id } = useLocalSearchParams<{ id: string }>();
```

A **Stack** slides screens in with a back button and a swipe-back gesture; **Tabs** gives a bottom tab bar. Every
screen also has a URL, which gives deep links (`shoplite://product/lamp`) and a web version for free.

### Testing

React Native Testing Library has the same philosophy and queries as the web version (Session 5), with Jest and the
`jest-expo` preset. In version 14, `render` and events are **async**:

```tsx
test("lists the products and opens one", async () => {
  const onSelect = jest.fn();
  const user = userEvent.setup();
  await render(<ProductList products={PRODUCTS} onSelect={onSelect} />);
  await user.press(screen.getByRole("button", { name: "Arc LED desk lamp, 650 EGP" }));
  expect(onSelect).toHaveBeenCalledWith("lamp");
});
```

End-to-end tests on real devices or emulators use tools such as **Maestro** or **Detox**.

### Releasing

- **Development:** Expo Go for quick starts; a **development build** (your own Expo Go, with your native modules)
  once you add native libraries Expo Go doesn't include.
- **Builds:** `npx eas-cli build` builds signed Android (`.aab`) and iOS (`.ipa`) apps in the cloud.
- **Stores:** `npx eas-cli submit` uploads them to Google Play and the App Store, which review them (hours to days).
- **Over-the-air updates:** `npx eas-cli update` ships JavaScript and asset changes straight to installed apps,
  without a store review, for bug fixes. Native changes still need a new build.

### When to choose what

| Option | Choose it when |
|---|---|
| A responsive web app / PWA (Courses 02–07) | Most customers come from search and links; no device features needed |
| **React Native + Expo** | You want store apps and native feel, with a React team, sharing logic with the web |
| Native Swift / Kotlin | Heavy platform-specific features, maximum performance, separate teams |
| Flutter | A team that prefers Dart and draws its own UI |

::: deprecated `expo-cli`, `create-react-native-app` and the bridge → `create-expo-app`, the local Expo CLI and the New Architecture
#### What it is
React Native apps used to start with `create-react-native-app` or the globally installed `expo-cli`, and JavaScript
talked to native code through an asynchronous, JSON-serialising **bridge**. Navigation was configured by hand with
React Navigation in every project.

#### Why it's deprecated
The global `expo-cli` was replaced by a CLI inside each project (`npx expo`) so every project uses the right
version. The bridge made every call between JavaScript and native code slow and asynchronous, which hurt scrolling
and animations; React Native removed it after the New Architecture became the default in 0.76.

#### What replaced it
`npx create-expo-app`, `npx expo …`, the New Architecture (JSI, Fabric, TurboModules), Hermes, and Expo Router
(built on React Navigation).

#### When you'll still see it
In older apps and tutorials, and in libraries that haven't been updated for the New Architecture (check
reactnative.directory before adding one).
:::

::: ar
React Native يستخدم نفس نموذج الـ components والـ hooks والـ state، لكنه يرسم واجهات أصلية بدل HTML: View و Text و Image و TextInput و Pressable و FlatList. الكود يعمل على الهاتف في محرك Hermes، وفي الـ New Architecture يتصل JavaScript بالكود الأصلي مباشرة عبر JSI. نشارك مع الويب منطق React والـ reducers وعملاء الـ API، وتختلف الـ components والتنسيق بـ StyleSheet و Flexbox والتنقل.
Expo هو الإطار الموصى به: أدوات التشغيل ووحدات أصلية و Expo Router الذي يحوّل الملفات إلى شاشات، و Expo Go لتجربة التطبيق بمسح QR code. نختبر بـ React Native Testing Library مع Jest، وننشر بـ EAS Build و Submit، ونرسل إصلاحات JavaScript مباشرة بـ EAS Update.
:::

```slide
type: compare
title: Web or React Native?
left:
  label: "Web"
  color: accent
  title: React DOM
  items:
    - "div, span, img, input, button"
    - "CSS files, classes, cascade"
    - "React Router, localStorage"
right:
  label: "Native"
  color: teal
  title: React Native
  items:
    - "View, Text, Image, TextInput, Pressable"
    - "StyleSheet objects, Flexbox, no cascade"
    - "Expo Router, expo-sqlite, secure store"
notes: |
  The cart reducer in native/src/cart/ is the web cart's reducer, unchanged. Only the screens are new.
```

```slide
type: code
title: A React Native screen
lang: tsx
file: native/src/components/ProductList.tsx
steps:
  - caption: "**View**, **TextInput**, and a virtualized **FlatList**."
    code: |
      <View style={styles.screen}>
        <TextInput accessibilityLabel="Search products" value={query} onChangeText={setQuery} />
        <FlatList data={shown} keyExtractor={(p) => p.id} renderItem={({ item }) => <Row item={item} />} />
      </View>
  - caption: "**Pressable** for touches, with a role and a label."
    code: |
      <Pressable accessibilityRole="button" accessibilityLabel={`${item.name}, ${formatEGP(item.price)}`}
                 onPress={() => onSelect(item.id)} style={({ pressed }) => [styles.row, pressed && styles.pressed]}>
        <Image source={PRODUCT_IMAGES[item.id]} style={styles.thumb} />
        <Text style={styles.name}>{item.name}</Text>
      </Pressable>
  - caption: "**StyleSheet**: camelCase, numbers, Flexbox."
    code: |
      const styles = StyleSheet.create({
        screen: { flex: 1, backgroundColor: colors.paper },
        row: { flexDirection: "row", gap: 12, padding: 16, minHeight: 72 },
        thumb: { width: 72, height: 54, borderRadius: 6 },
      });
notes: |
  Run npm start in native/ and scan the QR code with Expo Go, or npm run web for the browser version.
```

```slide
type: code
title: Expo Router and testing
lang: tsx
file: native/src/app/_layout.tsx
steps:
  - caption: "**Files are screens**; _layout.tsx holds the providers and a **Stack**."
    code: |
      <CartProvider>
        <Stack screenOptions={{ headerRight: () => <CartLink /> }}>
          <Stack.Screen name="index" options={{ title: "ShopLite" }} />
          <Stack.Screen name="cart" options={{ title: "Your cart", presentation: "modal" }} />
        </Stack>
      </CartProvider>
  - caption: "**Navigate** with router; read **[id]** with useLocalSearchParams."
    file: native/src/app/product/[id].tsx
    code: |
      router.push(`/product/${id}`);

      const { id } = useLocalSearchParams<{ id: string }>();
  - caption: "**RNTL**: async render, user.press, queries by role."
    file: native/src/components/ProductList.test.tsx
    code: |
      const user = userEvent.setup();
      await render(<ProductList products={PRODUCTS} onSelect={onSelect} />);
      await user.press(screen.getByRole("button", { name: "Arc LED desk lamp, 650 EGP" }));
      expect(onSelect).toHaveBeenCalledWith("lamp");
notes: |
  npm test in native/ runs Jest with the jest-expo preset.
```

```slide
type: section
title: Server-Side Rendering (SSR)
subtitle: HTML from the server first, interactivity after
```

## Server-Side Rendering (SSR)

### What client-side rendering costs

A single-page app sends an almost empty HTML page (`<div id="root"></div>`) and a large JavaScript file. Nothing
useful appears until the JavaScript has downloaded, parsed and run, and then fetched its data. On a slow phone or
network, that's seconds of blank screen (a slow **LCP**, Session 7). Crawlers and link previews (WhatsApp,
Facebook) may see no content at all.

### SSR and hydration

With **server-side rendering**, the server runs your React components **for each request** and sends HTML that
already contains the page. The browser shows it immediately, then downloads the JavaScript, and React **hydrates**
it: it renders the same components again in memory, matches them to the existing DOM, and attaches event handlers,
instead of creating new DOM nodes.

```text
CSR:  request → empty HTML → download JS → run → fetch data → render → content          (content late)
SSR:  request → server fetches data and renders → HTML with content → download JS → hydrate (content early, interactive after)
```

The cost: a server that does work on every request, a slower **time to first byte** if the data is slow (streaming
helps), and some code that must run in both places.

### SSR with nothing but React

```tsx
// On the server
import { renderToString } from "react-dom/server";

const data = { products, user: "Layla" };
const html = `<!doctype html><html><body>
  <div id="root">${renderToString(<App {...data} />)}</div>
  <script>window.__DATA__=${safeJson(data)}</script>
  <script type="module" src="/client.js"></script>
</body></html>`;
```

```tsx
// In the browser (client.js)
import { hydrateRoot } from "react-dom/client";
hydrateRoot(document.getElementById("root")!, <App {...window.__DATA__} />);
```

Three things must be right:

1. **The same data on both sides.** The client must render exactly what the server rendered, so the server sends its
   data along (here in `window.__DATA__`). If the first client render differs (a different time, a random id, a
   value from `localStorage`), React reports a **hydration mismatch** and has to fix the DOM.
2. **Safe serialisation.** Data inside `<script>` must not contain `</script>`: a product name like
   `</script><script>…` would let anyone inject code. Escape `<` as `\u003c` (and U+2028/U+2029), never put raw
   `JSON.stringify` output in HTML.
3. **Code that runs on the server can't use the browser.** `window`, `document`, `localStorage` don't exist during
   SSR. Read them in `useEffect` (which only runs in the browser), and use `useId` for ids that must match.

**Streaming**: `renderToPipeableStream` (Node.js) and `renderToReadableStream` (web streams) send the HTML in pieces
as it's ready. With `<Suspense>`, the page shell arrives first and slow parts stream in later, each hydrating as
soon as it arrives. Their `bootstrapScriptContent` and `bootstrapModules` options add the data and the client
script (`code/basics/examples/ssr-server.tsx`).

### SSR with a framework

Doing this by hand for a real app means also handling routing, data loading per route, code splitting, `<head>` tags,
errors and caching. Frameworks do it: **React Router framework mode** (the successor of Remix), **Next.js**, and
others (TanStack Start). ShopLite's storefront in `code/framework/` uses React Router:

```tsx
// app/routes/home.tsx: rendered on the server for every request
export async function loader() {
  return { stock: await liveStock(), renderedAt: new Date().toISOString() };   // runs on the server only
}

export function meta(): Route.MetaDescriptors {
  return [{ title: "ShopLite · Desk gear delivered across Egypt" }, { name: "description", content: "…" }];
}

export function headers(): HeadersInit {
  return { "Cache-Control": "public, max-age=0, s-maxage=60, stale-while-revalidate=300" };
}

export default function Home({ loaderData }: Route.ComponentProps) {
  return <ul>{PRODUCTS.map((p) => <li key={p.id}>{p.name} · {loaderData.stock[p.id]} in stock</li>)}</ul>;
}
```

- **`loader`** runs on the server before rendering; its result is in the HTML and passed to the component as
  `loaderData`, already typed (`./+types/home` is generated by `react-router typegen`). On client-side navigations,
  React Router calls the loader through a fetch, so the page doesn't reload.
- Files ending in **`.server.ts`** never reach the browser bundle: the place for database code and secrets.
- **`meta`** sets the `<title>` and meta tags per page (search engines, link previews with `og:` tags).
- **`headers`** controls caching: `s-maxage=60` lets a CDN serve the same HTML for 60 seconds, and
  `stale-while-revalidate` serves the old page while a new one renders. Caching is what makes SSR cheap.
- Throwing `data("Not found", { status: 404 })` in a loader shows the `ErrorBoundary` with a real 404 status.

**React Server Components** go one step further: components that run only on the server (they can read the database
directly) and send no JavaScript to the browser. Next.js's App Router is built on them; React Router supports them
experimentally. They're covered briefly in Session 11's emerging trends.

::: deprecated `ReactDOM.hydrate`, `renderToNodeStream` and `getInitialProps` → `hydrateRoot`, streaming APIs and loaders
#### What it is
React 17 and earlier hydrated with `ReactDOM.hydrate(element, container)` and streamed with `renderToNodeStream`.
Next.js pages fetched data with `getInitialProps`, later `getServerSideProps`.

#### Why it's deprecated
`ReactDOM.hydrate` and `render` were removed in React 19; `renderToNodeStream` was removed too, because it couldn't
stream Suspense boundaries. `getInitialProps` ran on both server and client, which was confusing and slow.

#### What replaced it
`hydrateRoot` from `react-dom/client`; `renderToPipeableStream` and `renderToReadableStream`; route **loaders**
(React Router) and **Server Components** (Next.js App Router) for data.

#### When you'll still see it
In React 16–18 apps and Next.js projects that still use the Pages Router (which is supported).
:::

::: ar
تطبيق الصفحة الواحدة يرسل HTML شبه فارغ وملف JavaScript كبيراً، فلا يظهر شيء مفيد حتى يُحمّل ويعمل، وقد لا ترى محركات البحث المحتوى. مع SSR يرسم الخادم الـ components لكل طلب ويرسل HTML فيه الصفحة، ثم يقوم React بالـ hydration: يرسم نفس الـ components في الذاكرة ويربطها بالـ DOM الموجود ويضيف الأحداث.
يجب أن تكون البيانات نفسها في الجهتين وإلا حدث hydration mismatch، ويجب تهريب البيانات داخل script حتى لا يُحقن كود، والكود على الخادم لا يستطيع استخدام window أو localStorage. البث بـ renderToPipeableStream يرسل الصفحة على دفعات. والأطر مثل React Router framework mode و Next.js تتولى الـ routing والـ loaders والـ meta والأخطاء والتخزين المؤقت.
:::

```slide
type: diagram
title: CSR or SSR?
steps:
  - caption: "**CSR**: an empty page until the JavaScript has run and fetched."
    nodes:
      - { id: a, label: "Empty HTML", x: 0.3, y: 1.4, w: 2.2, h: 0.9, style: mist }
      - { id: b, label: "Download + run JS", x: 2.9, y: 1.4, w: 2.8, h: 0.9, style: mist }
      - { id: c, label: "Fetch data", x: 6.1, y: 1.4, w: 2.2, h: 0.9, style: mist }
      - { id: d, label: "Content", x: 8.7, y: 1.4, w: 2.6, h: 0.9, style: accent }
    edges:
      - [a, b]
      - [b, c]
      - [c, d]
  - caption: "**SSR**: content in the first HTML; **hydration** makes it interactive."
    nodes:
      - { id: s, label: "Server: data + render", x: 0.3, y: 1.4, w: 3.0, h: 0.9, style: mist }
      - { id: h, label: "HTML with content", x: 3.7, y: 1.4, w: 2.8, h: 0.9, style: accent }
      - { id: j, label: "Download JS", x: 6.9, y: 1.4, w: 2.2, h: 0.9, style: mist }
      - { id: y, label: "Hydrated", x: 9.5, y: 1.4, w: 2.0, h: 0.9, style: teal }
    edges:
      - [s, h]
      - [h, j]
      - [j, y]
notes: |
  View the source of the SSR example (npm run ssr in basics/): the products are in the HTML. The SPA from Session 9
  only has <div id="root">.
```

```slide
type: code
title: SSR by hand
lang: tsx
file: basics/solutions/01-ssr/ssr.tsx
steps:
  - caption: "**Server**: renderToString, plus the data and the client script."
    code: |
      const body = renderToString(<App {...data} />);
      return `<!doctype html>…<div id="root">${body}</div>
        <script>window.__DATA__=${safeJson(data)}</script>
        <script type="module" src="/client.js"></script>…`;
  - caption: "**Safe JSON**: no \"</script>\" inside the script."
    code: |
      export function safeJson(value: unknown): string {
        return JSON.stringify(value).replace(/</g, "\\u003c").replace(/\u2028/g, "\\u2028").replace(/\u2029/g, "\\u2029");
      }
  - caption: "**Browser**: hydrateRoot with the same data."
    code: |
      hydrateRoot(container, <App {...window.__DATA__} />);
notes: |
  Ask what happens if the client renders new Date() instead of the server's renderedAt: a hydration mismatch.
```

```slide
type: code
title: SSR with React Router framework mode
lang: tsx
file: framework/app/routes/home.tsx
steps:
  - caption: "A **loader** runs on the server; its data is in the HTML."
    code: |
      export async function loader() {
        return { stock: await liveStock(), renderedAt: new Date().toISOString() };
      }

      export default function Home({ loaderData }: Route.ComponentProps) { … }
  - caption: "**meta** for search engines and link previews."
    code: |
      export function meta(): Route.MetaDescriptors {
        return [{ title: "ShopLite · Desk gear delivered across Egypt" }, { name: "description", content: "…" }];
      }
  - caption: "**headers**: let a CDN cache the HTML."
    code: |
      export function headers(): HeadersInit {
        return { "Cache-Control": "public, max-age=0, s-maxage=60, stale-while-revalidate=300" };
      }
notes: |
  npm run build && npm start in framework/, then refresh / twice: the time changes. That's SSR.
```

```slide
type: lab
label: Task
title: "Task 01: SSR and hydration"
goal: Render on the server, send the data safely, hydrate in the browser.
tasks:
  - "Open `code/basics/tasks/01-ssr/ssr.tsx`"
  - "safeJson: escape <, U+2028 and U+2029"
  - "renderPage: renderToString, the data script, the client script"
  - "hydrate: hydrateRoot with window.__DATA__"
  - "npm run task tasks/01-ssr"
starter: code/basics/tasks/01-ssr/
done:
  - "Type check passes and all 5 tests pass"
notes: |
  The hydration test checks that the <h1> element is the same one the server rendered, and that React logs no
  errors. Solution in basics/solutions/01-ssr/.
```

::: task Task 01: Server-side rendering and hydration
In `basics/tasks/01-ssr/ssr.tsx`, write `safeJson` (escape `<`, U+2028 and U+2029 after `JSON.stringify`),
`renderPage(data)` (a full document with `renderToString(<App {...data} />)` in `#root`, a script that sets
`window.__DATA__` with `safeJson`, and the module script `/client.js`), and `hydrate(container)`, which calls
`hydrateRoot` with the same data.
:::

::: solution
```tsx
export function safeJson(value: unknown): string {
  return JSON.stringify(value).replace(/</g, "\\u003c").replace(/\u2028/g, "\\u2028").replace(/\u2029/g, "\\u2029");
}

export function renderPage(data: PageData): string {
  const body = renderToString(<App {...data} />);
  return [
    "<!doctype html>",
    '<html lang="en"><head><meta charset="utf-8"><title>ShopLite</title></head><body>',
    `<div id="root">${body}</div>`,
    `<script>window.__DATA__=${safeJson(data)}</script>`,
    '<script type="module" src="/client.js"></script>',
    "</body></html>",
  ].join("");
}

export function hydrate(container: Element) {
  const data = window.__DATA__;
  if (!data) throw new Error("No server data: window.__DATA__ is missing");
  return hydrateRoot(container, <App {...data} />);
}
```

`\u003c` is how JSON writes `<`, so `JSON.parse` and JavaScript read it back as `<`, but the HTML parser never sees a
`</script>`. With `createRoot` instead of `hydrateRoot`, React would throw away the server's DOM and build it again.
:::

```slide
type: section
title: Static Site Generation (SSG)
subtitle: Render once at build time; serve files from a CDN
```

## Static Site Generation (SSG)

### Build time instead of request time

**Static site generation** renders pages **once, when the site is built**, and writes them as `.html` files. Every
visitor gets the same file, served straight from a CDN close to them: no server code runs, so it's the fastest,
cheapest and most robust option. The page is still a React app: the JavaScript hydrates it like SSR.

The trade-off is freshness: the content is as old as the last build. That's fine for pages that change rarely
(product pages, about, help, blog posts, documentation) and wrong for pages that differ per user or change by the
minute (the cart, live stock, a dashboard).

### SSG by hand

```tsx
import { prerender } from "react-dom/static";

for (const page of pages()) {                                   // "/", "/products/lamp/", …
  const { prelude } = await prerender(page.element);            // waits for all data and Suspense boundaries
  const body = await new Response(prelude).text();
  await writeFile(join(outDir, page.path, "index.html"), `<!doctype html>…<title>${page.title}</title>…${body}`);
}
await writeFile(join(outDir, "sitemap.xml"), sitemapFor(pages()));   // tells search engines every URL
```

`prerender` (React 19, `react-dom/static`) is made for static generation: unlike `renderToString`, it waits for
everything inside `<Suspense>` to finish, so the file contains the complete page. A `sitemap.xml` and a
`<link rel="canonical">` per page help search engines.

### SSG with a framework

React Router framework mode prerenders the URLs you list in `react-router.config.ts`, running their loaders at
build time:

```ts
export default {
  ssr: true,                     // everything else is rendered per request
  async prerender() {
    return ["/about", ...PRODUCTS.map((p) => `/products/${p.id}`)];
  },
} satisfies Config;
```

`npm run build` writes `build/client/products/lamp/index.html` (and a `.data` file for client navigations) for each
product. With **`ssr: false`**, the whole app is static: prerendered pages plus an SPA fallback, deployable to any
static host (Session 9). Next.js does the same with `generateStaticParams`, Astro is built around it, and Gatsby
popularised it.

### Choosing per page

Modern frameworks let **each route** choose:

| Strategy | Rendered | Good for | ShopLite |
|---|---|---|---|
| **SSG** | At build time | Content that's the same for everyone and changes rarely | Product pages, about, delivery info |
| **ISR / stale-while-revalidate** | At build time, refreshed in the background | Mostly static content that must not get too old | Category pages (CDN `s-maxage` + `stale-while-revalidate`, or Next.js `revalidate`) |
| **SSR** | On every request | Per-user or fast-changing content that must be in the HTML | Home page with live stock, search results, order tracking |
| **CSR** | In the browser | Private, interactive, not for search engines | Cart, checkout, the admin app (Session 9) |

**Incremental static regeneration (ISR)** sits between SSG and SSR: a page is served from cache and regenerated
when it's older than a set time. Rebuilding the whole site whenever one product changes (on a webhook from the CMS
or the back end) is the simpler alternative for small sites.

::: deprecated Gatsby's GraphQL data layer and `getStaticProps` → loaders with `prerender`, and per-route rendering
#### What it is
Gatsby (2015) generated React sites at build time, pulling all content through a GraphQL data layer and plugins.
Next.js's Pages Router used `getStaticProps` and `getStaticPaths` for static pages.

#### Why it's deprecated
Gatsby's development slowed sharply after 2023 and its builds became slow for large sites; whole-site SSG couldn't
mix in per-request pages. Next.js moved new work to the App Router, where `getStaticProps` doesn't exist.

#### What replaced it
Frameworks where each route chooses static or dynamic rendering: React Router's `prerender`, Next.js's App Router
(`generateStaticParams`, `revalidate`), Astro.

#### When you'll still see it
On existing Gatsby sites, and Next.js Pages Router projects, which are still supported.
:::

::: ar
SSG يرسم الصفحات مرة واحدة وقت البناء ويكتبها كملفات HTML، فيحصل كل زائر على نفس الملف من CDN قريب منه بلا كود خادم، وهو الأسرع والأرخص، ثم يعمل الـ hydration كما في SSR. والثمن أن المحتوى بعمر آخر بناء، فيناسب صفحات المنتجات والمعلومات ولا يناسب السلة أو المخزون الحي.
prerender في React 19 ينتظر اكتمال كل شيء داخل Suspense. والأطر تحدد الصفحات المبنية مسبقاً في الإعدادات، وتسمح لكل route باختيار طريقته: SSG للمحتوى الثابت، و ISR للمحتوى الذي يتجدد في الخلفية، و SSR للمحتوى المتغير أو الخاص بالمستخدم، و CSR للصفحات الخاصة التفاعلية.
:::

```slide
type: code
title: Static generation
lang: tsx
file: basics/solutions/02-ssg/ssg.tsx
steps:
  - caption: "**prerender** waits for everything, then write **index.html**."
    code: |
      for (const page of pages()) {
        const { prelude } = await prerender(page.element);
        const body = await new Response(prelude).text();
        await writeFile(join(outDir, page.path.slice(1), "index.html"), document(page, body));
      }
  - caption: "A **sitemap** for search engines."
    code: |
      const urls = pages().map((p) => `  <url><loc>${SITE_URL}${p.path}</loc></url>`).join("\n");
      await writeFile(join(outDir, "sitemap.xml"), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset …>\n${urls}\n</urlset>\n`);
  - caption: "In a framework: list the URLs to **prerender**."
    lang: ts
    file: framework/react-router.config.ts
    code: |
      export default {
        ssr: true,
        async prerender() {
          return ["/about", ...PRODUCTS.map((p) => `/products/${p.id}`)];
        },
      } satisfies Config;
notes: |
  After npm run build in framework/, open build/client/products/lamp/index.html: the whole page, built once.
```

```slide
type: cards
title: Choose per page
cards:
  - title: "SSG"
    text: "Build time. Product pages, about, help."
    icon: "↓"
  - title: "ISR / SWR"
    text: "Cached, refreshed in the background. Categories."
    icon: "◐"
    color: teal
  - title: "SSR"
    text: "Every request. Live stock, search, tracking."
    icon: "●"
  - title: "CSR"
    text: "In the browser. Cart, checkout, admin."
    icon: "○"
    color: teal
notes: |
  ShopLite's storefront in framework/ uses three of the four. Ask which strategy a blog post with comments needs.
```

```slide
type: lab
label: Task
title: "Task 02: static site generation"
goal: Every page as an HTML file, and a sitemap.
tasks:
  - "Open `code/basics/tasks/02-ssg/ssg.tsx`"
  - "pages(): home, then one per product"
  - "buildSite(): prerender each page to <path>/index.html"
  - "A title and a canonical link; then sitemap.xml"
  - "npm run task tasks/02-ssg"
starter: code/basics/tasks/02-ssg/
done:
  - "Type check passes and all 4 tests pass"
notes: |
  The tests run in Node (not jsdom) and write to a temporary folder. Solution in basics/solutions/02-ssg/.
```

::: task Task 02: Static site generation
In `basics/tasks/02-ssg/ssg.tsx`, write `pages()` (the home page, then one page per product with the title
"<name> · ShopLite") and `buildSite(outDir)`, which renders each page with `prerender` from `react-dom/static` into
a complete document with a `<title>` and a canonical link, writes it to `<path>/index.html`, then writes
`sitemap.xml`, and returns the files it wrote.
:::

::: solution
```tsx
export function pages(): Page[] {
  return [
    { path: "/", title: "ShopLite", element: <HomePage products={PRODUCTS} /> },
    ...PRODUCTS.map((p) => ({ path: `/products/${p.id}/`, title: `${p.name} · ShopLite`, element: <ProductPage product={p} /> })),
  ];
}

export async function buildSite(outDir: string): Promise<string[]> {
  const written: string[] = [];
  for (const page of pages()) {
    const file = join(page.path.slice(1), "index.html");
    await mkdir(dirname(join(outDir, file)), { recursive: true });
    await writeFile(join(outDir, file), await renderHtml(page)); // prerender + the document shell
    written.push(file);
  }
  // … sitemap.xml with one <url><loc> per page
  written.push("sitemap.xml");
  return written;
}
```

Paths end with `/` so a static host serves `products/lamp/index.html` for `/products/lamp/`. The title is
HTML-escaped because product names come from data.
:::

```slide
type: section
title: Deployment Strategies
subtitle: Where each kind of app runs, and how to release safely
```

## Deployment Strategies

### Where each kind of app runs

| What you built | Deploy to | Notes |
|---|---|---|
| SPA or SSG (static files) | Static hosts and CDNs: Netlify, Vercel, Cloudflare Pages, GitHub Pages, S3 + CloudFront | Cheapest and simplest; needs the SPA rewrite (Session 9) |
| SSR app | A Node.js server or container (Docker, Course 11), a platform (Render, Railway, Fly.io), or serverless functions (Vercel, Netlify, AWS Lambda) | `react-router-serve`, or an adapter for the platform |
| SSR at the edge | Edge runtimes: Cloudflare Workers, Vercel Edge, Deno Deploy | Runs close to users; web APIs only, limited Node.js support |
| React Native app | App Store and Google Play via EAS Build/Submit; JavaScript fixes via EAS Update | Store reviews; keep old app versions working with the API |

`code/framework/Dockerfile` builds the SSR storefront into a small Node.js image: install, build, then a second stage
with only production dependencies and the `build/` folder (Course 11 explains multi-stage builds).

### Caching

Most of a site's speed comes from caching:

- **Hashed assets** (`index-6EUYnRLD.js`): cache for a year (`immutable`); a new build means new names.
- **HTML**: short or no browser caching, so users get new releases; CDN caching with `s-maxage` and
  `stale-while-revalidate` for SSR pages that are the same for everyone.
- **Personal pages** (`Cache-Control: private` or `no-store`): never cached by a CDN.
- **API responses**: cached by the data library in the browser (Session 9), sometimes by the CDN.

### Releasing safely

| Strategy | How | Why |
|---|---|---|
| **Continuous deployment** | Every merge to `main` deploys automatically after lint, tests and build pass | Small, frequent, reviewed changes |
| **Preview deployments** | Every pull request gets its own URL | Reviewers and testers click through before merging |
| **Staging** | A copy of production with test data | Final checks against real infrastructure |
| **Blue-green** | Two identical environments; switch traffic from blue to green at once, switch back on trouble | Instant rollback |
| **Canary** | Send a small share of traffic (5 %) to the new version, watch errors, then increase | Problems affect few users |
| **Feature flags** | Ship code switched off; turn it on for staff, then a percentage of users, then everyone | Separate deploying from releasing; turn a broken feature off without a deploy |
| **Rollback** | Static hosts keep every deployment; containers keep previous images | The fastest fix for a bad release |

A feature flag can be as simple as a value from the API or an environment variable, or a service (LaunchDarkly,
Unleash, PostHog, GrowthBook):

```tsx
const { data: flags } = useFlags();
return flags?.newCheckout ? <NewCheckout /> : <Checkout />;
```

### After the release

Watch **error tracking** (with source maps uploaded so stack traces point to your code), **Core Web Vitals** from
real users (Session 7), and server metrics for SSR apps. For mobile apps, crash reports and the share of users on
each app version tell you when an old API can be retired.

::: deprecated FTP uploads and manual deploys → CI/CD with previews and instant rollbacks
#### What it is
Sites were deployed by building on a developer's laptop and uploading files with FTP, or by logging into the server
and running commands by hand, usually late at night with the site in "maintenance mode".

#### Why it's deprecated
Manual deploys are error-prone and unrepeatable ("it worked on my machine"), have no history, and make rollbacks
slow. Uploading over an existing site can leave users with a mix of old and new files.

#### What replaced it
CI/CD pipelines (GitHub Actions, GitLab CI) that test, build and deploy every merge; hosts with atomic, immutable
deployments, preview URLs and one-click rollbacks; containers for servers.

#### When you'll still see it
On shared hosting with cPanel, and in small companies without CI. Even there, a script in CI that uploads the build
is a big improvement.
:::

::: ar
المواقع الثابتة من SPA أو SSG تُنشر على مستضيفات ثابتة و CDN وهي الأرخص والأبسط، وتطبيقات SSR تحتاج خادم Node.js أو حاوية أو دوال serverless أو edge runtime قريباً من المستخدمين، وتطبيقات React Native تذهب للمتاجر عبر EAS مع تحديثات JavaScript مباشرة.
أغلب السرعة من التخزين المؤقت: الملفات ذات الـ hash لسنة كاملة، والـ HTML لفترة قصيرة، والصفحات الشخصية لا تُخزّن في CDN. وللإصدار الآمن: نشر مستمر بعد الاختبارات، و preview لكل pull request، و staging، و blue-green للرجوع الفوري، و canary لنسبة صغيرة من المستخدمين، و feature flags لفصل النشر عن الإطلاق، ثم مراقبة الأخطاء والأداء بعد الإصدار.
:::

```slide
type: cards
title: Where it runs
cards:
  - title: "Static host / CDN"
    text: "SPA and SSG files. Netlify, Vercel, Pages, S3."
    icon: "↓"
  - title: "Node.js server"
    text: "SSR in a container or on a platform."
    icon: "●"
    color: teal
  - title: "Edge"
    text: "SSR close to users: Workers, Edge functions."
    icon: "⇄"
  - title: "App stores"
    text: "EAS Build and Submit; EAS Update for JS fixes."
    icon: "◐"
    color: teal
notes: |
  framework/Dockerfile is the container option; Course 11 builds on it.
```

```slide
type: diagram
title: Releasing safely
steps:
  - caption: "**Blue-green**: switch all traffic, and switch back if needed."
    nodes:
      - { id: users, label: "Users", x: 0.4, y: 1.4, w: 2.2, h: 0.9, style: mist }
      - { id: lb, label: "Router / load balancer", x: 3.2, y: 1.4, w: 3.4, h: 0.9, style: accent }
      - { id: blue, label: "Blue: v1", x: 7.4, y: 0.5, w: 2.4, h: 0.8, style: mist }
      - { id: green, label: "Green: v2", x: 7.4, y: 2.4, w: 2.4, h: 0.8, style: teal }
    edges:
      - [users, lb]
      - [lb, green]
  - caption: "**Canary**: 5 % to the new version, watch, then increase."
    nodes:
      - { id: users2, label: "Users", x: 0.4, y: 1.4, w: 2.2, h: 0.9, style: mist }
      - { id: lb2, label: "Router / load balancer", x: 3.2, y: 1.4, w: 3.4, h: 0.9, style: accent }
      - { id: old, label: "v1: 95 %", x: 7.4, y: 0.5, w: 2.4, h: 0.8, style: mist }
      - { id: canary, label: "v2: 5 %", x: 7.4, y: 2.4, w: 2.4, h: 0.8, style: teal }
    edges:
      - [users2, lb2]
      - [lb2, old]
      - [lb2, canary]
notes: |
  Feature flags do the same at the level of one feature, without a second environment.
```

```slide
type: compare
title: Deploying, or releasing?
left:
  label: "Deploy"
  color: accent
  title: Putting new code on servers
  items:
    - "CI after every merge"
    - "Previews, staging"
    - "Rollback to the last build"
right:
  label: "Release"
  color: teal
  title: Letting users see a change
  items:
    - "Feature flags: staff, then 10 %, then all"
    - "Canary traffic"
    - "Turn off without a deploy"
notes: |
  Separating the two means a deploy is boring and a release is a business decision.
```

## Homework Ten

Homework ten builds ShopLite mobile's **cart screen** in React Native (`native/assignments/homework-ten/CartScreen.tsx`):
an empty state with a "Browse products" button; a `FlatList` of lines, each with the name, line price, "−" and "+"
buttons (with "+" disabled at the stock) and the quantity; and totals with subtotal, shipping (free from 1,000 EGP,
otherwise 60 EGP), total and a "Checkout" button, using `StyleSheet`, `Pressable`s of at least 44 points, and
accessibility labels and roles. `npx jest assignments/homework-ten` runs 7 tests with React Native Testing Library.

Rubric (10 points): the tests pass (6); `StyleSheet` styles, touch targets and accessibility props (2); typed code
with no errors in `npm run typecheck` (2).

::: mistakes
- Writing text outside `<Text>` in React Native, or expecting CSS classes and the cascade.
- `ScrollView` with `map` for long lists instead of `FlatList`.
- Installing native libraries with plain `npm install` instead of `npx expo install`, so versions don't match the SDK.
- Touch targets smaller than 44 points, and `Pressable`s without `accessibilityRole` and labels.
- Using `window`, `document` or `localStorage` while rendering on the server.
- Rendering different content on the client's first render than on the server (dates, random values, storage):
  hydration mismatches.
- Putting `JSON.stringify` output straight into a `<script>` in HTML.
- `createRoot` instead of `hydrateRoot` on server-rendered HTML.
- Using SSR for pages that could be static, or SSG for personal or fast-changing pages.
- Caching personal pages at the CDN (`public` instead of `private`), or never caching anything.
- Secrets or database code in files that reach the browser bundle (use `.server.ts`).
- Deploying by hand, without previews or a quick way to roll back.
:::

::: discussion
1. ShopLite wants a mobile app. Would you build a PWA, a React Native app, or both? What would you share between them?
2. Which ShopLite pages would you render with SSG, SSR and CSR? Why?
3. SSR sends HTML sooner, but the page isn't interactive until hydration. What can go wrong in that gap, and how
   would you design for it?
4. A CMS editor changes a product description. How does the change reach a statically generated product page, and
   how long does it take?
5. When is edge rendering worth it, and when does it add complexity for little gain?
6. Which release strategy would you use for a new checkout flow, and why?
:::

::: quiz
1. How does React Native render a component, compared with React DOM?
2. What do Hermes and the New Architecture (JSI, Fabric) do?
3. Name four React Native components and their closest web equivalents.
4. How is styling different in React Native from CSS on the web?
5. What do Expo, Expo Go and Expo Router each provide?
6. Why use `npx expo install` instead of `npm install` for native libraries?
7. What changed about `render` in React Native Testing Library 14?
8. What do EAS Build, EAS Submit and EAS Update do?
9. What are the costs of client-side rendering?
10. What is hydration?
11. What causes a hydration mismatch? Give two examples.
12. Why must data in a `<script>` tag be escaped, and how?
13. Why can't server-rendered code use `localStorage` while rendering, and where should it read it?
14. What does streaming SSR add, and which React APIs do it?
15. What do `loader`, `meta` and `headers` do in React Router framework mode?
16. Why do `.server.ts` files exist?
17. What is SSG, and what is its main trade-off?
18. How is `prerender` different from `renderToString`?
19. What is ISR (or stale-while-revalidate caching)?
20. Name the rendering strategy you'd choose for a product page, a cart, a home page with live stock, and an admin app.
21. Where can an SSR app be deployed? Name three options.
22. How should hashed assets, HTML and personal pages be cached?
23. What are blue-green and canary releases?
24. What problem do feature flags solve?
:::

::: answers
1. React Native renders to native platform views (UIView, android.view.View) instead of HTML elements, with the same component model.
2. Hermes runs the JavaScript on the device; JSI lets JavaScript call native code directly, and Fabric renders and lays out native views.
3. Any four: `View`/`div`, `Text`/`span` or `p`, `Image`/`img`, `TextInput`/`input`, `Pressable`/`button`, `ScrollView`/a scrolling `div`, `FlatList`/a virtualized list.
4. Styles are JavaScript objects (`StyleSheet.create`) with camelCase properties and unitless numbers, Flexbox by default, and no cascade or classes.
5. Expo: tooling, native modules and cloud services; Expo Go: an app that runs your project without building it; Expo Router: file-based navigation.
6. It installs the versions compatible with the project's Expo SDK, whose native code must match.
7. `render` and the event helpers are async: `await render(…)`, `await user.press(…)`.
8. EAS Build builds signed apps in the cloud; Submit uploads them to the stores; Update ships JavaScript and asset changes to installed apps without a store review.
9. A blank page until the JavaScript downloads, runs and fetches data (slow LCP), and less content for crawlers and link previews.
10. React rendering the same components in the browser over server-rendered HTML, attaching to the existing DOM and adding event handlers.
11. The client's first render differs from the server's HTML: for example the current time, random values, values from `localStorage`, or `typeof window` checks during render.
12. A value containing `</script>` would end the script and allow injected HTML or code; escape `<` as `\u003c` (and U+2028/U+2029).
13. It doesn't exist on the server; read it in `useEffect`, which only runs in the browser.
14. The HTML is sent in pieces as it's ready, with Suspense boundaries streaming in later; `renderToPipeableStream` and `renderToReadableStream`.
15. `loader` loads the route's data on the server; `meta` sets the title and meta tags; `headers` sets response headers such as `Cache-Control`.
16. Their code never reaches the browser bundle, so database access and secrets stay on the server.
17. Rendering pages to files at build time; fast and cheap, but the content is only as fresh as the last build.
18. `prerender` waits for all data and Suspense boundaries before returning, so the page is complete; it's made for static generation.
19. Serving a cached page and regenerating it in the background when it's older than a set time.
20. Product page: SSG; cart: CSR; home with live stock: SSR (with short CDN caching); admin app: CSR.
21. Any three: a Node.js server or container, a platform such as Render or Fly.io, serverless functions, edge runtimes.
22. Hashed assets for a year (immutable); HTML briefly or not at all in browsers, `s-maxage` at the CDN for shared pages; personal pages `private` or `no-store`.
23. Blue-green: two environments, all traffic switched at once with instant switch-back; canary: a small share of traffic goes to the new version first.
24. They separate deploying code from releasing a feature, allow gradual rollouts, and let a broken feature be turned off without a deploy.
:::

```slide
type: quiz
question: "Which component would you use for a list of 2,000 products in React Native?"
options:
  - "ScrollView with map"
  - "FlatList"
  - "View with map"
  - "A <ul>"
answer: 1
explain: "FlatList is virtualized: it renders only the rows near the screen."
```

```slide
type: quiz
question: "The server renders the time; the client's first render uses new Date(). What happens?"
options:
  - "Nothing"
  - "A hydration mismatch"
  - "The server crashes"
  - "React skips hydration"
answer: 1
explain: "The first client render must match the server's HTML. Pass the server's value along, or set it in an effect."
```

```slide
type: quiz
question: "Best strategy for ShopLite's product pages?"
options:
  - "CSR"
  - "SSG (prerendered), rebuilt when products change"
  - "SSR with no caching"
  - "A React Native screen"
answer: 1
explain: "Same for everyone, rarely changes, important for search: build them once and serve from a CDN."
```

```slide
type: quiz
question: "A new checkout should reach 5 % of users first. Which strategy?"
options:
  - "Blue-green"
  - "A canary release or a feature flag"
  - "A preview deployment"
  - "SSG"
answer: 1
explain: "Canary traffic or a percentage-based flag limits who sees it while you watch the errors."
```

```slide
type: recap
items:
  - "React Native: native views, StyleSheet, FlatList, Expo Router"
  - "Expo Go to start, EAS to build, submit and update"
  - "SSR: HTML per request, then hydrateRoot with the same data"
  - "Escape server data; no browser APIs while rendering"
  - "SSG: prerender at build time; choose per page"
  - "Deploy where it fits; release with previews, canaries, flags"
notes: |
  Next session: case studies and best practices, from real apps to code reviews, accessibility and what's next for
  React.
```
