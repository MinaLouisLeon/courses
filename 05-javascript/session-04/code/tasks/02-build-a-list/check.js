{
const { check, report } = window.SelfCheck;
const items = () => [...document.querySelectorAll("#list > li")];
check("7 rows rendered from the data", () => items().length === 7);
check("Each row has the id in data-id", () => items().map((li) => li.dataset.id).join() === "mouse,keyboard,hub,lamp,headphones,backpack,test");
check("Prices are formatted (\"1,450 EGP\")", () => items()[1].querySelector(".price").textContent === "1,450 EGP");
check("Only the sold-out product has a badge", () =>
  document.querySelectorAll("#list .badge").length === 1 && items()[4].querySelector(".badge").textContent === "Sold out");
check("HTML in a name is shown as text, not run", () =>
  items()[6].querySelector(".name").textContent.startsWith("<img") && !document.querySelector("#list img"));
check("The summary says \"Showing 7 products\"", () => document.getElementById("summary").textContent === "Showing 7 products");
document.getElementById("cheap").click();
check("\"Under 1,000\" shows 4 rows, no duplicates", () => items().length === 4 && document.getElementById("summary").textContent === "Showing 4 products");
document.getElementById("all").click();
check("\"Show all\" shows 7 again", () => items().length === 7);
report();
}
