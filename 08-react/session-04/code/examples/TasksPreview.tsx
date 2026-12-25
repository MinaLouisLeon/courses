// Shows YOUR task components while you work. Change ../tasks/ to ../solutions/ to compare.
import { useState } from "react";
import { Provider } from "react-redux";
import { makeStore as makeCartStore } from "../tasks/02-slice/store.ts";
import { AddToCartButton, CartSummary } from "../tasks/02-slice/CartWidgets.tsx";
import { makeStore as makeAsyncStore } from "../tasks/03-async/store.ts";
import { ProductList } from "../tasks/03-async/ProductList.tsx";
import { makeStore as makeReviewsStore } from "../assignments/homework-four/store.ts";
import { ReviewsPage } from "../assignments/homework-four/Reviews.tsx";

export function TasksPreview() {
  const [cartStore] = useState(makeCartStore);
  const [asyncStore] = useState(makeAsyncStore);
  const [reviewsStore] = useState(makeReviewsStore);
  return (
    <div className="cols">
      <div>
        <h3>Task 02</h3>
        <Provider store={cartStore}>
          <p className="row">
            <AddToCartButton productId="lamp" /> <AddToCartButton productId="mouse" /> <AddToCartButton productId="headphones" />
          </p>
          <CartSummary />
        </Provider>
      </div>
      <div>
        <h3>Task 03</h3>
        <Provider store={asyncStore}><ProductList /></Provider>
      </div>
      <div>
        <h3>Homework four</h3>
        <Provider store={reviewsStore}><ReviewsPage /></Provider>
      </div>
    </div>
  );
}
