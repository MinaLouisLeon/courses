// The frame of every page: skip link, navbar, the page (Outlet), footer and toasts.
// After each navigation, focus moves to <main>, so keyboard and screen-reader users start at the new page's content.
import { useEffect, useRef } from "react";
import { Outlet, ScrollRestoration, useLocation, useNavigation } from "react-router";
import { Navbar } from "../components/Navbar.tsx";
import { Footer } from "../components/Footer.tsx";
import { IconSprite } from "../components/Icon.tsx";
import { Toaster } from "../features/ui/Toaster.tsx";

export function RootLayout() {
  const { pathname, hash } = useLocation();
  const main = useRef<HTMLElement>(null);
  const first = useRef(true);
  const navigation = useNavigation(); // "loading" while a lazy route's code downloads

  useEffect(() => {
    if (first.current) {
      first.current = false;
      return;
    }
    if (hash) document.getElementById(hash.slice(1))?.scrollIntoView();
    main.current?.focus({ preventScroll: !!hash });
  }, [pathname, hash]);

  return (
    <>
      <IconSprite />
      <a href="#main" className="visually-hidden-focusable position-absolute top-0 start-0 z-3 m-2 p-2 bg-body rounded">
        Skip to main content
      </a>
      <Navbar />
      <main id="main" ref={main} className="container py-4" tabIndex={-1} aria-busy={navigation.state === "loading"}>
        <Outlet />
      </main>
      <Footer />
      <Toaster />
      <ScrollRestoration />
    </>
  );
}
