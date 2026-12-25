// The old way (for the "Deprecated → Modern" box): namespaces. Node.js can't strip them (they generate code).
// Build and run:  npx tsc -p examples/legacy && node examples/legacy/dist/namespaces.js

namespace ShopLite {
  export const name = "ShopLite";

  export namespace Money {
    export function formatEGP(amount: number): string {
      return `${amount.toLocaleString("en-US")} EGP`;
    }
  }
}

console.log(ShopLite.name, ShopLite.Money.formatEGP(1450));

// Before ES modules, large apps were split across files that each added to the same global namespace, joined with
//   /// <reference path="money.ts" />
// and compiled into one file with --outFile (an option TypeScript 7 no longer supports).
