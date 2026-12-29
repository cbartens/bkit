import { spawnSync } from "node:child_process";
import * as fs from "node:fs";
import * as os from "node:os";
import * as path from "node:path";

import { afterEach, describe, expect, it } from "vitest";

import type { StatusRow } from "../../ledgers/status";
import { CommandError } from "../lib";
import { parsePlanBlocks } from "./plan-blocks";
import {
  assignFindingIds,
  checkStaleEvidence,
  deriveFindingStatuses,
  EXIT_OLD_FORMAT,
  findingKey,
  matchRoundFindings,
  mergeFindings,
  mergeSectionFindings,
  metaFields,
  normalizeEvidenceFile,
  orderReportPaths,
  parseFindings,
  parseSectionFindings,
  reviewSectionText,
  reviewVerdict,
  snapshotFindings,
  type FindingCheckRow,
  type SnapshotFinding,
} from "./review-findings";

const dirs: string[] = [];
afterEach(() => {
  for (const d of dirs.splice(0)) fs.rmSync(d, { recursive: true, force: true });
});

function makeTempDir(prefix: string): string {
  const dir = fs.realpathSync(fs.mkdtempSync(path.join(os.tmpdir(), prefix)));
  dirs.push(dir);
  return dir;
}

function initGitRepo(): { dir: string; env: NodeJS.ProcessEnv; initialSha: string } {
  const dir = makeTempDir("bkit-review-findings-git-");
  const env: NodeJS.ProcessEnv = {
    ...process.env,
    GIT_AUTHOR_NAME: "test",
    GIT_AUTHOR_EMAIL: "test@example.com",
    GIT_COMMITTER_NAME: "test",
    GIT_COMMITTER_EMAIL: "test@example.com",
  };
  const runGit = (...args: string[]) => {
    const res = spawnSync("git", args, { cwd: dir, env, encoding: "utf-8" });
    if (res.status !== 0) {
      throw new Error(`git ${args.join(" ")} failed: ${res.stderr}`);
    }
    return res.stdout.trim();
  };
  runGit("init", "-q", "-b", "main");
  runGit("config", "commit.gpgsign", "false");
  fs.mkdirSync(path.join(dir, "src"), { recursive: true });
  fs.writeFileSync(path.join(dir, "src/a.ts"), "export const a = 1;\n");
  fs.writeFileSync(path.join(dir, "src/b.ts"), "export const b = 2;\n");
  runGit("add", "src/a.ts", "src/b.ts");
  runGit("commit", "-q", "-m", "init");
  const initialSha = runGit("rev-parse", "HEAD");
  return { dir, env, initialSha };
}

function challengeReport(blocks: string[], verdict = "CONCERNS", failures = blocks.length): string {
  return [
    `Verdict: ${verdict}`,
    `Failures: ${failures}`,
    "",
    "<!-- verdict:end -->",
    "",
    "# Build Challenge",
    "",
    "## Findings Log",
    "",
    ...blocks,
    "",
  ].join("\n");
}

function findingBlock(opts: {
  task: number;
  title: string;
  severity: "CRITICAL" | "HIGH" | "MEDIUM" | "LOW";
  location: string;
  fixable?: boolean;
  goal?: "in" | "out" | "unnamed-attacker";
  confidence?: string;
  evidence?: string;
  prior?: string;
  firstLineSuffix?: string;
}): string {
  const metaParts = [
    `**Severity:** ${opts.severity}`,
    `**Fixable:** ${opts.fixable ?? true}`,
    `**Location:** \`${opts.location}\``,
  ];
  if (opts.goal !== undefined) metaParts.push(`**Goal:** ${opts.goal}`);
  if (opts.confidence !== undefined) metaParts.push(`**Confidence:** ${opts.confidence}`);
  const lines = [
    `<!-- bkit:task ${opts.task} start -->`,
    `- [ ] **TASK ${opts.task}:** ${opts.title}${opts.firstLineSuffix ? ` ${opts.firstLineSuffix}` : ""}`,
    `  ${metaParts.join(" · ")}`,
  ];
  if (opts.evidence !== undefined) lines.push(`  - **Evidence:** ${opts.evidence}`);
  if (opts.prior !== undefined) lines.push(`  - **Prior:** ${opts.prior}`);
  lines.push(
    "  - **DONE WHEN:** behaviour is fixed and verified",
    "  - **TEST FIRST:**",
    `    - \`src/a.test.ts\` \`checks task ${opts.task}\` fails before fix`,
    `<!-- bkit:task ${opts.task} end -->`,
  );
  return lines.join("\n");
}

function captureCommandError(fn: () => unknown): CommandError | null {
  try {
    fn();
    return null;
  } catch (err) {
    return err instanceof CommandError ? err : null;
  }
}

function makeSnapshot(opts: {
  id: string;
  severity: "CRITICAL" | "HIGH" | "MEDIUM" | "LOW";
  location: string;
  title: string;
  confidence: "proven" | "likely" | "possible";
  goal?: "in" | "out";
  confidenceMarked?: boolean;
  prior?: string;
}): SnapshotFinding {
  return {
    id: opts.id,
    key: findingKey(opts.location, opts.severity, opts.title),
    severity: opts.severity,
    location: opts.location,
    title: opts.title,
    goal: opts.goal ?? (opts.severity === "CRITICAL" || opts.severity === "HIGH" ? "in" : "in"),
    confidence: opts.confidence,
    confidenceMarked: opts.confidenceMarked ?? true,
    ...(opts.prior !== undefined ? { prior: opts.prior } : {}),
  };
}

function makeCheckRow(
  overrides: Partial<FindingCheckRow> & Pick<FindingCheckRow, "id" | "key" | "result">,
): FindingCheckRow {
  return {
    type: "finding-check",
    workflow: "build",
    at: "2026-12-14T10:00:00Z",
    step: "build-challenge",
    round: 1,
    attempt: 1,
    basis: "ran",
    why: "reproduced locally",
    evidence: { run: "pnpm bkit:test:file src/a.test.ts", files: ["src/a.ts"] },
    sha: "a".repeat(40),
    ...overrides,
  };
}

