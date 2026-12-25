// RTK Query: every request ShopLite makes, in one place. It generates the hooks, caches answers by endpoint and
// argument, shares one request between components that ask at the same time, and refetches when tags are invalidated.
import { createApi, fetchBaseQuery, type BaseQueryFn, type FetchArgs, type FetchBaseQueryError, type FetchBaseQueryMeta } from "@reduxjs/toolkit/query/react";
import type { SerializedError } from "@reduxjs/toolkit";
import { API_URL } from "./env.ts";
import { signedIn, signedOut, type AuthState, type User } from "../features/auth/authSlice.ts";
import { assertProduct, parseProducts } from "../lib/validate.ts";
import type { Coupon, OrderRequest, OrderStatus, PlacedOrder, Product } from "../lib/types.ts";

/** The error body the API sends: a message for people, and one message per form field. */
export interface ApiProblem {
  message: string;
  fields: Record<string, string>;
}

export interface ContactMessage {
  name: string;
  email: string;
  topic: "order" | "product" | "return" | "other";
  order: string;
  message: string;
}

export interface Session {
  token: string;
  user: User;
}

export interface Review {
  id: string;
  name: string;
  rating: number;
  text: string;
  createdAt: string;
}

/** A coupon as the admin sees it: the rules checkout uses, plus its limits and usage (capstone, coupons.md). */
export interface AdminCoupon extends Coupon {
  active: boolean;
  /** ISO date-time, or null for no end date. */
  expiresAt: string | null;
  maxUses: number | null;
  uses: number;
  createdAt: string;
}

/** What the admin's form sends: everything but the usage count. */
export type CouponInput = Omit<AdminCoupon, "uses" | "createdAt">;

export interface OrderList {
  orders: PlacedOrder[];
  total: number;
}

export interface OrderFilters {
  status?: OrderStatus | "";
  email?: string;
  page?: number;
}

const rawBaseQuery = fetchBaseQuery({
  // new URL(…, origin) works for "/api" and for "https://api.example.com", in the browser and in jsdom
  baseUrl: new URL(API_URL, window.location.origin).href,
  // Every request carries the token, if there is one: the API decides what it allows
  prepareHeaders: (headers, { getState }) => {
    const { token } = (getState() as { auth: AuthState }).auth;
    if (token) headers.set("Authorization", `Bearer ${token}`);
    return headers;
  },
});

/** The API answered 401 to a token we sent: it expired or was revoked. Forget it, so the shop asks to sign in again. */
const baseQuery: BaseQueryFn<string | FetchArgs, unknown, FetchBaseQueryError, object, FetchBaseQueryMeta> = async (args, api, extra) => {
  const hadToken = !!(api.getState() as { auth: AuthState }).auth.token;
  const result = await rawBaseQuery(args, api, extra);
  if (hadToken && result.error?.status === 401) api.dispatch(signedOut());
  return result;
};

