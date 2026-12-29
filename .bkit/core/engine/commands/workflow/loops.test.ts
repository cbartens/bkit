import { afterEach, describe, expect, it } from "vitest";
import * as fs from "node:fs";
import * as path from "node:path";
import { loopFixture } from "../../../../../tests/fixtures/loop-router.js";
import { WORKFLOW_STEPS } from "./step-table.js";
import { parseFlags } from "../lib.js";
import { COMMANDS } from "../registry.js";

import { LOOPS, fixTestStep, gatedCheckStep, loopGateStep } from "./loops.js";

const fixtures: ReturnType<typeof loopFixture>[] = [];
const fixture = (ask = true, max = 2) => {
  const f = loopFixture(ask, max);
  fixtures.push(f);
  return f;
};
const rebaseGroupStart = (f: ReturnType<typeof fixture>) => {
  f.rows.find((row) => row.step === "build-group-start")!.parentSha = "e".repeat(40);
  f.save();
  f.git("add", ".");
  f.git(
    "-c",
    "user.name=test",
    "-c",
    "user.email=test@example.invalid",
    "commit",
    "-qm",
    "rebased group-start",
  );
};
const fixMode: Record<string, { step: string; group: Record<string, number> }> = {
  verify: { step: "build-plan-gaps-remediate", group: { group: 1 } },
  holistic: { step: "build-plan-gaps-remediate-holistic", group: {} },
};
const fixedHeader: Record<string, string> = { "0": "Fixed: 0\n", "1": "Fixed: 1\n", absent: "" };
const postFixNext = (changed: string, fixed: string) =>
  changed !== "none" && fixed !== "0" ? "continue" : "pause";
afterEach(() => {
  for (const f of fixtures.splice(0)) f.cleanup();
});

const decisionResume = (f: ReturnType<typeof fixture>, loop: string, route: string) => {
  const file = f.report(
    "build-decision-1-1.md",
    `Question: CHALLENGE\nFrom: ${loop}\nGroup: 1\n${loop === "holistic" ? "Holistic" : "Verify"} attempt: 1\nSource changed: false\nGate: FAIL\n\n**Q1 — Verify loop:** another round?\nA) Try again — retry\nB) Decide — decide\nRecommended: A) Try again — step 3: progress\n`,
  );
  f.row("decision-counts", {
    file,
    sourceChanged: false,
    gate: "FAIL",
    loop: {
      title: "Verify",
      options: ["Try again", "Decide"],
      recommended: "Try again",
      reason: "progress",
    },
  });
  f.row("decision-answer", { file, q: 1, by: "owner", answer: "Try again — progress" });
  f.step("build-decision", { route, artifacts: [file] });
};

it("loops next emits executable gate flags and workflow pause discriminators", async () => {
  const f = fixture(true, 1);
  f.check("verify", "FAIL");
  f.step("build-plan-gaps-remediate", { group: 1, attempt: 1 });
  f.check("verify", "FAIL", 1, { attempt: 2 });
  const result = await f.next("verify");
  expect(result.json.pauseQuestion).toBe("VERIFY_GAPS");
  expect(result.json.gateCommand).toContain("--gate=bkit:gate:static-unit");
  expect(result.json.gateCommand).toContain("--workflow=build");
  expect(result.json.gateCommand).toContain("--log=");
  expect(result.json.gateCommand).not.toMatch(/--(?:name|outbox|group-base)=/);
  const args = String(result.json.gateCommand)
    .match(/(?:'[^']*'|[^\s'])+/g)!
    .slice(3)
    .map((arg) => arg.replaceAll("'", ""));
  const flags = parseFlags(
    args,
    COMMANDS.find((command) => command.noun === "tests")!.verbs.run!.flags,
  );
  expect(flags).toMatchObject({
    gate: ["bkit:gate:static-unit"],
    workflow: "build",
    step: "build-group-gate-1-fix",
  });
  expect(flags.log).toBeTypeOf("string");
});

it("loops next identifies completed fix pause steps and holistic fix counts", async () => {
  for (const [loop, pauseStep] of [
    ["verify", 9],
    ["holistic", 10],
  ] as const) {
    const f = fixture();
    f.check(loop, "FAIL");
    f.step(fixMode[loop]!.step, {
      attempt: 1,
      ...fixMode[loop]!.group,
      artifacts: [f.report("fix.md", "Verdict: PASS\nFixed: 0\n")],
    });
    expect((await f.next(loop)).json).toMatchObject({
      next: "pause",
      pauseQuestion: "VERIFY_GAPS",
      pauseLoop: null,
      pauseStep,
      pauseAttempt: 2,
    });
  }
});

