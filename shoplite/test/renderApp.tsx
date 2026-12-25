// Renders the whole app at an address, with a new store and an in-memory router: the same routes as the browser.
import { render } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { Provider } from "react-redux";
import { createMemoryRouter, RouterProvider } from "react-router";
import { routes } from "../src/app/routes.tsx";
import { makeStore, type RootState } from "../src/app/store.ts";

export function renderApp(path = "/", preloadedState: Partial<RootState> = {}) {
  const store = makeStore(preloadedState);
  const router = createMemoryRouter(routes, { initialEntries: [path] });
  const user = userEvent.setup();
  const view = render(
    <Provider store={store}>
      <RouterProvider router={router} />
    </Provider>,
  );
  return { ...view, store, router, user };
}

/** A cart to start a test with. */
export const withCart = (lines: { id: string; qty: number }[]): Partial<RootState> => ({ cart: { lines, lastRemoved: null } });
