import { test } from "node:test";
import assert from "node:assert/strict";
import { askSealed, MockVault } from "../src/agent.js";

const cafe = { monthlyIncome: 4_500_000, monthlyExpenses: 3_200_000, currentSavings: 6_000_000 };

test("can_afford yes/no without leaking figures", () => {
  assert.deepEqual(askSealed(cafe, { type: "can_afford", amount: 2_000_000, months: 3 }), { answer: true, kind: "yes_no" });
  assert.equal(askSealed(cafe, { type: "can_afford", amount: 50_000_000, months: 3 }).answer, false);
});
test("emergency buffer (1 month expenses) is protected", () => {
  // savings == exactly 1 month expenses, no surplus -> nothing affordable
  const p = { monthlyIncome: 3_000_000, monthlyExpenses: 3_000_000, currentSavings: 3_000_000 };
  assert.equal(askSealed(p, { type: "can_afford", amount: 1 }).answer, false);
});
test("bands are coarse", () => {
  assert.equal(askSealed(cafe, { type: "savings_rate_band" }).answer, "25-50%");
  assert.equal(askSealed(cafe, { type: "runway_band" }).answer, "1-3 months");
});
test("goal check", () => {
  assert.equal(askSealed(cafe, { type: "meets_goal", goal: 20_000_000, months: 12 }).answer, true);
  assert.equal(askSealed(cafe, { type: "meets_goal", goal: 100_000_000, months: 12 }).answer, false);
});
test("invalid input rejected", () => {
  assert.throws(() => askSealed({ monthlyIncome: -1, monthlyExpenses: 0, currentSavings: 0 }, { type: "runway_band" }));
  assert.throws(() => askSealed(cafe, { type: "reveal_income" }));
});
test("vault isolates users", () => {
  const v = new MockVault(); v.seal("a", cafe);
  assert.equal(v.ask("a", { type: "runway_band" }).answer, "1-3 months");
  assert.throws(() => v.ask("b", { type: "runway_band" }));
});
