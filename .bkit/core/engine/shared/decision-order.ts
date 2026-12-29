// shared/decision-order.ts — the step numbers of the `Decision order` rule (`.agents/rules.md`).
//
// The only place outside the rule that knows its numbers: agents record the number of the step
// that decided, so the engine has to read them. `tools/instructions.test.ts` checks each number
// against the rule's own text, so changing the rule's steps fails there until this file follows.

/** The steps the engine names. */
export const DECISION_STEP = { facts: 3, goals: 4, quality: 6, earlier: 7 } as const;

/** The last step that can decide; the steps after it pick the winner or leave it to the human. */
export const LAST_DECISION_STEP = 7;

/** True for the number of a step that can decide. */
export function isDecisionStep(step: unknown): step is number {
  return (
    typeof step === "number" && Number.isInteger(step) && step >= 1 && step <= LAST_DECISION_STEP
  );
}
