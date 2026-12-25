// The pure rules from milestones 3–5, unchanged in milestone 6. These ran with node --test before;
// now the same checks run in Vitest and in Jest (describe, it and expect are globals in both).
import data from "../../data/products.json";
import { addItem, removeItem, setQty, restoreItem, cartCount, cartSubtotal, cartLines, MAX_QTY } from "./cart.ts";
import { checkoutSummary, couponDiscount, describeCoupon, findCoupon, STARTER_COUPONS } from "./checkout.ts";
import { deliveryFee, deliveryDays, GOVERNORATES } from "./delivery.ts";
import { formatEGP } from "./money.ts";
import { normalizePhone, isValidMobile } from "./phone.ts";
import { queryProducts, slugify, priceLookup } from "./products.ts";
import { saveCart, loadCart, loadIds } from "./storage.ts";
import { resolveTheme, isThemeChoice } from "./theme.ts";
import { assertProduct, parseProducts, ValidationError } from "./validate.ts";
import type { CartLine, Product } from "./types.ts";

const products = Object.freeze(parseProducts(data).products);
const ids = (list: readonly Product[]) => list.map((p) => p.id);
const freeze = (cart: readonly CartLine[]): readonly CartLine[] => Object.freeze(cart.map((l) => Object.freeze({ ...l })));

describe("cart", () => {
  it("adds, increases and caps at the maximum", () => {
    let cart = addItem(freeze([]), "mouse");
    cart = addItem(freeze(cart), "mouse", 2);
    expect(cart).toEqual([{ id: "mouse", qty: 3 }]);
    expect(addItem(freeze(cart), "mouse", 10)[0]?.qty).toBe(MAX_QTY);
  });
  it("removes, sets quantities and restores in place", () => {
    const cart = freeze([{ id: "a", qty: 1 }, { id: "b", qty: 2 }, { id: "c", qty: 1 }]);
    expect(restoreItem(freeze(removeItem(cart, "b")), { id: "b", qty: 2 }, 1)).toEqual(cart);
    expect(setQty(cart, "a", 0)).toEqual([{ id: "b", qty: 2 }, { id: "c", qty: 1 }]);
    expect(setQty(cart, "a", 9)[0]?.qty).toBe(MAX_QTY);
  });
  it("counts, totals and joins lines (unknown ids skipped)", () => {
    const cart = [{ id: "mouse", qty: 2 }, { id: "gone", qty: 1 }];
    expect(cartCount(cart)).toBe(3);
    expect(cartSubtotal(cart, { mouse: 350 })).toBe(700);
    expect(cartLines(cart, [{ id: "mouse", name: "Mouse", price: 350 }]).map((l) => [l.id, l.total])).toEqual([["mouse", 700]]);
  });
});

describe("checkout", () => {
  it("applies coupons", () => {
    const starter = (code: string) => findCoupon(STARTER_COUPONS, code);
    expect(couponDiscount(starter(" welcome10 "), 1000)).toBe(100);
    expect(couponDiscount(starter("SAVE200"), 999)).toBe(0);
    expect(starter("freeship")?.kind).toBe("freeship");
    expect(starter("HALFPRICE")).toBeNull();
    expect(couponDiscount(null, 1000)).toBe(0);
  });
  it("describes coupons for people", () => {
    expect(STARTER_COUPONS.map(describeCoupon)).toEqual(["10% off", "200 EGP off on orders from 1,000 EGP", "Free delivery"]);
  });
  it("uses the subtotal after the discount for free delivery", () => {
    expect(checkoutSummary({ subtotal: 1050, governorate: "Giza", coupon: findCoupon(STARTER_COUPONS, "WELCOME10") })).toEqual({
      subtotal: 1050, discount: 105, delivery: 60, total: 1005, cashOnDelivery: true,
    });
    expect(checkoutSummary({ subtotal: 5600, governorate: "Cairo" }).cashOnDelivery).toBe(false);
    expect(checkoutSummary({ subtotal: 500, governorate: null }).total).toBe(500); // no governorate yet: no fee
  });
  it("formats money", () => expect(formatEGP(2300)).toBe("2,300 EGP"));
});