it("loops next restores verify attempt, gateVerdict SKIPPED or FAIL, loosened, repeatLine, and gateCommand on Step 9 retry resume", async () => {
  for (const state of ["SKIPPED", "PASS", "FAIL"]) {
    const f = fixture();
    f.check("verify", "FAIL");
    const gates: Record<string, () => void> = {
      SKIPPED: () => {},
      PASS: () => f.gate("verify", "PASS"),
      FAIL: () => f.gate("verify", "FAIL"),
    };
    gates[state]!();
    decisionResume(f, "verify", "retry");
    const result = await f.next("verify");
    expect(result.json).toMatchObject({ next: "fix", attempt: 1, gateVerdict: state });
    expect(result.json).toHaveProperty("loosened");
    expect(result.json).toHaveProperty("repeatLine");
    expect(String(result.json.gateCommand)).toContain("/opt/test/bkit");
  }
});

it("loops next restores holistic attempt, gateVerdict SKIPPED or FAIL, repeatLine, and gateCommand on holistic retry resume", async () => {
  for (const state of ["SKIPPED", "PASS", "FAIL"]) {
    const f = fixture();
    f.check("holistic", "FAIL");
    const gates: Record<string, () => void> = {
      SKIPPED: () => {},
      PASS: () => f.gate("holistic", "PASS"),
      FAIL: () => f.gate("holistic", "FAIL"),
    };
    gates[state]!();
    decisionResume(f, "holistic", "retry");
    const result = await f.next("holistic");
    expect(result.json).toMatchObject({ next: "fix", attempt: 1, gateVerdict: state });
    expect(result.json).toHaveProperty("repeatLine");
    expect(String(result.json.gateCommand)).toContain("/opt/test/bkit");
  }
});

it("loops next returns continue after a green Gate rerun and routes red Gate reruns on round allowance", async () => {
  for (const loop of ["verify", "holistic"]) {
    for (const by of ["rerun", "owner"]) {
      for (const [verdict, max, next] of [
        ["PASS", 1, "continue"],
        ["FAIL", 2, "fix"],
        ["FAIL", 1, "pause"],
      ] as const) {
        const f = fixture(true, max);
        const priorRepair: Record<string, () => void> = {
          verify: () => {
            f.check("verify", "FAIL");
            f.step("build-plan-gaps-remediate", {
              group: 1,
              attempt: 1,
              artifacts: [f.report("fix.md", "Verdict: PASS\nFixed: 1\n")],
            });
          },
          holistic: () => {
            f.check("holistic", "FAIL");
            f.step("build-plan-gaps-remediate-holistic", {
              attempt: 1,
              artifacts: [f.report("fix.md", "Verdict: PASS\nFixed: 1\n")],
            });
          },
        };
        priorRepair[loop]!();
        const attempt = 2;
        f.check(loop, "FAIL", 1, { attempt });
        const gateSteps: Record<string, string> = {
          verify: "build-group-gate-1",
          holistic: "build-holistic-gate",
        };
        f.row("test-run", {
          step: gateSteps[loop],
          verdict: "FAIL",
          failures: 1,
          attempt,
          failedTests: ["a.test.ts > fails"],
        });
        const groupHeaders: Record<string, string> = { verify: "Group: 1\n", holistic: "" };
        const attemptLabels: Record<string, string> = { verify: "Verify", holistic: "Holistic" };
        const file = f.report(
          "build-decision-1-1.md",
          `Question: CHALLENGE\nFrom: ${loop}\n${groupHeaders[loop]}${attemptLabels[loop]} attempt: ${attempt}\n`,
        );
        f.row("decision-counts", {
          file,
          sourceChanged: false,
          gate: "FAIL",
          loop: {
            title: "Verify",
            options: ["Try again", "Stop"],
            recommended: "Try again",
            reason: "progress",
          },
        });
        f.row("decision-answer", { file, q: 1, by, answer: "Try again — progress" });
        const routes: Record<string, string> = { rerun: loop, owner: "retry" };
        f.step("build-decision", { route: routes[by], artifacts: [file] });
        const failures = { PASS: 0, FAIL: 1 };
        f.row("test-run", {
          step: gateSteps[loop],
          verdict,
          failures: failures[verdict],
          attempt,
          failedTests: ["a.test.ts > fails"],
        });
        expect((await f.next(loop)).json.next, `${loop} ${by} ${verdict} ${max}`).toBe(next);
      }
    }
  }
});

