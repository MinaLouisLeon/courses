// Egyptian mobile numbers (Session 2, task 02). Accepts "010 1234 5678", "+20 10 1234 5678", "010-1234-5678".
export function normalizePhone(input: string): string {
  let phone = input.replaceAll(" ", "").replaceAll("-", "");
  if (phone.startsWith("+20")) {
    phone = "0" + phone.slice(3);
  } else if (phone.startsWith("0020")) {
    phone = "0" + phone.slice(4);
  }
  return phone;
}

const PREFIXES: readonly string[] = ["010", "011", "012", "015"];

export function isValidMobile(input: string): boolean {
  const phone = normalizePhone(input);
  if (phone.length !== 11) return false;
  for (const char of phone) {
    if (char < "0" || char > "9") return false;
  }
  return PREFIXES.includes(phone.slice(0, 3));
}
