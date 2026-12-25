import { test } from "node:test";
import assert from "node:assert/strict";
import { addItem, removeItem, setQty, restoreItem, cartCount, cartSubtotal, cartLines, MAX_QTY } from "../js/lib/cart.js";

const freeze = (cart) => Object.freeze(cart.map((l) => Object.freeze({ ...l })));

test("add, increase, and cap at the maximum", () => {
  let cart = addItem(freeze([]), "mouse");
  cart = addItem(freeze(cart), "mouse", 2);
  assert.deepEqual(cart, [{ id: "mouse", qty: 3 }]);
  assert.equal(addItem(freeze(cart), "mouse", 10)[0].qty, MAX_QTY);
});
test("remove, set qty and restore in place", () => {
  const cart = freeze([{ id: "a", qty: 1 }, { id: "b", qty: 2 }, { id: "c", qty: 1 }]);
  const without = removeItem(cart, "b");
  assert.deepEqual(restoreItem(freeze(without), { id: "b", qty: 2 }, 1), cart);
  assert.deepEqual(setQty(cart, "a", 0), [{ id: "b", qty: 2 }, { id: "c", qty: 1 }]);
  assert.equal(setQty(cart, "a", 9)[0].qty, MAX_QTY);
});
test("count, subtotal and lines (unknown ids skipped)", () => {
  const cart = [{ id: "mouse", qty: 2 }, { id: "gone", qty: 1 }];
  const products = [{ id: "mouse", name: "Mouse", price: 350 }];
  assert.equal(cartCount(cart), 3);
  assert.equal(cartSubtotal(cart, { mouse: 350 }), 700);
  assert.deepEqual(cartLines(cart, products).map((l) => [l.id, l.total]), [["mouse", 700]]);
});