it("loops next restores tests attempt, gateVerdict FAIL, and repeatLine on Step 13 retry, Step 14 sensitive-file fix, and Step 14 post-diagnose resumes", async () => {
  for (const state of ["retry", "fix", "diagnose", "remediate"]) {
    const f = fixture();
    f.check("tests", "FAIL");
    const resumes: Record<string, () => void> = {
      retry: () => decisionResume(f, "tests", "retry"),
      fix: () => decisionResume(f, "tests", "fix"),
      diagnose: () => f.step("build-failure-diagnose", { attempt: 1 }),
      remediate: () => f.step("build-failure-remediate", { attempt: 1 }),
    };
    resumes[state]!();
    expect((await f.next("tests")).json).toMatchObject({
      next: "fix",
      attempt: 1,
      gateVerdict: "FAIL",
      repeatLine: expect.any(String),
    });
  }
});

it("loops next emits zero strategy, nextStrategy, or finalSpent fields on fresh and legacy status logs", async () => {
  for (const legacy of [
    {},
    { strategy: "FINAL", nextStrategy: "PIVOT", lastStrategy: "STANDARD", finalSpent: true },
  ]) {
    for (const loop of ["verify", "holistic", "tests"]) {
      const f = fixture();
      f.check(loop, "FAIL", 1, legacy);
      const result = await f.next(loop);
      expect(result.code).toBe(0);
      for (const key of ["strategy", "nextStrategy", "lastStrategy", "finalSpent"])
        expect(result.json).not.toHaveProperty(key);
    }
  }
});

it("loops next routes verify rounds across continue, fix, pause under ask true or false, and failure with resolved gateCommand and repeatLine", async () => {
  for (const ask of [true, false]) {
    for (const [verdict, failures, wanted] of [
      ["PASS", 0, "continue"],
      ["FAIL", 1, "fix"],
      ["UNKNOWN", 1, "failure"],
    ] as const) {
      const f = fixture(ask);
      rebaseGroupStart(f);
      f.check("verify", verdict, failures);
      const result = await f.next("verify");
      expect(result.code, result.err).toBe(0);
      expect(result.json.next).toBe(wanted);
      expect(result.json).toMatchObject({ attempt: 1, gateVerdict: "SKIPPED" });
      expect(result.json).toHaveProperty("loosened");
      expect(result.json).toHaveProperty("scope");
      expect(result.json).toHaveProperty("repeatLine");
      expect(String(result.json.gateCommand)).toContain("/opt/test/bkit");
      expect(String(result.json.gateCommand)).toContain(f.sha);
    }
    const exhausted = fixture(ask, 1);
    exhausted.check("verify", "FAIL");
    exhausted.step("build-plan-gaps-remediate", { group: 1, attempt: 1 });
    exhausted.check("verify", "FAIL", 1, { attempt: 2 });
    expect((await exhausted.next("verify")).json).toMatchObject({
      next: "pause",
      pauseStep: WORKFLOW_STEPS.build.find((s) => s.step === "build-plan-verify")!.number,
    });
    const unfixable = fixture(ask);
    const artifact = unfixable.report("verify.md", "Verdict: FAIL\nFixable: false\n");
    unfixable.check("verify", "FAIL", 1, { artifacts: [artifact] });
    expect((await unfixable.next("verify")).json.next).toBe("pause");
  }
});

it("loops next routes holistic rounds across continue, fix, pause under ask true or false, and failure using holistic fix-round limits", async () => {
  for (const ask of [true, false]) {
    for (const [verdict, count, next] of [
      ["PASS", 0, "continue"],
      ["CONCERNS", 0, "continue"],
      ["FAIL", 1, "fix"],
      ["UNKNOWN", 1, "failure"],
    ] as const) {
      const f = fixture(ask);
      f.check("holistic", verdict, count);
      expect((await f.next("holistic")).json.next).toBe(next);
    }
    const f = fixture(ask, 1);
    f.check("holistic", "FAIL");
    f.step("build-plan-gaps-remediate-holistic", { attempt: 1 });
    f.check("holistic", "FAIL", 1, { attempt: 2 });
    expect((await f.next("holistic")).json).toMatchObject({
      next: "pause",
      pauseStep: WORKFLOW_STEPS.build.find((s) => s.step === "build-plan-verify-holistic")!.number,
    });
    const red = fixture(ask);
    red.check("holistic", "PASS", 0, {
      artifacts: [red.report("holistic.md", "Verdict: PASS\nFixable: false\n")],
    });
    red.gate("holistic", "FAIL");
    expect((await red.next("holistic")).json.next).toBe("fix");
  }
});

