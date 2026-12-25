// The frame of every page (checkpoint A): skip link, navbar, <Outlet />, footer. Turn milestone 5's header and footer
// into components/Navbar.tsx and components/Footer.tsx; use NavLink so the current page gets aria-current="page".
import { Outlet, ScrollRestoration } from "react-router";
import { IconSprite } from "../components/Icon.tsx";

export function RootLayout() {
  return (
    <>
      <IconSprite />
      <a href="#main" className="visually-hidden-focusable position-absolute top-0 start-0 z-3 m-2 p-2 bg-body rounded">
        Skip to main content
      </a>
      {/* TODO: <Navbar /> */}
      <main id="main" className="container py-4" tabIndex={-1}>
        <Outlet />
      </main>
      {/* TODO: <Footer />, <Toaster /> */}
      <ScrollRestoration />
    </>
  );
}
