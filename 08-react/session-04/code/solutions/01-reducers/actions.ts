// Given: the cart's action creators. Don't change this file.
// "as const" keeps the type strings exact ("cart/itemAdded", not string), so a union of actions can be narrowed.
export const itemAdded = (id: string) => ({ type: "cart/itemAdded", payload: { id } }) as const;
export const itemRemoved = (id: string) => ({ type: "cart/itemRemoved", payload: { id } }) as const;
export const quantityChanged = (id: string, qty: number) => ({ type: "cart/quantityChanged", payload: { id, qty } }) as const;
export const cartCleared = () => ({ type: "cart/cleared" }) as const;

/** Every cart action: a discriminated union on "type". */
export type CartAction = ReturnType<typeof itemAdded | typeof itemRemoved | typeof quantityChanged | typeof cartCleared>;
