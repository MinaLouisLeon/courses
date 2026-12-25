import { QueryClient } from "@tanstack/react-query";
import { ApiError } from "../api/client.ts";

export function makeQueryClient() {
  return new QueryClient({
    defaultOptions: {
      queries: {
        staleTime: 30_000, // data counts as fresh for 30 s: no refetch when you come back to a page quickly
        retry: (failures, error) => !(error instanceof ApiError && error.status < 500) && failures < 2, // don't retry 4xx
      },
    },
  });
}
