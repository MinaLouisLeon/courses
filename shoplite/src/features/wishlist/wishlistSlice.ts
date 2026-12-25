// The wishlist: product ids the customer saved for later. Saved in localStorage like the cart.
import { createSlice, type PayloadAction } from "@reduxjs/toolkit";

export interface WishlistState {
  ids: string[];
}

export const wishlistSlice = createSlice({
  name: "wishlist",
  initialState: { ids: [] } as WishlistState,
  reducers: {
    wishlistToggled(state, action: PayloadAction<string>) {
      const at = state.ids.indexOf(action.payload);
      if (at === -1) state.ids.push(action.payload); // Immer: "mutating" a draft makes a new state
      else state.ids.splice(at, 1);
    },
    wishlistRemoved(state, action: PayloadAction<string>) {
      state.ids = state.ids.filter((id) => id !== action.payload);
    },
    wishlistReplaced(state, action: PayloadAction<string[]>) {
      state.ids = action.payload;
    },
  },
  selectors: {
    selectWishlist: (state) => state.ids,
    selectWishlistCount: (state) => state.ids.length,
    selectIsWished: (state, id: string) => state.ids.includes(id),
  },
});

export const { wishlistToggled, wishlistRemoved, wishlistReplaced } = wishlistSlice.actions;
export const { selectWishlist, selectWishlistCount, selectIsWished } = wishlistSlice.selectors;
