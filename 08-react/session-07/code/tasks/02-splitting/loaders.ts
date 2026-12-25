// Given: loads the reviews panel's code. Don't change this file. (loads.reviews counts the calls, for the tests.)
export const loads = { reviews: 0 };

export function loadReviews() {
  loads.reviews++;
  return import("./ReviewsPanel.tsx");
}