describe("review-findings Task 1: parsing, merging, ids, and legacy snapshots", () => {
  it("parses Confidence, Evidence, and Prior and refuses out-of-set confidence with exit 22", () => {
    const cwd = makeTempDir("bkit-rf-parse-");
    const valid = challengeReport([
      findingBlock({
        task: 1,
        title: "SQL injection in query builder",
        severity: "CRITICAL",
        location: "src/db.ts:42",
        confidence: "  PROVEN  ",
        evidence: "`src/db.test.ts` fails on unescaped input",
        prior: "C1-1",
      }),
      findingBlock({
        task: 2,
        title: "Missing null guard on token",
        severity: "HIGH",
        location: "src/auth.ts:18",
        confidence: "Proven",
      }),
      findingBlock({
        task: 3,
        title: "Possible race on cache eviction",
        severity: "HIGH",
        location: "src/cache.ts:90",
        confidence: " PoSsIbLe ",
      }),
    ]);

    const parsed = parseFindings(valid, "build-challenge-1.md", cwd);
    expect(parsed).toHaveLength(3);
    expect(parsed[0]).toMatchObject({
      confidence: "proven",
      confidenceMarked: true,
      evidence: "`src/db.test.ts` fails on unescaped input",
      prior: "C1-1",
    });
    // `proven` without `**Evidence:**` degrades to `likely`.
    expect(parsed[1]).toMatchObject({
      confidence: "likely",
      confidenceMarked: true,
    });
    expect(parsed[2]).toMatchObject({
      confidence: "possible",
      confidenceMarked: true,
    });

    const invalid = challengeReport([
      findingBlock({
        task: 1,
        title: "Bogus confidence word",
        severity: "HIGH",
        location: "src/a.ts:10",
        confidence: "certain",
      }),
    ]);
    const err = captureCommandError(() => parseFindings(invalid, "build-challenge-1.md", cwd));
    expect(err).not.toBeNull();
    expect(err?.code).toBe(EXIT_OLD_FORMAT);
    expect(err?.code).toBe(22);
  });

  it("reads Confidence, Evidence, and Prior from first line, prefers own-line values, and keeps key unchanged", () => {
    const cwd = makeTempDir("bkit-rf-firstline-");
    const firstLineOnly = challengeReport([
      findingBlock({
        task: 1,
        title: "Race in session store",
        severity: "HIGH",
        location: "src/session.ts:24",
        firstLineSuffix:
          "**Confidence:** possible · **Evidence:** `src/session.ts:24` · **Prior:** C1-2",
      }),
    ]);
    const bothLines = challengeReport([
      findingBlock({
        task: 1,
        title: "Race in session store",
        severity: "HIGH",
        location: "src/session.ts:24",
        confidence: "proven",
        evidence: "`src/session.test.ts` reproduces lock contention",
        prior: "C1-7",
        firstLineSuffix:
          "**Confidence:** possible · **Evidence:** `src/session.ts:24` · **Prior:** C1-2",
      }),
    ]);

    const [fromFirst] = parseFindings(firstLineOnly, "build-challenge-1.md", cwd);
    const [fromBoth] = parseFindings(bothLines, "build-challenge-1.md", cwd);

    expect(fromFirst.title).toBe("Race in session store");
    expect(fromFirst.confidence).toBe("possible");
    expect(fromFirst.evidence).toBe("`src/session.ts:24`");
    expect(fromFirst.prior).toBe("C1-2");

    // Own-line fields win over first-line fields, and title/key match identically.
    expect(fromBoth.title).toBe("Race in session store");
    expect(fromBoth.confidence).toBe("proven");
    expect(fromBoth.evidence).toBe("`src/session.test.ts` reproduces lock contention");
    expect(fromBoth.prior).toBe("C1-7");
    expect(findingKey(fromFirst.location, fromFirst.severity, fromFirst.title)).toBe(
      findingKey(fromBoth.location, fromBoth.severity, fromBoth.title),
    );
    expect(findingKey(fromFirst.location, fromFirst.severity, fromFirst.title)).toBe(
      findingKey("src/session.ts:24", "HIGH", "Race in session store"),
    );
  });

  it("counts absent confidence as likely and unmarkedConfidence and warns when all findings lack confidence", () => {
    const cwd = makeTempDir("bkit-rf-unmarked-");
    const allUnmarked = challengeReport([
      findingBlock({
        task: 1,
        title: "Missing input validation",
        severity: "HIGH",
        location: "src/api.ts:12",
      }),
      findingBlock({
        task: 2,
        title: "Unused error branch",
        severity: "MEDIUM",
        location: "src/api.ts:30",
      }),
    ]);
    const warnings: string[] = [];
    const parsedAll = parseFindings(allUnmarked, "build-challenge-1.md", cwd, (msg) =>
      warnings.push(msg),
    );

    expect(parsedAll.map((f) => f.confidence)).toEqual(["likely", "likely"]);
    expect(parsedAll.map((f) => f.confidenceMarked)).toEqual([false, false]);
    expect(warnings.length).toBeGreaterThan(0);

    const mergedAll = mergeFindings([parsedAll], new Set());
    expect(mergedAll.unmarkedConfidence).toBe(2);

    const mixed = challengeReport([
      findingBlock({
        task: 1,
        title: "Marked finding",
        severity: "HIGH",
        location: "src/api.ts:12",
        confidence: "likely",
      }),
      findingBlock({
        task: 2,
        title: "Unmarked finding",
        severity: "MEDIUM",
        location: "src/api.ts:30",
      }),
    ]);
    const mixedWarnings: string[] = [];
    const parsedMixed = parseFindings(mixed, "build-challenge-2.md", cwd, (msg) =>
      mixedWarnings.push(msg),
    );
    expect(mixedWarnings).toHaveLength(0);
    expect(mergeFindings([parsedMixed], new Set()).unmarkedConfidence).toBe(1);
  });

  it("keeps stronger confidence on same-key merge and reports matchedBySeverity pairs", () => {
    const cwd = makeTempDir("bkit-rf-merge-");
    const r1 = parseFindings(
      challengeReport([
        findingBlock({
          task: 1,
          title: "Unescaped shell argument",
          severity: "HIGH",
          location: "src/exec.ts:15",
          confidence: "possible",
        }),
        findingBlock({
          task: 2,
          title: "Token leak in error message",
          severity: "CRITICAL",
          location: "src/log.ts:40",
          confidence: "likely",
        }),
      ]),
      "build-challenge-1.md",
      cwd,
    );
    const r2 = parseFindings(
      challengeReport([
        findingBlock({
          task: 1,
          title: "Unescaped shell argument",
          severity: "HIGH",
          location: "src/exec.ts:15",
          confidence: "proven",
          evidence: "`src/exec.test.ts` fails on semicolon",
        }),
        findingBlock({
          task: 2,
          title: "Token leak in error message",
          severity: "HIGH",
          location: "src/log.ts:40",
          confidence: "possible",
        }),
      ]),
      "build-challenge-2.md",
      cwd,
    );

    const merged = mergeFindings([r1, r2], new Set());
    expect(merged.findings).toHaveLength(3);
    const sameKey = merged.findings.find((f) => f.location === "src/exec.ts:15");
    expect(sameKey?.confidence).toBe("proven");
    expect(sameKey?.evidence).toBe("`src/exec.test.ts` fails on semicolon");

    // Two findings differing only in severity stay two findings and are reported in matchedBySeverity.
    const sevPair = merged.findings.filter((f) => f.location === "src/log.ts:40");
    expect(sevPair.map((f) => f.severity)).toEqual(["CRITICAL", "HIGH"]);
    expect(merged.matchedBySeverity).toHaveLength(1);
  });

  it("assigns S-round-n ids in deterministic merge order and preserves cited Prior id", () => {
    const cwd = makeTempDir("bkit-rf-ids-");
    expect(orderReportPaths(["logs/build-challenge-2.md", "logs/build-challenge-1.md"])).toEqual([
      "logs/build-challenge-1.md",
      "logs/build-challenge-2.md",
    ]);

    const r1 = parseFindings(
      challengeReport([
        findingBlock({
          task: 1,
          title: "First finding",
          severity: "HIGH",
          location: "src/a.ts:10",
          confidence: "likely",
        }),
      ]),
      "build-challenge-1.md",
      cwd,
    );
    const r2 = parseFindings(
      challengeReport([
        findingBlock({
          task: 1,
          title: "Second finding",
          severity: "MEDIUM",
          location: "src/b.ts:20",
          confidence: "likely",
          prior: "C1-4",
        }),
        findingBlock({
          task: 2,
          title: "Unknown prior finding",
          severity: "MEDIUM",
          location: "src/c.ts:30",
          confidence: "likely",
          prior: "C1-99",
        }),
      ]),
      "build-challenge-2.md",
      cwd,
    );

    const merged = mergeFindings([r1, r2], new Set());
    const assigned = assignFindingIds(merged.findings, {
      prefix: "C",
      round: 2,
      priorIds: new Set(["C1-4"]),
    });

    expect(assigned.findings.map((f) => f.id)).toEqual(["C2-1", "C1-4", "C2-3"]);
    expect(assigned.unknownPrior).toBe(1);
  });

  it("reads legacy snapshot entries without id or confidence as likely with position id", () => {
    const legacy = [
      {
        severity: "HIGH",
        location: "src/legacy.ts:12",
        title: "Legacy finding",
        extraUnknownField: "ignored",
      },
      {
        severity: "MEDIUM",
        location: "src/legacy.ts:34",
        title: "Second legacy finding",
        goal: "out",
      },
    ];

    const parsed = snapshotFindings(legacy, { prefix: "C", round: 1 });
    expect(parsed).toHaveLength(2);
    expect(parsed?.[0]).toMatchObject({
      id: "C1-1",
      key: findingKey("src/legacy.ts:12", "HIGH", "Legacy finding"),
      severity: "HIGH",
      location: "src/legacy.ts:12",
      title: "Legacy finding",
      goal: "in",
      confidence: "likely",
      confidenceMarked: false,
    });
    expect(parsed?.[1]).toMatchObject({
      id: "C1-2",
      key: findingKey("src/legacy.ts:34", "MEDIUM", "Second legacy finding"),
      goal: "out",
      confidence: "likely",
      confidenceMarked: false,
    });
    expect(Object.keys(parsed![0])).not.toContain("extraUnknownField");
  });
});

