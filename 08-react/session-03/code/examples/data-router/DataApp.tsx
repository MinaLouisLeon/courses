// Data mode: routes as objects, created once with createBrowserRouter, rendered by <RouterProvider>.
import { RouterProvider } from "react-router";
import { router } from "./router.tsx";

export function DataApp() {
  return <RouterProvider router={router} />;
}