it("loops next routes tests rounds across continue, fix, pause on stuck trend or exhausted limit, and failure on bad verdict", async () => {
  for (const [ask, stuckNext] of [
    [true, "pause"],
    [false, "fix"],
  ] as const) {
    for (const [verdict, count, next] of [
      ["PASS", 0, "continue"],
      ["FAIL", 1, "fix"],
      ["UNKNOWN", 1, "failure"],
    ] as const) {
      const f = fixture(ask);
      f.check("tests", verdict, count);
      expect((await f.next("tests")).json.next).toBe(next);
    }
    for (const failures of [1, 2]) {
      const f = fixture(ask);
      f.check("tests", "FAIL");
      f.step("build-failure-remediate");
      f.check("tests", "FAIL", failures, { attempt: 2, parentSha: "b".repeat(40) });
      expect((await f.next("tests")).json.next).toBe(stuckNext);
    }
    const f = fixture(ask, 1);
    f.check("tests", "FAIL");
    f.step("build-failure-remediate");
    f.check("tests", "FAIL", 1, { attempt: 2, parentSha: "b".repeat(40) });
    expect((await f.next("tests")).json.next).toBe("pause");
  }
});

it("loops next routes post-fix verify and holistic rounds to continue on source or plan edits and pause on Fixed 0 or no diff", async () => {
  for (const loop of ["verify", "holistic"] as const) {
    for (const changed of ["source", "plan", "none"] as const) {
      for (const fixed of ["1", "0", "absent"] as const) {
        const f = fixture();
        f.check(loop, "FAIL");
        f.step(fixMode[loop]!.step, {
          attempt: 1,
          ...fixMode[loop]!.group,
          artifacts: [f.report("fix.md", `Verdict: PASS\n${fixedHeader[fixed]}`)],
        });
        fs.mkdirSync(path.join(f.root, "src"), { recursive: true });
        const targets = {
          source: path.join(f.root, "src/a.ts"),
          plan: f.plan,
          none: path.join(f.logs, "notes.md"),
        };
        fs.writeFileSync(targets[changed], "changed\n");
        f.git("add", ".");
        f.git(
          "-c",
          "user.name=test",
          "-c",
          "user.email=test@example.invalid",
          "commit",
          "-qm",
          "fix",
        );
        const result = await f.next(loop);
        const wanted = postFixNext(changed, fixed);
        expect(result.json.next, `${loop} ${changed} ${fixed}`).toBe(wanted);
        expect(result.json).toHaveProperty("attempt", 1);
      }
    }
  }
});

const commitAll = (f: ReturnType<typeof fixture>, message: string) => {
  f.git("add", ".");
  f.git("-c", "user.name=test", "-c", "user.email=test@example.invalid", "commit", "-qm", message);
};
const gateStepOf: Record<string, string> = {
  verify: "build-group-gate-1",
  holistic: "build-holistic-gate",
};
const answerRerun = (
  f: ReturnType<typeof fixture>,
  loop: string,
  by: string,
  group: string,
  rerunVerdict: string,
) => {
  const file = f.report(
    "build-decision-1-1.md",
    `Question: CHALLENGE\nFrom: ${loop}\n${group}${loop === "holistic" ? "Holistic" : "Verify"} attempt: 1\n`,
  );
  f.row("decision-counts", {
    file,
    sourceChanged: false,
    gate: "FAIL",
    loop: {
      title: "Verify",
      options: ["Try again", "Stop"],
      recommended: "Try again",
      reason: "progress",
    },
  });
  f.row("decision-answer", { file, q: 1, by, answer: "Try again — progress" });
  const routes: Record<string, string> = { rerun: loop, owner: "retry" };
  f.step("build-decision", { route: routes[by], artifacts: [file] });
  f.row("test-run", {
    step: gateStepOf[loop],
    verdict: rerunVerdict,
    failures: rerunVerdict === "PASS" ? 0 : 1,
    attempt: 1,
    failedTests: ["a.test.ts > fails"],
  });
};

const commitChange = (f: ReturnType<typeof fixture>, changed: boolean) => {
  if (!changed) return;
  fs.mkdirSync(path.join(f.root, "src"), { recursive: true });
  fs.writeFileSync(path.join(f.root, "src/a.ts"), "changed\n");
  commitAll(f, "fix");
};

const postFixWork = { source: "source", plan: "plan", logs: "none" } as const;
const diffFailureText = {
  bad: "[bkit-loops] post-fix git diff failed",
  missing: "[bkit-loops] cannot resolve fix baseline",
} as const;
const verifyGroup: Record<string, { group?: number }> = {
  verify: { group: 1 },
  holistic: {},
  tests: {},
};

