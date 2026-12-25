// Redux by hand, the way it was written before Redux Toolkit: action types, action creators, reducers, a store.
import { applyMiddleware, combineReducers, legacy_createStore, type Middleware } from "redux";
import { PRODUCTS } from "../../src/data/products.ts";

// 1. ACTIONS: plain objects that describe what happened. "type" is required; the rest is up to you.
export const ITEM_ADDED = "cart/itemAdded";
export const ITEM_REMOVED = "cart/itemRemoved";
export const CART_CLEARED = "cart/cleared";
export const CATEGORY_CHOSEN = "filters/categoryChosen";

// Action creators: functions that build actions, so the shape is written once
export const itemAdded = (id: string) => ({ type: ITEM_ADDED, payload: { id } }) as const;
export const itemRemoved = (id: string) => ({ type: ITEM_REMOVED, payload: { id } }) as const;
export const cartCleared = () => ({ type: CART_CLEARED }) as const;
export const categoryChosen = (category: string) => ({ type: CATEGORY_CHOSEN, payload: category }) as const;

type CartAction = ReturnType<typeof itemAdded | typeof itemRemoved | typeof cartCleared>;
type FilterAction = ReturnType<typeof categoryChosen>;

// 2. REDUCERS: (state, action) => new state. Pure: no side effects, and never change the old state.
interface CartState {
  items: { id: string; qty: number }[];
}

function cartReducer(state: CartState = { items: [] }, action: CartAction | { type: string }): CartState {
  const a = action as CartAction;
  switch (a.type) {
    case ITEM_ADDED: {
      const existing = state.items.find((i) => i.id === a.payload.id);
      return existing
        ? { items: state.items.map((i) => (i.id === a.payload.id ? { ...i, qty: i.qty + 1 } : i)) } // new array, new object
        : { items: [...state.items, { id: a.payload.id, qty: 1 }] };
    }
    case ITEM_REMOVED:
      return { items: state.items.filter((i) => i.id !== a.payload.id) };
    case CART_CLEARED:
      return { items: [] };
    default:
      return state; // unknown actions: return the SAME state
  }
}

function filtersReducer(state = { category: "" }, action: FilterAction | { type: string }) {
  const a = action as FilterAction;
  return a.type === CATEGORY_CHOSEN ? { ...state, category: a.payload } : state;
}

// 3. One root reducer: each slice of the state has its own reducer
const rootReducer = combineReducers({ cart: cartReducer, filters: filtersReducer });
export type ClassicState = ReturnType<typeof rootReducer>;

// 4. MIDDLEWARE sits between dispatch and the reducer: here, a logger
export const actionLog: string[] = [];
const logger: Middleware = (store) => (next) => (action) => {
  const result = next(action); // let the action reach the reducers
  actionLog.unshift(`${(action as { type: string }).type} → ${JSON.stringify(store.getState())}`);
  return result;
};

// 5. THE STORE holds the state, runs the reducer on dispatch, and notifies subscribers
export const makeClassicStore = () => legacy_createStore(rootReducer, applyMiddleware(logger));
export type ClassicStore = ReturnType<typeof makeClassicStore>;

// Selectors: functions that read a value from the state
export const selectCount = (state: ClassicState) => state.cart.items.reduce((sum, i) => sum + i.qty, 0);
export const selectTotal = (state: ClassicState) =>
  state.cart.items.reduce((sum, i) => sum + i.qty * (PRODUCTS.find((p) => p.id === i.id)?.price ?? 0), 0);
