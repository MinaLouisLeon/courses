// Homework four, part 1 solution: endpoints with tags.
import { createApi, fakeBaseQuery } from "@reduxjs/toolkit/query/react";
import { addReview, getProducts, getReviews, type NewReview, type Review } from "../../src/data/api.ts";
import type { Product } from "../../src/data/products.ts";

export const shopApi = createApi({
  reducerPath: "shopApi",
  baseQuery: fakeBaseQuery<string>(),
  tagTypes: ["Review"],
  endpoints: (builder) => ({
    getProducts: builder.query<Product[], void>({
      async queryFn() {
        try {
          return { data: await getProducts() };
        } catch (error) {
          return { error: (error as Error).message };
        }
      },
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
      async queryFn(review) {
        try {
          return { data: await addReview(review) };
        } catch (error) {
          return { error: (error as Error).message };
        }
      },
      invalidatesTags: (_result, _error, review) => [{ type: "Review", id: review.productId }],
    }),
  }),
});

export const { useGetProductsQuery, useGetReviewsQuery, useAddReviewMutation } = shopApi;
