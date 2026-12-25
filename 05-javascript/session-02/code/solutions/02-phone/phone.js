// Solution: Task 02
export function normalizePhone(input) {
  let phone = input.replaceAll(" ", "").replaceAll("-", "");
  if (phone.startsWith("+20")) {
    phone = "0" + phone.slice(3);
  } else if (phone.startsWith("0020")) {
    phone = "0" + phone.slice(4);
  }
  return phone;
}

export function isValidMobile(input) {
  const phone = normalizePhone(input);
  if (phone.length !== 11) return false;
  for (const char of phone) {
    if (char < "0" || char > "9") return false;
  }
  const prefix = phone.slice(0, 3);
  return prefix === "010" || prefix === "011" || prefix === "012" || prefix === "015";
}
