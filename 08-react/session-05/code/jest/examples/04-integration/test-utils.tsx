// A custom render: the real store and a memory router around the app, for integration tests.
import { render } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { Provider } from "react-redux";
import { MemoryRouter } from "react-router";
import { AppRoutes } from "../../src/app/App.tsx";
import { makeStore } from "../../src/store/store.ts";

export function renderApp(path = "/") {
  const store = makeStore(); // a fresh store for every test
  const user = userEvent.setup();
  const view = render(
    <Provider store={store}>
      <MemoryRouter initialEntries={[path]}>
        <AppRoutes />
      </MemoryRouter>
    </Provider>,
  );
  return { store, user, ...view };
}
