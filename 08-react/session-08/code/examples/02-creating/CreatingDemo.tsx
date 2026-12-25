import { ThemeProvider } from "./ThemeProvider.tsx";
import { useTheme } from "./ThemeContext.ts";

function ThemeSwitch() {
  const { theme, setTheme } = useTheme();
  return (
    <label>
      Theme{" "}
      <select value={theme} onChange={(e) => setTheme(e.target.value as "light" | "dark")}>
        <option value="light">Light</option>
        <option value="dark">Dark</option>
      </select>
    </label>
  );
}

function ProductTile({ name }: { name: string }) {
  const { theme } = useTheme();
  return <div className="card"><strong>{name}</strong> <span className="badge">{theme}</span></div>;
}

export function CreatingDemo() {
  return (
    <div className="cols">
      <ThemeProvider>
        <h2 className="h6">A provider</h2>
        <ThemeSwitch />
        <ProductTile name="Arc LED desk lamp" />
        {/* 3. A nested provider overrides the value for its subtree only */}
        <ThemeProvider initial="dark">
          <p>A nested provider: this section starts dark and has its own switch.</p>
          <ThemeSwitch />
          <ProductTile name="Commuter laptop backpack" />
        </ThemeProvider>
      </ThemeProvider>
      <div>
        <h2 className="h6">No provider: the default value</h2>
        <ThemeSwitch />
        <ProductTile name="Glide M2 wireless mouse" />
      </div>
    </div>
  );
}
