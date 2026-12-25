// RTK Query: describe the endpoints once; it generates hooks, caches results and refetches when data changes.
import { configureStore } from "@reduxjs/toolkit";
import { createApi, fakeBaseQuery } from "@reduxjs/toolkit/query/react";
import { addReview, getProducts, getReviews, type NewReview, type Review } from "../../src/data/api.ts";
import type { Product } from "../../src/data/products.ts";

// With a real HTTP API you'd use fetchBaseQuery({ baseUrl: "/api" }) and query: (id) => `reviews?product=${id}`.
// Our pretend server is a set of functions, so each endpoint uses queryFn and fakeBaseQuery.
export const shopApi = createApi({
  reducerPath: "shopApi",
  baseQuery: fakeBaseQuery<string>(),
  tagTypes: ["Review"],
  endpoints: (builder) => ({
    getProducts: builder.query<Product[], void>({
      queryFn: async () => ({ data: await getProducts() }),
    }),
    getReviews: builder.query<Review[], string>({
      async queryFn(productId) {
        try {
          return { data: await getReviews(productId) };
        } catch (error) {
          return { error: (error as Error).message };
        }
      },
      providesTags: (_result, _error, productId) => [{ type: "Review", id: productId }],
    }),
    addReview: builder.mutation<Review, NewReview>({
      queryFn: async (review) => ({ data: await addReview(review) }),
      // after a review is added, every query that provided this tag refetches
      invalidatesTags: (_result, _error, review) => [{ type: "Review", id: review.productId }],
    }),
  }),
});

export const { useGetProductsQuery, useGetReviewsQuery, useAddReviewMutation } = shopApi;

export const makeStore = () =>
  configureStore({
    reducer: { [shopApi.reducerPath]: shopApi.reducer },
    middleware: (getDefault) => getDefault().concat(shopApi.middleware),
  });
