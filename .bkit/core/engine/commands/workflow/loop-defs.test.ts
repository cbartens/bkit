import * as fs from "node:fs";
import { describe, expect, it } from "vitest";
import { LOOPS, buildLoops, fixTestStep, gatedCheckStep, loopGateStep } from "./loop-defs.js";

describe("loop definitions", () => {
  it("loop-defs exports all five LOOPS entries and helpers with zero command-module imports", () => {
    expect(Object.keys(LOOPS).sort()).toEqual(["fix", "holistic", "soak", "tests", "verify"]);
    expect(buildLoops()).toEqual([LOOPS.verify, LOOPS.holistic, LOOPS.tests]);
    expect(LOOPS.fix!.workflow).toBe("debug");
    expect(LOOPS.soak!.workflow).toBe("debug");
    expect(loopGateStep(LOOPS.verify!, 2)).toBe("build-group-gate-2");
    expect(loopGateStep(LOOPS.verify!)).toBeUndefined();
    expect(loopGateStep(LOOPS.holistic!)).toBe("build-holistic-gate");
    expect(loopGateStep(LOOPS.tests!)).toBeUndefined();
    expect(fixTestStep("build-plan-gaps-remediate", 2)).toBe("build-group-gate-2");
    expect(fixTestStep("build-plan-gaps-remediate-holistic")).toBe("build-holistic-gate");
    expect(fixTestStep("build-failure-diagnose")).toBe("build-run-tests");
    expect(fixTestStep("debug-failure-diagnose")).toBe("debug-run-tests");
    expect(fixTestStep("unknown")).toBeUndefined();
    expect(gatedCheckStep("build-plan-gaps-remediate")).toBe("build-plan-verify");
    expect(gatedCheckStep("build-plan-gaps-remediate-holistic")).toBe("build-plan-verify-holistic");
    expect(gatedCheckStep("build-failure-diagnose")).toBeUndefined();
    const source = fs.readFileSync(new URL("./loop-defs.ts", import.meta.url), "utf8");
    expect(source).not.toMatch(/(?:import|export)\s[^;]*\bfrom\s*["'][.]/);
    expect(source).not.toMatch(/import\s*\(/);
  });
});