export const shopApi = createApi({
  reducerPath: "shopApi",
  baseQuery,
  tagTypes: ["Product", "Order", "Review", "Coupon"],
  endpoints: (builder) => ({
    getProducts: builder.query<Product[], void>({
      query: () => "products",
      // Data from the network is checked before the shop trusts its types (milestone 4's validate.ts)
      transformResponse: (data: unknown) => {
        const { products, issues } = parseProducts(data);
        if (issues.length > 0) console.warn("Skipped products:", issues);
        return products;
      },
      providesTags: (products = []) => [{ type: "Product", id: "LIST" }, ...products.map((p) => ({ type: "Product" as const, id: p.id }))],
    }),
    getProduct: builder.query<Product, string>({
      query: (id) => `products/${encodeURIComponent(id)}`,
      transformResponse: (data: unknown) => {
        assertProduct(data, 1);
        return data;
      },
      providesTags: (_product, _error, id) => [{ type: "Product", id }],
    }),
    placeOrder: builder.mutation<PlacedOrder, OrderRequest>({
      query: (order) => ({ url: "orders", method: "POST", body: order }),
      // Stock changed on the server: refetch the products this order touched (and the list)
      invalidatesTags: (_order, error, request) =>
        error ? [] : [{ type: "Product", id: "LIST" }, { type: "Order", id: "MINE" }, { type: "Order", id: "ALL" }, ...request.lines.map((l) => ({ type: "Product" as const, id: l.id }))],
      // Put the new order in the cache, so the thank-you page shows it without another request
      async onQueryStarted(_request, { dispatch, queryFulfilled }) {
        try {
          const { data: order } = await queryFulfilled;
          dispatch(shopApi.util.upsertQueryData("getOrder", order.id, order));
        } catch {
          // the page shows the error
        }
      },
    }),
    sendMessage: builder.mutation<{ id: string }, ContactMessage>({
      query: (message) => ({ url: "messages", method: "POST", body: message }),
    }),
    getOrder: builder.query<PlacedOrder, string>({
      query: (id) => `orders/${encodeURIComponent(id)}`,
      providesTags: (_order, _error, id) => [{ type: "Order", id }],
    }),

    // ---- Accounts (milestone 7)
    register: builder.mutation<Session, { name: string; email: string; password: string }>({
      query: (body) => ({ url: "auth/register", method: "POST", body }),
      onQueryStarted: (_body, { dispatch, queryFulfilled }) => keepSession(dispatch, queryFulfilled),
    }),
    login: builder.mutation<Session, { email: string; password: string }>({
      query: (body) => ({ url: "auth/login", method: "POST", body }),
      onQueryStarted: (_body, { dispatch, queryFulfilled }) => keepSession(dispatch, queryFulfilled),
    }),
    changePassword: builder.mutation<void, { current: string; next: string }>({
      query: (body) => ({ url: "auth/password", method: "PATCH", body }),
    }),
    getMyOrders: builder.query<PlacedOrder[], void>({
      query: () => "orders/mine",
      providesTags: [{ type: "Order", id: "MINE" }],
    }),

    // ---- Store admin
    getOrders: builder.query<OrderList, OrderFilters>({
      query: ({ status, email, page = 1 }) => ({ url: "orders", params: { page, ...(status && { status }), ...(email && { email }) } }),
      transformResponse: (orders: PlacedOrder[], meta) => ({ orders, total: Number(meta?.response?.headers.get("X-Total-Count") ?? orders.length) }),
      providesTags: [{ type: "Order", id: "ALL" }],
    }),
    updateOrderStatus: builder.mutation<PlacedOrder, { id: string; status: OrderStatus }>({
      query: ({ id, status }) => ({ url: `orders/${encodeURIComponent(id)}/status`, method: "PATCH", body: { status } }),
      invalidatesTags: (_order, error, { id }) => (error ? [] : [{ type: "Order", id }, { type: "Order", id: "ALL" }, { type: "Order", id: "MINE" }]),
    }),
    updateProduct: builder.mutation<Product, { id: string; changes: Partial<Pick<Product, "price" | "was" | "stock">> }>({
      query: ({ id, changes }) => ({ url: `products/${encodeURIComponent(id)}`, method: "PATCH", body: changes }),
      invalidatesTags: (_product, error, { id }) => (error ? [] : [{ type: "Product", id }, { type: "Product", id: "LIST" }]),
    }),

    // ---- Coupons (capstone reference build): checkout's lookup, and the admin's list
    getCoupon: builder.query<Coupon, string>({
      query: (code) => `coupons/${encodeURIComponent(code)}`,
      keepUnusedDataFor: 0, // the answer can change (used up, switched off): ask again every time
    }),
    getCoupons: builder.query<AdminCoupon[], void>({
      query: () => "coupons",
      providesTags: [{ type: "Coupon", id: "LIST" }],
    }),
    createCoupon: builder.mutation<AdminCoupon, CouponInput>({
      query: (body) => ({ url: "coupons", method: "POST", body }),
      invalidatesTags: (_coupon, error) => (error ? [] : [{ type: "Coupon", id: "LIST" }]),
    }),
    updateCoupon: builder.mutation<AdminCoupon, { code: string; changes: Partial<Omit<CouponInput, "code">> }>({
      query: ({ code, changes }) => ({ url: `coupons/${encodeURIComponent(code)}`, method: "PATCH", body: changes }),
      invalidatesTags: (_coupon, error) => (error ? [] : [{ type: "Coupon", id: "LIST" }]),
    }),
    deleteCoupon: builder.mutation<void, string>({
      query: (code) => ({ url: `coupons/${encodeURIComponent(code)}`, method: "DELETE" }),
      invalidatesTags: (_result, error) => (error ? [] : [{ type: "Coupon", id: "LIST" }]),
    }),

    // ---- Reviews
    getReviews: builder.query<Review[], string>({
      query: (id) => `products/${encodeURIComponent(id)}/reviews`,
      providesTags: (_reviews, _error, id) => [{ type: "Review", id }],
    }),
    addReview: builder.mutation<{ review: Review }, { id: string; rating: number; text: string }>({
      query: ({ id, ...body }) => ({ url: `products/${encodeURIComponent(id)}/reviews`, method: "POST", body }),
      // The product's average changed too
      invalidatesTags: (_result, error, { id }) => (error ? [] : [{ type: "Review", id }, { type: "Product", id }, { type: "Product", id: "LIST" }]),
    }),
  }),
});

/** After a successful sign-in or registration: keep the session, and forget orders cached for anyone else. */
async function keepSession(dispatch: (action: unknown) => unknown, queryFulfilled: Promise<{ data: Session }>) {
  try {
    const { data } = await queryFulfilled;
    dispatch(signedIn(data));
    dispatch(shopApi.util.invalidateTags([{ type: "Order", id: "MINE" }, { type: "Order", id: "ALL" }]));
  } catch {
    // the form shows the error
  }
}

export const {
  useGetProductsQuery,
  useGetProductQuery,
  usePlaceOrderMutation,
  useGetOrderQuery,
  useSendMessageMutation,
  usePrefetch,
  useRegisterMutation,
  useLoginMutation,
  useChangePasswordMutation,
  useGetMyOrdersQuery,
  useGetOrdersQuery,
  useUpdateOrderStatusMutation,
  useUpdateProductMutation,
  useGetReviewsQuery,
  useAddReviewMutation,
  useLazyGetCouponQuery,
  useGetCouponsQuery,
  useCreateCouponMutation,
  useUpdateCouponMutation,
  useDeleteCouponMutation,
} = shopApi;

export const isUnauthorized = (error: FetchBaseQueryError | SerializedError | undefined): boolean =>
  !!error && "status" in error && error.status === 401;

/** Turns any RTK Query error into something to show: the API's problem, a network failure, or a bug. */
export function toProblem(error: FetchBaseQueryError | SerializedError | undefined): ApiProblem {
  if (error && "status" in error) {
    const data = error.data as Partial<ApiProblem> | undefined;
    if (typeof data?.message === "string") return { message: data.message, fields: data.fields ?? {} };
    if (error.status === "FETCH_ERROR") return { message: "We can't reach ShopLite. Check your connection and try again.", fields: {} };
    return { message: `Something went wrong (${String(error.status)}). Please try again.`, fields: {} };
  }
  return { message: error?.message ?? "Something went wrong. Please try again.", fields: {} };
}

export const isNotFound = (error: FetchBaseQueryError | SerializedError | undefined): boolean =>
  !!error && "status" in error && error.status === 404;
