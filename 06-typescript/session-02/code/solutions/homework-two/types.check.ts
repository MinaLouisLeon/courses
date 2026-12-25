import type { Expect, Equal } from "../../expect.ts";
import { Repository, OrderService } from "./index.ts";
import type { Order, OrderStatus, Result } from "./index.ts";

const repo = new Repository<Order>();
const service = new OrderService(repo);

export type Checks = [
  Expect<Equal<ReturnType<typeof repo.get>, Order | undefined>>,
  Expect<Equal<Parameters<typeof repo.update>[1], Partial<Omit<Order, "id">>>>,
  Expect<Equal<ReturnType<typeof service.advance>, Result<OrderStatus>>>,
  Expect<Equal<ReturnType<typeof service.place>, Result<Order>>>,
];

// @ts-expect-error a Repository only stores things with a readonly string id
new Repository<{ name: string }>();
// @ts-expect-error the id can't be changed with update
repo.update("SL-1", { id: "SL-2" });
