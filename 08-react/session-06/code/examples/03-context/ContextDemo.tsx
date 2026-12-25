import { use, useContext } from "react";
import { PRODUCTS, formatEGP } from "../../src/data/products.ts";
import { ThemeContext, useTheme } from "./ThemeContext.ts";
import { ThemeProvider } from "./ThemeProvider.tsx";

function ToggleButton() {
  const { theme, toggle } = useTheme();
  return <button type="button" onClick={toggle}>Switch to {theme === "light" ? "dark" : "light"}</button>;
}

function ProductCard({ id }: { id: string }) {
  const { theme } = useContext(ThemeContext); // the nearest provider above this component
  const p = PRODUCTS.find((x) => x.id === id)!;
  return (
    <article className={`card ${theme === "dark" ? "dark" : ""}`}>
      <h3 className="h6">{p.name}</h3>
      <p className="price">{formatEGP(p.price)}</p>
    </article>
  );
}

function ThemeName({ show }: { show: boolean }) {
  if (!show) return null;
  const { theme } = use(ThemeContext); // React 19's use() reads a context too, and may be called after an if
  return <span className="badge">{theme}</span>;
}

export function ContextDemo() {
  return (
    <div className="cols">
      <ThemeProvider>
        <div>
          <p className="row"><ToggleButton /> <ThemeName show /></p>
          <div className="grid">
            <ProductCard id="lamp" />
            <ProductCard id="hub" />
          </div>
        </div>
      </ThemeProvider>
      <div>
        <p className="hint">Outside any provider, components get the default value:</p>
        <p className="row"><ToggleButton /> <ThemeName show /></p>
        <ProductCard id="mouse" />
      </div>
    </div>
  );
}