it("latest matching repair supersedes a gate rerun in both build loops", async () => {
  const groupHeaders: Record<string, string> = { verify: "Group: 1\n", holistic: "" };
  for (const loop of ["verify", "holistic"] as const) {
    for (const by of ["rerun", "owner"] as const) {
      for (const [rerunVerdict, fixed, changed, wanted] of [
        ["FAIL", "1", true, "continue"],
        ["PASS", "1", true, "continue"],
        ["PASS", "0", true, "pause"],
        ["FAIL", "1", false, "pause"],
      ] as const) {
        const f = fixture();
        f.check(loop, "FAIL");
        f.gate(loop, "FAIL");
        answerRerun(f, loop, by, groupHeaders[loop]!, rerunVerdict);
        f.step(fixMode[loop]!.step, {
          attempt: 1,
          ...fixMode[loop]!.group,
          artifacts: [f.report("fix.md", `Verdict: PASS\n${fixedHeader[fixed]}`)],
        });
        commitChange(f, changed);
        const label = `${loop} ${by} rerun ${rerunVerdict} Fixed ${fixed} changed ${changed}`;
        expect((await f.next(loop)).json.next, label).toBe(wanted);
      }
    }
  }
  const foreign = fixture();
  foreign.check("verify", "FAIL");
  foreign.gate("verify", "FAIL");
  answerRerun(foreign, "verify", "owner", "Group: 2\n", "PASS");
  expect((await foreign.next("verify")).json.next, "a rerun decided for another group").toBe("fix");
});

it("a rerun decided in an earlier attempt does not decide the current round", async () => {
  const earlierHeaders: Record<string, string> = { verify: "Group: 1\n", holistic: "" };
  for (const loop of ["verify", "holistic"] as const) {
    for (const by of ["rerun", "owner"] as const) {
      const f = fixture();
      f.check(loop, "FAIL");
      f.gate(loop, "FAIL");
      answerRerun(f, loop, by, earlierHeaders[loop]!, "PASS");
      f.check(loop, "FAIL", 2);
      f.gate(loop, "FAIL");
      expect((await f.next(loop)).json.next, `${loop} ${by} earlier attempt`).toBe("fix");
    }
  }
});

it("loops next recognizes #1300 why: rerun answers written by owner or manager", async () => {
  const headers: Record<"verify" | "holistic", string> = {
    verify: "Group: 1\nVerify attempt: 1\n",
    holistic: "Holistic attempt: 1\n",
  };
  const cases: ReadonlyArray<{ label: string; extra: Record<string, string>; wanted: string }> = [
    { label: "why:rerun", extra: { why: "rerun" }, wanted: "continue" },
    { label: "why:none", extra: {}, wanted: "fix" },
  ];
  for (const loop of ["verify", "holistic"] as const) {
    for (const by of ["owner", "manager"] as const) {
      for (const { label, extra, wanted } of cases) {
        const f = fixture();
        f.check(loop, "FAIL", 1);
        f.gate(loop, "FAIL");
        const file = f.report(
          "build-decision-1-1.md",
          `Question: CHALLENGE\nFrom: ${loop}\n${headers[loop]}`,
        );
        f.row("decision-answer", {
          file,
          q: 1,
          by,
          ...extra,
          answer: "Try again — progress",
        });
        f.step("build-decision", { route: loop, artifacts: [file] });
        f.row("test-run", {
          step: gateStepOf[loop],
          verdict: "PASS",
          failures: 0,
          attempt: 1,
        });
        expect((await f.next(loop)).json.next, `${loop} ${by} ${label}`).toBe(wanted);
      }
    }
  }
});

it("post-fix progress includes intermediate commits since the preceding step", async () => {
  for (const loop of ["verify", "holistic"] as const) {
    for (const work of ["source", "plan", "logs"] as const) {
      for (const fixed of ["1", "0"] as const) {
        const f = fixture();
        f.check(loop, "FAIL");
        commitAll(f, "check");
        fs.mkdirSync(path.join(f.root, "src"), { recursive: true });
        const targets = {
          source: path.join(f.root, "src/a.ts"),
          plan: f.plan,
          logs: path.join(f.logs, "notes.md"),
        };
        fs.writeFileSync(targets[work], "changed\n");
        commitAll(f, "work before the repair row");
        f.step(fixMode[loop]!.step, {
          attempt: 1,
          ...fixMode[loop]!.group,
          parentSha: f.git("rev-parse", "HEAD"),
          artifacts: [f.report("fix.md", `Verdict: PASS\n${fixedHeader[fixed]}`)],
        });
        const wanted = postFixNext(postFixWork[work], fixed);
        const result = await f.next(loop);
        expect(result.json.next, `${loop} ${work} Fixed ${fixed}`).toBe(wanted);
      }
    }
  }
});

