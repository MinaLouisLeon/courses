# ShopLite pages

Every page has the same **header** (logo linking home, main navigation, search form, sign-in and cart links), a
**skip link**, a `<main id="main">`, and the same **footer** (shop links, help links, the store's `<address>`).
Mark the current page in the navigation with `aria-current="page"`. Product data is in `data/products.json`.

| Page | Must contain |
|---|---|
| `index.html` | A hero with a responsive `<picture>` (hero-800/1600, WebP + JPG); three featured product cards; a "why shop with us" list; a newsletter form (email, POST) |
| `products.html` | A breadcrumb (`<nav aria-label="Breadcrumb">` with an `<ol>`); a filter form (category select, sort select, in-stock checkbox, GET); a card for every product |
| `product-<id>.html` | One page per product: breadcrumb, `<h1>`, `<figure>` with the 800 px picture and a caption, price (old price in `<del>`), description, an add-to-cart form with a quantity (`min`/`max`), a specifications table with a caption, two FAQ items in `<details>`, related products in an `<aside>`. **Out of stock** products show a "notify me" form instead |
| `cart.html` | A table (`<caption>`, `<thead>`, `<tbody>`, `<tfoot>` with subtotal, delivery, total) with a quantity field per row; links to checkout and back to the products |
| `checkout.html` | Fieldsets for contact details, delivery address and payment (radio buttons); `tel` with a `pattern` and a hint linked with `aria-describedby`; governorate `<select>`; terms checkbox; correct `autocomplete` on every personal field |
| `login.html` / `register.html` | Email + password forms with the right `autocomplete` (`username`, `current-password`, `new-password`); a `minlength` and a hint for new passwords |
| `contact.html` | The store address and a phone link; an OpenStreetMap `<iframe>` with a `title`; a contact form with a topic `<select>` and an optional 6-digit order number |
| `about.html` | The tour `<video>` with a poster, two sources, English captions, Arabic subtitles and a fallback link; a transcript in `<details>`; a delivery table; the team |
| `admin.html` | A table of all products; an "add product" form that uploads a photo (`enctype="multipart/form-data"`, `accept`) |
| `404.html`, `thank-you.html` | Simple pages with links back |

**Bonus (Session 4):** an `offline.html` page, a service worker that caches the catalogue, and a web app manifest.
