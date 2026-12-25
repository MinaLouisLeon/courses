// A pretend server for the React 19 examples.
export const latency = { ms: 600 };
export const failures = { next: false };

export async function subscribe(email: string): Promise<void> {
  await new Promise((r) => setTimeout(r, latency.ms));
  if (failures.next) {
    failures.next = false;
    throw new Error("The server is busy. Please try again.");
  }
  if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) throw new Error("Enter a valid email address.");
}

export async function toggleLike(id: string, liked: boolean): Promise<boolean> {
  await new Promise((r) => setTimeout(r, latency.ms));
  if (failures.next) {
    failures.next = false;
    throw new Error("Couldn't save your like.");
  }
  void id;
  return liked;
}