it("post-fix comparison errors survive an empty diff and Fixed 0", async () => {
  for (const loop of ["verify", "holistic"] as const) {
    for (const fixed of ["0", "1", "absent"] as const) {
      for (const baseline of ["bad", "missing"] as const) {
        const f = fixture();
        const before: Record<string, { parentSha: string; uncommitted: true }> = {
          bad: { parentSha: "f".repeat(40), uncommitted: true },
          missing: { parentSha: "", uncommitted: true },
        };
        f.check(loop, "FAIL", 1, before[baseline]);
        f.step(fixMode[loop]!.step, {
          attempt: 1,
          ...fixMode[loop]!.group,
          parentSha: f.git("rev-parse", "HEAD"),
          artifacts: [f.report("fix.md", `Verdict: PASS\n${fixedHeader[fixed]}`)],
        });
        const result = await f.next(loop);
        const label = `${loop} Fixed ${fixed} ${baseline} baseline`;
        expect(result.code, label).toBe(2);
        expect(result.err, label).toContain(diffFailureText[baseline]);
      }
    }
  }
});

it("only tests pause early on stuck or worse progress", async () => {
  const fixStep: Record<string, string> = {
    verify: fixMode.verify!.step,
    holistic: fixMode.holistic!.step,
    tests: "build-failure-remediate",
  };
  for (const [ask, testsNext] of [
    [true, "pause"],
    [false, "fix"],
  ] as const) {
    const wanted: Record<string, string> = {
      verify: "fix",
      holistic: "fix",
      tests: testsNext,
    };
    for (const loop of ["verify", "holistic", "tests"] as const) {
      for (const second of [1, 2]) {
        const f = fixture(ask, 5);
        f.check(loop, "FAIL", 1);
        f.step(fixStep[loop]!, { attempt: 1, ...verifyGroup[loop] });
        f.check(loop, "FAIL", second, { attempt: 2 });
        const result = await f.next(loop);
        expect(result.json.next, `${loop} ask ${ask} failures 1 -> ${second}`).toBe(wanted[loop]);
      }
    }
  }
});

it("repeatLine preserves the Repeat tests prefix and ordered names across resume", async () => {
  const names = ["b.test.ts > second", "a.test.ts > first"];
  const gateSteps: Record<string, string> = {
    verify: "build-group-gate-1",
    holistic: "build-holistic-gate",
    tests: "build-run-tests",
  };
  const fixStep: Record<string, string> = {
    verify: fixMode.verify!.step,
    holistic: fixMode.holistic!.step,
    tests: "build-failure-remediate",
  };
  for (const loop of ["verify", "holistic", "tests"] as const) {
    const f = fixture();
    f.check(loop, "FAIL");
    f.row("test-run", {
      step: gateSteps[loop],
      verdict: "FAIL",
      failures: 2,
      attempt: 1,
      failedTests: names,
    });
    expect((await f.next(loop)).json.repeatLine, `${loop} first round`).toBe("");
    f.step(fixStep[loop]!, { attempt: 1, ...verifyGroup[loop] });
    f.check(loop, "FAIL", 2, { attempt: 2 });
    f.row("test-run", {
      step: gateSteps[loop],
      verdict: "FAIL",
      failures: 3,
      attempt: 2,
      failedTests: [...names, "c.test.ts > new"],
    });
    const line = `Repeat tests: ${names.join(", ")}`;
    const round = (await f.next(loop)).json;
    expect(round.repeatTests, `${loop} names`).toEqual(names);
    expect(round.repeatLine, `${loop} round`).toBe(line);
    decisionResume(f, loop, "retry");
    expect((await f.next(loop)).json.repeatLine, `${loop} resume`).toBe(line);
  }
});

it("loops next rejects invalid workflow, debug loop names, bad group flags, missing outbox, and missing status or check rows", async () => {
  const f = fixture();
  f.check("verify", "FAIL");
  f.gate("verify", "FAIL");
  const base = ["loops", "next", `--file=${f.file}`];
  for (const flags of [
    ["--workflow=unknown", "--loop=verify", "--group=1"],
    ["--loop=fix"],
    ["--loop=soak"],
    ["--loop=unknown"],
    ["--loop=verify"],
    ["--loop=holistic", "--group=1"],
    ["--loop=tests", "--group=1"],
    ["--loop=verify", "--group=1"],
  ]) {
    expect((await f.command([...base, ...flags])).code, flags.join(" ")).toBe(2);
  }
  const empty = fixture();
  expect((await empty.next("verify")).code).toBe(4);
  fs.rmSync(empty.file);
  expect((await empty.next("verify")).code).toBe(3);
  const broken = fixture();
  broken.check("verify", "FAIL");
  broken.step("build-plan-gaps-remediate", { group: 1, attempt: 1, parentSha: "f".repeat(40) });
  const result = await broken.next("verify");
  expect(result.code).toBe(2);
  expect(result.err).toContain("[bkit-loops] post-fix git diff failed");
});

