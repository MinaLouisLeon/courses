// Task 03, part 3: search with a saga: debounce, then call the server, then put the result.
import type { PayloadAction } from "@reduxjs/toolkit";
import type { SagaIterator } from "redux-saga";
import { call, delay, put, takeLatest } from "redux-saga/effects";
import { searchProducts } from "../../src/data/api.ts";
import type { Product } from "../../src/data/products.ts";
import { searchChanged, searchFailed, searchSucceeded } from "./searchSlice.ts";

/**
 * The worker, for one searchChanged action:
 *   1. an empty (or spaces-only) query: stop (return)
 *   2. yield delay(300)
 *   3. yield call(searchProducts, query)          (call, not searchProducts(query): the test checks the effect)
 *   4. yield put(searchSucceeded(results))
 *   on an error: yield put(searchFailed(error.message))
 */
export function* runSearch(action: PayloadAction<string>): SagaIterator {
  // TODO
  void action; void call; void delay; void put; void searchProducts; void searchSucceeded; void searchFailed;
  const unused: Product[] = [];
  void unused;
}

/** The watcher: run runSearch for searchChanged, cancelling the previous search when a new one starts. */
export function* watchSearch(): SagaIterator {
  // TODO
  void takeLatest; void searchChanged;
}
