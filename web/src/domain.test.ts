import { it, expect } from "vitest";
import * as domain from "./domain";
it("rounds progress", () =>
  expect(domain.percent({ completed: 2, total: 3 })).toBe(67));