describe("build fix loops", () => {
  it("loopGateStep names the gate's test-run step, per group for a grouped loop", () => {
    expect(loopGateStep(LOOPS.verify!, 2)).toBe("build-group-gate-2");
    expect(loopGateStep(LOOPS.verify!)).toBeUndefined();
    expect(loopGateStep(LOOPS.holistic!)).toBe("build-holistic-gate");
    expect(loopGateStep(LOOPS.tests!)).toBeUndefined();
  });

  it.each([
    ["build-plan-gaps-remediate", 3, "build-group-gate-3"],
    ["build-plan-gaps-remediate", undefined, undefined],
    ["build-plan-gaps-remediate-holistic", undefined, "build-holistic-gate"],
    ["build-failure-diagnose", undefined, "build-run-tests"],
    ["debug-failure-diagnose", undefined, "debug-run-tests"],
    ["build-challenge", undefined, undefined],
  ])("fixTestStep(%s, %s) is %s", (fix, group, expected) => {
    expect(fixTestStep(fix, group)).toBe(expected);
  });

  it.each([
    ["build-plan-gaps-remediate", "build-plan-verify"],
    ["build-plan-gaps-remediate-holistic", "build-plan-verify-holistic"],
    ["build-failure-diagnose", undefined],
    ["debug-failure-diagnose", undefined],
  ])("gatedCheckStep(%s) is %s: only a loop with a gate has one", (fix, expected) => {
    expect(gatedCheckStep(fix)).toBe(expected);
  });
});

it("loops next counts fix rounds for verify and tests and continues tests on stuck or worse when ask is false", async () => {
  // verify with max = 1: first check failure has 0 completed fix rounds (used = 1 <= 1) -> fix
  const verifyFirst = fixture(true, 1);
  verifyFirst.check("verify", "FAIL", 1, { attempt: 1 });
  expect((await verifyFirst.next("verify")).json).toMatchObject({
    next: "fix",
    attempt: 1,
  });

  // verify with max = 1: after 1 completed fix round, second check failure has used = 2 > 1 -> pause
  const verifyExhausted = fixture(true, 1);
  verifyExhausted.check("verify", "FAIL", 1, { attempt: 1 });
  verifyExhausted.step("build-plan-gaps-remediate", { group: 1, attempt: 1 });
  verifyExhausted.check("verify", "FAIL", 1, { attempt: 2 });
  expect((await verifyExhausted.next("verify")).json).toMatchObject({
    next: "pause",
    pauseQuestion: "VERIFY_GAPS",
    pauseLoop: "verify",
    pauseAttempt: 2,
  });

  // tests with max = 1: first test failure has 0 completed fix rounds (used = 1 <= 1) -> fix
  const testsFirst = fixture(true, 1);
  testsFirst.check("tests", "FAIL", 1, { attempt: 1 });
  expect((await testsFirst.next("tests")).json).toMatchObject({
    next: "fix",
    attempt: 1,
  });

  // tests with max = 1: after 1 completed fix round, second test failure has used = 2 > 1 -> pause
  const testsExhausted = fixture(true, 1);
  testsExhausted.check("tests", "FAIL", 1, { attempt: 1 });
  testsExhausted.step("build-failure-remediate", { attempt: 1 });
  testsExhausted.check("tests", "FAIL", 1, { attempt: 2, parentSha: "b".repeat(40) });
  expect((await testsExhausted.next("tests")).json).toMatchObject({
    next: "pause",
    pauseQuestion: "TESTS_LOOP",
    pauseLoop: "tests",
    pauseAttempt: 2,
  });

  // tests on stuck (1 -> 1) or worse (1 -> 2) with allowance remaining:
  // ask: false -> fix (Step 13 runs raised); ask: true -> pause with pauseAttempt = 2
  for (const failures of [1, 2]) {
    const autoContinue = fixture(false, 3);
    autoContinue.check("tests", "FAIL", 1, { attempt: 1 });
    autoContinue.step("build-failure-remediate", { attempt: 1 });
    autoContinue.check("tests", "FAIL", failures, { attempt: 2, parentSha: "b".repeat(40) });
    expect(
      (await autoContinue.next("tests")).json,
      `tests ask=false failures 1 -> ${failures}`,
    ).toMatchObject({
      next: "fix",
      attempt: 2,
    });

    const askPause = fixture(true, 3);
    askPause.check("tests", "FAIL", 1, { attempt: 1 });
    askPause.step("build-failure-remediate", { attempt: 1 });
    askPause.check("tests", "FAIL", failures, { attempt: 2, parentSha: "b".repeat(40) });
    expect(
      (await askPause.next("tests")).json,
      `tests ask=true failures 1 -> ${failures}`,
    ).toMatchObject({
      next: "pause",
      pauseQuestion: "TESTS_LOOP",
      pauseLoop: "tests",
      pauseAttempt: 2,
    });
  }
});