describe("review-findings Task 2: status derivation, binding, red-test join, match, staleness, budget, and verdict floor", () => {
  it("derives needs-validation for possible HIGH or CRITICAL regardless of goal mark and leaves MEDIUM or LOW open", () => {
    const findings: SnapshotFinding[] = [
      makeSnapshot({
        id: "C1-1",
        severity: "CRITICAL",
        location: "src/a.ts:10",
        title: "Critical suspicion",
        confidence: "possible",
        goal: "out",
      }),
      makeSnapshot({
        id: "C1-2",
        severity: "HIGH",
        location: "src/a.ts:20",
        title: "High suspicion",
        confidence: "possible",
        goal: "in",
      }),
      makeSnapshot({
        id: "C1-3",
        severity: "HIGH",
        location: "src/a.ts:30",
        title: "High likely",
        confidence: "likely",
      }),
      makeSnapshot({
        id: "C1-4",
        severity: "MEDIUM",
        location: "src/a.ts:40",
        title: "Medium suspicion",
        confidence: "possible",
      }),
      makeSnapshot({
        id: "C1-5",
        severity: "LOW",
        location: "src/a.ts:50",
        title: "Low suspicion",
        confidence: "possible",
      }),
    ];

    const rows: StatusRow[] = [
      { type: "workflow-started", workflow: "build", at: "2026-12-14T10:00:00Z" },
    ];
    const derived = deriveFindingStatuses({
      findings,
      rows,
      workflow: "build",
      step: "build-challenge",
      round: 1,
    });

    expect(derived.findings.map((f) => [f.id, f.status])).toEqual([
      ["C1-1", "needs-validation"],
      ["C1-2", "needs-validation"],
      ["C1-3", "open"],
      ["C1-4", "open"],
      ["C1-5", "open"],
    ]);
  });

  it("binds finding-check rows by active run, id, and key, deduplicates union-merged rows, settles severity pairs, and handles renumbering", () => {
    const f1 = makeSnapshot({
      id: "C1-1",
      severity: "CRITICAL",
      location: "src/a.ts:10",
      title: "Shared flaw",
      confidence: "possible",
    });
    const f2 = makeSnapshot({
      id: "C1-2",
      severity: "HIGH",
      location: "src/a.ts:10",
      title: "Shared flaw",
      confidence: "possible",
    });
    const f3 = makeSnapshot({
      id: "C1-3",
      severity: "HIGH",
      location: "src/b.ts:20",
      title: "Renumbered finding",
      confidence: "possible",
    });
    const f4 = makeSnapshot({
      id: "C1-4",
      severity: "HIGH",
      location: "src/c.ts:30",
      title: "Key changed finding",
      confidence: "possible",
    });

    const dupCheck = makeCheckRow({
      id: "C1-1",
      key: f1.key,
      result: "rejected",
      basis: "read",
      why: "guard already handles null",
    });
    const rows: StatusRow[] = [
      // Prior run: must not bleed into active run.
      { type: "workflow-started", workflow: "build", at: "2026-12-13T09:00:00Z" },
      makeCheckRow({ id: "C1-4", key: f4.key, result: "confirmed", at: "2026-12-13T09:05:00Z" }),
      // Active run:
      { type: "workflow-started", workflow: "build", at: "2026-12-14T10:00:00Z" },
      // Duplicate union-merged check rows for C1-1: should deduplicate and count once against budget.
      dupCheck,
      { ...dupCheck },
      // Renumbered finding: old id C1-9, same key as f3 -> keeps check by key.
      makeCheckRow({ id: "C1-9", key: f3.key, result: "confirmed", at: "2026-12-14T10:02:00Z" }),
      // Mismatched key for C1-4 -> ignored and logged.
      makeCheckRow({
        id: "C1-4",
        key: findingKey("src/c.ts:30", "HIGH", "Different title"),
        result: "rejected",
        at: "2026-12-14T10:03:00Z",
      }),
    ];

    const warnings: string[] = [];
    const derived = deriveFindingStatuses({
      findings: [f1, f2, f3, f4],
      rows,
      workflow: "build",
      step: "build-challenge",
      round: 1,
      warn: (m) => warnings.push(m),
    });

    expect(derived.findings.map((f) => [f.id, f.status])).toEqual([
      ["C1-1", "rejected"],
      // Severity pair C1-2 settled by C1-1's check.
      ["C1-2", "rejected"],
      // Renumbered finding kept its check via key.
      ["C1-3", "confirmed"],
      // Prior-run check ignored and mismatched-key check ignored -> still needs-validation.
      ["C1-4", "needs-validation"],
    ]);
    expect(derived.checksUsed).toBe(2);
    const warningText = warnings.join("\n");
    expect(warningText).toContain("[bkit-review]");
    expect(warningText).toContain("C1-4");
  });

  it("confirms unsettled finding when its planned test joined via PlanTaskBlock records red or red-not-loaded in build-tests-red", () => {
    const fRed = makeSnapshot({
      id: "C1-1",
      severity: "HIGH",
      location: "src/a.ts:10",
      title: "Null dereference on empty payload",
      confidence: "possible",
    });
    const fNotLoaded = makeSnapshot({
      id: "C1-2",
      severity: "HIGH",
      location: "src/b.ts:20",
      title: "Missing module export",
      confidence: "possible",
    });
    const fPassedAccepted = makeSnapshot({
      id: "C1-3",
      severity: "HIGH",
      location: "src/c.ts:30",
      title: "Still unsettled after passed-accepted",
      confidence: "possible",
    });

    const planText = [
      "<!-- bkit:group 2 start -->",
      "### TASK GROUP 2: Challenge Fixes (Round 1)",
      findingBlock({
        task: 10,
        title: fRed.title,
        severity: "HIGH",
        location: fRed.location,
      }),
      findingBlock({
        task: 11,
        title: fNotLoaded.title,
        severity: "HIGH",
        location: fNotLoaded.location,
      }),
      findingBlock({
        task: 12,
        title: fPassedAccepted.title,
        severity: "HIGH",
        location: fPassedAccepted.location,
      }),
      "<!-- bkit:group 2 end -->",
    ].join("\n");
    const planTasks = parsePlanBlocks(planText).tasks;

    const rows: StatusRow[] = [
      { type: "workflow-started", workflow: "build", at: "2026-12-14T10:00:00Z" },
      makeCheckRow({ id: "C1-1", key: fRed.key, result: "unsettled" }),
      makeCheckRow({ id: "C1-2", key: fNotLoaded.key, result: "unsettled" }),
      makeCheckRow({ id: "C1-3", key: fPassedAccepted.key, result: "unsettled" }),
      {
        type: "step-done",
        workflow: "build",
        step: "build-tests-red",
        group: 2,
        at: "2026-12-14T10:10:00Z",
        tests: [
          {
            task: 10,
            test: "src/a.test.ts",
            testName: "checks task 10",
            state: "red",
            blob: "abc",
          },
          {
            task: 11,
            test: "src/b.test.ts",
            testName: "checks task 11",
            state: "red-not-loaded",
            blob: "def",
          },
          {
            task: 12,
            test: "src/c.test.ts",
            testName: "checks task 12",
            state: "passed-accepted",
            blob: "ghi",
          },
        ],
      },
    ];

    const derived = deriveFindingStatuses({
      findings: [fRed, fNotLoaded, fPassedAccepted],
      rows,
      workflow: "build",
      step: "build-challenge",
      round: 1,
      planTasks,
    });

    expect(derived.findings[0]).toMatchObject({
      id: "C1-1",
      status: "confirmed",
      statusBasis: "red-test",
    });
    expect(derived.findings[1]).toMatchObject({
      id: "C1-2",
      status: "confirmed",
      statusBasis: "red-test",
    });
    // passed-accepted or updated never confirms an unsettled finding.
    expect(derived.findings[2]?.status).not.toBe("confirmed");
    expect(derived.findings[2]?.unsettled).toBe(true);
  });

  it("derives round-2 match with cited and key as cameBack and text-only matches as matchedByText", () => {
    const prior: SnapshotFinding[] = [
      makeSnapshot({
        id: "C1-1",
        severity: "HIGH",
        location: "src/a.ts:10",
        title: "Missing timeout guard",
        confidence: "likely",
      }),
      makeSnapshot({
        id: "C1-2",
        severity: "MEDIUM",
        location: "src/b.ts:20",
        title: "Unbounded retry loop",
        confidence: "likely",
      }),
      makeSnapshot({
        id: "C1-3",
        severity: "HIGH",
        location: "src/c.ts:30",
        title: "Stale cache entry",
        confidence: "likely",
      }),
    ];

    const current: SnapshotFinding[] = [
      // Cited via Prior id (even though line shifted).
      makeSnapshot({
        id: "C1-1",
        severity: "HIGH",
        location: "src/a.ts:15",
        title: "Missing timeout guard",
        confidence: "likely",
        prior: "C1-1",
      }),
      // Exact key match (no Prior).
      makeSnapshot({
        id: "C2-2",
        severity: "MEDIUM",
        location: "src/b.ts:20",
        title: "Unbounded retry loop",
        confidence: "likely",
      }),
      // Text-only match: same file and normalised title, shifted line and changed severity.
      makeSnapshot({
        id: "C2-3",
        severity: "MEDIUM",
        location: "src/c.ts:44",
        title: "Stale   cache entry",
        confidence: "likely",
      }),
      // Brand new finding.
      makeSnapshot({
        id: "C2-4",
        severity: "HIGH",
        location: "src/d.ts:5",
        title: "Unhandled rejection",
        confidence: "likely",
      }),
    ];

    const result = matchRoundFindings(current, prior);
    expect(result.findings.map((f) => [f.id, f.match])).toEqual([
      ["C1-1", "cited"],
      ["C2-2", "key"],
      ["C2-3", "text"],
      ["C2-4", "new"],
    ]);
    expect(result.cameBack).toBe(2);
    expect(result.matchedByText).toBe(1);
    expect(result.newCount).toBe(1);
  });

  it("resets checked findings to stale when working-tree git diff touches normalised evidence.files and fails safe on diff error", () => {
    const { dir, initialSha } = initGitRepo();
    // Uncommitted working-tree edit to src/a.ts (not committed).
    fs.writeFileSync(path.join(dir, "src/a.ts"), "export const a = 999;\n");

    const checkA = makeCheckRow({
      id: "C1-1",
      key: findingKey("src/a.ts:1", "HIGH", "A"),
      result: "rejected",
      sha: initialSha,
      // Non-normalised path with ./ and :line suffix must still match src/a.ts.
      evidence: { run: "read", files: ["./src/a.ts:1"] },
    });
    const checkB = makeCheckRow({
      id: "C1-2",
      key: findingKey("src/b.ts:1", "HIGH", "B"),
      result: "rejected",
      sha: initialSha,
      evidence: { run: "read", files: ["src/b.ts"] },
    });

    const stale = checkStaleEvidence([checkA, checkB], dir);
    expect(stale.staleIds.has("C1-1")).toBe(true);
    expect(stale.staleIds.has("C1-2")).toBe(false);
    expect(stale.staleFiles).toEqual(["src/a.ts"]);

    // Invalid sha -> git diff fails -> fail safe: all checked findings treated as stale + warning.
    const warnings: string[] = [];
    const failed = checkStaleEvidence(
      [
        { ...checkA, sha: "0".repeat(40) },
        { ...checkB, sha: "0".repeat(40) },
      ],
      dir,
      (m) => warnings.push(m),
    );
    expect(failed.staleFiles).toEqual(["src/a.ts", "src/b.ts"]);
    expect(failed.staleIds.has("C1-1")).toBe(true);
    expect(failed.staleIds.has("C1-2")).toBe(true);
    expect(warnings.some((w) => w.includes("[bkit-review]"))).toBe(true);
  });

  it("enforces maxPerGroup check budget in severity-then-report order and counts overBudget as unsettled", () => {
    const findings: SnapshotFinding[] = [
      makeSnapshot({
        id: "C1-1",
        severity: "HIGH",
        location: "src/a.ts:1",
        title: "High 1",
        confidence: "possible",
      }),
      makeSnapshot({
        id: "C1-2",
        severity: "CRITICAL",
        location: "src/a.ts:2",
        title: "Critical 1",
        confidence: "possible",
      }),
      makeSnapshot({
        id: "C1-3",
        severity: "HIGH",
        location: "src/a.ts:3",
        title: "High 2",
        confidence: "possible",
      }),
    ];
    const rows: StatusRow[] = [
      { type: "workflow-started", workflow: "build", at: "2026-12-14T10:00:00Z" },
      makeCheckRow({ id: "C1-2", key: findings[1].key, result: "confirmed" }),
      makeCheckRow({ id: "C1-1", key: findings[0].key, result: "confirmed" }),
    ];

    const derived = deriveFindingStatuses({
      findings,
      rows,
      workflow: "build",
      step: "build-challenge",
      round: 1,
      maxChecksPerRound: 2,
    });

    expect(derived.checksUsed).toBe(2);
    expect(derived.overBudget).toBe(1);
    const excess = derived.findings.find((f) => f.id === "C1-3");
    expect(excess?.overBudget).toBe(true);
    expect(excess?.unsettled).toBe(true);
  });

  it("derives floored reviewVerdict below PASS on needs-validation, unsettled High or Critical, or spent budget", () => {
    const rows: StatusRow[] = [
      { type: "workflow-started", workflow: "build", at: "2026-12-14T10:00:00Z" },
    ];
    const needsVal = deriveFindingStatuses({
      findings: [
        makeSnapshot({
          id: "C1-1",
          severity: "HIGH",
          location: "src/a.ts:1",
          title: "Unchecked high",
          confidence: "possible",
        }),
      ],
      rows,
      workflow: "build",
      step: "build-challenge",
      round: 1,
    });
    expect(reviewVerdict({ headerVerdict: "PASS", derived: needsVal.findings })).toBe("CONCERNS");

    const criticalNeedsVal = deriveFindingStatuses({
      findings: [
        makeSnapshot({
          id: "C1-1",
          severity: "CRITICAL",
          location: "src/a.ts:1",
          title: "Unchecked critical",
          confidence: "possible",
        }),
      ],
      rows,
      workflow: "build",
      step: "build-challenge",
      round: 1,
    });
    expect(reviewVerdict({ headerVerdict: "PASS", derived: criticalNeedsVal.findings })).toBe(
      "FAIL",
    );

    const fUnsettled = makeSnapshot({
      id: "C1-2",
      severity: "HIGH",
      location: "src/b.ts:2",
      title: "Unsettled high",
      confidence: "possible",
    });
    const unsettled = deriveFindingStatuses({
      findings: [fUnsettled],
      rows: [...rows, makeCheckRow({ id: "C1-2", key: fUnsettled.key, result: "unsettled" })],
      workflow: "build",
      step: "build-challenge",
      round: 1,
    });
    expect(reviewVerdict({ headerVerdict: "PASS", derived: unsettled.findings })).toBe("CONCERNS");

    // All rejected -> clean PASS.
    const rejected = deriveFindingStatuses({
      findings: [fUnsettled],
      rows: [
        ...rows,
        makeCheckRow({ id: "C1-2", key: fUnsettled.key, result: "rejected", basis: "read" }),
      ],
      workflow: "build",
      step: "build-challenge",
      round: 1,
    });
    expect(reviewVerdict({ headerVerdict: "PASS", derived: rejected.findings })).toBe("PASS");

    // Spent budget with open finding -> never PASS.
    const openLow = deriveFindingStatuses({
      findings: [
        makeSnapshot({
          id: "C1-3",
          severity: "MEDIUM",
          location: "src/c.ts:3",
          title: "Open medium",
          confidence: "likely",
        }),
      ],
      rows,
      workflow: "build",
      step: "build-challenge",
      round: 1,
    });
    expect(
      reviewVerdict({ headerVerdict: "PASS", derived: openLow.findings, budgetSpent: true }),
    ).toBe("CONCERNS");
  });

  it("keeps check by key when renumbering places a new finding at the check row's old id", () => {
    const newAtOldId = makeSnapshot({
      id: "C1-1",
      severity: "HIGH",
      location: "src/new.ts:5",
      title: "Newly inserted finding",
      confidence: "possible",
    });
    const movedFinding = makeSnapshot({
      id: "C1-2",
      severity: "HIGH",
      location: "src/old.ts:10",
      title: "Previously C1-1 finding",
      confidence: "possible",
    });

    const rows: StatusRow[] = [
      { type: "workflow-started", workflow: "build", at: "2026-12-14T10:00:00Z" },
      makeCheckRow({
        id: "C1-1",
        key: movedFinding.key,
        result: "confirmed",
        at: "2026-12-14T10:02:00Z",
      }),
    ];

    const warnings: string[] = [];
    const derived = deriveFindingStatuses({
      findings: [newAtOldId, movedFinding],
      rows,
      workflow: "build",
      step: "build-challenge",
      round: 1,
      warn: (m) => warnings.push(m),
    });

    expect(derived.findings.map((f) => [f.id, f.status])).toEqual([
      ["C1-1", "needs-validation"],
      ["C1-2", "confirmed"],
    ]);
    expect(derived.checksUsed).toBe(1);
    expect(warnings).toHaveLength(0);
  });

  it("normalizeEvidenceFile returns empty string for blank or dot inputs and strips line-range suffixes", () => {
    expect(normalizeEvidenceFile("")).toBe("");
    expect(normalizeEvidenceFile("   ")).toBe("");
    expect(normalizeEvidenceFile("``")).toBe("");
    expect(normalizeEvidenceFile("`.`")).toBe("");
    expect(normalizeEvidenceFile(".")).toBe("");
    expect(normalizeEvidenceFile("./")).toBe("");
    expect(normalizeEvidenceFile("/repo/root", "/repo/root")).toBe("");
    expect(normalizeEvidenceFile("src/a.ts:10-20")).toBe("src/a.ts");
    expect(normalizeEvidenceFile("`./src/a.ts:10-20`")).toBe("src/a.ts");
    expect(normalizeEvidenceFile("src/a.ts:10:5")).toBe("src/a.ts");
    expect(normalizeEvidenceFile("/repo/root/src/a.ts:10-20", "/repo/root")).toBe("src/a.ts");
  });

  it("checkStaleEvidence marks empty sha stale, returns evidence files on diff failure, and matches modified Unicode paths", () => {
    const { dir } = initGitRepo();
    const env: NodeJS.ProcessEnv = {
      ...process.env,
      GIT_AUTHOR_NAME: "test",
      GIT_AUTHOR_EMAIL: "test@example.com",
      GIT_COMMITTER_NAME: "test",
      GIT_COMMITTER_EMAIL: "test@example.com",
    };
    const unicodeRel = "src/日本語.ts";
    fs.writeFileSync(path.join(dir, unicodeRel), "export const jp = 1;\n");
    const addRes = spawnSync("git", ["add", unicodeRel], { cwd: dir, env, encoding: "utf-8" });
    expect(addRes.status).toBe(0);
    const commitRes = spawnSync("git", ["commit", "-q", "-m", "add unicode file"], {
      cwd: dir,
      env,
      encoding: "utf-8",
    });
    expect(commitRes.status).toBe(0);
    const unicodeSha = spawnSync("git", ["rev-parse", "HEAD"], {
      cwd: dir,
      env,
      encoding: "utf-8",
    }).stdout.trim();

    // 1. Empty sha is treated as stale with [bkit-review] warning and evidence files returned.
    const emptyWarnings: string[] = [];
    const emptyRes = checkStaleEvidence(
      [
        makeCheckRow({
          id: "C1-1",
          key: findingKey("src/a.ts:1", "HIGH", "Empty sha finding"),
          result: "rejected",
          sha: "",
          evidence: { run: "read", files: ["src/a.ts"] },
        }),
      ],
      dir,
      (m) => emptyWarnings.push(m),
    );
    expect(emptyRes.staleIds.has("C1-1")).toBe(true);
    expect(emptyRes.staleFiles).toEqual(["src/a.ts"]);
    expect(emptyWarnings.some((w) => w.includes("[bkit-review]"))).toBe(true);

    // 2. git diff failure returns all checked rows' normalized evidence files in staleFiles.
    const failWarnings: string[] = [];
    const failRes = checkStaleEvidence(
      [
        makeCheckRow({
          id: "C1-2",
          key: findingKey("src/a.ts:2", "HIGH", "Diff fail finding"),
          result: "rejected",
          sha: "0".repeat(40),
          evidence: { run: "read", files: ["./src/a.ts:10", "src/b.ts"] },
        }),
      ],
      dir,
      (m) => failWarnings.push(m),
    );
    expect(failRes.staleIds.has("C1-2")).toBe(true);
    expect(failRes.staleFiles).toEqual(["src/a.ts", "src/b.ts"]);
    expect(failWarnings.some((w) => w.includes("[bkit-review]"))).toBe(true);

    // 3. Edits to a non-ASCII filename mark its check stale even under default git core.quotePath.
    fs.writeFileSync(path.join(dir, unicodeRel), "export const jp = 2;\n");
    const unicodeRes = checkStaleEvidence(
      [
        makeCheckRow({
          id: "C1-3",
          key: findingKey(`${unicodeRel}:1`, "HIGH", "Unicode path finding"),
          result: "rejected",
          sha: unicodeSha,
          evidence: { run: "read", files: [unicodeRel] },
        }),
      ],
      dir,
    );
    expect(unicodeRes.staleIds.has("C1-3")).toBe(true);
    expect(unicodeRes.staleFiles).toEqual([unicodeRel]);
  });

  it("checkStaleEvidence rejects leading-dash and empty sha without writing files and marks checks stale", () => {
    const { dir } = initGitRepo();
    const victim = path.join(dir, "victim.txt");
    fs.writeFileSync(victim, "original content\n");

    const dashWarnings: string[] = [];
    const dashRes = checkStaleEvidence(
      [
        makeCheckRow({
          id: "C1-1",
          key: findingKey("src/a.ts:1", "HIGH", "Option injection finding"),
          result: "rejected",
          sha: `--output=${victim}`,
          evidence: { run: "read", files: ["src/a.ts"] },
        }),
      ],
      dir,
      (m) => dashWarnings.push(m),
    );
    expect(fs.readFileSync(victim, "utf-8")).toBe("original content\n");
    expect(dashRes.staleIds.has("C1-1")).toBe(true);
    expect(dashRes.staleFiles).toEqual(["src/a.ts"]);
    expect(dashWarnings.some((w) => w.includes("[bkit-review]"))).toBe(true);

    const emptyWarnings: string[] = [];
    const emptyRes = checkStaleEvidence(
      [
        makeCheckRow({
          id: "C1-2",
          key: findingKey("src/b.ts:1", "HIGH", "Empty sha finding"),
          result: "rejected",
          sha: "",
          evidence: { run: "read", files: ["src/b.ts"] },
        }),
      ],
      dir,
      (m) => emptyWarnings.push(m),
    );
    expect(emptyRes.staleIds.has("C1-2")).toBe(true);
    expect(emptyRes.staleFiles).toEqual(["src/b.ts"]);
    expect(emptyWarnings.some((w) => w.includes("[bkit-review]"))).toBe(true);
  });

  it("parseFindings accepts backticked Confidence and Prior and meta lines starting with Confidence before Severity", () => {
    const blockBackticked = [
      "<!-- bkit:task 1 start -->",
      "- [ ] **TASK 1:** Backticked confidence and prior",
      "  **Severity:** HIGH · **Fixable:** true · **Location:** `src/a.ts:10`",
      "  **Confidence:** `possible`",
      "  **Prior:** `C1-1`",
      "  - **DONE WHEN:** Fixed in src/a.ts",
      "  - **TEST FIRST:**",
      "    - `src/a.test.ts` `fixes a`",
      "<!-- bkit:task 1 end -->",
    ].join("\n");

    const blockLeadingConfidence = [
      "<!-- bkit:task 2 start -->",
      "- [ ] **TASK 2:** Meta line starting with Confidence before Severity",
      "  **Confidence:** `likely` · **Severity:** HIGH · **Fixable:** true · **Location:** `src/b.ts:20` · **Prior:** `C1-2`",
      "  - **DONE WHEN:** Fixed in src/b.ts",
      "  - **TEST FIRST:**",
      "    - `src/b.test.ts` `fixes b`",
      "<!-- bkit:task 2 end -->",
    ].join("\n");

    const report = challengeReport([blockBackticked, blockLeadingConfidence], "CONCERNS", 2);
    const findings = parseFindings(report, "build-challenge-1.md", "/repo");

    expect(findings).toHaveLength(2);
    expect(findings[0]).toMatchObject({
      severity: "HIGH",
      fixable: true,
      location: "src/a.ts:10",
      confidence: "possible",
      confidenceMarked: true,
      prior: "C1-1",
    });
    expect(findings[1]).toMatchObject({
      severity: "HIGH",
      fixable: true,
      location: "src/b.ts:20",
      confidence: "likely",
      confidenceMarked: true,
      prior: "C1-2",
    });

    const round1: SnapshotFinding[] = [
      makeSnapshot({
        id: "C1-1",
        severity: "HIGH",
        location: "src/a.ts:10",
        title: "Backticked confidence and prior",
        confidence: "possible",
      }),
      makeSnapshot({
        id: "C1-2",
        severity: "HIGH",
        location: "src/b.ts:20",
        title: "Meta line starting with Confidence before Severity",
        confidence: "likely",
      }),
    ];
    const assigned = assignFindingIds(findings, {
      prefix: "C",
      round: 2,
      priorIds: new Set(["C1-1", "C1-2"]),
    });
    expect(assigned.unknownPrior).toBe(0);
    expect(assigned.findings.map((f) => f.id)).toEqual(["C1-1", "C1-2"]);
    const round2Snapshots: SnapshotFinding[] = assigned.findings.map((f) =>
      makeSnapshot({
        id: f.id,
        severity: f.severity,
        location: f.location,
        title: f.title,
        confidence: f.confidence,
        prior: f.prior,
      }),
    );
    const matched = matchRoundFindings(round2Snapshots, round1);
    expect(matched.cameBack).toBe(2);
    expect(matched.findings.map((f) => f.match)).toEqual(["cited", "cited"]);
  });

  it("assignFindingIds avoids duplicate ids when a cited Prior id collides with a sequential slot", () => {
    const assigned = assignFindingIds(
      [
        {
          location: "src/a.ts:10",
          severity: "HIGH" as const,
          title: "First finding citing C2-2",
          prior: "C2-2",
        },
        {
          location: "src/b.ts:20",
          severity: "HIGH" as const,
          title: "Second finding at sequential slot 2",
        },
      ],
      {
        prefix: "C",
        round: 2,
        priorIds: new Set(["C2-2"]),
      },
    );

    expect(assigned.unknownPrior).toBe(0);
    expect(assigned.findings[0]?.id).toBe("C2-2");
    expect(assigned.findings[1]?.id).not.toBe("C2-2");
    expect(assigned.findings[1]?.id).toMatch(/^C2-\d+$/);
    expect(new Set(assigned.findings.map((f) => f.id)).size).toBe(2);
  });

  it("mergeFindings keeps explicit possible confidence over an unmarked default from the other reviewer", () => {
    const unmarkedBlock = [
      "<!-- bkit:task 1 start -->",
      "- [ ] **TASK 1:** Potential race condition",
      "  **Severity:** HIGH · **Fixable:** true · **Location:** `src/a.ts:10`",
      "  - **DONE WHEN:** Race condition is fixed.",
      "  - **TEST FIRST:**",
      "    - `src/a.test.ts` `guards race`",
      "<!-- bkit:task 1 end -->",
    ].join("\n");
    const possibleBlock = [
      "<!-- bkit:task 1 start -->",
      "- [ ] **TASK 1:** Potential race condition",
      "  **Severity:** HIGH · **Fixable:** true · **Location:** `src/a.ts:10` · **Confidence:** possible",
      "  - **DONE WHEN:** Race condition is fixed.",
      "  - **TEST FIRST:**",
      "    - `src/a.test.ts` `guards race`",
      "<!-- bkit:task 1 end -->",
    ].join("\n");

    const unmarked = parseFindings(
      challengeReport([unmarkedBlock], "CONCERNS", 1),
      "build-challenge-1.md",
      "/repo",
    );
    const possible = parseFindings(
      challengeReport([possibleBlock], "CONCERNS", 1),
      "build-challenge-2.md",
      "/repo",
    );
    expect(unmarked[0]?.confidenceMarked).toBe(false);
    expect(unmarked[0]?.confidence).toBe("likely");
    expect(possible[0]?.confidenceMarked).toBe(true);
    expect(possible[0]?.confidence).toBe("possible");

    const unmarkedFirst = mergeFindings([unmarked, possible], new Set());
    expect(unmarkedFirst.findings).toHaveLength(1);
    expect(unmarkedFirst.findings[0]).toMatchObject({
      confidence: "possible",
      confidenceMarked: true,
    });

    const possibleFirst = mergeFindings([possible, unmarked], new Set());
    expect(possibleFirst.findings).toHaveLength(1);
    expect(possibleFirst.findings[0]).toMatchObject({
      confidence: "possible",
      confidenceMarked: true,
    });
  });

  it("normalizeEvidenceFile and checkStaleEvidence enforce worktree root containment, return checkout-relative paths from subdirectories, and reject drive-letter paths", () => {
    const { dir, env } = initGitRepo();
    const runGit = (cwd: string, ...args: string[]) => {
      const res = spawnSync("git", args, { cwd, env, encoding: "utf-8" });
      expect(res.status, `git ${args.join(" ")} failed: ${res.stderr}`).toBe(0);
      return res.stdout.trim();
    };

    // 1. External linked worktree: normalizeEvidenceFile & checkStaleEvidence must anchor to the worktree root.
    const wtParent = makeTempDir("bkit-review-findings-ext-wt-");
    const extWt = path.join(wtParent, "wt-ext");
    runGit(dir, "worktree", "add", "-q", "-b", "feat/ext-wt", extWt);
    const extWtReal = fs.realpathSync(extWt);
    const extSha = runGit(extWtReal, "rev-parse", "HEAD");

    expect(normalizeEvidenceFile("src/a.ts", extWtReal)).toBe("src/a.ts");
    fs.writeFileSync(path.join(extWtReal, "src/a.ts"), "export const a = 42;\n");
    const extStale = checkStaleEvidence(
      [
        makeCheckRow({
          id: "C1-1",
          key: findingKey("src/a.ts:1", "HIGH", "Worktree finding"),
          result: "rejected",
          sha: extSha,
          evidence: { run: "", files: ["src/a.ts"] },
        }),
      ],
      extWtReal,
    );
    expect(extStale.staleIds.has("C1-1")).toBe(true);
    expect(extStale.staleFiles).toEqual(["src/a.ts"]);

    // 2. Nested .worktrees/ linked worktree: path escaping into main checkout must be rejected.
    const nestedWt = path.join(dir, ".worktrees", "wt-nested");
    runGit(dir, "worktree", "add", "-q", "-b", "feat/nested-wt", nestedWt);
    const nestedWtReal = fs.realpathSync(nestedWt);
    expect(normalizeEvidenceFile("../../src/a.ts", nestedWtReal)).toBe("");

    // 3. Subdirectory: returns checkout-root-relative path and detects edits via checkStaleEvidence.
    const subDir = path.join(dir, "packages", "app");
    fs.mkdirSync(path.join(subDir, "src"), { recursive: true });
    fs.writeFileSync(path.join(subDir, "src/sub.ts"), "export const sub = 1;\n");
    runGit(dir, "add", "packages/app/src/sub.ts");
    runGit(dir, "commit", "-q", "-m", "add sub");
    const subSha = runGit(dir, "rev-parse", "HEAD");

    expect(normalizeEvidenceFile("src/sub.ts", subDir)).toBe("packages/app/src/sub.ts");
    fs.writeFileSync(path.join(subDir, "src/sub.ts"), "export const sub = 2;\n");
    const subStale = checkStaleEvidence(
      [
        makeCheckRow({
          id: "C1-2",
          key: findingKey("packages/app/src/sub.ts:1", "HIGH", "Subdir finding"),
          result: "rejected",
          sha: subSha,
          evidence: { run: "", files: ["packages/app/src/sub.ts"] },
        }),
      ],
      subDir,
    );
    expect(subStale.staleIds.has("C1-2")).toBe(true);
    expect(subStale.staleFiles).toEqual(["packages/app/src/sub.ts"]);

    // 4. Windows drive-letter paths must be rejected (empty string).
    expect(normalizeEvidenceFile("C:\\Users\\secret\\a.ts", dir)).toBe("");
    expect(normalizeEvidenceFile("C:/Users/secret/a.ts", dir)).toBe("");
    expect(normalizeEvidenceFile("d:foo/bar.ts")).toBe("");
  });

  it("normalizeEvidenceFile returns repo-relative paths from a repo subdirectory so checkStaleEvidence detects edits", () => {
    const { dir, env } = initGitRepo();
    const runGit = (cwd: string, ...args: string[]) => {
      const res = spawnSync("git", args, { cwd, env, encoding: "utf-8" });
      expect(res.status, `git ${args.join(" ")} failed: ${res.stderr}`).toBe(0);
      return res.stdout.trim();
    };

    const subDir = path.join(dir, "packages", "app");
    fs.mkdirSync(path.join(subDir, "src"), { recursive: true });
    fs.writeFileSync(path.join(subDir, "src/a.ts"), "export const appA = 1;\n");
    runGit(dir, "add", "packages/app/src/a.ts");
    runGit(dir, "commit", "-q", "-m", "add packages/app/src/a.ts");
    const sha = runGit(dir, "rev-parse", "HEAD");

    expect(normalizeEvidenceFile("src/a.ts", subDir)).toBe("packages/app/src/a.ts");

    fs.writeFileSync(path.join(subDir, "src/a.ts"), "export const appA = 2;\n");
    const stale = checkStaleEvidence(
      [
        makeCheckRow({
          id: "C1-1",
          key: findingKey("packages/app/src/a.ts:1", "HIGH", "Subdir app finding"),
          result: "rejected",
          sha,
          evidence: { run: "", files: ["packages/app/src/a.ts"] },
        }),
      ],
      subDir,
    );
    expect(stale.staleIds.has("C1-1")).toBe(true);
    expect(stale.staleFiles).toEqual(["packages/app/src/a.ts"]);
  });
});

