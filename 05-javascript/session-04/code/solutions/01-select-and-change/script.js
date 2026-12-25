// Solution: Task 01
document.getElementById("page-title").textContent = "Today's deal";

const name = document.querySelector("#card .name");
name.textContent += " (Arabic/English)";

document.querySelector("#card .photo").alt = "KX-80 mechanical keyboard";

const prices = document.querySelectorAll(".price");
prices.forEach((price) => {
  if (Number(price.dataset.price) < 1000) price.classList.add("sale");
});

const card = document.getElementById("card");
card.dataset.viewed = "yes";

card.querySelector(".stock").textContent = "Out of stock";
const buy = card.querySelector(".buy");
buy.disabled = true;
buy.textContent = "Sold out";

const count = document.createElement("p");
count.className = "count";
count.textContent = `${prices.length} prices`;
card.append(count);
