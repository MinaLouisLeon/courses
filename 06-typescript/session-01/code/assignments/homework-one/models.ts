// Homework one: model ShopLite's data with TypeScript types. Read README.md.
// Write the types first, then the functions. Run  npm test  until everything passes.

// TODO: Category, Product, Governorate (and GOVERNORATES), CartLine

export function isOnSale(product: Product): boolean {
  // TODO
}

export function percentOff(product: Product): number {
  // TODO
}

export function parseGovernorate(text: string): Governorate | null {
  // TODO
}

export function cartLines(cart: CartLine[], products: Product[]) {
  // TODO: give this function an explicit return type
}
