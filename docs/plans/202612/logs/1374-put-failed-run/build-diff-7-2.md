# partial diff coverage: d3abed9653126a45381cdb4f2de51d4fd1d88b70...HEAD has 11551 diff lines across 139 files; showing the 20 largest files, 500 lines each, at most 50000 lines in all. Say "partial diff coverage" in any verdict read from this file.
# not shown whole: .agents/plugins/bkit/skills/bkit-build/SKILL.md, .agents/plugins/bkit/skills/bkit-debug/SKILL.md, .agents/plugins/bkit/skills/bkit-design/SKILL.md, .agents/plugins/bkit/skills/bkit-plan/SKILL.md, .agents/plugins/bkit/skills/bkit-ship/SKILL.md, .agents/skills/bkit-build/SKILL.md, .agents/skills/bkit-debug/SKILL.md, .agents/skills/bkit-design/SKILL.md, .agents/skills/bkit-plan/SKILL.md, .agents/skills/bkit-ship/SKILL.md, .bkit/cli.md, .bkit/core/.bkit/cli.md, .bkit/core/.bkit/pipeline.md, .bkit/core/.bkit/README.md, .bkit/core/.bkit/templates.md, .bkit/core/.bkit/workflows.md, .bkit/core/engine/audits/repo/package-json.test.ts, .bkit/core/engine/audits/repo/vitest-child-deadline.integration.test.ts, .bkit/core/engine/audits/templates/templates.test.ts, .bkit/core/engine/audits/workflows/ship-invariants.test.ts, .bkit/core/engine/audits/workflows/skip-ci-subject-audit.test.ts, .bkit/core/engine/checks/after/managed.ts, .bkit/core/engine/checks/status-holes.test.ts, .bkit/core/engine/checks/status-holes.ts, .bkit/core/engine/commands/ci/ci.ts, .bkit/core/engine/commands/comply.ts, .bkit/core/engine/commands/conventions.test.ts, .bkit/core/engine/commands/launch.ts, .bkit/core/engine/commands/lib.ts, .bkit/core/engine/commands/workflow/branches.ts, .bkit/core/engine/commands/workflow/context.ts, .bkit/core/engine/commands/workflow/ledgers.test.ts, .bkit/core/engine/commands/workflow/local-dev.test.ts, .bkit/core/engine/commands/workflow/progress.integration.test.ts, .bkit/core/engine/commands/workflow/repo.test.ts, .bkit/core/engine/commands/workflow/review-findings.ts, .bkit/core/engine/commands/workflow/review.ts, .bkit/core/engine/commands/workflow/roadmap.test.ts, .bkit/core/engine/commands/workflow/roadmap.ts, .bkit/core/engine/commands/workflow/runs.test.ts, .bkit/core/engine/commands/workflow/runs.ts, .bkit/core/engine/commands/workflow/step-table.test.ts, .bkit/core/engine/commands/workflow/step-table.ts, .bkit/core/engine/commands/workflow/steps.test.ts, .bkit/core/engine/commands/workflow/test-identity.ts, .bkit/core/engine/commands/workflow/tests-changed.ts, .bkit/core/engine/commands/workflow/worktrees.integration.test.ts, .bkit/core/engine/commands/workflow/worktrees.ts, .bkit/core/engine/install/cloud-env.ts, .bkit/core/engine/ledgers/telemetry.ts, .bkit/core/engine/render/__snapshots__/bkit-build.none.txt, .bkit/core/engine/render/__snapshots__/bkit-debug.none.txt, .bkit/core/engine/render/__snapshots__/bkit-design.none.txt, .bkit/core/engine/render/__snapshots__/bkit-plan.none.txt, .bkit/core/engine/render/__snapshots__/bkit-ship.none.txt, .bkit/core/engine/shared/package-roots.test.ts, .bkit/core/engine/shared/package-roots.ts, .bkit/core/engine/shared/timeouts.ts, .bkit/core/workflows/bkit-build.md, .bkit/core/workflows/bkit-debug.md, .bkit/core/workflows/bkit-design.md, .bkit/core/workflows/bkit-plan.md, .bkit/core/workflows/bkit-ship.md, .bkit/instructions.md, .bkit/issues.jsonl, .bkit/pipeline.md, .bkit/README.md, .bkit/stats.jsonl, .bkit/templates.md, .bkit/templates/.husky/pre-push, .bkit/templates/docs/testing.md, .bkit/templates/slop-scan.config.json, .bkit/version, .bkit/workflows.md, .claude/commands/bkit-build.md, .claude/commands/bkit-debug.md, .claude/commands/bkit-design.md, .claude/commands/bkit-plan.md, .claude/commands/bkit-ship.md, .cursor/commands/bkit-build.md, .cursor/commands/bkit-debug.md, .cursor/commands/bkit-design.md, .cursor/commands/bkit-plan.md, .cursor/commands/bkit-ship.md, .husky/pre-push, .opencode/commands/bkit-build.md, .opencode/commands/bkit-debug.md, .opencode/commands/bkit-design.md, .opencode/commands/bkit-plan.md, .opencode/commands/bkit-ship.md, DETAILS.md, dist/checks/after/managed.js, dist/checks/status-holes.js, dist/commands/ci/ci.js, dist/commands/comply.js, dist/commands/launch.js, dist/commands/lib.js, dist/commands/workflow/branches.js, dist/commands/workflow/context.js, dist/commands/workflow/review-findings.js, dist/commands/workflow/review.js, dist/commands/workflow/roadmap.js, dist/commands/workflow/runs.js, dist/commands/workflow/step-table.js, dist/commands/workflow/test-identity.js, dist/commands/workflow/tests-changed.js, dist/commands/workflow/worktrees.js, dist/install/cloud-env.js, dist/ledgers/telemetry.js, dist/shared/package-roots.js, dist/shared/timeouts.js, docs/decisions.jsonl, docs/deferrals.jsonl, docs/deployments.md, docs/failures.jsonl, docs/knowledge.jsonl, docs/observability.md, docs/roadmap.md, docs/testing.md, package.json, scripts/gate/bkit-text-ceiling.json, slop-scan.config.json, vitest.workflows-fixture.ts

 .agents/plugins/bkit/skills/bkit-build/SKILL.md    |   2 +-
 .agents/plugins/bkit/skills/bkit-debug/SKILL.md    |   6 +-
 .agents/plugins/bkit/skills/bkit-design/SKILL.md   |   6 +-
 .agents/plugins/bkit/skills/bkit-plan/SKILL.md     |   6 +-
 .agents/plugins/bkit/skills/bkit-ship/SKILL.md     |  32 +-
 .agents/skills/bkit-build/SKILL.md                 |   2 +-
 .agents/skills/bkit-debug/SKILL.md                 |   6 +-
 .agents/skills/bkit-design/SKILL.md                |   6 +-
 .agents/skills/bkit-plan/SKILL.md                  |   6 +-
 .agents/skills/bkit-ship/SKILL.md                  |  30 +-
 .bkit/README.md                                    |   2 +-
 .bkit/cli.md                                       |   4 +-
 .bkit/core/.bkit/README.md                         |   2 +-
 .bkit/core/.bkit/cli.md                            |   4 +-
 .bkit/core/.bkit/pipeline.md                       |   2 +-
 .bkit/core/.bkit/templates.md                      |  10 +-
 .bkit/core/.bkit/workflows.md                      |  43 +-
 .../audits/repo/local-dev-reachability.test.ts     | 303 ++++++++
 .bkit/core/engine/audits/repo/package-json.test.ts |  12 +
 .../repo/vitest-child-deadline.integration.test.ts |  19 +-
 .../core/engine/audits/templates/templates.test.ts |   5 +
 .../workflows/close-squash.integration.test.ts     | 421 ++++++++++-
 .../audits/workflows/ship-invariants.test.ts       |  37 +-
 .../audits/workflows/skip-ci-subject-audit.test.ts |  11 +-
 .../engine/audits/workflows/workflow-shape.test.ts |  87 ++-
 .bkit/core/engine/checks/after/managed.ts          |   4 +-
 .bkit/core/engine/checks/status-holes.test.ts      |  28 +-
 .bkit/core/engine/checks/status-holes.ts           |  14 +-
 .bkit/core/engine/commands/ci/ci.ts                |   4 +-
 .bkit/core/engine/commands/comply.ts               |   6 +-
 .bkit/core/engine/commands/conventions.test.ts     |   2 +
 .bkit/core/engine/commands/launch.ts               |   2 +
 .bkit/core/engine/commands/lib.ts                  |   7 +-
 .../engine/commands/workflow/branches-sync.test.ts | 209 +++++-
 .../core/engine/commands/workflow/branches.test.ts | 175 ++++-
 .bkit/core/engine/commands/workflow/branches.ts    | 319 +++++---
 .bkit/core/engine/commands/workflow/context.ts     |   4 +-
 .../core/engine/commands/workflow/ledgers.test.ts  | 479 +++++++++++-
 .bkit/core/engine/commands/workflow/ledgers.ts     | 270 ++++++-
 .../engine/commands/workflow/local-dev.test.ts     | 809 +++++++++++++++++++++
 .bkit/core/engine/commands/workflow/local-dev.ts   | 367 ++++++++++
 .../commands/workflow/progress.integration.test.ts |  14 +-
 .bkit/core/engine/commands/workflow/repo.test.ts   |  38 +-
 .../engine/commands/workflow/review-findings.ts    |   2 +
 .bkit/core/engine/commands/workflow/review.ts      |   4 +
 .../core/engine/commands/workflow/roadmap.test.ts  |  10 +
 .bkit/core/engine/commands/workflow/roadmap.ts     |  19 +-
 .bkit/core/engine/commands/workflow/runs.test.ts   |  41 ++
 .bkit/core/engine/commands/workflow/runs.ts        |  30 +-
 .../engine/commands/workflow/step-table.test.ts    |  33 +-
 .bkit/core/engine/commands/workflow/step-table.ts  |  10 +-
 .bkit/core/engine/commands/workflow/steps.test.ts  |  35 +-
 .../core/engine/commands/workflow/test-identity.ts |   2 +
 .../core/engine/commands/workflow/tests-changed.ts |   4 +-
 .../commands/workflow/workflows-close.test.ts      | 260 ++++++-
 .../engine/commands/workflow/workflows.test.ts     | 352 ++++++++-
 .bkit/core/engine/commands/workflow/workflows.ts   | 187 +++--
 .../workflow/worktrees.integration.test.ts         |   2 +-
 .../engine/commands/workflow/worktrees.test.ts     |  59 ++
 .bkit/core/engine/commands/workflow/worktrees.ts   |  20 +-
 .bkit/core/engine/install/cloud-env.ts             |   4 +-
 .bkit/core/engine/ledgers/telemetry.ts             |  32 +-
 .../render/__snapshots__/bkit-build.none.txt       |   2 +-
 .../render/__snapshots__/bkit-debug.none.txt       |   6 +-
 .../render/__snapshots__/bkit-design.none.txt      |   6 +-
 .../engine/render/__snapshots__/bkit-plan.none.txt |   6 +-
 .../engine/render/__snapshots__/bkit-ship.none.txt |  30 +-
 .bkit/core/engine/shared/package-roots.test.ts     |  20 +-
 .bkit/core/engine/shared/package-roots.ts          |   5 +-
 .bkit/core/engine/shared/timeouts.ts               |   6 +
 .bkit/core/workflows/bkit-build.md                 |   2 +-
 .bkit/core/workflows/bkit-debug.md                 |   6 +-
 .bkit/core/workflows/bkit-design.md                |   6 +-
 .bkit/core/workflows/bkit-plan.md                  |   6 +-
 .bkit/core/workflows/bkit-ship.md                  |  30 +-
 .bkit/friction.jsonl                               |  82 +++
 .bkit/instructions.md                              |  29 +-
 .bkit/issues.jsonl                                 |   1 +
 .bkit/pipeline.md                                  |   2 +-
 .bkit/stats.jsonl                                  |   4 +
 .bkit/templates.md                                 |  10 +-
 .bkit/templates/.husky/pre-push                    |   2 +-
 .bkit/templates/docs/testing.md                    |   1 +
 .bkit/templates/slop-scan.config.json              |   1 +
 .bkit/version                                      |  40 +-
 .bkit/workflows.md                                 |  43 +-
 .claude/commands/bkit-build.md                     |   2 +-
 .claude/commands/bkit-debug.md                     |   6 +-
 .claude/commands/bkit-design.md                    |   6 +-
 .claude/commands/bkit-plan.md                      |   6 +-
 .claude/commands/bkit-ship.md                      |  30 +-
 .cursor/commands/bkit-build.md                     |   2 +-
 .cursor/commands/bkit-debug.md                     |   6 +-
 .cursor/commands/bkit-design.md                    |   6 +-
 .cursor/commands/bkit-plan.md                      |   6 +-
 .cursor/commands/bkit-ship.md                      |  30 +-
 .husky/pre-push                                    |   2 +-
 .opencode/commands/bkit-build.md                   |   2 +-
 .opencode/commands/bkit-debug.md                   |   6 +-
 .opencode/commands/bkit-design.md                  |   6 +-
 .opencode/commands/bkit-plan.md                    |   6 +-
 .opencode/commands/bkit-ship.md                    |  30 +-
 DETAILS.md                                         |  12 +-
 dist/checks/after/managed.js                       |   4 +-
 dist/checks/status-holes.js                        |   9 +-
 dist/commands/ci/ci.js                             |   4 +-
 dist/commands/comply.js                            |   6 +-
 dist/commands/launch.js                            |   2 +
 dist/commands/lib.js                               |   7 +-
 dist/commands/workflow/branches.js                 | 268 ++++---
 dist/commands/workflow/context.js                  |   4 +-
 dist/commands/workflow/ledgers.js                  | 238 +++++-
 dist/commands/workflow/local-dev.js                | 294 ++++++++
 dist/commands/workflow/review-findings.js          |   2 +
 dist/commands/workflow/review.js                   |   4 +
 dist/commands/workflow/roadmap.js                  |  10 +-
 dist/commands/workflow/runs.js                     |  23 +-
 dist/commands/workflow/step-table.js               |  10 +-
 dist/commands/workflow/test-identity.js            |   2 +
 dist/commands/workflow/tests-changed.js            |   4 +-
 dist/commands/workflow/workflows.js                | 173 ++++-
 dist/commands/workflow/worktrees.js                |  19 +-
 dist/install/cloud-env.js                          |   4 +-
 dist/ledgers/telemetry.js                          |  26 +-
 dist/shared/package-roots.js                       |   5 +-
 dist/shared/timeouts.js                            |   6 +
 docs/capabilities.md                               |  84 ++-
 docs/decisions.jsonl                               |   4 +
 docs/deferrals.jsonl                               |  24 +
 docs/deployments.md                                |   6 +-
 docs/failures.jsonl                                |  10 +
 docs/knowledge.jsonl                               |  18 +
 docs/observability.md                              |   8 +
 docs/roadmap.md                                    |   6 +-
 docs/testing.md                                    |  21 +-
 package.json                                       |   3 +-
 scripts/gate/bkit-text-ceiling.json                |   6 +-
 slop-scan.config.json                              |   1 +
 vitest.workflows-fixture.ts                        |   3 +
 139 files changed, 5841 insertions(+), 908 deletions(-)

### .bkit/core/engine/commands/workflow/local-dev.test.ts
diff --git a/.bkit/core/engine/commands/workflow/local-dev.test.ts b/.bkit/core/engine/commands/workflow/local-dev.test.ts
new file mode 100644
index 000000000..1af1238d3
--- /dev/null
+++ b/.bkit/core/engine/commands/workflow/local-dev.test.ts
@@ -0,0 +1,809 @@
+// local-dev.test.ts — `syncLocalDev` against real temporary repos: a bare `origin`, a main
+// checkout, and a second clone that advances `origin/dev`.
+
+import { spawn, spawnSync } from "node:child_process";
+import * as fs from "node:fs";
+import { createRequire } from "node:module";
+import * as path from "node:path";
+import { setTimeout as delay } from "node:timers/promises";
+import { pathToFileURL } from "node:url";
+
+import { afterEach, describe, expect, it, vi } from "vitest";
+
+import { PACKAGE_RUNNER } from "../../shared/package-manager";
+import { syncLocalDev } from "./local-dev";
+import {
+  GIT_TIMEOUT,
+  REAL_GIT,
+  commit,
+  git,
+  landOnDev,
+  read,
+  sha,
+  stubBin,
+  tmp,
+  withBin,
+  withOrigin,
+  write,
+} from "../../../../../vitest.branches-fixture";
+
+// Set by one test each: the sync's own fetch then throws, as an unexpected error would; the
+// install's time limit is then this many seconds.
+const fault = vi.hoisted(() => ({
+  fetchThrows: false,
+  installTimeoutS: undefined as number | undefined,
+}));
+
+vi.mock("../../shared/timeouts", async (importOriginal) => {
+  const actual = await importOriginal<typeof import("../../shared/timeouts")>();
+  const real: Record<string, number> = actual.TIMEOUTS;
+  return {
+    ...actual,
+    TIMEOUTS: {
+      ...actual.TIMEOUTS,
+      get LOCAL_DEV_INSTALL_TIMEOUT_S() {
+        return fault.installTimeoutS ?? real.LOCAL_DEV_INSTALL_TIMEOUT_S;
+      },
+    },
+  };
+});
+
+vi.mock("../land", async (importOriginal) => {
+  const actual = await importOriginal<typeof import("../land")>();
+  return {
+    ...actual,
+    fetchDev: (cwd: string) => {
+      if (fault.fetchThrows) throw new Error("injected fetch fault");
+      return actual.fetchDev(cwd);
+    },
+  };
+});
+
+afterEach(() => {
+  fault.fetchThrows = false;
+  fault.installTimeoutS = undefined;
+  vi.unstubAllEnvs();
+});
+
+describe("syncLocalDev", { timeout: GIT_TIMEOUT }, () => {
+  /** A clone whose main checkout is on `feat/1-x`, so `dev` is checked out nowhere. */
+  function onFeature(name: string) {
+    const repos = withOrigin(name);
+    git(repos.clone, "checkout", "-q", "-b", "feat/1-x");
+    return repos;
+  }
+
+  const devTip = (repo: string) => sha(repo, "refs/heads/dev");
+  const branchOf = (repo: string) => git(repo, "branch", "--show-current").out;
+
+  async function sync(root: string, o: Partial<Parameters<typeof syncLocalDev>[1]> = {}) {
+    const logs: string[] = [];
+    const result = await syncLocalDev(root, { runtimeDevPushes: true, ...o }, (m) => {
+      logs.push(m);
+    });
+    return { ...result, logs: logs.join("\n") };
+  }
+
+  /** Puts a package runner on PATH that records its arguments and exits `code`. */
+  function stubInstall(code: number): string {
+    const record = path.join(tmp("install-record"), "argv");
+    vi.stubEnv(
+      "PATH",
+      withBin(stubBin({ [PACKAGE_RUNNER]: `echo "$@" >> "${record}"\nexit ${code}` })),
+    );
+    return record;
+  }
+
+  it("equal: local dev matches origin/dev, nothing moves", async () => {
+    const { clone } = onFeature("local-equal");
+    const before = devTip(clone);
+
+    const r = await sync(clone);
+
+    expect(r.state).toBe("equal");
+    expect(r.ahead).toBe(0);
+    expect(r.behind).toBe(0);
+    expect(r.line).toContain(`Local dev: level with origin/dev (${before.slice(0, 7)}`);
+    expect(devTip(clone)).toBe(before);
+  });
+
+  it("behind with the main checkout on another branch moves only the dev ref", async () => {
+    const { origin, clone } = onFeature("local-ref-only");
+    const head = sha(clone);
+    landOnDev(origin, { "src.txt": "landed\n" });
+
+    const r = await sync(clone);
+
+    expect(r.state).toBe("fast-forwarded");
+    expect(r.line).toContain("Local dev: synced to origin/dev (");
+    expect(devTip(clone)).toBe(devTip(origin));
+    expect(branchOf(clone)).toBe("feat/1-x");
+    expect(sha(clone)).toBe(head);
+    expect(read(clone, "src.txt")).toBe("code v0\n");
+    expect(git(clone, "status", "--porcelain").out).toBe("");
+  });
+
+  it("behind with the main checkout on dev fast-forwards and runs the frozen install", async () => {
+    const { origin, clone } = withOrigin("local-on-dev");
+    write(clone, "package.json", "{}\n");
+    landOnDev(origin, { "src.txt": "landed\n" });
+    const record = stubInstall(0);
+
+    const r = await sync(clone);
+
+    expect(r.state).toBe("fast-forwarded");
+    expect(r.installed).toBe(true);
+    expect(fs.readFileSync(record, "utf-8").trim()).toBe("install --frozen-lockfile");
+    expect(branchOf(clone)).toBe("dev");
+    expect(sha(clone)).toBe(devTip(origin));
+    expect(read(clone, "src.txt")).toBe("code v0\nlanded\n");
+  });
+
+  it("ahead: reports the count and a manual step, keeps local commits", async () => {
+    const { clone } = withOrigin("local-ahead");
+    commit(clone, { "one.txt": "1\n" }, "local one");
+    commit(clone, { "two.txt": "2\n" }, "local two");
+    const before = devTip(clone);
+
+    const r = await sync(clone);
+
+    expect(r.state).toBe("ahead");
+    expect(r.ahead).toBe(2);
+    expect(r.behind).toBe(0);
+    expect(r.line).toContain("2 ahead of origin/dev");
+    expect(r.line).toContain("git log --oneline origin/dev..dev");
+    expect(r.line).toContain("bring local dev level by hand");
+    expect(r.line).not.toMatch(/git pull --rebase|git reset|git push/);
+    expect(devTip(clone)).toBe(before);
+  });
+
+  it("divergent: reports both counts and never moves", async () => {
+    const { origin, clone } = withOrigin("local-divergent");
+    commit(clone, { "one.txt": "1\n" }, "local one");
+    commit(clone, { "two.txt": "2\n" }, "local two");
+    landOnDev(origin, { "src.txt": "landed\n" });
+    const before = devTip(clone);
+
+    const r = await sync(clone);
+
+    expect(r.state).toBe("divergent");
+    expect(r.ahead).toBe(2);
+    expect(r.behind).toBe(1);
+    expect(r.line).toContain("2 ahead / 1 behind origin/dev (divergent)");
+    expect(r.line).toContain("git log --oneline origin/dev..dev");
+    expect(r.line).not.toMatch(/git pull --rebase|git reset|git push/);
+    expect(devTip(clone)).toBe(before);
+  });
+
+  it("a failed fetch reports unavailable: fetch-failed", async () => {
+    const { clone } = withOrigin("local-fetch-failed");
+    git(clone, "remote", "set-url", "origin", path.join(tmp("gone"), "no-such-repo"));
+    const before = devTip(clone);
+
+    const r = await sync(clone);
+
+    expect(r.state).toBe("unavailable");
+    expect(r.reason).toBe("fetch-failed");
+    expect(r.line).toContain("fetching origin/dev failed");
+    expect(r.line).toContain("bkit branches sync-dev");
+    expect(devTip(clone)).toBe(before);
+  });
+
+  it("an open close PR reports pending and fetches nothing", async () => {
+    const { origin, clone } = withOrigin("local-pending");
+    landOnDev(origin, { "src.txt": "landed\n" });
+    const tracked = sha(clone, "origin/dev");
+    const before = devTip(clone);
+
+    const r = await sync(clone, { pendingPr: 123 });
+
+    expect(r.state).toBe("pending");
+    expect(r.reason).toBe("close-pr-open");
+    expect(r.line).toContain("#123");
+    expect(sha(clone, "origin/dev")).toBe(tracked);
+    expect(devTip(clone)).toBe(before);
+  });
+
+  it("not-applicable for a runtime that cannot push dev and for a clone without local dev", async () => {
+    const cloud = onFeature("local-cloud");
+    landOnDev(cloud.origin, { "src.txt": "landed\n" });
+    const tracked = sha(cloud.clone, "origin/dev");
+
+    const noPush = await sync(cloud.clone, { runtimeDevPushes: false });
+
+    expect(noPush.state).toBe("not-applicable");
+    expect(noPush.reason).toBe("no-dev-push-runtime");
+    expect(sha(cloud.clone, "origin/dev")).toBe(tracked);
+    expect(devTip(cloud.clone)).toBe(tracked);
+
+    const bare = onFeature("local-no-dev");
+    expect(git(bare.clone, "branch", "-q", "-D", "dev").ok).toBe(true);
+
+    const noDev = await sync(bare.clone);
+
+    expect(noDev.state).toBe("not-applicable");
+    expect(noDev.reason).toBe("no-local-dev");
+    expect(git(bare.clone, "rev-parse", "-q", "--verify", "refs/heads/dev").ok).toBe(false);
+  });
+
+  it("targets the fetched origin/dev tip, not the landed SHA, and says the work landed", async () => {
+    const { origin, clone } = onFeature("local-target");
+    landOnDev(origin, { "src.txt": "our work\n" });
+    const landed = devTip(origin);
+    landOnDev(origin, { "src.txt": "a later landing\n" });
+
+    const r = await sync(clone, { landed });
+
+    expect(r.state).toBe("fast-forwarded");
+    expect(devTip(clone)).toBe(devTip(origin));
+    expect(devTip(clone)).not.toBe(landed);
+    expect(r.line).toContain(`Your work landed on origin/dev (${landed.slice(0, 7)}`);
+  });
+
+  it("dev checked out in another worktree reports blocked: occupied", async () => {
+    const { origin, clone } = onFeature("local-occupied");
+    const other = path.join(tmp("local-occupied-wt"), "wt");
+    expect(git(clone, "worktree", "add", "-q", other, "dev").ok).toBe(true);
+    landOnDev(origin, { "src.txt": "landed\n" });
+    const before = devTip(clone);
+
+    const r = await sync(clone);
+
+    expect(r.state).toBe("blocked");
+    expect(r.reason).toBe("occupied");
+    expect(r.line).toContain(`dev is checked out in ${other}`);
+    expect(devTip(clone)).toBe(before);
+    expect(read(other, "src.txt")).toBe("code v0\n");
+    expect(git(other, "status", "--porcelain").out).toBe("");
+  });
+
+  it("an edit to a file the update changes reports blocked: edited-files and keeps the edit and index", async () => {
+    const { origin, clone } = withOrigin("local-edited");
+    landOnDev(origin, { "src.txt": "landed\n" });
+    write(clone, "src.txt", "staged edit\n");
+    git(clone, "add", "src.txt");
+    write(clone, "src.txt", "working edit\n");
+    const index = git(clone, "ls-files", "-s").out;
+    const before = devTip(clone);
+
+    const r = await sync(clone);
+
+    expect(r.state).toBe("blocked");
+    expect(r.reason).toBe("edited-files");
+    expect(r.line).toContain("an uncommitted or ignored file is in the way of the update");
+    expect(devTip(clone)).toBe(before);
+    expect(read(clone, "src.txt")).toBe("working edit\n");
+    expect(git(clone, "ls-files", "-s").out).toBe(index);
+  });
+
+  it("an ignored file at a path the update adds reports blocked: edited-files and stays byte for byte", async () => {
+    const { origin, clone } = withOrigin("local-ignored");
+    landOnDev(origin, { "new.txt": "from dev\n" });
+    write(clone, ".git/info/exclude", "new.txt\n");
+    write(clone, "new.txt", "mine\n");
+    expect(git(clone, "check-ignore", "-q", "new.txt").ok).toBe(true);
+    const before = devTip(clone);
+
+    const r = await sync(clone);
+
+    expect(read(clone, "new.txt")).toBe("mine\n");
+    expect(devTip(clone)).toBe(before);
+    expect(r.state).toBe("blocked");
+    expect(r.reason).toBe("edited-files");
+    expect(git(clone, "ls-files", "--", "new.txt").out).toBe("");
+  });
+
+  it("merge.autoStash=true with an edit in the way reports blocked: edited-files and stashes nothing", async () => {
+    const { origin, clone } = withOrigin("local-autostash-edit");
+    git(clone, "config", "merge.autoStash", "true");
+    landOnDev(origin, { "src.txt": "landed\n" });
+    write(clone, "src.txt", "my edit\n");
+    const before = devTip(clone);
+
+    const r = await sync(clone);
+
+    expect(r.state).toBe("blocked");
+    expect(r.reason).toBe("edited-files");
+    expect(read(clone, "src.txt")).toBe("my edit\n");
+    expect(git(clone, "stash", "list").out).toBe("");
+    expect(git(clone, "ls-files", "-u").out).toBe("");
+    expect(devTip(clone)).toBe(before);
+  });
+
+  it("merge.autoStash=true with an unrelated staged and unstaged file fast-forwards and keeps both texts", async () => {
+    const { origin, clone } = withOrigin("local-autostash-unrelated");
+    git(clone, "config", "merge.autoStash", "true");
+    landOnDev(origin, { "src.txt": "landed\n" });
+    write(clone, "docs/testing.md", "my staged text\n");
+    git(clone, "add", "docs/testing.md");
+    write(clone, "docs/testing.md", "my unstaged text\n");
+
+    const r = await sync(clone);
+
+    expect(r.state).toBe("fast-forwarded");
+    expect(sha(clone)).toBe(devTip(origin));
+    expect(read(clone, "src.txt")).toBe("code v0\nlanded\n");
+    expect(git(clone, "show", ":docs/testing.md").out).toBe("my staged text");
+    expect(read(clone, "docs/testing.md")).toBe("my unstaged text\n");
+    expect(git(clone, "stash", "list").out).toBe("");
+  });
+
+  it("the occupied line says to put that checkout on another branch first", async () => {
+    const { origin, clone } = onFeature("local-occupied-line");
+    const other = path.join(tmp("local-occupied-line-wt"), "wt");
+    expect(git(clone, "worktree", "add", "-q", other, "dev").ok).toBe(true);
+    landOnDev(origin, { "src.txt": "landed\n" });
+
+    const r = await sync(clone);
+
+    expect(r.reason).toBe("occupied");
+    expect(r.line).toBe(
+      `Local dev: not moved — 1 behind; dev is checked out in ${other}. ` +
+        "Run bkit branches sync-dev once that checkout is on another branch.",
+    );
+  });
+
+  it("the edited-files lines say to move the file aside, never to commit it", async () => {
+    const { origin, clone } = withOrigin("local-edited-lines");
+    landOnDev(origin, { "src.txt": "landed\n" });
+    write(clone, "src.txt", "my edit\n");
+
+    const plain = await sync(clone);
+    const handover = await sync(clone, { routine: "failure-handover" });
+
+    expect(plain.reason).toBe("edited-files");
+    expect(plain.line).toBe(
+      "Local dev: not moved — 1 behind; an uncommitted or ignored file is in the way of the update. " +
+        "Move it aside, then run bkit branches sync-dev.",
+    );
+    expect(handover.reason).toBe("edited-files");
+    expect(handover.line).toBe(
+      "Local dev: not moved — the failure record's edits touch files the update changes " +
+        "(expected after a failure handover on dev). Run bkit branches sync-dev once they are moved aside.",
+    );
+  });
+
+  it("an untracked file at a path the update adds reports blocked: edited-files", async () => {
+    const { origin, clone } = withOrigin("local-untracked");
+    landOnDev(origin, { "new.txt": "from dev\n" });
+    write(clone, "new.txt", "mine\n");
+    const before = devTip(clone);
+
+    const r = await sync(clone);
+
+    expect(r.state).toBe("blocked");
+    expect(r.reason).toBe("edited-files");
+    expect(read(clone, "new.txt")).toBe("mine\n");
+    expect(git(clone, "ls-files", "--", "new.txt").out).toBe("");
+    expect(devTip(clone)).toBe(before);
+  });
+
+  it.each([
+    ["ignored", "x\n"],
+    ["untracked", ""],
+  ])(
+    "an %s file where the update needs a folder reports blocked: edited-files",
+    async (kind, excluded) => {
+      const { origin, clone } = withOrigin(`local-notdir-${kind}`);
+      landOnDev(origin, { "x/y": "from dev\n" });
+      write(clone, ".git/info/exclude", excluded);
+      write(clone, "x", "mine\n");
+      const before = devTip(clone);
+
+      const r = await sync(clone);
+
+      expect(read(clone, "x")).toBe("mine\n");
+      expect(devTip(clone)).toBe(before);
+      expect(r.state).toBe("blocked");
+      expect(r.reason).toBe("edited-files");
+    },
+  );
+
+  it("a staged change to a file the update changes is kept and named in the log", async () => {
+    const { origin, clone } = withOrigin("local-staged-named");
+    landOnDev(origin, { "src.txt": "landed\n" });
+    write(clone, "src.txt", "staged edit\n");
+    git(clone, "add", "src.txt");
+    write(clone, "docs/testing.md", "unrelated staged edit\n");
+    git(clone, "add", "docs/testing.md");
+    const before = devTip(clone);
+
+    const r = await sync(clone);
+
+    expect(r.reason).toBe("edited-files");
+    expect(r.logs).toContain("a staged change to a file the update changes is kept: src.txt");
+    expect(r.logs).not.toContain("docs/testing.md");
+    expect(git(clone, "show", ":src.txt").out).toBe("staged edit");
+    expect(devTip(clone)).toBe(before);
+  });
+
+  it("an edit to an unrelated file still fast-forwards and keeps the edit", async () => {
+    const { origin, clone } = withOrigin("local-unrelated-edit");
+    landOnDev(origin, { "src.txt": "landed\n" });
+    write(clone, "docs/testing.md", "my edit\n");
+
+    const r = await sync(clone);
+
+    expect(r.state).toBe("fast-forwarded");
+    expect(sha(clone)).toBe(devTip(origin));
+    expect(read(clone, "src.txt")).toBe("code v0\nlanded\n");
+    expect(read(clone, "docs/testing.md")).toBe("my edit\n");
+    expect(git(clone, "diff", "--name-only").out).toBe("docs/testing.md");
+  });
+
+  it("a staged change to an unrelated file still fast-forwards and keeps the index", async () => {
+    const { origin, clone } = withOrigin("local-unrelated-staged");
+    landOnDev(origin, { "src.txt": "landed\n" });
+    write(clone, "docs/testing.md", "my staged edit\n");
+    git(clone, "add", "docs/testing.md");
+
+    const r = await sync(clone);
+
+    expect(r.state).toBe("fast-forwarded");
+    expect(sha(clone)).toBe(devTip(origin));
+    expect(git(clone, "diff", "--cached", "--name-only").out).toBe("docs/testing.md");
+    expect(git(clone, "show", ":docs/testing.md").out).toBe("my staged edit");
+  });
+
+  it("a failed frozen install keeps fast-forwarded and names the re-run", async () => {
+    const { origin, clone } = withOrigin("local-install-failed");
+    write(clone, "package.json", "{}\n");
+    landOnDev(origin, { "src.txt": "landed\n" });
+    stubInstall(1);
+
+    const r = await sync(clone);
+
+    expect(r.state).toBe("fast-forwarded");
+    expect(r.installed).toBe(false);
+    expect(r.line).toContain("the dependency install failed");
+    expect(r.line).toContain(`${PACKAGE_RUNNER} install --frozen-lockfile`);
+    expect(sha(clone)).toBe(devTip(origin));
+    expect(fs.existsSync(path.join(clone, ".bkit/friction.jsonl"))).toBe(false);
+  });
+
+  it("an exception inside the sync reports unavailable: internal and does not throw", async () => {
+    const { origin, clone } = onFeature("local-internal");
+    landOnDev(origin, { "src.txt": "landed\n" });
+    const before = devTip(clone);
+    fault.fetchThrows = true;
+
+    const r = await sync(clone);
+
+    expect(r.state).toBe("unavailable");
+    expect(r.reason).toBe("internal");
+    expect(r.line).toContain("internal error");
+    expect(r.logs).toContain("injected fetch fault");
+    // The stack, not only the message.
+    expect(r.logs).toMatch(/\n\s+at /);
+    expect(devTip(clone)).toBe(before);
+  });
+
+  it("the routine debug-on-dev wording counts the run's replayed commits", async () => {
+    const { origin, clone } = withOrigin("local-replayed");
+    for (const n of ["1", "2", "3"]) commit(clone, { [`${n}.txt`]: `${n}\n` }, `fix ${n}`);
+    landOnDev(origin, { "src.txt": "landed\n" });
+    const before = devTip(clone);
+
+    const r = await sync(clone, { replayedOwn: 3 });
+
+    expect(r.state).toBe("divergent");
+    expect(r.line).toContain("3 ahead / 1 behind origin/dev");
+    expect(r.line).toContain("the 3 are this run's own commits");
+    expect(r.line).toContain("expected after a debug run on dev");
+    expect(r.line).toContain("git log --oneline origin/dev..dev");
+    expect(r.line).not.toMatch(/git pull --rebase|git reset|git push/);
# 315 more lines of .bkit/core/engine/commands/workflow/local-dev.test.ts not shown

### .bkit/core/engine/commands/workflow/ledgers.test.ts
diff --git a/.bkit/core/engine/commands/workflow/ledgers.test.ts b/.bkit/core/engine/commands/workflow/ledgers.test.ts
index 9cd5128ee..4e3238099 100644
--- a/.bkit/core/engine/commands/workflow/ledgers.test.ts
+++ b/.bkit/core/engine/commands/workflow/ledgers.test.ts
@@ -1,4 +1,4 @@
-import { spawnSync } from "node:child_process";
+import { spawn, spawnSync } from "node:child_process";
 import * as fs from "node:fs";
 import * as os from "node:os";
 import * as path from "node:path";
@@ -18,18 +18,39 @@ import {
   ledgersCommand,
   listRecords,
   newRecord,
+  ownSet,
   readParkedCommits,
   readRecord,
   removeParkedCommits,
+  retriggerCommit,
   unionLedgers,
   writeParkedCommits,
   writeRecord,
 } from "./ledgers";
 import { COMMANDS } from "../registry";
 import { NO_MARKERS_REASON } from "./plan-blocks";
+import { localLimit } from "../../../../../vitest.timeout-budget";
+
+// Set by one test: a commit then waits this many seconds for a foreign `index.lock`.
+const fault = vi.hoisted(() => ({ indexLockWaitS: undefined as number | undefined }));
+
+vi.mock("../../shared/timeouts", async (importOriginal) => {
+  const actual = await importOriginal<typeof import("../../shared/timeouts")>();
+  const real: Record<string, number> = actual.TIMEOUTS;
+  return {
+    ...actual,
+    TIMEOUTS: {
+      ...actual.TIMEOUTS,
+      get OWN_COMMIT_INDEX_LOCK_WAIT_S() {
+        return fault.indexLockWaitS ?? real.OWN_COMMIT_INDEX_LOCK_WAIT_S;
+      },
+    },
+  };
+});
 
 const dirs: string[] = [];
 afterEach(() => {
+  fault.indexLockWaitS = undefined;
   for (const d of dirs.splice(0)) fs.rmSync(d, { recursive: true, force: true });
 });
 
@@ -756,6 +777,462 @@ describe("commitOwnSet", () => {
     const res = commitOwnSet(r, { plain: ["secret.env"], ledgers: [] }, "m");
     expect(res).toEqual({ ok: false, error: expect.stringContaining("gitignored") });
   });
+
+  const row = (id: string) => `${JSON.stringify({ id })}\n`;
+
+  it("a foreign index.lock stays in place and nothing is committed", () => {
+    const r = repo();
+    put(r, "a.txt", "a\n");
+    commitAll(r);
+    const before = head(r);
+    const lock = path.join(r, ".git/index.lock");
+    fs.writeFileSync(lock, "theirs");
+    fault.indexLockWaitS = 0.3;
+
+    const res = commitOwnSet(r, { plain: [], ledgers: [] }, "m", { allowEmpty: true });
+
+    expect(res).toEqual({ ok: false, error: expect.stringContaining("another git process holds") });
+    expect(fs.readFileSync(lock, "utf-8")).toBe("theirs");
+    expect(head(r)).toBe(before);
+  });
+
+  /** A checked-out dev, and a branch `incoming` one commit ahead of it that adds z.txt. */
+  function devWithIncoming() {
+    const r = repo();
+    git(r, "switch", "-q", "-c", "dev");
+    put(r, ".bkit/issues.jsonl", row("base"));
+    commitAll(r);
+    git(r, "switch", "-q", "-c", "incoming");
+    put(r, "z.txt", "z\n");
+    commitAll(r, "feat: landed elsewhere");
+    git(r, "switch", "-q", "dev");
+    return r;
+  }
+
+  /**
+   * Run `act` with a `git` first on PATH that, just before the first `git commit`
+   * (or `commit-tree`), fast-forwards the checkout to `incoming` as the sync does,
+   * on the checkout's own index. Returns what `act` made and what that merge did.
+   */
+  function fastForwardBeforeCommit<T>(act: () => T) {
+    const bin = tmp();
+    const status = path.join(bin, "ff-status");
+    const stderr = path.join(bin, "ff-stderr");
+    const real = spawnSync("sh", ["-c", "command -v git"], { encoding: "utf-8" }).stdout.trim();
+    fs.writeFileSync(
+      path.join(bin, "git"),
+      [
+        "#!/bin/sh",
+        "subcommand() {",
+        '  while [ $# -gt 0 ]; do case "$1" in -c|-C) shift 2 ;; -*) shift ;; *) break ;; esac; done',
+        '  echo "$1"',
+        "}",
+        'case "$(subcommand "$@")" in',
+        "  commit|commit-tree)",
+        `    if [ ! -e "${status}" ]; then`,
+        `      env -u GIT_INDEX_FILE "${real}" merge --ff-only -q incoming >/dev/null 2>"${stderr}"`,
+        `      echo $? > "${status}"`,
+        "    fi ;;",
+        "esac",
+        `exec "${real}" "$@"`,
+        "",
+      ].join("\n"),
+      { mode: 0o755 },
+    );
+    vi.stubEnv("PATH", `${bin}${path.delimiter}${process.env.PATH ?? ""}`);
+    try {
+      const made = act();
+      expect(fs.existsSync(status), "the stand-in tried the fast-forward").toBe(true);
+      const landed = fs.readFileSync(status, "utf-8").trim() === "0";
+      // The only accepted refusal is a lock the run holds on the checkout.
+      const refusal = landed ? "no lock refusal" : fs.readFileSync(stderr, "utf-8");
+      expect(refusal).toMatch(/lock|index/i);
+      return { made, landed };
+    } finally {
+      vi.unstubAllEnvs();
+    }
+  }
+
+  /** The landed file, when the fast-forward moved dev and HEAD no longer holds it. */
+  function lostFiles(r: string, landed: boolean): string[] {
+    const inHead = git(r, "ls-tree", "-r", "--name-only", "HEAD").split("\n");
+    return landed && !inHead.includes("z.txt") ? ["z.txt"] : [];
+  }
+
+  /**
+   * What is wrong with what the run made: a commit must be HEAD and change only
+   * `own` against its parent; a refusal must say why and leave HEAD where the
+   * fast-forward (or nothing) put it.
+   */
+  function wrongWith(
+    r: string,
+    made: ReturnType<typeof commitOwnSet>,
+    { landed, before, own }: { landed: boolean; before: string; own: string },
+  ): string[] {
+    if (!made.ok) {
+      const at = landed ? git(r, "rev-parse", "incoming") : before;
+      return [
+        ...(made.error.trim() === "" ? ["refused with no message"] : []),
+        ...(head(r) === at ? [] : ["refused, but HEAD moved"]),
+      ];
+    }
+    const changed = git(r, "diff", "--name-only", "HEAD~1", "HEAD");
+    return [
+      ...(made.sha === head(r) ? [] : ["HEAD is not the run's commit"]),
+      ...(changed === own ? [] : [`the commit changes: ${changed}`]),
+    ];
+  }
+
+  /** The ledger HEAD should hold: the run's row only when the commit was made. */
+  const rowsInHead = (made: ReturnType<typeof commitOwnSet>) =>
+    `${row("base")}${made.ok ? row("run") : ""}`.trimEnd();
+
+  it("a fast-forward of dev between the read and the commit keeps the landed file", () => {
+    const r = devWithIncoming();
+    add(r, ".bkit/issues.jsonl", row("foreign"));
+    writeRecord(r, newRecord(r, "849-own", "dev"));
+    add(r, ".bkit/issues.jsonl", row("run"));
+    const set = ownSet(r, readRecord(r, "849-own")!);
+    expect(set.ledgers.map((l) => l.path)).toEqual([".bkit/issues.jsonl"]);
+    const before = head(r);
+
+    const { made, landed } = fastForwardBeforeCommit(() => commitOwnSet(r, set, "chore: rows"));
+
+    expect(lostFiles(r, landed)).toEqual([]);
+    expect(wrongWith(r, made, { landed, before, own: ".bkit/issues.jsonl" })).toEqual([]);
+    // A commit holds the run's row and not the one dirty before the run; a refusal adds neither.
+    expect(git(r, "show", "HEAD:.bkit/issues.jsonl")).toBe(rowsInHead(made));
+    expect(fs.readFileSync(path.join(r, ".bkit/issues.jsonl"), "utf-8")).toBe(
+      `${row("base")}${row("foreign")}${row("run")}`,
+    );
+    expect(fs.existsSync(path.join(r, ".git/index.lock"))).toBe(false);
+  });
+
+  it("a fast-forward of dev during a re-trigger commit keeps the landed file", () => {
+    const r = devWithIncoming();
+    writeRecord(r, newRecord(r, "849-own", "dev"));
+    const rec = readRecord(r, "849-own")!;
+    const before = head(r);
+
+    const { made, landed } = fastForwardBeforeCommit(() =>
+      retriggerCommit(r, rec, "chore: retrigger"),
+    );
+
+    expect(lostFiles(r, landed)).toEqual([]);
+    expect(wrongWith(r, made, { landed, before, own: "" })).toEqual([]);
+    expect(fs.existsSync(path.join(r, ".git/index.lock"))).toBe(false);
+  });
+
+  /**
+   * Run `act` with a `git` first on PATH that runs the shell command `theirs`
+   * just before a `git commit` of the run: before the first one, or before every
+   * one. `theirs` stands for a commit that holds no `index.lock` at that moment,
+   * as a plain `git commit` does while its pre-commit hook runs. `$REAL` is git.
+   */
+  function headMovesBeforeCommit<T>(theirs: string, act: () => T, every = false) {
+    const bin = tmp();
+    const moved = path.join(bin, "moved");
+    const real = spawnSync("sh", ["-c", "command -v git"], { encoding: "utf-8" }).stdout.trim();
+    fs.writeFileSync(
+      path.join(bin, "git"),
+      [
+        "#!/bin/sh",
+        `REAL="${real}"`,
+        'if [ "$1" = commit ]; then',
+        `  if ${every ? "true" : `[ ! -e "${moved}" ]`}; then`,
+        `    ( unset GIT_INDEX_FILE; ${theirs} ) || exit 99`,
+        `    echo x >> "${moved}"`,
+        "  fi",
+        "fi",
+        'exec "$REAL" "$@"',
+        "",
+      ].join("\n"),
+      { mode: 0o755 },
+    );
+    vi.stubEnv("PATH", `${bin}${path.delimiter}${process.env.PATH ?? ""}`);
+    try {
+      const made = act();
+      const moves = fs.readFileSync(moved, "utf-8").trim().split("\n").length;
+      return { made, moves };
+    } finally {
+      vi.unstubAllEnvs();
+    }
+  }
+
+  /** Move dev to `incoming`, as the last step of somebody else's commit of z.txt does. */
+  const THEIR_COMMIT = '"$REAL" update-ref refs/heads/dev incoming HEAD';
+  /** An empty commit of somebody else's on top of HEAD. */
+  const COMMIT_ON_TOP =
+    '"$REAL" update-ref HEAD "$("$REAL" commit-tree "HEAD^{tree}" -p HEAD -m theirs)" HEAD';
+
+  /**
+   * devWithIncoming with a row dirty before the run and the run's row, so that
+   * the ledger commit goes through the temporary index, and the run's own set.
+   */
+  function runRowOnDev() {
+    const r = devWithIncoming();
+    add(r, ".bkit/issues.jsonl", row("foreign"));
+    writeRecord(r, newRecord(r, "849-own", "dev"));
+    add(r, ".bkit/issues.jsonl", row("run"));
+    const set = ownSet(r, readRecord(r, "849-own")!);
+    expect(set.ledgers.map((l) => l.path)).toEqual([".bkit/issues.jsonl"]);
+    return { r, set };
+  }
+
+  it("builds the rows commit again when somebody else's commit moves dev under the lock", () => {
+    const { r, set } = runRowOnDev();
+    put(r, "theirs-staged.txt", "s\n");
+    git(r, "add", "theirs-staged.txt");
+    const before = head(r);
+
+    const { made } = headMovesBeforeCommit(THEIR_COMMIT, () => commitOwnSet(r, set, "chore: rows"));
+
+    expect(made.ok).toBe(true);
+    expect(staged(r).split("\n")).toContain("theirs-staged.txt");
+    expect(git(r, "rev-parse", "HEAD~1")).toBe(git(r, "rev-parse", "incoming"));
+    expect(lostFiles(r, true)).toEqual([]);
+    expect(wrongWith(r, made, { landed: true, before, own: ".bkit/issues.jsonl" })).toEqual([]);
+    expect(git(r, "show", "HEAD:.bkit/issues.jsonl")).toBe(rowsInHead(made));
+    expect(fs.existsSync(path.join(r, ".git/index.lock"))).toBe(false);
+  });
+
+  it("builds the re-trigger commit again when somebody else's commit moves dev under the lock", () => {
+    const r = devWithIncoming();
+    writeRecord(r, newRecord(r, "849-own", "dev"));
+    const rec = readRecord(r, "849-own")!;
+    const before = head(r);
+
+    const { made } = headMovesBeforeCommit(THEIR_COMMIT, () =>
+      retriggerCommit(r, rec, "chore: retrigger"),
+    );
+
+    expect(made.ok).toBe(true);
+    expect(git(r, "rev-parse", "HEAD~1")).toBe(git(r, "rev-parse", "incoming"));
+    expect(lostFiles(r, true)).toEqual([]);
+    expect(wrongWith(r, made, { landed: true, before, own: "" })).toEqual([]);
+    expect(readRecord(r, "849-own")!.commits).toEqual([head(r)]);
+    expect(fs.existsSync(path.join(r, ".git/index.lock"))).toBe(false);
+  });
+
+  it("refuses and takes its commit back when dev moves on every attempt", () => {
+    const r = devWithIncoming();
+    const before = head(r);
+
+    const { made, moves } = headMovesBeforeCommit(
+      COMMIT_ON_TOP,
+      () => commitOwnSet(r, { plain: [], ledgers: [] }, "chore: retrigger", { allowEmpty: true }),
+      true,
+    );
+
+    expect(made).toEqual({ ok: false, error: expect.stringContaining("nothing committed") });
+    expect(moves).toBe(3);
+    // Only their commits are on dev.
+    expect(git(r, "log", "--format=%s", `${before}..HEAD`)).toBe("theirs\ntheirs\ntheirs");
+    expect(fs.existsSync(path.join(r, ".git/index.lock"))).toBe(false);
+  });
+
+  it("keeps a commit made on top of a wrong one and says how to restore", () => {
+    const { r, set } = runRowOnDev();
+    const hook = path.join(r, ".git/hooks/post-commit");
+    fs.writeFileSync(hook, `#!/bin/sh\nREAL=git\nunset GIT_INDEX_FILE\n${COMMIT_ON_TOP}\n`, {
+      mode: 0o755,
+    });
+
+    const { made } = headMovesBeforeCommit(THEIR_COMMIT, () => commitOwnSet(r, set, "chore: rows"));
+
+    const theirs = git(r, "rev-parse", "incoming");
+    const ours = git(r, "rev-parse", "HEAD~1");
+    expect(git(r, "log", "-1", "--format=%s")).toBe("theirs");
+    expect(git(r, "rev-parse", "HEAD~2")).toBe(theirs);
+    expect(made).toEqual({ ok: false, error: expect.stringContaining(ours) });
+    expect(made).toEqual({ ok: false, error: expect.stringContaining(theirs) });
+    expect(fs.existsSync(path.join(r, ".git/index.lock"))).toBe(false);
+  });
+
+  /**
+   * Write `MERGE_HEAD` for `incoming`, as somebody else's `git merge --no-ff` does
+   * when it cannot write the index.
+   */
+  const THEIR_MERGE =
+    '"$REAL" rev-parse incoming > .git/MERGE_HEAD && printf no-ff > .git/MERGE_MODE';
+
+  /** A refusal that names the merge to run again. */
+  const mergeAgain = (r: string) => ({
+    ok: false,
+    error: expect.stringMatching(
+      new RegExp(`run your merge of ${git(r, "rev-parse", "incoming")} again`),
+    ),
+  });
+
+  it("takes back a rows commit that a merge started after the check made a merge commit", () => {
+    const { r, set } = runRowOnDev();
+    const before = head(r);
+
+    const { made } = headMovesBeforeCommit(THEIR_MERGE, () => commitOwnSet(r, set, "chore: rows"));
+
+    expect(head(r)).toBe(before);
+    expect(made).toEqual(mergeAgain(r));
+    expect(fs.existsSync(path.join(r, ".git/index.lock"))).toBe(false);
+  });
+
+  it("takes back a re-trigger commit that a merge started after the check made a merge commit", () => {
+    const r = devWithIncoming();
+    writeRecord(r, newRecord(r, "849-own", "dev"));
+    const rec = readRecord(r, "849-own")!;
+    const before = head(r);
+
+    const { made } = headMovesBeforeCommit(THEIR_MERGE, () =>
+      retriggerCommit(r, rec, "chore: retrigger"),
+    );
+
+    expect(head(r)).toBe(before);
+    expect(made).toEqual(mergeAgain(r));
+    expect(readRecord(r, "849-own")!.commits).toEqual([]);
+    expect(fs.existsSync(path.join(r, ".git/index.lock"))).toBe(false);
+  });
+
+  it("takes back a commit for which git dropped HEAD from the parents of a merge", () => {
+    const { r, set } = runRowOnDev();
+    const before = head(r);
+    // Without `no-ff`, git drops a parent that is an ancestor of the merged commit.
+    const theirs = '"$REAL" rev-parse incoming > .git/MERGE_HEAD && : > .git/MERGE_MODE';
+
+    const { made } = headMovesBeforeCommit(theirs, () => commitOwnSet(r, set, "chore: rows"));
+
+    expect(head(r)).toBe(before);
+    expect(made).toEqual(mergeAgain(r));
+    expect(fs.existsSync(path.join(r, ".git/index.lock"))).toBe(false);
+  });
+
+  it("says how to restore when a merge commit cannot be taken back", () => {
+    const { r, set } = runRowOnDev();
+    const hook = path.join(r, ".git/hooks/post-commit");
+    fs.writeFileSync(hook, `#!/bin/sh\nREAL=git\nunset GIT_INDEX_FILE\n${COMMIT_ON_TOP}\n`, {
+      mode: 0o755,
+    });
+
+    const { made } = headMovesBeforeCommit(THEIR_MERGE, () => commitOwnSet(r, set, "chore: rows"));
+
+    const theirs = git(r, "rev-parse", "incoming");
+    expect(git(r, "log", "-1", "--format=%s")).toBe("theirs");
+    expect(made).toEqual({
+      ok: false,
+      error: expect.stringContaining(`git checkout ${theirs} -- <path>`),
+    });
+    expect(fs.existsSync(path.join(r, ".git/index.lock"))).toBe(false);
+  });
+
+  it("refuses a rows commit while a cherry-pick is in progress", () => {
+    const { r, set } = runRowOnDev();
+    git(r, "update-ref", "CHERRY_PICK_HEAD", "incoming");
+    const before = head(r);
+
+    const made = commitOwnSet(r, set, "chore: rows");
+
+    expect(made).toEqual({
+      ok: false,
+      error: expect.stringContaining("cherry-pick is in progress"),
+    });
+    expect(head(r)).toBe(before);
+    expect(git(r, "rev-parse", "CHERRY_PICK_HEAD")).toBe(git(r, "rev-parse", "incoming"));
+    expect(fs.existsSync(path.join(r, ".git/index.lock"))).toBe(false);
+  });
+
+  it("refuses a rows commit while a merge is in progress", () => {
+    const { r, set } = runRowOnDev();
+    git(r, "merge", "-q", "--no-ff", "--no-commit", "incoming");
+    const before = head(r);
+
+    const made = commitOwnSet(r, set, "chore: rows");
+
+    expect(made).toEqual({ ok: false, error: expect.stringContaining("merge is in progress") });
+    expect(head(r)).toBe(before);
+    expect(git(r, "rev-parse", "MERGE_HEAD")).toBe(git(r, "rev-parse", "incoming"));
+    expect(fs.existsSync(path.join(r, ".git/index.lock"))).toBe(false);
+  });
+
+  /** Block this process, as `commitOwnSet` does, until `file` exists or 10 seconds pass. */
+  function blockUntil(file: string) {
+    const until = Date.now() + 10_000;
+    while (!fs.existsSync(file) && Date.now() < until)
+      Atomics.wait(new Int32Array(new SharedArrayBuffer(4)), 0, 0, 20);
+  }
+
+  it(
+    "a slow fast-forward beside a rows commit lets both end well with a clean tree",
+    async () => {
+      const r = devWithIncoming();
+      git(r, "switch", "-q", "incoming");
+      put(r, ".gitattributes", "z.txt filter=slow\n");
+      commitAll(r, "chore: slow checkout of z.txt");
+      git(r, "switch", "-q", "dev");
+      // No row is dirty before the run, so the tree can end clean; the set names the ledger
+      // as rows, which commits it through the temporary index.
+      add(r, ".bkit/issues.jsonl", row("run"));
+      const set = {
+        plain: [],
+        ledgers: [{ path: ".bkit/issues.jsonl", text: `${row("base")}${row("run")}` }],
+      };
+      // The filter says when it runs, inside the merge's lock, and outlasts a 5 s wait.
+      const running = path.join(tmp(), "smudge-running");
+      git(r, "config", "filter.slow.smudge", `: > "${running}"; sleep 6; cat`);
+
+      const merge = spawn("git", ["merge", "--ff-only", "-q", "incoming"], {
+        cwd: r,
+        stdio: "ignore",
+      });
+      const merged = new Promise<number | null>((resolve) => merge.on("close", resolve));
+      blockUntil(running);
+      expect(fs.existsSync(running), "the merge runs its filter").toBe(true);
+      expect(fs.existsSync(path.join(r, ".git/index.lock")), "the merge holds index.lock").toBe(
+        true,
+      );
+
+      const made = commitOwnSet(r, set, "chore: rows");
+
+      expect(await merged).toBe(0);
+      expect(made).toEqual({ ok: true, sha: head(r) });
+      expect(git(r, "rev-parse", "HEAD~1")).toBe(git(r, "rev-parse", "incoming"));
+      expect(git(r, "show", "HEAD:.bkit/issues.jsonl")).toBe(rowsInHead(made));
+      expect(git(r, "status", "--porcelain")).toBe("");
+    },
+    localLimit(40_000),
+  );
+
+  it("a wrong commit is taken back to its own parent when dev moved without a reflog entry", () => {
+    const { r, set } = runRowOnDev();
+    const logged = head(r);
+    // Both moves write the ref file alone: the first before the run reads HEAD, the second after.
+    const unlogged = (sha: string) => `printf '%s\\n' ${sha} > .git/refs/heads/dev`;
+    const read = git(r, "commit-tree", "HEAD^{tree}", "-p", logged, "-m", "moved before the run");
+    put(r, ".git/refs/heads/dev", `${read}\n`);
+    const theirs = git(r, "commit-tree", "incoming^{tree}", "-p", read, "-m", "theirs");
+    // The reflog's answer for the run's commit is the last commit it knows, not the parent.
+    const reflog = ".git/logs/refs/heads/dev";
+    const rewritten = path.join(r, ".git/reflog-rewritten");
+    fs.writeFileSync(
+      path.join(r, ".git/hooks/post-commit"),
+      [
+        "#!/bin/sh",
+        `[ -e "${rewritten}" ] && exit 0`,
+        `{ sed '$d' ${reflog}; tail -n 1 ${reflog} | sed "s/^[0-9a-f]*/${logged}/"; } > ${reflog}.new`,
+        `mv ${reflog}.new ${reflog}`,
+        `: > "${rewritten}"`,
+        "",
+      ].join("\n"),
+      { mode: 0o755 },
+    );
+
# 13 more lines of .bkit/core/engine/commands/workflow/ledgers.test.ts not shown

### .bkit/core/engine/audits/workflows/close-squash.integration.test.ts
diff --git a/.bkit/core/engine/audits/workflows/close-squash.integration.test.ts b/.bkit/core/engine/audits/workflows/close-squash.integration.test.ts
index 8fb564566..08a4abe62 100644
--- a/.bkit/core/engine/audits/workflows/close-squash.integration.test.ts
+++ b/.bkit/core/engine/audits/workflows/close-squash.integration.test.ts
@@ -7,12 +7,14 @@
 // fast-forward, worktree removal) runs from the repo's built dist/, linked into
 // the fixture at the path Step 1 resolves.
 
-import { execFileSync, spawnSync } from "node:child_process";
+import { execFileSync, spawn, spawnSync } from "node:child_process";
+import { once } from "node:events";
 import * as fs from "node:fs";
 import * as os from "node:os";
 import * as path from "node:path";
-import { afterEach, describe, expect, it } from "vitest";
+import { afterEach, describe, expect, it, vi } from "vitest";
 import { gatePackage, useGateRunner } from "../../../../../vitest.gate-fixture";
+import { localLimit } from "../../../../../vitest.timeout-budget";
 import { parseText } from "../../shared/text";
 
 useGateRunner();
@@ -110,7 +112,15 @@ function initFixture(
 function runClose(
   workflow: "design" | "plan",
   repo: string,
-  opts: { fid?: string; issue?: string; env?: Record<string, string> } = {},
+  opts: {
+    fid?: string;
+    issue?: string;
+    env?: Record<string, string>;
+    json?: boolean;
+    cwd?: string;
+    /** Flags appended to the line, as a PR close re-entry does. */
+    args?: string;
+  } = {},
 ): { status: number | null; stdout: string; stderr: string } {
   const FID = opts.fid ?? DEFAULT_FID;
   const script = landLine(workflow)
@@ -123,8 +133,9 @@ function runClose(
     .replaceAll("{BRANCH}", `feat/${FID}`);
   expect(script).not.toMatch(/\{[A-Z_]+\}/);
   // The worktree is the cwd the orchestrator runs the close from; the line cds to the main checkout.
-  const res = spawnSync("bash", ["-c", script], {
-    cwd: path.join(repo, ".worktrees", FID),
+  const line = [script, opts.args, opts.json ? "--json" : ""].filter(Boolean).join(" ");
+  const res = spawnSync("bash", ["-c", line], {
+    cwd: opts.cwd ?? path.join(repo, ".worktrees", FID),
     encoding: "utf-8",
     env: { ...process.env, BKIT_RUNTIME: "LOCAL", ...opts.env },
   });
@@ -136,6 +147,12 @@ function remoteDev(repo: string): string {
   return git(repo, "rev-parse", "origin/dev");
 }
 
+/** The lines the gate fixture's package runner appended to `.git/{name}`; none when absent. */
+function gateLog(repo: string, name: string): string[] {
+  const file = path.join(repo, ".git", name);
+  return fs.existsSync(file) ? fs.readFileSync(file, "utf-8").trim().split("\n") : [];
+}
+
 function expectBranchKept(fx: Fixture): void {
   expect(git(fx.repo, "branch", "--list", `feat/${FID}`)).toContain(`feat/${FID}`);
   expect(git(fx.repo, "ls-remote", "origin", `refs/heads/feat/${FID}`)).not.toBe("");
@@ -153,13 +170,44 @@ describe.each(["design", "plan"] as const)("bkit-%s.md local close squash", (wor
     expect(res.status, res.stderr).toBe(0);
     expect(git(fx.repo, "rev-parse", `origin/dev:${fx.docPath}`)).not.toBe("");
     // The fast-forward would overwrite the edit, so git refuses it and local dev stays put.
-    expect(res.stderr).toContain("local dev not fast-forwarded");
     expect(git(fx.repo, "rev-parse", "dev")).toBe(fx.devBefore);
     expect(fs.readFileSync(path.join(fx.repo, "docs/roadmap.md"), "utf-8")).toContain(
       "another session",
     );
   });
 
+  it("the close JSON reports localDev blocked: edited-files and exits 0", () => {
+    const fx = initFixture(workflow);
+    write(path.join(fx.repo, "docs/roadmap.md"), "# Roadmap\n- edited by another session\n");
+
+    const res = runClose(workflow, fx.repo, { json: true });
+
+    expect(res.status, res.stderr).toBe(0);
+    expect(JSON.parse(res.stdout)).toMatchObject({
+      localDev: { state: "blocked", reason: "edited-files" },
+    });
+    expect(git(fx.repo, "rev-parse", "dev")).toBe(fx.devBefore);
+    expect(fs.readFileSync(path.join(fx.repo, "docs/roadmap.md"), "utf-8")).toContain(
+      "another session",
+    );
+  });
+
+  it("a close that moves local dev under the main checkout runs one frozen install", () => {
+    const fx = initFixture(workflow);
+
+    const res = runClose(workflow, fx.repo);
+
+    expect(res.status, res.stderr).toBe(0);
+    expect(git(fx.repo, "rev-parse", "dev")).toBe(remoteDev(fx.repo));
+    // The throwaway landing checkout logs its own install there too: count the main checkout's.
+    const main = fs.realpathSync(fx.repo);
+    const runs = gateLog(fx.repo, "fixture-install-runs");
+    expect(runs.filter((cwd) => cwd === main)).toEqual([main]);
+    // The main checkout's install follows the landing, so its args are the last line.
+    expect(runs.at(-1)).toBe(main);
+    expect(gateLog(fx.repo, "fixture-install-args").at(-1)).toContain("--frozen-lockfile");
+  });
+
   it("lands without pushing local dev's own commits, and leaves local dev where it was", () => {
     const fx = initFixture(workflow);
     write(path.join(fx.repo, "src/app.ts"), "export const local = 1;\n");
@@ -241,6 +289,240 @@ describe.each(["design", "plan"] as const)("bkit-%s.md local close squash", (wor
     expect(fs.existsSync(path.join(fx.repo, ".worktrees", FID))).toBe(false);
     expect(git(fx.repo, "status", "--porcelain", "--", "src/app.ts")).toBe("M src/app.ts");
   });
+
+  it("a second run of the land line after its landing reports the landing and exits 0", () => {
+    const fx = initFixture(workflow);
+    const first = runClose(workflow, fx.repo, { json: true });
+    expect(first.status, first.stderr).toBe(0);
+    const { landedSha } = JSON.parse(first.stdout) as { landedSha: string };
+    // A command stopped during the local dev sync leaves this: landed, branch and worktree gone.
+    expect(git(fx.repo, "branch", "--list", `feat/${FID}`)).toBe("");
+    expect(fs.existsSync(path.join(fx.repo, ".worktrees", FID))).toBe(false);
+    // Another landing follows, so the dev tip is no longer the commit this run has to report.
+    const other = path.join(path.dirname(fx.repo), "other");
+    const remote = path.join(path.dirname(fx.repo), "remote.git");
+    execFileSync("git", ["clone", "-q", "-b", "dev", remote, other]);
+    git(other, "config", "user.email", "t@t.t");
+    git(other, "config", "user.name", "t");
+    write(path.join(other, "src/later.ts"), "export {};\n");
+    git(other, "add", "-A");
+    git(other, "commit", "-q", "-m", "a later landing");
+    git(other, "push", "-q", "origin", "dev");
+    const devAfter = remoteDev(fx.repo);
+    expect(devAfter).not.toBe(landedSha);
+
+    const res = runClose(workflow, fx.repo, { json: true, cwd: fx.repo });
+
+    expect(`${res.stdout}\n${res.stderr}`).not.toContain("nothing landed");
+    expect(res.status, res.stderr).toBe(0);
+    expect(JSON.parse(res.stdout)).toMatchObject({ canonicalRef: "origin/dev", landedSha });
+    expect(remoteDev(fx.repo)).toBe(devAfter);
+
+    // A feature with no branch and no landing on origin/dev is still stopped.
+    const never = runClose(workflow, fx.repo, {
+      fid: "998-never-landed",
+      issue: "998",
+      cwd: fx.repo,
+    });
+
+    expect(never.status, never.stderr).toBe(17);
+    expect(remoteDev(fx.repo)).toBe(devAfter);
+  });
+});
+
+describe("bkit-plan.md close run again after its landing", () => {
+  const wtOf = (fx: Fixture) => path.join(fx.repo, ".worktrees", FID);
+  const statusRows = `docs/plans/${MONTH}/logs/${FID}/status.jsonl`;
+
+  function rerun(
+    fx: Fixture,
+    opts: { args?: string; env?: Record<string, string> } = {},
+  ): { status: number | null; stdout: string; stderr: string } {
+    return runClose("plan", fx.repo, { json: true, cwd: fx.repo, ...opts });
+  }
+
+  const landedShaOf = (stdout: string) => (JSON.parse(stdout) as { landedSha: string }).landedSha;
+
+  /** A first close that keeps the branch and worktree, as the worktree holds an uncommitted file. */
+  function landKept(fx: Fixture): string {
+    write(path.join(wtOf(fx), "wip.txt"), "wip\n");
+    const first = rerun(fx);
+    expect(first.status, first.stderr).toBe(0);
+    expect(git(fx.repo, "branch", "--list", `feat/${FID}`)).toContain(`feat/${FID}`);
+    return landedShaOf(first.stdout);
+  }
+
+  function commitInWorktree(fx: Fixture, file: string, content: string): void {
+    write(path.join(wtOf(fx), file), content);
+    git(wtOf(fx), "add", "--", file);
+    git(wtOf(fx), "commit", "-q", "-m", "new work");
+  }
+
+  it("lands a kept branch with nothing new again, and keeps it and its uncommitted file", () => {
+    const fx = initFixture("plan");
+    const firstSha = landKept(fx);
+    const tip = git(fx.repo, "rev-parse", `feat/${FID}`);
+
+    const res = rerun(fx);
+
+    expect(res.status, res.stderr).toBe(0);
+    expect(JSON.parse(res.stdout)).toMatchObject({
+      canonicalRef: "origin/dev",
+      worktree: { removed: false, reason: "uncommitted" },
+    });
+    // One bookkeeping commit follows the first landing.
+    expect(remoteDev(fx.repo)).toBe(landedShaOf(res.stdout));
+    expect(git(fx.repo, "rev-parse", "origin/dev~1")).toBe(firstSha);
+    expect(git(fx.repo, "diff", "--name-only", firstSha, "origin/dev").split("\n").sort()).toEqual([
+      ".bkit/issues.jsonl",
+      "docs/roadmap.md",
+    ]);
+    expect(git(fx.repo, "rev-parse", `feat/${FID}`)).toBe(tip);
+    expect(fs.readFileSync(path.join(wtOf(fx), "wip.txt"), "utf8")).toBe("wip\n");
+  });
+
+  it("still lands a kept branch that gained a row, a doc or a hand-written line since its landing", () => {
+    const ledger = ".bkit/notes.jsonl";
+    const changes: Array<[string, (fx: Fixture) => void, (fx: Fixture) => void]> = [
+      [
+        "a new status row",
+        (fx) => commitInWorktree(fx, statusRows, '{"type":"workflow-started"}\n{"type":"again"}\n'),
+        (fx) => expect(git(fx.repo, "show", `origin/dev:${statusRows}`)).toContain('"again"'),
+      ],
+      [
+        "a new doc",
+        (fx) => commitInWorktree(fx, `docs/plans/${MONTH}/logs/${FID}/more.md`, "more\n"),
+        (fx) =>
+          expect(git(fx.repo, "show", `origin/dev:docs/plans/${MONTH}/logs/${FID}/more.md`)).toBe(
+            "more",
+          ),
+      ],
+      [
+        "a new roadmap line",
+        (fx) => commitInWorktree(fx, "docs/roadmap.md", `# Roadmap\n- ${FID}\n- by hand\n`),
+        (fx) =>
+          expect(git(fx.repo, "log", "--format=%s", "origin/dev", "-n", "1")).toBe(
+            `docs(${FID}): plan DONE bkit [skip ci]`,
+          ),
+      ],
+      [
+        "a removed ledger row",
+        (fx) => commitInWorktree(fx, ledger, ""),
+        (fx) =>
+          expect(git(fx.repo, "log", "--format=%s", "origin/dev", "-n", "1")).toBe(
+            `docs(${FID}): plan DONE bkit [skip ci]`,
+          ),
+      ],
+    ];
+    for (const [name, change, landed] of changes) {
+      const fx = initFixture("plan");
+      // A ledger row dev and the branch both held before the landing.
+      write(path.join(fx.repo, ledger), '{"row":1}\n');
+      git(fx.repo, "add", "--", ledger);
+      git(fx.repo, "commit", "-q", "-m", "ledger");
+      git(fx.repo, "push", "-q", "origin", "dev");
+      git(wtOf(fx), "merge", "-q", "--no-edit", "dev");
+      landKept(fx);
+      const devAfter = remoteDev(fx.repo);
+      change(fx);
+
+      const res = rerun(fx);
+
+      expect(res.status, `${name}: ${res.stderr}`).toBe(0);
+      expect(remoteDev(fx.repo), name).not.toBe(devAfter);
+      landed(fx);
+    }
+  });
+
+  it("reports the given merge commit on a --pr re-run only when the branch is gone", () => {
+    const fx = initFixture("plan");
+    const bin = path.join(path.dirname(fx.repo), "stub-bin");
+    write(path.join(bin, "gh"), "#!/bin/sh\nexit 4\n");
+    fs.chmodSync(path.join(bin, "gh"), 0o755);
+    const env = { PATH: `${bin}${path.delimiter}${process.env.PATH}` };
+    const branchTip = git(fx.repo, "rev-parse", `feat/${FID}`);
+    const first = rerun(fx);
+    expect(first.status, first.stderr).toBe(0);
+    const landedSha = landedShaOf(first.stdout);
+    const devAfter = remoteDev(fx.repo);
+
+    const res = rerun(fx, { args: `--pr=7 --merged-sha=${landedSha}`, env });
+
+    expect(res.status, res.stderr).toBe(0);
+    expect(JSON.parse(res.stdout)).toMatchObject({
+      landedSha,
+      canonicalRef: "origin/dev",
+      prNumber: 7,
+    });
+    // A commit that is not on origin/dev, or does not hold the doc, proves no landing.
+    // 18: the branch comparison fails. 3: the commit holds no status file to audit.
+    for (const [sha, status] of [
+      [branchTip, 18],
+      [fx.devBefore, 3],
+    ] as const) {
+      const wrong = rerun(fx, { args: `--pr=7 --merged-sha=${sha}`, env });
+      expect(wrong.status, wrong.stderr).toBe(status);
+    }
+    expect(remoteDev(fx.repo)).toBe(devAfter);
+
+    // With the branch present, its new work is compared and kept.
+    git(fx.repo, "branch", `feat/${FID}`, branchTip);
+    git(fx.repo, "worktree", "add", "-q", wtOf(fx), `feat/${FID}`);
+    commitInWorktree(fx, `docs/plans/${MONTH}/logs/${FID}/more.md`, "more\n");
+    const kept = rerun(fx, { args: `--pr=7 --merged-sha=${landedSha}`, env });
+
+    expect(kept.status, kept.stderr).toBe(18);
+    expect(git(fx.repo, "branch", "--list", `feat/${FID}`)).toContain(`feat/${FID}`);
+  });
+
+  /** Squash feat/{FID} onto origin/dev under `subject`, as a PR merge does, and drop the branch. */
+  function mergeAs(fx: Fixture, subject: string): string {
+    const other = path.join(path.dirname(fx.repo), "other");
+    const remote = path.join(path.dirname(fx.repo), "remote.git");
+    execFileSync("git", ["clone", "-q", "-b", "dev", remote, other]);
+    git(other, "config", "user.email", "t@t.t");
+    git(other, "config", "user.name", "t");
+    git(other, "merge", "--squash", "-q", `origin/feat/${FID}`);
+    git(other, "commit", "-q", "-m", subject);
+    git(other, "push", "-q", "origin", "dev");
+    git(fx.repo, "worktree", "remove", "--force", wtOf(fx));
+    git(fx.repo, "branch", "-q", "-D", `feat/${FID}`);
+    return git(other, "rev-parse", "HEAD");
+  }
+
+  it("recognises a landing under the PR title, with or without GitHub's number suffix", () => {
+    for (const subject of [
+      `docs(${FID}): plan DONE`,
+      `docs(${FID}): plan DONE (#7)`,
+      `docs(${FID}): plan DONE bkit [skip ci] (#7)`,
+    ]) {
+      const fx = initFixture("plan");
+      const merged = mergeAs(fx, subject);
+
+      const res = rerun(fx);
+
+      expect(res.status, `${subject}: ${res.stderr}`).toBe(0);
+      expect(landedShaOf(res.stdout), subject).toBe(merged);
+      expect(remoteDev(fx.repo), subject).toBe(merged);
+    }
+  });
+
+  it("takes no other title for this workflow's landing", () => {
+    for (const subject of [
+      "docs(998-other): plan DONE (#7)",
+      `docs(${FID}): design DONE (#7)`,
+      `docs(${FID}): plan DONE (#7) again`,
+      `revert docs(${FID}): plan DONE`,
+    ]) {
+      const fx = initFixture("plan");
+      const merged = mergeAs(fx, subject);
+
+      const res = rerun(fx);
+
+      expect(res.status, `${subject}: ${res.stderr}`).toBe(17);
+      expect(remoteDev(fx.repo), subject).toBe(merged);
+    }
+  });
 });
 
 describe("bkit-design.md close with no issue", () => {
@@ -448,3 +730,130 @@ describe("bkit-build.md held close", () => {
     expect(fs.existsSync(path.join(fx.repo, ".bkit/issues.jsonl"))).toBe(false);
   });
 });
+
+// ---------------------------------------------------------------------------
+// Ship's close, run from dist/ as its own process and stopped while the local dev
+// install runs.
+// ---------------------------------------------------------------------------
+
+describe("ship close stopped during the local dev install", () => {
+  it(
+    "a ship close stopped during the local dev install is run again and finishes",
+    async () => {
+      const fx = initFixture("build");
+      const wt = path.join(fx.repo, ".worktrees", FID);
+      const logs = `docs/plans/${MONTH}/logs/${FID}`;
+      const status = path.join(wt, logs, "status.jsonl");
+      const lockFile = path.join(fx.repo, logs, ".lock");
+      // The feature PR is merged: dev holds the branch's work.
+      git(fx.repo, "merge", "-q", "--ff-only", `feat/${FID}`);
+      git(fx.repo, "push", "-q", "origin", "dev");
+      write(status, '{"type":"workflow-started","workflow":"ship","at":"2020-01-01T00:00:00Z"}\n');
+
+      const tmp = path.dirname(fx.repo);
+      const bin = path.join(tmp, "install-bin");
+      const started = path.join(tmp, "install-started");
+      const release = path.join(tmp, "install-release");
+      const ended = path.join(tmp, "install-ended");
+      const gateRunner = path.resolve("tests/fixtures/gates/pnpm.cjs");
+      const main = fs.realpathSync(fx.repo);
+      /** A `pnpm` whose install in the main checkout runs `body`; every other call runs as usual. */
+      const standIn = (body: string) => {
+        write(
+          path.join(bin, "pnpm"),
+          `#!/bin/sh\nif [ "$1" = install ] && [ "$(pwd -P)" = "${main}" ]; then\n${body}\nfi\nexec "${gateRunner}" "$@"\n`,
+        );
+        fs.chmodSync(path.join(bin, "pnpm"), 0o755);
+      };
+      // Waits until released, and at most 30 seconds.
+      standIn(
+        [
+          `: > "${started}"`,
+          "i=0",
+          `while [ ! -f "${release}" ] && [ "$i" -lt 300 ]; do sleep 0.1; i=$((i+1)); done`,
+          `: > "${ended}"`,
+          "exit 1",
+        ].join("\n"),
+      );
+      const env = {
+        ...process.env,
+        BKIT_RUNTIME: "LOCAL",
+        PATH: `${bin}${path.delimiter}${process.env.PATH}`,
+      };
+
+      const lock = spawnSync(
+        process.execPath,
+        [
+          BKIT_BIN,
+          "locks",
+          "acquire",
+          "--kind=workflow",
+          "--workflow=ship",
+          `--fid=${FID}`,
+          `--month=${MONTH}`,
+          "--json",
+        ],
+        { cwd: fx.repo, encoding: "utf-8", env },
+      );
+      expect(lock.status, lock.stderr).toBe(0);
+      const { token } = JSON.parse(lock.stdout) as { token: string };
+      const close = [
+        BKIT_BIN,
+        "workflows",
+        "close",
+        "--workflow=ship",
+        `--fid=${FID}`,
+        `--month=${MONTH}`,
+        `--file=${status}`,
+        "--pr-number=42",
+        `--squash-sha=${git(wt, "rev-parse", "HEAD")}`,
+        `--outbox=${path.join(fx.repo, ".git", "bkit-outbox", FID)}`,
+        "--flush",
+        `--branch=feat/${FID}`,
+        `--token=${token}`,
+        "--json",
+      ];
+
+      const first = spawn(process.execPath, close, { cwd: wt, env, stdio: "ignore" });
+      const firstExit = once(first, "exit");
+      try {
+        await vi.waitFor(
+          () => {
+            expect(first.exitCode, "the close ended before its install started").toBeNull();
+            expect(fs.existsSync(started)).toBe(true);
+          },
+          { timeout: localLimit(20_000), interval: 50 },
+        );
+      } finally {
+        first.kill("SIGKILL");
+        await firstExit;
+        fs.writeFileSync(release, "");
+      }
+      await vi.waitFor(() => expect(fs.existsSync(ended)).toBe(true), {
+        timeout: localLimit(10_000),
+        interval: 50,
+      });
+
+      const left = () => ({
+        worktree: fs.existsSync(wt),
+        branch: git(fx.repo, "branch", "--list", `feat/${FID}`) !== "",
+        status: fs.existsSync(status),
+        lock: fs.existsSync(lockFile),
+      });
+      expect.soft(left()).toEqual({ worktree: true, branch: true, status: true, lock: true });
+
+      standIn("exit 0");
+      const second = spawnSync(process.execPath, close, {
+        // A removed worktree leaves only the main checkout to run from.
+        cwd: [wt, fx.repo].find((dir) => fs.existsSync(dir)),
+        encoding: "utf-8",
+        env,
+      });
+
+      expect(second.status, `${second.stdout}\n${second.stderr}`).toBe(0);
+      expect(JSON.parse(second.stdout)).toMatchObject({ landed: { ref: "dev" } });
+      expect(left()).toEqual({ worktree: false, branch: false, status: false, lock: false });
+    },
+    localLimit(60_000),
+  );
+});

### .bkit/core/engine/commands/workflow/local-dev.ts
diff --git a/.bkit/core/engine/commands/workflow/local-dev.ts b/.bkit/core/engine/commands/workflow/local-dev.ts
new file mode 100644
index 000000000..1c56b4681
--- /dev/null
+++ b/.bkit/core/engine/commands/workflow/local-dev.ts
@@ -0,0 +1,367 @@
+// local-dev.ts — bring local `dev` level with `origin/dev` after a landing, when a
+// fast-forward can do it safely, and say in one line what happened. It moves `dev`
+// forward only: local commits, the index, the working tree, the active branch and
+// other worktrees stay as they are.
+
+import { spawn, spawnSync } from "node:child_process";
+import { once } from "node:events";
+import * as fs from "node:fs";
+import * as path from "node:path";
+
+import { DEV, git, runGit } from "../lib.js";
+import { devRefRace, fetchDev, landBackoffMs, sleep } from "../land.js";
+import { COULD_NOT_RUN_EXIT_CODES, installCommand } from "../../shared/package-manager.js";
+import { TIMEOUTS } from "../../shared/timeouts.js";
+import { holdStopSignals } from "./ledgers.js";
+import { branchTree } from "./worktrees.js";
+
+const UPSTREAM = `origin/${DEV}`;
+const LOCAL_REF = `refs/heads/${DEV}`;
+const UPSTREAM_REF = `refs/remotes/${UPSTREAM}`;
+
+export type LocalDevState =
+  | "equal"
+  | "fast-forwarded"
+  | "ahead"
+  | "divergent"
+  | "blocked"
+  | "unavailable"
+  | "pending"
+  | "not-applicable";
+
+export type LocalDevReason =
+  | "occupied"
+  | "edited-files"
+  | "git-refused"
+  | "fetch-failed"
+  | "internal"
+  | "close-pr-open"
+  | "no-local-dev"
+  | "no-dev-push-runtime";
+
+export interface LocalDevSync {
+  state: LocalDevState;
+  reason: LocalDevReason | null;
+  /** Commits local `dev` has that the fetched tip lacks; null when not counted. */
+  ahead: number | null;
+  /** Commits the fetched tip had that local `dev` lacked; null when not counted. */
+  behind: number | null;
+  /** Local `dev` before the sync. */
+  from: string | null;
+  /** Local `dev` after the sync. */
+  to: string | null;
+  /** The fetched `origin/dev` tip. */
+  target: string | null;
+  /** The frozen install: true, false (failed), null (not run). */
+  installed: boolean | null;
+  line: string;
+}
+
+export interface LocalDevOptions {
+  runtimeDevPushes: boolean;
+  /** An open close PR still holds the landing. */
+  pendingPr?: number;
+  /** The commit the caller landed on `origin/dev`. */
+  landed?: string;
+  /** How many of the run's own commits are on `origin/dev` as copies. */
+  replayedOwn?: number;
+  routine?: "failure-handover";
+  /** The caller fetched `origin/dev` successfully after its landing. */
+  fetched?: boolean;
+}
+
+/** Fetch `origin/dev`, retrying while another git process holds the ref. */
+async function fetched(root: string, log: (message: string) => void): Promise<boolean> {
+  for (let attempt = 1; ; attempt++) {
+    const res = fetchDev(root);
+    if (res.ok) return true;
+    if (attempt >= TIMEOUTS.LOCAL_DEV_FETCH_ATTEMPTS || !devRefRace(res.stderr)) {
+      log(`git fetch origin ${DEV} failed: ${res.stderr}`);
+      return false;
+    }
+    await sleep(landBackoffMs(attempt));
+  }
+}
+
+/**
+ * Kill the running child `pid` and every process below it. All are paused first: a
+ * paused process starts no child and stays the parent of those it has, so a list
+ * that names nobody new is complete. Without a process list only `pid` is killed.
+ * A stop signal takes effect after the kill, so that nothing stays paused.
+ */
+function killTree(pid: number, log: (message: string) => void): void {
+  const letSignalsPass = holdStopSignals();
+  const paused = new Set<number>();
+  const signal = (p: number, name: "SIGSTOP" | "SIGKILL"): boolean => {
+    try {
+      return process.kill(p, name);
+    } catch (err) {
+      if ((err as NodeJS.ErrnoException).code !== "ESRCH")
+        log(`warning: local ${DEV} sync could not end process ${p} of the install: ${String(err)}`);
+      return false;
+    }
+  };
+  const pause = (p: number) => {
+    if (signal(p, "SIGSTOP")) paused.add(p);
+  };
+  pause(pid);
+  let complete = false;
+  // The bound covers processes that start others faster than `ps` lists them.
+  for (let round = 0; round < 50 && !complete; round++) {
+    const ps = spawnSync("ps", ["-A", "-o", "pid=", "-o", "ppid="], {
+      encoding: "utf-8",
+      timeout: 5000,
+    });
+    if (ps.error !== undefined) break;
+    // A stop signal to the caller's process group makes `ps` fail too; list again.
+    if (ps.status !== 0) continue;
+    // Only a parent paused before `ps` started cannot have reaped its child since,
+    // which would free the child's number for another process.
+    const parents = new Set(paused);
+    for (const row of ps.stdout.split("\n")) {
+      const [child, parent] = row.trim().split(/\s+/).map(Number) as [number, number];
+      if (parents.has(parent) && !paused.has(child)) pause(child);
+    }
+    complete = paused.size === parents.size;
+  }
+  // Children first: a paused parent keeps the number of an ended child reserved.
+  for (const p of [...paused].reverse()) signal(p, "SIGKILL");
+  if (!complete)
+    log(
+      `warning: local ${DEV} sync could not list every process of the install; some may still run`,
+    );
+  letSignalsPass();
+}
+
+/**
+ * Frozen install in the main checkout: false (logged) when it failed, could not
+ * run or outlived its time limit; null when there is nothing to install. It stays
+ * in the caller's process group, so a stop signal to that group reaches it. The
+ * time limit ends the package runner and every process below it.
+ */
+export async function install(
+  root: string,
+  log: (message: string) => void,
+): Promise<boolean | null> {
+  if (!fs.existsSync(path.join(root, "package.json"))) return null;
+  const argv = installCommand({ frozen: true });
+  const limit = TIMEOUTS.LOCAL_DEV_INSTALL_TIMEOUT_S;
+  let timer: NodeJS.Timeout | undefined;
+  let timedOut = false;
+  let ended: number | string | null;
+  try {
+    const child = spawn(argv[0]!, argv.slice(1), { cwd: root, stdio: "ignore" });
+    timer = setTimeout(() => {
+      timedOut = true;
+      if (child.pid !== undefined) killTree(child.pid, log);
+    }, limit * 1000);
+    const [code, signal] = (await once(child, "exit")) as [number | null, string | null];
+    ended = code ?? signal;
+  } catch (err) {
+    log(`${argv.join(" ")} could not run (${String(err)}) — dependencies not installed`);
+    return false;
+  } finally {
+    clearTimeout(timer);
+  }
+  if (ended === 0) return true;
+  const couldNotRun = typeof ended === "number" && COULD_NOT_RUN_EXIT_CODES.has(ended);
+  log(
+    timedOut
+      ? `${argv.join(" ")} did not finish in ${limit} s and was stopped — dependency install failed`
+      : couldNotRun
+        ? `${argv.join(" ")} could not run — dependencies not installed`
+        : `${argv.join(" ")} exited ${ended} — dependency install failed`,
+  );
+  return false;
+}
+
+const short = (sha: string | null) => sha?.slice(0, 7) ?? "";
+
+/** The one sentence a workflow shows; it names no command that rewrites or publishes history. */
+function lineFor(r: Omit<LocalDevSync, "line">, o: LocalDevOptions, holder?: string): string {
+  const see = `git log --oneline ${UPSTREAM}..${DEV}`;
+  const level = `bring local ${DEV} level by hand`;
+  const rerun = "bkit branches sync-dev";
+  switch (r.state) {
+    case "equal":
+      return `Local ${DEV}: level with ${UPSTREAM} (${short(r.to)}).`;
+    case "fast-forwarded": {
+      const synced = `Local ${DEV}: synced to ${UPSTREAM} (${short(r.to)})`;
+      return r.installed === false
+        ? `${synced}, but the dependency install failed — run the frozen install by hand: ${installCommand({ frozen: true }).join(" ")}.`
+        : `${synced}.`;
+    }
+    case "ahead":
+      return `Local ${DEV}: not moved — ${r.ahead} ahead of ${UPSTREAM}. See them with ${see}, then ${level}.`;
+    case "divergent":
+      return o.replayedOwn === r.ahead
+        ? `Local ${DEV}: ${r.ahead} ahead / ${r.behind} behind ${UPSTREAM} — the ${r.ahead} are this run's own commits, already on GitHub as copies (expected after a debug run on ${DEV}). See them with ${see}, then ${level}.`
+        : `Local ${DEV}: not moved — ${r.ahead} ahead / ${r.behind} behind ${UPSTREAM} (divergent). See the local-only commits with ${see}, then ${level}.`;
+    case "blocked": {
+      const notMoved = `Local ${DEV}: not moved — ${r.behind} behind;`;
+      if (r.reason === "occupied")
+        return `${notMoved} ${DEV} is checked out in ${holder}. Run ${rerun} once that checkout is on another branch.`;
+      if (r.reason !== "edited-files")
+        return `${notMoved} git refused the fast-forward. Run ${rerun} to see why.`;
+      return o.routine === "failure-handover"
+        ? `Local ${DEV}: not moved — the failure record's edits touch files the update changes (expected after a failure handover on ${DEV}). Run ${rerun} once they are moved aside.`
+        : `${notMoved} an uncommitted or ignored file is in the way of the update. Move it aside, then run ${rerun}.`;
+    }
+    case "pending":
+      return `Local ${DEV}: not checked — landing pending on close PR #${o.pendingPr}; run ${rerun} after it merges.`;
+    case "unavailable":
+      return r.reason === "fetch-failed"
+        ? `Local ${DEV}: not checked — fetching ${UPSTREAM} failed; run ${rerun}.`
+        : `Local ${DEV}: not checked — the sync hit an internal error (logged); run ${rerun}.`;
+    case "not-applicable":
+      return r.reason === "no-local-dev"
+        ? `Local ${DEV}: not applicable — this clone has no local ${DEV} branch.`
+        : `Local ${DEV}: not applicable — this runtime does not push ${DEV}.`;
+  }
+}
+
+function report(
+  o: LocalDevOptions,
+  state: LocalDevState,
+  rest: Partial<Omit<LocalDevSync, "state" | "line">> = {},
+  holder?: string,
+): LocalDevSync {
+  const r = {
+    state,
+    reason: null,
+    ahead: null,
+    behind: null,
+    from: null,
+    to: null,
+    target: null,
+    installed: null,
+    ...rest,
+  };
+  const prefix =
+    o.landed === undefined ? "" : `Your work landed on ${UPSTREAM} (${short(o.landed)}). `;
+  return { ...r, line: `${prefix}${lineFor(r, o, holder)}` };
+}
+
+/** True when `file` exists, or a file stands where one of its folders belongs. */
+function onDisk(file: string): boolean {
+  try {
+    return fs.lstatSync(file, { throwIfNoEntry: false }) !== undefined;
+  } catch (err) {
+    if (err instanceof Error && "code" in err && err.code === "ENOTDIR") return true;
+    throw err;
+  }
+}
+
+/**
+ * The files the move changes that have a staged change, or an unstaged deletion,
+ * in the main checkout.
+ */
+function changesInTheWay(root: string, from: string, target: string) {
+  const diff = (...args: string[]) =>
+    (git(root, ["diff", "--name-only", "--no-renames", "-z", ...args]) ?? "")
+      .split("\0")
+      .filter((p) => p !== "");
+  const changed = new Set(diff(from, target));
+  const inTheWay = (...args: string[]) => diff(...args).filter((p) => changed.has(p));
+  return { staged: inTheWay("--cached"), deleted: inTheWay("--diff-filter=D") };
+}
+
+/**
+ * True when the main checkout has an uncommitted edit to a file the move changes,
+ * or anything, ignored or not, at a path the move adds.
+ */
+function editsInTheWay(root: string, from: string, target: string): boolean {
+  const diff = (...args: string[]) =>
+    git(root, ["diff", "--name-only", "--no-renames", ...args]) ?? "";
+  const changed = new Set(diff(from, target).split("\n"));
+  return (
+    diff("HEAD")
+      .split("\n")
+      .some((p) => p !== "" && changed.has(p)) ||
+    diff("-z", "--diff-filter=A", from, target)
+      .split("\0")
+      .some((p) => p !== "" && onDisk(path.join(root, p)))
+  );
+}
+
+/** Fetch, count and move local `dev` from `from`. */
+async function bringLevel(
+  root: string,
+  from: string,
+  o: LocalDevOptions,
+  log: (message: string) => void,
+): Promise<LocalDevSync> {
+  const unfetched = () => report(o, "unavailable", { reason: "fetch-failed", from, to: from });
+  if (o.fetched !== true && !(await fetched(root, log))) return unfetched();
+  const target = git(root, ["rev-parse", "-q", "--verify", UPSTREAM_REF]);
+  if (target === null) return unfetched();
+  const counts = git(root, ["rev-list", "--left-right", "--count", `${from}...${target}`]);
+  if (counts === null) {
+    log(`warning: local ${DEV} sync could not count ${from}...${target}`);
+    return report(o, "unavailable", { reason: "internal", from, to: from, target });
+  }
+  const [ahead, behind] = counts.split(/\s+/).map(Number) as [number, number];
+  const seen = { ahead, behind, from, to: from, target };
+  if (ahead > 0) return report(o, behind > 0 ? "divergent" : "ahead", seen);
+  if (behind === 0) return report(o, "equal", seen);
+
+  const onDev = git(root, ["symbolic-ref", "-q", "--short", "HEAD"]) === DEV;
+  // git fast-forwards over a staged change that equals the target, and so commits it
+  // away, and over an unstaged deletion, and so puts the file back.
+  const kept = onDev ? changesInTheWay(root, from, target) : { staged: [], deleted: [] };
+  for (const [what, files] of [
+    ["a staged change to", kept.staged],
+    ["an unstaged deletion of", kept.deleted],
+  ] as const) {
+    if (files.length > 0)
+      log(
+        `warning: local ${DEV} sync: ${what} a file the update changes is kept: ${files.join(", ")}`,
+      );
+  }
+  if (kept.staged.length > 0 || kept.deleted.length > 0)
+    return report(o, "blocked", { ...seen, reason: "edited-files" });
+  const moved = onDev
+    ? // The flags make git refuse instead of stashing an edit or replacing an ignored file.
+      runGit(root, ["merge", "--ff-only", "--no-autostash", "--no-overwrite-ignore", "-q", target])
+    : runGit(root, ["fetch", "-q", ".", `${target}:${LOCAL_REF}`]);
+  const to = git(root, ["rev-parse", "-q", "--verify", LOCAL_REF]) ?? from;
+  if (moved.ok) {
+    const installed = onDev ? await install(root, log) : null;
+    return report(o, "fast-forwarded", { ...seen, to, installed });
+  }
+
+  // A parallel sync may have moved `dev` to or past the target in the meantime.
+  const isAncestor = (a: string, b: string) =>
+    runGit(root, ["merge-base", "--is-ancestor", a, b]).ok;
+  if (isAncestor(target, to) && isAncestor(to, UPSTREAM_REF))
+    return report(o, "equal", { ...seen, ahead: 0, behind: 0, to });
+  const holder = onDev ? null : branchTree(root, DEV);
+  if (holder !== null) return report(o, "blocked", { ...seen, to, reason: "occupied" }, holder);
+  log(`warning: local ${DEV} sync: git refused the fast-forward: ${moved.stderr}`);
+  const reason = onDev && editsInTheWay(root, from, target) ? "edited-files" : "git-refused";
+  return report(o, "blocked", { ...seen, to, reason });
+}
+
+/**
+ * Fast-forward local `dev` to the fetched `origin/dev` when it is only behind:
+ * `merge --ff-only` when the main checkout `root` is on `dev`, followed by a
+ * frozen install, else the ref alone. Nothing is checked out or pushed. Every
+ * outcome is a result, so it never changes a caller's exit code.
+ */
+export async function syncLocalDev(
+  root: string,
+  o: LocalDevOptions,
+  log: (message: string) => void,
+): Promise<LocalDevSync> {
+  if (o.pendingPr !== undefined) return report(o, "pending", { reason: "close-pr-open" });
+  if (!o.runtimeDevPushes) return report(o, "not-applicable", { reason: "no-dev-push-runtime" });
+  const from = git(root, ["rev-parse", "-q", "--verify", LOCAL_REF]);
+  if (from === null) return report(o, "not-applicable", { reason: "no-local-dev" });
+  try {
+    return await bringLevel(root, from, o, log);
+  } catch (err) {
+    const detail = err instanceof Error ? (err.stack ?? err.message) : String(err);
+    log(`warning: local ${DEV} sync hit an internal error: ${detail}`);
+    return report(o, "unavailable", { reason: "internal", from });
+  }
+}

### .bkit/core/engine/commands/workflow/workflows.test.ts
diff --git a/.bkit/core/engine/commands/workflow/workflows.test.ts b/.bkit/core/engine/commands/workflow/workflows.test.ts
index 39cde75f1..033eeaf5c 100644
--- a/.bkit/core/engine/commands/workflow/workflows.test.ts
+++ b/.bkit/core/engine/commands/workflow/workflows.test.ts
@@ -5,12 +5,12 @@ import * as path from "node:path";
 
 import { afterEach, describe, expect, it, vi } from "vitest";
 import { localLimit } from "../../../../../vitest.timeout-budget";
-import { useGateRunner } from "../../../../../vitest.gate-fixture";
+import { gatePackage, useGateRunner } from "../../../../../vitest.gate-fixture";
 
 import { isManagedRun, runCommand } from "../lib";
 import { countersCommand } from "./counters";
 import { tipsText } from "../tips";
-import { newRecord, writeRecord } from "./ledgers";
+import { appendRecordCommit, newRecord, writeRecord } from "./ledgers";
 import { EXIT_LOCK_BUSY } from "./locks";
 import { chatFingerprint } from "./run-facts";
 import { sessionPublication } from "./tracker";
@@ -3177,7 +3177,7 @@ describe("bkit workflows handover", () => {
   }
   const devSubject = (remote: string) => git(remote, "log", "-1", "--format=%s", "dev");
 
-  it("--flush lands ONE FAILED commit on dev from a throwaway checkout, the main checkout untouched", async () => {
+  it("--flush lands ONE FAILED commit on dev from a throwaway checkout, and local dev follows", async () => {
     const { cwd, remote, wt } = withDevRemote();
     write(wt, `${REL}/status.jsonl`, jsonl([{ type: "workflow-failed", workflow: "ship" }]));
     const head = git(cwd, "rev-parse", "HEAD");
@@ -3185,7 +3185,8 @@ describe("bkit workflows handover", () => {
     expect(r.code).toBe(0);
     expect(devSubject(remote)).toBe("chore(12-export-csv): ship FAILED bkit [skip ci]");
     expect(git(remote, "show", `dev:${REL}/status.jsonl`)).toContain("workflow-failed");
-    expect(git(cwd, "rev-parse", "HEAD")).toBe(head);
+    expect(git(cwd, "rev-parse", "HEAD")).toBe(git(remote, "rev-parse", "dev"));
+    expect(git(cwd, "rev-parse", "HEAD^")).toBe(head);
     expect(git(cwd, "branch", "--show-current")).toBe("dev");
     expect(fs.existsSync(path.join(cwd, ".worktrees", `_land-${FID}`))).toBe(false);
     expect(r.json).toMatchObject({ pushed: true, ref: "dev", handover: null, comment: null });
@@ -3206,7 +3207,9 @@ describe("bkit workflows handover", () => {
     const r = await run(cwd, wf("handover", "ship", `--month=${M}`, "--flush", `--worktree=${wt}`));
     expect(r.code).toBe(0);
     expect(git(remote, "show", `dev:${REL}/ship-handover.md`)).toBe("# Handover");
-    expect(fs.existsSync(path.join(cwd, REL, "ship-handover.md"))).toBe(false);
+    // The main checkout holds it only as part of the dev it fast-forwarded to.
+    expect(git(cwd, "rev-parse", "HEAD")).toBe(git(remote, "rev-parse", "dev"));
+    expect(git(cwd, "status", "--porcelain", "--", `${REL}/ship-handover.md`)).toBe("");
     expect(r.json.handover).toBe(`${REL}/ship-handover.md`);
   });
 
@@ -3972,7 +3975,8 @@ describe("bkit workflows handover", () => {
     expect(devSubject(remote)).toBe("chore(12-export-csv): debug FAILED bkit [skip ci]");
     expect(git(remote, "show", `dev:${REL}/debug-handover.md`)).toBe("# Handover");
     expect(git(remote, "ls-tree", "--name-only", "dev")).not.toContain("src.ts");
-    expect(git(cwd, "rev-parse", "HEAD")).toBe(head);
+    expect(git(cwd, "rev-parse", "HEAD")).toBe(git(remote, "rev-parse", "dev"));
+    expect(git(cwd, "rev-parse", "HEAD^")).toBe(head);
     expect(git(cwd, "status", "--porcelain")).toContain("src.ts");
     expect(r.json).toMatchObject({ pushed: true, ref: "dev" });
     expect(r.json.comment).toContain(`https://github.com/o/r/blob/dev/${REL}/debug-handover.md`);
@@ -4017,6 +4021,175 @@ describe("bkit workflows handover", () => {
     expect(fs.existsSync(path.join(cwd, REL, "status.jsonl"))).toBe(false);
   });
 
+  /** Lands a commit on the remote's dev from a scratch clone, so local dev is behind. */
+  function advanceDev(remote: string) {
+    const other = fs.realpathSync(fs.mkdtempSync(path.join(os.tmpdir(), "bkit-workflows-other-")));
+    dirs.push(other);
+    git(other, "clone", "-q", "-b", "dev", remote, ".");
+    git(other, "config", "user.email", "t@t");
+    git(other, "config", "user.name", "t");
+    write(other, "elsewhere.txt", "landed\n");
+    git(other, "add", "-A");
+    git(other, "commit", "-qm", "chore: landed elsewhere");
+    git(other, "push", "-q", "origin", "dev");
+  }
+
+  /** A gh answering one open PR for `ship-failed/{FID}`; `pr merge` moves the remote's dev onto it. */
+  function mergingGh(remote: string) {
+    const branch = `ship-failed/${FID}`;
+    const oid = `$(git --git-dir="${remote}" rev-parse refs/heads/${branch})`;
+    const open = `{"number":9,"url":"https://github.com/o/r/pull/9","state":"OPEN","baseRefName":"dev","headRefName":"${branch}","headRefOid":"'"${oid}"'","isCrossRepository":false}`;
+    return ghScript((bin) => [
+      `  "pr create") : > "${bin}/created"; exit 0 ;;`,
+      `  "pr list") echo '[${open}]' ;;`,
+      `  "pr view") if [ -f "${bin}/merged" ]; then echo '{"number":9,"state":"MERGED","baseRefName":"dev","mergeCommit":{"oid":"abc"}}'; else echo '${open}'; fi ;;`,
+      `  "pr merge") git --git-dir="${remote}" update-ref refs/heads/dev refs/heads/${branch}; : > "${bin}/merged"; exit 0 ;;`,
+    ]);
+  }
+
+  it("--push on dev that lands again for its comment receipt emits localDev fast-forwarded to the second landing", async () => {
+    const { cwd, remote } = withDevRemote();
+    write(
+      cwd,
+      "package.json",
+      JSON.stringify({ ...gatePackage, bkit: { tracker: { default: "linear" } } }),
+    );
+    git(cwd, "add", "package.json");
+    git(cwd, "commit", "-qm", "linear tracker");
+    git(cwd, "push", "-q", "origin", "dev");
+    const base = git(cwd, "rev-parse", "dev");
+    write(cwd, `${REL}/status.jsonl`, startedThenFailed("debug", Date.now() - 1000));
+    write(
+      cwd,
+      `${REL}/debug-handover.md`,
+      "# Handover\n\n**Q1 — Open:** Which run?\n\nStopped headless.\n",
+    );
+    const tracker = waitingTracker(["customer", "bkit:debug"]);
+    const r = await run(
+      cwd,
+      wf("handover", "debug", `--month=${M}`, "--push", "--question", "--post", "--issue=ENG-4"),
+    );
+    vi.unstubAllGlobals();
+    expect(r.code, r.err).toBe(0);
+    expect(tracker.comments).toHaveLength(1);
+    expect(git(remote, "rev-list", "--count", `${base}..dev`)).toBe("2");
+    const first = git(remote, "rev-parse", "dev~1");
+    const second = git(remote, "rev-parse", "dev");
+    expect(r.json.localDev).toMatchObject({ state: "fast-forwarded", to: second });
+    expect(git(cwd, "rev-parse", "dev")).toBe(second);
+    expect(r.json.localDev.line).toContain(second.slice(0, 7));
+    expect(r.json.localDev.line).not.toContain(first.slice(0, 7));
+  });
+
+  it("--push on dev with a kept staged ledger reports the routine failure-handover line and exits 0", async () => {
+    const { cwd } = withDevRemote();
+    const start = Date.now() - 1000;
+    write(cwd, "docs/decisions.jsonl", jsonl([{ key: "a", workflow: "debug", ts: start + 1 }]));
+    git(cwd, "add", "docs/decisions.jsonl");
+    write(cwd, `${REL}/status.jsonl`, startedThenFailed("debug", start));
+    const before = git(cwd, "rev-parse", "dev");
+    const r = await run(cwd, wf("handover", "debug", `--month=${M}`, "--push"));
+    expect(r.code, r.err).toBe(0);
+    expect(r.json.localDev).toMatchObject({ state: "blocked", reason: "edited-files" });
+    expect(r.json.localDev.line).toContain("expected after a failure handover on dev");
+    expect(git(cwd, "rev-parse", "dev")).toBe(before);
+    expect(git(cwd, "diff", "--cached", "--name-only")).toBe("docs/decisions.jsonl");
+  });
+
+  it("--flush from a feature worktree emits localDev with the plain wording", async () => {
+    const { cwd, remote, wt } = withDevRemote();
+    write(wt, `${REL}/status.jsonl`, jsonl([{ type: "workflow-failed", workflow: "ship" }]));
+    // An untracked file where the landing adds one, so the sync has a reason to word.
+    write(cwd, `${REL}/status.jsonl`, "mine\n");
+    const r = await run(wt, wf("handover", "ship", `--month=${M}`, "--flush"));
+    expect(r.code, r.err).toBe(0);
+    expect(r.json.localDev).toMatchObject({ state: "blocked", reason: "edited-files" });
+    const { line } = r.json.localDev;
+    expect(line).toContain(git(remote, "rev-parse", "dev").slice(0, 7));
+    expect(line).toContain("an uncommitted or ignored file is in the way");
+    expect(line).not.toContain("expected after a failure handover on dev");
+    expect(fs.readFileSync(path.join(cwd, REL, "status.jsonl"), "utf-8")).toBe("mine\n");
+  });
+
+  it("--flush via merged ship-failed PR emits localDev fast-forwarded", async () => {
+    const { cwd, remote, wt } = devOnlyRefused();
+    leftBranch(remote, `ship-failed/${FID}`, { [`${REL}/ship-earlier.md`]: "# Earlier\n" });
+    const gh = mergingGh(remote);
+    const r = await withGhOnPath(gh.bin, () =>
+      run(wt, wf("handover", "ship", `--month=${M}`, "--flush")),
+    );
+    expect(r.code, r.err).toBe(0);
+    expect(gh.calls().filter((c) => c.startsWith("pr create"))).toEqual([]);
+    const tip = git(remote, "rev-parse", "dev");
+    expect(r.json.localDev).toMatchObject({ state: "fast-forwarded", to: tip });
+    expect(git(cwd, "rev-parse", "dev")).toBe(tip);
+  });
+
+  it("--flush via unmerged ship-failed PR emits localDev pending and fetches nothing", async () => {
+    const { cwd, wt } = devOnlyRefused();
+    const gh = ghStub(`ship-failed/${FID}`, "none");
+    const realGit = spawnSync("sh", ["-c", "command -v git"], { encoding: "utf-8" }).stdout.trim();
+    const calls = path.join(gh.bin, "git-calls");
+    fs.writeFileSync(
+      path.join(gh.bin, "git"),
+      `#!/bin/sh\necho "$*" >> "${calls}"\nexec "${realGit}" "$@"\n`,
+      { mode: 0o755 },
+    );
+    const before = git(cwd, "rev-parse", "dev");
+    const r = await withGhOnPath(gh.bin, () =>
+      run(wt, wf("handover", "ship", `--month=${M}`, "--flush")),
+    );
+    expect(r.code, r.err).toBe(0);
+    expect(r.json.localDev).toMatchObject({ state: "pending", reason: "close-pr-open" });
+    expect(r.json.localDev.line).toContain("close PR #9");
+    const made = fs.readFileSync(calls, "utf-8").split("\n");
+    const published = made.findIndex((c) => c.includes(`HEAD:refs/heads/ship-failed/${FID}`));
+    expect(published).toBeGreaterThanOrEqual(0);
+    expect(made.slice(published + 1).filter((c) => /\bfetch\b.*\bdev\b/.test(c))).toEqual([]);
+    expect(git(cwd, "rev-parse", "dev")).toBe(before);
+  });
+
+  it("--push on dev for an IN_PROGRESS debug Stop reports divergent and keeps pre-Stop fix commits and parked copy untouched", async () => {
+    const { cwd, remote } = withDevRemote();
+    writeRecord(cwd, newRecord(cwd, FID, "dev"));
+    write(cwd, "fix.ts", "export const fix = true;\n");
+    git(cwd, "add", "fix.ts");
+    git(cwd, "commit", "-qm", "fix: before the Stop");
+    const fix = git(cwd, "rev-parse", "HEAD");
+    appendRecordCommit(cwd, FID, fix);
+    write(
+      cwd,
+      `${REL}/status.jsonl`,
+      jsonl([{ type: "workflow-started", workflow: "debug", at: new Date().toISOString() }]),
+    );
+    write(cwd, `${REL}/debug-handover.md`, "# Handover\n");
+    const r = await run(cwd, wf("handover", "debug", `--month=${M}`, "--push"));
+    expect(r.code, r.err).toBe(0);
+    expect(r.json.localDev).toMatchObject({ state: "divergent", ahead: 1, behind: 1 });
+    expect(git(cwd, "rev-parse", "dev")).toBe(fix);
+    const parked = path.resolve(
+      cwd,
+      git(cwd, "rev-parse", "--git-path", `bkit/shared-checkout-parked/${FID}.json`),
+    );
+    expect(JSON.parse(fs.readFileSync(parked, "utf-8"))).toMatchObject({ commits: [fix] });
+    expect(git(remote, "ls-tree", "dev", "fix.ts")).toBe("");
+  });
+
+  it("abort-mode --push on a feature branch emits localDev null", async () => {
+    const { cwd, remote } = withRemote();
+    git(cwd, "push", "-q", "origin", "dev");
+    advanceDev(remote);
+    const local = git(cwd, "rev-parse", "dev");
+    const tracked = git(cwd, "rev-parse", "origin/dev");
+    write(cwd, `${REL}/status.jsonl`, jsonl([{ type: "workflow-failed", workflow: "design" }]));
+    const r = await run(cwd, wf("handover", "design", `--month=${M}`, "--push", "--open-pr=none"));
+    expect(r.code, r.err).toBe(0);
+    expect(r.json).toMatchObject({ pushed: true });
+    expect(r.json).toHaveProperty("localDev", null);
+    expect(git(cwd, "rev-parse", "dev")).toBe(local);
+    expect(git(cwd, "rev-parse", "origin/dev")).toBe(tracked);
+  });
+
   it("--push on dev carries only this run's rows: other sessions' rows and older rows stay put", async () => {
     const { cwd, remote } = withDevRemote();
     write(cwd, "docs/decisions.jsonl", jsonl([{ key: "a" }]));
@@ -6127,6 +6300,173 @@ describe("bkit workflows close --final-return", () => {
   const PLAIN =
     "Would you like me to explain any of this in plain English? Then write 'yes, explain in plain english'.";
 
+  /** `closable()` on a runtime that pushes dev, its origin a bare remote one commit ahead. */
+  function behindDev(workflow: "build" | "debug") {
+    const cwd = closable();
+    write(
+      cwd,
+      `${REL}/status.jsonl`,
+      jsonl([
+        {
+          type: "workflow-started",
+          workflow,
+          at: "2020-01-01T00:00:00Z",
+          parentSha: git(cwd, "rev-parse", "HEAD"),
+        },
+      ]),
+    );
+    const temp = (name: string) => {
+      const dir = fs.realpathSync(fs.mkdtempSync(path.join(os.tmpdir(), `bkit-wf-${name}-`)));
+      dirs.push(dir);
+      return dir;
+    };
+    const remote = temp("remote");
+    git(remote, "init", "-q", "--bare");
+    git(cwd, "remote", "set-url", "origin", remote);
+    git(cwd, "push", "-q", "origin", "dev");
+    const other = temp("other");
+    git(other, "clone", "-q", "-b", "dev", remote, ".");
+    write(other, "landed.txt", "landed\n");
+    git(other, "add", "-A");
+    git(other, "commit", "-qm", "chore: landed elsewhere");
+    git(other, "push", "-q", "origin", "dev");
+    vi.stubEnv("BKIT_RUNTIME", "LOCAL");
+    return { cwd, remote };
+  }
+
+  /** Close that run and read what it left: the tips and where the line sits in `finalReturn`. */
+  async function closeBehindDev(workflow: "build" | "debug") {
+    const { cwd, remote } = behindDev(workflow);
+    const r = await run(
+      cwd,
+      wf("close", workflow, "--final-return", "--summary-file=out/build-summary.md"),
+    );
+    const tip = git(remote, "rev-parse", "dev");
+    const text = String(r.json.finalReturn);
+    const line = `Local dev: synced to origin/dev (${tip.slice(0, 7)})`;
+    const order = ["All green.", line, "## Suggested Replies"].map((s) => text.indexOf(s));
+    return { r, tip, local: git(cwd, "rev-parse", "dev"), text, line, order };
+  }
+
+  it("a build close re-observes local dev and adds its line to finalReturn", async () => {
+    const { r, tip, local, text, line, order } = await closeBehindDev("build");
+    expect(r.code, r.err).toBe(0);
+    expect(local).toBe(tip);
+    expect(r.json.localDev).toMatchObject({ state: "fast-forwarded", to: tip });
+    expect(text).toContain(line);
+    expect(order[1]).toBeGreaterThan(order[0]!);
+    expect(order[1]).toBeLessThan(order[2]!);
+  });
+
+  it("a debug close re-observes local dev and adds its line to finalReturn", async () => {
+    const { r, tip, local, text, line, order } = await closeBehindDev("debug");
+    expect(r.code, r.err).toBe(0);
+    expect(local).toBe(tip);
+    expect(r.json.localDev).toMatchObject({ state: "fast-forwarded", to: tip });
+    expect(text).toContain(line);
+    expect(order[1]).toBeGreaterThan(order[0]!);
+    expect(order[1]).toBeLessThan(order[2]!);
+  });
+
+  it("a debug run in place on dev leaves the localDev report to its push", async () => {
+    const cwd = repo();
+    write(
+      cwd,
+      `${REL}/status.jsonl`,
+      jsonl([{ type: "workflow-started", workflow: "debug", at: new Date().toISOString() }]),
+    );
+    git(cwd, "add", "-A");
+    git(cwd, "commit", "-qm", "start");
+    const remote = fs.realpathSync(
+      fs.mkdtempSync(path.join(os.tmpdir(), "bkit-workflows-remote-")),
+    );
+    const bin = fs.realpathSync(fs.mkdtempSync(path.join(os.tmpdir(), "bkit-workflows-git-")));
+    dirs.push(remote, bin);
+    git(remote, "init", "-q", "--bare");
+    git(cwd, "remote", "set-url", "origin", remote);
+    git(cwd, "push", "-q", "origin", "dev");
+    write(cwd, "out/build-summary.md", "# Build Summary\n\nAll green.\n");
+    writeRecord(cwd, newRecord(cwd, FID, "dev"));
+    write(cwd, "fix.txt", "fixed\n");
+    git(cwd, "add", "fix.txt");
+    git(cwd, "commit", "-qm", "fix: the run's commit");
+    appendRecordCommit(cwd, FID, git(cwd, "rev-parse", "HEAD"));
+    write(cwd, `${REL}/verify-1.md`, "Verdict: PASS\n");
+    vi.stubEnv("BKIT_RUNTIME", "LOCAL");
+
+    // A `git` first on PATH that records each call of the close.
+    const calls = path.join(bin, "calls");
+    const real = spawnSync("sh", ["-c", "command -v git"], { encoding: "utf-8" }).stdout.trim();
+    fs.writeFileSync(
+      path.join(bin, "git"),
+      `#!/bin/sh\necho "$@" >> "${calls}"\nexec "${real}" "$@"\n`,
+      { mode: 0o755 },
+    );
+    const savedPath = String(process.env.PATH);
+    vi.stubEnv("PATH", `${bin}${path.delimiter}${savedPath}`);
+    const closed = await run(
+      cwd,
+      wf(
+        "close",
+        "debug",
+        "--message=chore(12-export-csv): close-workflow",
+        "--final-return",
+        "--summary-file=out/build-summary.md",
+      ),
+    );
+    vi.stubEnv("PATH", savedPath);
+
+    expect(closed.code, closed.err).toBe(0);
+    expect(closed.json).toHaveProperty("localDev", null);
+    expect(closed.json.finalReturn).not.toContain("Local dev:");
+    const gitCalls = fs.readFileSync(calls, "utf-8").split("\n");
+    expect(gitCalls.filter((c) => /(^| )fetch( |$)/.test(c))).toEqual([]);
+
+    const pushed = await run(cwd, ["branches", "push", "--mode=dev"]);
+
+    expect(pushed.code, pushed.err).toBe(0);
+    const tip = git(remote, "rev-parse", "dev");
+    expect(git(cwd, "rev-parse", "dev")).toBe(tip);
+    expect(pushed.json.localDev).toMatchObject({ state: "equal", to: tip });
+  });
+
+  it.each(["build", "debug"] as const)(
+    "a %s close on a feature branch keeps its localDev line beside a left-over dev record",
+    async (workflow) => {
+      const { cwd, remote } = behindDev(workflow);
+      writeRecord(cwd, newRecord(cwd, FID, "dev"));
+      git(cwd, "switch", "-q", "-c", "feat/12-export-csv");
+
+      const r = await run(
+        cwd,
+        wf("close", workflow, "--final-return", "--summary-file=out/build-summary.md"),
+      );
+
+      expect(r.code, r.err).toBe(0);
+      const tip = git(remote, "rev-parse", "dev");
+      expect(r.json.localDev).toMatchObject({ state: "fast-forwarded", to: tip });
+      expect(r.json.finalReturn).toContain(`Local dev: synced to origin/dev (${tip.slice(0, 7)})`);
+      expect(git(cwd, "rev-parse", "dev")).toBe(tip);
+    },
+  );
+
+  it("a held local-only build close skips syncLocalDev and emits localDev null", async () => {
+    for (const flag of ["--publish=false", "--ending=held"]) {
+      const { cwd } = behindDev("build");
+      const local = git(cwd, "rev-parse", "dev");
+      const tracked = git(cwd, "rev-parse", "origin/dev");
+      const r = await run(
+        cwd,
+        wf("close", "build", flag, "--final-return", "--summary-file=out/build-summary.md"),
+      );
+      expect(r.code, r.err).toBe(0);
+      expect(r.json, flag).toHaveProperty("localDev", null);
+      expect(r.json.finalReturn, flag).not.toContain("Local dev:");
+      expect(git(cwd, "rev-parse", "origin/dev"), flag).toBe(tracked);
+      expect(git(cwd, "rev-parse", "dev"), flag).toBe(local);
+    }
+  });
+
   it("prints the summary verbatim, the issue link, the suggested replies and the tips", async () => {
     const cwd = closable();
     const common = git(cwd, "rev-parse", "--path-format=absolute", "--git-common-dir");

### .bkit/core/engine/commands/workflow/branches.ts
diff --git a/.bkit/core/engine/commands/workflow/branches.ts b/.bkit/core/engine/commands/workflow/branches.ts
index b167c04a9..f4d841190 100644
--- a/.bkit/core/engine/commands/workflow/branches.ts
+++ b/.bkit/core/engine/commands/workflow/branches.ts
@@ -66,6 +66,7 @@ import {
   recordOnBranch,
   type SharedCheckoutRecord,
 } from "./ledgers.js";
+import { syncLocalDev, type LocalDevSync } from "./local-dev.js";
 import { releaseLock, resolveMonth, workflowLockPath } from "./locks.js";
 import { appendTestSpan, testsLockStatus, underTestsLock } from "./junit.js";
 import {
@@ -89,6 +90,7 @@ import {
   EXIT_REFUSED as EXIT_SHIP_INELIGIBLE,
   addAllButCopied,
   assertShipEligible,
+  branchTree,
   copyExcludes,
   devBase,
   droppedLogsDir,
@@ -101,12 +103,7 @@ import {
   resolveFeatureWorktree,
   worktreeDir,
 } from "./worktrees.js";
-import {
-  COULD_NOT_RUN_EXIT_CODES,
-  LOCKFILE_REGENERATE,
-  installCommand,
-  scriptCommand,
-} from "../../shared/package-manager.js";
+import { LOCKFILE_REGENERATE, scriptCommand } from "../../shared/package-manager.js";
 import { readPackageJson } from "../../shared/package-json.js";
 import { str } from "./status.js";
 
@@ -989,6 +986,8 @@ export interface PushOutcome {
     /** origin/dev's docs and ledger commits were merged in before the push. */
     mergedDev: boolean;
     lockHolder?: string | null;
+    /** The local dev sync after a push of dev; null when the push was not of dev. */
+    localDev: LocalDevSync | null;
   };
 }
 
@@ -1067,6 +1066,7 @@ export async function pushBranch(
       prNumber: null,
       replayed: false,
       mergedDev: false,
+      localDev: null,
       ...extra,
     },
   });
@@ -1103,7 +1103,31 @@ export async function pushBranch(
       return notPushed(EXIT_SKIP_CI, { skipped: "skip-ci" });
     }
   }
-  if (rec !== null) return pushOwnCommits(cwd, rec, o, log, notPushed);
+  // After a push of dev, or an attempt at one, local dev follows origin/dev.
+  const withLocalDev = async (r: PushOutcome, replayedOwn?: number): Promise<PushOutcome> => {
+    if (branch !== DEV) return r;
+    r.out.localDev = await syncLocalDev(
+      repoRoot(cwd),
+      {
+        runtimeDevPushes: true,
+        landed: r.out.pushed ? (r.out.sha ?? undefined) : undefined,
+        replayedOwn,
+      },
+      log,
+    );
+    return r;
+  };
+  if (rec !== null) {
+    const r = await pushOwnCommits(cwd, rec, o, log, notPushed);
+    // The record lists the commits that went out as copies; local dev holds the originals.
+    const pushed = activeRecord(cwd, rec.fid)?.pushed ?? [];
+    const copied = pushed.filter(
+      (c) =>
+        runGit(cwd, ["merge-base", "--is-ancestor", c, DEV]).ok &&
+        !runGit(cwd, ["merge-base", "--is-ancestor", c, UPSTREAM]).ok,
+    );
+    return withLocalDev(r, copied.length);
+  }
   let mergedDev = false;
   if (mode === "feature" && o.requireCi === true && !shared) {
     const top = topLevel(cwd);
@@ -1140,10 +1164,12 @@ export async function pushBranch(
   const res = runPush(cwd, args, branch, o.fid);
   if (!res.ok) {
     log(`git ${args.join(" ")} failed: ${res.stderr}`);
-    return notPushed(res.lockExit ?? EXIT_PUSH_FAILED, { lockHolder: res.lockHolder });
+    return withLocalDev(
+      notPushed(res.lockExit ?? EXIT_PUSH_FAILED, { lockHolder: res.lockHolder }),
+    );
   }
   log(`pushed ${branch}${shared ? "" : " (--force-with-lease)"}`);
-  return {
+  return withLocalDev({
     code: EXIT.OK,
     out: {
       pushed: true,
@@ -1154,8 +1180,9 @@ export async function pushBranch(
       prNumber: null,
       replayed: false,
       mergedDev,
+      localDev: null,
     },
-  };
+  });
 }
 
 /**
@@ -1223,6 +1250,7 @@ function pushPlain(
       prNumber: null,
       replayed: false,
       mergedDev: false,
+      localDev: null,
     },
   };
 }
@@ -1370,6 +1398,7 @@ async function pushOwnCommits(
           prNumber: null,
           replayed: false,
           mergedDev: false,
+          localDev: null,
         },
       };
     }
@@ -1398,7 +1427,7 @@ async function pushOwnCommits(
     case "landed":
       markRecordPushed(cwd, rec.fid, pending);
       log(
-        `pushed ${pending.length} commit(s) of the run to ${DEV} as copies on a fresh ${UPSTREAM} (${res.sha.slice(0, 12)}); local ${DEV} still holds the originals beside other commits — resync with: git pull --rebase ${REMOTE} ${DEV}`,
+        `pushed ${pending.length} commit(s) of the run to ${DEV} as copies on a fresh ${UPSTREAM} (${res.sha.slice(0, 12)}); local ${DEV} still holds the originals beside other commits — the localDev line reports what to do`,
       );
       return {
         code: EXIT.OK,
@@ -1411,6 +1440,7 @@ async function pushOwnCommits(
           prNumber: null,
           replayed: true,
           mergedDev: false,
+          localDev: null,
         },
       };
     case "refused":
@@ -1476,6 +1506,7 @@ async function pushVerb(ctx: RunContext): Promise<number> {
         prNumber: null,
         replayed: false,
         mergedDev: false,
+        localDev: null,
       });
       return EXIT_SKIP_CI;
     }
@@ -1968,6 +1999,7 @@ async function forceBuildVerb(ctx: RunContext): Promise<number> {
     pushed: pushed.out.pushed,
     ref: pushed.out.ref,
     sha: pushed.out.sha,
+    localDev: pushed.out.localDev,
   });
   return pushed.code;
 }
@@ -3016,7 +3048,7 @@ function syncVerb(ctx: RunContext): number {
 }
 
 /** Start a best-effort detached `min` disk prune after local dev updates; never throws. */
-function maybePruneDisk(root: string, log: (m: string) => void): void {
+export function maybePruneDisk(root: string, log: (m: string) => void): void {
   try {
     const plan = scheduleDiskPrune({
       cwd: root,
@@ -3032,40 +3064,20 @@ function maybePruneDisk(root: string, log: (m: string) => void): void {
 }
 
 /**
- * Ship Step 11: after the merge, bring local dev up to origin/dev by a pure
- * fast-forward without checking anything out, then a frozen install when the
- * main checkout is on dev and moved. Never pushes.
+ * Bring local dev level with origin/dev by hand (`syncLocalDev`) and report it.
+ * A failed fetch or a failed frozen install has its own exit code. Never pushes.
  */
-function syncDevVerb(ctx: RunContext): number {
+async function syncDevVerb(ctx: RunContext): Promise<number> {
   const root = repoRoot(ctx.cwd);
-  const fetch = fetchDev(root);
-  if (!fetch.ok) {
-    ctx.log(`git fetch ${REMOTE} ${DEV} failed: ${fetch.stderr}`);
-    return EXIT_FETCH_FAILED;
-  }
-  const devLocal = fastForwardDev(root, git(root, ["rev-parse", UPSTREAM]) ?? "", ctx.log);
-  const branch = currentBranch(root);
-  const installed = branch === DEV && devLocal === "fast-forwarded" ? install(ctx, root) : null;
+  const localDev = await syncLocalDev(root, { runtimeDevPushes: true }, ctx.log);
+  ctx.log(localDev.line);
+  if (localDev.reason === "fetch-failed") return EXIT_FETCH_FAILED;
+  const { installed } = localDev;
   maybePruneDisk(root, ctx.log);
-  ctx.emit({ devLocal, branch, installed });
+  ctx.emit({ localDev, branch: currentBranch(root), installed });
   return installed === false ? EXIT_INSTALL_FAILED : EXIT.OK;
 }
 
-/** Frozen install in the main checkout: false (logged) when it failed or could not run, null when there is nothing to install. */
-function install(ctx: RunContext, root: string): boolean | null {
-  if (!fs.existsSync(path.join(root, "package.json"))) return null;
-  const argv = installCommand({ frozen: true });
-  const res = spawnSync(argv[0]!, argv.slice(1), { cwd: root, stdio: "ignore" });
-  if (res.status === 0) return true;
-  const couldNotRun = res.error !== undefined || COULD_NOT_RUN_EXIT_CODES.has(res.status ?? -1);
-  ctx.log(
-    couldNotRun
-      ? `${argv.join(" ")} could not run — dependencies not installed`
-      : `${argv.join(" ")} exited ${String(res.status)} — dependency install failed`,
-  );
-  return false;
-}
-
 // ---------------------------------------------------------------------------
 // land (design / plan close)
 // ---------------------------------------------------------------------------
@@ -3184,6 +3196,13 @@ export function restoreBranchRows(dir: string, branch: string): void {
   }
 }
 
+/** The title of a design / plan close's PR. */
+const landTitle = (o: { workflow: string; fid: string }) => `docs(${o.fid}): ${o.workflow} DONE`;
+
+/** The subject of a design / plan landing on dev: the direct close's commit and the PR merge. */
+const landSubject = (o: { workflow: string; fid: string }) =>
+  `docs(${o.fid}): ${o.workflow} DONE bkit [skip ci]`;
+
 /**
  * Build the close in `dir`, a detached origin/dev checkout: squash `branch` with
  * -X ours, put back ledger rows the squash dropped, check only docs came and the
@@ -3239,7 +3258,7 @@ function buildClose(
       scope: "core",
       mode: "commit-allow-empty",
       squashOf: o.branch,
-      message: `docs(${o.fid}): ${o.workflow} DONE bkit [skip ci]`,
+      message: landSubject(o),
     },
     ctx.log,
   );
@@ -3290,14 +3309,65 @@ async function landDirect(
   }
 }
 
-/** The checkout that has `branch` checked out, or null. */
-function branchTree(root: string, branch: string): string | null {
-  for (const block of (git(root, ["worktree", "list", "--porcelain"]) ?? "").split("\n\n")) {
-    const lines = block.split("\n");
-    if (lines.includes(`branch refs/heads/${branch}`))
-      return lines.find((l) => l.startsWith("worktree "))?.slice("worktree ".length) ?? null;
+/**
+ * True when `branch` names no commit here. A git failure reads false: it is no
+ * proof that the branch is gone.
+ */
+function branchGone(root: string, branch: string): boolean {
+  if (branch === "") return false;
+  const res = runGit(root, ["rev-parse", "-q", "--verify", `${branch}^{commit}`]);
+  return !res.ok && res.stderr === "";
+}
+
+/**
+ * The commit on a freshly fetched origin/dev that already landed this close, or
+ * null. Always null while the branch is still here: that branch is landed again.
+ * With `merged`, the commit a PR merge returned, it answers for that commit. Else
+ * it takes the newest commit under this close's PR title or merge subject, with or
+ * without GitHub's ` (#n)`. Either way the commit holds the canonical doc. An
+ * unfetched or unreadable origin/dev stops the run, as neither answers whether it
+ * landed.
+ */
+function landedCommit(
+  root: string,
+  o: { workflow: string; fid: string; month: string; branch: string },
+  merged?: string,
+): string | null {
+  if (!branchGone(root, o.branch)) return null;
+  const untold = `whether ${o.branch} already landed cannot be told; nothing pushed`;
+  if (!fetchDev(root).ok)
+    throw new Stop(
+      EXIT_FETCH_FAILED,
+      `git fetch ${REMOTE} ${DEV} failed — ${untold}; re-run the land`,
+    );
+  const doc = `docs/plans/${o.month}/${o.fid}-${o.workflow}.md`;
+  const holdsDoc = (sha: string) => runGit(root, ["cat-file", "-e", `${sha}:${doc}`]).ok;
+  if (merged !== undefined) {
+    const onDev = runGit(root, ["merge-base", "--is-ancestor", merged, UPSTREAM]).ok;
+    return onDev && holdsDoc(merged) ? merged : null;
   }
-  return null;
+  const found = runGit(root, [
+    "log",
+    UPSTREAM,
+    "--topo-order",
+    "--fixed-strings",
+    `--grep=${landTitle(o)}`,
+    "--format=%H %s",
+  ]);
+  if (!found.ok)
+    throw new Stop(
+      EXIT_LAND_STOPPED,
+      `cannot read the history of ${UPSTREAM} — ${untold}: ${found.stderr}`,
+    );
+  const titles = [landTitle(o), landSubject(o)];
+  const landing = found.stdout
+    .split("\n")
+    .map((line) => ({
+      sha: line.slice(0, line.indexOf(" ")),
+      subject: line.slice(line.indexOf(" ") + 1).replace(/ \(#\d+\)$/, ""),
+    }))
+    .find((c) => titles.includes(c.subject) && holdsDoc(c.sha));
+  return landing?.sha ?? null;
 }
 
 /**
@@ -3396,7 +3466,7 @@ async function landPr(
       tree,
       {
         fid: o.fid,
-        title: `docs(${o.fid}): ${o.workflow} DONE`,
+        title: landTitle(o),
         issue: o.issue,
         head: o.branch,
         existing: "reuse",
@@ -3411,7 +3481,7 @@ async function landPr(
       throw new Stop(EXIT_LAND_STOPPED, `could not open or reuse a PR for ${o.branch} to dev`);
     prNumber = String(opened.out.number);
   }
-  const subject = `docs(${o.fid}): ${o.workflow} DONE bkit [skip ci]`;
+  const subject = landSubject(o);
   let sha = o.mergedSha ?? "";
   let transport: Landed["transport"] = o.mergedSha === undefined ? "gh" : "mcp";
   if (o.mergedSha === undefined) {
@@ -3461,48 +3531,6 @@ async function landPr(
   return { shape: "pr", transport, sha, prNumber: Number(prNumber), pushAttempts: 0 };
 }
 
-/**
- * Bring local dev up to `sha` when that is a pure fast-forward — `merge
- * --ff-only` when the main checkout is on dev, else move the branch pointer
- * alone; nothing is checked out or pushed. Local dev already past `sha` and on
- * origin/dev (a later landing fast-forwarded it) is current. Local commits
- * origin/dev lacks (listed with the command that publishes them), or git refusing
- * (an uncommitted edit the move would overwrite, dev checked out in another
- * worktree), skip it with a log line: what landed is on origin/dev either way.
- */
-function fastForwardDev(
-  root: string,
-  sha: string,
-  log: (m: string) => void,
-): "fast-forwarded" | "current" | "skipped" | "none" {
-  const local = git(root, ["rev-parse", "-q", "--verify", `refs/heads/${DEV}`]);
-  if (local === null) return "none";
-  if (local === sha) return "current";
-  const isAncestor = (a: string, b: string) =>
-    runGit(root, ["merge-base", "--is-ancestor", a, b]).ok;
-  if (!isAncestor(local, sha)) {
-    if (isAncestor(sha, local) && isAncestor(local, UPSTREAM)) return "current";
-    const ahead = (git(root, ["log", "--format=%h %s", `${UPSTREAM}..${local}`]) ?? "")
-      .split("\n")
-      .filter((l) => l !== "");
-    log(`local ${DEV} has ${ahead.length} commit(s) ${UPSTREAM} does not — not fast-forwarded:`);
-    for (const l of ahead) log(`  ${l}`);
-    log(
-      `to publish them, on ${DEV} in ${root}: git pull --rebase ${REMOTE} ${DEV} && git push ${REMOTE} ${DEV}`,
-    );
-    return "skipped";
-  }
-  const moved =
-    currentBranch(root) === DEV
-      ? runGit(root, ["merge", "--ff-only", "-q", sha])
-      : runGit(root, ["fetch", "-q", ".", `${sha}:refs/heads/${DEV}`]);
-  if (!moved.ok) {
-    log(`local ${DEV} not fast-forwarded — git refused: ${moved.stderr}`);
-    return "skipped";
-  }
-  return "fast-forwarded";
-}
-
 /**
  * Those of `paths` whose content at `spec(p)` is already local `dev`'s: work the
  * branch carries because `dev` is unpushed, not work a run in this branch made.
@@ -3518,15 +3546,15 @@ function localDevCopies(root: string, paths: string[], spec: (p: string) => stri
 
 /**
  * What a close refusal adds when some of the paths it names are unpushed `dev`'s
- * own content: the branch inherited them, and publishing `dev` is what unblocks
- * the close. Empty when none are, so the refusal reads as it did before.
+ * own content: the branch inherited them, and bringing local `dev` level with
+ * `origin/dev` is what unblocks the close. Empty when none are.
  */
 function unpushedDevCause(root: string, inherited: number, total: number, then: string): string {
   if (inherited === 0) return "";
   const ahead = git(root, ["rev-list", "--count", `${UPSTREAM}..${DEV}`]) ?? "?";
   const tip = git(root, ["rev-parse", "--short", DEV]) ?? DEV;
   const which = inherited === total ? "all of them" : `${inherited} of them`;
-  return `\n${which} are local ${DEV}'s content (tip ${tip}, ${ahead} commit(s) ahead of ${UPSTREAM}): this branch carries unpushed ${DEV} work — publish ${DEV} (git push ${REMOTE} ${DEV})${then}`;
+  return `\n${which} are local ${DEV}'s content (tip ${tip}, ${ahead} commit(s) ahead of ${UPSTREAM}): this branch carries unpushed ${DEV} work — inspect it with git log --oneline ${UPSTREAM}..${DEV} and bring local ${DEV} level with ${UPSTREAM} by hand (publish or drop the commits)${then}`;
 }
 
 /**
@@ -3562,14 +3590,41 @@ async function landVerb(ctx: RunContext): Promise<number> {
     fid,
     "status.jsonl",
   );
+  let close: {
+    devPushes: boolean;
+    landed: Landed;
+    fetched: boolean;
+    scanResult: string;
+    worktree: Record<string, unknown> | null;
+    lockLeft: boolean;
+  };
   try {
     const devPushes = devPushesOf(root, worktreeStatus, ctx.log);
     const branch = str(ctx.flags.branch) || (devPushes ? `feat/${fid}` : currentBranch(ctx.cwd));
     const resolvedWt = resolveFeatureWorktree(root, fid, branch);
     const wtLabel = worktreeLabel(root, fid, resolvedWt);
     const pr = str(ctx.flags.pr);
-    if (devPushes && pr === undefined) strayCheck(root, month, fid, branch, resolvedWt);
+    const mergedSha = str(ctx.flags.mergedSha);
+    // A run stopped after its landing removed the branch has nothing left to land.
+    const already =
+      pr === undefined || mergedSha !== undefined
+        ? landedCommit(
+            root,
+            { workflow, fid, month, branch },
+            pr === undefined ? undefined : mergedSha,
+          )
+        : null;
+    const earlier: Landed | null =
+      pr === undefined && already !== null
+        ? { shape: "local", transport: "git", sha: already, prNumber: null, pushAttempts: 0 }
+        : null;
+    if (earlier)
+      ctx.log(
+        `${fid} ${workflow} already landed on ${UPSTREAM} as ${earlier.sha}, and ${branch} is gone — nothing to push`,
+      );
+    else if (devPushes && pr === undefined) strayCheck(root, month, fid, branch, resolvedWt);
     const landed =
+      earlier ??
       (pr === undefined ? await landDirect(ctx, root, { workflow, fid, month, branch }) : null) ??
       (await landPr(ctx, root, {
         workflow,
@@ -3578,12 +3633,11 @@ async function landVerb(ctx: RunContext): Promise<number> {
         issue: str(ctx.flags.issue) || undefined,
         branch,
         pr,
-        mergedSha: str(ctx.flags.mergedSha),
+        mergedSha,
       }));
     if (typeof landed === "number") return landed;
 
-    fetchDev(root);
-    const localDev = devPushes ? fastForwardDev(root, landed.sha, ctx.log) : null;
+    const fetched = fetchDev(root).ok;
 
     // The audit: canonical docs on origin/dev, the landed body clean, the transport recorded.
     const docs = canonicalDocs(root, landed.sha, workflow, month, fid);
@@ -3619,7 +3673,8 @@ async function landVerb(ctx: RunContext): Promise<number> {
         EXIT_LANDED_UNVERIFIED,
         `canonical ${workflow} missing on ${UPSTREAM}: ${missing.join(", ")}`,
       );
-    const notLanded = notOnDev(root, branch);
+    // With an earlier landing the branch is gone, so there is nothing to compare.
+    const notLanded = already !== null ? [] : notOnDev(root, branch);
     if (notLanded.length) {
       const inherited = localDevCopies(root, notLanded, (p) => `${branch}:${p}`);
       throw new Stop(
@@ -3637,7 +3692,9 @@ async function landVerb(ctx: RunContext): Promise<number> {
       worktree = { removed: false, reason: "uncommitted", files: left };
     } else if (devPushes) {
       try {
-        worktree = { ...removeWorktree(root, fid, branch, ctx.log) };
+        // With the branch and the worktree both gone, only git's worktree entry is left to prune.
+        const doomed = already !== null && !fs.existsSync(resolvedWt) ? undefined : branch;
+        worktree = { ...removeWorktree(root, fid, doomed, ctx.log) };
       } catch (err) {
         // The close landed; a leftover worktree is a human's to remove.
         ctx.log(`worktree removal failed — remove ${wtLabel} by hand: ${(err as Error).message}`);
@@ -3648,25 +3705,45 @@ async function landVerb(ctx: RunContext): Promise<number> {
       fid,
       token: str(ctx.flags.token),
     });
-    if (released.removeFailed) throw new Stop(EXIT_LOCK_LEFT, "Lock removal failed");
-    maybePruneDisk(root, ctx.log);
-    ctx.emit({
-      shape: landed.shape,
-      transport: landed.transport,
-      landedSha: landed.sha,
-      prNumber: landed.prNumber,
-      canonicalRef: UPSTREAM,
+    close = {
+      devPushes,
+      landed,
+      fetched,
       scanResult,
-      pushAttempts: landed.pushAttempts,
-      localDev,
       worktree,
-    });
-    return EXIT.OK;
# 90 more lines of .bkit/core/engine/commands/workflow/branches.ts not shown

### .bkit/core/engine/audits/repo/local-dev-reachability.test.ts
diff --git a/.bkit/core/engine/audits/repo/local-dev-reachability.test.ts b/.bkit/core/engine/audits/repo/local-dev-reachability.test.ts
new file mode 100644
index 000000000..4f04d5f1e
--- /dev/null
+++ b/.bkit/core/engine/audits/repo/local-dev-reachability.test.ts
@@ -0,0 +1,303 @@
+// audits/repo/local-dev-reachability.test.ts — a verb that can push `dev` reports `localDev`.
+//
+// Every such push can leave local `dev` behind `origin/dev`. The walk starts at the functions
+// that push, follows their callers up to the verb specs under `commands/`, and checks that each
+// verb it reaches declares `localDev` in its output. A push that can never reach `dev` is a
+// named exemption, held to the guard in its source that makes it so.
+//
+// TypeScript 7 ships no JS compiler API, so prettier's bundled TypeScript parser reads the sources.
+
+import * as fs from "node:fs";
+import * as path from "node:path";
+import { format, type Plugin } from "prettier";
+import * as typescriptPlugin from "prettier/plugins/typescript";
+import { beforeAll, describe, expect, it } from "vitest";
+import { localLimit } from "../../../../../vitest.timeout-budget";
+
+import { COMMANDS } from "../../commands/registry";
+
+const COMMANDS_DIR = path.join(process.cwd(), ".bkit", "core", "engine", "commands");
+
+/** Functions that push whatever they are given: every caller of one can push `dev`. */
+const PUSHERS = ["land.ts#pushToDev", "workflow/branches.ts#runPush"];
+
+interface AstNode {
+  type: string;
+  [key: string]: unknown;
+}
+
+interface Module {
+  file: string;
+  source: string;
+  /** Top-level functions and values, command specs excluded. */
+  defs: Map<string, AstNode>;
+  /** Local name → `file#name`, or `file` for a namespace import. */
+  imports: Map<string, string>;
+  verbs: Array<{ id: string; node: AstNode }>;
+}
+
+const NON_CHILD_KEYS = new Set(["loc", "range", "tokens", "comments", "parent"]);
+const TYPED_EXPRESSIONS = new Set([
+  "TSAsExpression",
+  "TSNonNullExpression",
+  "TSSatisfiesExpression",
+  "TSInstantiationExpression",
+]);
+
+function isNode(value: unknown): value is AstNode {
+  return (
+    typeof value === "object" && value !== null && "type" in value && typeof value.type === "string"
+  );
+}
+
+const nodes = (value: unknown): AstNode[] => (Array.isArray(value) ? value.filter(isNode) : []);
+
+function children(node: AstNode): AstNode[] {
+  return Object.entries(node)
+    .filter(([key]) => !NON_CHILD_KEYS.has(key))
+    .flatMap(([, value]) => (isNode(value) ? [value] : nodes(value)));
+}
+
+function every(node: AstNode): AstNode[] {
+  return [node, ...children(node).flatMap(every)];
+}
+
+const nameOf = (node: unknown): string | undefined =>
+  isNode(node) && typeof node.name === "string"
+    ? node.name
+    : isNode(node) && typeof node.value === "string"
+      ? node.value
+      : undefined;
+
+/** The value of property `key` of an object literal. */
+function property(node: unknown, key: string): AstNode | undefined {
+  if (!isNode(node) || node.type !== "ObjectExpression") return undefined;
+  const found = nodes(node.properties).find((p) => p.type === "Property" && nameOf(p.key) === key);
+  return found !== undefined && isNode(found.value) ? found.value : undefined;
+}
+
+async function parse(source: string, file: string): Promise<AstNode> {
+  let program: AstNode | undefined;
+  const typescript = typescriptPlugin.parsers.typescript;
+  // The collector keeps the parsed program and hands prettier an empty one to print.
+  const collector: Plugin = {
+    parsers: {
+      "local-dev-reachability": {
+        ...typescript,
+        astFormat: "local-dev-reachability",
+        async parse(text, options) {
+          program = (await typescript.parse(text, options)) as AstNode;
+          return { type: "Program", body: [] };
+        },
+      },
+    },
+    printers: { "local-dev-reachability": { print: () => "" } },
+  };
+  await format(source, { parser: "local-dev-reachability", filepath: file, plugins: [collector] });
+  if (program === undefined) throw new Error(`no program parsed from ${file}`);
+  return program;
+}
+
+/** `file#name` targets of one module's relative imports. */
+function importsOf(program: AstNode, file: string): Map<string, string> {
+  const imports = new Map<string, string>();
+  for (const statement of nodes(program.body)) {
+    const from = nameOf(statement.source);
+    if (statement.type !== "ImportDeclaration" || from === undefined || !from.startsWith("."))
+      continue;
+    const target = `${path.posix.join(path.posix.dirname(file), from).replace(/\.js$/, "")}.ts`;
+    for (const specifier of nodes(statement.specifiers)) {
+      const local = nameOf(specifier.local)!;
+      const imported = nameOf(specifier.imported);
+      imports.set(local, imported === undefined ? target : `${target}#${imported}`);
+    }
+  }
+  return imports;
+}
+
+async function load(file: string): Promise<Module> {
+  const source = fs.readFileSync(path.join(COMMANDS_DIR, file), "utf-8");
+  const program = await parse(source, path.join(COMMANDS_DIR, file));
+  const module: Module = {
+    file,
+    source,
+    defs: new Map(),
+    imports: importsOf(program, file),
+    verbs: [],
+  };
+  for (const statement of nodes(program.body)) {
+    const declared = isNode(statement.declaration) ? statement.declaration : statement;
+    if (declared.type === "FunctionDeclaration") {
+      module.defs.set(nameOf(declared.id)!, declared);
+      continue;
+    }
+    for (const declarator of nodes(declared.declarations)) {
+      const name = nameOf(declarator.id);
+      const noun = nameOf(property(declarator.init, "noun"));
+      const verbs = property(declarator.init, "verbs");
+      if (noun !== undefined && verbs !== undefined) {
+        for (const verb of nodes(verbs.properties)) {
+          module.verbs.push({ id: `${noun} ${nameOf(verb.key)}`, node: verb.value as AstNode });
+        }
+      } else if (name !== undefined && isNode(declarator.init)) {
+        module.defs.set(name, declarator.init);
+      }
+    }
+  }
+  return module;
+}
+
+/** The top-level definitions `node` refers to, types left out. */
+function references(node: AstNode, module: Module): string[] {
+  if (node.type.startsWith("TS") && !TYPED_EXPRESSIONS.has(node.type)) return [];
+  if (node.type === "Identifier") {
+    const name = nameOf(node)!;
+    if (module.defs.has(name)) return [`${module.file}#${name}`];
+    const imported = module.imports.get(name);
+    return imported === undefined ? [] : [imported];
+  }
+  if (node.type === "MemberExpression" && node.computed === false) {
+    const namespace = module.imports.get(nameOf(node.object) ?? "");
+    if (namespace !== undefined && !namespace.includes("#"))
+      return [`${namespace}#${nameOf(node.property)}`];
+    return references(node.object as AstNode, module);
+  }
+  if (node.type === "Property" && node.computed === false)
+    return references(node.value as AstNode, module);
+  return children(node).flatMap((child) => references(child, module));
+}
+
+/** The array literals in `node` that start `"push"`: the argument list of a `git push`. */
+function pushArgs(node: AstNode): AstNode[] {
+  return every(node).filter(
+    (n) => n.type === "ArrayExpression" && nameOf(nodes(n.elements)[0]) === "push",
+  );
+}
+
+/** True when `node` builds a `git push` argument list and runs git. */
+function pushes(node: AstNode): boolean {
+  return (
+    pushArgs(node).length > 0 &&
+    every(node).some(
+      (n) =>
+        n.type === "CallExpression" &&
+        ["runGit", "git", "gitRaw", "spawnSync", "runPush"].includes(nameOf(n.callee) ?? ""),
+    )
+  );
+}
+
+const textOf = (module: Module, node: AstNode): string => {
+  const [start, end] = (node.range ?? [node.start, node.end]) as [number, number];
+  return module.source.slice(start, end);
+};
+
+/** True when `node` holds an `if (test)` that returns. */
+function returnsOn(module: Module, node: AstNode, test: string): boolean {
+  return every(node).some(
+    (n) =>
+      n.type === "IfStatement" &&
+      textOf(module, n.test as AstNode) === test &&
+      every(n.consequent as AstNode).some((inner) => inner.type === "ReturnStatement"),
+  );
+}
+
+/** The first fixed part of a template literal. */
+const head = (node: AstNode | undefined): string =>
+  node?.type === "TemplateLiteral"
+    ? ((nodes(node.quasis)[0]?.value as { raw: string } | undefined)?.raw ?? "")
+    : "";
+
+/** The argument objects of every call to `callee` in `module`. */
+function callsOf(module: Module, callee: string): AstNode[] {
+  return [...module.defs.values(), ...module.verbs.map((v) => v.node)]
+    .flatMap(every)
+    .filter((n) => n.type === "CallExpression" && nameOf(n.callee) === callee);
+}
+
+/**
+ * The pushes that never reach `dev`: each with the guard in its source that keeps it off,
+ * answering true while that guard still stands.
+ */
+const EXEMPT: Record<string, (module: Module, node: AstNode) => boolean> = {
+  // The re-trigger refuses a shared branch with no record, and only that case pushes this way.
+  "workflow/runs.ts#pushCurrentBranch": (module) =>
+    returnsOn(module, module.defs.get("ciDispatchGate")!, "shared && rec === null"),
+  "workflow/branches.ts#pushPlain": (module, node) =>
+    returnsOn(module, node, "isSharedBranch(branch)"),
+  // Its branch is always the caller's close branch.
+  "workflow/workflows.ts#closePr": (module) => {
+    const branches = callsOf(module, "closePr").map((call) =>
+      head(property(nodes(call.arguments)[2], "branch")),
+    );
+    return branches.length > 0 && branches.every((b) => /^ship-(close|failed)\/$/.test(b));
+  },
+  // A remote branch delete: its one refspec has no source.
+  "workflow/worktrees.ts#deleteBranch": (_module, node) =>
+    pushArgs(node).every((args) => head(nodes(args.elements).at(-1)) === ":"),
+};
+
+interface Walk {
+  /** `noun verb` of every verb that can reach a push to `dev`. */
+  verbs: string[];
+  /** Exemptions whose function is gone, no longer pushes, or lost its guard. */
+  broken: string[];
+}
+
+async function walk(): Promise<Walk> {
+  const files = fs
+    .readdirSync(COMMANDS_DIR, { recursive: true, encoding: "utf-8" })
+    .map((rel) => rel.split(path.sep).join("/"))
+    .filter((rel) => rel.endsWith(".ts") && !rel.endsWith(".test.ts"));
+  const modules = await Promise.all(files.map(load));
+  const byFile = new Map(modules.map((m) => [m.file, m]));
+  const defs = modules.flatMap((module) =>
+    [...module.defs].map(([name, node]) => ({ key: `${module.file}#${name}`, module, node })),
+  );
+
+  const broken = Object.entries(EXEMPT)
+    .filter(([key, holds]) => {
+      const [file, name] = key.split("#") as [string, string];
+      const module = byFile.get(file);
+      const node = module?.defs.get(name);
+      return module === undefined || node === undefined || !pushes(node) || !holds(module, node);
+    })
+    .map(([key]) => key);
+
+  const open = defs.filter((d) => !Object.hasOwn(EXEMPT, d.key));
+  const reached = new Set([...PUSHERS, ...open.filter((d) => pushes(d.node)).map((d) => d.key)]);
+  const calls = open.map((d) => ({ key: d.key, to: references(d.node, d.module) }));
+  for (let size = 0; size !== reached.size;) {
+    size = reached.size;
+    for (const { key, to } of calls) if (to.some((t) => reached.has(t))) reached.add(key);
+  }
+  const verbs = modules.flatMap((module) =>
+    module.verbs
+      .filter((v) => pushes(v.node) || references(v.node, module).some((t) => reached.has(t)))
+      .map((v) => v.id),
+  );
+  return { verbs: verbs.sort(), broken };
+}
+
+const declaresLocalDev = (id: string): boolean => {
+  const [noun, verb] = id.split(" ") as [string, string];
+  const spec = COMMANDS.find((c) => c.noun === noun)?.verbs[verb];
+  return spec !== undefined && Object.hasOwn(spec.output, "localDev");
+};
+
+describe("local dev reachability", () => {
+  let found: Walk;
+  beforeAll(async () => {
+    found = await walk();
+  }, localLimit(60_000));
+
+  it("every verb reachable from a push to dev declares localDev in its output spec", () => {
+    expect(found.broken).toEqual([]);
+    expect(found.verbs.filter((id) => !declaresLocalDev(id))).toEqual([]);
+  });
+
+  it("the walk reaches the known dev pushes", () => {
+    expect(found.verbs).toEqual(
+      expect.arrayContaining(["branches land", "roadmap mirror", "branches push", "runs dispatch"]),
+    );
+  });
+});

### dist/commands/workflow/local-dev.js
diff --git a/dist/commands/workflow/local-dev.js b/dist/commands/workflow/local-dev.js
new file mode 100644
index 000000000..3d0b2980b
--- /dev/null
+++ b/dist/commands/workflow/local-dev.js
@@ -0,0 +1,294 @@
+// local-dev.ts — bring local `dev` level with `origin/dev` after a landing, when a
+// fast-forward can do it safely, and say in one line what happened. It moves `dev`
+// forward only: local commits, the index, the working tree, the active branch and
+// other worktrees stay as they are.
+import { spawn, spawnSync } from "node:child_process";
+import { once } from "node:events";
+import * as fs from "node:fs";
+import * as path from "node:path";
+import { DEV, git, runGit } from "../lib.js";
+import { devRefRace, fetchDev, landBackoffMs, sleep } from "../land.js";
+import { COULD_NOT_RUN_EXIT_CODES, installCommand } from "../../shared/package-manager.js";
+import { TIMEOUTS } from "../../shared/timeouts.js";
+import { holdStopSignals } from "./ledgers.js";
+import { branchTree } from "./worktrees.js";
+const UPSTREAM = `origin/${DEV}`;
+const LOCAL_REF = `refs/heads/${DEV}`;
+const UPSTREAM_REF = `refs/remotes/${UPSTREAM}`;
+/** Fetch `origin/dev`, retrying while another git process holds the ref. */
+async function fetched(root, log) {
+    for (let attempt = 1;; attempt++) {
+        const res = fetchDev(root);
+        if (res.ok)
+            return true;
+        if (attempt >= TIMEOUTS.LOCAL_DEV_FETCH_ATTEMPTS || !devRefRace(res.stderr)) {
+            log(`git fetch origin ${DEV} failed: ${res.stderr}`);
+            return false;
+        }
+        await sleep(landBackoffMs(attempt));
+    }
+}
+/**
+ * Kill the running child `pid` and every process below it. All are paused first: a
+ * paused process starts no child and stays the parent of those it has, so a list
+ * that names nobody new is complete. Without a process list only `pid` is killed.
+ * A stop signal takes effect after the kill, so that nothing stays paused.
+ */
+function killTree(pid, log) {
+    const letSignalsPass = holdStopSignals();
+    const paused = new Set();
+    const signal = (p, name) => {
+        try {
+            return process.kill(p, name);
+        }
+        catch (err) {
+            if (err.code !== "ESRCH")
+                log(`warning: local ${DEV} sync could not end process ${p} of the install: ${String(err)}`);
+            return false;
+        }
+    };
+    const pause = (p) => {
+        if (signal(p, "SIGSTOP"))
+            paused.add(p);
+    };
+    pause(pid);
+    let complete = false;
+    // The bound covers processes that start others faster than `ps` lists them.
+    for (let round = 0; round < 50 && !complete; round++) {
+        const ps = spawnSync("ps", ["-A", "-o", "pid=", "-o", "ppid="], {
+            encoding: "utf-8",
+            timeout: 5000,
+        });
+        if (ps.error !== undefined)
+            break;
+        // A stop signal to the caller's process group makes `ps` fail too; list again.
+        if (ps.status !== 0)
+            continue;
+        // Only a parent paused before `ps` started cannot have reaped its child since,
+        // which would free the child's number for another process.
+        const parents = new Set(paused);
+        for (const row of ps.stdout.split("\n")) {
+            const [child, parent] = row.trim().split(/\s+/).map(Number);
+            if (parents.has(parent) && !paused.has(child))
+                pause(child);
+        }
+        complete = paused.size === parents.size;
+    }
+    // Children first: a paused parent keeps the number of an ended child reserved.
+    for (const p of [...paused].reverse())
+        signal(p, "SIGKILL");
+    if (!complete)
+        log(`warning: local ${DEV} sync could not list every process of the install; some may still run`);
+    letSignalsPass();
+}
+/**
+ * Frozen install in the main checkout: false (logged) when it failed, could not
+ * run or outlived its time limit; null when there is nothing to install. It stays
+ * in the caller's process group, so a stop signal to that group reaches it. The
+ * time limit ends the package runner and every process below it.
+ */
+export async function install(root, log) {
+    if (!fs.existsSync(path.join(root, "package.json")))
+        return null;
+    const argv = installCommand({ frozen: true });
+    const limit = TIMEOUTS.LOCAL_DEV_INSTALL_TIMEOUT_S;
+    let timer;
+    let timedOut = false;
+    let ended;
+    try {
+        const child = spawn(argv[0], argv.slice(1), { cwd: root, stdio: "ignore" });
+        timer = setTimeout(() => {
+            timedOut = true;
+            if (child.pid !== undefined)
+                killTree(child.pid, log);
+        }, limit * 1000);
+        const [code, signal] = (await once(child, "exit"));
+        ended = code ?? signal;
+    }
+    catch (err) {
+        log(`${argv.join(" ")} could not run (${String(err)}) — dependencies not installed`);
+        return false;
+    }
+    finally {
+        clearTimeout(timer);
+    }
+    if (ended === 0)
+        return true;
+    const couldNotRun = typeof ended === "number" && COULD_NOT_RUN_EXIT_CODES.has(ended);
+    log(timedOut
+        ? `${argv.join(" ")} did not finish in ${limit} s and was stopped — dependency install failed`
+        : couldNotRun
+            ? `${argv.join(" ")} could not run — dependencies not installed`
+            : `${argv.join(" ")} exited ${ended} — dependency install failed`);
+    return false;
+}
+const short = (sha) => sha?.slice(0, 7) ?? "";
+/** The one sentence a workflow shows; it names no command that rewrites or publishes history. */
+function lineFor(r, o, holder) {
+    const see = `git log --oneline ${UPSTREAM}..${DEV}`;
+    const level = `bring local ${DEV} level by hand`;
+    const rerun = "bkit branches sync-dev";
+    switch (r.state) {
+        case "equal":
+            return `Local ${DEV}: level with ${UPSTREAM} (${short(r.to)}).`;
+        case "fast-forwarded": {
+            const synced = `Local ${DEV}: synced to ${UPSTREAM} (${short(r.to)})`;
+            return r.installed === false
+                ? `${synced}, but the dependency install failed — run the frozen install by hand: ${installCommand({ frozen: true }).join(" ")}.`
+                : `${synced}.`;
+        }
+        case "ahead":
+            return `Local ${DEV}: not moved — ${r.ahead} ahead of ${UPSTREAM}. See them with ${see}, then ${level}.`;
+        case "divergent":
+            return o.replayedOwn === r.ahead
+                ? `Local ${DEV}: ${r.ahead} ahead / ${r.behind} behind ${UPSTREAM} — the ${r.ahead} are this run's own commits, already on GitHub as copies (expected after a debug run on ${DEV}). See them with ${see}, then ${level}.`
+                : `Local ${DEV}: not moved — ${r.ahead} ahead / ${r.behind} behind ${UPSTREAM} (divergent). See the local-only commits with ${see}, then ${level}.`;
+        case "blocked": {
+            const notMoved = `Local ${DEV}: not moved — ${r.behind} behind;`;
+            if (r.reason === "occupied")
+                return `${notMoved} ${DEV} is checked out in ${holder}. Run ${rerun} once that checkout is on another branch.`;
+            if (r.reason !== "edited-files")
+                return `${notMoved} git refused the fast-forward. Run ${rerun} to see why.`;
+            return o.routine === "failure-handover"
+                ? `Local ${DEV}: not moved — the failure record's edits touch files the update changes (expected after a failure handover on ${DEV}). Run ${rerun} once they are moved aside.`
+                : `${notMoved} an uncommitted or ignored file is in the way of the update. Move it aside, then run ${rerun}.`;
+        }
+        case "pending":
+            return `Local ${DEV}: not checked — landing pending on close PR #${o.pendingPr}; run ${rerun} after it merges.`;
+        case "unavailable":
+            return r.reason === "fetch-failed"
+                ? `Local ${DEV}: not checked — fetching ${UPSTREAM} failed; run ${rerun}.`
+                : `Local ${DEV}: not checked — the sync hit an internal error (logged); run ${rerun}.`;
+        case "not-applicable":
+            return r.reason === "no-local-dev"
+                ? `Local ${DEV}: not applicable — this clone has no local ${DEV} branch.`
+                : `Local ${DEV}: not applicable — this runtime does not push ${DEV}.`;
+    }
+}
+function report(o, state, rest = {}, holder) {
+    const r = {
+        state,
+        reason: null,
+        ahead: null,
+        behind: null,
+        from: null,
+        to: null,
+        target: null,
+        installed: null,
+        ...rest,
+    };
+    const prefix = o.landed === undefined ? "" : `Your work landed on ${UPSTREAM} (${short(o.landed)}). `;
+    return { ...r, line: `${prefix}${lineFor(r, o, holder)}` };
+}
+/** True when `file` exists, or a file stands where one of its folders belongs. */
+function onDisk(file) {
+    try {
+        return fs.lstatSync(file, { throwIfNoEntry: false }) !== undefined;
+    }
+    catch (err) {
+        if (err instanceof Error && "code" in err && err.code === "ENOTDIR")
+            return true;
+        throw err;
+    }
+}
+/**
+ * The files the move changes that have a staged change, or an unstaged deletion,
+ * in the main checkout.
+ */
+function changesInTheWay(root, from, target) {
+    const diff = (...args) => (git(root, ["diff", "--name-only", "--no-renames", "-z", ...args]) ?? "")
+        .split("\0")
+        .filter((p) => p !== "");
+    const changed = new Set(diff(from, target));
+    const inTheWay = (...args) => diff(...args).filter((p) => changed.has(p));
+    return { staged: inTheWay("--cached"), deleted: inTheWay("--diff-filter=D") };
+}
+/**
+ * True when the main checkout has an uncommitted edit to a file the move changes,
+ * or anything, ignored or not, at a path the move adds.
+ */
+function editsInTheWay(root, from, target) {
+    const diff = (...args) => git(root, ["diff", "--name-only", "--no-renames", ...args]) ?? "";
+    const changed = new Set(diff(from, target).split("\n"));
+    return (diff("HEAD")
+        .split("\n")
+        .some((p) => p !== "" && changed.has(p)) ||
+        diff("-z", "--diff-filter=A", from, target)
+            .split("\0")
+            .some((p) => p !== "" && onDisk(path.join(root, p))));
+}
+/** Fetch, count and move local `dev` from `from`. */
+async function bringLevel(root, from, o, log) {
+    const unfetched = () => report(o, "unavailable", { reason: "fetch-failed", from, to: from });
+    if (o.fetched !== true && !(await fetched(root, log)))
+        return unfetched();
+    const target = git(root, ["rev-parse", "-q", "--verify", UPSTREAM_REF]);
+    if (target === null)
+        return unfetched();
+    const counts = git(root, ["rev-list", "--left-right", "--count", `${from}...${target}`]);
+    if (counts === null) {
+        log(`warning: local ${DEV} sync could not count ${from}...${target}`);
+        return report(o, "unavailable", { reason: "internal", from, to: from, target });
+    }
+    const [ahead, behind] = counts.split(/\s+/).map(Number);
+    const seen = { ahead, behind, from, to: from, target };
+    if (ahead > 0)
+        return report(o, behind > 0 ? "divergent" : "ahead", seen);
+    if (behind === 0)
+        return report(o, "equal", seen);
+    const onDev = git(root, ["symbolic-ref", "-q", "--short", "HEAD"]) === DEV;
+    // git fast-forwards over a staged change that equals the target, and so commits it
+    // away, and over an unstaged deletion, and so puts the file back.
+    const kept = onDev ? changesInTheWay(root, from, target) : { staged: [], deleted: [] };
+    for (const [what, files] of [
+        ["a staged change to", kept.staged],
+        ["an unstaged deletion of", kept.deleted],
+    ]) {
+        if (files.length > 0)
+            log(`warning: local ${DEV} sync: ${what} a file the update changes is kept: ${files.join(", ")}`);
+    }
+    if (kept.staged.length > 0 || kept.deleted.length > 0)
+        return report(o, "blocked", { ...seen, reason: "edited-files" });
+    const moved = onDev
+        ? // The flags make git refuse instead of stashing an edit or replacing an ignored file.
+            runGit(root, ["merge", "--ff-only", "--no-autostash", "--no-overwrite-ignore", "-q", target])
+        : runGit(root, ["fetch", "-q", ".", `${target}:${LOCAL_REF}`]);
+    const to = git(root, ["rev-parse", "-q", "--verify", LOCAL_REF]) ?? from;
+    if (moved.ok) {
+        const installed = onDev ? await install(root, log) : null;
+        return report(o, "fast-forwarded", { ...seen, to, installed });
+    }
+    // A parallel sync may have moved `dev` to or past the target in the meantime.
+    const isAncestor = (a, b) => runGit(root, ["merge-base", "--is-ancestor", a, b]).ok;
+    if (isAncestor(target, to) && isAncestor(to, UPSTREAM_REF))
+        return report(o, "equal", { ...seen, ahead: 0, behind: 0, to });
+    const holder = onDev ? null : branchTree(root, DEV);
+    if (holder !== null)
+        return report(o, "blocked", { ...seen, to, reason: "occupied" }, holder);
+    log(`warning: local ${DEV} sync: git refused the fast-forward: ${moved.stderr}`);
+    const reason = onDev && editsInTheWay(root, from, target) ? "edited-files" : "git-refused";
+    return report(o, "blocked", { ...seen, to, reason });
+}
+/**
+ * Fast-forward local `dev` to the fetched `origin/dev` when it is only behind:
+ * `merge --ff-only` when the main checkout `root` is on `dev`, followed by a
+ * frozen install, else the ref alone. Nothing is checked out or pushed. Every
+ * outcome is a result, so it never changes a caller's exit code.
+ */
+export async function syncLocalDev(root, o, log) {
+    if (o.pendingPr !== undefined)
+        return report(o, "pending", { reason: "close-pr-open" });
+    if (!o.runtimeDevPushes)
+        return report(o, "not-applicable", { reason: "no-dev-push-runtime" });
+    const from = git(root, ["rev-parse", "-q", "--verify", LOCAL_REF]);
+    if (from === null)
+        return report(o, "not-applicable", { reason: "no-local-dev" });
+    try {
+        return await bringLevel(root, from, o, log);
+    }
+    catch (err) {
+        const detail = err instanceof Error ? (err.stack ?? err.message) : String(err);
+        log(`warning: local ${DEV} sync hit an internal error: ${detail}`);
+        return report(o, "unavailable", { reason: "internal", from });
+    }
+}

### .bkit/core/engine/commands/workflow/ledgers.ts
diff --git a/.bkit/core/engine/commands/workflow/ledgers.ts b/.bkit/core/engine/commands/workflow/ledgers.ts
index a33cbe4b4..b621b0e4c 100644
--- a/.bkit/core/engine/commands/workflow/ledgers.ts
+++ b/.bkit/core/engine/commands/workflow/ledgers.ts
@@ -18,6 +18,7 @@ import * as path from "node:path";
 import { readBkitVersion } from "../../install/version-file.js";
 import { DECISION_STEP, isDecisionStep, LAST_DECISION_STEP } from "../../shared/decision-order.js";
 import { readBkitConfig } from "../../shared/settings.js";
+import { TIMEOUTS } from "../../shared/timeouts.js";
 import {
   APPEND_LEDGERS,
   COMPOSITE_KEY_KINDS,
@@ -26,6 +27,7 @@ import {
   UNJUSTIFIED_REASON,
   compareTs,
   cutNotice,
+  gitCallEnv,
   gitEnv,
   normalize,
   parse,
@@ -198,7 +200,7 @@ export function gitRaw(
   const res = spawnSync("git", args, {
     cwd,
     encoding: "utf-8",
-    env: { ...gitEnv(), ...env },
+    env: gitCallEnv(args, { ...gitEnv(), ...env }),
     maxBuffer: 1 << 28,
     ...(input === undefined ? {} : { input }),
   });
@@ -751,11 +753,226 @@ function restageLedger(top: string, rel: string): void {
   gitRaw(top, ["update-index", "--cacheinfo", `100644,${blob.stdout.trim()},${rel}`]);
 }
 
+/** How often a commit looks whether another git process dropped `index.lock`. */
+const INDEX_LOCK_RETRY_MS = 100;
+const STOP_SIGNALS = ["SIGHUP", "SIGINT", "SIGTERM"] as const;
+
+/**
+ * Hold back a hangup, interrupt or terminate signal while work blocks the event
+ * loop, until the returned function has been called after that work. A signal that
+ * arrived runs `cleanup` first and then ends the process as it would have.
+ */
+export function holdStopSignals(cleanup?: () => void): () => void {
+  const unlisten = () => {
+    for (const sig of STOP_SIGNALS) process.removeListener(sig, onSignal);
+  };
+  const onSignal = (sig: NodeJS.Signals) => {
+    cleanup?.();
+    unlisten();
+    // With no other listener, the signal ends the process as it would have.
+    if (process.listenerCount(sig) === 0) process.kill(process.pid, sig);
+  };
+  for (const sig of STOP_SIGNALS) process.on(sig, onSignal);
+  // A signal that arrives while the work blocks is delivered on a later turn of the
+  // event loop, so the listeners stay until that turn has passed.
+  return () => {
+    setImmediate(() => setImmediate(unlisten));
+  };
+}
+
+type IndexLock = { ok: true; release: () => void } | { ok: false; error: string };
+
+/**
+ * Create the checkout's own `index.lock`, so that no other git process (a merge,
+ * a fast-forward, a commit) moves this checkout until `release`. A lock somebody
+ * else holds is waited for up to `OWN_COMMIT_INDEX_LOCK_WAIT_S` seconds and never
+ * removed. A hangup, interrupt or terminate signal removes this lock before it
+ * ends the process.
+ */
+function lockIndex(top: string): IndexLock {
+  const res = gitRaw(top, ["rev-parse", "--git-path", "index.lock"]);
+  if (res.status !== 0) return { ok: false, error: `'git rev-parse' failed: ${res.stderr}` };
+  const file = path.resolve(top, res.stdout.trim());
+  let held = false;
+  const drop = () => {
+    if (held) fs.rmSync(file, { force: true });
+    held = false;
+  };
+  const letSignalsPass = holdStopSignals(drop);
+  const release = () => {
+    drop();
+    letSignalsPass();
+  };
+  const until = Date.now() + TIMEOUTS.OWN_COMMIT_INDEX_LOCK_WAIT_S * 1000;
+  for (;;) {
+    try {
+      fs.closeSync(fs.openSync(file, "wx"));
+      held = true;
+      return { ok: true, release };
+    } catch (err) {
+      const busy = err instanceof Error && "code" in err && err.code === "EEXIST";
+      if (!busy || Date.now() >= until) {
+        release();
+        const why = busy
+          ? `another git process holds ${file} — nothing committed; let it finish, then re-run (if no git process is running, delete the file yourself)`
+          : `could not create ${file}: ${err instanceof Error ? err.message : String(err)}`;
+        return { ok: false, error: why };
+      }
+      Atomics.wait(new Int32Array(new SharedArrayBuffer(4)), 0, 0, INDEX_LOCK_RETRY_MS);
+    }
+  }
+}
+
+/** How many times a commit is built while other commits keep moving HEAD under it. */
+const OWN_COMMIT_ATTEMPTS = 3;
+
+/** The commit `rev` names, or null when there is none. */
+function commitAt(top: string, rev: string): string | null {
+  const res = gitRaw(top, ["rev-parse", "-q", "--verify", `${rev}^{commit}`]);
+  return res.status === 0 ? res.stdout.trim() : null;
+}
+
+/** The parents of commit `sha`, in order. */
+function parentsOf(top: string, sha: string): string[] {
+  return gitRaw(top, ["rev-list", "--parents", "-n", "1", sha]).stdout.trim().split(" ").slice(1);
+}
+
+/**
+ * What HEAD named before it moved to `sha`, from the reflog of its branch (or of a
+ * detached HEAD); null when the reflog does not tell.
+ */
+function headBefore(top: string, sha: string): string | null {
+  const ref = gitRaw(top, ["symbolic-ref", "-q", "HEAD"]).stdout.trim() || "HEAD";
+  return commitAt(top, `${ref}@{0}`) === sha ? commitAt(top, `${ref}@{1}`) : null;
+}
+
+/**
+ * Commit through the temporary index in `env`: HEAD, plus the plain files named in
+ * `list` and the ledger texts of `set`. The caller holds the checkout's
+ * `index.lock`. Neither a `git commit` that already wrote its index nor a
+ * `MERGE_HEAD` needs that lock, so the finished commit must have the commit that
+ * was read as its only parent. Otherwise it is taken back by compare-and-swap,
+ * then built again, or refused when a merge added a parent.
+ * `sha` is the run's commit when git committed, else empty.
+ */
+function commitFromHead(
+  top: string,
+  set: OwnSet,
+  list: string,
+  env: NodeJS.ProcessEnv,
+  tail: string[],
+  o: { allowEmpty?: boolean; skipIfEmpty?: boolean },
+): { made: GitResult; sha: string } | OwnCommit {
+  for (let attempt = 1; attempt <= OWN_COMMIT_ATTEMPTS; attempt++) {
+    // git would give this commit a merge's parent or a cherry-pick's author, and
+    // drop that state.
+    const busy = [
+      ["MERGE_HEAD", "merge"],
+      ["CHERRY_PICK_HEAD", "cherry-pick"],
+    ].find(([ref]) => commitAt(top, ref!) !== null);
+    if (busy !== undefined) {
+      return {
+        ok: false,
+        error: `a ${busy[1]} is in progress in this checkout — nothing committed; finish or abort it, then re-run`,
+      };
+    }
+    const base = commitAt(top, "HEAD");
+    const read = gitRaw(top, ["read-tree", base ?? "--empty"], env);
+    if (read.status !== 0) return { ok: false, error: `'git read-tree' failed: ${read.stderr}` };
+    if (set.plain.length > 0) {
+      const add = gitRaw(top, ["add", `--pathspec-from-file=${list}`, "--pathspec-file-nul"], env);
+      if (add.status !== 0) return { ok: false, error: `'git add' failed: ${add.stderr}` };
+    }
+    for (const l of set.ledgers) {
+      // `ownSet` built the text on the HEAD of its own time; HEAD may have moved since.
+      const onBase = base === null ? null : gitRaw(top, ["show", `${base}:${l.path}`]);
+      if (onBase?.status === 0 && !l.text.startsWith(onBase.stdout)) {
+        return {
+          ok: false,
+          error: `${l.path} changed on HEAD after the run's rows were read — nothing committed; re-run`,
+        };
+      }
+      const blob = gitRaw(top, ["hash-object", "-w", "--stdin"], env, l.text);
+      const upd = gitRaw(
+        top,
+        ["update-index", "--add", "--cacheinfo", `100644,${blob.stdout.trim()},${l.path}`],
+        env,
+      );
+      if (blob.status !== 0 || upd.status !== 0) {
+        return { ok: false, error: `'git update-index' failed: ${upd.stderr || blob.stderr}` };
+      }
+    }
+    if (o.skipIfEmpty === true && gitRaw(top, ["diff", "--cached", "--quiet"], env).status === 0)
+      return { ok: true, sha: null };
+    const made = gitRaw(
+      top,
+      ["commit", ...(o.allowEmpty === true ? ["--allow-empty"] : []), ...tail],
+      env,
+    );
+    if (made.status !== 0) return { made, sha: "" };
+    // HEAD may already hold a later commit, so take the run's own from git's summary line.
+    const summary = /^\[.*? ([0-9a-f]{4,64})\] /m.exec(made.stdout)?.[1];
+    const sha = summary === undefined ? null : commitAt(top, summary);
+    if (sha === null) {
+      return {
+        ok: false,
+        error: `git committed, but its output names no commit, so its parent is unchecked — see 'git log': ${made.stdout.trim()}`,
+      };
+    }
+    const parents = parentsOf(top, sha);
+    if (parents.join(" ") === (base ?? "")) return { made, sha };
+    // git drops the old HEAD from a merge's parents when it is an ancestor of the merged commit.
+    // A ref written without a reflog entry makes the reflog name an older commit, so
+    // its answer counts only when it is a parent or the commit that was read.
+    const logged = headBefore(top, sha);
+    const was =
+      logged !== null && (parents.includes(logged) || logged === base)
+        ? logged
+        : (parents[0] ?? null);
+    const merged = parents.filter((p) => p !== was);
+    const undo = gitRaw(
+      top,
+      was === null
+        ? ["update-ref", "-d", "HEAD", sha]
+        : ["update-ref", "-m", "bkit: take back a commit with wrong parents", "HEAD", was, sha],
+    );
+    if (undo.status !== 0) {
+      const kept = `it could not be taken back (${undo.stderr}) and nothing else was changed`;
+      return {
+        ok: false,
+        error:
+          merged.length > 0
+            ? `commit ${sha} is a merge commit without the files of ${merged.join(" and ")}, so git counts them as merged; ${kept} — ${merged
+                .map(
+                  (m) =>
+                    `list what is missing with 'git diff --stat ${was ?? ""}...${m}' and restore it with 'git checkout ${m} -- <path>'`,
+                )
+                .join("; ")}`
+            : `commit ${sha} was built from ${base ?? "no commit"}, but git put it on ${was ?? "no commit"}, so it may delete files that commit holds; ${kept} — list what it changed with 'git diff --stat ${was ?? ""} ${sha}' and restore what it removed with 'git checkout ${was ?? ""} -- <path>'`,
+      };
+    }
+    // git removed MERGE_HEAD with the commit, so only its owner can start the merge again.
+    if (merged.length > 0) {
+      return {
+        ok: false,
+        error: `a merge started while the commit was being made and turned it into a merge commit without the merged files — it was taken back, nothing committed; run your merge of ${merged.join(" and ")} again, then re-run`,
+      };
+    }
+  }
+  return {
+    ok: false,
+    error: `HEAD moved ${OWN_COMMIT_ATTEMPTS} times while the commit was being made — nothing committed; let the other commits finish, then re-run`,
+  };
+}
+
 /**
  * Commit `set` and nothing else: foreign index entries stay staged and foreign
- * files stay out. Plain files go through a pathspec commit; ledger rows, or an
- * empty set, go through a temporary index read from HEAD. With `skipIfEmpty`, no
- * change against HEAD makes no commit (`sha` null). The caller records the SHA.
+ * files stay out. Plain files go through a pathspec commit, for which git itself
+ * holds this checkout's `index.lock`; ledger rows, or an empty set, go through a
+ * temporary index read from HEAD while the lock is held here. A commit whose only
+ * parent is not the commit its files were read from is taken back, or reported
+ * when git refuses that. With `skipIfEmpty`, no change against HEAD makes no commit
+ * (`sha` null). The caller records the SHA.
  */
 export function commitOwnSet(
   cwd: string,
@@ -781,6 +998,7 @@ export function commitOwnSet(
     );
     const tail = ["-m", message];
     let made: GitResult;
+    let sha: string | null = null;
     if (set.ledgers.length === 0 && set.plain.length > 0) {
       const add = gitRaw(top, ["add", `--pathspec-from-file=${list}`, "--pathspec-file-nul"]);
       if (add.status !== 0) return { ok: false, error: `'git add' failed: ${add.stderr}` };
@@ -797,38 +1015,18 @@ export function commitOwnSet(
         ...tail,
       ]);
     } else {
-      const env = { GIT_INDEX_FILE: path.join(tmp, "index") };
-      if (gitRaw(top, ["rev-parse", "-q", "--verify", "HEAD"]).status === 0) {
-        const read = gitRaw(top, ["read-tree", "HEAD"], env);
-        if (read.status !== 0)
-          return { ok: false, error: `'git read-tree' failed: ${read.stderr}` };
-      }
-      if (set.plain.length > 0) {
-        const add = gitRaw(
-          top,
-          ["add", `--pathspec-from-file=${list}`, "--pathspec-file-nul"],
-          env,
-        );
-        if (add.status !== 0) return { ok: false, error: `'git add' failed: ${add.stderr}` };
+      // git takes this lock itself for a pathspec commit; a temporary index needs it taken here.
+      const lock = lockIndex(top);
+      if (!lock.ok) return lock;
+      let from: ReturnType<typeof commitFromHead>;
+      try {
+        const env = { GIT_INDEX_FILE: path.join(tmp, "index") };
+        from = commitFromHead(top, set, list, env, tail, o);
+      } finally {
+        lock.release();
       }
-      for (const l of set.ledgers) {
-        const blob = gitRaw(top, ["hash-object", "-w", "--stdin"], env, l.text);
-        const upd = gitRaw(
-          top,
-          ["update-index", "--add", "--cacheinfo", `100644,${blob.stdout.trim()},${l.path}`],
-          env,
-        );
-        if (blob.status !== 0 || upd.status !== 0) {
-          return { ok: false, error: `'git update-index' failed: ${upd.stderr || blob.stderr}` };
-        }
-      }
-      if (o.skipIfEmpty === true && gitRaw(top, ["diff", "--cached", "--quiet"], env).status === 0)
-        return { ok: true, sha: null };
-      made = gitRaw(
-        top,
-        ["commit", ...(o.allowEmpty === true ? ["--allow-empty"] : []), ...tail],
-        env,
-      );
+      if ("ok" in from) return from;
+      ({ made, sha } = from);
       if (made.status === 0 && all.length > 0) {
         // The real index still holds the pre-commit entries; bring the run's own
         // (unstaged-by-anyone-else) paths level with the new HEAD.
@@ -849,7 +1047,7 @@ export function commitOwnSet(
         gitRaw(top, ["reset", "-q", `--pathspec-from-file=${list}`, "--pathspec-file-nul"]);
       return { ok: false, error: made.stderr || made.stdout.trim() };
     }
-    return { ok: true, sha: gitRaw(top, ["rev-parse", "HEAD"]).stdout.trim() };
+    return { ok: true, sha: sha ?? gitRaw(top, ["rev-parse", "HEAD"]).stdout.trim() };
   } finally {
     fs.rmSync(tmp, { recursive: true, force: true });
   }

### dist/commands/workflow/branches.js
diff --git a/dist/commands/workflow/branches.js b/dist/commands/workflow/branches.js
index 4341e34fa..def5a0b70 100644
--- a/dist/commands/workflow/branches.js
+++ b/dist/commands/workflow/branches.js
@@ -26,6 +26,7 @@ import { readBkitConfig } from "../../shared/settings.js";
 import { TIMEOUTS } from "../../shared/timeouts.js";
 import { schedule as scheduleDiskPrune } from "./disk.js";
 import { activeRecord, bookPathspecs, checkOnlyBookkeeping, commitBookkeeping, gitRaw, markRecordPushed, nulList, recordOnBranch, } from "./ledgers.js";
+import { syncLocalDev } from "./local-dev.js";
 import { releaseLock, resolveMonth, workflowLockPath } from "./locks.js";
 import { appendTestSpan, testsLockStatus, underTestsLock } from "./junit.js";
 import { EXIT_BASE_NOT_DEV, FORCE_BUILD, closeTransportRow, crossCheckRows, mergePr, openPrFor, probePr, } from "./prs.js";
@@ -37,8 +38,8 @@ import { defaultRange } from "./feature-base.js";
 import { branchFid, stepBase } from "./step-base.js";
 import { readRuns, readStatusRows, readStatusRowsAt } from "./status.js";
 import { declaredName, testSource } from "./test-blocks.js";
-import { EXIT_REFUSED as EXIT_SHIP_INELIGIBLE, addAllButCopied, assertShipEligible, copyExcludes, devBase, droppedLogsDir, hasLeftovers, keepAside, notOnDev, rebaseNoteFile, recordRebase, removeWorktree, resolveFeatureWorktree, worktreeDir, } from "./worktrees.js";
-import { COULD_NOT_RUN_EXIT_CODES, LOCKFILE_REGENERATE, installCommand, scriptCommand, } from "../../shared/package-manager.js";
+import { EXIT_REFUSED as EXIT_SHIP_INELIGIBLE, addAllButCopied, assertShipEligible, branchTree, copyExcludes, devBase, droppedLogsDir, hasLeftovers, keepAside, notOnDev, rebaseNoteFile, recordRebase, removeWorktree, resolveFeatureWorktree, worktreeDir, } from "./worktrees.js";
+import { LOCKFILE_REGENERATE, scriptCommand } from "../../shared/package-manager.js";
 import { readPackageJson } from "../../shared/package-json.js";
 import { str } from "./status.js";
 const REMOTE = "origin";
@@ -834,6 +835,7 @@ export async function pushBranch(cwd, o, log) {
             prNumber: null,
             replayed: false,
             mergedDev: false,
+            localDev: null,
             ...extra,
         },
     });
@@ -867,8 +869,25 @@ export async function pushBranch(cwd, o, log) {
             return notPushed(EXIT_SKIP_CI, { skipped: "skip-ci" });
         }
     }
-    if (rec !== null)
-        return pushOwnCommits(cwd, rec, o, log, notPushed);
+    // After a push of dev, or an attempt at one, local dev follows origin/dev.
+    const withLocalDev = async (r, replayedOwn) => {
+        if (branch !== DEV)
+            return r;
+        r.out.localDev = await syncLocalDev(repoRoot(cwd), {
+            runtimeDevPushes: true,
+            landed: r.out.pushed ? (r.out.sha ?? undefined) : undefined,
+            replayedOwn,
+        }, log);
+        return r;
+    };
+    if (rec !== null) {
+        const r = await pushOwnCommits(cwd, rec, o, log, notPushed);
+        // The record lists the commits that went out as copies; local dev holds the originals.
+        const pushed = activeRecord(cwd, rec.fid)?.pushed ?? [];
+        const copied = pushed.filter((c) => runGit(cwd, ["merge-base", "--is-ancestor", c, DEV]).ok &&
+            !runGit(cwd, ["merge-base", "--is-ancestor", c, UPSTREAM]).ok);
+        return withLocalDev(r, copied.length);
+    }
     let mergedDev = false;
     if (mode === "feature" && o.requireCi === true && !shared) {
         const top = topLevel(cwd);
@@ -905,10 +924,10 @@ export async function pushBranch(cwd, o, log) {
     const res = runPush(cwd, args, branch, o.fid);
     if (!res.ok) {
         log(`git ${args.join(" ")} failed: ${res.stderr}`);
-        return notPushed(res.lockExit ?? EXIT_PUSH_FAILED, { lockHolder: res.lockHolder });
+        return withLocalDev(notPushed(res.lockExit ?? EXIT_PUSH_FAILED, { lockHolder: res.lockHolder }));
     }
     log(`pushed ${branch}${shared ? "" : " (--force-with-lease)"}`);
-    return {
+    return withLocalDev({
         code: EXIT.OK,
         out: {
             pushed: true,
@@ -919,8 +938,9 @@ export async function pushBranch(cwd, o, log) {
             prNumber: null,
             replayed: false,
             mergedDev,
+            localDev: null,
         },
-    };
+    });
 }
 /**
  * `git fetch` of `ref` when it names a branch of origin (`origin/<b>`); null when
@@ -978,6 +998,7 @@ function pushPlain(cwd, branch, o, log, notPushed) {
             prNumber: null,
             replayed: false,
             mergedDev: false,
+            localDev: null,
         },
     };
 }
@@ -1101,6 +1122,7 @@ async function pushOwnCommits(cwd, rec, o, log, notPushed) {
                     prNumber: null,
                     replayed: false,
                     mergedDev: false,
+                    localDev: null,
                 },
             };
         }
@@ -1129,7 +1151,7 @@ async function pushOwnCommits(cwd, rec, o, log, notPushed) {
     switch (res.kind) {
         case "landed":
             markRecordPushed(cwd, rec.fid, pending);
-            log(`pushed ${pending.length} commit(s) of the run to ${DEV} as copies on a fresh ${UPSTREAM} (${res.sha.slice(0, 12)}); local ${DEV} still holds the originals beside other commits — resync with: git pull --rebase ${REMOTE} ${DEV}`);
+            log(`pushed ${pending.length} commit(s) of the run to ${DEV} as copies on a fresh ${UPSTREAM} (${res.sha.slice(0, 12)}); local ${DEV} still holds the originals beside other commits — the localDev line reports what to do`);
             return {
                 code: EXIT.OK,
                 out: {
@@ -1141,6 +1163,7 @@ async function pushOwnCommits(cwd, rec, o, log, notPushed) {
                     prNumber: null,
                     replayed: true,
                     mergedDev: false,
+                    localDev: null,
                 },
             };
         case "refused":
@@ -1198,6 +1221,7 @@ async function pushVerb(ctx) {
                 prNumber: null,
                 replayed: false,
                 mergedDev: false,
+                localDev: null,
             });
             return EXIT_SKIP_CI;
         }
@@ -1636,6 +1660,7 @@ async function forceBuildVerb(ctx) {
         pushed: pushed.out.pushed,
         ref: pushed.out.ref,
         sha: pushed.out.sha,
+        localDev: pushed.out.localDev,
     });
     return pushed.code;
 }
@@ -2522,7 +2547,7 @@ function syncVerb(ctx) {
     return EXIT.OK;
 }
 /** Start a best-effort detached `min` disk prune after local dev updates; never throws. */
-function maybePruneDisk(root, log) {
+export function maybePruneDisk(root, log) {
     try {
         const plan = scheduleDiskPrune({
             cwd: root,
@@ -2538,38 +2563,20 @@ function maybePruneDisk(root, log) {
     }
 }
 /**
- * Ship Step 11: after the merge, bring local dev up to origin/dev by a pure
- * fast-forward without checking anything out, then a frozen install when the
- * main checkout is on dev and moved. Never pushes.
+ * Bring local dev level with origin/dev by hand (`syncLocalDev`) and report it.
+ * A failed fetch or a failed frozen install has its own exit code. Never pushes.
  */
-function syncDevVerb(ctx) {
+async function syncDevVerb(ctx) {
     const root = repoRoot(ctx.cwd);
-    const fetch = fetchDev(root);
-    if (!fetch.ok) {
-        ctx.log(`git fetch ${REMOTE} ${DEV} failed: ${fetch.stderr}`);
+    const localDev = await syncLocalDev(root, { runtimeDevPushes: true }, ctx.log);
+    ctx.log(localDev.line);
+    if (localDev.reason === "fetch-failed")
         return EXIT_FETCH_FAILED;
-    }
-    const devLocal = fastForwardDev(root, git(root, ["rev-parse", UPSTREAM]) ?? "", ctx.log);
-    const branch = currentBranch(root);
-    const installed = branch === DEV && devLocal === "fast-forwarded" ? install(ctx, root) : null;
+    const { installed } = localDev;
     maybePruneDisk(root, ctx.log);
-    ctx.emit({ devLocal, branch, installed });
+    ctx.emit({ localDev, branch: currentBranch(root), installed });
     return installed === false ? EXIT_INSTALL_FAILED : EXIT.OK;
 }
-/** Frozen install in the main checkout: false (logged) when it failed or could not run, null when there is nothing to install. */
-function install(ctx, root) {
-    if (!fs.existsSync(path.join(root, "package.json")))
-        return null;
-    const argv = installCommand({ frozen: true });
-    const res = spawnSync(argv[0], argv.slice(1), { cwd: root, stdio: "ignore" });
-    if (res.status === 0)
-        return true;
-    const couldNotRun = res.error !== undefined || COULD_NOT_RUN_EXIT_CODES.has(res.status ?? -1);
-    ctx.log(couldNotRun
-        ? `${argv.join(" ")} could not run — dependencies not installed`
-        : `${argv.join(" ")} exited ${String(res.status)} — dependency install failed`);
-    return false;
-}
 // ---------------------------------------------------------------------------
 // land (design / plan close)
 // ---------------------------------------------------------------------------
@@ -2659,6 +2666,10 @@ export function restoreBranchRows(dir, branch) {
         runGit(dir, ["add", "--", p]);
     }
 }
+/** The title of a design / plan close's PR. */
+const landTitle = (o) => `docs(${o.fid}): ${o.workflow} DONE`;
+/** The subject of a design / plan landing on dev: the direct close's commit and the PR merge. */
+const landSubject = (o) => `docs(${o.fid}): ${o.workflow} DONE bkit [skip ci]`;
 /**
  * Build the close in `dir`, a detached origin/dev checkout: squash `branch` with
  * -X ours, put back ledger rows the squash dropped, check only docs came and the
@@ -2694,7 +2705,7 @@ function buildClose(ctx, dir, o) {
         scope: "core",
         mode: "commit-allow-empty",
         squashOf: o.branch,
-        message: `docs(${o.fid}): ${o.workflow} DONE bkit [skip ci]`,
+        message: landSubject(o),
     }, ctx.log);
 }
 /**
@@ -2728,14 +2739,56 @@ async function landDirect(ctx, root, o) {
             throw new Stop(EXIT_PUSH_FAILED, `dev moved before each of ${res.attempts} pushes — nothing landed; ${o.branch} and its worktree kept; re-run the land`);
     }
 }
-/** The checkout that has `branch` checked out, or null. */
-function branchTree(root, branch) {
-    for (const block of (git(root, ["worktree", "list", "--porcelain"]) ?? "").split("\n\n")) {
-        const lines = block.split("\n");
-        if (lines.includes(`branch refs/heads/${branch}`))
-            return lines.find((l) => l.startsWith("worktree "))?.slice("worktree ".length) ?? null;
-    }
-    return null;
+/**
+ * True when `branch` names no commit here. A git failure reads false: it is no
+ * proof that the branch is gone.
+ */
+function branchGone(root, branch) {
+    if (branch === "")
+        return false;
+    const res = runGit(root, ["rev-parse", "-q", "--verify", `${branch}^{commit}`]);
+    return !res.ok && res.stderr === "";
+}
+/**
+ * The commit on a freshly fetched origin/dev that already landed this close, or
+ * null. Always null while the branch is still here: that branch is landed again.
+ * With `merged`, the commit a PR merge returned, it answers for that commit. Else
+ * it takes the newest commit under this close's PR title or merge subject, with or
+ * without GitHub's ` (#n)`. Either way the commit holds the canonical doc. An
+ * unfetched or unreadable origin/dev stops the run, as neither answers whether it
+ * landed.
+ */
+function landedCommit(root, o, merged) {
+    if (!branchGone(root, o.branch))
+        return null;
+    const untold = `whether ${o.branch} already landed cannot be told; nothing pushed`;
+    if (!fetchDev(root).ok)
+        throw new Stop(EXIT_FETCH_FAILED, `git fetch ${REMOTE} ${DEV} failed — ${untold}; re-run the land`);
+    const doc = `docs/plans/${o.month}/${o.fid}-${o.workflow}.md`;
+    const holdsDoc = (sha) => runGit(root, ["cat-file", "-e", `${sha}:${doc}`]).ok;
+    if (merged !== undefined) {
+        const onDev = runGit(root, ["merge-base", "--is-ancestor", merged, UPSTREAM]).ok;
+        return onDev && holdsDoc(merged) ? merged : null;
+    }
+    const found = runGit(root, [
+        "log",
+        UPSTREAM,
+        "--topo-order",
+        "--fixed-strings",
+        `--grep=${landTitle(o)}`,
+        "--format=%H %s",
+    ]);
+    if (!found.ok)
+        throw new Stop(EXIT_LAND_STOPPED, `cannot read the history of ${UPSTREAM} — ${untold}: ${found.stderr}`);
+    const titles = [landTitle(o), landSubject(o)];
+    const landing = found.stdout
+        .split("\n")
+        .map((line) => ({
+        sha: line.slice(0, line.indexOf(" ")),
+        subject: line.slice(line.indexOf(" ") + 1).replace(/ \(#\d+\)$/, ""),
+    }))
+        .find((c) => titles.includes(c.subject) && holdsDoc(c.sha));
+    return landing?.sha ?? null;
 }
 /**
  * A land retry: merge origin/dev's docs and ledger commits into the PR branch in
@@ -2797,7 +2850,7 @@ async function landPr(ctx, root, o) {
             throw new Stop(EXIT_PUSH_FAILED, "close-commit push failed — the PR would not carry the roadmap row or the close status rows");
         const opened = openPrFor(tree, {
             fid: o.fid,
-            title: `docs(${o.fid}): ${o.workflow} DONE`,
+            title: landTitle(o),
             issue: o.issue,
             head: o.branch,
             existing: "reuse",
@@ -2810,7 +2863,7 @@ async function landPr(ctx, root, o) {
             throw new Stop(EXIT_LAND_STOPPED, `could not open or reuse a PR for ${o.branch} to dev`);
         prNumber = String(opened.out.number);
     }
-    const subject = `docs(${o.fid}): ${o.workflow} DONE bkit [skip ci]`;
+    const subject = landSubject(o);
     let sha = o.mergedSha ?? "";
     let transport = o.mergedSha === undefined ? "gh" : "mcp";
     if (o.mergedSha === undefined) {
@@ -2849,43 +2902,6 @@ async function landPr(ctx, root, o) {
         throw new Stop(EXIT_LAND_STOPPED, "fetch of origin/dev after the merge failed");
     return { shape: "pr", transport, sha, prNumber: Number(prNumber), pushAttempts: 0 };
 }
-/**
- * Bring local dev up to `sha` when that is a pure fast-forward — `merge
- * --ff-only` when the main checkout is on dev, else move the branch pointer
- * alone; nothing is checked out or pushed. Local dev already past `sha` and on
- * origin/dev (a later landing fast-forwarded it) is current. Local commits
- * origin/dev lacks (listed with the command that publishes them), or git refusing
- * (an uncommitted edit the move would overwrite, dev checked out in another
- * worktree), skip it with a log line: what landed is on origin/dev either way.
- */
-function fastForwardDev(root, sha, log) {
-    const local = git(root, ["rev-parse", "-q", "--verify", `refs/heads/${DEV}`]);
-    if (local === null)
-        return "none";
-    if (local === sha)
-        return "current";
-    const isAncestor = (a, b) => runGit(root, ["merge-base", "--is-ancestor", a, b]).ok;
-    if (!isAncestor(local, sha)) {
-        if (isAncestor(sha, local) && isAncestor(local, UPSTREAM))
-            return "current";
-        const ahead = (git(root, ["log", "--format=%h %s", `${UPSTREAM}..${local}`]) ?? "")
-            .split("\n")
-            .filter((l) => l !== "");
-        log(`local ${DEV} has ${ahead.length} commit(s) ${UPSTREAM} does not — not fast-forwarded:`);
-        for (const l of ahead)
-            log(`  ${l}`);
-        log(`to publish them, on ${DEV} in ${root}: git pull --rebase ${REMOTE} ${DEV} && git push ${REMOTE} ${DEV}`);
-        return "skipped";
-    }
-    const moved = currentBranch(root) === DEV
-        ? runGit(root, ["merge", "--ff-only", "-q", sha])
-        : runGit(root, ["fetch", "-q", ".", `${sha}:refs/heads/${DEV}`]);
-    if (!moved.ok) {
-        log(`local ${DEV} not fast-forwarded — git refused: ${moved.stderr}`);
-        return "skipped";
-    }
-    return "fast-forwarded";
-}
 /**
  * Those of `paths` whose content at `spec(p)` is already local `dev`'s: work the
  * branch carries because `dev` is unpushed, not work a run in this branch made.
@@ -2901,8 +2917,8 @@ function localDevCopies(root, paths, spec) {
 }
 /**
  * What a close refusal adds when some of the paths it names are unpushed `dev`'s
- * own content: the branch inherited them, and publishing `dev` is what unblocks
- * the close. Empty when none are, so the refusal reads as it did before.
+ * own content: the branch inherited them, and bringing local `dev` level with
+ * `origin/dev` is what unblocks the close. Empty when none are.
  */
 function unpushedDevCause(root, inherited, total, then) {
     if (inherited === 0)
@@ -2910,7 +2926,7 @@ function unpushedDevCause(root, inherited, total, then) {
     const ahead = git(root, ["rev-list", "--count", `${UPSTREAM}..${DEV}`]) ?? "?";
     const tip = git(root, ["rev-parse", "--short", DEV]) ?? DEV;
     const which = inherited === total ? "all of them" : `${inherited} of them`;
-    return `\n${which} are local ${DEV}'s content (tip ${tip}, ${ahead} commit(s) ahead of ${UPSTREAM}): this branch carries unpushed ${DEV} work — publish ${DEV} (git push ${REMOTE} ${DEV})${then}`;
+    return `\n${which} are local ${DEV}'s content (tip ${tip}, ${ahead} commit(s) ahead of ${UPSTREAM}): this branch carries unpushed ${DEV} work — inspect it with git log --oneline ${UPSTREAM}..${DEV} and bring local ${DEV} level with ${UPSTREAM} by hand (publish or drop the commits)${then}`;
 }
 /**
  * Uncommitted or untracked files in the feature worktree; [] when there is no
@@ -2933,15 +2949,27 @@ async function landVerb(ctx) {
     const root = repoRoot(ctx.cwd);
     const month = resolveMonth(root, fid, str(ctx.flags.month));
     const worktreeStatus = path.join(git(ctx.cwd, ["rev-parse", "--show-toplevel"]) ?? root, "docs", "plans", month, "logs", fid, "status.jsonl");
+    let close;
     try {
         const devPushes = devPushesOf(root, worktreeStatus, ctx.log);
         const branch = str(ctx.flags.branch) || (devPushes ? `feat/${fid}` : currentBranch(ctx.cwd));
         const resolvedWt = resolveFeatureWorktree(root, fid, branch);
         const wtLabel = worktreeLabel(root, fid, resolvedWt);
         const pr = str(ctx.flags.pr);
-        if (devPushes && pr === undefined)
+        const mergedSha = str(ctx.flags.mergedSha);
+        // A run stopped after its landing removed the branch has nothing left to land.
+        const already = pr === undefined || mergedSha !== undefined
+            ? landedCommit(root, { workflow, fid, month, branch }, pr === undefined ? undefined : mergedSha)
+            : null;
+        const earlier = pr === undefined && already !== null
+            ? { shape: "local", transport: "git", sha: already, prNumber: null, pushAttempts: 0 }
+            : null;
+        if (earlier)
+            ctx.log(`${fid} ${workflow} already landed on ${UPSTREAM} as ${earlier.sha}, and ${branch} is gone — nothing to push`);
+        else if (devPushes && pr === undefined)
             strayCheck(root, month, fid, branch, resolvedWt);
-        const landed = (pr === undefined ? await landDirect(ctx, root, { workflow, fid, month, branch }) : null) ??
+        const landed = earlier ??
+            (pr === undefined ? await landDirect(ctx, root, { workflow, fid, month, branch }) : null) ??
             (await landPr(ctx, root, {
                 workflow,
                 fid,
@@ -2949,12 +2977,11 @@ async function landVerb(ctx) {
                 issue: str(ctx.flags.issue) || undefined,
                 branch,
                 pr,
-                mergedSha: str(ctx.flags.mergedSha),
+                mergedSha,
             }));
         if (typeof landed === "number")
             return landed;
-        fetchDev(root);
-        const localDev = devPushes ? fastForwardDev(root, landed.sha, ctx.log) : null;
+        const fetched = fetchDev(root).ok;
         // The audit: canonical docs on origin/dev, the landed body clean, the transport recorded.
         const docs = canonicalDocs(root, landed.sha, workflow, month, fid);
         const main = `docs/plans/${month}/${fid}-${workflow}.md`;
@@ -2980,7 +3007,8 @@ async function landVerb(ctx) {
             throw new Stop(EXIT_LANDED_UNVERIFIED, `landed commit ${landed.sha} inherited a CI-suppression token in its body`);
         if (missing.length)
             throw new Stop(EXIT_LANDED_UNVERIFIED, `canonical ${workflow} missing on ${UPSTREAM}: ${missing.join(", ")}`);
-        const notLanded = notOnDev(root, branch);
+        // With an earlier landing the branch is gone, so there is nothing to compare.
+        const notLanded = already !== null ? [] : notOnDev(root, branch);
         if (notLanded.length) {
             const inherited = localDevCopies(root, notLanded, (p) => `${branch}:${p}`);
             throw new Stop(EXIT_LANDED_UNVERIFIED, `${branch} carries work ${UPSTREAM} does not — ${branch} and its worktree kept:\n${notLanded.join("\n")}${unpushedDevCause(root, inherited.length, notLanded.length, "; the close landed without it.")}`);
@@ -2993,7 +3021,9 @@ async function landVerb(ctx) {
         }
         else if (devPushes) {
             try {
-                worktree = { ...removeWorktree(root, fid, branch, ctx.log) };
+                // With the branch and the worktree both gone, only git's worktree entry is left to prune.
+                const doomed = already !== null && !fs.existsSync(resolvedWt) ? undefined : branch;
+                worktree = { ...removeWorktree(root, fid, doomed, ctx.log) };
             }
             catch (err) {
                 // The close landed; a leftover worktree is a human's to remove.
@@ -3005,21 +3035,14 @@ async function landVerb(ctx) {
             fid,
             token: str(ctx.flags.token),
         });
-        if (released.removeFailed)
-            throw new Stop(EXIT_LOCK_LEFT, "Lock removal failed");
-        maybePruneDisk(root, ctx.log);
-        ctx.emit({
-            shape: landed.shape,
-            transport: landed.transport,
-            landedSha: landed.sha,
-            prNumber: landed.prNumber,
-            canonicalRef: UPSTREAM,
+        close = {
+            devPushes,
+            landed,
+            fetched,
             scanResult,
-            pushAttempts: landed.pushAttempts,
-            localDev,
             worktree,
-        });
-        return EXIT.OK;
+            lockLeft: released.removeFailed === true,
+        };
     }
     catch (err) {
         if (!(err instanceof Stop))
@@ -3027,6 +3050,27 @@ async function landVerb(ctx) {
         ctx.log(err.message);
         return err.code;
     }
+    // The landing is verified and the exit code is fixed: the sync only reports.
+    const { devPushes, landed, fetched, scanResult, worktree, lockLeft } = close;
+    const localDev = await syncLocalDev(root, { runtimeDevPushes: devPushes, landed: landed.sha, fetched }, ctx.log);
+    ctx.log(localDev.line);
+    if (lockLeft) {
+        ctx.log("Lock removal failed");
+        return EXIT_LOCK_LEFT;
+    }
+    maybePruneDisk(root, ctx.log);
+    ctx.emit({
+        shape: landed.shape,
+        transport: landed.transport,
+        landedSha: landed.sha,
+        prNumber: landed.prNumber,
+        canonicalRef: UPSTREAM,
+        scanResult,
+        pushAttempts: landed.pushAttempts,
+        localDev,
+        worktree,
+    });
+    return EXIT.OK;
 }
 function anchorStampVerb(ctx) {
     const rel = String(ctx.flags.file);
@@ -3349,6 +3393,7 @@ export const branchesCommand = {
                 skipped: "why the push did not run: open-pr | skip-ci | no-run-commits (an in-place run on dev with nothing new to push) (null otherwise)",
                 prNumber: "the open PR that stopped an abort push (null otherwise)",
                 mergedDev: `--require-ci: ${UPSTREAM} was merged in before the push`,
+                localDev: "local dev after a push of dev, or an attempt at one: {state, reason, line, …}; line is the one-sentence report. null otherwise",
                 commit: "--commit: the marker commit's sha",
                 deduped: "--commit: the marker commit was already made this run (not made again)",
             },
@@ -3482,6 +3527,7 @@ export const branchesCommand = {
                 pushed: "the push ran and succeeded",
                 ref: "the branch pushed",
                 sha: "HEAD pushed",
+                localDev: "always null: force-build pushes a feature branch only",
             },
             exitCodes: {
                 [EXIT_DETACHED]: "no branch checked out",
@@ -3529,10 +3575,10 @@ export const branchesCommand = {
         },
         "sync-dev": {
             summary: "After a merge, fast-forward local dev to origin/dev without checking it out or pushing; frozen install when the main checkout is on dev and moved.",
-            use: "workflow",
+            use: "by-hand",
             flags: [],
# 26 more lines of dist/commands/workflow/branches.js not shown

### .bkit/core/engine/commands/workflow/workflows-close.test.ts
diff --git a/.bkit/core/engine/commands/workflow/workflows-close.test.ts b/.bkit/core/engine/commands/workflow/workflows-close.test.ts
index 253ef389b..dbb7234f8 100644
--- a/.bkit/core/engine/commands/workflow/workflows-close.test.ts
+++ b/.bkit/core/engine/commands/workflow/workflows-close.test.ts
@@ -74,7 +74,20 @@ vi.mock("../../checks/status-holes", async (importOriginal) => {
     },
   };
 });
+/** Makes posting a verb's comment throw when a test sets the flag; otherwise the real one. */
+const commenting = vi.hoisted(() => ({ throwPost: false }));
+vi.mock("./tracker", async (importOriginal) => {
+  const actual = await importOriginal<typeof import("./tracker")>();
+  return {
+    ...actual,
+    postForVerb: (...args: Parameters<typeof actual.postForVerb>) => {
+      if (commenting.throwPost) return Promise.reject(new Error("forced comment failure"));
+      return actual.postForVerb(...args);
+    },
+  };
+});
 afterEach(() => {
+  commenting.throwPost = false;
   removing.onEnter = null;
   holes.throwCheck = false;
   holes.throwRead = false;
@@ -3510,6 +3523,198 @@ describe("bkit workflows close --flush (ship)", () => {
     return { cwd, remote, wt, close };
   }
 
+  it("fast-forwards local dev after ship DONE and ends finalReturn with the line", async () => {
+    const { cwd, remote, wt, close } = shipping(true);
+    const summary = path.join(cwd, ".git", "bkit-outbox", FID, "ship-summary.md");
+    fs.writeFileSync(summary, "# Ship Summary\n\nShipped.\n");
+    const r = await run(wt, [
+      ...close,
+      "--final-return",
+      `--summary-file=${summary}`,
+      "--line=After the summary.",
+    ]);
+    expect(r.code, r.err).toBe(0);
+    const tip = git(remote, "rev-parse", "dev");
+    expect(git(cwd, "rev-parse", "dev")).toBe(tip);
+    expect(r.json.localDev).toMatchObject({ state: "fast-forwarded", to: tip, installed: true });
+    const text = String(r.json.finalReturn);
+    const line = `Local dev: synced to origin/dev (${tip.slice(0, 7)})`;
+    expect(text).toContain(line);
+    expect(text.indexOf(line)).toBeGreaterThan(text.indexOf("After the summary."));
+    expect(text.indexOf(line)).toBeLessThan(text.indexOf("## Suggested Replies"));
+  });
+
+  it("a blocked local dev sync still exits 0", async () => {
+    const { cwd, remote, wt, close } = shipping(true);
+    // `dev` checked out in another worktree: the sync cannot move it.
+    git(cwd, "checkout", "-q", "-b", "elsewhere");
+    git(cwd, "worktree", "add", "-q", path.join(cwd, ".worktrees", "holds-dev"), "dev");
+    const before = git(cwd, "rev-parse", "dev");
+    const r = await run(wt, close);
+    expect(r.code, r.err).toBe(0);
+    expect(r.json.landed).toMatchObject({ ref: "dev", via: "head-push" });
+    expect(r.json.localDev).toMatchObject({ state: "blocked", reason: "occupied" });
+    expect(git(cwd, "rev-parse", "dev")).toBe(before);
+    expect(git(remote, "show", `dev:${REL}/status.jsonl`)).toContain('"workflow-done"');
+  });
+
+  it("a failed frozen install after the fast-forward exits 0 and names the re-run", async () => {
+    const { cwd, remote, wt, close } = shipping(true);
+    const bin = fs.realpathSync(fs.mkdtempSync(path.join(os.tmpdir(), "bkit-workflows-pnpm-")));
+    dirs.push(bin);
+    const gateRunner = path.resolve(__dirname, "../../../../../tests/fixtures/gates/pnpm.cjs");
+    // Only the main checkout's install fails; every other call runs as usual.
+    fs.writeFileSync(
+      path.join(bin, "pnpm"),
+      `#!/bin/sh\nif [ "$1" = install ] && [ "$(pwd -P)" = "${cwd}" ]; then exit 1; fi\nexec "${gateRunner}" "$@"\n`,
+      { mode: 0o755 },
+    );
+    const r = await withGhOnPath(bin, () => run(wt, close));
+    expect(r.code, r.err).toBe(0);
+    expect(r.json.localDev).toMatchObject({ state: "fast-forwarded", installed: false });
+    expect(r.json.localDev.line).toContain("the dependency install failed");
+    expect(r.json.localDev.line).toContain("--frozen-lockfile");
+    expect(git(cwd, "rev-parse", "dev")).toBe(git(remote, "rev-parse", "dev"));
+  });
+
+  it("the ship close posts its comment before the local dev install runs", async () => {
+    const { cwd, wt, close } = shipping(true);
+    const summary = path.join(cwd, ".git", "bkit-outbox", FID, "ship-summary.md");
+    fs.writeFileSync(summary, "# Ship Summary\n\nShipped.\n");
+    const tracked = { ...gatePackage, bkit: { tracker: { default: "github" } } };
+    write(cwd, "package.json", JSON.stringify(tracked));
+    const gateRunner = path.resolve(__dirname, "../../../../../tests/fixtures/gates/pnpm.cjs");
+    // One log for both tools: each comment write by gh, and the main checkout's install.
+    const gh = ghScript((bin) => [
+      `  "api "*) case "$*" in *"/comments --method POST"*) cat >/dev/null; echo comment >> "${bin}/order"; echo '{"id":1,"html_url":"https://github.com/o/r/issues/12"}' ;; *) echo '[]' ;; esac ;;`,
+    ]);
+    const order = path.join(gh.bin, "order");
+    fs.writeFileSync(
+      path.join(gh.bin, "pnpm"),
+      `#!/bin/sh\nif [ "$1" = install ] && [ "$(pwd -P)" = "${cwd}" ]; then echo install >> "${order}"; exit 0; fi\nexec "${gateRunner}" "$@"\n`,
+      { mode: 0o755 },
+    );
+
+    const r = await withGhOnPath(gh.bin, () =>
+      run(wt, [
+        ...close,
+        "--number=11",
+        "--title=Close Workflow",
+        "--post",
+        "--final-return",
+        `--summary-file=${summary}`,
+      ]),
+    );
+
+    expect(r.code, r.err).toBe(0);
+    expect(r.json.localDev).toMatchObject({ state: "fast-forwarded", installed: true });
+    expect(fs.readFileSync(order, "utf-8").trim().split("\n")).toEqual(["comment", "install"]);
+    expect(String(r.json.finalReturn)).toContain("Local dev: synced to origin/dev");
+  });
+
+  /**
+   * A `pnpm` in `bin` that appends to `bin/order`, at the main checkout's install, whether the
+   * worktree and the lock exist then; every other call runs as usual.
+   */
+  function installProbe(cwd: string, wt: string, bin: string) {
+    const order = path.join(bin, "order");
+    const gateRunner = path.resolve(__dirname, "../../../../../tests/fixtures/gates/pnpm.cjs");
+    fs.writeFileSync(
+      path.join(bin, "pnpm"),
+      `#!/bin/sh\nif [ "$1" = install ] && [ "$(pwd -P)" = "${cwd}" ]; then ${presence("install", cwd, wt, order)}; exit 0; fi\nexec "${gateRunner}" "$@"\n`,
+      { mode: 0o755 },
+    );
+    return () => fs.readFileSync(order, "utf-8").trim().split("\n");
+  }
+
+  /**
+   * Shell that appends `{label} worktree={yes|no} lock={yes|no}` to `file`. The worktree counts by
+   * its `.git` file: a file written below a removed worktree brings the folder back.
+   */
+  function presence(label: string, cwd: string, wt: string, file: string) {
+    const lockFile = path.join(cwd, REL, ".lock");
+    return `w=no; [ -f "${wt}/.git" ] && w=yes; l=no; [ -f "${lockFile}" ] && l=yes; echo "${label} worktree=$w lock=$l" >> "${file}"`;
+  }
+
+  async function shipLock(cwd: string): Promise<string> {
+    const lock = await run(cwd, [
+      "locks",
+      "acquire",
+      "--kind=workflow",
+      "--workflow=ship",
+      `--fid=${FID}`,
+    ]);
+    expect(lock.code, lock.err).toBe(0);
+    return String(lock.json.token);
+  }
+
+  it("the ship close removes the worktree and releases the lock after the local dev install", async () => {
+    const { cwd, wt, close } = shipping(true);
+    const token = await shipLock(cwd);
+    const { bin } = ghScript(() => []);
+    const order = installProbe(cwd, wt, bin);
+
+    const r = await withGhOnPath(bin, () => run(wt, [...close, `--token=${token}`]));
+
+    expect(r.code, r.err).toBe(0);
+    expect(order()).toEqual(["install worktree=yes lock=yes"]);
+    expect(r.json.worktree).toMatchObject({ removed: true, branchDeleted: true });
+    expect(fs.existsSync(wt)).toBe(false);
+    expect(git(cwd, "branch", "--list", `feat/${FID}`)).toBe("");
+    expect(fs.existsSync(path.join(cwd, REL, ".lock"))).toBe(false);
+  });
+
+  it("a ship close whose comment step fails still removes the worktree and the lock after the sync", async () => {
+    const { cwd, wt, close } = shipping(true);
+    const token = await shipLock(cwd);
+    const { bin } = ghScript(() => []);
+    const order = installProbe(cwd, wt, bin);
+    commenting.throwPost = true;
+    // As in an installed repo, the comment's body file under `tmp/` leaves the worktree clean.
+    fs.appendFileSync(path.join(cwd, ".git", "info", "exclude"), "tmp/\n");
+
+    // The comment step's own error may end the command or become its exit code.
+    const failure = await withGhOnPath(bin, () =>
+      run(wt, [...close, `--token=${token}`, "--number=11", "--title=Close Workflow", "--post"]),
+    ).then(
+      (r) => r.err,
+      (err: unknown) => String(err),
+    );
+
+    expect(failure).toContain("forced comment failure");
+    expect(order()).toEqual(["install worktree=yes lock=yes"]);
+    expect(fs.existsSync(wt)).toBe(false);
+    expect(git(cwd, "branch", "--list", `feat/${FID}`)).toBe("");
+    expect(fs.existsSync(path.join(cwd, REL, ".lock"))).toBe(false);
+  });
+
+  it("the ship close's comment file outlives the worktree", async () => {
+    const { wt, close } = shipping(true);
+    const r = await run(wt, [...close, "--number=11", "--title=Close Workflow"]);
+    expect(r.code, r.err).toBe(0);
+    expect(fs.existsSync(wt)).toBe(false);
+    expect(fs.readFileSync(String(r.json.commentFile), "utf-8")).toBe(r.json.comment);
+  });
+
+  it("starts the detached min disk clean-up after the close", async () => {
+    const { cwd, wt, close } = shipping(true);
+    write(cwd, "scripts/cleanup/bkit-disk-prune.mjs", "export default [];\n");
+    const cache = fs.realpathSync(fs.mkdtempSync(path.join(os.tmpdir(), "bkit-workflows-cache-")));
+    dirs.push(cache);
+    vi.stubEnv("CI", "");
+    vi.stubEnv("CLAUDE_CODE_REMOTE", "");
+    vi.stubEnv("CURSOR_REMOTE_AGENT", "");
+    vi.stubEnv("XDG_CACHE_HOME", cache);
+    vi.stubEnv("XDG_CONFIG_HOME", path.join(cache, "config"));
+    const r = await run(wt, close);
+    expect(r.code, r.err).toBe(0);
+    expect(r.err).toContain("disk prune");
+    const stamps = fs
+      .readdirSync(path.join(cache, "bkit"))
+      .filter((n) => /^disk-prune-min-.*\.stamp$/.test(n));
+    expect(stamps.length).toBeGreaterThanOrEqual(1);
+  });
+
   it("preserves newer feature work when closing an already merged PR", async () => {
     const { cwd, remote, wt, close } = shipping(true);
     write(wt, "new-fix.ts", "export const fix = true;\n");
@@ -3647,7 +3852,9 @@ describe("bkit workflows close --flush (ship)", () => {
     const landed = git(remote, "show", `dev:${REL}/status.jsonl`);
     expect(landed).toContain('"workflow-done"');
     expect(landed).toContain('"ship-close-workflow"');
-    expect(git(cwd, "rev-parse", "HEAD")).toBe(head);
+    // The main checkout is on dev: it follows origin/dev by that one commit.
+    expect(git(cwd, "rev-parse", "HEAD")).toBe(git(remote, "rev-parse", "dev"));
+    expect(git(cwd, "rev-parse", "HEAD^")).toBe(head);
     expect(r.json.landed).toEqual({ ref: "dev", via: "head-push" });
     expect(r.json.worktree).toMatchObject({ removed: true, branchDeleted: true });
     expect(fs.existsSync(wt)).toBe(false);
@@ -3774,6 +3981,57 @@ describe("bkit workflows close --flush (ship)", () => {
       expect(gh.calls().filter((c) => c.includes(`--match-head-commit ${pushed}`))).toHaveLength(1);
     });
 
+    it("an unmerged close PR reports localDev pending and fetches nothing", async () => {
+      const { cwd, wt, close, bin } = refusedDev("none");
+      const realGit = spawnSync("sh", ["-c", "command -v git"], {
+        encoding: "utf-8",
+      }).stdout.trim();
+      const calls = path.join(bin, "git-calls");
+      fs.writeFileSync(
+        path.join(bin, "git"),
+        `#!/bin/sh\necho "$*" >> "${calls}"\nexec "${realGit}" "$@"\n`,
+        { mode: 0o755 },
+      );
+      const before = git(cwd, "rev-parse", "dev");
+      const r = await withGh(bin, () => run(wt, close));
+      expect(r.code, r.err).toBe(0);
+      expect(r.json.localDev).toMatchObject({ state: "pending", reason: "close-pr-open" });
+      expect(r.json.localDev.line).toContain("landing pending on close PR #9");
+      const made = fs.readFileSync(calls, "utf-8").split("\n");
+      const published = made.findIndex((c) => c.includes(`HEAD:refs/heads/ship-close/${FID}`));
+      expect(published).toBeGreaterThanOrEqual(0);
+      expect(made.slice(published + 1).filter((c) => /\bfetch\b.*\bdev\b/.test(c))).toEqual([]);
+      expect(git(cwd, "rev-parse", "dev")).toBe(before);
+    });
+
+    it("a ship close whose PR stays open holds the lock until its comment is posted and keeps the worktree and branch", async () => {
+      const { cwd, wt, close, bin } = refusedDev("none");
+      const token = await shipLock(cwd);
+      const tracked = { ...gatePackage, bkit: { tracker: { default: "github" } } };
+      write(cwd, "package.json", JSON.stringify(tracked));
+      // In front of the PR stub: the comment calls are answered here, all others by the stub.
+      const order = path.join(bin, "order");
+      fs.renameSync(path.join(bin, "gh"), path.join(bin, "gh-pr"));
+      fs.writeFileSync(
+        path.join(bin, "gh"),
+        `#!/bin/sh\nif [ "$1" = api ]; then case "$*" in *"/comments --method POST"*) cat >/dev/null; ${presence("comment", cwd, wt, order)}; echo '{"id":1,"html_url":"https://github.com/o/r/issues/12"}' ;; *) echo '[]' ;; esac; exit 0; fi\nexec "${bin}/gh-pr" "$@"\n`,
+        { mode: 0o755 },
+      );
+
+      const r = await withGh(bin, () =>
+        run(wt, [...close, `--token=${token}`, "--number=11", "--title=Close Workflow", "--post"]),
+      );
+
+      expect(r.code, r.err).toBe(0);
+      expect(r.json.landed).toEqual({ ref: `ship-close/${FID}`, via: "close-pr-open" });
+      expect(fs.readFileSync(order, "utf-8").trim().split("\n")).toEqual([
+        "comment worktree=yes lock=yes",
+      ]);
+      expect(fs.existsSync(wt)).toBe(true);
+      expect(git(cwd, "branch", "--list", `feat/${FID}`)).not.toBe("");
+      expect(fs.existsSync(path.join(cwd, REL, ".lock"))).toBe(false);
+    });
+
     it("closePr refuses when the PR base is unknown", async () => {
       const { wt, close, bin, calls } = refusedDev("none");
       const r = await withGh(bin, () => run(wt, close));

### dist/commands/workflow/ledgers.js
diff --git a/dist/commands/workflow/ledgers.js b/dist/commands/workflow/ledgers.js
index 7868c09d9..10b443af7 100644
--- a/dist/commands/workflow/ledgers.js
+++ b/dist/commands/workflow/ledgers.js
@@ -16,7 +16,8 @@ import * as path from "node:path";
 import { readBkitVersion } from "../../install/version-file.js";
 import { DECISION_STEP, isDecisionStep, LAST_DECISION_STEP } from "../../shared/decision-order.js";
 import { readBkitConfig } from "../../shared/settings.js";
-import { APPEND_LEDGERS, COMPOSITE_KEY_KINDS, SCHEMA, SEARCH_KEEP, UNJUSTIFIED_REASON, compareTs, cutNotice, gitEnv, normalize, parse, queryLedger, resolvedRowKey, mintTs, resolveRepoSlug, decidedByWriter, defaultStatus, validate, withLineage, writerProblem, } from "../../ledgers/telemetry.js";
+import { TIMEOUTS } from "../../shared/timeouts.js";
+import { APPEND_LEDGERS, COMPOSITE_KEY_KINDS, SCHEMA, SEARCH_KEEP, UNJUSTIFIED_REASON, compareTs, cutNotice, gitCallEnv, gitEnv, normalize, parse, queryLedger, resolvedRowKey, mintTs, resolveRepoSlug, decidedByWriter, defaultStatus, validate, withLineage, writerProblem, } from "../../ledgers/telemetry.js";
 import { COMPACT_LEDGERS, compactLedgers } from "../../ledgers/compact.js";
 import { CORRECTION_REJECTED_ROW, CORRECTION_SUCCEEDED_ROW, DECISION_LEDGER_APPEND_ROW, actionHash, appendHeld, appendLine, correctionScope, ledgerEffect, ledgerIntent, ledgerOperation, ledgerOperationsFile, pendingLedgerIntentsFor, recordLedgerIntent, recordLedgerOperation, statusTimestamp, withTargetLock, writePrepared, } from "../../ledgers/status.js";
 import { CommandError, CorrectionExhausted, EXIT, INVOCATION_FLAG, invocationDir, isIgnoredPath, isSharedBranch, NoWriteRejection, parseJson, UncertainEffect, wholeNumber, } from "../lib.js";
@@ -91,7 +92,7 @@ export function gitRaw(cwd, args, env = {}, input) {
     const res = spawnSync("git", args, {
         cwd,
         encoding: "utf-8",
-        env: { ...gitEnv(), ...env },
+        env: gitCallEnv(args, { ...gitEnv(), ...env }),
         maxBuffer: 1 << 28,
         ...(input === undefined ? {} : { input }),
     });
@@ -564,11 +565,203 @@ function restageLedger(top, rel) {
         return;
     gitRaw(top, ["update-index", "--cacheinfo", `100644,${blob.stdout.trim()},${rel}`]);
 }
+/** How often a commit looks whether another git process dropped `index.lock`. */
+const INDEX_LOCK_RETRY_MS = 100;
+const STOP_SIGNALS = ["SIGHUP", "SIGINT", "SIGTERM"];
+/**
+ * Hold back a hangup, interrupt or terminate signal while work blocks the event
+ * loop, until the returned function has been called after that work. A signal that
+ * arrived runs `cleanup` first and then ends the process as it would have.
+ */
+export function holdStopSignals(cleanup) {
+    const unlisten = () => {
+        for (const sig of STOP_SIGNALS)
+            process.removeListener(sig, onSignal);
+    };
+    const onSignal = (sig) => {
+        cleanup?.();
+        unlisten();
+        // With no other listener, the signal ends the process as it would have.
+        if (process.listenerCount(sig) === 0)
+            process.kill(process.pid, sig);
+    };
+    for (const sig of STOP_SIGNALS)
+        process.on(sig, onSignal);
+    // A signal that arrives while the work blocks is delivered on a later turn of the
+    // event loop, so the listeners stay until that turn has passed.
+    return () => {
+        setImmediate(() => setImmediate(unlisten));
+    };
+}
+/**
+ * Create the checkout's own `index.lock`, so that no other git process (a merge,
+ * a fast-forward, a commit) moves this checkout until `release`. A lock somebody
+ * else holds is waited for up to `OWN_COMMIT_INDEX_LOCK_WAIT_S` seconds and never
+ * removed. A hangup, interrupt or terminate signal removes this lock before it
+ * ends the process.
+ */
+function lockIndex(top) {
+    const res = gitRaw(top, ["rev-parse", "--git-path", "index.lock"]);
+    if (res.status !== 0)
+        return { ok: false, error: `'git rev-parse' failed: ${res.stderr}` };
+    const file = path.resolve(top, res.stdout.trim());
+    let held = false;
+    const drop = () => {
+        if (held)
+            fs.rmSync(file, { force: true });
+        held = false;
+    };
+    const letSignalsPass = holdStopSignals(drop);
+    const release = () => {
+        drop();
+        letSignalsPass();
+    };
+    const until = Date.now() + TIMEOUTS.OWN_COMMIT_INDEX_LOCK_WAIT_S * 1000;
+    for (;;) {
+        try {
+            fs.closeSync(fs.openSync(file, "wx"));
+            held = true;
+            return { ok: true, release };
+        }
+        catch (err) {
+            const busy = err instanceof Error && "code" in err && err.code === "EEXIST";
+            if (!busy || Date.now() >= until) {
+                release();
+                const why = busy
+                    ? `another git process holds ${file} — nothing committed; let it finish, then re-run (if no git process is running, delete the file yourself)`
+                    : `could not create ${file}: ${err instanceof Error ? err.message : String(err)}`;
+                return { ok: false, error: why };
+            }
+            Atomics.wait(new Int32Array(new SharedArrayBuffer(4)), 0, 0, INDEX_LOCK_RETRY_MS);
+        }
+    }
+}
+/** How many times a commit is built while other commits keep moving HEAD under it. */
+const OWN_COMMIT_ATTEMPTS = 3;
+/** The commit `rev` names, or null when there is none. */
+function commitAt(top, rev) {
+    const res = gitRaw(top, ["rev-parse", "-q", "--verify", `${rev}^{commit}`]);
+    return res.status === 0 ? res.stdout.trim() : null;
+}
+/** The parents of commit `sha`, in order. */
+function parentsOf(top, sha) {
+    return gitRaw(top, ["rev-list", "--parents", "-n", "1", sha]).stdout.trim().split(" ").slice(1);
+}
+/**
+ * What HEAD named before it moved to `sha`, from the reflog of its branch (or of a
+ * detached HEAD); null when the reflog does not tell.
+ */
+function headBefore(top, sha) {
+    const ref = gitRaw(top, ["symbolic-ref", "-q", "HEAD"]).stdout.trim() || "HEAD";
+    return commitAt(top, `${ref}@{0}`) === sha ? commitAt(top, `${ref}@{1}`) : null;
+}
+/**
+ * Commit through the temporary index in `env`: HEAD, plus the plain files named in
+ * `list` and the ledger texts of `set`. The caller holds the checkout's
+ * `index.lock`. Neither a `git commit` that already wrote its index nor a
+ * `MERGE_HEAD` needs that lock, so the finished commit must have the commit that
+ * was read as its only parent. Otherwise it is taken back by compare-and-swap,
+ * then built again, or refused when a merge added a parent.
+ * `sha` is the run's commit when git committed, else empty.
+ */
+function commitFromHead(top, set, list, env, tail, o) {
+    for (let attempt = 1; attempt <= OWN_COMMIT_ATTEMPTS; attempt++) {
+        // git would give this commit a merge's parent or a cherry-pick's author, and
+        // drop that state.
+        const busy = [
+            ["MERGE_HEAD", "merge"],
+            ["CHERRY_PICK_HEAD", "cherry-pick"],
+        ].find(([ref]) => commitAt(top, ref) !== null);
+        if (busy !== undefined) {
+            return {
+                ok: false,
+                error: `a ${busy[1]} is in progress in this checkout — nothing committed; finish or abort it, then re-run`,
+            };
+        }
+        const base = commitAt(top, "HEAD");
+        const read = gitRaw(top, ["read-tree", base ?? "--empty"], env);
+        if (read.status !== 0)
+            return { ok: false, error: `'git read-tree' failed: ${read.stderr}` };
+        if (set.plain.length > 0) {
+            const add = gitRaw(top, ["add", `--pathspec-from-file=${list}`, "--pathspec-file-nul"], env);
+            if (add.status !== 0)
+                return { ok: false, error: `'git add' failed: ${add.stderr}` };
+        }
+        for (const l of set.ledgers) {
+            // `ownSet` built the text on the HEAD of its own time; HEAD may have moved since.
+            const onBase = base === null ? null : gitRaw(top, ["show", `${base}:${l.path}`]);
+            if (onBase?.status === 0 && !l.text.startsWith(onBase.stdout)) {
+                return {
+                    ok: false,
+                    error: `${l.path} changed on HEAD after the run's rows were read — nothing committed; re-run`,
+                };
+            }
+            const blob = gitRaw(top, ["hash-object", "-w", "--stdin"], env, l.text);
+            const upd = gitRaw(top, ["update-index", "--add", "--cacheinfo", `100644,${blob.stdout.trim()},${l.path}`], env);
+            if (blob.status !== 0 || upd.status !== 0) {
+                return { ok: false, error: `'git update-index' failed: ${upd.stderr || blob.stderr}` };
+            }
+        }
+        if (o.skipIfEmpty === true && gitRaw(top, ["diff", "--cached", "--quiet"], env).status === 0)
+            return { ok: true, sha: null };
+        const made = gitRaw(top, ["commit", ...(o.allowEmpty === true ? ["--allow-empty"] : []), ...tail], env);
+        if (made.status !== 0)
+            return { made, sha: "" };
+        // HEAD may already hold a later commit, so take the run's own from git's summary line.
+        const summary = /^\[.*? ([0-9a-f]{4,64})\] /m.exec(made.stdout)?.[1];
+        const sha = summary === undefined ? null : commitAt(top, summary);
+        if (sha === null) {
+            return {
+                ok: false,
+                error: `git committed, but its output names no commit, so its parent is unchecked — see 'git log': ${made.stdout.trim()}`,
+            };
+        }
+        const parents = parentsOf(top, sha);
+        if (parents.join(" ") === (base ?? ""))
+            return { made, sha };
+        // git drops the old HEAD from a merge's parents when it is an ancestor of the merged commit.
+        // A ref written without a reflog entry makes the reflog name an older commit, so
+        // its answer counts only when it is a parent or the commit that was read.
+        const logged = headBefore(top, sha);
+        const was = logged !== null && (parents.includes(logged) || logged === base)
+            ? logged
+            : (parents[0] ?? null);
+        const merged = parents.filter((p) => p !== was);
+        const undo = gitRaw(top, was === null
+            ? ["update-ref", "-d", "HEAD", sha]
+            : ["update-ref", "-m", "bkit: take back a commit with wrong parents", "HEAD", was, sha]);
+        if (undo.status !== 0) {
+            const kept = `it could not be taken back (${undo.stderr}) and nothing else was changed`;
+            return {
+                ok: false,
+                error: merged.length > 0
+                    ? `commit ${sha} is a merge commit without the files of ${merged.join(" and ")}, so git counts them as merged; ${kept} — ${merged
+                        .map((m) => `list what is missing with 'git diff --stat ${was ?? ""}...${m}' and restore it with 'git checkout ${m} -- <path>'`)
+                        .join("; ")}`
+                    : `commit ${sha} was built from ${base ?? "no commit"}, but git put it on ${was ?? "no commit"}, so it may delete files that commit holds; ${kept} — list what it changed with 'git diff --stat ${was ?? ""} ${sha}' and restore what it removed with 'git checkout ${was ?? ""} -- <path>'`,
+            };
+        }
+        // git removed MERGE_HEAD with the commit, so only its owner can start the merge again.
+        if (merged.length > 0) {
+            return {
+                ok: false,
+                error: `a merge started while the commit was being made and turned it into a merge commit without the merged files — it was taken back, nothing committed; run your merge of ${merged.join(" and ")} again, then re-run`,
+            };
+        }
+    }
+    return {
+        ok: false,
+        error: `HEAD moved ${OWN_COMMIT_ATTEMPTS} times while the commit was being made — nothing committed; let the other commits finish, then re-run`,
+    };
+}
 /**
  * Commit `set` and nothing else: foreign index entries stay staged and foreign
- * files stay out. Plain files go through a pathspec commit; ledger rows, or an
- * empty set, go through a temporary index read from HEAD. With `skipIfEmpty`, no
- * change against HEAD makes no commit (`sha` null). The caller records the SHA.
+ * files stay out. Plain files go through a pathspec commit, for which git itself
+ * holds this checkout's `index.lock`; ledger rows, or an empty set, go through a
+ * temporary index read from HEAD while the lock is held here. A commit whose only
+ * parent is not the commit its files were read from is taken back, or reported
+ * when git refuses that. With `skipIfEmpty`, no change against HEAD makes no commit
+ * (`sha` null). The caller records the SHA.
  */
 export function commitOwnSet(cwd, set, message, o = {}) {
     const top = topOf(cwd);
@@ -587,6 +780,7 @@ export function commitOwnSet(cwd, set, message, o = {}) {
         const stagedBefore = new Set(nulList(gitRaw(top, ["diff", "--cached", "--name-only", "-z"]).stdout));
         const tail = ["-m", message];
         let made;
+        let sha = null;
         if (set.ledgers.length === 0 && set.plain.length > 0) {
             const add = gitRaw(top, ["add", `--pathspec-from-file=${list}`, "--pathspec-file-nul"]);
             if (add.status !== 0)
@@ -603,27 +797,21 @@ export function commitOwnSet(cwd, set, message, o = {}) {
             ]);
         }
         else {
-            const env = { GIT_INDEX_FILE: path.join(tmp, "index") };
-            if (gitRaw(top, ["rev-parse", "-q", "--verify", "HEAD"]).status === 0) {
-                const read = gitRaw(top, ["read-tree", "HEAD"], env);
-                if (read.status !== 0)
-                    return { ok: false, error: `'git read-tree' failed: ${read.stderr}` };
+            // git takes this lock itself for a pathspec commit; a temporary index needs it taken here.
+            const lock = lockIndex(top);
+            if (!lock.ok)
+                return lock;
+            let from;
+            try {
+                const env = { GIT_INDEX_FILE: path.join(tmp, "index") };
+                from = commitFromHead(top, set, list, env, tail, o);
             }
-            if (set.plain.length > 0) {
-                const add = gitRaw(top, ["add", `--pathspec-from-file=${list}`, "--pathspec-file-nul"], env);
-                if (add.status !== 0)
-                    return { ok: false, error: `'git add' failed: ${add.stderr}` };
+            finally {
+                lock.release();
             }
-            for (const l of set.ledgers) {
-                const blob = gitRaw(top, ["hash-object", "-w", "--stdin"], env, l.text);
-                const upd = gitRaw(top, ["update-index", "--add", "--cacheinfo", `100644,${blob.stdout.trim()},${l.path}`], env);
-                if (blob.status !== 0 || upd.status !== 0) {
-                    return { ok: false, error: `'git update-index' failed: ${upd.stderr || blob.stderr}` };
-                }
-            }
-            if (o.skipIfEmpty === true && gitRaw(top, ["diff", "--cached", "--quiet"], env).status === 0)
-                return { ok: true, sha: null };
-            made = gitRaw(top, ["commit", ...(o.allowEmpty === true ? ["--allow-empty"] : []), ...tail], env);
+            if ("ok" in from)
+                return from;
+            ({ made, sha } = from);
             if (made.status === 0 && all.length > 0) {
                 // The real index still holds the pre-commit entries; bring the run's own
                 // (unstaged-by-anyone-else) paths level with the new HEAD.
@@ -646,7 +834,7 @@ export function commitOwnSet(cwd, set, message, o = {}) {
                 gitRaw(top, ["reset", "-q", `--pathspec-from-file=${list}`, "--pathspec-file-nul"]);
             return { ok: false, error: made.stderr || made.stdout.trim() };
         }
-        return { ok: true, sha: gitRaw(top, ["rev-parse", "HEAD"]).stdout.trim() };
+        return { ok: true, sha: sha ?? gitRaw(top, ["rev-parse", "HEAD"]).stdout.trim() };
     }
     finally {
         fs.rmSync(tmp, { recursive: true, force: true });

### .bkit/core/engine/commands/workflow/branches-sync.test.ts
diff --git a/.bkit/core/engine/commands/workflow/branches-sync.test.ts b/.bkit/core/engine/commands/workflow/branches-sync.test.ts
index 3aa8770f1..501517a08 100644
--- a/.bkit/core/engine/commands/workflow/branches-sync.test.ts
+++ b/.bkit/core/engine/commands/workflow/branches-sync.test.ts
@@ -32,6 +32,7 @@ import {
   EMBED_REBUILD,
   record,
   BASE_HASHES,
+  REPO_ROOT,
 } from "../../../../../vitest.branches-fixture";
 
 useGateRunner();
@@ -1383,7 +1384,11 @@ describe("branches sync-dev", { timeout: GIT_TIMEOUT }, () => {
     const { origin, clone } = shipped("sync-ff");
     const r = await run(clone, ["sync-dev"]);
     expect(r.code).toBe(0);
-    expect(r.json).toEqual({ devLocal: "fast-forwarded", branch: "feat/1-x", installed: null });
+    expect(r.json).toEqual({
+      localDev: expect.objectContaining({ state: "fast-forwarded" }),
+      branch: "feat/1-x",
+      installed: null,
+    });
     expect(sha(clone, "dev")).toBe(git(origin, "rev-parse", "dev").out);
     expect(currentBranchOf(clone)).toBe("feat/1-x");
   });
@@ -1415,10 +1420,18 @@ describe("branches sync-dev", { timeout: GIT_TIMEOUT }, () => {
     const env = { PATH: withBin(stubBin({ [PACKAGE_RUNNER]: "exit 0" })) };
     const r = await run(clone, ["sync-dev"], env);
     expect(r.code).toBe(0);
-    expect(r.json).toEqual({ devLocal: "fast-forwarded", branch: "dev", installed: true });
+    expect(r.json).toEqual({
+      localDev: expect.objectContaining({ state: "fast-forwarded" }),
+      branch: "dev",
+      installed: true,
+    });
     expect(sha(clone)).toBe(git(origin, "rev-parse", "dev").out);
     const again = await run(clone, ["sync-dev"], env);
-    expect(again.json).toEqual({ devLocal: "current", branch: "dev", installed: null });
+    expect(again.json).toEqual({
+      localDev: expect.objectContaining({ state: "equal" }),
+      branch: "dev",
+      installed: null,
+    });
   });
 
   it("a failed install stops ship (16)", async () => {
@@ -1429,11 +1442,11 @@ describe("branches sync-dev", { timeout: GIT_TIMEOUT }, () => {
       PATH: withBin(stubBin({ [PACKAGE_RUNNER]: "exit 1" })),
     });
     expect(r.code).toBe(16);
-    expect(r.json).toMatchObject({ devLocal: "fast-forwarded", installed: false });
+    expect(r.json).toMatchObject({ localDev: { state: "fast-forwarded" }, installed: false });
     expect(r.err).toContain("dependency install failed");
   });
 
-  it("lists local-only dev commits with the command to publish them, and pushes nothing", async () => {
+  it("names the command that shows local-only dev commits, and pushes nothing", async () => {
     const { origin, clone } = shipped("sync-ahead");
     git(clone, "checkout", "-q", "dev");
     commit(clone, { "src.txt": "local code\n" }, "feat: local code");
@@ -1442,9 +1455,9 @@ describe("branches sync-dev", { timeout: GIT_TIMEOUT }, () => {
     const remoteBefore = git(origin, "rev-parse", "dev").out;
     const r = await run(clone, ["sync-dev"]);
     expect(r.code).toBe(0);
-    expect(r.json).toMatchObject({ devLocal: "skipped" });
-    expect(r.err).toContain("feat: local code");
-    expect(r.err).toContain("git pull --rebase origin dev && git push origin dev");
+    expect(r.json).toMatchObject({ localDev: { state: "divergent", ahead: 1, behind: 1 } });
+    expect(r.err).toContain("git log --oneline origin/dev..dev");
+    expect(r.err).not.toContain("git pull --rebase");
     expect(git(origin, "rev-parse", "dev").out).toBe(remoteBefore);
     expect(sha(clone, "dev")).toBe(local);
   });
@@ -1453,7 +1466,7 @@ describe("branches sync-dev", { timeout: GIT_TIMEOUT }, () => {
     const { origin, clone } = shipped("sync-narrow");
     git(clone, "config", "remote.origin.fetch", "+refs/heads/main:refs/remotes/origin/main");
     const r = await run(clone, ["sync-dev"]);
-    expect(r.json).toMatchObject({ devLocal: "fast-forwarded" });
+    expect(r.json).toMatchObject({ localDev: { state: "fast-forwarded" } });
     expect(sha(clone, "dev")).toBe(git(origin, "rev-parse", "dev").out);
   });
 
@@ -1462,6 +1475,40 @@ describe("branches sync-dev", { timeout: GIT_TIMEOUT }, () => {
     git(clone, "remote", "set-url", "origin", path.join(tmp("gone"), "missing"));
     expect((await run(clone, ["sync-dev"])).code).toBe(10);
   });
+
+  it("emits localDev and keeps exit 16 when the install fails", async () => {
+    const { origin, clone } = shipped("sync-localdev-install-fail");
+    git(clone, "checkout", "-q", "dev");
+    write(clone, "package.json", "{}\n");
+    const r = await run(clone, ["sync-dev"], {
+      PATH: withBin(stubBin({ [PACKAGE_RUNNER]: "exit 1" })),
+    });
+    expect(r.code).toBe(16);
+    expect(r.json).toMatchObject({
+      localDev: { state: "fast-forwarded", installed: false, target: sha(origin, "dev") },
+      branch: "dev",
+      installed: false,
+    });
+    expect(r.json).not.toHaveProperty("devLocal");
+    expect(r.json).toHaveProperty(
+      "localDev.line",
+      expect.stringContaining("the dependency install failed"),
+    );
+  });
+
+  it("ahead: reports the counts and no git pull --rebase advice", async () => {
+    const { origin, clone } = withOrigin("sync-localdev-ahead");
+    commit(clone, { "src.txt": "local code\n" }, "feat: local code");
+    const local = sha(clone, "dev");
+    const r = await run(clone, ["sync-dev"]);
+    expect(r.code, r.err).toBe(0);
+    expect(r.err).not.toContain("git pull --rebase");
+    expect(JSON.stringify(r.json)).not.toContain("git pull --rebase");
+    expect(r.json).toMatchObject({ localDev: { state: "ahead", ahead: 1, behind: 0 } });
+    expect(r.json).toHaveProperty("localDev.line", expect.stringContaining("1 ahead"));
+    expect(sha(clone, "dev")).toBe(local);
+    expect(git(origin, "rev-parse", "dev").out).not.toBe(local);
+  });
 });
 
 const currentBranchOf = (cwd: string) => git(cwd, "branch", "--show-current").out;
@@ -1641,7 +1688,7 @@ describe("branches land", { timeout: GIT_TIMEOUT }, () => {
       canonicalRef: "origin/dev",
       scanResult: "clean",
       pushAttempts: 1,
-      localDev: "fast-forwarded",
+      localDev: { state: "fast-forwarded" },
     });
     expect(git(remote, "log", "-1", "--format=%s", "dev").out).toBe(DONE);
     expect(git(remote, "show", `dev:docs/plans/${M}/${FID}-design.md`).out).toBe("# design");
@@ -1651,10 +1698,124 @@ describe("branches land", { timeout: GIT_TIMEOUT }, () => {
       '"type":"close-transport"',
     );
     expect(r.err).toContain("close-transport row not written");
+    expect(r.err).toContain("Local dev:");
     expect(fs.existsSync(path.join(repo, ".worktrees", `_land-${FID}`))).toBe(false);
     expect(git(repo, "rev-parse", "-q", "--verify", `refs/heads/feat/${FID}`).ok).toBe(false);
   });
 
+  it("a failed fetch after the landing keeps exit 0 and reports localDev unavailable: fetch-failed", async () => {
+    const { repo, remote } = fixture();
+    git(repo, "checkout", "-q", "dev");
+    const before = sha(repo, "dev");
+    // Every fetch fails once the close is pushed.
+    const pushed = path.join(tmp("fetch-after"), "pushed");
+    const bin = stubBin({
+      git: [
+        `[ "$1" = fetch ] && [ -f "${pushed}" ] && exit 1`,
+        `case "$*" in *"push origin HEAD:dev"*) "${REAL_GIT}" "$@" && : > "${pushed}"; exit ;; esac`,
+        `exec "${REAL_GIT}" "$@"`,
+      ].join("\n"),
+    });
+    const r = await land(repo, { BKIT_RUNTIME: "LOCAL", PATH: withBin(bin) });
+    expect(r.code, r.err).toBe(0);
+    expect(r.json).toMatchObject({ localDev: { state: "unavailable", reason: "fetch-failed" } });
+    expect(git(remote, "log", "-1", "--format=%s", "dev").out).toBe(DONE);
+    expect(sha(repo, "dev")).toBe(before);
+  });
+
+  it("fast-forwards local dev to the fetched origin/dev tip and emits localDev", async () => {
+    const { repo, remote } = fixture();
+    git(repo, "checkout", "-q", "dev");
+    // A second close lands on origin/dev right after this close's push.
+    const base = tmp("tip-after");
+    const bin = stubBin({
+      git: [
+        `case "$*" in *"push origin HEAD:dev"*)`,
+        `  "${REAL_GIT}" "$@"; rc=$?`,
+        `  if [ $rc -eq 0 ] && [ ! -f "${base}/raced" ]; then`,
+        `    : > "${base}/raced"; d="${base}/c$$"`,
+        `    "${REAL_GIT}" clone -q "${remote}" "$d" && (cd "$d" && "${REAL_GIT}" -c user.email=t@t -c user.name=t commit -q --allow-empty -m "second close" && "${REAL_GIT}" push -q origin HEAD:dev)`,
+        `  fi`,
+        `  exit $rc ;;`,
+        `esac`,
+        `exec "${REAL_GIT}" "$@"`,
+      ].join("\n"),
+    });
+    const r = await land(repo, { BKIT_RUNTIME: "LOCAL", PATH: withBin(bin) });
+    expect(r.code, r.err).toBe(0);
+    const tip = sha(remote, "dev");
+    expect(r.json?.landedSha).not.toBe(tip);
+    expect(sha(repo, "dev")).toBe(tip);
+    expect(r.json).toMatchObject({ localDev: { state: "fast-forwarded", target: tip, to: tip } });
+    expect(r.json).toHaveProperty(
+      "localDev.line",
+      expect.stringContaining(`landed on origin/dev (${String(r.json?.landedSha).slice(0, 7)})`),
+    );
+  });
+
+  it("a runtime that cannot push dev emits localDev not-applicable", async () => {
+    const { repo, remote } = fixture();
+    const merged = squashOnRemote(repo);
+    // origin/dev moves on, so a sync that ran anyway would move local dev.
+    landOnDev(remote, { "later.txt": "later\n" });
+    const gh = ghMergingOnRetry(merged);
+    write(gh.base, "merged", "");
+    const r = await land(
+      repo,
+      { BKIT_RUNTIME: "CLOUD_CLAUDE", PATH: withBin(gh.bin) },
+      "--pr=5",
+      `--branch=feat/${FID}`,
+    );
+    expect(r.code, r.err).toBe(0);
+    expect(r.json).toMatchObject({
+      localDev: { state: "not-applicable", reason: "no-dev-push-runtime" },
+    });
+    expect(sha(repo, "dev")).toBe(merged);
+  });
+
+  it("a failed frozen install on the main checkout on dev keeps exit 0 and reports installed false", async () => {
+    const { repo, remote } = fixture();
+    git(repo, "checkout", "-q", "dev");
+    // Only the main checkout's install fails; the throwaway checkout and the gate scripts still run.
+    const runner = path.join(REPO_ROOT, "tests/fixtures/gates/pnpm.cjs");
+    const bin = stubBin({
+      [PACKAGE_RUNNER]: `[ "$1" = install ] && [ "$(pwd -P)" = "${repo}" ] && exit 1\nexec node "${runner}" "$@"`,
+    });
+    const r = await land(repo, { BKIT_RUNTIME: "LOCAL", PATH: withBin(bin) });
+    expect(r.code, r.err).toBe(0);
+    expect(r.json).toMatchObject({ localDev: { state: "fast-forwarded", installed: false } });
+    expect(r.json).toHaveProperty(
+      "localDev.line",
+      expect.stringContaining("the dependency install failed"),
+    );
+    expect(sha(repo, "dev")).toBe(sha(remote, "dev"));
+  });
+
+  it("the landPr fallback on a runtime that pushes dev emits localDev", async () => {
+    const { repo, remote } = fixture();
+    git(repo, "checkout", "-q", "dev");
+    git(repo, "worktree", "add", "-q", `.worktrees/${FID}`, `feat/${FID}`);
+    protectDev(remote);
+    // `pr merge` squashes the pushed branch onto the remote's dev, past the pre-receive hook.
+    const base = tmp("gh-pr-route");
+    const inRemote = `"${REAL_GIT}" -c user.email=t@t -c user.name=t -C "${remote}"`;
+    const bin = stubBin({
+      gh: [
+        `case "$1 $2" in`,
+        `  "pr list") echo '[{"number":5,"url":"https://github.com/o/r/pull/5","title":"docs(${FID}): design DONE"}]' ;;`,
+        `  "pr merge") oid=$(${inRemote} commit-tree "refs/heads/feat/${FID}^{tree}" -p refs/heads/dev -m "docs(${FID}): design DONE bkit [skip ci]") &&`,
+        `    ${inRemote} update-ref refs/heads/dev "$oid" && echo "$oid" > "${base}/merged" ;;`,
+        `  "pr view") if [ -f "${base}/merged" ]; then echo "{\\"number\\":5,\\"state\\":\\"MERGED\\",\\"baseRefName\\":\\"dev\\",\\"mergeCommit\\":{\\"oid\\":\\"$(cat "${base}/merged")\\"}}"; else echo '{"number":5,"state":"OPEN","baseRefName":"dev"}'; fi ;;`,
+        `esac`,
+      ].join("\n"),
+    });
+    const r = await land(repo, { BKIT_RUNTIME: "LOCAL", PATH: withBin(bin) }, "--issue=12");
+    expect(r.code, r.err).toBe(0);
+    expect(r.json).toMatchObject({ shape: "pr", transport: "gh", prNumber: 5 });
+    expect(r.json).toMatchObject({ localDev: { state: "fast-forwarded" } });
+    expect(sha(repo, "dev")).toBe(sha(remote, "dev"));
+  });
+
   it("local: lands with files staged in the main checkout and leaves them staged", async () => {
     const { repo, remote } = fixture();
     git(repo, "checkout", "-q", "dev");
@@ -1674,7 +1835,7 @@ describe("branches land", { timeout: GIT_TIMEOUT }, () => {
     const wip = sha(repo, "dev");
     const r = await land(repo, { BKIT_RUNTIME: "LOCAL" });
     expect(r.code).toBe(0);
-    expect(r.json).toMatchObject({ localDev: "skipped" });
+    expect(r.json).toMatchObject({ localDev: { state: "divergent", ahead: 1, behind: 1 } });
     expect(sha(repo, "dev")).toBe(wip);
     expect(git(remote, "log", "--format=%s", "dev").out).not.toContain("wip");
     expect(r.err).toContain("close-transport row not written");
@@ -1685,7 +1846,7 @@ describe("branches land", { timeout: GIT_TIMEOUT }, () => {
     git(repo, "checkout", "-q", "-b", "other", "dev");
     const r = await land(repo, { BKIT_RUNTIME: "LOCAL" });
     expect(r.code).toBe(0);
-    expect(r.json).toMatchObject({ localDev: "fast-forwarded" });
+    expect(r.json).toMatchObject({ localDev: { state: "fast-forwarded" } });
     expect(git(repo, "branch", "--show-current").out).toBe("other");
     expect(sha(repo, "dev")).toBe(sha(remote, "dev"));
   });
@@ -1738,10 +1899,26 @@ describe("branches land", { timeout: GIT_TIMEOUT }, () => {
     expect(r.err).toContain("src/app.ts");
     expect(r.err).toContain("all of them are local dev's content");
     expect(r.err).toContain("1 commit(s) ahead of origin/dev");
-    expect(r.err).toContain("publish dev (git push origin dev)");
+    expect(r.err).toContain("inspect it with git log --oneline origin/dev..dev");
     expect(git(repo, "log", "--format=%s", "origin/dev")).not.toContain(DONE);
   });
 
+  it("unpushedDevCause advises git log --oneline origin/dev..dev and manual level-up, not git push origin dev", async () => {
+    const { repo } = fixture();
+    git(repo, "checkout", "-q", "dev");
+    write(repo, "src/app.ts", "export {};\n");
+    git(repo, "add", "-A");
+    git(repo, "commit", "-qm", "unpushed dev work");
+    git(repo, "checkout", "-q", `feat/${FID}`);
+    git(repo, "rebase", "-q", "dev");
+
+    const r = await land(repo, { BKIT_RUNTIME: "LOCAL" });
+    expect(r.code).toBe(17);
+    expect(r.err).not.toContain("git push origin dev");
+    expect(r.err).toContain("git log --oneline origin/dev..dev");
+    expect(r.err).toMatch(/by hand/);
+  });
+
   it("local: separates this run's own non-doc file from the unpushed dev work it inherited", async () => {
     const { repo } = fixture();
     git(repo, "checkout", "-q", "dev");
@@ -2065,10 +2242,10 @@ describe("branches land", { timeout: GIT_TIMEOUT }, () => {
     expect(r.code).toBe(0);
     expect(git(remote, "log", "-1", "--format=%s", "dev").out).toBe(DONE);
     expect(sha(repo, "origin/dev")).toBe(sha(remote, "dev"));
-    expect(r.json).toMatchObject({ localDev: "fast-forwarded" });
+    expect(r.json).toMatchObject({ localDev: { state: "fast-forwarded" } });
   });
 
-  it("a concurrent landing already moved local dev past this close: localDev is current, no publish advice", async () => {
+  it("a concurrent landing already moved local dev past this close: localDev is equal, no publish advice", async () => {
     const { repo, remote } = fixture();
     git(repo, "checkout", "-q", "dev");
     // Right after this close's push lands, a second close lands on top of it and
@@ -2092,7 +2269,7 @@ describe("branches land", { timeout: GIT_TIMEOUT }, () => {
     const r = await land(repo, { BKIT_RUNTIME: "LOCAL", PATH: withBin(bin) });
     expect(r.code).toBe(0);
     expect(git(remote, "log", "-2", "--format=%s", "dev").out).toBe(`second close\n${DONE}`);
-    expect(r.json).toMatchObject({ localDev: "current" });
+    expect(r.json).toMatchObject({ localDev: { state: "equal" } });
     expect(r.err).not.toContain("git pull --rebase origin dev && git push origin dev");
     expect(sha(repo, "dev")).toBe(sha(remote, "dev"));
   });

### .bkit/core/engine/commands/workflow/workflows.ts
diff --git a/.bkit/core/engine/commands/workflow/workflows.ts b/.bkit/core/engine/commands/workflow/workflows.ts
index 9fadd419a..23655bd67 100644
--- a/.bkit/core/engine/commands/workflow/workflows.ts
+++ b/.bkit/core/engine/commands/workflow/workflows.ts
@@ -94,9 +94,12 @@ import {
   type FlagValue,
   type RunContext,
 } from "../lib.js";
+import { syncLocalDev, type LocalDevSync } from "./local-dev.js";
+import { classifyAt } from "./runtime.js";
 import {
   anchorBkitStatus,
   inRepoFile,
+  maybePruneDisk,
   pushBranch,
   readAnchor,
   restoreBranchRows,
@@ -1323,6 +1326,9 @@ async function landFailedRecord(
   linkRef?: string | null;
   skipped: string | null;
   sha?: string;
+  /** How a refused push was published: through the `ship-failed/{FID}` PR. */
+  via?: string;
+  prNumber?: number;
   carried?: Carried;
 }> {
   const root = repoRoot(ctx.cwd);
@@ -1342,7 +1348,7 @@ async function landFailedRecord(
   const startMs = starts.length > 0 ? Math.max(...starts) : NaN;
   let carried: Carried | undefined;
   let res: DevPush;
-  let pr: { ref: string; via: string; sha: string } | { failed: string } | null = null;
+  let pr: Awaited<ReturnType<typeof closePr>> | null = null;
   let refusal = "";
   try {
     res = await pushToDev({
@@ -1408,7 +1414,7 @@ async function landFailedRecord(
     case "landed":
       return { code: EXIT.OK, pushed: true, ref: DEV, skipped: null, sha: res.sha, carried };
     case "refused": {
-      const landedPr = pr as { ref: string; via: string; sha: string } | { failed: string } | null;
+      const landedPr = pr as Awaited<ReturnType<typeof closePr>> | null;
       if (landedPr === null) return stop(EXIT_PUSH_FAILED, `dev refused the push: ${res.stderr}`);
       if ("failed" in landedPr)
         return stop(
@@ -1421,6 +1427,8 @@ async function landFailedRecord(
         ref: landedPr.ref,
         linkRef: landedPr.via === "close-pr" ? DEV : landedPr.sha,
         skipped: null,
+        via: landedPr.via,
+        prNumber: landedPr.prNumber,
       };
     }
     case "push-failed":
@@ -1526,6 +1534,9 @@ async function handoverVerb(ctx: RunContext): Promise<number> {
     return EXIT.OK;
   }
   let handed: { sha: string; carried: Carried } | undefined;
+  // Where the record last reached dev, or the PR that holds it: what local dev's sync reads.
+  let landing: { sha?: string; via?: string; prNumber?: number } = {};
+  let localDev: LocalDevSync | null = null;
   const rec = shared && (push || flush) ? activeRecord(tree, fid) : null;
   // A run that stays open keeps its commit list, because the record goes below: a parked
   // copy in this clone's git dir, and a row in its status log that lands with the handover.
@@ -1569,6 +1580,7 @@ async function handoverVerb(ctx: RunContext): Promise<number> {
       viaPr: false,
     });
     if (r.sha !== undefined && r.carried !== undefined) handed = { sha: r.sha, carried: r.carried };
+    landing = { sha: r.sha, via: r.via, prNumber: r.prNumber };
     code = r.code;
     pushed = r.pushed;
     ref = r.ref;
@@ -1583,6 +1595,7 @@ async function handoverVerb(ctx: RunContext): Promise<number> {
     pushed = r.out.pushed;
     ref = r.out.ref;
     skipped = r.out.skipped;
+    localDev = r.out.localDev;
     code =
       r.code === EXIT.OK
         ? EXIT.OK
@@ -1599,6 +1612,7 @@ async function handoverVerb(ctx: RunContext): Promise<number> {
       viaPr: true,
     });
     if (r.sha !== undefined && r.carried !== undefined) handed = { sha: r.sha, carried: r.carried };
+    landing = { sha: r.sha, via: r.via, prNumber: r.prNumber };
     code = r.code;
     pushed = r.pushed;
     ref = r.ref;
@@ -1668,6 +1682,7 @@ async function handoverVerb(ctx: RunContext): Promise<number> {
       pushed = false;
       skipped = receipt.skipped;
     } else if (receipt.pushed && receipt.ref !== null) {
+      landing = { sha: receipt.sha, via: receipt.via, prNumber: receipt.prNumber };
       pushed = true;
       ref = receipt.ref;
       if (receipt.linkRef !== undefined) linkRef = receipt.linkRef;
@@ -1675,6 +1690,19 @@ async function handoverVerb(ctx: RunContext): Promise<number> {
   }
   // The run is over once its record is handed back: the next run starts a fresh one.
   if (rec !== null) removeRecord(tree, fid);
+  // Once, after the last landing and hand-back.
+  if (landing.sha !== undefined || landing.via !== undefined) {
+    localDev = await syncLocalDev(
+      repoRoot(ctx.cwd),
+      {
+        runtimeDevPushes: true,
+        landed: landing.sha,
+        pendingPr: landing.via === "close-pr-open" ? landing.prNumber : undefined,
+        routine: shared && landing.sha !== undefined ? "failure-handover" : undefined,
+      },
+      ctx.log,
+    );
+  }
   if (push && !shared && fs.existsSync(statusAbs)) {
     const statusRel = statusRelPath(month, fid);
     const dirty = git(tree, ["status", "--porcelain", "--", statusRel]) ?? "";
@@ -1705,6 +1733,7 @@ async function handoverVerb(ctx: RunContext): Promise<number> {
             ctx.log,
           );
           if (receiptPush.code === EXIT.USE_MCP) return receiptPush.code;
+          localDev = receiptPush.out.localDev ?? localDev;
           if (receiptPush.code === EXIT.OK && receiptPush.out.pushed) {
             ref = receiptPush.out.ref;
           } else {
@@ -1760,6 +1789,7 @@ async function handoverVerb(ctx: RunContext): Promise<number> {
       ? { add: transition.add, remove: transition.remove, labels, trackerState: questionState }
       : {}),
     ...(labelsWrite === undefined ? {} : { labelsWrite }),
+    localDev,
     route: "stop",
     message,
   });
@@ -3125,7 +3155,7 @@ async function closePr(
   ctx: RunContext,
   dir: string,
   o: { title: string; branch: string; subject: string; fid: string; book: string },
-): Promise<{ ref: string; via: string; sha: string } | { failed: string }> {
+): Promise<{ ref: string; via: string; sha: string; prNumber: number } | { failed: string }> {
   const { branch, title, subject } = o;
   // An empty answer is no branch; a failed read is not.
   const tipRead = runGit(dir, ["ls-remote", "origin", `refs/heads/${branch}`]);
@@ -3201,7 +3231,8 @@ async function closePr(
   );
   if (!merged.out.merged)
     ctx.log(`close PR #${number} (${branch}) opened but not merged — merge it by hand`);
-  return { ref: branch, via: merged.out.merged ? "close-pr" : "close-pr-open", sha: head };
+  const via = merged.out.merged ? "close-pr" : "close-pr-open";
+  return { ref: branch, via, sha: head, prNumber: number };
 }
 
 /**
@@ -3209,9 +3240,13 @@ async function closePr(
  * checkout): the close rows there, then ONE `docs({fid}): ship DONE bkit [skip ci]`
  * commit built in a throwaway origin/dev checkout carrying the run's book and
  * landed on dev — a refused push publishes it through a `ship-close/{fid}` PR.
- * Once the close is on dev, the feature worktree and `branch` are removed; then
- * a close that landed (or opened its PR) releases the workflow lock. A close
- * that did not land keeps the lock for the Failure Path.
+ * A close that landed (or opened its PR) returns `level`, which syncs local dev,
+ * and `finish`, the last step. The caller posts its comment, runs `level`, then
+ * runs `finish` whatever the two did, so a close stopped before it can be run
+ * again. `finish` removes the feature worktree and `branch` once the close is on
+ * dev, releases the workflow lock and starts the disk clean-up; it returns null
+ * when the lock cannot be removed. A close that did not land returns neither and
+ * keeps the lock for the Failure Path.
  */
 async function shipClose(
   ctx: RunContext,
@@ -3226,7 +3261,7 @@ async function shipClose(
   const kept = `close bookkeeping kept in ${book}`;
   const out = closeWorkflow(book, { ...o, recordStep: true, message: undefined }, ctx.log);
 
-  let viaPr: { ref: string; via: string; sha: string } | { failed: string } | null = null;
+  let viaPr: Awaited<ReturnType<typeof closePr>> | null = null;
   let res: DevPush;
   try {
     res = await pushToDev({
@@ -3264,18 +3299,22 @@ async function shipClose(
   }
 
   // A close that did not land keeps the lock: the Failure Path releases it.
-  let landed: { ref: string; via: string; sha?: string } | null = null;
+  let landed: { ref: string; via: string } | null = null;
+  // What local dev's sync is told about the landing.
+  let landing: { landed?: string; pendingPr?: number; fetched?: boolean } = {};
   switch (res.kind) {
     case "landed":
       landed = { ref: DEV, via: "head-push" };
+      landing = { landed: res.sha };
       break;
     case "refused": {
-      const pr = viaPr as { ref: string; via: string; sha: string } | { failed: string } | null;
+      const pr = viaPr as Awaited<ReturnType<typeof closePr>> | null;
       if (pr === null || "failed" in pr) {
         ctx.log(`${pr === null ? "close PR not attempted" : pr.failed} — ${kept}`);
         return { code: EXIT_FLUSH_FAILED, out: null };
       }
       landed = { ref: pr.ref, via: pr.via };
+      if (pr.via === "close-pr-open") landing = { pendingPr: pr.prNumber };
       break;
     }
     case "push-failed":
@@ -3292,33 +3331,42 @@ async function shipClose(
       return { code: EXIT_FLUSH_FAILED, out: null };
   }
 
-  // The book is on dev only once the close landed or its PR merged. The worktree
-  // goes while the lock is still held, so no run of this FID resumes into it.
-  let worktree: RemoveResult | null = null;
   if (landed.via === "close-pr-open") {
     ctx.log(`close PR not merged — ${kept} until it is`);
-  } else {
-    if (landed.via === "close-pr" && !fetchDev(root).ok)
+  } else if (landed.via === "close-pr") {
+    if (fetchDev(root).ok) landing = { fetched: true };
+    else
       ctx.log(
         `fetch of dev after the close PR failed — origin/${DEV} is stale until the next fetch`,
       );
-    try {
-      worktree = removeWorktree(root, o.fid, o.branch, ctx.log, { landed: true });
-    } catch (err) {
-      ctx.log(`${(err as Error).message} — remove ${book} by hand`);
-    }
   }
 
-  const released = releaseLock(workflowLockPath(root, month, o.fid), {
-    workflow: "ship",
-    fid: o.fid,
-    token,
-  });
-  if (released.removeFailed) {
-    ctx.log("Lock removal failed");
-    return { code: EXIT_FLUSH_FAILED, out: null };
-  }
-  return { code: EXIT.OK, out: { ...out, landed, worktree } };
+  // The close is on dev or in its PR: the sync only reports.
+  const level = () => syncLocalDev(root, { runtimeDevPushes: true, ...landing }, ctx.log);
+  const finish = () => {
+    // The book is on dev only once the close landed or its PR merged. The worktree
+    // goes while the lock is still held, so no run of this FID resumes into it.
+    let worktree: RemoveResult | null = null;
+    if (landed.via !== "close-pr-open") {
+      try {
+        worktree = removeWorktree(root, o.fid, o.branch, ctx.log, { landed: true });
+      } catch (err) {
+        ctx.log(`${(err as Error).message} — remove ${book} by hand`);
+      }
+    }
+    const released = releaseLock(workflowLockPath(root, month, o.fid), {
+      workflow: "ship",
+      fid: o.fid,
+      token,
+    });
+    if (released.removeFailed) {
+      ctx.log("Lock removal failed");
+      return null;
+    }
+    maybePruneDisk(root, ctx.log);
+    return { worktree };
+  };
+  return { code: EXIT.OK, out: { ...out, landed }, level, finish };
 }
 
 // ---------------------------------------------------------------------------
@@ -3626,10 +3674,10 @@ const SESSION_REMOVED_OUTPUT =
  * `--session-dir`: delete the run's session folder. Only a folder directly under
  * `<git common dir>/bkit-outbox/sessions/` is deleted; any other path is kept and logged.
  */
-function sessionRemoval(ctx: RunContext): { sessionRemoved?: boolean } {
+function sessionRemoval(ctx: RunContext, repo = ctx.cwd): { sessionRemoved?: boolean } {
   const given = str(ctx.flags.sessionDir);
   if (!given) return {};
-  const common = git(ctx.cwd, ["rev-parse", "--path-format=absolute", "--git-common-dir"]);
+  const common = git(repo, ["rev-parse", "--path-format=absolute", "--git-common-dir"]);
   const real = (p: string) => (fs.existsSync(p) ? fs.realpathSync(p) : p);
   const sessions = common === null ? null : real(path.join(common, "bkit-outbox", "sessions"));
   const abs = path.resolve(ctx.cwd, given);
@@ -3702,12 +3750,39 @@ function finalReturnText(
   ctx: RunContext,
   workflow: string,
   parts: string[] | null,
+  localDev: LocalDevSync | null,
 ): {
   finalReturn?: string;
 } {
   if (parts === null) return {};
+  const body = [...parts];
+  // A runtime that never pushes dev has nothing to say about its local branch.
+  if (localDev !== null && localDev.state !== "not-applicable")
+    body.splice(body.lastIndexOf("## Suggested Replies"), 0, localDev.line);
   const tips = tipsText(false, workflow as TipsContext, ctx.cwd);
-  return { finalReturn: [...parts, ...(tips ? ["## bkit Tips", tips] : [])].join("\n\n") };
+  return { finalReturn: [...body, ...(tips ? ["## bkit Tips", tips] : [])].join("\n\n") };
+}
+
+/**
+ * A published build / debug close reads local dev against origin/dev again. Other
+ * closes, and a held local-only build, push and fetch nothing: null. So does a run
+ * in place on dev, whose own `branches push --mode=dev` reports after the close.
+ */
+async function closeLocalDev(ctx: RunContext, input: CloseInput): Promise<LocalDevSync | null> {
+  const workflow = workflowName(input.workflow);
+  if (workflow !== "build" && workflow !== "debug") return null;
+  if (input.publish === false || input.ending === "held") return null;
+  const { root, tree, status } = whereInTree(ctx.cwd, input);
+  if (activeRecord(tree, input.fid)?.branch === DEV) return null;
+  const recorded = readStatusRows(status)
+    .filter((r) => r.type === "runtime-resolved" && r.workflow === workflow)
+    .at(-1)?.runtimeDevPushes;
+  // With no row, this must answer as `runtime detect` does for `runtimeDevPushes`.
+  const runtimeDevPushes =
+    typeof recorded === "boolean"
+      ? recorded
+      : ["LOCAL", "GITHUB_ACTION", "CLOUD_CURSOR"].includes(classifyAt(root));
+  return syncLocalDev(root, { runtimeDevPushes }, ctx.log);
 }
 
 // ---------------------------------------------------------------------------
@@ -4394,6 +4469,8 @@ export const workflowsCommand: CommandSpec = {
         labels: "--question: full label set, or null after a failed read for MCP fallback",
         trackerState: "--question: Linear or Jira review state; null for GitHub or none",
         labelsWrite: "--question --post: label and state write result",
+        localDev:
+          "local dev after the record reached dev or a ship-failed PR: {state, reason, line, …}; line is the one-sentence report. null when nothing did",
         route:
           "stop: the record is kept (pushed, or left in the run's tree on exit 9, 10 or 11) and the run ends here; workflows route on this, not on the exit code",
         message:
@@ -4547,9 +4624,11 @@ export const workflowsCommand: CommandSpec = {
         landed: "--flush: {ref, via: head-push | close-pr | close-pr-open}",
         worktree:
           "--flush: the `bkit worktrees remove` result once the close is on dev; null while the close PR is unmerged or the removal failed",
+        localDev:
+          "--flush and published build / debug closes: local dev afterwards, {state, reason, line, …}; line is the one-sentence report. null for other closes",
         sessionRemoved: SESSION_REMOVED_OUTPUT,
         finalReturn:
-          "--final-return: the warning, the summary verbatim, the issue link from {session-dir}/issue-facts.json, `## Suggested Replies` (each --suggest, then the plain-English offer) and `## bkit Tips` (what `bkit tips --workflow` prints, when anything)",
+          "--final-return: the warning, the summary verbatim, the issue link from {session-dir}/issue-facts.json, localDev's line (unless not-applicable), `## Suggested Replies` (each --suggest, then the plain-English offer) and `## bkit Tips` (what `bkit tips --workflow` prints, when anything)",
       },
       textOmit: ["row", "counterRow", "outcomeRow"],
       exitCodes: {
@@ -4594,21 +4673,45 @@ export const workflowsCommand: CommandSpec = {
         const finalParts = finalReturnParts(ctx, input.fid);
         if (f.flush === true) {
           if (input.workflow !== "ship") throw new CommandError(EXIT.USAGE, "--flush is ship only");
+          // Outlives the run's worktree, which the close's last step removes.
+          const root = repoRoot(ctx.cwd);
           const r = await shipClose(ctx, { ...input, branch: str(f.branch) }, str(f.token));
           if (r.out) {
             const out = r.out as Record<string, unknown>;
-            const posted =
-              typeof out.comment === "string"
-                ? await postClose(ctx, input.fid, out)
-                : { ...out, commentFile: null };
-            const final = finalReturnText(ctx, input.workflow, finalParts);
-            ctx.emit({ ...posted, ...final, ...sessionRemoval(ctx) });
+            // The comment goes out first: the sync's install can take minutes.
+            let posted: Record<string, unknown>;
+            let localDev: LocalDevSync | null = null;
+            let final: { finalReturn?: string } = {};
+            let finished: { worktree: RemoveResult | null } | null | undefined;
+            try {
+              try {
+                posted =
+                  typeof out.comment === "string"
+                    ? await postClose({ ...ctx, cwd: root }, input.fid, out)
+                    : { ...out, commentFile: null };
+              } finally {
+                localDev = (await r.level?.()) ?? null;
+              }
+              // Read before the last step: the tips come from the worktree.
+              final = finalReturnText(ctx, input.workflow, finalParts, localDev);
+            } finally {
+              finished = r.finish?.();
+            }
+            if (finished === null) return EXIT_FLUSH_FAILED;
+            ctx.emit({
+              ...posted,
+              ...finished,
+              ...(localDev && { localDev }),
+              ...final,
+              ...sessionRemoval(ctx, root),
+            });
           }
           return r.code;
         }
         const out = await postClose(ctx, input.fid, { ...closeWorkflow(ctx.cwd, input, ctx.log) });
-        const final = finalReturnText(ctx, input.workflow, finalParts);
-        ctx.emit({ ...out, ...final, ...sessionRemoval(ctx) });
+        const localDev = await closeLocalDev(ctx, input);
+        const final = finalReturnText(ctx, input.workflow, finalParts, localDev);
+        ctx.emit({ ...out, localDev, ...final, ...sessionRemoval(ctx) });
         return EXIT.OK;
       },
     },

### .bkit/core/engine/commands/workflow/branches.test.ts
diff --git a/.bkit/core/engine/commands/workflow/branches.test.ts b/.bkit/core/engine/commands/workflow/branches.test.ts
index 173ccc698..950ea8678 100644
--- a/.bkit/core/engine/commands/workflow/branches.test.ts
+++ b/.bkit/core/engine/commands/workflow/branches.test.ts
@@ -3,7 +3,7 @@ import * as os from "node:os";
 import * as path from "node:path";
 
 import * as prettier from "prettier";
-import { describe, expect, it, vi } from "vitest";
+import { describe, expect, it, onTestFinished, vi } from "vitest";
 import { useGateRunner } from "../../../../../vitest.gate-fixture";
 
 import { LOCKFILE_REGENERATE } from "../../shared/package-manager";
@@ -1618,6 +1618,7 @@ describe("branches push", { timeout: GIT_TIMEOUT }, () => {
       prNumber: null,
       replayed: false,
       mergedDev: false,
+      localDev: null,
     });
     expect(remoteSha(origin, "feat/1-x")).toBe(sha(clone));
     // A rebased (rewritten) branch still pushes: that is what the lease is for.
@@ -1893,6 +1894,7 @@ describe("branches push", { timeout: GIT_TIMEOUT }, () => {
       prNumber: 12,
       replayed: false,
       mergedDev: false,
+      localDev: null,
     });
     expect(fs.readFileSync(log, "utf-8")).toContain(
       "pr list --head feat/1-x --state open --json number,state",
@@ -1963,6 +1965,89 @@ describe("branches push", { timeout: GIT_TIMEOUT }, () => {
     const { clone } = feature("push-mode");
     expect((await run(clone, ["push", "--mode=sideways"])).code).toBe(2);
   });
+
+  it("the own-commit replay log names a manual step, not git pull --rebase", async () => {
+    const fid = "650-own-push";
+    const { origin, clone } = withOrigin("replay-advice", true);
+    // A foreign commit ahead of the run makes the push replay the run's commit as a copy.
+    commit(clone, { "foreign-before.txt": "f\n" }, "foreign: made before the run");
+    writeRecord(clone, newRecord(clone, fid, "dev"));
+    commit(clone, { "run.txt": "r\n" }, "fix: the run's commit");
+    appendRecordCommit(clone, fid, sha(clone));
+    const r = await run(clone, ["push", "--mode=dev"]);
+    expect(r.code, r.err).toBe(0);
+    expect(r.json).toMatchObject({ pushed: true, replayed: true, sha: sha(origin, "dev") });
+    expect(r.err).not.toContain("git pull --rebase");
+    expect(r.err).toContain("still holds the originals");
+    expect(r.err).toContain("localDev");
+  });
+
+  /** A clone on dev with the run's record and its one recorded commit. */
+  function inPlace(name: string, gates = false) {
+    const fid = "650-own-push";
+    const { origin, clone } = withOrigin(name, gates);
+    writeRecord(clone, newRecord(clone, fid, "dev"));
+    commit(clone, { "run.txt": "r\n" }, "fix: the run's commit");
+    appendRecordCommit(clone, fid, sha(clone));
+    return { origin, clone };
+  }
+
+  it("--mode=dev replay emits localDev with the routine debug wording", async () => {
+    const { origin, clone } = inPlace("localdev-replay", true);
+    // origin/dev moved, so the push replays the run's commit as a copy.
+    landOnDev(origin, { "other.txt": "o\n" });
+    const local = sha(clone);
+    const r = await run(clone, ["push", "--mode=dev"]);
+    expect(r.code, r.err).toBe(0);
+    expect(r.json).toMatchObject({
+      replayed: true,
+      localDev: { state: "divergent", ahead: 1, behind: 2 },
+    });
+    const { line } = r.json?.localDev as { line: string };
+    expect(line).toContain("expected after a debug run on dev");
+    expect(line).toContain(sha(origin, "dev").slice(0, 7));
+    expect(sha(clone, "dev")).toBe(local);
+  });
+
+  it("--mode=dev plain push emits localDev equal", async () => {
+    const { origin, clone } = inPlace("localdev-plain");
+    const r = await run(clone, ["push", "--mode=dev"]);
+    expect(r.code, r.err).toBe(0);
+    expect(r.json).toMatchObject({
+      pushed: true,
+      replayed: false,
+      localDev: { state: "equal", to: sha(origin, "dev") },
+    });
+  });
+
+  it("--mode=dev with nothing to push still emits localDev", async () => {
+    const { origin, clone } = inPlace("localdev-nothing");
+    expect((await run(clone, ["push", "--mode=dev"])).code).toBe(0);
+    landOnDev(origin, { "other.txt": "o\n" });
+    const r = await run(clone, ["push", "--mode=dev"]);
+    expect(r.code, r.err).toBe(0);
+    expect(r.json).toMatchObject({
+      pushed: false,
+      skipped: "no-run-commits",
+      localDev: { state: "fast-forwarded", to: sha(origin, "dev") },
+    });
+    expect(sha(clone, "dev")).toBe(sha(origin, "dev"));
+  });
+
+  it("a feature-branch push emits localDev null and fetches no dev", async () => {
+    const { origin, clone } = feature("localdev-feature");
+    landOnDev(origin, { "other.txt": "o\n" });
+    const dev = sha(clone, "dev");
+    const tracked = sha(clone, "origin/dev");
+    const calls = path.join(tmp("calls"), "git");
+    const bin = stubBin({ git: `echo "$@" >> "${calls}"\nexec "${REAL_GIT}" "$@"` });
+    const r = await run(clone, ["push", "--mode=feature"], { PATH: withBin(bin) });
+    expect(r.code, r.err).toBe(0);
+    expect(r.json).toHaveProperty("localDev", null);
+    expect(fs.readFileSync(calls, "utf-8")).not.toMatch(/(^| )fetch /m);
+    expect(sha(clone, "dev")).toBe(dev);
+    expect(sha(clone, "origin/dev")).toBe(tracked);
+  });
 });
 
 describe(
@@ -1996,7 +2081,8 @@ describe(
       expect(r.json?.sha).not.toBe(sha(clone));
       expect(remoteLog(origin)).toContain("fix: the run's commit");
       expect(remoteLog(origin)).not.toContain("foreign: made before the run");
-      expect(r.err).toContain("git pull --rebase origin dev");
+      expect(r.err).toContain("still holds the originals beside other commits");
+      expect(r.err).not.toContain("git pull --rebase");
     });
 
     it("replay build callback cherry-picks exactly the recorded SHAs", () => {
@@ -3023,6 +3109,14 @@ describe("branches force-build", { timeout: GIT_TIMEOUT }, () => {
     expect(r.json).toMatchObject({ prNumber: null, titleChanged: false, pushed: true });
   });
 
+  it("emits localDev null on a feature branch", async () => {
+    const { clone } = featureBranch("fb-localdev");
+    const r = await run(clone, args(statusOutside(), "--title-set"));
+    expect(r.code, r.err).toBe(0);
+    expect(r.json).toMatchObject({ pushed: true });
+    expect(r.json).toHaveProperty("localDev", null);
+  });
+
   it("refuses dev and main (exit 21)", async () => {
     const { clone } = withOrigin("fb-dev");
     expect((await run(clone, args(statusOutside(), "--title-set"))).code).toBe(21);
@@ -3286,6 +3380,83 @@ describe("branches scan-diff --since-step", { timeout: GIT_TIMEOUT }, () => {
     expect(logScan.code).toBe(1);
     expect(logScan.json).toEqual({ found: false, paths: [] });
   });
+
+  it("a step's base obeys no Git settings from the feature's log folder", async () => {
+    // The machine's own `safe.bareRepository` must not decide the result.
+    vi.stubEnv("GIT_CONFIG_COUNT", "1");
+    vi.stubEnv("GIT_CONFIG_KEY_0", "safe.bareRepository");
+    vi.stubEnv("GIT_CONFIG_VALUE_0", "all");
+    onTestFinished(() => void vi.unstubAllEnvs());
+    const { clone, file } = runWithEarlierStep("since-planted");
+    write(clone, "src/fix.ts", "fix\n");
+    finish(clone);
+    // The log folder also holds the files of a Git folder, whose settings name a command
+    // that only creates an empty file.
+    const folder = path.dirname(REL);
+    const scratch = tmp("since-planted-marker");
+    const marker = path.join(scratch, "marker");
+    write(clone, `${folder}/HEAD`, "ref: refs/heads/main\n");
+    write(
+      clone,
+      `${folder}/config`,
+      "[core]\n\trepositoryformatversion = 1\n\tbare = false\n\tworktree = .\n" +
+        "[extensions]\n\tpartialClone = origin\n" +
+        `[remote "origin"]\n\turl = ${scratch}\n\tpromisor = true\n\tuploadpack = touch ${marker}\n`,
+    );
+    fs.mkdirSync(path.join(clone, folder, "objects"));
+    // Branches whose commit is not in the folder.
+    write(clone, `${folder}/refs/heads/main`, `${"1".repeat(40)}\n`);
+    write(clone, `${folder}/refs/remotes/origin/dev`, `${"1".repeat(40)}\n`);
+
+    const r = await scan(clone, file);
+    expect.soft(fs.existsSync(marker), "scan-diff --since-step ran the command").toBe(false);
+    expect.soft(r.json, r.err).toEqual({ found: true, paths: ["src/fix.ts"] });
+  });
+
+  it("a step's base is found in a linked worktree and in a submodule's checkout", async () => {
+    const { clone } = featureBranch("since-linked");
+    const linked = path.join(tmp("since-linked-tree"), "tree");
+    const added = git(clone, "worktree", "add", "-q", "-b", "feat/1-linked", linked);
+    expect(added.ok, added.err).toBe(true);
+
+    const source = withOrigin("since-submodule-source").origin;
+    const outer = makeRepo("since-submodule-outer");
+    const sub = git(outer, "-c", "protocol.file.allow=always", "submodule", "add", source, "mod");
+    expect(sub.ok, sub.err).toBe(true);
+    const submodule = path.join(outer, "mod");
+    git(submodule, "checkout", "-q", "-b", "feat/1-x");
+
+    for (const checkout of [linked, submodule]) {
+      expect(fs.statSync(path.join(checkout, ".git")).isFile(), checkout).toBe(true);
+      commit(
+        checkout,
+        { [REL]: row({ type: "workflow-started", workflow: "build", at: "2026-11-01T10:00:00Z" }) },
+        "run start",
+      );
+      // The earlier step's commit holds a file that its `parentSha` does not: only the commit
+      // that holds the row leaves that file out, so a failed lookup of it shows.
+      commit(
+        checkout,
+        {
+          "src/earlier.ts": "earlier\n",
+          [REL]: row({
+            type: "step-done",
+            workflow: "build",
+            step: "build-plan-gaps",
+            status: "DONE",
+            at: "2026-11-01T10:05:00Z",
+            parentSha: sha(checkout),
+            artifacts: [],
+          }),
+        },
+        "earlier step",
+      );
+      write(checkout, "src/fix.ts", "fix\n");
+      finish(checkout);
+      const r = await scan(checkout, path.join(checkout, REL));
+      expect(r.json, `${checkout}: ${r.err}`).toEqual({ found: true, paths: ["src/fix.ts"] });
+    }
+  });
 });
 
 describe("restoreBranchRows", { timeout: GIT_TIMEOUT }, () => {

### dist/commands/workflow/workflows.js
diff --git a/dist/commands/workflow/workflows.js b/dist/commands/workflow/workflows.js
index 08e74e349..face02aa9 100644
--- a/dist/commands/workflow/workflows.js
+++ b/dist/commands/workflow/workflows.js
@@ -36,7 +36,9 @@ import { requiredPushGate, runPushGate } from "../ci/push-gate.js";
 import { readPackageJson } from "../../shared/package-json.js";
 import { fetchDev, landDir, pushToDev, sleep } from "../land.js";
 import { CommandError, DEV, EXIT, git, isManagedRun, isSharedBranch, managedRunFor, parseJson, repoRoot, runGh, runGit, statusLocation, statusRelPath, } from "../lib.js";
-import { anchorBkitStatus, inRepoFile, pushBranch, readAnchor, restoreBranchRows, stampAnchor, } from "./branches.js";
+import { syncLocalDev } from "./local-dev.js";
+import { classifyAt } from "./runtime.js";
+import { anchorBkitStatus, inRepoFile, maybePruneDisk, pushBranch, readAnchor, restoreBranchRows, stampAnchor, } from "./branches.js";
 import { AUTO_LABEL, AUTO_ROUTE_SUFFIX, buildComment, issueParts, parseComments, sortOldestFirst, trackerState, transitionLabels, } from "./issues.js";
 import { scrubSecrets } from "./scrub-secrets.js";
 export { scrubSecrets };
@@ -1065,6 +1067,8 @@ async function landFailedRecord(ctx, o) {
                 ref: landedPr.ref,
                 linkRef: landedPr.via === "close-pr" ? DEV : landedPr.sha,
                 skipped: null,
+                via: landedPr.via,
+                prNumber: landedPr.prNumber,
             };
         }
         case "push-failed":
@@ -1153,6 +1157,9 @@ async function handoverVerb(ctx) {
         return EXIT.OK;
     }
     let handed;
+    // Where the record last reached dev, or the PR that holds it: what local dev's sync reads.
+    let landing = {};
+    let localDev = null;
     const rec = shared && (push || flush) ? activeRecord(tree, fid) : null;
     // A run that stays open keeps its commit list, because the record goes below: a parked
     // copy in this clone's git dir, and a row in its status log that lands with the handover.
@@ -1192,6 +1199,7 @@ async function handoverVerb(ctx) {
         });
         if (r.sha !== undefined && r.carried !== undefined)
             handed = { sha: r.sha, carried: r.carried };
+        landing = { sha: r.sha, via: r.via, prNumber: r.prNumber };
         code = r.code;
         pushed = r.pushed;
         ref = r.ref;
@@ -1210,6 +1218,7 @@ async function handoverVerb(ctx) {
         pushed = r.out.pushed;
         ref = r.out.ref;
         skipped = r.out.skipped;
+        localDev = r.out.localDev;
         code =
             r.code === EXIT.OK
                 ? EXIT.OK
@@ -1228,6 +1237,7 @@ async function handoverVerb(ctx) {
         });
         if (r.sha !== undefined && r.carried !== undefined)
             handed = { sha: r.sha, carried: r.carried };
+        landing = { sha: r.sha, via: r.via, prNumber: r.prNumber };
         code = r.code;
         pushed = r.pushed;
         ref = r.ref;
@@ -1285,6 +1295,7 @@ async function handoverVerb(ctx) {
             skipped = receipt.skipped;
         }
         else if (receipt.pushed && receipt.ref !== null) {
+            landing = { sha: receipt.sha, via: receipt.via, prNumber: receipt.prNumber };
             pushed = true;
             ref = receipt.ref;
             if (receipt.linkRef !== undefined)
@@ -1294,6 +1305,15 @@ async function handoverVerb(ctx) {
     // The run is over once its record is handed back: the next run starts a fresh one.
     if (rec !== null)
         removeRecord(tree, fid);
+    // Once, after the last landing and hand-back.
+    if (landing.sha !== undefined || landing.via !== undefined) {
+        localDev = await syncLocalDev(repoRoot(ctx.cwd), {
+            runtimeDevPushes: true,
+            landed: landing.sha,
+            pendingPr: landing.via === "close-pr-open" ? landing.prNumber : undefined,
+            routine: shared && landing.sha !== undefined ? "failure-handover" : undefined,
+        }, ctx.log);
+    }
     if (push && !shared && fs.existsSync(statusAbs)) {
         const statusRel = statusRelPath(month, fid);
         const dirty = git(tree, ["status", "--porcelain", "--", statusRel]) ?? "";
@@ -1325,6 +1345,7 @@ async function handoverVerb(ctx) {
                     const receiptPush = await pushBranch(tree, { mode: "abort", openPr: str(ctx.flags.openPr) }, ctx.log);
                     if (receiptPush.code === EXIT.USE_MCP)
                         return receiptPush.code;
+                    localDev = receiptPush.out.localDev ?? localDev;
                     if (receiptPush.code === EXIT.OK && receiptPush.out.pushed) {
                         ref = receiptPush.out.ref;
                     }
@@ -1368,6 +1389,7 @@ async function handoverVerb(ctx) {
             ? { add: transition.add, remove: transition.remove, labels, trackerState: questionState }
             : {}),
         ...(labelsWrite === undefined ? {} : { labelsWrite }),
+        localDev,
         route: "stop",
         message,
     });
@@ -2595,16 +2617,21 @@ async function closePr(ctx, dir, o) {
     const merged = mergePr(dir, { number: String(number), subject, matchHead: head, deleteBranch: true }, ctx.log);
     if (!merged.out.merged)
         ctx.log(`close PR #${number} (${branch}) opened but not merged — merge it by hand`);
-    return { ref: branch, via: merged.out.merged ? "close-pr" : "close-pr-open", sha: head };
+    const via = merged.out.merged ? "close-pr" : "close-pr-open";
+    return { ref: branch, via, sha: head, prNumber: number };
 }
 /**
  * Ship's close, in the run's tree (the feature worktree, or the adopted
  * checkout): the close rows there, then ONE `docs({fid}): ship DONE bkit [skip ci]`
  * commit built in a throwaway origin/dev checkout carrying the run's book and
  * landed on dev — a refused push publishes it through a `ship-close/{fid}` PR.
- * Once the close is on dev, the feature worktree and `branch` are removed; then
- * a close that landed (or opened its PR) releases the workflow lock. A close
- * that did not land keeps the lock for the Failure Path.
+ * A close that landed (or opened its PR) returns `level`, which syncs local dev,
+ * and `finish`, the last step. The caller posts its comment, runs `level`, then
+ * runs `finish` whatever the two did, so a close stopped before it can be run
+ * again. `finish` removes the feature worktree and `branch` once the close is on
+ * dev, releases the workflow lock and starts the disk clean-up; it returns null
+ * when the lock cannot be removed. A close that did not land returns neither and
+ * keeps the lock for the Failure Path.
  */
 async function shipClose(ctx, o, token) {
     const root = repoRoot(ctx.cwd);
@@ -2651,9 +2678,12 @@ async function shipClose(ctx, o, token) {
     }
     // A close that did not land keeps the lock: the Failure Path releases it.
     let landed = null;
+    // What local dev's sync is told about the landing.
+    let landing = {};
     switch (res.kind) {
         case "landed":
             landed = { ref: DEV, via: "head-push" };
+            landing = { landed: res.sha };
             break;
         case "refused": {
             const pr = viaPr;
@@ -2662,6 +2692,8 @@ async function shipClose(ctx, o, token) {
                 return { code: EXIT_FLUSH_FAILED, out: null };
             }
             landed = { ref: pr.ref, via: pr.via };
+            if (pr.via === "close-pr-open")
+                landing = { pendingPr: pr.prNumber };
             break;
         }
         case "push-failed":
@@ -2677,32 +2709,42 @@ async function shipClose(ctx, o, token) {
             ctx.log(`throwaway checkout failed: ${res.stderr} — ${kept}`);
             return { code: EXIT_FLUSH_FAILED, out: null };
     }
-    // The book is on dev only once the close landed or its PR merged. The worktree
-    // goes while the lock is still held, so no run of this FID resumes into it.
-    let worktree = null;
     if (landed.via === "close-pr-open") {
         ctx.log(`close PR not merged — ${kept} until it is`);
     }
-    else {
-        if (landed.via === "close-pr" && !fetchDev(root).ok)
+    else if (landed.via === "close-pr") {
+        if (fetchDev(root).ok)
+            landing = { fetched: true };
+        else
             ctx.log(`fetch of dev after the close PR failed — origin/${DEV} is stale until the next fetch`);
-        try {
-            worktree = removeWorktree(root, o.fid, o.branch, ctx.log, { landed: true });
+    }
+    // The close is on dev or in its PR: the sync only reports.
+    const level = () => syncLocalDev(root, { runtimeDevPushes: true, ...landing }, ctx.log);
+    const finish = () => {
+        // The book is on dev only once the close landed or its PR merged. The worktree
+        // goes while the lock is still held, so no run of this FID resumes into it.
+        let worktree = null;
+        if (landed.via !== "close-pr-open") {
+            try {
+                worktree = removeWorktree(root, o.fid, o.branch, ctx.log, { landed: true });
+            }
+            catch (err) {
+                ctx.log(`${err.message} — remove ${book} by hand`);
+            }
         }
-        catch (err) {
-            ctx.log(`${err.message} — remove ${book} by hand`);
+        const released = releaseLock(workflowLockPath(root, month, o.fid), {
+            workflow: "ship",
+            fid: o.fid,
+            token,
+        });
+        if (released.removeFailed) {
+            ctx.log("Lock removal failed");
+            return null;
         }
-    }
-    const released = releaseLock(workflowLockPath(root, month, o.fid), {
-        workflow: "ship",
-        fid: o.fid,
-        token,
-    });
-    if (released.removeFailed) {
-        ctx.log("Lock removal failed");
-        return { code: EXIT_FLUSH_FAILED, out: null };
-    }
-    return { code: EXIT.OK, out: { ...out, landed, worktree } };
+        maybePruneDisk(root, ctx.log);
+        return { worktree };
+    };
+    return { code: EXIT.OK, out: { ...out, landed }, level, finish };
 }
 // ---------------------------------------------------------------------------
 // promote
@@ -2954,11 +2996,11 @@ const SESSION_REMOVED_OUTPUT = "with --session-dir: the folder was deleted (fals
  * `--session-dir`: delete the run's session folder. Only a folder directly under
  * `<git common dir>/bkit-outbox/sessions/` is deleted; any other path is kept and logged.
  */
-function sessionRemoval(ctx) {
+function sessionRemoval(ctx, repo = ctx.cwd) {
     const given = str(ctx.flags.sessionDir);
     if (!given)
         return {};
-    const common = git(ctx.cwd, ["rev-parse", "--path-format=absolute", "--git-common-dir"]);
+    const common = git(repo, ["rev-parse", "--path-format=absolute", "--git-common-dir"]);
     const real = (p) => (fs.existsSync(p) ? fs.realpathSync(p) : p);
     const sessions = common === null ? null : real(path.join(common, "bkit-outbox", "sessions"));
     const abs = path.resolve(ctx.cwd, given);
@@ -3022,11 +3064,38 @@ function summaryOrMissing(ctx, rel) {
     }
     return text;
 }
-function finalReturnText(ctx, workflow, parts) {
+function finalReturnText(ctx, workflow, parts, localDev) {
     if (parts === null)
         return {};
+    const body = [...parts];
+    // A runtime that never pushes dev has nothing to say about its local branch.
+    if (localDev !== null && localDev.state !== "not-applicable")
+        body.splice(body.lastIndexOf("## Suggested Replies"), 0, localDev.line);
     const tips = tipsText(false, workflow, ctx.cwd);
-    return { finalReturn: [...parts, ...(tips ? ["## bkit Tips", tips] : [])].join("\n\n") };
+    return { finalReturn: [...body, ...(tips ? ["## bkit Tips", tips] : [])].join("\n\n") };
+}
+/**
+ * A published build / debug close reads local dev against origin/dev again. Other
+ * closes, and a held local-only build, push and fetch nothing: null. So does a run
+ * in place on dev, whose own `branches push --mode=dev` reports after the close.
+ */
+async function closeLocalDev(ctx, input) {
+    const workflow = workflowName(input.workflow);
+    if (workflow !== "build" && workflow !== "debug")
+        return null;
+    if (input.publish === false || input.ending === "held")
+        return null;
+    const { root, tree, status } = whereInTree(ctx.cwd, input);
+    if (activeRecord(tree, input.fid)?.branch === DEV)
+        return null;
+    const recorded = readStatusRows(status)
+        .filter((r) => r.type === "runtime-resolved" && r.workflow === workflow)
+        .at(-1)?.runtimeDevPushes;
+    // With no row, this must answer as `runtime detect` does for `runtimeDevPushes`.
+    const runtimeDevPushes = typeof recorded === "boolean"
+        ? recorded
+        : ["LOCAL", "GITHUB_ACTION", "CLOUD_CURSOR"].includes(classifyAt(root));
+    return syncLocalDev(root, { runtimeDevPushes }, ctx.log);
 }
 // ---------------------------------------------------------------------------
 // input
@@ -3659,6 +3728,7 @@ export const workflowsCommand = {
                 labels: "--question: full label set, or null after a failed read for MCP fallback",
                 trackerState: "--question: Linear or Jira review state; null for GitHub or none",
                 labelsWrite: "--question --post: label and state write result",
+                localDev: "local dev after the record reached dev or a ship-failed PR: {state, reason, line, …}; line is the one-sentence report. null when nothing did",
                 route: "stop: the record is kept (pushed, or left in the run's tree on exit 9, 10 or 11) and the run ends here; workflows route on this, not on the exit code",
                 message: "the line to add to the owner's final message: `Record not pushed: …` on exit 9, 10 or 11, empty otherwise",
                 shared: "--list-stray: the checkout is dev / main / detached (remove nothing)",
@@ -3800,8 +3870,9 @@ export const workflowsCommand = {
                 progressLine: "--record-step: the exact chat progress line after a numbered completion is recorded",
                 landed: "--flush: {ref, via: head-push | close-pr | close-pr-open}",
                 worktree: "--flush: the `bkit worktrees remove` result once the close is on dev; null while the close PR is unmerged or the removal failed",
+                localDev: "--flush and published build / debug closes: local dev afterwards, {state, reason, line, …}; line is the one-sentence report. null for other closes",
                 sessionRemoved: SESSION_REMOVED_OUTPUT,
-                finalReturn: "--final-return: the warning, the summary verbatim, the issue link from {session-dir}/issue-facts.json, `## Suggested Replies` (each --suggest, then the plain-English offer) and `## bkit Tips` (what `bkit tips --workflow` prints, when anything)",
+                finalReturn: "--final-return: the warning, the summary verbatim, the issue link from {session-dir}/issue-facts.json, localDev's line (unless not-applicable), `## Suggested Replies` (each --suggest, then the plain-English offer) and `## bkit Tips` (what `bkit tips --workflow` prints, when anything)",
             },
             textOmit: ["row", "counterRow", "outcomeRow"],
             exitCodes: {
@@ -3840,20 +3911,48 @@ export const workflowsCommand = {
                 if (f.flush === true) {
                     if (input.workflow !== "ship")
                         throw new CommandError(EXIT.USAGE, "--flush is ship only");
+                    // Outlives the run's worktree, which the close's last step removes.
+                    const root = repoRoot(ctx.cwd);
                     const r = await shipClose(ctx, { ...input, branch: str(f.branch) }, str(f.token));
                     if (r.out) {
                         const out = r.out;
-                        const posted = typeof out.comment === "string"
-                            ? await postClose(ctx, input.fid, out)
-                            : { ...out, commentFile: null };
-                        const final = finalReturnText(ctx, input.workflow, finalParts);
-                        ctx.emit({ ...posted, ...final, ...sessionRemoval(ctx) });
+                        // The comment goes out first: the sync's install can take minutes.
+                        let posted;
+                        let localDev = null;
+                        let final = {};
+                        let finished;
+                        try {
+                            try {
+                                posted =
+                                    typeof out.comment === "string"
+                                        ? await postClose({ ...ctx, cwd: root }, input.fid, out)
+                                        : { ...out, commentFile: null };
+                            }
+                            finally {
+                                localDev = (await r.level?.()) ?? null;
+                            }
+                            // Read before the last step: the tips come from the worktree.
+                            final = finalReturnText(ctx, input.workflow, finalParts, localDev);
+                        }
+                        finally {
+                            finished = r.finish?.();
+                        }
+                        if (finished === null)
+                            return EXIT_FLUSH_FAILED;
+                        ctx.emit({
+                            ...posted,
+                            ...finished,
+                            ...(localDev && { localDev }),
+                            ...final,
+                            ...sessionRemoval(ctx, root),
+                        });
                     }
                     return r.code;
                 }
                 const out = await postClose(ctx, input.fid, { ...closeWorkflow(ctx.cwd, input, ctx.log) });
-                const final = finalReturnText(ctx, input.workflow, finalParts);
-                ctx.emit({ ...out, ...final, ...sessionRemoval(ctx) });
+                const localDev = await closeLocalDev(ctx, input);
+                const final = finalReturnText(ctx, input.workflow, finalParts, localDev);
+                ctx.emit({ ...out, localDev, ...final, ...sessionRemoval(ctx) });
                 return EXIT.OK;
             },
         },

### .bkit/core/engine/audits/workflows/workflow-shape.test.ts
diff --git a/.bkit/core/engine/audits/workflows/workflow-shape.test.ts b/.bkit/core/engine/audits/workflows/workflow-shape.test.ts
index 9ae192901..381dc6f81 100644
--- a/.bkit/core/engine/audits/workflows/workflow-shape.test.ts
+++ b/.bkit/core/engine/audits/workflows/workflow-shape.test.ts
@@ -1073,6 +1073,34 @@ describe("pre-worktree commit", () => {
 });
 
 describe("Failure Path", () => {
+  it("every handover that pushes the record ends the final message with its localDev line", () => {
+    const shows = /^(?=.*`localDev\.line`)(?=.*final message)/im;
+    // The question stops of build and debug may take the Failure Path's route, checked here too.
+    const showsOrDelegates = new RegExp(
+      `${shows.source}|Route:? (?:as )?.*\\*\\*Failure Path\\*\\* step 5`,
+      "im",
+    );
+    const sites: Array<[string, RegExp, RegExp]> = [
+      ["design", /Failure Path/, shows],
+      ["plan", /Failure Path/, shows],
+      ["build", /Failure Path/, shows],
+      ["build", /Decision Pause/, showsOrDelegates],
+      ["debug", /Failure Path/, shows],
+      ["debug", /Loop Question/, showsOrDelegates],
+      ["ship", /Failure Path/, shows],
+      ["ship", /Merge Question/, shows],
+    ];
+    const silent = sites.filter(([name, heading, accepted]) => {
+      const lines = section(workflow(name), heading).split("\n");
+      const push = lines.findIndex((l) =>
+        /"\{BKIT\}" workflows handover --post\b.* --(?:push|flush)\b/.test(l),
+      );
+      expect(push, `${name} ${heading}: no pushing handover`).toBeGreaterThanOrEqual(0);
+      return !accepted.test(lines.slice(push + 1).join("\n"));
+    });
+    expect(silent.map(([name, heading]) => `bkit-${name}.md ${heading.source}`)).toEqual([]);
+  });
+
   it.each(PHASES)("%s records the failure through one `workflows fail` call", (name) => {
     const failure = section(workflow(name), /Failure Path/);
     const calls = commandLines(failure, "workflows fail");
@@ -2342,7 +2370,7 @@ describe("diff per reader", () => {
 describe("ship", () => {
   const ship = workflow("ship");
 
-  it("ship has no Failure Diagnose or Failure Remediate step and runs Steps 1-12", () => {
+  it("ship has no Failure Diagnose or Failure Remediate step and runs Steps 1-11", () => {
     expect(ship).not.toContain("Failure Diagnose");
     expect(ship).not.toContain("Failure Remediate");
     expect(ship).not.toContain("ship-failure");
@@ -2350,27 +2378,26 @@ describe("ship", () => {
       .split("\n")
       .filter((l) => /^## \S+ Step \d+ — /.test(l))
       .map((l) => Number(/Step (\d+) —/.exec(l)![1]));
-    expect(numbers).toEqual([1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12]);
-    expect(section(ship, /Step 12 — /)).toContain("Close Workflow");
-    expect(section(ship, /Step 11 — /)).toContain("Update Local Dev");
+    expect(numbers).toEqual([1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11]);
+    expect(section(ship, /Step 11 — /)).toContain("Close Workflow");
   });
 
   it("post-merge check reads the capstone job alone, at the squash commit", () => {
-    const close = section(ship, /Step 12 — Close Workflow/);
+    const close = section(ship, /Step 11 — Close Workflow/);
     expect(close).toContain(
       '"{BKIT}" runs gate --squash-of="{PR_NUMBER}" --repo="{OWNER_REPO}" --capstone-only --record="{STATUS}" --wait',
     );
   });
 
   it("the post-merge gate does its own wait: one command, no separate probe or wait", () => {
-    const close = section(ship, /Step 12 — Close Workflow/);
+    const close = section(ship, /Step 11 — Close Workflow/);
     expect(close.match(/"\{BKIT\}" runs gate /g)).toHaveLength(1);
     expect(close).not.toContain("runs wait");
     expect(close).not.toContain("prs probe");
   });
 
   it("the close removes the worktree and deletes the branch through the command, then leaves it", () => {
-    const close = section(ship, /Step 12 — Close Workflow/);
+    const close = section(ship, /Step 11 — Close Workflow/);
     expect(close).toContain('--branch="{SHIP_BRANCH}"');
     expect(close).toContain('cd "{REPO_ROOT}"; exit $rc');
     expect(ship).not.toContain('"{BKIT}" worktrees remove');
@@ -2379,10 +2406,11 @@ describe("ship", () => {
     expect(ship).not.toContain("push origin --delete");
   });
 
-  it("brings local dev level through `branches sync-dev`, never a checkout", () => {
-    const step11 = section(ship, /Step 11 — Update Local Dev/);
-    expect(step11).toContain('"{BKIT}" branches sync-dev || exit 1');
-    expect(step11).not.toContain('cd "{REPO_ROOT}"');
+  it("brings local dev level through the close, never a checkout", () => {
+    const close = section(ship, /Step 11 — Close Workflow/);
+    expect(close).toContain('"{BKIT}" workflows close --workflow=ship');
+    expect(ship).not.toContain("branches sync-dev");
+    expect(ship).not.toMatch(/git (?:checkout|switch) dev\b/);
   });
 
   it("skill prune warns and carries on rather than stopping the ship", () => {
@@ -2404,7 +2432,7 @@ describe("ship", () => {
   });
 
   it("closes through `workflows close --flush`", () => {
-    const close = section(ship, /Step 12 — Close Workflow/);
+    const close = section(ship, /Step 11 — Close Workflow/);
     expect(close).toContain('"{BKIT}" workflows close --workflow=ship');
     expect(close).toContain('--flush --token="{LOCK_TOKEN}"');
     expect(close).not.toContain("gh pr create");
@@ -2664,6 +2692,20 @@ describe("design and plan close", () => {
     expect(offer, name).toHaveLength(2);
     for (const l of offer) expect(l, name).toContain(file);
   });
+
+  it("shows the landing's localDev line after FINAL_RETURN", () => {
+    for (const name of ["design", "plan"]) {
+      const close = section(workflow(name), /Close Workflow/);
+      const landing = close.slice(close.indexOf(`"{BKIT}" branches land --workflow=${name}`));
+      expect(landing, `bkit-${name}.md holds the landing's line`).toMatch(
+        /`localDev\.line`[^\n]*`LOCAL_DEV_LINE`/,
+      );
+      const final = close.split("\n").find((l) => l.includes("Final return:"));
+      expect(final, `bkit-${name}.md final return`).toMatch(
+        /display `\{FINAL_RETURN\}`[^\n]*`\{LOCAL_DEV_LINE\}`/,
+      );
+    }
+  });
 });
 
 describe("PR fallback", () => {
@@ -3323,6 +3365,27 @@ describe("debug on dev", () => {
     expect(line).toContain("**Action needed — Foreign path:**");
     expect(line).not.toMatch(/→ \*\*Failure Path\*\*/);
   });
+
+  it("shows the last dev-pushing verb's localDev line after the close's", () => {
+    const close = section(debug, /Step 11 — Close Workflow/);
+    const push = close.indexOf('"{BKIT}" branches push --mode=dev');
+    const dispatch = close.indexOf('"{BKIT}" runs dispatch --sha="{DEV_SHA}"');
+    const wait = close.indexOf('"{BKIT}" runs wait --head="{DEV_SHA}" --branch=dev --until');
+    expect(push).toBeGreaterThanOrEqual(0);
+    expect(dispatch).toBeGreaterThan(push);
+    expect(wait).toBeGreaterThan(dispatch);
+    expect(close.slice(push, dispatch), "the push holds its line").toMatch(
+      /`localDev\.line`[^\n]*`LOCAL_DEV_LINE`/,
+    );
+    const afterDispatch = close.slice(dispatch, wait);
+    expect(afterDispatch, "the dispatch replaces the line").toContain("`LOCAL_DEV_LINE`");
+    // A resumed dispatch can print null, which must not erase a held line.
+    expect(afterDispatch).toMatch(
+      /(?:non-null|not null)[^\n]*`localDev\.line`|`localDev\.line`[^\n]*(?:non-null|not null)/,
+    );
+    const final = close.split("\n").find((l) => l.includes("Final return:"));
+    expect(final, "final return").toMatch(/display `\{FINAL_RETURN\}`[^\n]*`\{LOCAL_DEV_LINE\}`/);
+  });
 });
 
 describe("ship deferred sweep base", () => {

### docs/capabilities.md
diff --git a/docs/capabilities.md b/docs/capabilities.md
index bcc86653c..ef7d04d71 100644
--- a/docs/capabilities.md
+++ b/docs/capabilities.md
@@ -89,18 +89,18 @@ Not scanned; run the rollup with `--reachability`.
 
 ## Import-time side effects
 
-17 module-scope side effects in 8 of 141 source files. A call here runs on **import**, not on first use, so every file downstream pays for it, and a test that never touches the thing still has to stub it. Sorted by reach.
+17 module-scope side effects in 8 of 142 source files. A call here runs on **import**, not on first use, so every file downstream pays for it, and a test that never touches the thing still has to stub it. Sorted by reach.
 
 <!-- prettier-ignore -->
 | File | Evaluates at import | Downstream files | of which tests |
 | --- | --- | --- | --- |
-| `.bkit/core/engine/shared/text.ts` | `Symbol` | 273 | 168 |
-| `.bkit/core/engine/checks/after/ci-yml.ts` | `CI_SCRIPT_UNITS.flat` | 251 | 156 |
-| `.bkit/core/engine/checks/tips/index.ts` | `STAR_TIP.replace` | 251 | 156 |
-| `.bkit/core/engine/commands/workflow/branches.ts` | `LEDGERS.map` | 251 | 156 |
-| `.bkit/core/engine/commands/workflow/counters.ts` | `ESCALATE_WORKFLOWS.map` | 251 | 156 |
-| `.bkit/core/engine/commands/workflow/decisions.ts` | `HOOK_CASE_DIR.replace` | 251 | 156 |
-| `.bkit/core/engine/commands/workflow/workflows.ts` | `Error` | 251 | 156 |
+| `.bkit/core/engine/shared/text.ts` | `Symbol` | 276 | 170 |
+| `.bkit/core/engine/checks/after/ci-yml.ts` | `CI_SCRIPT_UNITS.flat` | 254 | 158 |
+| `.bkit/core/engine/checks/tips/index.ts` | `STAR_TIP.replace` | 254 | 158 |
+| `.bkit/core/engine/commands/workflow/branches.ts` | `LEDGERS.map` | 254 | 158 |
+| `.bkit/core/engine/commands/workflow/counters.ts` | `ESCALATE_WORKFLOWS.map` | 254 | 158 |
+| `.bkit/core/engine/commands/workflow/decisions.ts` | `HOOK_CASE_DIR.replace` | 254 | 158 |
+| `.bkit/core/engine/commands/workflow/workflows.ts` | `Error` | 254 | 158 |
 
 1 further file nothing imports, though an entrypoint is supposed to do work when it loads. In the JSON report only.
 
@@ -126,11 +126,11 @@ config:
 flowchart LR
   %% Generated by bkit-graphify-rollup.py — do not edit
   subgraph gn_bkit_core_engine[".bkit/core/engine"]
-    n_bkit_core_engine_checks["checks<br/>377 symbols · 19 files"]
+    n_bkit_core_engine_checks["checks<br/>378 symbols · 19 files"]
     n_bkit_core_engine_cli["cli<br/>33 symbols · 1 files"]
-    n_bkit_core_engine_commands["commands<br/>3088 symbols · 68 files"]
+    n_bkit_core_engine_commands["commands<br/>3130 symbols · 69 files"]
     n_bkit_core_engine_install["install<br/>550 symbols · 22 files"]
-    n_bkit_core_engine_ledgers["ledgers<br/>307 symbols · 6 files"]
+    n_bkit_core_engine_ledgers["ledgers<br/>309 symbols · 6 files"]
     n_bkit_core_engine_render["render<br/>89 symbols · 4 files"]
     n_bkit_core_engine_shared["shared<br/>332 symbols · 15 files<br/>1 open finding"]
     n_bkit_core_engine_tools["tools<br/>193 symbols · 4 files"]
@@ -140,8 +140,8 @@ flowchart LR
     nscripts_gate["gate<br/>98 symbols · 4 files"]
     nscripts_harvest["harvest<br/>178 symbols · 4 files"]
   end
-  n_bkit_core_engine_commands -->|695| n_bkit_core_engine_ledgers
-  n_bkit_core_engine_commands -->|609| n_bkit_core_engine_shared
+  n_bkit_core_engine_commands -->|716| n_bkit_core_engine_ledgers
+  n_bkit_core_engine_commands -->|616| n_bkit_core_engine_shared
   n_bkit_core_engine_commands -->|259| n_bkit_core_engine_install
   n_bkit_core_engine_install -->|212| n_bkit_core_engine_shared
   n_bkit_core_engine_checks -->|171| n_bkit_core_engine_shared
@@ -155,8 +155,8 @@ flowchart LR
   nscripts_harvest -->|20| n_bkit_core_engine_commands
   nscripts_harvest -->|19| n_bkit_core_engine_shared
   n_bkit_core_engine_checks -->|18| n_bkit_core_engine_commands
+  n_bkit_core_engine_install -->|18| n_bkit_core_engine_ledgers
   n_bkit_core_engine_shared -->|16| n_bkit_core_engine_install
-  n_bkit_core_engine_install -->|15| n_bkit_core_engine_ledgers
   n_bkit_core_engine_render -->|15| n_bkit_core_engine_shared
   n_bkit_core_engine_checks -->|15| n_bkit_core_engine_cli
   n_bkit_core_engine_commands -->|15| n_bkit_core_engine_cli
@@ -252,7 +252,7 @@ flowchart LR
     n_bkit_core_engine_commands_comply[".bkit/core/engine/commands/comply<br/>20 symbols · 1 files"]
     n_bkit_core_engine_commands_stats[".bkit/core/engine/commands/stats<br/>13 symbols · 1 files"]
     n_bkit_core_engine_install_placeholders[".bkit/core/engine/install/placeholders<br/>6 symbols · 1 files"]
-    n_bkit_core_engine_ledgers_telemetry[".bkit/core/engine/ledgers/telemetry<br/>153 symbols · 1 files"]
+    n_bkit_core_engine_ledgers_telemetry[".bkit/core/engine/ledgers/telemetry<br/>155 symbols · 1 files"]
   end
   subgraph gn_bkit_core_engine[".bkit/core/engine"]
     subgraph gn_bkit_core_engine_checks[".bkit/core/engine/checks"]
@@ -270,7 +270,7 @@ flowchart LR
         n_bkit_core_engine_checks_before_files["files<br/>19 symbols · 1 files"]
         n_bkit_core_engine_checks_before_repo["repo<br/>19 symbols · 1 files"]
       end
-      n_bkit_core_engine_checks_status_holes["status-holes<br/>57 symbols · 1 files"]
+      n_bkit_core_engine_checks_status_holes["status-holes<br/>58 symbols · 1 files"]
       subgraph gn_bkit_core_engine_checks_tips[".bkit/core/engine/checks/tips"]
         n_bkit_core_engine_checks_tips_catalogue["catalogue<br/>24 symbols · 1 files"]
         n_bkit_core_engine_checks_tips_detect["detect<br/>61 symbols · 1 files"]
@@ -290,7 +290,7 @@ flowchart LR
       n_bkit_core_engine_commands_tips["tips<br/>4 symbols · 1 files"]
       subgraph gn_bkit_core_engine_commands_workflow[".bkit/core/engine/commands/workflow"]
         n_bkit_core_engine_commands_workflow_audit_report["audit-report<br/>27 symbols · 1 files"]
-        n_bkit_core_engine_commands_workflow_branches["branches<br/>163 symbols · 1 files"]
+        n_bkit_core_engine_commands_workflow_branches["branches<br/>165 symbols · 1 files"]
         n_bkit_core_engine_commands_workflow_challenge["challenge<br/>31 symbols · 1 files"]
         n_bkit_core_engine_commands_workflow_compaction_advice["compaction-advice<br/>14 symbols · 1 files"]
         n_bkit_core_engine_commands_workflow_completeness["completeness<br/>5 symbols · 1 files"]
@@ -302,7 +302,8 @@ flowchart LR
         n_bkit_core_engine_commands_workflow_guard["guard<br/>12 symbols · 1 files"]
         n_bkit_core_engine_commands_workflow_issues["issues<br/>51 symbols · 1 files"]
         n_bkit_core_engine_commands_workflow_junit["junit<br/>49 symbols · 1 files"]
-        n_bkit_core_engine_commands_workflow_ledgers["ledgers<br/>153 symbols · 1 files"]
+        n_bkit_core_engine_commands_workflow_ledgers["ledgers<br/>165 symbols · 1 files"]
+        n_bkit_core_engine_commands_workflow_local_dev["local-dev<br/>23 symbols · 1 files"]
         n_bkit_core_engine_commands_workflow_locks["locks<br/>41 symbols · 1 files"]
         n_bkit_core_engine_commands_workflow_loop_defs["loop-defs<br/>9 symbols · 1 files"]
         n_bkit_core_engine_commands_workflow_loops["loops<br/>3 symbols · 1 files"]
@@ -315,7 +316,7 @@ flowchart LR
         n_bkit_core_engine_commands_workflow_review_findings["review-findings<br/>86 symbols · 1 files"]
         n_bkit_core_engine_commands_workflow_roadmap["roadmap<br/>41 symbols · 1 files"]
         n_bkit_core_engine_commands_workflow_run_facts["run-facts<br/>75 symbols · 1 files"]
-        n_bkit_core_engine_commands_workflow_runs["runs<br/>114 symbols · 1 files"]
+        n_bkit_core_engine_commands_workflow_runs["runs<br/>115 symbols · 1 files"]
         n_bkit_core_engine_commands_workflow_runtime["runtime<br/>25 symbols · 1 files"]
         n_bkit_core_engine_commands_workflow_scrub_secrets["scrub-secrets<br/>7 symbols · 1 files"]
         n_bkit_core_engine_commands_workflow_status["status<br/>45 symbols · 1 files"]
@@ -333,8 +334,8 @@ flowchart LR
         n_bkit_core_engine_commands_workflow_tests_jump["tests-jump<br/>7 symbols · 1 files"]
         n_bkit_core_engine_commands_workflow_time_split["time-split<br/>23 symbols · 1 files"]
         n_bkit_core_engine_commands_workflow_tracker["tracker<br/>92 symbols · 1 files"]
-        n_bkit_core_engine_commands_workflow_workflows["workflows<br/>154 symbols · 1 files"]
-        n_bkit_core_engine_commands_workflow_worktrees["worktrees<br/>97 symbols · 1 files"]
+        n_bkit_core_engine_commands_workflow_workflows["workflows<br/>157 symbols · 1 files"]
+        n_bkit_core_engine_commands_workflow_worktrees["worktrees<br/>98 symbols · 1 files"]
       end
     end
     subgraph gn_bkit_core_engine_install[".bkit/core/engine/install"]
@@ -366,7 +367,6 @@ flowchart LR
       n_bkit_core_engine_shared_chats["chats<br/>142 symbols · 1 files"]
       n_bkit_core_engine_shared_json["json<br/>10 symbols · 1 files"]
       n_bkit_core_engine_shared_package_json["package-json<br/>6 symbols · 1 files"]
-      n_bkit_core_engine_shared_package_manager["package-manager<br/>7 symbols · 1 files"]
       n_bkit_core_engine_shared_settings["settings<br/>59 symbols · 1 files"]
     end
     subgraph gn_bkit_core_engine_tools[".bkit/core/engine/tools"]
@@ -377,11 +377,11 @@ flowchart LR
   nscripts_ci["scripts/ci<br/>41 symbols · 6 files"]
   nscripts_gate["scripts/gate<br/>98 symbols · 4 files"]
   nscripts_harvest["scripts/harvest<br/>177 symbols · 3 files"]
-  n_bkit_core_engine_commands_workflow_branches -->|134| n_bkit_core_engine_commands_lib
+  n_bkit_core_engine_commands_workflow_branches -->|133| n_bkit_core_engine_commands_lib
   n_bkit_core_engine_commands_workflow_workflows -->|115| n_bkit_core_engine_commands_lib
-  n_bkit_core_engine_commands_workflow_runs -->|82| n_bkit_core_engine_commands_lib
+  n_bkit_core_engine_commands_workflow_runs -->|84| n_bkit_core_engine_commands_lib
   n_bkit_core_engine_commands_workflow_decisions -->|75| n_bkit_core_engine_commands_workflow_open_decision
-  n_bkit_core_engine_commands_workflow_worktrees -->|61| n_bkit_core_engine_commands_lib
+  n_bkit_core_engine_commands_workflow_worktrees -->|62| n_bkit_core_engine_commands_lib
   n_bkit_core_engine_commands_workflow_ledgers -->|59| n_bkit_core_engine_commands_lib
   n_bkit_core_engine_commands_workflow_summary_findings -->|57| n_bkit_core_engine_commands_workflow_review_findings
   n_bkit_core_engine_commands_workflow_workflows -->|54| n_bkit_core_engine_commands_workflow_run_facts
@@ -390,24 +390,24 @@ flowchart LR
   n_bkit_core_engine_commands_workflow_ledgers -->|46| n_bkit_core_engine_ledgers_status
   n_bkit_core_engine_commands_workflow_tests_base -->|45| n_bkit_core_engine_commands_workflow_junit
   n_bkit_core_engine_commands_workflow_tests -->|43| n_bkit_core_engine_commands_workflow_test_identity
+  n_bkit_core_engine_commands_workflow_workflows -->|43| n_bkit_core_engine_commands_workflow_status
   n_bkit_core_engine_commands_workflow_counters -->|42| n_bkit_core_engine_commands_workflow_status
   n_bkit_core_engine_commands_workflow_issues -->|42| n_bkit_core_engine_commands_workflow_tracker
+  n_bkit_core_engine_commands_workflow_ledgers -->|42| n_bkit_core_engine_ledgers_telemetry
   n_bkit_core_engine_commands_workflow_steps -->|42| n_bkit_core_engine_commands_lib
-  n_bkit_core_engine_commands_workflow_workflows -->|42| n_bkit_core_engine_commands_workflow_status
   n_bkit_core_engine_commands_workflow_counters -->|40| n_bkit_core_engine_ledgers_status
-  n_bkit_core_engine_commands_workflow_ledgers -->|40| n_bkit_core_engine_ledgers_telemetry
   n_bkit_core_engine_commands_ci_ci -->|38| n_bkit_core_engine_commands_lib
+  n_bkit_core_engine_commands_workflow_workflows -->|37| n_bkit_core_engine_commands_workflow_ledgers
   n_bkit_core_engine_commands_workflow_context -->|36| n_bkit_core_engine_commands_workflow_plan_blocks
-  n_bkit_core_engine_commands_workflow_workflows -->|36| n_bkit_core_engine_commands_workflow_ledgers
   n_bkit_core_engine_commands_workflow_challenge -->|35| n_bkit_core_engine_commands_workflow_review_findings
   n_bkit_core_engine_commands_workflow_steps -->|35| n_bkit_core_engine_commands_workflow_review_findings
   n_bkit_core_engine_commands_workflow_workflows -->|35| n_bkit_core_engine_commands_workflow_tracker
+  n_bkit_core_engine_commands_workflow_branches -->|33| n_bkit_core_engine_commands_workflow_worktrees
   n_bkit_core_engine_commands_workflow_decisions -->|33| n_bkit_core_engine_commands_lib
   n_bkit_core_engine_commands_workflow_status -->|33| n_bkit_core_engine_ledgers_status
   n_bkit_core_engine_checks_tips_catalogue -->|32| n_bkit_core_engine_checks_tips_detect
   n_bkit_core_engine_commands_workflow_issues -->|32| n_bkit_core_engine_commands_lib
   n_bkit_core_engine_commands_workflow_context -->|31| n_bkit_core_engine_commands_lib
-  n_bkit_core_engine_commands_workflow_branches -->|30| n_bkit_core_engine_commands_workflow_worktrees
   n_bkit_core_engine_commands_workflow_runs -->|30| n_bkit_core_engine_ledgers_status
   n_bkit_core_engine_commands_workflow_workflows -->|30| n_bkit_core_engine_commands_workflow_locks
   n_bkit_core_engine_commands_workflow_plans -->|29| n_bkit_core_engine_commands_lib
@@ -474,6 +474,7 @@ flowchart LR
   n_bkit_core_engine_commands_workflow_roadmap -->|15| n_bkit_core_engine_ledgers_telemetry
   n_bkit_core_engine_commands_workflow_runs -->|15| n_bkit_core_engine_commands_workflow_status
   n_bkit_core_engine_commands_workflow_tests_changed -->|15| n_bkit_core_engine_commands_lib
+  n_bkit_core_engine_commands_workflow_workflows -->|15| n_bkit_core_engine_commands_workflow_branches
   n_bkit_core_engine_commands_workflow_workflows -->|15| n_bkit_core_engine_commands_workflow_fids
   n_bkit_core_engine_install_modules_core -->|15| n_bkit_core_engine_shared_settings
   n_bkit_core_engine_ledgers_journal -->|15| n_bkit_core_engine_ledgers_telemetry
@@ -501,7 +502,6 @@ flowchart LR
   n_bkit_core_engine_commands_workflow_summary -->|13| n_bkit_core_engine_commands_workflow_summary_findings
   n_bkit_core_engine_commands_workflow_tests -->|13| n_bkit_core_engine_ledgers_status
   n_bkit_core_engine_commands_workflow_tracker -->|13| n_bkit_core_engine_shared_json
-  n_bkit_core_engine_commands_workflow_workflows -->|13| n_bkit_core_engine_commands_workflow_branches
   n_bkit_core_engine_install_modules_core -->|13| n_bkit_core_engine_shared_json
   n_bkit_core_engine_install_modules_core -->|13| n_bkit_core_engine_shared_package_roots
   n_bkit_core_engine_install_modules_index -->|13| n_bkit_core_engine_install_modules_core
@@ -558,12 +558,15 @@ flowchart LR
   n_bkit_core_engine_checks_after_index -->|9| n_bkit_core_engine_checks_before_env
   n_bkit_core_engine_commands_install_install -->|9| n_bkit_core_engine_checks_after_index
   n_bkit_core_engine_commands_install_uninstall -->|9| n_bkit_core_engine_shared_package_roots
+  n_bkit_core_engine_commands_lib -->|9| n_bkit_core_engine_ledgers_telemetry
   n_bkit_core_engine_commands_lib -->|9| n_bkit_core_engine_ledgers_status
   n_bkit_core_engine_commands_workflow_branches -->|9| n_bkit_core_engine_ledgers_telemetry
   n_bkit_core_engine_commands_workflow_compaction_advice -->|9| n_bkit_core_engine_ledgers_status
   n_bkit_core_engine_commands_workflow_context -->|9| n_bkit_core_engine_commands_workflow_scrub_secrets
   n_bkit_core_engine_commands_workflow_decisions -->|9| n_bkit_core_engine_shared_json
   n_bkit_core_engine_commands_workflow_decisions -->|9| n_bkit_core_engine_commands_workflow_status
+  n_bkit_core_engine_commands_workflow_local_dev -->|9| n_bkit_core_engine_commands_lib
+  n_bkit_core_engine_commands_workflow_local_dev -->|9| n_bkit_core_engine_commands_land
   n_bkit_core_engine_commands_workflow_open_decision -->|9| n_bkit_core_engine_commands_workflow_review_findings
   n_bkit_core_engine_commands_workflow_review -->|9| n_bkit_core_engine_commands_lib
   n_bkit_core_engine_commands_workflow_review_findings -->|9| n_bkit_core_engine_commands_workflow_plan_blocks
@@ -573,6 +576,7 @@ flowchart LR
   n_bkit_core_engine_commands_workflow_test_proof -->|9| n_bkit_core_engine_commands_workflow_scrub_secrets
   n_bkit_core_engine_commands_workflow_test_proof -->|9| n_bkit_core_engine_commands_lib
   n_bkit_core_engine_commands_workflow_tracker -->|9| n_bkit_core_engine_commands_workflow_fids
+  n_bkit_core_engine_commands_workflow_worktrees -->|9| n_bkit_core_engine_ledgers_telemetry
   n_bkit_core_engine_install_modules_antigravity -->|9| n_bkit_core_engine_shared_package_roots
   n_bkit_core_engine_install_modules_claude -->|9| n_bkit_core_engine_install_cloud_env
   n_bkit_core_engine_install_modules_claude -->|9| n_bkit_core_engine_shared_package_roots
@@ -622,8 +626,8 @@ flowchart LR
   n_bkit_core_engine_commands_install_upgrade -->|7| n_bkit_core_engine_install_modules_core
   n_bkit_core_engine_commands_stats -->|7| n_bkit_core_engine_commands_analysis
   n_bkit_core_engine_commands_tips -->|7| n_bkit_core_engine_checks_tips_index
-  n_bkit_core_engine_commands_workflow_branches -->|7| n_bkit_core_engine_shared_package_manager
   n_bkit_core_engine_commands_workflow_branches -->|7| n_bkit_core_engine_commands_workflow_locks
+  n_bkit_core_engine_commands_workflow_branches -->|7| n_bkit_core_engine_commands_workflow_local_dev
   n_bkit_core_engine_commands_workflow_branches -->|7| n_bkit_core_engine_commands_workflow_junit
   n_bkit_core_engine_commands_workflow_context -->|7| n_bkit_core_engine_ledgers_status
   n_bkit_core_engine_commands_workflow_disk -->|7| n_bkit_core_engine_commands_lib
@@ -643,7 +647,6 @@ flowchart LR
   n_bkit_core_engine_commands_workflow_tests -->|7| n_bkit_core_engine_shared_settings
   n_bkit_core_engine_commands_workflow_workflows -->|7| n_bkit_core_engine_commands_workflow_worktrees
   n_bkit_core_engine_commands_workflow_workflows -->|7| n_bkit_core_engine_commands_workflow_summary
-  n_bkit_core_engine_commands_workflow_worktrees -->|7| n_bkit_core_engine_ledgers_telemetry
   n_bkit_core_engine_install_modules_cursor -->|7| n_bkit_core_engine_install_write
   n_bkit_core_engine_install_modules_opencode -->|7| n_bkit_core_engine_render_hosts
   n_bkit_core_engine_ledgers_migrate -->|7| n_bkit_core_engine_ledgers_status
@@ -664,7 +667,6 @@ flowchart LR
   n_bkit_core_engine_commands_install_upgrade -->|6| n_bkit_core_engine_install_write
   n_bkit_core_engine_commands_install_upgrade -->|6| n_bkit_core_engine_install_modules_index
   n_bkit_core_engine_commands_land -->|6| n_bkit_core_engine_commands_ci_ci
-  n_bkit_core_engine_commands_lib -->|6| n_bkit_core_engine_ledgers_telemetry
   n_bkit_core_engine_commands_workflow_branches -->|6| n_bkit_core_engine_install_version_file
   n_bkit_core_engine_commands_workflow_challenge -->|6| n_bkit_core_engine_commands_workflow_tests
   n_bkit_core_engine_commands_workflow_challenge -->|6| n_bkit_core_engine_commands_workflow_status
@@ -683,6 +685,7 @@ flowchart LR
   n_bkit_core_engine_commands_workflow_tests -->|6| n_bkit_core_engine_ledgers_telemetry
   n_bkit_core_engine_commands_workflow_tests -->|6| n_bkit_core_engine_commands_workflow_tests_jump
   n_bkit_core_engine_commands_workflow_tracker -->|6| n_bkit_core_engine_shared_settings
+  n_bkit_core_engine_commands_workflow_workflows -->|6| n_bkit_core_engine_commands_workflow_local_dev
   n_bkit_core_engine_commands_workflow_workflows -->|6| n_bkit_core_engine_commands_workflow_prs
   n_bkit_core_engine_commands_workflow_workflows -->|6| n_bkit_core_engine_commands_workflow_steps
   n_bkit_core_engine_commands_workflow_workflows -->|6| n_bkit_core_engine_shared_json
@@ -765,6 +768,7 @@ flowchart LR
   style n_bkit_core_engine_commands_workflow_issues stroke:#1a7f37,stroke-width:2px,fill:#1a7f3714
   style n_bkit_core_engine_commands_workflow_junit stroke:#1a7f37,stroke-width:2px,fill:#1a7f3714
   style n_bkit_core_engine_commands_workflow_ledgers stroke:#1a7f37,stroke-width:2px,fill:#1a7f3714
+  style n_bkit_core_engine_commands_workflow_local_dev stroke:#1a7f37,stroke-width:2px,fill:#1a7f3714
   style n_bkit_core_engine_commands_workflow_locks stroke:#1a7f37,stroke-width:2px,fill:#1a7f3714
   style n_bkit_core_engine_commands_workflow_loop_defs stroke:#1a7f37,stroke-width:2px,fill:#1a7f3714
   style n_bkit_core_engine_commands_workflow_loops stroke:#1a7f37,stroke-width:2px,fill:#1a7f3714
@@ -817,7 +821,6 @@ flowchart LR
   style n_bkit_core_engine_shared_chats stroke:#1a7f37,stroke-width:2px,fill:#1a7f3714
   style n_bkit_core_engine_shared_json stroke:#1a7f37,stroke-width:2px,fill:#1a7f3714
   style n_bkit_core_engine_shared_package_json stroke:#1a7f37,stroke-width:2px,fill:#1a7f3714
-  style n_bkit_core_engine_shared_package_manager stroke:#1a7f37,stroke-width:2px,fill:#1a7f3714
   style n_bkit_core_engine_shared_settings stroke:#1a7f37,stroke-width:2px,fill:#1a7f3714
   style n_bkit_core_engine_tools_instructions stroke:#1a7f37,stroke-width:2px,fill:#1a7f3714
   style n_bkit_core_engine_tools_instructions_sources stroke:#1a7f37,stroke-width:2px,fill:#1a7f3714
@@ -936,7 +939,7 @@ flowchart LR
   linkStyle 109 stroke:#59636e,stroke-width:6px
   linkStyle 110 stroke:#59636e,stroke-width:6px
   linkStyle 111 stroke:#59636e,stroke-width:6px
-  linkStyle 112 stroke:#59636eb3,stroke-width:3px
+  linkStyle 112 stroke:#59636e,stroke-width:6px
   linkStyle 113 stroke:#59636eb3,stroke-width:3px
   linkStyle 114 stroke:#59636eb3,stroke-width:3px
   linkStyle 115 stroke:#59636eb3,stroke-width:3px
@@ -1047,10 +1050,10 @@ flowchart LR
   linkStyle 220 stroke:#59636eb3,stroke-width:3px
   linkStyle 221 stroke:#59636eb3,stroke-width:3px
   linkStyle 222 stroke:#59636eb3,stroke-width:3px
-  linkStyle 223 stroke:#59636e80,stroke-width:2px
-  linkStyle 224 stroke:#59636e80,stroke-width:2px
-  linkStyle 225 stroke:#59636e80,stroke-width:2px
-  linkStyle 226 stroke:#59636e80,stroke-width:2px
+  linkStyle 223 stroke:#59636eb3,stroke-width:3px
+  linkStyle 224 stroke:#59636eb3,stroke-width:3px
+  linkStyle 225 stroke:#59636eb3,stroke-width:3px
+  linkStyle 226 stroke:#59636eb3,stroke-width:3px
   linkStyle 227 stroke:#59636e80,stroke-width:2px
   linkStyle 228 stroke:#59636e80,stroke-width:2px
   linkStyle 229 stroke:#59636e80,stroke-width:2px
@@ -1142,6 +1145,9 @@ flowchart LR
   linkStyle 315 stroke:#59636e80,stroke-width:2px
   linkStyle 316 stroke:#59636e80,stroke-width:2px
   linkStyle 317 stroke:#59636e80,stroke-width:2px
+  linkStyle 318 stroke:#59636e80,stroke-width:2px
+  linkStyle 319 stroke:#59636e80,stroke-width:2px
+  linkStyle 320 stroke:#59636e80,stroke-width:2px
 ```
 
 <!-- graphify:end -->

### .bkit/friction.jsonl
diff --git a/.bkit/friction.jsonl b/.bkit/friction.jsonl
index bc5c08208..9009aaab0 100644
--- a/.bkit/friction.jsonl
+++ b/.bkit/friction.jsonl
@@ -2,6 +2,88 @@
 {"schema":3,"ts":1798585709219,"kind":"friction","key":"tracker-comment/comment-source","repo":"cbartens/bkit","bkit":{"version":"6.3.0"},"by":{"workflow":"build","step":"comment-source"},"category":"tool-failure","scope":"bkit-repo","severity":"MEDIUM","summary":"Workflow comment source unavailable","description":"build comment reporting encountered an exhausted source problem; substantive workflow work continues.","source":"orchestrator","status":"OPEN","remediation":"Inspect tracker availability or local comment state; delivery may start a fresh comment.","references":["https://github.com/cbartens/bkit/issues/688#issuecomment-7857548383"],"recurrenceCount":13,"lastConfirmed":1798585709219}
 {"schema":3,"ts":1798585893042,"kind":"friction","key":"tracker-comment/comment-source","repo":"cbartens/bkit","bkit":{"version":"6.3.0"},"by":{"workflow":"build","step":"comment-source"},"category":"tool-failure","scope":"bkit-repo","severity":"MEDIUM","summary":"Workflow comment source unavailable","description":"build comment reporting encountered an exhausted source problem; substantive workflow work continues.","source":"orchestrator","status":"OPEN","remediation":"Inspect tracker availability or local comment state; delivery may start a fresh comment.","references":["https://github.com/cbartens/bkit/issues/688#issuecomment-7857548383"],"recurrenceCount":14,"lastConfirmed":1798585893042}
 {"schema":3,"ts":1798588779353,"kind":"friction","key":"tracker-comment/comment-source","repo":"cbartens/bkit","bkit":{"version":"6.3.0"},"by":{"workflow":"build","step":"comment-source"},"category":"tool-failure","scope":"bkit-repo","severity":"MEDIUM","summary":"Workflow comment source unavailable","description":"build comment reporting encountered an exhausted source problem; substantive workflow work continues.","source":"orchestrator","status":"OPEN","remediation":"Inspect tracker availability or local comment state; delivery may start a fresh comment.","references":["https://github.com/cbartens/bkit/issues/688#issuecomment-7857548383"],"recurrenceCount":15,"lastConfirmed":1798588779353}
+{"schema":3,"ts":1798597569657,"kind":"friction","key":"tracker-comment/comment-source","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"comment-source"},"category":"tool-failure","scope":"bkit-repo","severity":"MEDIUM","summary":"Workflow comment source unavailable","description":"build comment reporting encountered an exhausted source problem; substantive workflow work continues.","source":"orchestrator","status":"OPEN","remediation":"Inspect tracker availability or local comment state; delivery may start a fresh comment.","references":["https://github.com/cbartens/bkit/issues/849#issuecomment-8207330995"],"recurrenceCount":1}
+{"schema":3,"ts":1798597580378,"kind":"friction","key":"tracker-comment/comment-source","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"comment-source"},"category":"tool-failure","scope":"bkit-repo","severity":"MEDIUM","summary":"Workflow comment source unavailable","description":"build comment reporting encountered an exhausted source problem; substantive workflow work continues.","source":"orchestrator","status":"OPEN","remediation":"Inspect tracker availability or local comment state; delivery may start a fresh comment.","references":["https://github.com/cbartens/bkit/issues/849#issuecomment-8207330995"],"recurrenceCount":2,"lastConfirmed":1798597580378}
+{"schema":3,"ts":1798598089003,"kind":"friction","key":"tracker-comment/comment-source","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"comment-source"},"category":"tool-failure","scope":"bkit-repo","severity":"MEDIUM","summary":"Workflow comment source unavailable","description":"build comment reporting encountered an exhausted source problem; substantive workflow work continues.","source":"orchestrator","status":"OPEN","remediation":"Inspect tracker availability or local comment state; delivery may start a fresh comment.","references":["https://github.com/cbartens/bkit/issues/849#issuecomment-8207330995"],"recurrenceCount":3,"lastConfirmed":1798598089003}
+{"schema":3,"ts":1798598151164,"kind":"friction","key":"owner-pause/build.decision","repo":"cbartens/bkit","bkit":{"version":"6.2.0"},"by":{"workflow":"build","step":"owner-pause"},"category":"human-confirm","scope":"bkit-repo","severity":"LOW","summary":"build paused for the owner at build.decision","description":"The build workflow stopped and asked the owner (`owner-pause` at build.decision).","source":"orchestrator","status":"OPEN","run":{"parentSha":"1f40a58cce0ee871dd4265ed0c615173053f6a19"},"recurrenceCount":47,"lastConfirmed":1798598151164}
+{"schema":3,"ts":1798600069229,"kind":"friction","key":"tracker-comment/comment-source","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"comment-source"},"category":"tool-failure","scope":"bkit-repo","severity":"MEDIUM","summary":"Workflow comment source unavailable","description":"build comment reporting encountered an exhausted source problem; substantive workflow work continues.","source":"orchestrator","status":"OPEN","remediation":"Inspect tracker availability or local comment state; delivery may start a fresh comment.","references":["https://github.com/cbartens/bkit/issues/849#issuecomment-8207330995"],"recurrenceCount":4,"lastConfirmed":1798600069229}
+{"schema":3,"ts":1798600444371,"kind":"friction","key":"tracker-comment/comment-source","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"comment-source"},"category":"tool-failure","scope":"bkit-repo","severity":"MEDIUM","summary":"Workflow comment source unavailable","description":"build comment reporting encountered an exhausted source problem; substantive workflow work continues.","source":"orchestrator","status":"OPEN","remediation":"Inspect tracker availability or local comment state; delivery may start a fresh comment.","references":["https://github.com/cbartens/bkit/issues/849#issuecomment-8207330995"],"recurrenceCount":5,"lastConfirmed":1798600444371}
+{"schema":3,"ts":1798601933300,"kind":"friction","key":"tracker-comment/comment-source","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"comment-source"},"category":"tool-failure","scope":"bkit-repo","severity":"MEDIUM","summary":"Workflow comment source unavailable","description":"build comment reporting encountered an exhausted source problem; substantive workflow work continues.","source":"orchestrator","status":"OPEN","remediation":"Inspect tracker availability or local comment state; delivery may start a fresh comment.","references":["https://github.com/cbartens/bkit/issues/849#issuecomment-8207330995"],"recurrenceCount":6,"lastConfirmed":1798601933300}
+{"schema":3,"ts":1798602149190,"kind":"friction","key":"tracker-comment/comment-source","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"comment-source"},"category":"tool-failure","scope":"bkit-repo","severity":"MEDIUM","summary":"Workflow comment source unavailable","description":"build comment reporting encountered an exhausted source problem; substantive workflow work continues.","source":"orchestrator","status":"OPEN","remediation":"Inspect tracker availability or local comment state; delivery may start a fresh comment.","references":["https://github.com/cbartens/bkit/issues/849#issuecomment-8207330995"],"recurrenceCount":7,"lastConfirmed":1798602149190}
+{"schema":3,"ts":1798602630940,"kind":"friction","key":"tracker-comment/comment-source","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"comment-source"},"category":"tool-failure","scope":"bkit-repo","severity":"MEDIUM","summary":"Workflow comment source unavailable","description":"build comment reporting encountered an exhausted source problem; substantive workflow work continues.","source":"orchestrator","status":"OPEN","remediation":"Inspect tracker availability or local comment state; delivery may start a fresh comment.","references":["https://github.com/cbartens/bkit/issues/849#issuecomment-8207330995"],"recurrenceCount":8,"lastConfirmed":1798602630940}
+{"schema":3,"ts":1798602994456,"kind":"friction","key":"tracker-comment/comment-source","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"comment-source"},"category":"tool-failure","scope":"bkit-repo","severity":"MEDIUM","summary":"Workflow comment source unavailable","description":"build comment reporting encountered an exhausted source problem; substantive workflow work continues.","source":"orchestrator","status":"OPEN","remediation":"Inspect tracker availability or local comment state; delivery may start a fresh comment.","references":["https://github.com/cbartens/bkit/issues/849#issuecomment-8207330995"],"recurrenceCount":9,"lastConfirmed":1798602994456}
+{"schema":3,"ts":1798606024570,"kind":"friction","key":"tracker-comment/comment-source","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"comment-source"},"category":"tool-failure","scope":"bkit-repo","severity":"MEDIUM","summary":"Workflow comment source unavailable","description":"build comment reporting encountered an exhausted source problem; substantive workflow work continues.","source":"orchestrator","status":"OPEN","remediation":"Inspect tracker availability or local comment state; delivery may start a fresh comment.","references":["https://github.com/cbartens/bkit/issues/849#issuecomment-8207330995"],"recurrenceCount":10,"lastConfirmed":1798606024570}
+{"schema":3,"ts":1798606600952,"kind":"friction","key":"tracker-comment/comment-source","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"comment-source"},"category":"tool-failure","scope":"bkit-repo","severity":"MEDIUM","summary":"Workflow comment source unavailable","description":"build comment reporting encountered an exhausted source problem; substantive workflow work continues.","source":"orchestrator","status":"OPEN","remediation":"Inspect tracker availability or local comment state; delivery may start a fresh comment.","references":["https://github.com/cbartens/bkit/issues/849#issuecomment-8207330995"],"recurrenceCount":11,"lastConfirmed":1798606600952}
+{"schema":3,"ts":1798607836088,"kind":"friction","key":"tracker-comment/comment-source","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"comment-source"},"category":"tool-failure","scope":"bkit-repo","severity":"MEDIUM","summary":"Workflow comment source unavailable","description":"build comment reporting encountered an exhausted source problem; substantive workflow work continues.","source":"orchestrator","status":"OPEN","remediation":"Inspect tracker availability or local comment state; delivery may start a fresh comment.","references":["https://github.com/cbartens/bkit/issues/849#issuecomment-8207330995"],"recurrenceCount":12,"lastConfirmed":1798607836088}
+{"schema":3,"ts":1798608052507,"kind":"friction","key":"tracker-comment/comment-source","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"comment-source"},"category":"tool-failure","scope":"bkit-repo","severity":"MEDIUM","summary":"Workflow comment source unavailable","description":"build comment reporting encountered an exhausted source problem; substantive workflow work continues.","source":"orchestrator","status":"OPEN","remediation":"Inspect tracker availability or local comment state; delivery may start a fresh comment.","references":["https://github.com/cbartens/bkit/issues/849#issuecomment-8207330995"],"recurrenceCount":13,"lastConfirmed":1798608052507}
+{"schema":3,"ts":1798609292318,"kind":"friction","key":"tracker-comment/comment-source","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"comment-source"},"category":"tool-failure","scope":"bkit-repo","severity":"MEDIUM","summary":"Workflow comment source unavailable","description":"build comment reporting encountered an exhausted source problem; substantive workflow work continues.","source":"orchestrator","status":"OPEN","remediation":"Inspect tracker availability or local comment state; delivery may start a fresh comment.","references":["https://github.com/cbartens/bkit/issues/849#issuecomment-8207330995"],"recurrenceCount":14,"lastConfirmed":1798609292318}
+{"schema":3,"ts":1798609422194,"kind":"friction","key":"tracker-comment/comment-source","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"comment-source"},"category":"tool-failure","scope":"bkit-repo","severity":"MEDIUM","summary":"Workflow comment source unavailable","description":"build comment reporting encountered an exhausted source problem; substantive workflow work continues.","source":"orchestrator","status":"OPEN","remediation":"Inspect tracker availability or local comment state; delivery may start a fresh comment.","references":["https://github.com/cbartens/bkit/issues/849#issuecomment-8207330995"],"recurrenceCount":15,"lastConfirmed":1798609422194}
+{"schema":3,"ts":1798609871516,"kind":"friction","key":"tracker-comment/comment-source","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"comment-source"},"category":"tool-failure","scope":"bkit-repo","severity":"MEDIUM","summary":"Workflow comment source unavailable","description":"build comment reporting encountered an exhausted source problem; substantive workflow work continues.","source":"orchestrator","status":"OPEN","remediation":"Inspect tracker availability or local comment state; delivery may start a fresh comment.","references":["https://github.com/cbartens/bkit/issues/849#issuecomment-8207330995"],"recurrenceCount":16,"lastConfirmed":1798609871516}
+{"schema":3,"ts":1798610066696,"kind":"friction","key":"tracker-comment/comment-source","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"comment-source"},"category":"tool-failure","scope":"bkit-repo","severity":"MEDIUM","summary":"Workflow comment source unavailable","description":"build comment reporting encountered an exhausted source problem; substantive workflow work continues.","source":"orchestrator","status":"OPEN","remediation":"Inspect tracker availability or local comment state; delivery may start a fresh comment.","references":["https://github.com/cbartens/bkit/issues/849#issuecomment-8207330995"],"recurrenceCount":17,"lastConfirmed":1798610066696}
+{"schema":3,"ts":1798610888457,"kind":"friction","key":"tracker-comment/comment-source","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"comment-source"},"category":"tool-failure","scope":"bkit-repo","severity":"MEDIUM","summary":"Workflow comment source unavailable","description":"build comment reporting encountered an exhausted source problem; substantive workflow work continues.","source":"orchestrator","status":"OPEN","remediation":"Inspect tracker availability or local comment state; delivery may start a fresh comment.","references":["https://github.com/cbartens/bkit/issues/849#issuecomment-8207330995"],"recurrenceCount":18,"lastConfirmed":1798610888457}
+{"schema":3,"ts":1798611011468,"kind":"friction","key":"tracker-comment/comment-source","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"comment-source"},"category":"tool-failure","scope":"bkit-repo","severity":"MEDIUM","summary":"Workflow comment source unavailable","description":"build comment reporting encountered an exhausted source problem; substantive workflow work continues.","source":"orchestrator","status":"OPEN","remediation":"Inspect tracker availability or local comment state; delivery may start a fresh comment.","references":["https://github.com/cbartens/bkit/issues/849#issuecomment-8207330995"],"recurrenceCount":19,"lastConfirmed":1798611011468}
+{"schema":3,"ts":1798611529484,"kind":"friction","key":"tracker-comment/comment-source","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"comment-source"},"category":"tool-failure","scope":"bkit-repo","severity":"MEDIUM","summary":"Workflow comment source unavailable","description":"build comment reporting encountered an exhausted source problem; substantive workflow work continues.","source":"orchestrator","status":"OPEN","remediation":"Inspect tracker availability or local comment state; delivery may start a fresh comment.","references":["https://github.com/cbartens/bkit/issues/849#issuecomment-8207330995"],"recurrenceCount":20,"lastConfirmed":1798611529484}
+{"schema":3,"ts":1798612088747,"kind":"friction","key":"tracker-comment/comment-source","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"comment-source"},"category":"tool-failure","scope":"bkit-repo","severity":"MEDIUM","summary":"Workflow comment source unavailable","description":"build comment reporting encountered an exhausted source problem; substantive workflow work continues.","source":"orchestrator","status":"OPEN","remediation":"Inspect tracker availability or local comment state; delivery may start a fresh comment.","references":["https://github.com/cbartens/bkit/issues/849#issuecomment-8207330995"],"recurrenceCount":21,"lastConfirmed":1798612088747}
+{"schema":3,"ts":1798614805745,"kind":"friction","key":"tracker-comment/comment-source","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"comment-source"},"category":"tool-failure","scope":"bkit-repo","severity":"MEDIUM","summary":"Workflow comment source unavailable","description":"build comment reporting encountered an exhausted source problem; substantive workflow work continues.","source":"orchestrator","status":"OPEN","remediation":"Inspect tracker availability or local comment state; delivery may start a fresh comment.","references":["https://github.com/cbartens/bkit/issues/849#issuecomment-8207330995"],"recurrenceCount":22,"lastConfirmed":1798614805745}
+{"schema":3,"ts":1798615318837,"kind":"friction","key":"tracker-comment/comment-source","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"comment-source"},"category":"tool-failure","scope":"bkit-repo","severity":"MEDIUM","summary":"Workflow comment source unavailable","description":"build comment reporting encountered an exhausted source problem; substantive workflow work continues.","source":"orchestrator","status":"OPEN","remediation":"Inspect tracker availability or local comment state; delivery may start a fresh comment.","references":["https://github.com/cbartens/bkit/issues/849#issuecomment-8207330995"],"recurrenceCount":23,"lastConfirmed":1798615318837}
+{"schema":3,"ts":1798616338678,"kind":"friction","key":"tracker-comment/comment-source","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"comment-source"},"category":"tool-failure","scope":"bkit-repo","severity":"MEDIUM","summary":"Workflow comment source unavailable","description":"build comment reporting encountered an exhausted source problem; substantive workflow work continues.","source":"orchestrator","status":"OPEN","remediation":"Inspect tracker availability or local comment state; delivery may start a fresh comment.","references":["https://github.com/cbartens/bkit/issues/849#issuecomment-8207330995"],"recurrenceCount":24,"lastConfirmed":1798616338678}
+{"schema":3,"ts":1798616820885,"kind":"friction","key":"tracker-comment/comment-source","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"comment-source"},"category":"tool-failure","scope":"bkit-repo","severity":"MEDIUM","summary":"Workflow comment source unavailable","description":"build comment reporting encountered an exhausted source problem; substantive workflow work continues.","source":"orchestrator","status":"OPEN","remediation":"Inspect tracker availability or local comment state; delivery may start a fresh comment.","references":["https://github.com/cbartens/bkit/issues/849#issuecomment-8207330995"],"recurrenceCount":25,"lastConfirmed":1798616820885}
+{"schema":3,"ts":1798618094040,"kind":"friction","key":"tracker-comment/comment-source","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"comment-source"},"category":"tool-failure","scope":"bkit-repo","severity":"MEDIUM","summary":"Workflow comment source unavailable","description":"build comment reporting encountered an exhausted source problem; substantive workflow work continues.","source":"orchestrator","status":"OPEN","remediation":"Inspect tracker availability or local comment state; delivery may start a fresh comment.","references":["https://github.com/cbartens/bkit/issues/849#issuecomment-8207330995"],"recurrenceCount":26,"lastConfirmed":1798618094040}
+{"schema":3,"ts":1798618411403,"kind":"friction","key":"tracker-comment/comment-source","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"comment-source"},"category":"tool-failure","scope":"bkit-repo","severity":"MEDIUM","summary":"Workflow comment source unavailable","description":"build comment reporting encountered an exhausted source problem; substantive workflow work continues.","source":"orchestrator","status":"OPEN","remediation":"Inspect tracker availability or local comment state; delivery may start a fresh comment.","references":["https://github.com/cbartens/bkit/issues/849#issuecomment-8207330995"],"recurrenceCount":27,"lastConfirmed":1798618411403}
+{"schema":3,"ts":1798621603547,"kind":"friction","key":"tracker-comment/comment-source","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"comment-source"},"category":"tool-failure","scope":"bkit-repo","severity":"MEDIUM","summary":"Workflow comment source unavailable","description":"build comment reporting encountered an exhausted source problem; substantive workflow work continues.","source":"orchestrator","status":"OPEN","remediation":"Inspect tracker availability or local comment state; delivery may start a fresh comment.","references":["https://github.com/cbartens/bkit/issues/849#issuecomment-8207330995"],"recurrenceCount":28,"lastConfirmed":1798621603547}
+{"schema":3,"ts":1798622034871,"kind":"friction","key":"tracker-comment/comment-source","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"comment-source"},"category":"tool-failure","scope":"bkit-repo","severity":"MEDIUM","summary":"Workflow comment source unavailable","description":"build comment reporting encountered an exhausted source problem; substantive workflow work continues.","source":"orchestrator","status":"OPEN","remediation":"Inspect tracker availability or local comment state; delivery may start a fresh comment.","references":["https://github.com/cbartens/bkit/issues/849#issuecomment-8207330995"],"recurrenceCount":29,"lastConfirmed":1798622034871}
+{"schema":3,"ts":1798622377630,"kind":"friction","key":"tracker-comment/comment-source","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"comment-source"},"category":"tool-failure","scope":"bkit-repo","severity":"MEDIUM","summary":"Workflow comment source unavailable","description":"build comment reporting encountered an exhausted source problem; substantive workflow work continues.","source":"orchestrator","status":"OPEN","remediation":"Inspect tracker availability or local comment state; delivery may start a fresh comment.","references":["https://github.com/cbartens/bkit/issues/849#issuecomment-8207330995"],"recurrenceCount":30,"lastConfirmed":1798622377630}
+{"schema":3,"ts":1798622729996,"kind":"friction","key":"tracker-comment/comment-source","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"comment-source"},"category":"tool-failure","scope":"bkit-repo","severity":"MEDIUM","summary":"Workflow comment source unavailable","description":"build comment reporting encountered an exhausted source problem; substantive workflow work continues.","source":"orchestrator","status":"OPEN","remediation":"Inspect tracker availability or local comment state; delivery may start a fresh comment.","references":["https://github.com/cbartens/bkit/issues/849#issuecomment-8207330995"],"recurrenceCount":31,"lastConfirmed":1798622729996}
+{"schema":3,"ts":1798624662748,"kind":"friction","key":"tracker-comment/comment-source","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"comment-source"},"category":"tool-failure","scope":"bkit-repo","severity":"MEDIUM","summary":"Workflow comment source unavailable","description":"build comment reporting encountered an exhausted source problem; substantive workflow work continues.","source":"orchestrator","status":"OPEN","remediation":"Inspect tracker availability or local comment state; delivery may start a fresh comment.","references":["https://github.com/cbartens/bkit/issues/849#issuecomment-8207330995"],"recurrenceCount":32,"lastConfirmed":1798624662748}
+{"schema":3,"ts":1798625116885,"kind":"friction","key":"tracker-comment/comment-source","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"comment-source"},"category":"tool-failure","scope":"bkit-repo","severity":"MEDIUM","summary":"Workflow comment source unavailable","description":"build comment reporting encountered an exhausted source problem; substantive workflow work continues.","source":"orchestrator","status":"OPEN","remediation":"Inspect tracker availability or local comment state; delivery may start a fresh comment.","references":["https://github.com/cbartens/bkit/issues/849#issuecomment-8207330995"],"recurrenceCount":33,"lastConfirmed":1798625116885}
+{"schema":3,"ts":1798626474709,"kind":"friction","key":"tracker-comment/comment-source","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"comment-source"},"category":"tool-failure","scope":"bkit-repo","severity":"MEDIUM","summary":"Workflow comment source unavailable","description":"build comment reporting encountered an exhausted source problem; substantive workflow work continues.","source":"orchestrator","status":"OPEN","remediation":"Inspect tracker availability or local comment state; delivery may start a fresh comment.","references":["https://github.com/cbartens/bkit/issues/849#issuecomment-8207330995"],"recurrenceCount":34,"lastConfirmed":1798626474709}
+{"schema":3,"ts":1798626997815,"kind":"friction","key":"tracker-comment/comment-source","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"comment-source"},"category":"tool-failure","scope":"bkit-repo","severity":"MEDIUM","summary":"Workflow comment source unavailable","description":"build comment reporting encountered an exhausted source problem; substantive workflow work continues.","source":"orchestrator","status":"OPEN","remediation":"Inspect tracker availability or local comment state; delivery may start a fresh comment.","references":["https://github.com/cbartens/bkit/issues/849#issuecomment-8207330995"],"recurrenceCount":35,"lastConfirmed":1798626997815}
+{"schema":3,"ts":1798629630584,"kind":"friction","key":"tracker-comment/comment-source","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"comment-source"},"category":"tool-failure","scope":"bkit-repo","severity":"MEDIUM","summary":"Workflow comment source unavailable","description":"build comment reporting encountered an exhausted source problem; substantive workflow work continues.","source":"orchestrator","status":"OPEN","remediation":"Inspect tracker availability or local comment state; delivery may start a fresh comment.","references":["https://github.com/cbartens/bkit/issues/849#issuecomment-8207330995"],"recurrenceCount":36,"lastConfirmed":1798629630584}
+{"schema":3,"ts":1798630084887,"kind":"friction","key":"tracker-comment/comment-source","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"comment-source"},"category":"tool-failure","scope":"bkit-repo","severity":"MEDIUM","summary":"Workflow comment source unavailable","description":"build comment reporting encountered an exhausted source problem; substantive workflow work continues.","source":"orchestrator","status":"OPEN","remediation":"Inspect tracker availability or local comment state; delivery may start a fresh comment.","references":["https://github.com/cbartens/bkit/issues/849#issuecomment-8207330995"],"recurrenceCount":37,"lastConfirmed":1798630084887}
+{"schema":3,"ts":1798631418430,"kind":"friction","key":"tracker-comment/comment-source","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"comment-source"},"category":"tool-failure","scope":"bkit-repo","severity":"MEDIUM","summary":"Workflow comment source unavailable","description":"build comment reporting encountered an exhausted source problem; substantive workflow work continues.","source":"orchestrator","status":"OPEN","remediation":"Inspect tracker availability or local comment state; delivery may start a fresh comment.","references":["https://github.com/cbartens/bkit/issues/849#issuecomment-8207330995"],"recurrenceCount":38,"lastConfirmed":1798631418430}
+{"schema":3,"ts":1798632162979,"kind":"friction","key":"tracker-comment/comment-source","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"comment-source"},"category":"tool-failure","scope":"bkit-repo","severity":"MEDIUM","summary":"Workflow comment source unavailable","description":"build comment reporting encountered an exhausted source problem; substantive workflow work continues.","source":"orchestrator","status":"OPEN","remediation":"Inspect tracker availability or local comment state; delivery may start a fresh comment.","references":["https://github.com/cbartens/bkit/issues/849#issuecomment-8207330995"],"recurrenceCount":39,"lastConfirmed":1798632162979}
+{"schema":3,"ts":1798633541733,"kind":"friction","key":"tracker-comment/comment-source","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"comment-source"},"category":"tool-failure","scope":"bkit-repo","severity":"MEDIUM","summary":"Workflow comment source unavailable","description":"build comment reporting encountered an exhausted source problem; substantive workflow work continues.","source":"orchestrator","status":"OPEN","remediation":"Inspect tracker availability or local comment state; delivery may start a fresh comment.","references":["https://github.com/cbartens/bkit/issues/849#issuecomment-8207330995"],"recurrenceCount":40,"lastConfirmed":1798633541733}
+{"schema":3,"ts":1798634297413,"kind":"friction","key":"tracker-comment/comment-source","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"comment-source"},"category":"tool-failure","scope":"bkit-repo","severity":"MEDIUM","summary":"Workflow comment source unavailable","description":"build comment reporting encountered an exhausted source problem; substantive workflow work continues.","source":"orchestrator","status":"OPEN","remediation":"Inspect tracker availability or local comment state; delivery may start a fresh comment.","references":["https://github.com/cbartens/bkit/issues/849#issuecomment-8207330995"],"recurrenceCount":41,"lastConfirmed":1798634297413}
+{"schema":3,"ts":1798635695105,"kind":"friction","key":"tracker-comment/comment-source","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"comment-source"},"category":"tool-failure","scope":"bkit-repo","severity":"MEDIUM","summary":"Workflow comment source unavailable","description":"build comment reporting encountered an exhausted source problem; substantive workflow work continues.","source":"orchestrator","status":"OPEN","remediation":"Inspect tracker availability or local comment state; delivery may start a fresh comment.","references":["https://github.com/cbartens/bkit/issues/849#issuecomment-8207330995"],"recurrenceCount":42,"lastConfirmed":1798635695105}
+{"schema":3,"ts":1798636613545,"kind":"friction","key":"tracker-comment/comment-source","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"comment-source"},"category":"tool-failure","scope":"bkit-repo","severity":"MEDIUM","summary":"Workflow comment source unavailable","description":"build comment reporting encountered an exhausted source problem; substantive workflow work continues.","source":"orchestrator","status":"OPEN","remediation":"Inspect tracker availability or local comment state; delivery may start a fresh comment.","references":["https://github.com/cbartens/bkit/issues/849#issuecomment-8207330995"],"recurrenceCount":43,"lastConfirmed":1798636613545}
+{"schema":3,"ts":1798637142630,"kind":"friction","key":"tracker-comment/comment-source","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"comment-source"},"category":"tool-failure","scope":"bkit-repo","severity":"MEDIUM","summary":"Workflow comment source unavailable","description":"build comment reporting encountered an exhausted source problem; substantive workflow work continues.","source":"orchestrator","status":"OPEN","remediation":"Inspect tracker availability or local comment state; delivery may start a fresh comment.","references":["https://github.com/cbartens/bkit/issues/849#issuecomment-8207330995"],"recurrenceCount":44,"lastConfirmed":1798637142630}
+{"schema":3,"ts":1798637984769,"kind":"friction","key":"tracker-comment/comment-source","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"comment-source"},"category":"tool-failure","scope":"bkit-repo","severity":"MEDIUM","summary":"Workflow comment source unavailable","description":"build comment reporting encountered an exhausted source problem; substantive workflow work continues.","source":"orchestrator","status":"OPEN","remediation":"Inspect tracker availability or local comment state; delivery may start a fresh comment.","references":["https://github.com/cbartens/bkit/issues/849#issuecomment-8207330995"],"recurrenceCount":45,"lastConfirmed":1798637984769}
+{"schema":3,"ts":1798638471898,"kind":"friction","key":"tracker-comment/comment-source","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"comment-source"},"category":"tool-failure","scope":"bkit-repo","severity":"MEDIUM","summary":"Workflow comment source unavailable","description":"build comment reporting encountered an exhausted source problem; substantive workflow work continues.","source":"orchestrator","status":"OPEN","remediation":"Inspect tracker availability or local comment state; delivery may start a fresh comment.","references":["https://github.com/cbartens/bkit/issues/849#issuecomment-8207330995"],"recurrenceCount":46,"lastConfirmed":1798638471898}
+{"schema":3,"ts":1798640496644,"kind":"friction","key":"tracker-comment/comment-source","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"comment-source"},"category":"tool-failure","scope":"bkit-repo","severity":"MEDIUM","summary":"Workflow comment source unavailable","description":"build comment reporting encountered an exhausted source problem; substantive workflow work continues.","source":"orchestrator","status":"OPEN","remediation":"Inspect tracker availability or local comment state; delivery may start a fresh comment.","references":["https://github.com/cbartens/bkit/issues/849#issuecomment-8207330995"],"recurrenceCount":47,"lastConfirmed":1798640496644}
+{"schema":3,"ts":1798641110538,"kind":"friction","key":"tracker-comment/comment-source","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"comment-source"},"category":"tool-failure","scope":"bkit-repo","severity":"MEDIUM","summary":"Workflow comment source unavailable","description":"build comment reporting encountered an exhausted source problem; substantive workflow work continues.","source":"orchestrator","status":"OPEN","remediation":"Inspect tracker availability or local comment state; delivery may start a fresh comment.","references":["https://github.com/cbartens/bkit/issues/849#issuecomment-8207330995"],"recurrenceCount":48,"lastConfirmed":1798641110538}
+{"schema":3,"ts":1798643693294,"kind":"friction","key":"tracker-comment/comment-source","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"comment-source"},"category":"tool-failure","scope":"bkit-repo","severity":"MEDIUM","summary":"Workflow comment source unavailable","description":"build comment reporting encountered an exhausted source problem; substantive workflow work continues.","source":"orchestrator","status":"OPEN","remediation":"Inspect tracker availability or local comment state; delivery may start a fresh comment.","references":["https://github.com/cbartens/bkit/issues/849#issuecomment-8207330995"],"recurrenceCount":49,"lastConfirmed":1798643693294}
+{"schema":3,"ts":1798644051352,"kind":"friction","key":"tracker-comment/comment-source","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"comment-source"},"category":"tool-failure","scope":"bkit-repo","severity":"MEDIUM","summary":"Workflow comment source unavailable","description":"build comment reporting encountered an exhausted source problem; substantive workflow work continues.","source":"orchestrator","status":"OPEN","remediation":"Inspect tracker availability or local comment state; delivery may start a fresh comment.","references":["https://github.com/cbartens/bkit/issues/849#issuecomment-8207330995"],"recurrenceCount":50,"lastConfirmed":1798644051352}
+{"schema":3,"ts":1798645928971,"kind":"friction","key":"tracker-comment/comment-source","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"comment-source"},"category":"tool-failure","scope":"bkit-repo","severity":"MEDIUM","summary":"Workflow comment source unavailable","description":"build comment reporting encountered an exhausted source problem; substantive workflow work continues.","source":"orchestrator","status":"OPEN","remediation":"Inspect tracker availability or local comment state; delivery may start a fresh comment.","references":["https://github.com/cbartens/bkit/issues/849#issuecomment-8207330995"],"recurrenceCount":51,"lastConfirmed":1798645928971}
+{"schema":3,"ts":1798646585885,"kind":"friction","key":"tracker-comment/comment-source","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"comment-source"},"category":"tool-failure","scope":"bkit-repo","severity":"MEDIUM","summary":"Workflow comment source unavailable","description":"build comment reporting encountered an exhausted source problem; substantive workflow work continues.","source":"orchestrator","status":"OPEN","remediation":"Inspect tracker availability or local comment state; delivery may start a fresh comment.","references":["https://github.com/cbartens/bkit/issues/849#issuecomment-8207330995"],"recurrenceCount":52,"lastConfirmed":1798646585885}
+{"schema":3,"ts":1798649026632,"kind":"friction","key":"tracker-comment/comment-source","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"comment-source"},"category":"tool-failure","scope":"bkit-repo","severity":"MEDIUM","summary":"Workflow comment source unavailable","description":"build comment reporting encountered an exhausted source problem; substantive workflow work continues.","source":"orchestrator","status":"OPEN","remediation":"Inspect tracker availability or local comment state; delivery may start a fresh comment.","references":["https://github.com/cbartens/bkit/issues/849#issuecomment-8207330995"],"recurrenceCount":53,"lastConfirmed":1798649026632}
+{"schema":3,"ts":1798649887927,"kind":"friction","key":"tracker-comment/comment-source","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"comment-source"},"category":"tool-failure","scope":"bkit-repo","severity":"MEDIUM","summary":"Workflow comment source unavailable","description":"build comment reporting encountered an exhausted source problem; substantive workflow work continues.","source":"orchestrator","status":"OPEN","remediation":"Inspect tracker availability or local comment state; delivery may start a fresh comment.","references":["https://github.com/cbartens/bkit/issues/849#issuecomment-8207330995"],"recurrenceCount":54,"lastConfirmed":1798649887927}
+{"schema":3,"ts":1798651345487,"kind":"friction","key":"tracker-comment/comment-source","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"comment-source"},"category":"tool-failure","scope":"bkit-repo","severity":"MEDIUM","summary":"Workflow comment source unavailable","description":"build comment reporting encountered an exhausted source problem; substantive workflow work continues.","source":"orchestrator","status":"OPEN","remediation":"Inspect tracker availability or local comment state; delivery may start a fresh comment.","references":["https://github.com/cbartens/bkit/issues/849#issuecomment-8207330995"],"recurrenceCount":55,"lastConfirmed":1798651345487}
+{"schema":3,"ts":1798652236029,"kind":"friction","key":"tracker-comment/comment-source","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"comment-source"},"category":"tool-failure","scope":"bkit-repo","severity":"MEDIUM","summary":"Workflow comment source unavailable","description":"build comment reporting encountered an exhausted source problem; substantive workflow work continues.","source":"orchestrator","status":"OPEN","remediation":"Inspect tracker availability or local comment state; delivery may start a fresh comment.","references":["https://github.com/cbartens/bkit/issues/849#issuecomment-8207330995"],"recurrenceCount":56,"lastConfirmed":1798652236029}
+{"schema":3,"ts":1798653673930,"kind":"friction","key":"tracker-comment/comment-source","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"comment-source"},"category":"tool-failure","scope":"bkit-repo","severity":"MEDIUM","summary":"Workflow comment source unavailable","description":"build comment reporting encountered an exhausted source problem; substantive workflow work continues.","source":"orchestrator","status":"OPEN","remediation":"Inspect tracker availability or local comment state; delivery may start a fresh comment.","references":["https://github.com/cbartens/bkit/issues/849#issuecomment-8207330995"],"recurrenceCount":57,"lastConfirmed":1798653673930}
+{"schema":3,"ts":1798653845021,"kind":"friction","key":"tracker-comment/comment-source","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"comment-source"},"category":"tool-failure","scope":"bkit-repo","severity":"MEDIUM","summary":"Workflow comment source unavailable","description":"build comment reporting encountered an exhausted source problem; substantive workflow work continues.","source":"orchestrator","status":"OPEN","remediation":"Inspect tracker availability or local comment state; delivery may start a fresh comment.","references":["https://github.com/cbartens/bkit/issues/849#issuecomment-8207330995"],"recurrenceCount":58,"lastConfirmed":1798653845021}
+{"schema":3,"ts":1798654078741,"kind":"friction","key":"tracker-comment/comment-source","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"comment-source"},"category":"tool-failure","scope":"bkit-repo","severity":"MEDIUM","summary":"Workflow comment source unavailable","description":"build comment reporting encountered an exhausted source problem; substantive workflow work continues.","source":"orchestrator","status":"OPEN","remediation":"Inspect tracker availability or local comment state; delivery may start a fresh comment.","references":["https://github.com/cbartens/bkit/issues/849#issuecomment-8207330995"],"recurrenceCount":59,"lastConfirmed":1798654078741}
+{"schema":3,"ts":1798654088489,"kind":"friction","key":"tracker-comment/comment-source","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"comment-source"},"category":"tool-failure","scope":"bkit-repo","severity":"MEDIUM","summary":"Workflow comment source unavailable","description":"build comment reporting encountered an exhausted source problem; substantive workflow work continues.","source":"orchestrator","status":"OPEN","remediation":"Inspect tracker availability or local comment state; delivery may start a fresh comment.","references":["https://github.com/cbartens/bkit/issues/849#issuecomment-8207330995"],"recurrenceCount":60,"lastConfirmed":1798654088489}
+{"schema":3,"ts":1798654949902,"kind":"friction","key":"tracker-comment/comment-source","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"comment-source"},"category":"tool-failure","scope":"bkit-repo","severity":"MEDIUM","summary":"Workflow comment source unavailable","description":"build comment reporting encountered an exhausted source problem; substantive workflow work continues.","source":"orchestrator","status":"OPEN","remediation":"Inspect tracker availability or local comment state; delivery may start a fresh comment.","references":["https://github.com/cbartens/bkit/issues/849#issuecomment-8207330995"],"recurrenceCount":61,"lastConfirmed":1798654949902}
+{"schema":3,"ts":1798655078565,"kind":"friction","key":"tracker-comment/comment-source","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"comment-source"},"category":"tool-failure","scope":"bkit-repo","severity":"MEDIUM","summary":"Workflow comment source unavailable","description":"build comment reporting encountered an exhausted source problem; substantive workflow work continues.","source":"orchestrator","status":"OPEN","remediation":"Inspect tracker availability or local comment state; delivery may start a fresh comment.","references":["https://github.com/cbartens/bkit/issues/849#issuecomment-8207330995"],"recurrenceCount":62,"lastConfirmed":1798655078565}
+{"schema":3,"ts":1798660120370,"kind":"friction","key":"tracker-comment/comment-source","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"comment-source"},"category":"tool-failure","scope":"bkit-repo","severity":"MEDIUM","summary":"Workflow comment source unavailable","description":"build comment reporting encountered an exhausted source problem; substantive workflow work continues.","source":"orchestrator","status":"OPEN","remediation":"Inspect tracker availability or local comment state; delivery may start a fresh comment.","references":["https://github.com/cbartens/bkit/issues/849#issuecomment-8207330995"],"recurrenceCount":63,"lastConfirmed":1798660120370}
+{"schema":3,"ts":1798660393386,"kind":"friction","key":"tracker-comment/comment-source","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"comment-source"},"category":"tool-failure","scope":"bkit-repo","severity":"MEDIUM","summary":"Workflow comment source unavailable","description":"build comment reporting encountered an exhausted source problem; substantive workflow work continues.","source":"orchestrator","status":"OPEN","remediation":"Inspect tracker availability or local comment state; delivery may start a fresh comment.","references":["https://github.com/cbartens/bkit/issues/849#issuecomment-8207330995"],"recurrenceCount":64,"lastConfirmed":1798660393386}
+{"schema":3,"ts":1798661371600,"kind":"friction","key":"tracker-comment/comment-source","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"comment-source"},"category":"tool-failure","scope":"bkit-repo","severity":"MEDIUM","summary":"Workflow comment source unavailable","description":"build comment reporting encountered an exhausted source problem; substantive workflow work continues.","source":"orchestrator","status":"OPEN","remediation":"Inspect tracker availability or local comment state; delivery may start a fresh comment.","references":["https://github.com/cbartens/bkit/issues/849#issuecomment-8207330995"],"recurrenceCount":65,"lastConfirmed":1798661371600}
+{"schema":3,"ts":1798661993140,"kind":"friction","key":"tracker-comment/comment-source","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"comment-source"},"category":"tool-failure","scope":"bkit-repo","severity":"MEDIUM","summary":"Workflow comment source unavailable","description":"build comment reporting encountered an exhausted source problem; substantive workflow work continues.","source":"orchestrator","status":"OPEN","remediation":"Inspect tracker availability or local comment state; delivery may start a fresh comment.","references":["https://github.com/cbartens/bkit/issues/849#issuecomment-8207330995"],"recurrenceCount":66,"lastConfirmed":1798661993140}
+{"schema":3,"ts":1798664352922,"kind":"friction","key":"tracker-comment/comment-source","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"comment-source"},"category":"tool-failure","scope":"bkit-repo","severity":"MEDIUM","summary":"Workflow comment source unavailable","description":"build comment reporting encountered an exhausted source problem; substantive workflow work continues.","source":"orchestrator","status":"OPEN","remediation":"Inspect tracker availability or local comment state; delivery may start a fresh comment.","references":["https://github.com/cbartens/bkit/issues/849#issuecomment-8207330995"],"recurrenceCount":67,"lastConfirmed":1798664352922}
+{"schema":3,"ts":1798665768019,"kind":"friction","key":"tracker-comment/comment-source","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"comment-source"},"category":"tool-failure","scope":"bkit-repo","severity":"MEDIUM","summary":"Workflow comment source unavailable","description":"build comment reporting encountered an exhausted source problem; substantive workflow work continues.","source":"orchestrator","status":"OPEN","remediation":"Inspect tracker availability or local comment state; delivery may start a fresh comment.","references":["https://github.com/cbartens/bkit/issues/849#issuecomment-8207330995"],"recurrenceCount":68,"lastConfirmed":1798665768019}
+{"schema":3,"ts":1798665945312,"kind":"friction","key":"tracker-comment/comment-source","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"comment-source"},"category":"tool-failure","scope":"bkit-repo","severity":"MEDIUM","summary":"Workflow comment source unavailable","description":"build comment reporting encountered an exhausted source problem; substantive workflow work continues.","source":"orchestrator","status":"OPEN","remediation":"Inspect tracker availability or local comment state; delivery may start a fresh comment.","references":["https://github.com/cbartens/bkit/issues/849#issuecomment-8207330995"],"recurrenceCount":69,"lastConfirmed":1798665945312}
+{"schema":3,"ts":1798667739721,"kind":"friction","key":"tracker-comment/comment-source","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"comment-source"},"category":"tool-failure","scope":"bkit-repo","severity":"MEDIUM","summary":"Workflow comment source unavailable","description":"build comment reporting encountered an exhausted source problem; substantive workflow work continues.","source":"orchestrator","status":"OPEN","remediation":"Inspect tracker availability or local comment state; delivery may start a fresh comment.","references":["https://github.com/cbartens/bkit/issues/849#issuecomment-8207330995"],"recurrenceCount":70,"lastConfirmed":1798667739721}
+{"schema":3,"ts":1798668398660,"kind":"friction","key":"tracker-comment/comment-source","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"comment-source"},"category":"tool-failure","scope":"bkit-repo","severity":"MEDIUM","summary":"Workflow comment source unavailable","description":"build comment reporting encountered an exhausted source problem; substantive workflow work continues.","source":"orchestrator","status":"OPEN","remediation":"Inspect tracker availability or local comment state; delivery may start a fresh comment.","references":["https://github.com/cbartens/bkit/issues/849#issuecomment-8207330995"],"recurrenceCount":71,"lastConfirmed":1798668398660}
+{"schema":3,"ts":1798669921389,"kind":"friction","key":"tracker-comment/comment-source","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"comment-source"},"category":"tool-failure","scope":"bkit-repo","severity":"MEDIUM","summary":"Workflow comment source unavailable","description":"build comment reporting encountered an exhausted source problem; substantive workflow work continues.","source":"orchestrator","status":"OPEN","remediation":"Inspect tracker availability or local comment state; delivery may start a fresh comment.","references":["https://github.com/cbartens/bkit/issues/849#issuecomment-8207330995"],"recurrenceCount":72,"lastConfirmed":1798669921389}
+{"schema":3,"ts":1798670783836,"kind":"friction","key":"tracker-comment/comment-source","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"comment-source"},"category":"tool-failure","scope":"bkit-repo","severity":"MEDIUM","summary":"Workflow comment source unavailable","description":"build comment reporting encountered an exhausted source problem; substantive workflow work continues.","source":"orchestrator","status":"OPEN","remediation":"Inspect tracker availability or local comment state; delivery may start a fresh comment.","references":["https://github.com/cbartens/bkit/issues/849#issuecomment-8207330995"],"recurrenceCount":73,"lastConfirmed":1798670783836}
+{"schema":3,"ts":1798670845985,"kind":"friction","key":"owner-pause/build.decision","repo":"cbartens/bkit","bkit":{"version":"6.2.0"},"by":{"workflow":"build","step":"owner-pause"},"category":"human-confirm","scope":"bkit-repo","severity":"LOW","summary":"build paused for the owner at build.decision","description":"The build workflow stopped and asked the owner (`owner-pause` at build.decision).","source":"orchestrator","status":"OPEN","run":{"parentSha":"1f40a58cce0ee871dd4265ed0c615173053f6a19"},"recurrenceCount":48,"lastConfirmed":1798670845985}
+{"schema":3,"ts":1798671343483,"kind":"friction","key":"tracker-comment/comment-source","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"comment-source"},"category":"tool-failure","scope":"bkit-repo","severity":"MEDIUM","summary":"Workflow comment source unavailable","description":"build comment reporting encountered an exhausted source problem; substantive workflow work continues.","source":"orchestrator","status":"OPEN","remediation":"Inspect tracker availability or local comment state; delivery may start a fresh comment.","references":["https://github.com/cbartens/bkit/issues/849#issuecomment-8207330995"],"recurrenceCount":74,"lastConfirmed":1798671343483}
+{"schema":3,"ts":1798672006944,"kind":"friction","key":"steps-finish/build-plan-tasks","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"build-plan-tasks"},"category":"agent-rework","scope":"bkit-repo","severity":"LOW","summary":"a code step edited a planned test case","description":"`bkit steps finish` refused build-plan-tasks with exit 11: `.bkit/core/engine/commands/workflow/workflows-close.test.ts` \"the ship close posts its comment before the local dev install runs\" changed after the group's red; the step reruns.","source":"orchestrator","status":"OPEN","run":{"parentSha":"495e929ebe0580c2ff8407ddb40abd0c2a41e82f"},"recurrenceCount":1}
+{"schema":3,"ts":1798672319640,"kind":"friction","key":"tracker-comment/comment-source","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"comment-source"},"category":"tool-failure","scope":"bkit-repo","severity":"MEDIUM","summary":"Workflow comment source unavailable","description":"build comment reporting encountered an exhausted source problem; substantive workflow work continues.","source":"orchestrator","status":"OPEN","remediation":"Inspect tracker availability or local comment state; delivery may start a fresh comment.","references":["https://github.com/cbartens/bkit/issues/849#issuecomment-8207330995"],"recurrenceCount":75,"lastConfirmed":1798672319640}
+{"schema":3,"ts":1798672917554,"kind":"friction","key":"tracker-comment/comment-source","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"comment-source"},"category":"tool-failure","scope":"bkit-repo","severity":"MEDIUM","summary":"Workflow comment source unavailable","description":"build comment reporting encountered an exhausted source problem; substantive workflow work continues.","source":"orchestrator","status":"OPEN","remediation":"Inspect tracker availability or local comment state; delivery may start a fresh comment.","references":["https://github.com/cbartens/bkit/issues/849#issuecomment-8207330995"],"recurrenceCount":76,"lastConfirmed":1798672917554}
+{"schema":3,"ts":1798674415681,"kind":"friction","key":"tracker-comment/comment-source","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"comment-source"},"category":"tool-failure","scope":"bkit-repo","severity":"MEDIUM","summary":"Workflow comment source unavailable","description":"build comment reporting encountered an exhausted source problem; substantive workflow work continues.","source":"orchestrator","status":"OPEN","remediation":"Inspect tracker availability or local comment state; delivery may start a fresh comment.","references":["https://github.com/cbartens/bkit/issues/849#issuecomment-8207330995"],"recurrenceCount":77,"lastConfirmed":1798674415681}
+{"schema":3,"ts":1798674428606,"kind":"friction","key":"tracker-comment/comment-source","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"comment-source"},"category":"tool-failure","scope":"bkit-repo","severity":"MEDIUM","summary":"Workflow comment source unavailable","description":"build comment reporting encountered an exhausted source problem; substantive workflow work continues.","source":"orchestrator","status":"OPEN","remediation":"Inspect tracker availability or local comment state; delivery may start a fresh comment.","references":["https://github.com/cbartens/bkit/issues/849#issuecomment-8207330995"],"recurrenceCount":78,"lastConfirmed":1798674428606}
+{"schema":3,"ts":1798675807385,"kind":"friction","key":"tracker-comment/comment-source","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"comment-source"},"category":"tool-failure","scope":"bkit-repo","severity":"MEDIUM","summary":"Workflow comment source unavailable","description":"build comment reporting encountered an exhausted source problem; substantive workflow work continues.","source":"orchestrator","status":"OPEN","remediation":"Inspect tracker availability or local comment state; delivery may start a fresh comment.","references":["https://github.com/cbartens/bkit/issues/849#issuecomment-8207330995"],"recurrenceCount":79,"lastConfirmed":1798675807385}
 {"schema":3,"ts":1798585616911,"kind":"friction","key":"tracker-comment/comment-source","repo":"cbartens/bkit","bkit":{"version":"6.3.0"},"by":{"workflow":"build","step":"comment-source"},"category":"tool-failure","scope":"bkit-repo","severity":"MEDIUM","summary":"Workflow comment source unavailable","description":"build comment reporting encountered an exhausted source problem; substantive workflow work continues.","source":"orchestrator","status":"OPEN","remediation":"Inspect tracker availability or local comment state; delivery may start a fresh comment.","references":["https://github.com/cbartens/bkit/issues/688#issuecomment-7857548383"],"recurrenceCount":13,"lastConfirmed":1798585616911}
 {"schema":3,"ts":1798585624485,"kind":"friction","key":"tracker-comment/comment-source","repo":"cbartens/bkit","bkit":{"version":"6.3.0"},"by":{"workflow":"build","step":"comment-source"},"category":"tool-failure","scope":"bkit-repo","severity":"MEDIUM","summary":"Workflow comment source unavailable","description":"build comment reporting encountered an exhausted source problem; substantive workflow work continues.","source":"orchestrator","status":"OPEN","remediation":"Inspect tracker availability or local comment state; delivery may start a fresh comment.","references":["https://github.com/cbartens/bkit/issues/688#issuecomment-7857548383"],"recurrenceCount":14,"lastConfirmed":1798585624485}
 {"schema":3,"ts":1798585825947,"kind":"friction","key":"tracker-comment/comment-source","repo":"cbartens/bkit","bkit":{"version":"6.3.0"},"by":{"workflow":"build","step":"comment-source"},"category":"tool-failure","scope":"bkit-repo","severity":"MEDIUM","summary":"Workflow comment source unavailable","description":"build comment reporting encountered an exhausted source problem; substantive workflow work continues.","source":"orchestrator","status":"OPEN","remediation":"Inspect tracker availability or local comment state; delivery may start a fresh comment.","references":["https://github.com/cbartens/bkit/issues/688#issuecomment-7857548383"],"recurrenceCount":15,"lastConfirmed":1798585825947}

### .bkit/core/engine/commands/workflow/worktrees.test.ts
diff --git a/.bkit/core/engine/commands/workflow/worktrees.test.ts b/.bkit/core/engine/commands/workflow/worktrees.test.ts
index b2d978cf3..802d49c06 100644
--- a/.bkit/core/engine/commands/workflow/worktrees.test.ts
+++ b/.bkit/core/engine/commands/workflow/worktrees.test.ts
@@ -14,6 +14,7 @@ import { COMMANDS } from "../registry";
 import { newRecord, writeParkedCommits, writeRecord } from "./ledgers";
 import {
   addAllButCopied,
+  assertShipEligible,
   EXIT_FETCH,
   EXIT_REBASE_CONFLICT,
   EXIT_REFUSED,
@@ -2151,3 +2152,61 @@ describe("bkit worktrees setup — detached-HEAD linked worktree and read-only .
     }
   });
 });
+
+/** A repo on `dev` with a bare origin and one local `dev` commit origin lacks. */
+function unpushedDev() {
+  const cwd = repo("dev");
+  const origin = fs.realpathSync(fs.mkdtempSync(path.join(os.tmpdir(), "bkit-wt-origin-")));
+  dirs.push(origin);
+  git(origin, "init", "-q", "--bare");
+  git(cwd, "remote", "add", "origin", origin);
+  git(cwd, "push", "-q", "-u", "origin", "dev");
+  fs.writeFileSync(path.join(cwd, "unpushed.txt"), "local dev work\n");
+  git(cwd, "add", "unpushed.txt");
+  git(cwd, "commit", "-qm", "unpushed dev commit");
+  return cwd;
+}
+
+describe("assertShipEligible", () => {
+  it("advises git log --oneline origin/dev..dev and manual level-up, not git push origin dev", () => {
+    const cwd = unpushedDev();
+    let refusal = "";
+    try {
+      assertShipEligible(cwd, "HEAD");
+    } catch (err) {
+      refusal = (err as Error).message;
+    }
+    expect(refusal).toContain("unpushed dev commit");
+    expect(refusal).not.toContain("git push origin dev");
+    expect(refusal).toContain("git log --oneline origin/dev..dev");
+    expect(refusal).toMatch(/by hand/);
+  });
+});
+
+describe("bkit worktrees setup --help", () => {
+  it("EXIT_REFUSED help drops publish dev, then re-run for manual level-up", async () => {
+    const out: string[] = [];
+    const code = await runCommand(["worktrees", "setup", "--help"], [worktreesCommand], {
+      classicVerbs: new Set(),
+      cwd: repo(),
+      io: { stdout: (t) => out.push(t), stderr: (t) => out.push(t) },
+    });
+    const help = out.join("").replace(/\s+/g, " ");
+    expect(code).toBe(0);
+    expect(help).not.toContain("publish dev, then re-run");
+    expect(help).toContain("bring local dev level with origin/dev by hand, then re-run");
+  });
+});
+
+describe("worktrees setup", () => {
+  it("inheritedDevRefusal advises git log --oneline origin/dev..dev and manual level-up, not git push origin dev", async () => {
+    const cwd = unpushedDev();
+    const wt = hostDetachedWorktree(cwd, FID);
+    const r = await setup(wt, "design", "--worktrees");
+    expect(r.code, r.err).toBe(EXIT_REFUSED);
+    expect(r.err).toContain("unpushed dev");
+    expect(r.err).not.toContain("git push origin dev");
+    expect(r.err).toContain("git log --oneline origin/dev..dev");
+    expect(r.err).toMatch(/by hand/);
+  });
+});

