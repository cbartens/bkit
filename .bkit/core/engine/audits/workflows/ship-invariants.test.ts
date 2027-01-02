// audits/workflows/ship-invariants.test.ts — Tier-2 push / staging / step-key contract.
//
// Structural invariants of `bkit-ship.md` that hold whatever the mechanics
// underneath: which steps may push the feature branch (and which may force),
// that every bookkeeping stage goes through `bkit ledgers` and stops the step
// on failure, that every status write targets the one resolved `{STATUS}`,
// that the merge gate runs before `bkit prs merge` on the same head, and the
// Failure Path's single-write contract. What the commands do internally
// (allow-lists, lock files, row shapes, rebase handling, the throwaway dev
// checkouts of `workflows close --flush` and `workflows handover --flush`, the
// fast-forward of `branches sync-dev`) is covered by their own tests in commands/workflow/*.test.ts, not here.

import * as fs from "node:fs";
import * as path from "node:path";
import { describe, expect, it } from "vitest";

const REPO_ROOT = path.resolve(__dirname, "../../../../..");
const SHIP_MD = path.join(REPO_ROOT, ".bkit/core/workflows/bkit-ship.md");

function readShip(): string {
  return fs.readFileSync(SHIP_MD, "utf-8");
}

it("Step 7 runs skills recommend before skills prune --artifact, records ship-prune-skills.md and refreshes ship-summary.md", () => {
  const source = readShip();
  const step = source.split(/## .*Step 7 —/)[1]!.split(/^## /m)[0]!;
  const recommend = step.indexOf("skills recommend");
  const prune = step.indexOf("skills prune");
  const finish = step.indexOf("steps finish");
  const summary = step.indexOf("workflows summary --workflow=ship");
  expect(recommend).toBeGreaterThanOrEqual(0);
  expect(prune).toBeGreaterThan(recommend);
  expect(finish).toBeGreaterThan(prune);
  expect(summary).toBeGreaterThan(finish);
  expect(step.slice(recommend, prune)).toContain('--fid="{FID}"');
  expect(step.slice(recommend, prune)).toContain('--month="{YYYYMM}"');
  expect(step.slice(prune, finish)).toContain(
    '--artifact="docs/plans/{YYYYMM}/logs/{FID}/ship-prune-skills.md"',
  );
  expect(step).toMatch(
    /if \[ -s [^\n]*ship-prune-skills\.md|\*\*If\*\*[^\n]*(?:non-empty|nonempty)/,
  );
  expect(step).toContain("--step=ship-prune-skills");
  expect(step.slice(recommend, prune)).toMatch(/warn|warning/i);
  expect(step.slice(summary)).toMatch(/warn|warning/i);
  expect(step).toContain(
    "**If** `skipped` non-null **or** `failed` non-empty → narrate the warning → continue.",
  );
  const keys = writtenStepKeys(fences(source).flatMap((fence) => fence.split("\n")));
  expect([...new Set(keys)].sort()).toEqual([...CANONICAL_SHIP_STEP_KEYS].sort());
});

it("reports current recommendations and reasons only on successful evaluation", () => {
  const step = readShip()
    .split(/## .*Step 7 —/)[1]!
    .split(/^## /m)[0]!;
  const recommend = step.slice(0, step.indexOf("skills prune"));
  const command = fences(recommend).join("\n");
  expect(command).toContain("skills recommend");
  const narration = recommend
    .split(/\n\s*\n/)
    .filter((paragraph) => /\breasons?\b/i.test(paragraph));
  expect(narration.length).toBeGreaterThan(0);
  for (const paragraph of narration) {
    expect(paragraph).toMatch(/\*\*If\*\*[^\n]*(?:exit[ =`]*0\b|success|succeed)/i);
    expect(paragraph).toMatch(/skipped[^\n]*\bnull\b/i);
    expect(paragraph).toMatch(/recommendations?/i);
    expect(paragraph).toMatch(/\bskill\b/i);
    expect(paragraph).toMatch(/\breason\b/i);
  }
  expect(recommend).toMatch(
    /skipped[^\n]*(?:non-null|not null|no-registry)[^\n]*(?:warn|warning)[^\n]*continue/i,
  );
  expect(recommend).toMatch(
    /skills recommend[^\n]*\|\|[^\n]*(?:warn|WARNING)|(?:non-zero|nonzero|fail(?:s|ure)?)[^\n]*(?:warn|warning)[^\n]*continue/i,
  );
  expect(recommend.replace(/```bash[\s\S]*?```/g, "")).not.toMatch(
    /^\s*(?:Narrate|Report|Show)\b[^\n]*recommendations?[^\n]*reasons?/im,
  );
  const finish = step.slice(step.indexOf("steps finish"));
  expect(finish).toMatch(/steps finish[^\n]*\|\| exit 1/);
  expect(finish).toMatch(/workflows summary[^\n]*\|\|[^\n]*(?:warn|WARNING)/i);
});

describe("deferred sweep — disabled-test evidence", () => {
  const sweep = fs.readFileSync(
    path.join(REPO_ROOT, ".bkit/core/prompts/bkit-ship-deferred-sweep.md"),
    "utf-8",
  );
  const scan = sweep.slice(sweep.indexOf("8. Scan"), sweep.indexOf("9. Bucket"));

  it("adjudicates every scanner hit against the diff and current coverage", () => {
    expect(scan).toMatch(/each hit[\s\S]*base revision[\s\S]*current source/i);
    expect(scan).toMatch(/same behaviour[\s\S]*inputs[\s\S]*failure condition/i);
    expect(scan).toMatch(/file:line[\s\S]*test name[\s\S]*runner/i);
  });

  it("requires scoped owner approval and current-contract evidence for retirement", () => {
    expect(scan).toMatch(/owner-approved retirement/);
    expect(scan).toMatch(/approval[\s\S]*source[\s\S]*date[\s\S]*retired requirement/i);
    expect(scan).toMatch(/no current requirement[\s\S]*uncovered/i);
  });

  it("blocks scan errors, real disabling markers and unproven deletions", () => {
    expect(scan).toMatch(/scan fails[\s\S]*Blocking Deferrals/);
    expect(scan).toMatch(/disabling marker[\s\S]*Blocking Deferrals/);
    expect(scan).toMatch(/neither[\s\S]*proven[\s\S]*Blocking Deferrals/);
    expect(scan).toMatch(/Verdict.*FAIL/);
    expect(scan).toMatch(/never[\s\S]*Exempt[\s\S]*Lazy/);
  });

  it("records each disposition and requires complete adjudication before PASS", () => {
    expect(sweep).toContain("## Test Coverage Review");
    expect(sweep).toMatch(/PASS.*every scanner hit is adjudicated/);
    expect(sweep).toMatch(/FAIL.*scan error.*unresolved scanner hit/);
  });
});

/** Inclusive range: first line matching `start`, through the next line matching `end`. */
function section(content: string, start: RegExp, end: RegExp): string {
  const lines = content.split("\n");
  const startIdx = lines.findIndex((line) => start.test(line));
  if (startIdx < 0) return "";
  let endIdx = lines.length - 1;
  for (let i = startIdx + 1; i < lines.length; i++) {
    if (end.test(lines[i])) {
      endIdx = i;
      break;
    }
  }
  return lines.slice(startIdx, endIdx + 1).join("\n");
}

/** Each `**If**` arm routing on the printed `next` = `value`, with its nested lines. */
function nextArms(block: string, value: string): string[] {
  const lead = new RegExp(
    `^(\\s*)- \\*\\*If\\*\\*.*\`(?:next|MERGE_NEXT)\`.*(?<![\\w-])${value}(?![\\w-])`,
  );
  return bulletArms(block, lead);
}

/** Each bullet matching `lead`, whose first group is its indent, with its nested lines. */
function bulletArms(block: string, lead: RegExp): string[] {
  const lines = block.split("\n");
  return lines.flatMap((line, i) => {
    const indent = lead.exec(line)?.[1]?.length;
    if (indent === undefined) return [];
    const after = lines.slice(i + 1);
    const end = after.findIndex((l) => l !== "" && l.search(/\S/) <= indent);
    return [[line, ...after.slice(0, end < 0 ? undefined : end)].join("\n")];
  });
}

function failurePathBlock(ship: string): string {
  return section(ship, /^## .*Failure Path/, /^---$/);
}

function countLines(block: string, pattern: RegExp): number {
  return block.split("\n").filter((line) => pattern.test(line)).length;
}

/**
 * Fenced bash regions that call `bkit ledgers`. A region runs from its opening
 * ```bash through the line before the next ```bash.
 */
function ledgersBlocks(ship: string): string[] {
  const blocks: string[][] = [];
  let current: string[] | null = null;
  for (const line of ship.split("\n")) {
    if (line.includes("```bash")) {
      current = [];
      blocks.push(current);
    }
    if (current) current.push(line);
  }
  return blocks
    .map((block) => block.join("\n"))
    .filter((block) => /"\{BKIT\}" ledgers (?:stage|commit)\b/.test(block));
}

/** True for a line that appends a hand-built `type:"..."` jq row to a file. */
function isHandBuiltRowAppend(line: string): boolean {
  return />>\s*"/.test(line) && /type:"/.test(line);
}

/** Step keys the ship workflow writes, including `ship-close-workflow` from a `--flush` close. */
function writtenStepKeys(lines: string[]): Set<string> {
  const keys = lines
    .map((l) => /"\{BKIT\}" steps (?:done|finish)\b.*--step=(ship-[a-z-]+)/.exec(l)?.[1])
    .filter((k): k is string => k !== undefined);
  const flushes = lines.some((l) =>
    /"\{BKIT\}" workflows close --workflow=ship\b.*--flush\b/.test(l),
  );
  return new Set(flushes ? [...keys, "ship-close-workflow"] : keys);
}

/** Ledger stage/commit commands that neither exit-guard themselves nor end their fence. */
function unguardedLedgerCalls(ship: string): string[] {
  const out: string[] = [];
  for (const f of fences(ship)) {
    const lines = f
      .split("\n")
      .map((l) => l.trim())
      .filter(Boolean);
    lines.forEach((l, i) => {
      const isLedgerCall = /"\{BKIT\}" ledgers (commit|union)\b/.test(l);
      const guarded = /\|\|\s*\{[^}]*exit 1;?\s*\}/.test(l) || i === lines.length - 1;
      if (isLedgerCall && !guarded) out.push(`unguarded: ${l}`);
    });
  }
  return out;
}

/** Fenced bash bodies, `\`-continuations joined so one command is one line. */
function fences(content: string): string[] {
  return [...content.matchAll(/^[ \t]*```bash\n([\s\S]*?)^[ \t]*```/gm)].map((m) =>
    m[1]!.replace(/\\\n\s*/g, " "),
  );
}

/** Fenced command lines grouped by the `## … Step N — <title>` (or Failure Path) they sit under. */
function fencedLinesByStep(ship: string): Array<{ step: string; line: string }> {
  const out: Array<{ step: string; line: string }> = [];
  let step = "";
  let inFence = false;
  let pending = "";
  for (const line of ship.split("\n")) {
    const heading = /^## .*?(?:Step \d+ — (.+)|(Failure Path))$/.exec(line);
    if (heading) step = (heading[1] ?? heading[2])!.trim();
    if (/^\s*```/.test(line)) {
      inFence = !inFence;
      continue;
    }
    if (!inFence) continue;
    const joined = pending + line.trim();
    if (joined.endsWith("\\")) {
      pending = `${joined.slice(0, -1)} `;
      continue;
    }
    pending = "";
    out.push({ step, line: joined });
  }
  return out;
}

// ---------------------------------------------------------------------------
// Ship reconciliation and concurrent-change recovery.
// ---------------------------------------------------------------------------

describe("ship reconciliation and retry contracts", () => {
  const step = (ship: string, number: number) =>
    section(ship, new RegExp(`^## .*Step ${number} —`), /^## /);

  it("reconciles and publishes feature code before bookkeeping on every ship path", () => {
    const ship = readShip();
    const beforeSweep = ship.slice(ship.indexOf("## 🤖 Step 2 —"), ship.indexOf("## 🤖 Step 5 —"));
    const reconcile = beforeSweep.indexOf("branches sync --reconcile-feature");
    const open = beforeSweep.indexOf("prs open");
    expect(reconcile).toBeGreaterThan(-1);
    expect(reconcile).toBeLessThan(open);
    expect(beforeSweep.slice(reconcile)).toMatch(/branches push --mode=plain/);
    expect(beforeSweep).toMatch(/prs probe[^\n]*--ship-entry/);
    expect(beforeSweep).toMatch(/(?:resulting|reconciled|local)[^\n]*head|`head`[^\n]*ENTRY_HEAD/i);
    expect(step(ship, 3)).toContain("--reconcile-feature");
    expect(step(ship, 3)).toMatch(/basePath[\s\S]*BASE_PATH/);
    expect(step(ship, 3)).toMatch(/(?:publish|push)[\s\S]*BASE_PATH/i);
    expect(step(ship, 5)).not.toContain('branches fast-forward --onto="origin/{SHIP_BRANCH}"');
  });

  it("routes stale bases and refused merges through the bounded integration or validation loop", () => {
    const merge = step(readShip(), 10);
    expect(merge).toMatch(/runs gate[^\n]*--fresh-base/);
    expect(merge).toMatch(/prs merge[^\n]*--ship-retry/);
    expect(merge).toMatch(/(?:exit|code)[^\n]*19[^\n]*(?:stale|base)|(?:stale|base)[^\n]*19/i);
    for (const [next, destination] of [
      ["step-3", "Step 3"],
      ["step-9", "Step 9"],
    ] as const) {
      const arms = nextArms(merge, next);
      expect(arms.length, next).toBeGreaterThan(0);
      for (const arm of arms) {
        expect(arm).toContain(destination);
        expect(arm).not.toContain("Failure Path");
      }
    }
    expect(merge).not.toContain("counters route");
    expect(merge).toMatch(/(?:exit[^\n]*9|revalidate)[^\n]*(?:Step 9|step-9)/i);
    expect(merge).toMatch(/(?:exit[^\n]*10|integrate)[^\n]*(?:Step 3|step-3)/i);
    expect(merge).not.toContain("--continue=step-11");
    expect(merge).toMatch(/(?:terminal|stop)[^\n]*Failure Path/i);
  });

  it("routes late revalidation code and gate seventeen through reconciliation before merge", () => {
    const ship = readShip();
    const revalidate = step(ship, 9);
    expect(revalidate).toMatch(/runs revalidate[^\n]*--require-reconciled/);
    expect(revalidate).toMatch(/`reconcileRequired`[^\n]*RECONCILE_REQUIRED/);
    const lateCode = section(revalidate, /^   - \*\*If\*\* exit 21\b/, /^   - \*\*(?:If|Else)\*\*/);
    const gate = step(ship, 10);
    expect(gate).toMatch(/`reconcileRequired`[^\n]*RECONCILE_REQUIRED/);
    const gateMovement = nextArms(gate, "step-3").join("\n");
    expect(lateCode.length).toBeGreaterThan(0);
    expect(gateMovement).toMatch(/\b17\b/);
    expect(lateCode).toMatch(/RECONCILE_REQUIRED[^\n]*true/);
    expect(lateCode).toMatch(/`next`/);
    expect(lateCode).toContain("Merge Question");
    for (const block of [lateCode, gateMovement]) {
      expect(block).toContain("Step 3");
      expect(block).not.toContain("counters route");
      expect(block).not.toMatch(/Step 9|step-9/);
      expect(block).not.toContain("Failure Diagnose");
    }
    expect(revalidate.indexOf("exit 21")).toBeLessThan(revalidate.indexOf("Hold `validatedHead`"));
    expect(step(ship, 3)).toContain("branches sync --reconcile-feature");
    for (const number of [5, 6]) {
      const coverage = step(ship, number);
      expect(coverage).toContain("FEATURE_CODE_STATE");
      expect(coverage).toMatch(
        /(?:record|status)[\s\S]*(?:match|same|unchanged)[\s\S]*(?:reuse|skip)/i,
      );
      expect(coverage).toMatch(/(?:chang|differ|mismatch|invalidat)[\s\S]*(?:run|invoke|repeat)/i);
    }
  });

  it("ship reconciliation and retry contracts passes the actual merge target and defers branch deletion to guarded close", () => {
    const ship = readShip();
    const resolver = fs.readFileSync(
      path.join(REPO_ROOT, ".bkit/core/prompts/bkit-ship-conflict-resolve.md"),
      "utf-8",
    );
    expect(ship).toMatch(/`target`[^\n]*MERGE_TARGET/);
    expect(ship).toMatch(/Context:[^\n]*\{MERGE_TARGET\}/);
    expect(resolver).toContain('branches sync --merge --target="{MERGE_TARGET}"');
    expect(resolver).toMatch(/MERGE_HEAD[\s\S]*(?:MERGE_TARGET|recorded target)/);
    expect(resolver).not.toContain("git log -5 --oneline origin/dev");
    expect(resolver).toContain("Refused resolutions");
    const mergeCommands = fencedLinesByStep(ship).filter(({ line }) => /prs merge\b/.test(line));
    expect(mergeCommands.length).toBeGreaterThan(0);
    for (const { line } of mergeCommands) expect(line).not.toContain("--delete-branch");
    expect(step(ship, 11)).toMatch(/workflows close[^\n]*--flush[^\n]*--branch=/);
  });

  it("routes MCP safety facts through engine decisions with transport accounting", () => {
    const ship = readShip();
    expect(ship).toMatch(/exits 80[\s\S]*runtimeGithubCli` = false/);
    expect(ship).toContain("prs transport-row");
    expect(ship).toContain("--asserted-by=");
    expect(ship).toMatch(/Max 1 transition per run/);
    for (const command of ["prs probe", "runs gate", "prs merge"]) {
      const factCommands = fencedLinesByStep(ship)
        .filter(({ line }) => line.includes(command))
        .filter(({ line }) => line.includes("--facts-file="));
      expect(factCommands.length, command).toBeGreaterThan(0);
      for (const { line } of factCommands) {
        expect(line).toMatch(/--(?:owner-repo|repo)="\{OWNER_REPO\}"/);
      }
    }
    const merge = step(ship, 10);
    expect(merge).toMatch(
      /(?:independent|re-read|reread)[^\n]*(?:post-attempt|after|state|facts)/i,
    );
    expect(merge).toMatch(/(?:missing|unavailable|mismatch)[^\n]*(?:Failure Path|refus|stop)/i);
    expect(merge).not.toMatch(/else FAIL and 1/);
    expect(merge).toMatch(
      /(?:before|pre-attempt)[^\n]*(?:facts|read)|(?:facts|read)[^\n]*(?:before|pre-attempt)/i,
    );
  });

  it("refreshes merge-aware feature coverage immediately before both reuse decisions", () => {
    const ship = readShip();
    for (const number of [5, 6]) {
      const block = step(ship, number);
      const refresh = block.indexOf("branches sync --feature-state");
      const reuse = block.indexOf("Read the latest successful");
      expect(refresh).toBeGreaterThanOrEqual(0);
      expect(reuse).toBeGreaterThan(refresh);
      expect(block.slice(refresh, reuse)).toContain("FEATURE_CODE_STATE");
      expect(block.slice(refresh, reuse)).toContain("Failure Path");
    }
    expect(ship).not.toContain("rev-list --no-merges");
  });

  it("ties deferred sweep and docs reuse to the recorded feature code state", () => {
    const ship = readShip();
    const state = /feature[- ]code (?:state|fingerprint)|FEATURE_CODE_(?:STATE|FINGERPRINT)/i;
    expect(ship).toMatch(state);
    for (const number of [5, 6]) {
      const block = step(ship, number);
      expect(block).toMatch(state);
      expect(block).toMatch(
        /(?:record|status)[\s\S]*(?:match|same|unchanged)[\s\S]*(?:reuse|skip)/i,
      );
      expect(block).toMatch(/(?:chang|differ|mismatch|invalidat)[\s\S]*(?:run|invoke|repeat)/i);
    }
    expect(ship).toMatch(
      /base-only[^\n]*(?:reuse|retain|unchanged)|(?:reuse|retain)[^\n]*base-only/i,
    );
    expect(ship).toMatch(
      /(?:import|new|changed) feature[^\n]*(?:invalidat|repeat|rerun)|invalidat[^\n]*feature/i,
    );
  });
});

// ---------------------------------------------------------------------------
// FROZEN — canonical 11 ship-* step-key set
// ---------------------------------------------------------------------------
//
// Step NUMBERS may move; KEYS may not.
//
// 11 keys total (the canonical ship step set), in run order. Keys are added,
// never renamed.

export const CANONICAL_SHIP_STEP_KEYS: readonly string[] = [
  "ship-start-workflow",
  "ship-worktree-setup",
  "ship-regression-guard",
  "ship-conflict-resolve",
  "ship-deferred-sweep",
  "ship-update-docs",
  "ship-summary",
  "ship-prune-skills",
  "ship-bookkeeping-push",
  "ship-merge-pr",
  "ship-close-workflow",
] as const;

// ---------------------------------------------------------------------------
// NEGATIVE assertions — banned patterns
// ---------------------------------------------------------------------------

describe("bkit-ship.md — staging hygiene (banned patterns)", () => {
  it("has no `git add -A` anywhere (full content)", () => {
    // Finding 6 (commit staging whatever build/debug left dirty).
    expect(readShip()).not.toMatch(/\bgit\s+add\s+-A\b/);
  });

  it("has no literal `git add` anywhere — every stage goes through bkit ledgers", () => {
    const violations = readShip()
      .split("\n")
      .filter((line) => /\bgit\s+add\b/.test(line));
    expect(violations).toEqual([]);
  });
});

// ---------------------------------------------------------------------------
// Feature-branch pushes — six steps only, never forced
// ---------------------------------------------------------------------------

describe("bkit-ship.md — push-timing invariant (feature-branch pushes before merge)", () => {
  // Ship pushes the feature branch before the merge in exactly these places:
  // opening a PR that does not exist yet (Step 2), the Path B integration (Step 4,
  // after merging origin/dev locally),
  // the one pre-merge bookkeeping commit (Commit + Push Bookkeeping) that carries
  // docs, summaries, ledgers and skill removals onto the PR so the merge lands
  // them on `dev`, and the regenerate round after a red CI run (Step 10).
  // Every one of them is plain: the merge adds commits on top of the pushed
  // head, so nothing in ship ever needs `--force-with-lease`
  // (`bkit branches push --mode=feature`).
  const isPush = (line: string) =>
    !/--delete\b/.test(line) &&
    (/\bgit\s+(-C\s+"[^"]+"\s+)?push\b/.test(line) || /"\{BKIT\}" branches push\b/.test(line));
  const isFeaturePush = (line: string) =>
    isPush(line) && (/\{SHIP_BRANCH\}/.test(line) || /--mode=(feature|plain)\b/.test(line));
  const isForcedPush = (line: string) =>
    isPush(line) && (/--force/.test(line) || /--mode=feature\b/.test(line));
  const isBareForcePush = (line: string) => isPush(line) && /--force(?!-with-lease)/.test(line);
  const isBookkeepingPush = (l: { step: string; line: string }) =>
    l.step === "Commit + Push Bookkeeping" && isPush(l.line);
  const isIntegratePush = (l: { step: string; line: string }) =>
    l.step === "Integrate (Path B only)" && isPush(l.line);
  const stepsWhere = (pred: (line: string) => boolean) =>
    [
      ...new Set(
        fencedLinesByStep(readShip())
          .filter((l) => pred(l.line))
          .map((l) => l.step),
      ),
    ].sort();

  it("pushes feature code during entry and base reconciliation, integration, bookkeeping and fixes", () => {
    expect(stepsWhere(isFeaturePush)).toEqual(
      [
        "Base Check",
        "Commit + Push Bookkeeping",
        "Integrate (Path B only)",
        "Merge Gate + Merge PR",
        "Verify PR (Worktree Setup + Regression Guard)",
      ].sort(),
    );
  });

  it("regenerates only in the Merge Gate, after a red CI run, never up front in Base Check", () => {
    const regenerates = fencedLinesByStep(readShip())
      .filter((l) => /"\{BKIT\}" branches regenerate\b/.test(l.line))
      .map((l) => l.step);
    expect([...new Set(regenerates)]).toEqual(["Merge Gate + Merge PR"]);
  });

  it("never force-pushes, with or without lease", () => {
    expect(stepsWhere(isForcedPush)).toEqual([]);
    const bare = fencedLinesByStep(readShip()).filter((l) => isBareForcePush(l.line));
    expect(bare).toEqual([]);
  });

  it("the Integrate push is a plain push of the locally merged branch", () => {
    const pushes = fencedLinesByStep(readShip())
      .filter(isIntegratePush)
      .map((l) => l.line);
    expect(pushes).toEqual([
      'BKIT_PR_CONFLICT_CHECK=false "{BKIT}" branches push --mode=plain >/dev/null',
    ]);
  });

  it("the pre-merge bookkeeping push is a plain push — never forced", () => {
    const pushes = fencedLinesByStep(readShip())
      .filter(isBookkeepingPush)
      .map((l) => l.line);
    expect(pushes).toEqual([
      'BKIT_PR_CONFLICT_CHECK=false "{BKIT}" branches push --mode=plain >/dev/null',
    ]);
  });

  it("the pre-merge bookkeeping commit stages through bkit ledgers --scope=pr, after the step-done row", () => {
    const step = section(readShip(), /^## .*Step \d+ — Commit \+ Push Bookkeeping/, /^---$/);
    expect(step, "Commit + Push Bookkeeping section not found").not.toBe("");
    const commit = step.indexOf('"{BKIT}" ledgers commit');
    expect(commit, "no bkit ledgers commit in Commit + Push Bookkeeping").toBeGreaterThan(-1);
    expect(step.slice(commit).split("\n")[0]).toMatch(/--scope=pr --mode=commit /);
    // The step-done row is written BEFORE the commit so it rides the PR.
    const row = step.indexOf("--step=ship-bookkeeping-push");
    expect(row, "no ship-bookkeeping-push step-done row").toBeGreaterThan(-1);
    expect(row).toBeLessThan(commit);
  });

  it("pushes the branch to open a missing PR only when ahead of dev, non-force, before bkit prs open", () => {
    // The user's own commits, never ship bookkeeping, and never forced. A
    // branch with nothing ahead of dev is "nothing to ship".
    const lines = readShip().split("\n");
    const openIdx = lines.findIndex((l) => /"\{BKIT\}" prs open\b/.test(l));
    expect(openIdx, "Step 2 open-PR `bkit prs open` not found").toBeGreaterThan(-1);
    const block = lines.slice(Math.max(0, openIdx - 3), openIdx + 1).join("\n");
    expect(block).toMatch(
      /"\{BKIT\}" branches push --mode=plain --set-upstream --ahead-of=origin\/dev\b.*\|\| exit \$\?/,
    );
    expect(block).not.toMatch(/--force|\bgit\b/);
    // A re-run after a crash reuses the PR the first run opened.
    expect(lines[openIdx]).toMatch(/--file="\{STATUS\}" --workflow=ship\b/);
  });
});

// ---------------------------------------------------------------------------
// POSITIVE — one book root, one status log
// ---------------------------------------------------------------------------

describe("bkit-ship.md — bookkeeping and status writes", () => {
  it("Step 1 resolves the status log through bkit status path, inside the worktree", () => {
    // `bkit status path` books ship in the tree it runs in (commands/lib.test.ts
    // statusLocation), so it must run after the `cd` into {WORKTREE_PATH}.
    const ship = readShip();
    const step1 = section(ship, /^## .*Step 1 —/, /^### .*Gate 1/);
    const block = fences(step1).find((f) => /"\{BKIT\}" status path\b/.test(f));
    expect(block, "Step 1 bkit status path block not found").toBeDefined();
    expect(block!.indexOf('cd "{WORKTREE_PATH}"')).toBeGreaterThanOrEqual(0);
    expect(block!.indexOf('cd "{WORKTREE_PATH}"')).toBeLessThan(block!.indexOf("status path"));
    expect(block!).not.toMatch(/--dev-pushes/);
    expect(step1).toContain("hold `path` as `STATUS`");
  });

  it("Step 1 opens the run in the worktree straight after the lock, before any tracker write", () => {
    // A failure after the lock then always has a book to keep its record in.
    const step1 = section(readShip(), /^## .*Step 1 —/, /^### .*Gate 1/);
    const at = (re: RegExp) => step1.search(re);
    const lock = at(/"\{BKIT\}" locks acquire --kind=workflow/);
    const setup = at(/"\{BKIT\}" worktrees setup --workflow=ship/);
    const start = at(/"\{BKIT\}" workflows start --workflow=ship/);
    const labels = at(/"\{BKIT\}" issues labels --write --phase=ship/);
    const preflight = at(/"\{BKIT\}" repo preflight/);
    expect(lock).toBeGreaterThan(-1);
    expect(setup).toBeGreaterThan(lock);
    expect(start).toBeGreaterThan(setup);
    expect(labels).toBeGreaterThan(start);
    expect(preflight).toBeGreaterThan(start);
  });

  it("no fence reassigns STATUS — every status write takes the resolved {STATUS}", () => {
    const lines = fencedLinesByStep(readShip()).map((l) => l.line);
    expect(lines.filter((l) => /^STATUS=/.test(l))).toEqual([]);
    const writers = lines.filter((l) =>
      /"\{BKIT\}" (status (row|meta)|steps (done|finish)|runs revalidate|workflows (start|close))\b/.test(
        l,
      ),
    );
    expect(writers.length).toBeGreaterThan(10);
    for (const l of writers) {
      expect(l, `status write elsewhere: ${l}`).toMatch(/--file="\{STATUS\}"/);
    }
  });

  it("every ship audit row is written through a command, into {STATUS}", () => {
    const lines = fencedLinesByStep(readShip()).map((l) => l.line);
    // ship-merged-on-entry: bkit status row.
    expect(
      lines.some((l) => /"\{BKIT\}" status row [^\n]*--type=ship-merged-on-entry\b/.test(l)),
    ).toBe(true);
    // ship-revalidate-dispatch / -timeout: bkit runs revalidate --file.
    expect(lines.some((l) => /"\{BKIT\}" runs revalidate [^\n]*--file="\{STATUS\}"/.test(l))).toBe(
      true,
    );
    // ship-gate-refusal (merge gate) and ship-merge-ci (capstone): bkit runs gate --record.
    const recorded = lines.filter((l) =>
      /"\{BKIT\}" runs gate [^\n]*--record="\{STATUS\}"/.test(l),
    );
    expect(recorded).toHaveLength(3);
    expect(recorded.filter((l) => /--fresh-base/.test(l))).toHaveLength(2);
    expect(recorded.some((l) => /--facts-file=/.test(l))).toBe(true);
    expect(recorded.some((l) => /--capstone-only/.test(l))).toBe(true);
    // A hand-built jq row may only land in an outbox file, never status.jsonl.
    const handBuilt = lines.filter(isHandBuiltRowAppend);
    expect(handBuilt).toEqual([]);
  });
});

// ---------------------------------------------------------------------------
// POSITIVE — every workflow opens its run with a workflow-started row
// ---------------------------------------------------------------------------

describe("every workflow writes its own workflow-started row (#492)", () => {
  // The row itself, and the skip when that workflow's run is already
  // IN_PROGRESS (a resume), live in `bkit workflows start`
  // (commands/workflow/workflows.test.ts). Each workflow must call it under
  // its own name.
  const read = (workflow: string) =>
    fs.readFileSync(path.join(REPO_ROOT, `.bkit/core/workflows/bkit-${workflow}.md`), "utf-8");
  const startCalls = (text: string, workflow: string) => [
    ...fences(text)
      .join("\n")
      .matchAll(new RegExp(`"\\{BKIT\\}" workflows start --workflow=${workflow}\\b`, "g")),
  ];

  for (const workflow of ["design", "plan", "debug", "ship"]) {
    it(`bkit-${workflow}.md opens its run with bkit workflows start --workflow=${workflow}`, () => {
      const calls = startCalls(read(workflow), workflow);
      expect(calls, `bkit workflows start for "${workflow}"`).toHaveLength(1);
    });
  }

  // A compacted build chat reads its open question back with a second call.
  it("bkit-build.md opens its run with bkit workflows start --workflow=build", () => {
    const content = read("build");
    const from = content.indexOf("\n## After a compaction\n");
    const to = content.indexOf("\n## ", from + 1);
    expect(from, "no § After a compaction").toBeGreaterThanOrEqual(0);
    expect(to, "§ After a compaction has no end").toBeGreaterThan(from);
    const outside = content.slice(0, from) + content.slice(to);
    expect(startCalls(outside, "build"), "outside § After a compaction").toHaveLength(1);
    expect(startCalls(content.slice(from, to), "build"), "in § After a compaction").toHaveLength(1);
  });
});

// ---------------------------------------------------------------------------
// NEGATIVE — no workflow hand-appends a status or ledger row
// ---------------------------------------------------------------------------

describe("no workflow bash block appends to status.jsonl or .bkit/issues.jsonl with >> (#467)", () => {
  // Status rows go through `bkit status row` / `steps done|finish` / `workflows *` /
  // `status meta`; feature rows through `bkit roadmap feature`. A raw `>>`
  // bypasses the row shape and the fail-open contract those commands own.
  const TARGET =
    />>\s*"?[^\s"]*(?:\$STATUS\b|\{STATUS\}|status\.jsonl|issues\.jsonl|\$ISSUES_JSONL\b)/;
  for (const workflow of ["design", "plan", "build", "debug", "ship"]) {
    it(`bkit-${workflow}.md`, () => {
      const content = fs.readFileSync(
        path.join(REPO_ROOT, `.bkit/core/workflows/bkit-${workflow}.md`),
        "utf-8",
      );
      const hits = fences(content)
        .flatMap((f) => f.split("\n"))
        .filter((l) => TARGET.test(l));
      expect(hits).toEqual([]);
    });
  }

  it("RED-PROOF: the hand-append shapes are caught", () => {
    for (const line of [
      `jq -nc --arg t "$(date -u +%FT%TZ)" '{type:"ship-merged-on-entry", workflow:"ship", at:$t}' >> "$STATUS"`,
      `printf '%s\\n' "$ROADMAP_LINE" >> .bkit/issues.jsonl`,
      `printf '%s\\n' "$ROADMAP_LINE" >> "$WT/.bkit/issues.jsonl"`,
      `jq -nc '{}' >> "$ISSUES_JSONL"`,
      `jq -nc '{}' >> "{STATUS}"`,
    ]) {
      expect(TARGET.test(line), line).toBe(true);
    }
    expect(TARGET.test(`jq -nc '{}' >> "$OUTBOX/pre-merge-snapshot.jsonl"`)).toBe(false);
  });
});

describe("bkit-ship.md — Step 6 SHIPPED row comes from bkit roadmap feature --strict (#380)", () => {
  const step6 = () => section(readShip(), /^## .*Step 6 —/, /^### .*Gate 6/);

  it("appends the SHIPPED row mechanically into the worktree ledger, not through the update-docs prompt", () => {
    const block = fences(step6()).find((f) => /"\{BKIT\}" roadmap feature\b/.test(f));
    expect(block, "Step 6 bkit roadmap feature block not found").toBeDefined();
    expect(block!).toContain(
      '"{BKIT}" roadmap feature --root="{WORKTREE_PATH}" --workflow=ship --fid="{FID}" --step=ship-update-docs --strict',
    );
    const prompt = fs.readFileSync(
      path.join(REPO_ROOT, ".bkit/core/prompts/bkit-ship-update-docs.md"),
      "utf-8",
    );
    expect(prompt).not.toMatch(/issues\.jsonl/);
  });

  it("a row that did not land stops the step — no re-grep of the ledger", () => {
    // `--strict` exits 1 when nothing was appended (commands/workflow/roadmap.test.ts),
    // so a BUILT row from the build close cannot green it, nor a failed append.
    const block = fences(step6()).find((f) => /"\{BKIT\}" roadmap feature\b/.test(f))!;
    expect(block).toMatch(/--strict >\/dev\/null \|\| exit 1/);
    expect(block).not.toMatch(/SHIPPED_HIT|issues\.jsonl|roadmap fold|DOCS_VERDICT/);
  });
});

// ---------------------------------------------------------------------------
// POSITIVE — canonical 11 ship-* step-key set
// ---------------------------------------------------------------------------

describe("bkit-ship.md — canonical 11 ship-* step-key set", () => {
  it("bkit-ship.md — canonical 11 ship-* step-key set publishes the canonical 11 ship-* step-key set (no invented names)", () => {
    // Finding 7: agents invent step names. Every canonical key is written, and
    // nothing else is. `ship-close-workflow` is written by `workflows close --flush`
    // (commands/workflow/workflows-close.test.ts); every other key by a
    // `bkit steps done|finish --step=<key>` call.
    const lines = fencedLinesByStep(readShip()).map((l) => l.line);
    const written = writtenStepKeys(lines);
    expect(CANONICAL_SHIP_STEP_KEYS.filter((k) => !written.has(k))).toEqual([]);
    expect([...written].filter((k) => !CANONICAL_SHIP_STEP_KEYS.includes(k))).toEqual([]);
    // Nothing anywhere names a ship step outside the set.
    const named = [...readShip().matchAll(/--step=(ship-[a-z-]+)/g)].map((m) => m[1]!);
    expect(named.filter((k) => !CANONICAL_SHIP_STEP_KEYS.includes(k))).toEqual([]);
  });
});

// ---------------------------------------------------------------------------
// POSITIVE — the merge is pinned to the gated head
// ---------------------------------------------------------------------------

describe("bkit-ship.md — the merge is pinned to the head the gate passed", () => {
  it("never merges through raw gh pr merge", () => {
    expect(readShip()).not.toMatch(/gh\s+pr\s+merge\b/);
  });

  it("the merge gate runs before bkit prs merge, which is pinned to the gate's head", () => {
    const step = section(readShip(), /^## .*Step \d+ — Merge Gate \+ Merge PR/, /^### .*Gate/);
    expect(step, "Merge Gate + Merge PR section not found").not.toBe("");
    const gate = step.indexOf('"{BKIT}" runs gate --pr="{PR_NUMBER}"');
    const merge = step.indexOf('"{BKIT}" prs merge --number="{PR_NUMBER}"');
    expect(gate, "bkit runs gate --pr not found").toBeGreaterThan(-1);
    expect(merge, "bkit prs merge not found").toBeGreaterThan(-1);
    expect(gate).toBeLessThan(merge);
    expect(step).toContain("hold `mergeHead` as `GATE_HEAD`");
    expect(step).toMatch(
      /"\{BKIT\}" prs merge [^\n]*--match-head="\{GATE_HEAD\}"[^\n]*--expect-merged/,
    );
  });

  it("F4a: the merge gate is handed the run's status log, and snapshots before deciding", () => {
    const gate = fencedLinesByStep(readShip()).find((l) =>
      /"\{BKIT\}" runs gate --pr="\{PR_NUMBER\}"/.test(l.line),
    );
    expect(gate, "merge gate invocation not found").toBeDefined();
    expect(gate!.line).toMatch(/--file="\{STATUS\}"/);
    expect(gate!.line).toMatch(/--snapshot="\{OUTBOX\}\/pre-merge-snapshot\.jsonl"/);
  });
});

// ---------------------------------------------------------------------------
// POSITIVE — dev writes live in commands
// ---------------------------------------------------------------------------

describe("bkit-ship.md — dev writes live in commands", () => {
  it("no fence checks out, commits to or pushes dev by hand; close and flush do", () => {
    const ship = readShip();
    expect(ship).not.toMatch(/locks acquire --kind=dev\b/);
    expect(ship).not.toMatch(/\btrap\b/);
    const lines = fencedLinesByStep(ship).map((l) => l.line);
    expect(lines.some((l) => /\bgit (?:checkout|switch) dev\b/.test(l))).toBe(false);
    expect(lines.some((l) => /\bgit push\b.*\bdev\b/.test(l))).toBe(false);
    expect(
      lines.some((l) => /"\{BKIT\}" workflows close --workflow=ship\b.*--flush\b/.test(l)),
    ).toBe(true);
    expect(
      lines.some((l) =>
        /"\{BKIT\}" workflows handover --post --workflow=ship\b.*--flush\b/.test(l),
      ),
    ).toBe(true);
  });

  it("no fence runs branches sync-dev; the close and the flush bring local dev level", () => {
    const lines = fencedLinesByStep(readShip()).map((l) => l.line);
    expect(lines.filter((l) => /"\{BKIT\}" branches sync-dev\b/.test(l))).toEqual([]);
    expect(
      lines.some((l) => /"\{BKIT\}" workflows close --workflow=ship\b.*--flush\b/.test(l)),
    ).toBe(true);
    expect(
      lines.some((l) =>
        /"\{BKIT\}" workflows handover --post --workflow=ship\b.*--flush\b/.test(l),
      ),
    ).toBe(true);
  });
});

// ---------------------------------------------------------------------------
// Workflow-markdown invariants of the merge path
// ---------------------------------------------------------------------------

describe("bkit-ship.md — build-challenge remediation regressions", () => {
  // Path B integrates through `bkit branches sync --merge`: the command carries the
  // run's uncommitted work, merges origin/dev, unions the ledgers and commits, so the
  // workflow itself runs no `ledgers commit`, `git commit` or forced push in Integrate.
  it("F1: Integrate merges origin/dev through bkit branches sync --merge and commits nothing by hand", () => {
    const integrate = fencedLinesByStep(readShip())
      .filter((l) => l.step === "Integrate (Path B only)")
      .map((l) => l.line);
    const merge = integrate.filter((l) => /"\{BKIT\}" branches sync --merge\b/.test(l));
    expect(merge).toHaveLength(1);
    expect(merge[0]).toMatch(/--fid="\{FID\}"/);
    expect(merge[0]).toMatch(/--file="\{STATUS\}"/);
    expect(merge[0]).toMatch(
      /--sentinel="docs\/plans\/\{YYYYMM\}\/logs\/\{FID\}\/\.rebase-failed"/,
    );
    expect(
      integrate.filter((l) =>
        /ledgers commit|\bgit (commit|rebase|merge)\b|--mode=feature/.test(l),
      ),
    ).toEqual([]);
  });

  // Finding 2 (HIGH): jq rejects a single-quoted program containing a shell
  // `${...}` (shell does not expand inside single quotes, and `${` is a jq
  // syntax error), so the row is never written.
  it("F2: no single-quoted jq program carries a shell ${...} expansion", () => {
    const programs = fences(readShip())
      .flatMap((f) => f.split("\n"))
      .filter((l) => /\bjq\b/.test(l))
      .flatMap((l) => [...l.matchAll(/'([^']*)'/g)].map((m) => m[1]!));
    expect(programs.filter((p) => p.includes("${"))).toEqual([]);
  });

  // Integration never asks GitHub to author the merge: a server-side update-branch
  // ignores `merge=union`, so the ledgers conflict on the server while a local merge
  // is clean. Neither the bkit verb nor the raw gh call appears in ship.
  it("F3: ship never requests a server-side update-branch, through bkit or raw gh", () => {
    const lines = fencedLinesByStep(readShip()).map((l) => l.line);
    expect(lines.filter((l) => /prs update-branch\b/.test(l))).toEqual([]);
    expect(lines.filter((l) => /gh\s+pr\s+update-branch\b/.test(l))).toEqual([]);
  });

  // Finding 5 (MEDIUM): gate code 11 (in progress — poll) must route to the poll
  // step alongside the other poll-able codes, not fall through to Failure Path.
  it("F5: gate code 11 (poll) routes to Step 9 alongside codes 10 and 14", () => {
    const lines = readShip().split("\n");
    const idx = lines.findIndex((l) => /\bexit 11\b/.test(l));
    expect(idx, "code 11 must have a routing lead-in").toBeGreaterThan(-1);
    expect(lines[idx]).toMatch(/\b14\b/);
    expect(lines[idx]).toMatch(/\b10\b/);
    expect(lines[idx], "codes 10/11/14 route on the printed next").toMatch(/`next`.*step-9/);
    const arm = nextArms(lines.slice(idx).join("\n"), "step-9").slice(0, 1).join("");
    expect(arm, "codes 10/11/14 must route to Step 9").toContain("Step 9");
    expect(arm, "codes 10/11/14 must not route to Failure Path").not.toContain("Failure Path");
    expect(readShip()).not.toMatch(/counters route --name=MERGE_ATTEMPT/);
  });

  it("Step 10 routes via runs gate and prs merge next output with zero counters route MERGE_ATTEMPT blocks and fewer than 34 condition lines", () => {
    const ship = readShip();
    const revalidate = section(ship, /^## .*Step 9 —/, /^## /);
    const merge = section(ship, /^## .*Step 10 —/, /^## /);
    expect(ship).not.toMatch(/counters route --name=MERGE_ATTEMPT/);
    expect(
      merge.split("\n").filter((line) => /\*\*(?:If|Else)\*\*/.test(line)).length,
    ).toBeLessThan(34);

    const calls = (command: RegExp) => fences(merge).filter((block) => command.test(block));
    const gates = calls(/"\{BKIT\}" runs gate\b/);
    const merges = calls(/"\{BKIT\}" prs merge\b/);
    expect(gates).toHaveLength(2);
    expect(merges).toHaveLength(2);
    for (const call of gates) expect(call).toContain('--record="{STATUS}"');
    for (const call of merges) {
      expect(call).toContain("--ship-retry");
      expect(call).toContain('--file="{STATUS}"');
    }

    for (const [next, destination] of [
      ["merge", "GATE_HEAD"],
      ["step-3", "Step 3"],
      ["step-9", "Step 9"],
      ["regenerate", "branches regenerate"],
      ["ask", "Merge Question"],
      ["failure", "Failure Path"],
    ] as const) {
      expect(nextArms(merge, next).join("\n"), next).toContain(destination);
    }
    expect(merge).toMatch(/`limitNext`[^\n]*LIMIT_NEXT/);
    for (const [name, held] of [
      ["mergeRounds", "MERGE_ROUNDS"],
      ["mergeMax", "MERGE_MAX"],
      ["mergeAsk", "MERGE_ASK"],
    ] as const) {
      expect(merge).toMatch(new RegExp(`\`${name}\`.*${held}`));
    }
    // A count the engine could not read prints no `next`: that run must not go on to merge.
    const unrouted = /(?:\bno\b|missing|without)[^\n]*`next`|`next`[^\n]*(?:missing|absent|empty)/i;
    for (const block of [revalidate, merge]) {
      const lines = block.split("\n").filter((line) => unrouted.test(line));
      expect(lines.join("\n")).toContain("Failure Path");
    }
  });

  it("Step 10 fails a prs merge result only on its always-printed fields, and holds the limit fields only when printed", () => {
    const step10 = section(readShip(), /^## .*Step 10 —/, /^## /);
    const sub2 = section(step10, /^2\. /, /^3\. /);
    const arm = bulletArms(sub2, /^(\s*)- \*\*If\*\* exit 0, 5\b/).join("\n");
    expect(arm, "no gh-backed result arm in sub-step 2").not.toBe("");
    const sentences = arm.split(/\n|(?<=[.;])\s+/);

    // `mergePr` and `mergeRoute` (prs.ts) print these three on a merged, revalidate, integrate
    // and stop result. The limit fields are left out of a merged PR's result.
    const failing = sentences
      .filter((s) => /\b(?:missing|absent|without|no|not printed)\b/i.test(s))
      .filter((s) => s.includes("Failure Path"));
    expect(failing, "no rule for a result that lacks a field").not.toEqual([]);
    for (const sentence of failing) {
      for (const field of ["`next`", "`verdict`", "`failures`"]) expect(sentence).toContain(field);
      expect(sentence).not.toMatch(/sub-step 1|`(?:merge(?:Rounds|Max|Ask)|limitNext)`/);
    }

    const held = sentences.filter((s) => s.includes("sub-step 1")).join(" ");
    expect(held, "the arm no longer holds the sub-step 1 fields").toMatch(/\bprinted\b/);
    expect(held).toMatch(/\b(?:not null|non-null)\b/);
  });
});

// ---------------------------------------------------------------------------
// The auto-route marker
// ---------------------------------------------------------------------------
//
// The squash subject carries `bkit [auto route]` when the issue holds `bkit:auto`,
// which admits a post-merge `dev` CI run through bkit-cloud.yml's free-tier gate.
// `{LABELS}` is an MCP-derived value, never a shell variable, and `$GITHUB_ENV`
// applies only BETWEEN workflow steps. Step 10 re-reads the labels from the tracker
// right before the merge and hands them to `bkit prs merge --label=`, which appends
// the suffix itself (commands/workflow/prs.test.ts); the behavioural check lives in
// audits/templates/auto-route-marker.integration.test.ts.
describe("bkit-ship.md — #363: the auto-route marker comes from labels re-read at the merge", () => {
  it("no cross-Bash-tool-call handoff survives anywhere in the workflow", () => {
    const ship = readShip();
    expect(ship).not.toContain("BKIT_AUTO_ROUTE_FILE");
    expect(ship).not.toMatch(/>>\s*"\$GITHUB_ENV"/);
    expect(ship).not.toMatch(/\$\{LABELS:-\}/);
    expect(ship).not.toContain("gh issue view");
  });

  it("Step 10 re-reads the labels through the tracker and passes them to the merge", () => {
    const step = section(readShip(), /^## .*Step \d+ — Merge Gate \+ Merge PR/, /^### .*Gate/);
    const reread = step.search(/"\{BKIT\}" issues fetch --issue="\{ISSUE_ID\}" --outbox=/);
    const merge = step.indexOf('"{BKIT}" prs merge');
    expect(reread, "no tracker re-read in Step 10").toBeGreaterThan(-1);
    expect(reread).toBeLessThan(merge);
    expect(step).toMatch(/"\{BKIT\}" prs merge [^\n]*\{LABEL_FLAGS\}/);
    // With no issue there is nothing to re-read: no tracker call, `{LABEL_FLAGS}` empty.
    expect(step).toContain("**Skip if** `ISSUE_ID` empty");
  });
});

// ---------------------------------------------------------------------------
// Failure Path — markdown contract
// ---------------------------------------------------------------------------

describe("bkit-ship.md — Failure Path single-write contract", () => {
  // The state half (workflow-failed row, rebase abort, lock release, sentinel
  // clearing) is `bkit workflows fail`; the one-commit, one-push flush (reconcile
  // through a throwaway origin/dev checkout, keeping the record in the book root
  // when the push is refused) is `bkit workflows handover
  // --flush` — in commands/workflow/workflows-close.test.ts and workflows.test.ts.
  it("records the failure through bkit workflows fail, booked where the runtime books", () => {
    const fence = fences(failurePathBlock(readShip())).find((f) =>
      /"\{BKIT\}" workflows fail --post --issue="\{ISSUE_ID\}" --workflow=ship\b/.test(f),
    );
    expect(fence, "no bkit workflows fail in the Failure Path").toBeDefined();
    expect(fence!).toMatch(/workflows fail .*--token=\{LOCK_TOKEN\}/);
  });

  it("flushes through bkit workflows handover --flush, once", () => {
    const calls = fences(failurePathBlock(readShip())).filter((f) =>
      /"\{BKIT\}" workflows handover --post --workflow=ship [^\n]*--flush/.test(f),
    );
    expect(calls).toHaveLength(1);
    expect(calls[0]).toMatch(/--worktree="\{WORKTREE_PATH\}"/);
  });

  it("runs no git push, commit or second write of its own", () => {
    const block = failurePathBlock(readShip());
    expect(countLines(block, /git (-C "[^"]+" )?(push|commit)\b/)).toBe(0);
    expect(countLines(block, /ledgers (commit|union)\b/)).toBe(0);
    expect(countLines(block, /ship aborted/)).toBe(0);
    expect(countLines(block, /2>\/dev\/null \|\| true/)).toBe(0);
  });

  it("the Failure Path re-runs workflows fail without --next-step only on the --next-step refusal", () => {
    const block = failurePathBlock(readShip());
    const reruns = block.split("\n").filter((l) => /\*\*If\*\*.*without `--next-step`/.test(l));
    expect(reruns, "no re-run line without --next-step").toHaveLength(1);
    const rerun = reruns.join("\n");
    expect(rerun).not.toMatch(/exit 2\b/);
  });

  it("does not route any step back into the Failure Path", () => {
    expect(countLines(failurePathBlock(readShip()), /→ \*\*Failure Path\*\*/)).toBe(0);
  });

  it("writes .deferred-blocked with touch under BOOK_ROOT", () => {
    const writer = readShip()
      .split("\n")
      .find((line) => /touch.*\.deferred-blocked/.test(line));
    expect(writer, "no 'touch ... .deferred-blocked' writer").toBeTruthy();
    expect(writer).toContain("{BOOK_ROOT}");
  });

  it("gitignores routing sentinels in the rendered file and the template source", () => {
    for (const rel of [".gitignore", ".bkit/shared/gitignore"]) {
      const text = fs.readFileSync(path.join(REPO_ROOT, rel), "utf-8");
      expect(text).toContain("docs/plans/*/logs/**/.deferred-blocked");
      expect(text).toContain("docs/plans/*/logs/**/.rebase-failed");
    }
  });

  it("wires bkit ledgers into exactly 1 bash region", () => {
    // Commit + Push Bookkeeping. The Integrate merge commit, the Failure Path flush,
    // the re-validate bookkeeping check and the close flush run inside commands.
    expect(ledgersBlocks(readShip())).toHaveLength(1);
  });

  it("every bkit ledgers stage / commit stops the step on a non-zero exit", () => {
    // Guarded with `|| { ...; exit 1; }`, or the fence's last command, whose
    // exit is the block's.
    expect(unguardedLedgerCalls(readShip())).toEqual([]);
  });
});

// ---------------------------------------------------------------------------
// Issue-less runs and the main guard
// ---------------------------------------------------------------------------
//
// A ship with no issue warns and continues: no tracker read, label or board call
// runs. Ship never opens or merges into `main`: the engine refuses (`worktrees
// setup` on `dev` / `main`, `prs open --base=main`, `prs merge` of a non-dev PR),
// and the MCP merge fallback asserts the base itself.
describe("bkit-ship.md — issue-less runs and the main guard", () => {
  const SKIP = "**Skip if** `ISSUE_ID` empty";
  /** Index of the first line after `start` matching `re`. */
  const nextAfter = (lines: string[], start: number, re: RegExp) =>
    lines.findIndex((l, i) => i > start && re.test(l));
  const step10 = () =>
    section(readShip(), /^## .*Step \d+ — Merge Gate \+ Merge PR/, /^### .*Gate/);

  /** The tracker blocks (`github`, `linear`, `jira`, `true`) of a text, each as its own string. */
  const blocks = (text: string) =>
    [
      ...text.matchAll(
        /<!-- bkit:tracker (github|linear|jira|true) start -->([\s\S]*?)<!-- bkit:tracker \1 end -->/g,
      ),
    ].map((m) => ({ kind: m[1]!, text: m[0] }));

  it("Step 10 label re-read skips when ISSUE_ID is empty", () => {
    // One engine re-read in a tracker true block; the MCP is only its exit-80 fallback.
    const wired = blocks(step10()).filter((b) => b.text.includes("issues fetch"));
    expect(wired).toHaveLength(1);
    for (const b of wired) expect(b.text, b.kind).toContain(SKIP);
    expect(step10()).toContain(
      "empty when no tracker is wired<!-- bkit:tracker true start --> or `ISSUE_ID` is empty<!-- bkit:tracker true end -->",
    );
  });

  it("naming warning comes from worktrees setup, which reads the issue only when there is one", () => {
    const step1 = section(readShip(), /^## .*Step 1 — /, /^### /);
    const setup = step1.split("\n").find((l) => l.includes('"{BKIT}" worktrees setup'));
    expect(setup, "no worktrees setup line").toBeDefined();
    // An empty ISSUE_ID is contained in every branch name, so it is dropped, never passed.
    expect(setup).toMatch(/<!-- bkit:tracker true start --> --issue="\{ISSUE_ID\}"/);
    expect(step1).toContain("**If** `ISSUE_ID` empty → drop `--issue`");
    expect(step1).toContain("**If** `branchWarning` non-null → emit it → continue.");
  });

  it("Step 10 MCP merge asserts base dev", () => {
    const step = step10();
    const exit80 = step.indexOf("**If** exit 80");
    const merge = step.indexOf("merge_pull_request");
    expect(exit80, "no exit 80 route on the merge").toBeGreaterThan(-1);
    expect(merge).toBeGreaterThan(exit80);
    const between = step.slice(exit80, merge);
    expect(between).toContain("`base.ref` = `dev`");
    expect(between).toContain("**Failure Path**");
  });

  it("Step 11.3 labels skip when ISSUE_ID is empty", () => {
    const lines = section(readShip(), /^## .*Step 11 — Close Workflow/, /^### .*Gate/).split("\n");
    const start = lines.findIndex((l) => /^3\. /.test(l));
    const end = nextAfter(lines, start, /^4\. /);
    expect(start).toBeGreaterThanOrEqual(0);
    const item = lines.slice(start, end).join("\n");
    const all = blocks(item);
    expect(all.length, "no tracker blocks in sub-step 3").toBe(1);
    expect(item).toContain('"{BKIT}" issues labels --write --phase=merged');
    for (const b of all) expect(b.text, b.kind).toContain(SKIP);
  });

  it("a ship on dev or main prints the engine refusal and stops", () => {
    const ship = readShip();
    const at = ship.indexOf('"{BKIT}" worktrees setup --workflow=ship');
    expect(at).toBeGreaterThan(-1);
    const route = ship.slice(at, ship.indexOf("8. Enter the worktree", at));
    expect(route).toContain("**If** exit 7");
    expect(route).toContain("**STOP**");
    expect(route).toContain('"{BKIT}" locks release --kind=workflow --workflow=ship');
  });
});

// ---------------------------------------------------------------------------
// Red CI names /bkit-debug (#911)
// ---------------------------------------------------------------------------

/** A list bullet with the continuation lines that follow it, up to the next bullet. */
function bullets(block: string): string[] {
  const out: string[] = [];
  for (const line of block.split("\n")) {
    if (/^\s*- /.test(line) || out.length === 0) out.push(line);
    else out[out.length - 1] += `\n${line}`;
  }
  return out;
}

/** Top-level route arms (three-space `- **If**` / `- **Else**` bullets) of one block. */
function routeArms(block: string): string[] {
  const out: string[] = [];
  for (const line of block.split("\n")) {
    if (/^ {3}- \*\*(If|Else)\*\*/.test(line)) out.push(line);
    else if (out.length > 0) out[out.length - 1] += `\n${line}`;
  }
  return out;
}

/** Bullets that end in the Failure Path or the Merge Question, bar a bare `Else` fall-through. */
function redRouteBullets(arm: string): string[] {
  return bullets(arm).filter(
    (x) =>
      /Failure Path|Merge Question/.test(x) &&
      !/^\s*- \*\*Else\*\* → \*\*Failure Path\*\*\.?\s*$/m.test(x),
  );
}

const HOLDS_DEBUG = /\/bkit-debug \{FID\}/;

describe("bkit-ship.md — red CI names /bkit-debug", () => {
  it("Step 10 holds /bkit-debug {FID} as NEXT_STEP on every red-run route to the Failure Path or the Merge Question, and on no other", () => {
    const step10 = section(readShip(), /^## .*Step 10 — /, /^## /);
    const sub1 = section(step10, /^1\. Assert the gate/, /^2\. /);
    // The engine prints `nextStep` on red-run routes only (runs.test.ts), so one hold covers them.
    const hold = /^.*`nextStep`.*`NEXT_STEP`.*$/m;
    expect(sub1, "sub-step 1 holds the printed nextStep").toMatch(hold);
    const regenerable = nextArms(sub1, "regenerate").join("\n");
    const red = [
      regenerable,
      nextArms(sub1, "failure").join("\n"),
      nextArms(sub1, "ask").join("\n"),
    ];
    expect(red[1]).toContain("Failure Path");
    expect(red[2]).toContain("Merge Question");
    expect(regenerable).toMatch(HOLDS_DEBUG);
    expect(regenerable).toMatch(/unchanged[^\n]*NEXT_STEP|NEXT_STEP[^\n]*unchanged/);
    for (const b of redRouteBullets(regenerable)) {
      expect(b, `no NEXT_STEP held on: ${b.split("\n")[0]}`).toMatch(/NEXT_STEP/);
    }
    for (const next of ["merge", "step-3", "step-9"]) {
      const arm = nextArms(sub1, next).join("\n");
      expect(arm, `no arm for next = ${next}`).not.toBe("");
      expect(arm, "a non-red arm holds NEXT_STEP").not.toMatch(/NEXT_STEP|\/bkit-debug/);
    }
  });

  it("Step 2 holds NEXT_STEP on a failed check in the CI wait of a PR ship opened", () => {
    const step2 = section(readShip(), /^## .*Step 2 — /, /^## /);
    const sub5 = section(step2, /^5\. \*\*If\*\* `SHIP_OPENED_PR` = true/, /^6\. /);
    expect(sub5).not.toBe("");
    const route = sub5.slice(sub5.indexOf("Route:"));
    const failedArms = bullets(route).filter((b) =>
      /check concluded (?:red|failure)|^\s*- \*\*Else\*\* → \*\*Failure Path\*\*/.test(b),
    );
    expect(failedArms.length).toBeGreaterThanOrEqual(2);
    for (const b of failedArms) {
      expect(b, "Step 2 failed check holds no NEXT_STEP").toMatch(/NEXT_STEP/);
      expect(sub5).toMatch(HOLDS_DEBUG);
    }
  });

  it("Step 2 passes every CI wait exit above 1 through and ends the turn on exit 81", () => {
    const step2 = section(readShip(), /^## .*Step 2 — /, /^## /);
    const sub5 = section(step2, /^5\. \*\*If\*\* `SHIP_OPENED_PR` = true/, /^6\. /);
    expect(sub5).toContain("--until=present --budget-s=120 || exit $?");
    expect(sub5).toContain("--until=completed || WAIT_EXIT=$?");
    expect(sub5).toContain('[ "$WAIT_EXIT" -le 1 ] || exit "$WAIT_EXIT"');
    const route = sub5.slice(sub5.indexOf("Route:"));
    expect(bullets(route)[1]).toMatch(/\*\*If\*\* exit 81 → end turn, re-run this block\./);
  });

  it("Step 2's exit-80 arm stops on a cancelled, action-required or stale check without naming /bkit-debug", () => {
    const step2 = section(readShip(), /^## .*Step 2 — /, /^## /);
    const sub5 = section(step2, /^5\. \*\*If\*\* `SHIP_OPENED_PR` = true/, /^6\. /);
    const route = sub5.slice(sub5.indexOf("Route:"));
    const arm = routeArms(route).find((a) => /^ {3}- \*\*If\*\* exit 80\b/.test(a));
    expect(arm, "no exit 80 arm").toBeDefined();
    const subs = bullets(arm!.split("\n").slice(1).join("\n"));
    const required = [/cancelled/i, /action[ -]required/i, /stale/i, /Failure Path/];
    const forbidden = [HOLDS_DEBUG, /concluded failure/];
    const stopArms = subs
      .filter((b) => required.every((r) => r.test(b)))
      .filter((b) => !forbidden.some((r) => r.test(b)));
    const stop = subs.indexOf(stopArms[0]!);
    expect(stop, "no sub-bullet stops on a cancelled/action-required/stale check").toBeGreaterThan(
      -1,
    );
    const elseIdx = subs.findIndex((b) => /^\s*- \*\*Else\*\* → next sub-step/.test(b));
    expect(elseIdx).toBeGreaterThan(-1);
    expect(stop, "the stop arm must sit before the Else → next sub-step arm").toBeLessThan(elseIdx);
  });

  it("Step 2's exit-80 arm continues only when every check passed and sends a timed-out, startup-failure or error check to /bkit-debug", () => {
    const step2 = section(readShip(), /^## .*Step 2 — /, /^## /);
    const sub5 = section(step2, /^5\. \*\*If\*\* `SHIP_OPENED_PR` = true/, /^6\. /);
    const route = sub5.slice(sub5.indexOf("Route:"));
    const arm = routeArms(route).find((a) => /^ {3}- \*\*If\*\* exit 80\b/.test(a));
    expect(arm, "no exit 80 arm").toBeDefined();
    const subs = bullets(arm!.split("\n").slice(1).join("\n"));
    const elseIdx = subs.findIndex((b) => /^\s*- \*\*Else\*\* → next sub-step/.test(b));
    expect(elseIdx).toBeGreaterThan(-1);
    // The continue arm states its condition: every check passed.
    expect(subs[elseIdx]!, "the next-sub-step bullet has no every-check-passed condition").toMatch(
      /every check passed/i,
    );
    // A timed-out, startup-failure or error check holds /bkit-debug and goes to the Failure Path, before the continue arm.
    const needed = [
      /timed[ -]out/i,
      /startup[ -]failure/i,
      /\berror\b/i,
      HOLDS_DEBUG,
      /NEXT_STEP/,
      /Failure Path/,
    ];
    const debugArms = subs.filter((b) => needed.every((r) => r.test(b)));
    expect(
      debugArms.length,
      "no sub-bullet sends timed out / startup failure / error to /bkit-debug",
    ).toBe(1);
    expect(subs.indexOf(debugArms[0]!)).toBeLessThan(elseIdx);
  });

  it("Step 2's exit-80 arm reads check-run conclusions, not the combined commit status", () => {
    const step2 = section(readShip(), /^## .*Step 2 — /, /^## /);
    const sub5 = section(step2, /^5\. \*\*If\*\* `SHIP_OPENED_PR` = true/, /^6\. /);
    const route = sub5.slice(sub5.indexOf("Route:"));
    const arm = routeArms(route).find((a) => /^ {3}- \*\*If\*\* exit 80\b/.test(a));
    expect(arm, "no exit 80 arm").toBeDefined();
    const line = arm!.split("\n")[0]!;
    expect(line).toMatch(/get_check_runs|actions_list/);
    expect(line).not.toMatch(/get_status/);
  });

  it("the Merge Question's Stop arm names NEXT_STEP when held and Try again clears it", () => {
    const mq = section(readShip(), /^## .*Merge Question$/, /^### /);
    const tryAgain = section(
      mq,
      /^ {3}- \*\*If\*\* the answer is `Try again`/,
      /^ {3}- \*\*If\*\* the answer is `Stop`/,
    );
    expect(tryAgain).toMatch(/clear[^.\n]*NEXT_STEP/);
    const stopArm = section(mq, /^ {3}- \*\*If\*\* the answer is `Stop`/, /^ {3}- \*\*Else\*\*/);
    expect(stopArm).toContain("step 3");
    const stopSteps = mq.slice(mq.search(/^3\. /m));
    expect(stopSteps, "Stop handover lacks Next step line").toMatch(/Next step: \{NEXT_STEP\}/);
    expect(stopSteps).toMatch(/final message/);
    expect(stopSteps).toMatch(/NEXT_STEP[^\n]*held|held[^\n]*NEXT_STEP/);
  });

  it("Close Workflow routes a red squash capstone to the Failure Path holding NEXT_STEP", () => {
    const step11 = section(readShip(), /^## .*Step 11 — /, /^## /);
    const gate = section(step11, /^1\. Assert that the capstone/, /^2\. /);
    expect(gate, "no Route: after runs gate --capstone-only").toMatch(/Route:/);
    const route = gate.slice(gate.indexOf("Route:"));
    expect(route).toMatch(/Failure Path/);
    expect(route).toMatch(/NEXT_STEP/);
    expect(route).toMatch(HOLDS_DEBUG);
  });

  it("the Failure Path passes --next-step only when NEXT_STEP is held and ends the final message with it", () => {
    const block = failurePathBlock(readShip());
    const fence = fences(block).find((f) => /workflows fail --post/.test(f));
    expect(fence, "workflows fail fence lacks --next-step=").toMatch(/--next-step=/);
    const step1 = section(block, /^1\. /, /^2\. /);
    expect(step1.replace(/```bash[\s\S]*?```/g, "")).toMatch(
      /--next-step[^\n]*NEXT_STEP|NEXT_STEP[^\n]*--next-step/,
    );
    const step6 = block.slice(block.search(/^6\. /m));
    expect(step6).toMatch(/Next step:/);
    expect(step6.indexOf("Next step:")).toBeGreaterThan(step6.indexOf("ship-summary.md"));
  });

  it("the Failure Path re-runs workflows fail without --next-step on the --next-step refusal exit", () => {
    const block = failurePathBlock(readShip());
    const step1 = section(block, /^1\. /, /^2\. /);
    expect(step1, "no exit 6 retry without --next-step").toMatch(/exit 6/);
    expect(step1).toMatch(/without `?--next-step/);
  });
});

describe("ship PR conflict check switch", () => {
  it("ship switches the PR conflict check off for every push", () => {
    const pushLines = readShip()
      .split("\n")
      .filter((line) => line.includes("branches push"));
    expect(pushLines.length).toBeGreaterThanOrEqual(6);
    for (const line of pushLines) expect(line).toContain("BKIT_PR_CONFLICT_CHECK=false");
  });
});

describe("ship conflict sentinel coverage", () => {
  it("bkit-ship-conflict-resolve passes --sentinel on branches sync --merge", () => {
    const resolver = fs.readFileSync(
      path.join(REPO_ROOT, ".bkit/core/prompts/bkit-ship-conflict-resolve.md"),
      "utf-8",
    );
    const mergeCalls = fences(resolver)
      .flatMap((f) => f.split("\n").map((l) => l.trim()))
      .filter((l) => /\bbranches sync --merge\b/.test(l));
    expect(mergeCalls).toHaveLength(1);
    expect(mergeCalls[0]).toContain('branches sync --merge --target="{MERGE_TARGET}"');
    expect(mergeCalls[0]).toContain('--file="{STATUS}"');
    expect(mergeCalls[0]).toContain('--sentinel="$(dirname "{STATUS}")/.rebase-failed"');
  });

  it("bkit-ship passes --sentinel on every branches sync --reconcile-feature call", () => {
    const calls = fencedLinesByStep(readShip()).filter(({ line }) =>
      /"\{BKIT\}" branches sync --reconcile-feature\b/.test(line),
    );
    expect(calls.map((c) => c.step)).toEqual([
      "Verify PR (Worktree Setup + Regression Guard)",
      "Base Check",
    ]);
    for (const { line } of calls) {
      expect(line).toContain('--fid="{FID}"');
      expect(line).toContain('--file="{STATUS}"');
      expect(line).toContain('--sentinel="docs/plans/{YYYYMM}/logs/{FID}/.rebase-failed"');
    }
  });

  it("bkit-ship-conflict-resolve restores .rebase-failed on FAIL after verify-gate failure", () => {
    const resolver = fs.readFileSync(
      path.join(REPO_ROOT, ".bkit/core/prompts/bkit-ship-conflict-resolve.md"),
      "utf-8",
    );
    const step11 = section(
      resolver,
      /^11\. \*\*If\*\* `Verdict` = `FAIL`:/,
      /^\*\*Output format:\*\*/,
    );
    expect(step11).not.toBe("");
    expect(step11).not.toContain("Leave the `.rebase-failed` sentinel file in place");
    const bash = fences(step11).join("\n");
    expect(bash).toContain('"$(dirname "{STATUS}")/.rebase-failed"');
    expect(bash).toMatch(/(?:\btouch\b|>)\s*"\$\(dirname "\{STATUS\}"\)\/\.rebase-failed"/);
  });

  it("bkit-ship-conflict-resolve Step 11 writes the marker with one mkdir -p and touch line", () => {
    const resolver = fs.readFileSync(
      path.join(REPO_ROOT, ".bkit/core/prompts/bkit-ship-conflict-resolve.md"),
      "utf-8",
    );
    const step11 = section(
      resolver,
      /^11\. \*\*If\*\* `Verdict` = `FAIL`:/,
      /^\*\*Output format:\*\*/,
    );
    expect(step11).toContain("Write the `.rebase-failed` sentinel file:");
    const lines = fences(step11)
      .join("\n")
      .split("\n")
      .map((line) => line.trim())
      .filter((line) => line !== "");
    expect(lines).toEqual([
      'mkdir -p "$(dirname "{STATUS}")" && touch "$(dirname "{STATUS}")/.rebase-failed"',
    ]);
  });
});

describe("ship merge limit follows the Decision order when ask is false", () => {
  const mergeQuestion = () => section(readShip(), /^## .*Merge Question$/, /^### /);

  it("a used-up merge limit with ask false stops with a handover", () => {
    const ship = readShip();
    expect(ship, "no unattended Failure Path for a used-up merge limit").not.toMatch(
      /max-retry exhaustion/,
    );
    const mq = mergeQuestion();
    expect(mq, "the Merge Question takes its recommendation when ask is false").toMatch(
      /`MERGE_ASK` = false/,
    );
    const unattended = mq.slice(mq.search(/`MERGE_ASK` = false/));
    expect(unattended, "the recommended Stop writes the handover").toMatch(/ship-handover\.md/);
    expect(unattended).toMatch(/workflows handover --post/);
    expect(unattended, "it stops, and never goes through workflows fail").toMatch(/\*\*STOP\*\*/);
  });

  it("recommended merge Stop records its deciding step without confirming assumed items", () => {
    const mq = mergeQuestion();
    expect(mq, "the asked recommendation names its step").toMatch(
      /Recommended: A\) Stop — step (?:\d|\{n\})[^\n]*:/,
    );
    const unattended = mq.slice(mq.search(/`MERGE_ASK` = false/));
    const record = unattended.search(/decisions record[^\n]*--point=ship\.merge/);
    expect(record, "the unasked Stop is recorded as a decision").toBeGreaterThan(-1);
    expect(unattended).toMatch(/decisions record[^\n]*--step=/);
    expect(record, "the record comes before the handover is pushed").toBeLessThan(
      unattended.search(/workflows handover --post/),
    );
    // Regression: the unasked route never confirms an assumed item or touches a test exception.
    expect(unattended).not.toMatch(/--confirm|--reject|TEST EXCEPTION|test exception/i);
    const ship = readShip();
    expect(ship, "assumed items are deferred, never asked").toContain(
      "Ask nothing and wait for nothing",
    );
    expect(ship).toMatch(/decisions pending[^\n]*--defer/);
  });
});