describe("delivery", () => {
  it("has 27 unique governorates, including Gharbia", () => {
    expect(GOVERNORATES).toHaveLength(27);
    expect(new Set(GOVERNORATES).size).toBe(27);
    expect(GOVERNORATES).toContain("Gharbia");
  });
  it("charges by area and is free from 1,000 EGP", () => {
    expect(deliveryFee("Cairo", 999)).toBe(60);
    expect(deliveryFee("Gharbia", 999)).toBe(85);
    expect(deliveryFee("Aswan", 1000)).toBe(0);
    expect(deliveryDays("Giza")).toBe("1–2");
    expect(deliveryDays("Suez")).toBe("3–5");
  });
});

describe("phone numbers", () => {
  it.each(["010 1234 5678", "+20 10 1234 5678", "0020 11 2345 6789", "012-3456-7890", "01512345678"])("accepts %s", (n) => {
    expect(isValidMobile(n)).toBe(true);
  });
  it.each(["0101234567", "01312345678", "02 2345 6789", "abc", ""])("rejects %j", (n) => {
    expect(isValidMobile(n)).toBe(false);
  });
  it("normalizes +20", () => expect(normalizePhone("+20 10 1234 5678")).toBe("01012345678"));
});

describe("products", () => {
  it("matches category slugs", () => {
    expect(slugify("Keyboards and mice")).toBe("keyboards-and-mice");
    expect(ids(queryProducts(products, { category: "audio" }))).toEqual(["headphones"]);
  });
  it("combines search, in-stock and sort", () => {
    expect(ids(queryProducts(products, { q: "usb-c" }))).toEqual(["keyboard", "hub"]);
    expect(ids(queryProducts(products, { stock: true, sort: "price-desc" }))).toEqual(["keyboard", "backpack", "hub", "lamp", "mouse"]);
    expect(queryProducts(products)).toHaveLength(6);
  });
  it("looks up prices", () => expect(priceLookup(products).lamp).toBe(650));
});

describe("storage", () => {
  it("round-trips the cart and loads defensively", () => {
    const cart = [{ id: "mouse", qty: 2 }];
    expect(loadCart(saveCart(cart))).toEqual(cart);
    for (const bad of [null, "", "nope", "{}", "[1,2]"]) expect(loadCart(bad)).toEqual([]);
    expect(loadCart('[{"id":"mouse","qty":1.5},{"id":"hub","qty":1,"x":1}]')).toEqual([{ id: "hub", qty: 1 }]);
  });
  it("loads wishlist ids without duplicates", () => {
    expect(loadIds('["lamp","lamp",3,"hub",""]')).toEqual(["lamp", "hub"]);
    expect(loadIds("{")).toEqual([]);
  });
});

describe("theme", () => {
  it("lets a saved light or dark choice win over the device", () => {
    expect(resolveTheme("light", true)).toBe("light");
    expect(resolveTheme("dark", false)).toBe("dark");
  });
  it.each(["auto", null, "", "purple"])("follows the device for %j", (saved) => {
    expect(resolveTheme(saved, true)).toBe("dark");
    expect(resolveTheme(saved, false)).toBe("light");
  });
  it("checks theme choices", () => {
    expect(isThemeChoice("auto")).toBe(true);
    expect(isThemeChoice("Dark")).toBe(false);
    expect(isThemeChoice(1)).toBe(false);
  });
});

describe("validation", () => {
  const good = {
    id: "lamp", name: "Arc LED desk lamp", category: "Accessories", price: 650, was: 750, stock: 8,
    short: "Three colour temperatures.", description: "A lamp.", specs: { Power: "8 W" },
  };
  it("accepts every product in data/products.json", () => {
    const { products: valid, issues } = parseProducts(data);
    expect(issues).toEqual([]);
    expect(valid).toHaveLength(6);
  });
  it("reports bad products and keeps good ones", () => {
    const { products: valid, issues } = parseProducts([good, { ...good, id: "x", price: "650" }, { ...good, id: "lamp" }, { ...good, id: "hub", was: 600 }]);
    expect(ids(valid)).toEqual(["lamp"]);
    expect(issues).toEqual([
      "Product 2: needs a price in whole pounds",
      'Product 3: duplicate id "lamp"',
      "Product 4: was must be null or more than the price",
    ]);
    expect(parseProducts({}).issues).toEqual(["Expected a list of products"]);
  });
  it("narrows or throws", () => {
    expect(() => assertProduct(good, 1)).not.toThrow();
    expect(() => assertProduct({ ...good, specs: { Power: 8 } }, 1)).toThrow(ValidationError);
    expect(() => assertProduct({ ...good, id: "Lamp Pro" }, 1)).toThrow(/lowercase/);
  });
});
