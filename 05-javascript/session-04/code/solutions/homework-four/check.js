{
const { check, report } = window.SelfCheck;
const $ = (s) => document.getElementById(s);
const rows = () => [...document.querySelectorAll("#grid > li.product")];
const favButton = (id) => document.querySelector(`#grid [data-id="${id}"] .fav`);
const press = (id) => favButton(id)?.click();
check("1. Six products rendered from the template", () => rows().length === 6);
check("2. Each row has data-id", () => rows().map((r) => r.dataset.id).join() === "mouse,keyboard,hub,lamp,headphones,backpack");
press("lamp");
check("3a. Clicking ♡ marks it pressed and shows ♥", () => favButton("lamp").getAttribute("aria-pressed") === "true" && favButton("lamp").textContent.includes("♥"));
check("3b. The count updates", () => $("fav-count").textContent === "1");
check("3c. A status message is announced", () => $("fav-status").textContent === "Added Arc LED desk lamp to favourites.");
check("3d. Focus stays on the button", () => document.activeElement === favButton("lamp"));
check("4. Saved in localStorage as JSON", () => JSON.parse(localStorage.getItem("shoplite-favourites")).includes("lamp"));
press("mouse");
$("only-favs").click();
check("5. \"Favourites only\" shows 2 rows", () => rows().length === 2);
press("lamp"); press("mouse");
check("6. With none left, an empty message shows", () => rows().length === 0 && $("fav-count").textContent === "0" && $("grid").textContent.includes("No favourites yet."));
$("only-favs").click();
check("7. Turning the filter off shows all six again", () => rows().length === 6);
localStorage.setItem("shoplite-favourites", "{broken");
localStorage.removeItem("shoplite-favourites");
report();
}
