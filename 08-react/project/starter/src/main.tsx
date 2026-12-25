// Starts ShopLite: the pretend API (until milestone 7), the Redux store, the router.
import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { Provider } from "react-redux";
import { createBrowserRouter, RouterProvider } from "react-router";
import "../scss/main.scss";
import { API_MOCK } from "./app/env.ts";
import { routes } from "./app/routes.tsx";
import { makeStore, syncTabs } from "./app/store.ts";

async function startApi() {
  if (!API_MOCK) return;
  const { worker } = await import("./mocks/browser.ts"); // its own chunk: gone from the build once VITE_API_MOCK=false
  // Requests the handlers don't know (images, scripts) go to the network as usual
  await worker.start({ onUnhandledFrame: "bypass", quiet: true }); // MSW 2 called it onUnhandledRequest
}

await startApi();
const store = makeStore();
syncTabs(store);
const router = createBrowserRouter(routes);

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <Provider store={store}>
      <RouterProvider router={router} />
    </Provider>
  </StrictMode>,
);
