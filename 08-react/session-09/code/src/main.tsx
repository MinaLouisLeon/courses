import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { createBrowserRouter, RouterProvider } from "react-router";
import { AppProviders } from "./app/AppProviders.tsx";
import { routes } from "./app/routes.tsx";
import "./styles.css";

async function start() {
  if (import.meta.env.VITE_MOCK_API === "true") {
    const { worker } = await import("./mocks/browser.ts"); // not in the bundle when mocks are off
    await worker.start({
      onUnhandledFrame: "bypass", // images, fonts and other requests go to the network as usual
      serviceWorker: { url: `${import.meta.env.BASE_URL}mockServiceWorker.js` }, // works under a base path too
      quiet: import.meta.env.PROD,
    });
  }
  const router = createBrowserRouter(routes, { basename: import.meta.env.BASE_URL.replace(/\/$/, "") });
  createRoot(document.getElementById("root")!).render(
    <StrictMode>
      <AppProviders>
        <RouterProvider router={router} />
      </AppProviders>
    </StrictMode>,
  );
}

void start();
