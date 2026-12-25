// Built test-first: see deliveryEstimate.test.ts, read top to bottom, and README.md for each red → green → refactor.
import { addBusinessDays, isBusinessDay } from "../../src/returns/dates.ts";

const NEAR = new Set(["Cairo", "Giza", "Alexandria"]);
const CUTOFF_HOUR = 14; // orders after 14:00 Cairo time leave the warehouse the next business day

export interface Estimate {
  from: string;
  to: string;
}

/** When will an order arrive? 1–2 business days near the warehouse, 3–5 elsewhere, counted from the dispatch day. */
export function deliveryEstimate(governorate: string, orderedOn: string, hourInCairo: number): Estimate {
  const dispatch = isBusinessDay(orderedOn) && hourInCairo < CUTOFF_HOUR ? orderedOn : addBusinessDays(orderedOn, 1);
  const [min, max] = NEAR.has(governorate) ? [1, 2] : [3, 5];
  return { from: addBusinessDays(dispatch, min), to: addBusinessDays(dispatch, max) };
}
