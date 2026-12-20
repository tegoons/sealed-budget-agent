// Sealed Budget Agent — core logic (pure, zero dependencies).
//
// Privacy model (mirrors the intended Terminal 3 TEE contract):
// the user's exact income / expenses / savings are "sealed" inputs.
// Callers (chat UI, an AI assistant, a third-party app) only ever receive
// yes/no answers and coarse bands — never the exact numbers.
// In production this exact function set is meant to run inside a
// Terminal 3 TEE contract (Rust/WASM) over tenant-map data; locally it
// runs in-process against a mock vault so the demo works without a key.

export function validateProfile(p) {
  if (!p || typeof p !== "object") throw new TypeError("profile required");
  for (const k of ["monthlyIncome", "monthlyExpenses", "currentSavings"]) {
    if (!Number.isFinite(p[k]) || p[k] < 0) throw new TypeError(`${k} must be a non-negative number`);
  }
  return { monthlyIncome: p.monthlyIncome, monthlyExpenses: p.monthlyExpenses, currentSavings: p.currentSavings };
}

const band = (ratio) =>
  ratio < 0 ? "negative" : ratio < 0.1 ? "0-10%" : ratio < 0.25 ? "10-25%" : ratio < 0.5 ? "25-50%" : "50%+";

/** Answers a question about a sealed profile WITHOUT returning exact figures. */
export function askSealed(profile, question) {
  const p = validateProfile(profile);
  const surplus = p.monthlyIncome - p.monthlyExpenses;
  switch (question?.type) {
    case "can_afford": {
      if (!Number.isFinite(question.amount) || question.amount <= 0) throw new TypeError("amount must be > 0");
      const months = Math.max(1, Math.min(24, question.months ?? 1));
      // Affordable if it fits in savings + surplus accumulated over `months`,
      // while keeping a 1-month-expenses emergency buffer untouched.
      const available = Math.max(0, p.currentSavings - p.monthlyExpenses) + Math.max(0, surplus) * months;
      return { answer: question.amount <= available, kind: "yes_no" };
    }
    case "savings_rate_band":
      return { answer: p.monthlyIncome === 0 ? "negative" : band(surplus / p.monthlyIncome), kind: "band" };
    case "runway_band": {
      if (p.monthlyExpenses === 0) return { answer: "12+ months", kind: "band" };
      const m = p.currentSavings / p.monthlyExpenses;
      return { answer: m < 1 ? "<1 month" : m < 3 ? "1-3 months" : m < 6 ? "3-6 months" : m < 12 ? "6-12 months" : "12+ months", kind: "band" };
    }
    case "meets_goal": {
      if (!Number.isFinite(question.goal) || question.goal <= 0) throw new TypeError("goal must be > 0");
      const months = Math.max(1, Math.min(60, question.months ?? 12));
      return { answer: p.currentSavings + Math.max(0, surplus) * months >= question.goal, kind: "yes_no" };
    }
    default:
      throw new TypeError(`unknown question type: ${question?.type}`);
  }
}

/** In-memory mock vault. Production: values live in a T3 tenant map, read only by the TEE contract. */
export class MockVault {
  #store = new Map();
  seal(userId, profile) { this.#store.set(userId, validateProfile(profile)); return { sealed: true }; }
  ask(userId, question) {
    const p = this.#store.get(userId);
    if (!p) throw new Error("no sealed profile for this user");
    return askSealed(p, question);
  }
  has(userId) { return this.#store.has(userId); }
}
