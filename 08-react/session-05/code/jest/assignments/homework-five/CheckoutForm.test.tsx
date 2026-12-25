// Homework five: tests for src/components/CheckoutForm.tsx. Every mutant in mutants/ must make at least one test fail.
import { describe, expect, it, jest } from "@jest/globals";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { delay, http, HttpResponse } from "msw";
import { server } from "../../src/mocks/server.ts";
import { CheckoutForm } from "../../src/components/CheckoutForm.tsx";

describe("CheckoutForm", () => {
  it.todo("shows an error for each missing or invalid field and sends nothing");
  it.todo("rejects mobile numbers that don't start with 010, 011, 012 or 015");
  it.todo("sends the order with the phone's spaces removed");
  it.todo("disables the button while the order is being placed");
  it.todo("shows the order number and calls onPlaced");
  it.todo("shows the server's message when the order fails");
});
void [expect, render, screen, userEvent, delay, http, HttpResponse, server, CheckoutForm, jest];
