# Homework four: product reviews with RTK Query

1. `shopApi.ts`: finish `getReviews` (with `providesTags`) and `addReview` (with `invalidatesTags`). `getProducts`
   is done, as an example.
2. `Reviews.tsx`: `ProductReviews`, `ReviewForm` and `ReviewsPage`, using the generated hooks.

`store.ts` is given. The pretend server in `src/data/api.ts` has reviews for the lamp and the keyboard.

```bash
npm run task assignments/homework-four     # type check, then 6 tests
```

Rubric (10 points): all tests pass (6); no server data copied into `useState` or a slice: the components read it from
the queries (2); errors handled in every `queryFn`, and tags used instead of manual refetching (2). The solution is in
`solutions/homework-four/`.
