import { describe, expect, it } from "vitest";
import { createHash } from "node:crypto";
import { outOfGoalDeferralKey } from "./challenge";
import { challengeResolution, taskVerified } from "./summary-findings";
import { parsePlanBlocks } from "./plan-blocks";
import { buildSummary, type SummaryInput } from "./summary";

const readFiles = (files: Record<string, string>) => (p: string) => files[p] ?? null;

const plan = `<!-- bkit:group 2 start -->
### GROUP 2: Fixes
<!-- bkit:task 3 start -->
- [x] **TASK 3:** Fix the finding.
  - **Location:** src/check.ts:10
  - **Severity:** CRITICAL
  - **Round:** 1
<!-- bkit:task 3 end -->
<!-- bkit:group 2 end -->`;
const task = { ...parsePlanBlocks(plan).groups[0]!.tasks[0]!, path: "plan.md" };
const finding = {
  type: "step-done",
  step: "build-challenge",
  verdict: "FAIL",
  round: 1,
  artifacts: ["challenge.md"],
  challengeFindings: [
    { severity: "CRITICAL", location: "src/check.ts:10", title: "Fix the finding." },
  ],
};
const verify = {
  type: "step-done",
  step: "build-plan-verify",
  group: 2,
  verdict: "PASS",
  failures: 0,
  artifacts: ["verify.md"],
};
const input = (over: Partial<SummaryInput> = {}): SummaryInput => ({
  workflow: "build",
  fid: "summary-findings",
  rows: [finding, verify],
  plans: [{ path: "plan.md", text: plan }],
  deferrals: [],
  deferralsAdded: 0,
  decisionFiles: [],
  read: (p) => (p === "verify.md" ? "Verdict: PASS\nTasks: 3\n<!-- verdict:end -->" : null),
  ...over,
});

describe("task verification evidence", () => {
  it("requires a later passing assessment covering the completed task", () => {
    expect(taskVerified(input(), task, 0)).toBe(true);
    expect(taskVerified(input(), { ...task, done: false }, 0)).toBe(false);
    expect(taskVerified(input({ rows: [verify, finding] }), task, 1)).toBe(false);
    expect(taskVerified(input({ read: () => null }), task, 0)).toBe(false);
    expect(taskVerified(input({ read: () => "Verdict: PASS\nTasks: 30" }), task, 0)).toBe(false);
  });

  it("invalidates an earlier pass after failed verification or new execution", () => {
    for (const later of [
      { ...verify, verdict: "FAIL", failures: 1 },
      { type: "step-done", step: "build-plan-tasks", group: 2 },
      { type: "step-done", step: "build-plan-gaps-remediate", group: 2 },
    ]) {
      expect(taskVerified(input({ rows: [finding, verify, later] }), task, 0)).toBe(false);
    }
  });
});

