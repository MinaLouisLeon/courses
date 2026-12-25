// Renders the whole app at a URL, with fresh providers and the mock API. Every app-level test starts here.
import { render } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import type { ComponentType } from "react";
import { createMemoryRouter, RouterProvider, type RouteObject } from "react-router";
import { setAuthToken } from "../api/client.ts";
import { AppProviders } from "../app/AppProviders.tsx";
import { makeQueryClient } from "../app/queryClient.ts";
import { routes } from "../app/routes.tsx";

export function signInForTest() {
  const session = { token: "mock-admin-token", user: { email: "admin@shoplite.test", name: "Mina", role: "admin" } };
  sessionStorage.setItem("shoplite.admin.session", JSON.stringify(session));
  setAuthToken(session.token);
}

/** The app's routes, with the page at `path` replaced (the homework tests put the student's page in). */
export function withPage(path: string, Component: ComponentType): RouteObject[] {
  const swap = (list: RouteObject[]): RouteObject[] =>
    list.map((r) => (r.path === path ? { path, Component } : r.children ? { ...r, children: swap(r.children) } : r) as RouteObject);
  return swap(routes);
}

export function renderApp(path = "/", { signedIn = true, routes: appRoutes = routes } = {}) {
  if (signedIn) signInForTest();
  const router = createMemoryRouter(appRoutes, { initialEntries: [path] });
  const client = makeQueryClient();
  client.setDefaultOptions({ queries: { ...client.getDefaultOptions().queries, retry: false } });
  const user = userEvent.setup();
  return { user, router, client, ...render(<AppProviders client={client}><RouterProvider router={router} /></AppProviders>) };
}
