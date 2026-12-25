import { makeStore } from "../../app/store.ts";
import { WISHLIST_KEY } from "../../lib/storage.ts";
import { selectIsWished, selectWishlistCount, wishlistRemoved, wishlistToggled } from "./wishlistSlice.ts";

describe("wishlist", () => {
  it("toggles ids on and off and saves them", () => {
    const store = makeStore({});
    store.dispatch(wishlistToggled("lamp"));
    store.dispatch(wishlistToggled("hub"));
    expect(selectIsWished(store.getState(), "lamp")).toBe(true);
    expect(selectWishlistCount(store.getState())).toBe(2);
    store.dispatch(wishlistToggled("lamp"));
    store.dispatch(wishlistRemoved("nothing"));
    expect(store.getState().wishlist.ids).toEqual(["hub"]);
    expect(JSON.parse(localStorage.getItem(WISHLIST_KEY) ?? "[]")).toEqual(["hub"]);
  });
});
