// Given: the keyboard with its specs, for the product page. Don't change this file.
import { PRODUCTS } from "../../src/data/products.js";

export const KEYBOARD = {
  ...PRODUCTS.find((p) => p.id === "keyboard"),
  specs: [
    ["Switches", "Quiet linear"],
    ["Layout", "80% (tenkeyless)"],
    ["Frame", "Aluminium"],
    ["Connection", "USB-C, detachable cable"],
  ],
};
