{
const { check, report } = window.SelfCheck;
const $ = (s) => document.getElementById(s);
const fire = (el, type, init = {}) => el.dispatchEvent(new (type.startsWith("key") ? KeyboardEvent : Event)(type, { bubbles: true, cancelable: true, ...init }));
$("plus").click(); $("plus").click();
check("1a. + twice → qty 3 and \"1,050 EGP\"", () => $("qty").value === "3" && $("line-total").textContent === "1,050 EGP");
for (let i = 0; i < 5; i++) $("plus").click();
check("1b. Never above 5", () => $("qty").value === "5");
const beforeMinus = $("qty").value;
for (let i = 0; i < 9; i++) $("minus").click();
const wentUp = beforeMinus === "5";
check("1c. Never below 1", () => wentUp && $("qty").value === "1" && $("line-total").textContent === "350 EGP");
$("qty").value = "4"; fire($("qty"), "input");
check("1d. Typing updates the total", () => $("line-total").textContent === "1,400 EGP");
const plusKey = new KeyboardEvent("keydown", { key: "+", bubbles: true, cancelable: true });
$("qty").dispatchEvent(plusKey);
check("2. The + key adds one and is prevented", () => $("qty").value === "5" && plusKey.defaultPrevented);
fire($("qty"), "keydown", { key: "-" });
check("2b. The - key subtracts one", () => $("qty").value === "4");
$("fav").click();
const favOn = $("fav").getAttribute("aria-pressed") === "true" && $("fav").textContent === "♥ In favourites";
check("3a. Favourite on", () => favOn);
$("fav").click();
check("3b. Favourite off again", () => favOn && $("fav").getAttribute("aria-pressed") === "false" && $("fav").textContent === "♡ Add to favourites");
fire($("info"), "mouseenter");
const shownHover = !$("tip").hidden;
fire($("info"), "mouseleave");
check("4a. Tooltip on hover", () => shownHover && $("tip").hidden);
$("info").focus();
const shownFocus = !$("tip").hidden;
$("info").blur();
check("4b. Tooltip on keyboard focus", () => shownFocus && $("tip").hidden);
document.querySelector('[data-colour="white"]').click();
check("5a. Choosing a colour", () => $("chosen").textContent === "white");
check("5b. Only that button is pressed", () =>
  [...document.querySelectorAll("#colours button")].map((b) => b.getAttribute("aria-pressed")).join() === "false,true,false");
const extra = document.createElement("li"); extra.innerHTML = '<button type="button" data-colour="orange">Orange</button>';
$("colours").append(extra); extra.firstChild.click();
check("5c. Works for buttons added later (delegation)", () => $("chosen").textContent === "orange");
$("email").value = "layla@example.com";
const submit = new Event("submit", { bubbles: true, cancelable: true });
$("notify").dispatchEvent(submit);
check("6. Submit prevented, message shown, form reset", () =>
  submit.defaultPrevented && $("message").textContent === "We'll email you at layla@example.com." && $("email").value === "");
report();
}
