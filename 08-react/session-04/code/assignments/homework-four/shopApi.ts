// Homework four, part 1: ShopLite's API with RTK Query.
import { createApi, fakeBaseQuery } from "@reduxjs/toolkit/query/react";
import { addReview, getProducts, getReviews, type NewReview, type Review } from "../../src/data/api.ts";
import type { Product } from "../../src/data/products.ts";

export const shopApi = createApi({
  reducerPath: "shopApi",
  baseQuery: fakeBaseQuery<string>(), // errors are strings
  tagTypes: ["Review"],
  endpoints: (builder) => ({
    // Done for you, as an example
    getProducts: builder.query<Product[], void>({
      async queryFn() {
        try {
          return { data: await getProducts() };
        } catch (error) {
          return { error: (error as Error).message };
        }
      },
    }),
    /** TODO: call getReviews(productId); errors as above; provide the tag { type: "Review", id: productId } */
    getReviews: builder.query<Review[], string>({
      queryFn: async () => ({ data: [] }),
    }),
    /** TODO: call addReview(review); invalidate the tag { type: "Review", id: review.productId } */
    addReview: builder.mutation<Review, NewReview>({
      queryFn: async (review) => ({ data: { ...review, id: 0 } }),
    }),
  }),
});

export const { useGetProductsQuery, useGetReviewsQuery, useAddReviewMutation } = shopApi;
void getReviews;
void addReview;
