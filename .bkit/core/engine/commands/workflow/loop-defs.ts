// The build fix loops, and the step whose test-run rows judge each fix round.

export interface FixLoop {
  /** The workflow whose decision or loop question the loop belongs to. */
  workflow: "build" | "debug";
  /** The loop question's title in a decision file. */
  title: string;
  /** The step that counts the loop's problems. */
  check: string;
  /** The step that fixes them. */
  fix: string;
  /** The step whose `step-done` rows carry `tier` for this loop (omitted for unraised loops). */
  tierStep?: string;
  /** The base subagent name raised on unhelpful rounds (omitted for unraised loops). */
  fixAgent?: string;
  /** The `build {point}: attempt` line's name. */
  point: string;
  /** Only the rounds after the check's last clean round count: the loop reopens. */
  sinceClean?: true;
  /** The gate's test-run step (prefix for a grouped loop): its failing tests join each round's count. */
  gate?: string;
  /** The gate's name in the decision file's progress lines. */
  gateTitle?: string;
  /** The gate runs per task group: its test-run step is `{gate}-{group}`. */
  grouped?: true;
}

export const LOOPS: Readonly<Record<string, FixLoop>> = {
  verify: {
    workflow: "build",
    title: "Verify",
    check: "build-plan-verify",
    fix: "build-plan-gaps-remediate",
    tierStep: "build-plan-gaps-remediate",
    fixAgent: "bkit-build-plan-gaps-remediate",
    point: "verify",
    gate: "build-group-gate",
    gateTitle: "Group gate",
    grouped: true,
  },
  // The whole-feature check reopens after each clean round, so its loop starts there. Its allowance is `build.holistic`.
  holistic: {
    workflow: "build",
    title: "Holistic verify",
    check: "build-plan-verify-holistic",
    fix: "build-plan-gaps-remediate-holistic",
    tierStep: "build-plan-gaps-remediate-holistic",
    fixAgent: "bkit-build-plan-gaps-remediate",
    point: "holistic",
    sinceClean: true,
    gate: "build-holistic-gate",
    gateTitle: "Holistic gate",
  },
  tests: {
    workflow: "build",
    title: "Tests",
    check: "build-run-tests",
    fix: "build-failure-diagnose",
    tierStep: "build-failure-diagnose",
    fixAgent: "bkit-debug-failure-diagnose",
    point: "tests",
  },
  // The debug loop questions have no decision file: `decisions counts --loop=fix|soak` composes them.
  fix: {
    workflow: "debug",
    title: "Fix",
    check: "debug-run-tests",
    fix: "debug-failure-remediate",
    tierStep: "debug-failure-diagnose",
    fixAgent: "bkit-debug-failure-diagnose",
    point: "fix",
  },
  soak: {
    workflow: "debug",
    title: "Soak",
    check: "debug-run-tests",
    fix: "debug-failure-soak",
    point: "soak",
  },
};

export const buildLoops = () => Object.values(LOOPS).filter((l) => l.workflow === "build");

/**
 * Look up a `FixLoop` by `(workflow, check, fix)`. Matches `LOOPS.tests` on both
 * `build-failure-diagnose` and `build-failure-remediate` (legacy Step 12 callers), and
 * `LOOPS.fix` on both `debug-failure-diagnose` and `debug-failure-remediate`.
 */
export function findLoopByCheckFix(
  workflow: string,
  check: string,
  fix: string,
): FixLoop | undefined {
  return Object.values(LOOPS).find(
    (l) =>
      l.workflow === workflow &&
      l.check === check &&
      (l.fix === fix ||
        l.tierStep === fix ||
        (l.point === "tests" && fix === "build-failure-remediate")),
  );
}

/** Fix steps outside the build loops, and the test step each one's rounds are judged by. */
export const OTHER_FIX_TESTS: Readonly<Record<string, string>> = {
  "debug-failure-diagnose": "debug-run-tests",
};

/**
 * The test-run step a loop's gate writes: the gate, with `-{group}` appended for a grouped
 * loop. Undefined for a loop with no gate, or a grouped loop given no group.
 */
export function loopGateStep(loop: FixLoop, group?: number): string | undefined {
  if (loop.gate === undefined) return undefined;
  if (loop.grouped !== true) return loop.gate;
  return group === undefined ? undefined : `${loop.gate}-${group}`;
}

/**
 * The step whose test-run rows show what a fix step's rounds left failing: the loop's gate
 * (with the group for a grouped loop), else its check; `debug-failure-diagnose` gives
 * `debug-run-tests`. Undefined for any other step, or a grouped loop given no group.
 */
export function fixTestStep(fix: string, group?: number): string | undefined {
  const other = OTHER_FIX_TESTS[fix];
  if (other !== undefined) return other;
  const loop = buildLoops().find((l) => l.fix === fix);
  if (loop === undefined) return undefined;
  return loop.gate === undefined ? loop.check : loopGateStep(loop, group);
}

/**
 * The check step whose current attempt a fix step's round follows, for a loop whose gate
 * does not run on every round: the gate's newest row can belong to an older attempt.
 * Undefined for a loop with no gate, whose test step is the check itself.
 */
export function gatedCheckStep(fix: string): string | undefined {
  const loop = buildLoops().find((l) => l.fix === fix);
  return loop?.gate === undefined ? undefined : loop.check;
}