describe("review-findings plan and design section items", () => {
  it("parses plan and design section items with tagged bold leads, None sections, optional location, and first-line or indented fields", () => {
    const cwd = makeTempDir("bkit-rf-section-parse-");

    const noneReport = [
      "Verdict: PASS",
      "Failures: 0",
      "",
      "<!-- verdict:end -->",
      "",
      "# Plan Review",
      "",
      "## CRITICAL",
      "",
      "None.",
      "",
      "## OPTIONAL",
      "",
      "",
      "## OUT OF SCOPE",
      "",
      "- **Ignored:** Out-of-scope note should never become a finding.",
      "",
    ].join("\n");
    expect(parseSectionFindings(noneReport, "plan-review-1.md", cwd)).toEqual([]);

    const firstLineReport = [
      "Verdict: CONCERNS",
      "Failures: 3",
      "",
      "<!-- verdict:end -->",
      "",
      "# Plan Review",
      "",
      "## CRITICAL",
      "",
      "- **(plan edit)** Missing round fallback in status route. **Location:** `src/status.ts:42` · **Confidence:** possible · **Evidence:** `src/status.ts:42` · **Prior:** P1-1",
      "- **(plan edit)** Missing stale check filter in summary. **Confidence:** likely",
      "- **Task 9:** Add snapshot schema without breaking legacy reads. **Confidence:** proven · **Evidence:** `src/status.ts:12`",
      "",
      "## OPTIONAL",
      "",
      "- Plain sentence finding with no bold lead. Extra explanation follows. **Confidence:** possible",
      "",
      "## OUT OF SCOPE",
      "",
      "- **Deferred:** Future audit format.",
      "",
    ].join("\n");

    const indentedReport = [
      "Verdict: CONCERNS",
      "Failures: 1",
      "",
      "<!-- verdict:end -->",
      "",
      "# Plan Review",
      "",
      "## CRITICAL",
      "",
      "- **(plan edit)** Missing round fallback in status route. **Location:** `src/old.ts:1` · **Confidence:** possible · **Evidence:** `src/old.ts:1` · **Prior:** P1-9",
      "  - **Location:** `src/status.ts:42`",
      "  - **Confidence:** proven",
      "  - **Evidence:** `src/status.test.ts` reproduces round fallback failure",
      "  - **Prior:** P1-1",
      "",
      "## OPTIONAL",
      "",
      "- None",
      "",
    ].join("\n");

    const parsed = parseSectionFindings(firstLineReport, "plan-review-1.md", cwd);
    expect(parsed).toHaveLength(4);
    expect(parsed[0]).toMatchObject({
      severity: "CRITICAL",
      location: "src/status.ts:42",
      confidence: "possible",
      confidenceMarked: true,
      evidence: "`src/status.ts:42`",
      prior: "P1-1",
    });
    expect(parsed[1]).toMatchObject({
      severity: "CRITICAL",
      location: "",
      confidence: "likely",
      confidenceMarked: true,
    });
    // Shared tagged bold leads must not collapse into the same title.
    expect(parsed[0]?.title).not.toBe(parsed[1]?.title);
    expect(parsed[0]?.title).toContain("Missing round fallback");
    expect(parsed[1]?.title).toContain("Missing stale check filter");
    expect(parsed[2]).toMatchObject({
      severity: "CRITICAL",
      location: "",
      confidence: "proven",
      confidenceMarked: true,
      evidence: "`src/status.ts:12`",
    });
    expect(parsed[2]?.title).toContain("Add snapshot schema");
    expect(parsed[3]).toMatchObject({
      severity: "OPTIONAL",
      location: "",
      confidence: "possible",
      confidenceMarked: true,
    });
    expect(parsed[3]?.title).toContain("Plain sentence finding with no bold lead");

    // Indented sub-line fields override first-line fields while preserving the same key.
    const parsedIndented = parseSectionFindings(indentedReport, "plan-review-2.md", cwd);
    expect(parsedIndented).toHaveLength(1);
    expect(parsedIndented[0]).toMatchObject({
      severity: "CRITICAL",
      location: "src/status.ts:42",
      confidence: "proven",
      confidenceMarked: true,
      evidence: "`src/status.test.ts` reproduces round fallback failure",
      prior: "P1-1",
    });
    expect(findingKey(parsed[0]!.location, parsed[0]!.severity, parsed[0]!.title)).toBe(
      findingKey(
        parsedIndented[0]!.location,
        parsedIndented[0]!.severity,
        parsedIndented[0]!.title,
      ),
    );
  });

  it("refuses a level-3 heading or out-of-set confidence under CRITICAL or OPTIONAL", () => {
    const cwd = makeTempDir("bkit-rf-section-invalid-");

    const headingReport = [
      "Verdict: CONCERNS",
      "",
      "<!-- verdict:end -->",
      "",
      "# Design Review",
      "",
      "## CRITICAL",
      "",
      "### Missing auth boundary",
      "",
      "Details under a level-3 heading.",
      "",
    ].join("\n");
    const headingErr = captureCommandError(() =>
      parseSectionFindings(headingReport, "design-review-1.md", cwd),
    );
    expect(headingErr).not.toBeNull();
    expect(headingErr?.code).toBe(EXIT_OLD_FORMAT);
    expect(headingErr?.message).toMatch(/list[- ]item/i);

    const badConfidenceReport = [
      "Verdict: CONCERNS",
      "",
      "<!-- verdict:end -->",
      "",
      "# Plan Review",
      "",
      "## OPTIONAL",
      "",
      "- **Style:** Use shorter heading. **Confidence:** certain",
      "",
    ].join("\n");
    const confErr = captureCommandError(() =>
      parseSectionFindings(badConfidenceReport, "plan-review-1.md", cwd),
    );
    expect(confErr).not.toBeNull();
    expect(confErr?.code).toBe(EXIT_OLD_FORMAT);
    expect(confErr?.message).toMatch(/proven\|likely\|possible/i);
  });

  it("defaults missing confidence to unmarked likely and emits all-unmarked warning", () => {
    const cwd = makeTempDir("bkit-rf-section-unmarked-");
    const unmarkedReport = [
      "Verdict: CONCERNS",
      "",
      "<!-- verdict:end -->",
      "",
      "# Design Review",
      "",
      "## CRITICAL",
      "",
      "- **Schema gap:** Missing tenant filter on lookup.",
      "",
      "## OPTIONAL",
      "",
      "- **Naming:** Clarify section title.",
      "",
    ].join("\n");

    const warnings: string[] = [];
    const parsed = parseSectionFindings(unmarkedReport, "design-review-1.md", cwd, (msg) =>
      warnings.push(msg),
    );
    expect(parsed).toHaveLength(2);
    expect(parsed.map((f) => f.confidence)).toEqual(["likely", "likely"]);
    expect(parsed.map((f) => f.confidenceMarked)).toEqual([false, false]);
    expect(warnings.some((w) => w.includes("[bkit-review]"))).toBe(true);

    const mixedReport = [
      "Verdict: CONCERNS",
      "",
      "<!-- verdict:end -->",
      "",
      "# Design Review",
      "",
      "## CRITICAL",
      "",
      "- **Schema gap:** Missing tenant filter on lookup. **Confidence:** possible",
      "- **Fallback gap:** Missing timeout default.",
      "",
    ].join("\n");
    const mixedWarnings: string[] = [];
    const parsedMixed = parseSectionFindings(mixedReport, "design-review-2.md", cwd, (msg) =>
      mixedWarnings.push(msg),
    );
    expect(mixedWarnings).toHaveLength(0);
    expect(parsedMixed.map((f) => f.confidenceMarked)).toEqual([true, false]);
  });

  it("merges section findings keeping stronger confidence, assigns P and D ids, and preserves Prior across rounds", () => {
    const cwd = makeTempDir("bkit-rf-section-merge-");
    const r1 = parseSectionFindings(
      [
        "Verdict: CONCERNS",
        "",
        "<!-- verdict:end -->",
        "",
        "## CRITICAL",
        "",
        "- **Task 2:** Missing snapshot write. **Confidence:** possible",
        "- **Task 3:** Shared wording ambiguity. **Confidence:** likely",
        "",
      ].join("\n"),
      "plan-review-1.md",
      cwd,
    );
    const r2 = parseSectionFindings(
      [
        "Verdict: CONCERNS",
        "",
        "<!-- verdict:end -->",
        "",
        "## CRITICAL",
        "",
        "- **Task 2:** Missing snapshot write. **Confidence:** proven · **Evidence:** `steps.ts:120` · **Prior:** P1-1",
        "",
        "## OPTIONAL",
        "",
        "- **Task 3:** Shared wording ambiguity. **Confidence:** possible",
        "- **Task 4:** Unmarked optional note.",
        "",
      ].join("\n"),
      "plan-review-2.md",
      cwd,
    );

    const merged = mergeSectionFindings([r1, r2]);
    expect(merged.findings).toHaveLength(4);
    const deduped = merged.findings[0];
    expect(deduped?.severity).toBe("CRITICAL");
    expect(deduped?.title).toContain("Missing snapshot write");
    expect(deduped?.confidence).toBe("proven");
    expect(deduped?.evidence).toBe("`steps.ts:120`");
    expect(deduped?.prior).toBe("P1-1");
    expect(merged.unmarkedConfidence).toBe(1);
    expect(merged.matchedBySeverity).toHaveLength(1);

    const assignedPlan = assignFindingIds(merged.findings, {
      prefix: "P",
      round: 2,
      priorIds: new Set(["P1-1"]),
    });
    expect(assignedPlan.findings[0]?.id).toBe("P1-1");
    expect(assignedPlan.findings[1]?.id).toBe("P2-2");
    expect(assignedPlan.unknownPrior).toBe(0);

    const assignedDesign = assignFindingIds(r1, { prefix: "D", round: 1 });
    expect(assignedDesign.findings.map((f) => f.id)).toEqual(["D1-1", "D1-2"]);
  });

  it("floors plan and design reviewVerdict below PASS on missing report, unchecked possible CRITICAL, or unsettled CRITICAL without upgrading CONCERNS", () => {
    const critSnap = snapshotFindings(
      [
        {
          id: "P1-1",
          severity: "CRITICAL",
          location: "",
          title: "Unchecked plan risk",
          confidence: "possible",
          confidenceMarked: true,
        },
        {
          id: "P1-2",
          severity: "OPTIONAL",
          location: "",
          title: "Optional cleanup",
          confidence: "possible",
          confidenceMarked: true,
        },
      ],
      { prefix: "P", round: 1 },
    );
    expect(critSnap).toBeDefined();
    expect(critSnap).toHaveLength(2);

    const startRow: StatusRow = {
      type: "workflow-started",
      workflow: "plan",
      at: "2026-12-16T10:00:00Z",
    };

    const uncheckedDerived = deriveFindingStatuses({
      findings: critSnap!,
      rows: [startRow],
      workflow: "plan",
      step: "plan-review",
      round: 1,
    });
    expect(uncheckedDerived.findings.map((f) => [f.id, f.status])).toEqual([
      ["P1-1", "needs-validation"],
      ["P1-2", "open"],
    ]);

    expect(
      reviewVerdict({
        headerVerdict: "PASS",
        derived: [],
        missingReport: true,
        criticalFloor: "CONCERNS",
      }),
    ).toBe("CONCERNS");

    expect(
      reviewVerdict({
        headerVerdict: "PASS",
        derived: uncheckedDerived.findings,
        criticalFloor: "CONCERNS",
      }),
    ).toBe("CONCERNS");

    const unsettledDerived = deriveFindingStatuses({
      findings: critSnap!,
      rows: [
        startRow,
        makeCheckRow({
          workflow: "plan",
          step: "plan-review",
          id: "P1-1",
          key: critSnap![0]!.key,
          result: "unsettled",
        }),
      ],
      workflow: "plan",
      step: "plan-review",
      round: 1,
    });

    expect(
      reviewVerdict({
        headerVerdict: "PASS",
        derived: unsettledDerived.findings,
        criticalFloor: "CONCERNS",
      }),
    ).toBe("CONCERNS");
    expect(
      reviewVerdict({
        headerVerdict: "CONCERNS",
        derived: unsettledDerived.findings,
        criticalFloor: "CONCERNS",
      }),
    ).toBe("CONCERNS");
    expect(
      reviewVerdict({
        headerVerdict: "FAIL",
        derived: unsettledDerived.findings,
        criticalFloor: "CONCERNS",
      }),
    ).toBe("FAIL");
  });

  it("parseSectionFindings ignores backticked field markers inside finding titles and Evidence sub-lines", () => {
    const cwd = makeTempDir("bkit-rf-section-backtick-markers-");
    const report = [
      "Verdict: CONCERNS",
      "",
      "<!-- verdict:end -->",
      "",
      "# Plan Review",
      "",
      "## CRITICAL",
      "",
      "- **Task 1:** Quoted markers in Evidence must not overwrite parsed fields.",
      "  - **Location:** `src/real.ts:10`",
      "  - **Confidence:** proven",
      "  - **Evidence:** Parser checks `**Location:** src/fake.ts:99` and `**Confidence:** bogus` inside inline code.",
      "- **Task 2:** Preserve `**Location:**` and `**Confidence:** bogus` in title text. **Location:** `src/title.ts:20` · **Confidence:** likely",
      "",
    ].join("\n");

    const parsed = parseSectionFindings(report, "plan-review-1.md", cwd);
    expect(parsed).toHaveLength(2);
    expect(parsed[0]).toMatchObject({
      severity: "CRITICAL",
      location: "src/real.ts:10",
      confidence: "proven",
      confidenceMarked: true,
    });
    expect(parsed[0]?.evidence).toContain("`**Location:** src/fake.ts:99`");
    expect(parsed[0]?.evidence).toContain("`**Confidence:** bogus`");

    expect(parsed[1]).toMatchObject({
      severity: "CRITICAL",
      location: "src/title.ts:20",
      confidence: "likely",
      confidenceMarked: true,
    });
    expect(parsed[1]?.title).toContain("`**Location:**`");
    expect(parsed[1]?.title).toContain("`**Confidence:** bogus`");

    const legacyReport = [
      "Verdict: CONCERNS",
      "",
      "<!-- verdict:end -->",
      "",
      "# Plan Review",
      "",
      "## CRITICAL",
      "",
      "- **Legacy item:** Mentions `**Confidence:** invalid` in backticks without a real field.",
      "",
    ].join("\n");

    const legacyParsed = parseSectionFindings(legacyReport, "plan-review-legacy.md", cwd);
    expect(legacyParsed).toHaveLength(1);
    expect(legacyParsed[0]).toMatchObject({
      severity: "CRITICAL",
      location: "",
      confidence: "likely",
      confidenceMarked: false,
    });
    expect(legacyParsed[0]?.title).toContain("`**Confidence:** invalid`");
  });

  it("parseSectionFindings preserves distinct titles when sentence punctuation sits outside a bold lead", () => {
    const cwd = makeTempDir("bkit-rf-section-bold-punct-");
    const report = [
      "Verdict: CONCERNS",
      "",
      "<!-- verdict:end -->",
      "",
      "# Plan Review",
      "",
      "## CRITICAL",
      "",
      "- **(plan edit)**. Add snapshot schema check for round 2. **Confidence:** likely",
      "- **(plan edit)**. Wire status route verdict floor for design review. **Confidence:** likely",
      "- **Task 5 (`*.md`)**. Keep shared clauses in sync. **Confidence:** possible",
      "",
    ].join("\n");

    const parsed = parseSectionFindings(report, "plan-review-1.md", cwd);
    expect(parsed).toHaveLength(3);
    expect(parsed[0]?.title).toContain("Add snapshot schema check for round 2");
    expect(parsed[1]?.title).toContain("Wire status route verdict floor for design review");
    expect(parsed[0]?.title).not.toBe(parsed[1]?.title);
    expect(parsed[2]?.title).toContain("Keep shared clauses in sync");

    const merged = mergeSectionFindings([parsed]);
    expect(merged.findings).toHaveLength(3);
  });

  it("parseSectionFindings normalises trailing punctuation on Prior and avoids unbalanced backticks in prose Location", () => {
    const cwd = makeTempDir("bkit-rf-prior-loc-");
    const report = [
      "Verdict: CONCERNS",
      "",
      "<!-- verdict:end -->",
      "",
      "# Plan Review",
      "",
      "## CRITICAL",
      "",
      "- **Task 1:** Carry over prior finding with backticked id and trailing period.",
      "  - **Location:** `docs/plans/foo.md` § Runbook",
      "  - **Confidence:** likely",
      "  - **Prior:** `P1-1`.",
      "- **Task 2:** Carry over plain prior id with trailing punctuation and wrapped prose location.",
      "  - **Location:** `docs/plans/bar.md § Design`",
      "  - **Confidence:** possible",
      "  - **Prior:** P1-2.",
      "",
    ].join("\n");

    const parsed = parseSectionFindings(report, "plan-review-2.md", cwd);
    expect(parsed).toHaveLength(2);
    expect(parsed[0]?.prior).toBe("P1-1");
    expect(parsed[1]?.prior).toBe("P1-2");
    expect(parsed[0]?.location).toBe("`docs/plans/foo.md` § Runbook");
    expect(parsed[0]?.location.split("`").length % 2).toBe(1);
    expect(parsed[1]?.location).toBe("docs/plans/bar.md § Design");
  });

  it("parseSectionFindings normalizes absolute checkout paths and redacts home paths when line number is omitted", () => {
    const cwd = makeTempDir("bkit-rf-abs-no-line-");
    const checkoutPath = path.join(cwd, "docs/plans/spec.md");
    const homeDir = os.homedir();
    const homePath = path.join(homeDir, "private-notes/spec.md");
    const report = [
      "Verdict: CONCERNS",
      "",
      "<!-- verdict:end -->",
      "",
      "# Plan Review",
      "",
      "## CRITICAL",
      "",
      "- **Task 1:** Checkout absolute path without line number.",
      `  - **Location:** \`${checkoutPath}\``,
      "  - **Confidence:** likely",
      "- **Task 2:** Home directory path without line number.",
      `  - **Location:** \`${homePath}\``,
      "  - **Confidence:** likely",
      "- **Task 3:** Out-of-checkout relative escape path without line number.",
      "  - **Location:** `../../outside/secret.md`",
      "  - **Confidence:** likely",
      "",
    ].join("\n");

    const parsed = parseSectionFindings(report, "plan-review-1.md", cwd);
    expect(parsed).toHaveLength(3);
    expect(parsed[0]?.location).toBe("docs/plans/spec.md");
    expect(parsed[0]?.location).not.toContain(cwd);
    expect(parsed[1]?.location).not.toContain(homeDir);
    expect(parsed[1]?.location.startsWith("..")).toBe(false);
    expect(parsed[2]?.location).not.toContain("../");
  });
});

