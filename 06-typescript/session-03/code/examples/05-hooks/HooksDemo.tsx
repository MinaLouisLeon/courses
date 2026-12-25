// Typing hooks: built-in hooks infer, custom hooks declare what they return
import { useMemo } from "react";
import { useLocalStorage } from "./useLocalStorage.ts";
import { useToggle } from "./useToggle.ts";
import { SAMPLE, formatEGP } from "../types.ts";

export function HooksDemo() {
  const [governorate, setGovernorate] = useLocalStorage("demo-governorate", "Cairo");   // string
  const [favourites, setFavourites] = useLocalStorage<string[]>("demo-favourites", []); // explicit T
  const [dark, toggleDark] = useToggle();
  const total = useMemo(() => SAMPLE.reduce((sum, p) => sum + p.price, 0), []);          // number

  return (
    <div className={`card ${dark ? "dark" : ""}`}>
      <p>Deliver to: {governorate} (saved in localStorage)</p>
      <button type="button" onClick={() => setGovernorate(governorate === "Cairo" ? "Gharbia" : "Cairo")}>Switch</button>
      <p>Favourites: {favourites.join(", ") || "none"}</p>
      <button type="button" onClick={() => setFavourites((f) => (f.includes("lamp") ? f.filter((x) => x !== "lamp") : [...f, "lamp"]))}>
        Toggle lamp
      </button>
      <p>Everything costs {formatEGP(total)}</p>
      <button type="button" onClick={toggleDark}>Dark: {dark ? "on" : "off"}</button>
    </div>
  );
}
