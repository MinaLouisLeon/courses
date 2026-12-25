// Before: it works, but it's hard to read, change or trust.  node examples/06-refactoring/before.ts
// Problems: any everywhere, one long function, magic strings and numbers, flags instead of unions, duplicated logic.

export function calc(cart: any, products: any, gov: any, coupon: any, pay: any): any {
  let t = 0;
  for (let i = 0; i < cart.length; i++) {
    const p = products.find((x: any) => x.id == cart[i].id);
    if (p) t = t + p.price * cart[i].qty;
  }
  let d = 0;
  if (coupon == "WELCOME10") d = Math.round(t * 0.1);
  if (coupon == "CAIRO15" && gov == "Cairo") d = Math.round(t * 0.15);
  let del = 0;
  if (t - d < 1000) {
    if (gov == "Cairo" || gov == "Giza" || gov == "Alexandria") del = 60;
    else del = 85;
  }
  let f = 0;
  if (pay == "cod") f = 10;
  if (pay == "wallet") f = Math.round((t - d + del) * 0.01);
  return { t: t, d: d, del: del, f: f, total: t - d + del + f };
}

const products = [{ id: "lamp", price: 650 }, { id: "mouse", price: 350 }];
console.log(calc([{ id: "lamp", qty: 2 }, { id: "mouse", qty: 1 }], products, "Cairo", "CAIRO15", "cod"));
