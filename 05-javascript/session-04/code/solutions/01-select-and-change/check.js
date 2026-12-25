{
const { check, report } = window.SelfCheck;
const $ = (s) => document.querySelector(s);
check("1. The page heading says \"Today's deal\"", () => $("#page-title").textContent === "Today's deal");
check("2. The name ends with \" (Arabic/English)\"", () => $("#card .name").textContent === "KX-80 keyboard (Arabic/English)");
check("3. The image has the right alt text", () => $("#card .photo").alt === "KX-80 mechanical keyboard");
check("4. Only prices below 1000 have the class sale", () =>
  [...document.querySelectorAll(".price")].every((p) => p.classList.contains("sale") === Number(p.dataset.price) < 1000));
check("5. The card has data-viewed=\"yes\"", () => $("#card").getAttribute("data-viewed") === "yes");
check("6a. Stock says \"Out of stock\"", () => $("#card .stock").textContent === "Out of stock");
check("6b. The button is disabled and says \"Sold out\"", () => $("#card .buy").disabled && $("#card .buy").textContent === "Sold out");
check("7. A <p class=\"count\"> saying \"3 prices\" is the card's last element", () =>
  $("#card").lastElementChild.matches("p.count") && $("#card .count").textContent === "3 prices");
report();
}