describe("challenge resolution evidence", () => {
  it("matches OPEN and CLOSED out-of-goal deferrals by title or a legacy location key", () => {
    const location = "src/odd.ts:7";
    const titles = ["Retry never stops", "Result is discarded"];
    const legacy = "summary-findings-challenge-out-of-goal-src-odd-ts-7";
    const keys = titles.map(
      (title) => `${legacy}-${createHash("sha256").update(title).digest("hex").slice(0, 8)}`,
    );
    const row = {
      ...finding,
      verdict: "CONCERNS",
      challengeFindings: titles.map((title) => ({
        severity: "MEDIUM",
        location,
        title,
        goal: "out",
      })),
    };
    const deferrals = keys.map((key, i) => ({
      key,
      source: `./${location}`,
      status: ["OPEN", "CLOSED"][i],
      severity: "MEDIUM",
      reason: "out-of-goal",
    }));
    const resolve = (over: Partial<SummaryInput> = {}) =>
      challengeResolution(input({ rows: [row], deferrals, ...over }), row, 0, []);
    expect(resolve()).toMatchObject({
      failures: [],
      concerns: [`build-challenge round 1: MEDIUM ${location}, out of goal — deferred`],
      resolved: [`build-challenge round 1: MEDIUM ${location}, resolved by closed deferral`],
    });
    for (const [status, concerns, resolved] of [
      [
        "OPEN",
        Array(2).fill(`build-challenge round 1: MEDIUM ${location}, out of goal — deferred`),
        [],
      ],
      [
        "CLOSED",
        [],
        Array(2).fill(`build-challenge round 1: MEDIUM ${location}, resolved by closed deferral`),
      ],
    ] as const) {
      const result = resolve({ deferrals: [{ ...deferrals[0]!, key: legacy, status }] });
      expect(result?.failures).toEqual([]);
      expect(result?.concerns).toEqual(concerns);
      expect(result?.resolved).toEqual(resolved);
      const low = resolve({
        deferrals: [
          {
            ...deferrals[0]!,
            key: "summary-findings-challenge-low-src-odd-ts-7",
            status,
            severity: "LOW",
          },
        ],
      });
      expect(low?.resolved).toEqual([]);
      expect(low?.concerns).toEqual(Array(2).fill(`build-challenge round 1: MEDIUM ${location}`));
    }
    const wrongSource = resolve({
      deferrals: deferrals.map((d) => ({ ...d, source: "src/other.ts:7" })),
    });
    expect(wrongSource?.resolved).toEqual([]);
    expect(wrongSource?.concerns).toEqual(
      Array(2).fill(`build-challenge round 1: MEDIUM ${location}`),
    );
    const accepted = resolve({
      decisionFiles: ["log/build-decision-1-1.md"],
      read: readFiles({
        "log/status.jsonl": `${JSON.stringify({ type: "workflow-started", workflow: "build", at: "2026-10-01T00:00:00Z" })}\n`,
        "log/build-decision-1-1.md": `Status: DECIDED\n\n**Q1 — Gap:** ${location}\nDecision: Accept — known limitation`,
      }),
    });
    expect(accepted?.resolved).toEqual([]);
    expect(accepted?.concerns).toEqual(
      Array(2).fill(`build-challenge round 1: MEDIUM ${location}, accepted limitation`),
    );
  });

  it("resolves a recorded finding only through its matching verified task", () => {
    const resolved = challengeResolution(input(), finding, 0, [task]);
    expect(resolved?.failures).toEqual([]);
    expect(resolved?.resolved).toEqual([
      "build-challenge round 1: CRITICAL src/check.ts:10, resolved by build-plan-verify (group 2, task 3)",
    ]);
    expect(challengeResolution(input(), finding, 0, [])?.failures).toEqual([
      "build-challenge round 1: CRITICAL src/check.ts:10",
    ]);
    expect(
      challengeResolution(input({ read: () => null }), finding, 0, [task])?.failures,
    ).toHaveLength(1);
  });

  it("leaves malformed or missing assessment evidence unresolved", () => {
    expect(challengeResolution(input(), { ...finding, artifacts: [] }, 0, [task])).toBeUndefined();
    expect(
      challengeResolution(input(), { ...finding, challengeFindings: [{}] }, 0, [task]),
    ).toBeUndefined();
  });

  it("labels an out-of-goal finding as deferred, not unresolved", () => {
    const location = "src/odd.ts:7";
    // No snapshot on the row: the finding is read again from the report, whose mark says out.
    const report = [
      "Verdict: CONCERNS",
      "Failures: 0",
      "",
      "<!-- verdict:end -->",
      "",
      "## Findings Log",
      "",
      "<!-- bkit:task 1 start -->",
      "- [ ] **TASK 1:** Odd retry path",
      `  **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** \`${location}\` · **Goal:** out`,
      "  - **DONE WHEN:** the retry stops after three tries",
      "  - **TEST FIRST:**",
      "    - `src/odd.test.ts` `stops retrying` fails on the endless retry",
      "<!-- bkit:task 1 end -->",
      "",
    ].join("\n");
    const { challengeFindings: _snapshot, ...noSnapshot } = finding;
    const row = { ...noSnapshot, verdict: "CONCERNS" };
    const deferral = {
      key: outOfGoalDeferralKey("summary-findings", location, "Odd retry path"),
      source: location,
      status: "OPEN",
      reason: "out-of-goal",
      severity: "MEDIUM",
      by: { workflow: "build", step: "build-challenge" },
    };
    const resolved = challengeResolution(
      input({
        rows: [row],
        deferrals: [deferral],
        read: () => report,
      }),
      row,
      0,
      [],
    );
    expect(resolved?.failures).toEqual([]);
    expect(resolved?.resolved).toEqual([]);
    expect(resolved?.concerns).toEqual([
      `build-challenge round 1: MEDIUM ${location}, out of goal — deferred`,
    ]);
  });

  it("resolves an out-of-goal finding whose deferral row is closed", () => {
    const location = "src/odd.ts:7";
    const row = {
      ...finding,
      verdict: "CONCERNS",
      challengeFindings: [{ severity: "MEDIUM", location, title: "Odd retry path", goal: "out" }],
    };
    const resolved = challengeResolution(
      input({
        rows: [row],
        deferrals: [
          {
            key: outOfGoalDeferralKey("summary-findings", location, "Odd retry path"),
            source: location,
            status: "CLOSED",
            reason: "out-of-goal",
            severity: "MEDIUM",
          },
        ],
      }),
      row,
      0,
      [],
    );
    expect(resolved?.concerns).toEqual([]);
    expect(resolved?.failures).toEqual([]);
    expect(resolved?.resolved).toEqual([
      `build-challenge round 1: MEDIUM ${location}, resolved by closed deferral`,
    ]);
  });

  it("challengeResolution matches accepts by finding key so a second finding at the same line stays unresolved", () => {
    const started = {
      type: "workflow-started",
      workflow: "build",
      at: "2026-10-01T00:00:00Z",
    };
    const row = {
      ...finding,
      attempt: 1,
      verdict: "CONCERNS",
      challengeFindings: [
        {
          id: "C1-1",
          key: "src/same.ts:10|HIGH|First bug",
          severity: "HIGH",
          location: "src/same.ts:10",
          title: "First bug",
          goal: "in",
          confidence: "likely",
          confidenceMarked: true,
        },
        {
          id: "C1-2",
          key: "src/same.ts:10|HIGH|Second bug",
          severity: "HIGH",
          location: "src/same.ts:10",
          title: "Second bug",
          goal: "in",
          confidence: "likely",
          confidenceMarked: true,
        },
        {
          id: "C1-3",
          key: "src/legacy.ts:5|HIGH|Legacy bug",
          severity: "HIGH",
          location: "src/legacy.ts:5",
          title: "Legacy bug",
          goal: "in",
          confidence: "likely",
          confidenceMarked: true,
        },
      ],
    };
    const dec = [
      "Status: DECIDED",
      "Question: CHALLENGE",
      "Run: 2026-10-01T00:00:00Z",
      "",
      "**Q1 — Task 3 C1-1 [src/same.ts:10]:** First bug.",
      "Decision: A) Accept — known tradeoff",
      "",
      "**Q2 — Legacy gap in `src/legacy.ts:5`:** pre-P-1 accept without finding id.",
      "Decision: Accept — legacy accept",
      "",
    ].join("\n");
    const resolved = challengeResolution(
      input({
        rows: [started, row],
        decisionFiles: ["log/build-decision-1-1.md"],
        read: readFiles({
          "log/status.jsonl": `${JSON.stringify(started)}\n`,
          "log/build-decision-1-1.md": dec,
        }),
      }),
      row,
      1,
      [],
    );
    expect(resolved?.failures).toEqual([]);
    expect(resolved?.concerns).toContain(
      "build-challenge round 1: HIGH src/same.ts:10, accepted limitation",
    );
    expect(resolved?.concerns).toContain(
      "build-challenge round 1: HIGH src/legacy.ts:5, accepted limitation",
    );
    expect(resolved?.concerns).toContain("build-challenge round 1: HIGH src/same.ts:10");
  });

  it("build summary lists rejected findings with read-based rejections apart, unsettled High or Critical findings, and unmarkedConfidence", () => {
    const started = {
      type: "workflow-started",
      workflow: "build",
      at: "2026-10-01T00:00:00Z",
    };
    const row = {
      ...finding,
      attempt: 1,
      verdict: "CONCERNS",
      challengeFindings: [
        {
          id: "C1-1",
          key: "src/ran-rej.ts:10|HIGH|Ran rejection",
          severity: "HIGH",
          location: "src/ran-rej.ts:10",
          title: "Ran rejection",
          goal: "in",
          confidence: "possible",
          confidenceMarked: true,
        },
        {
          id: "C1-2",
          key: "src/read-rej.ts:20|HIGH|Read rejection",
          severity: "HIGH",
          location: "src/read-rej.ts:20",
          title: "Read rejection",
          goal: "in",
          confidence: "possible",
          confidenceMarked: true,
        },
        {
          id: "C1-3",
          key: "src/uns.ts:30|CRITICAL|Unsettled critical",
          severity: "CRITICAL",
          location: "src/uns.ts:30",
          title: "Unsettled critical",
          goal: "in",
          confidence: "possible",
          confidenceMarked: true,
        },
        {
          id: "C1-4",
          key: "src/unmarked.ts:40|MEDIUM|Unmarked medium",
          severity: "MEDIUM",
          location: "src/unmarked.ts:40",
          title: "Unmarked medium",
          goal: "in",
          confidence: "likely",
          confidenceMarked: false,
        },
      ],
    };
    const checks = [
      {
        type: "finding-check",
        workflow: "build",
        at: "2026-10-01T00:01:00Z",
        id: "C1-1",
        key: "src/ran-rej.ts:10|HIGH|Ran rejection",
        step: "build-challenge",
        round: 1,
        attempt: 1,
        result: "rejected",
        basis: "ran",
        why: "repro script passed without throwing",
        evidence: { run: "pnpm test", files: ["src/ran-rej.ts"] },
        sha: "",
      },
      {
        type: "finding-check",
        workflow: "build",
        at: "2026-10-01T00:02:00Z",
        id: "C1-2",
        key: "src/read-rej.ts:20|HIGH|Read rejection",
        step: "build-challenge",
        round: 1,
        attempt: 1,
        result: "rejected",
        basis: "read",
        why: "caller validates before entry",
        evidence: { run: "read", files: ["src/read-rej.ts"] },
        sha: "",
      },
      {
        type: "finding-check",
        workflow: "build",
        at: "2026-10-01T00:03:00Z",
        id: "C1-3",
        key: "src/uns.ts:30|CRITICAL|Unsettled critical",
        step: "build-challenge",
        round: 1,
        attempt: 1,
        result: "unsettled",
        basis: "ran",
        why: "race could not be forced locally",
        evidence: { run: "pnpm test", files: ["src/uns.ts"] },
        sha: "",
      },
    ];
    const summary = buildSummary(
      input({
        rows: [started, row, ...checks],
        plans: [],
      }),
    );
    expect(summary.markdown).toMatch(/rejected/i);
    expect(summary.markdown).toContain("src/ran-rej.ts:10");
    expect(summary.markdown).toContain("src/read-rej.ts:20");
    expect(summary.markdown).toMatch(/read-based|read\b/i);
    expect(summary.markdown).toMatch(/unsettled/i);
    expect(summary.markdown).toContain("src/uns.ts:30");
    expect(summary.markdown).toMatch(/unmarkedConfidence|unmarked confidence/i);
  });

  it("floors raw PASS on missing/unreadable challengeFindings null and refuses to treat a floored later row as PASS", () => {
    const started = {
      type: "workflow-started",
      workflow: "build",
      at: "2026-10-01T00:00:00Z",
    };
    const missingRow = {
      ...finding,
      verdict: "PASS",
      challengeFindings: null,
    };
    const summaryMissing = buildSummary(input({ rows: [started, missingRow, verify] }));
    expect(summaryMissing.verdict).toBe("CONCERNS");

    const earlierNoSnap = {
      ...finding,
      attempt: 1,
      round: 1,
      verdict: "CONCERNS",
      challengeFindings: undefined,
    };
    const laterFlooredPass = {
      ...finding,
      attempt: 2,
      round: 2,
      verdict: "PASS",
      challengeFindings: [
        {
          id: "C2-1",
          key: "src/x.ts:10|HIGH|Unchecked bug",
          severity: "HIGH",
          location: "src/x.ts:10",
          title: "Unchecked bug",
          goal: "in",
          confidence: "possible",
          confidenceMarked: true,
        },
      ],
    };
    const verifiedTask = {
      ...task,
      title: "Unchecked bug",
      done: true,
      text: "- [x] **TASK 3:** Unchecked bug\n  **Severity:** HIGH · **Location:** `src/x.ts:10` · **Round:** 1\n",
    };
    const verifyDone = {
      type: "step-done",
      workflow: "build",
      step: "build-plan-verify",
      group: 2,
      verdict: "PASS",
      artifacts: [],
    };
    const resolved = challengeResolution(
      input({ rows: [started, earlierNoSnap, verifyDone, laterFlooredPass] }),
      earlierNoSnap,
      1,
      [verifiedTask],
    );
    expect(resolved).toBeUndefined();
  });

  it("resolves a round-1 CRITICAL finding confirmed and fixed by a verified round-2 task", () => {
    const started = {
      type: "workflow-started",
      workflow: "build",
      at: "2026-10-01T00:00:00Z",
    };
    const round1Row = {
      type: "step-done",
      workflow: "build",
      step: "build-challenge",
      verdict: "FAIL",
      round: 1,
      attempt: 1,
      at: "2026-10-01T00:01:00Z",
      artifacts: ["build-challenge-1.md"],
      challengeFindings: [
        {
          id: "C1-1",
          key: "src/x.ts:10|CRITICAL|Null dereference on empty payload",
          severity: "CRITICAL",
          location: "src/x.ts:10",
          title: "Null dereference on empty payload",
          goal: "in",
          confidence: "possible",
          confidenceMarked: true,
        },
      ],
    };
    const r1Rejected = {
      type: "finding-check",
      workflow: "build",
      at: "2026-10-01T00:02:00Z",
      id: "C1-1",
      key: "src/x.ts:10|CRITICAL|Null dereference on empty payload",
      step: "build-challenge",
      round: 1,
      attempt: 1,
      result: "rejected",
      basis: "ran",
      why: "guard held on round 1",
      evidence: { run: "pnpm test", files: ["src/x.ts"] },
      sha: "",
    };
    const round2Row = {
      type: "step-done",
      workflow: "build",
      step: "build-challenge",
      verdict: "FAIL",
      round: 2,
      attempt: 2,
      at: "2026-10-01T00:03:00Z",
      artifacts: [],
      challengeFindings: [
        {
          id: "C1-1",
          key: "src/x.ts:10|CRITICAL|Null dereference on empty payload",
          severity: "CRITICAL",
          location: "src/x.ts:10",
          title: "Null dereference on empty payload",
          goal: "in",
          confidence: "possible",
          confidenceMarked: true,
          prior: "C1-1",
        },
      ],
    };
    const r2Confirmed = {
      type: "finding-check",
      workflow: "build",
      at: "2026-10-01T00:04:00Z",
      id: "C1-1",
      key: "src/x.ts:10|CRITICAL|Null dereference on empty payload",
      step: "build-challenge",
      round: 2,
      attempt: 2,
      result: "confirmed",
      basis: "ran",
      why: "reproduced after round-1 edits",
      evidence: { run: "pnpm test", files: ["src/x.ts"] },
      sha: "",
    };
    const verifyDone = {
      type: "step-done",
      workflow: "build",
      step: "build-plan-verify",
      group: 2,
      verdict: "PASS",
      artifacts: ["verify.md"],
    };
    const round2Task = {
      ...task,
      title: "Null dereference on empty payload",
      done: true,
      text: "- [x] **TASK 3:** Null dereference on empty payload\n  **Severity:** CRITICAL · **Location:** `src/x.ts:10` · **Round:** 2\n",
    };
    const resolved = challengeResolution(
      input({
        rows: [started, round1Row, r1Rejected, round2Row, r2Confirmed, verifyDone],
        read: (p) => (p === "verify.md" ? "Verdict: PASS\nTasks: 3\n<!-- verdict:end -->\n" : null),
      }),
      round1Row,
      1,
      [round2Task],
    );
    expect(resolved?.failures).toEqual([]);
    expect(resolved?.concerns).toEqual([]);
    expect(resolved?.resolved).toEqual([
      "build-challenge round 1: CRITICAL src/x.ts:10, resolved by build-plan-verify (group 2, task 3)",
    ]);
  });
});
