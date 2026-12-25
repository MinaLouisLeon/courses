// Task 03: integration tests for the whole app. Use renderApp() from the examples, and server.use() for errors.
import { describe, expect, it } from "@jest/globals";
import { screen, within } from "@testing-library/react";
import { http, HttpResponse } from "msw";
import { server } from "../../src/mocks/server.ts";
import { renderApp } from "../../examples/04-integration/test-utils.tsx";

describe("ShopLite", () => {
  it.todo("searching filters the products (any case), and says when nothing matches");
  it.todo("adding the same product twice adds up the quantities in the header and on the cart page");
  it.todo("removing a line from the cart updates the header");
  it.todo("shows an error message when the products can't be loaded");
});
void [expect, screen, within, http, HttpResponse, server, renderApp];
