// Given: the reviews API (pretend). Don't change this file.
export interface Review {
  id: string;
  author: string;
  rating: number; // 1–5
  text: string;
}

export const latency = { ms: 400 };
export const failures = { next: false };

export async function postReview(input: Omit<Review, "id">): Promise<Review> {
  await new Promise((r) => setTimeout(r, latency.ms));
  if (failures.next) {
    failures.next = false;
    throw new Error("We couldn't post your review. Please try again.");
  }
  return { ...input, id: crypto.randomUUID() };
}