describe("review-findings code spans that end in a backslash", () => {
  it("metaFields keeps a backticked Prior after an Evidence code span that ends in a backslash", () => {
    const text = [
      "- [ ] **TASK 1:** Backslash span in Evidence",
      "      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `src/a.ts:1`",
      "  - **Evidence:** The folder is `C:\\dir\\` on disk. **Prior:** `P1-abc123`",
      "",
    ].join("\n");

    const fields = metaFields(text);
    expect(fields.get("Prior")).toBe("`P1-abc123`");
    expect(fields.get("Evidence")).toBe("The folder is `C:\\dir\\` on disk.");
    expect(fields.get("Evidence")).not.toContain("Prior");
  });

  it("parseSectionFindings keeps an inline Location after a title code span that ends in a backslash", () => {
    const cwd = makeTempDir("bkit-rf-backslash-span-");
    const report = [
      "Verdict: CONCERNS",
      "",
      "<!-- verdict:end -->",
      "",
      "# Plan Review",
      "",
      "## CRITICAL",
      "",
      "- **Task 1:** The path `C:\\dir\\` is wrong and `x` is unused. **Location:** `src/a.ts:5` · **Confidence:** likely",
      "",
    ].join("\n");

    const parsed = parseSectionFindings(report, "plan-review-1.md", cwd);
    expect(parsed).toHaveLength(1);
    expect(parsed[0]).toMatchObject({
      severity: "CRITICAL",
      location: "src/a.ts:5",
      confidence: "likely",
      confidenceMarked: true,
    });
    expect(parsed[0]?.title).toContain("`C:\\dir\\`");
    expect(parsed[0]?.title).not.toContain("Location");
  });

  it("reviewSectionText strips a comment after a code span that ends in a backslash", () => {
    const report = "The folder is `C:\\dir\\` <!-- reviewer note --> and `x` stays.";
    expect(reviewSectionText(report)).toEqual({
      text: "The folder is `C:\\dir\\`  and `x` stays.",
      openComment: false,
    });
  });
});
