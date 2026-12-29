// shared/decision-order.test.ts — Unit tests for the decision-step check.

import { describe, expect, it } from "vitest";
import { DECISION_STEP, isDecisionStep, LAST_DECISION_STEP } from "./decision-order";

describe("shared/decision-order", () => {
  it("isDecisionStep is true for every whole number from 1 to the last step that can decide", () => {
    for (let step = 1; step <= LAST_DECISION_STEP; step++) {
      expect(isDecisionStep(step), String(step)).toBe(true);
    }
  });

  it("isDecisionStep is false for a number outside the range, a fraction and NaN", () => {
    for (const step of [0, 8, 1.5, Number.NaN]) {
      expect(isDecisionStep(step), String(step)).toBe(false);
    }
  });

  it("isDecisionStep is false for a value that is not a number, a numeric string included", () => {
    for (const step of ["3", null, undefined]) {
      expect(isDecisionStep(step), String(step)).toBe(false);
    }
  });

  it("every step the engine names is a step that can decide", () => {
    for (const [name, step] of Object.entries(DECISION_STEP)) {
      expect(isDecisionStep(step), name).toBe(true);
    }
  });
});
