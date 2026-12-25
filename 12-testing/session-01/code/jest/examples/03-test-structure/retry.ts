// Calls fn until it succeeds, waiting 1 s, 2 s, 4 s… between tries. Used to show fake timers.
export async function retry<T>(fn: () => Promise<T>, tries = 3, firstDelayMs = 1000): Promise<T> {
  let delay = firstDelayMs;
  for (let attempt = 1; ; attempt++) {
    try {
      return await fn();
    } catch (error) {
      if (attempt >= tries) throw error;
      await new Promise((resolve) => setTimeout(resolve, delay));
      delay *= 2;
    }
  }
}

/** Is a coupon still valid right now? Reads the clock: tests control it with fake timers. */
export function couponValid(expiresAt: string): boolean {
  return Date.now() < Date.parse(expiresAt);
}
