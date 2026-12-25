// The wishlist (checkpoint B): product ids saved for later. wishlistSlice.test.ts says what it must do.
import { createSlice, type PayloadAction } from "@reduxjs/toolkit";

export interface WishlistState {
  ids: string[];
}

export const wishlistSlice = createSlice({
  name: "wishlist",
  initialState: { ids: [] } as WishlistState,
  reducers: {
    // TODO: add the id if it's missing, remove it if it's there
    wishlistToggled(_state, _action: PayloadAction<string>) {},
    // TODO
    wishlistRemoved(_state, _action: PayloadAction<string>) {},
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
