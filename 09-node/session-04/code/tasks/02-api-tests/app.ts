// The app the tests use (don't change it): the wishlist router, behind ShopLite's authentication.
import express from "express";
import { createTokens } from "../../src/services/tokens.ts";
import { authenticate } from "../../src/middleware/auth.ts";
import { errorHandler, notFound } from "../../src/middleware/errors.ts";
import { wishlistRouter } from "./wishlist.ts";

export const tokens = createTokens({ secret: "a-test-secret-that-is-32-characters-long", expiresIn: "1h" });

export const app = express();
app.use(express.json());
app.use(authenticate(tokens));
app.use("/api/wishlist", wishlistRouter());
app.use(notFound);
app.use(errorHandler);

/** An Authorization header for a customer with this id. */
export const as = async (id: string) => ({ Authorization: `Bearer ${await tokens.sign({ id, role: "customer" })}` });