it("loops next emits completedFixes + 1 for post-fix pauseAttempt at the loop limit", async () => {
  for (const [loop, gateStep] of [
    ["verify", "build-group-gate-1"],
    ["holistic", "build-holistic-gate"],
  ] as const) {
    const f = fixture(false, 2);
    f.check(loop, "FAIL", 2, { attempt: 1 });
    f.step(fixMode[loop]!.step, {
      attempt: 1,
      ...fixMode[loop]!.group,
      artifacts: [f.report("fix-1.md", "Verdict: PASS\nFixed: 1\n")],
    });
    f.check(loop, "FAIL", 1, { attempt: 2 });
    f.row("test-run", {
      step: gateStep,
      verdict: "FAIL",
      failures: 1,
      attempt: 2,
      failedTests: ["a.test.ts > fails"],
    });
    f.step(fixMode[loop]!.step, {
      attempt: 2,
      ...fixMode[loop]!.group,
      artifacts: [f.report("fix-2.md", "Verdict: PASS\nFixed: 0\n")],
    });
    expect((await f.next(loop)).json, `${loop} post-fix at limit`).toMatchObject({
      next: "pause",
      pauseQuestion: "VERIFY_GAPS",
      pauseLoop: loop,
      pauseMax: 2,
      pauseAttempt: 3,
    });
  }
});

const looseVerify = (f: ReturnType<typeof fixture>, attempt: number, loosened = "a.test.ts::t") => {
  const report = f.report(
    `verify-${attempt}.md`,
    `Verdict: CONCERNS\nFailures: 1\nFixable: true\nLoosened: ${loosened}\n`,
  );
  f.check("verify", "CONCERNS", 1, { attempt, loosened, artifacts: [report] });
};
const restore = (f: ReturnType<typeof fixture>, attempt: number) =>
  f.step("build-plan-tests", { group: 1, attempt });
const gapFix = (f: ReturnType<typeof fixture>, attempt: number, tier = "normal") =>
  f.step("build-plan-gaps-remediate", { group: 1, attempt, tier });

it("loops next counts verify rounds that only restored loosened tests towards the limit", async () => {
  const f = fixture(false, 2);
  const answers: unknown[] = [];
  for (let attempt = 1; attempt <= 6; attempt += 1) {
    looseVerify(f, attempt);
    answers.push((await f.next("verify")).json.next);
    restore(f, attempt);
  }
  expect(answers).toEqual(["fix", "fix", "pause", "pause", "pause", "pause"]);
});

it("loops next counts a restore round and a gap fix round once each", async () => {
  const f = fixture(false, 3);
  looseVerify(f, 1);
  restore(f, 1);
  looseVerify(f, 2);
  gapFix(f, 2);
  looseVerify(f, 3, "none");
  expect((await f.next("verify")).json).toMatchObject({ next: "fix", pauseAttempt: 3 });
  gapFix(f, 3);
  looseVerify(f, 4, "none");
  expect((await f.next("verify")).json).toMatchObject({ next: "pause", pauseAttempt: 4 });
});

it("counters progress counts restore rounds when it places a granted verify round", async () => {
  const f = fixture(true, 2);
  looseVerify(f, 1);
  restore(f, 1);
  looseVerify(f, 2, "none");
  gapFix(f, 2, "raised");
  fs.mkdirSync(path.join(f.root, "src"));
  fs.writeFileSync(path.join(f.root, "src/a.ts"), "export const a = 1;\n");
  f.git("add", "src/a.ts");
  f.git("-c", "user.name=test", "-c", "user.email=test@example.invalid", "commit", "-qm", "fix");
  f.check("verify", "CONCERNS", 0.5, { attempt: 3, parentSha: f.git("rev-parse", "HEAD") });
  f.row("allowance-granted", { point: "build.verify", group: 1, value: 2 });
  const result = await f.command([
    "counters",
    "progress",
    `--file=${f.file}`,
    "--workflow=build",
    "--loop=verify",
    "--group=1",
  ]);
  expect(result.code, result.err).toBe(0);
  expect(result.json).toMatchObject({ trend: "closing", tier: "raised" });
});
