diff --git a/.agents/plugins/bkit/agents/bkit-ship-conflict-resolve.md b/.agents/plugins/bkit/agents/bkit-ship-conflict-resolve.md
index 518328d98..8d3b9eb76 100644
--- a/.agents/plugins/bkit/agents/bkit-ship-conflict-resolve.md
+++ b/.agents/plugins/bkit/agents/bkit-ship-conflict-resolve.md
@@ -61,11 +61,11 @@ tools:
      - Set `Verdict` = `FAIL` with `Edit`.
      - Go straight to setting `Verdict`.
    - Append a log entry.
-6. Run the auto-resolver before any hand-classification. It resolves every append-only ledger, the dependency lockfile, a generated register, the generated block of an embedding doc (a doc the register's script copies that block into) and the install record (`.bkit/version`), commits the merge once no conflicted path is left, runs a declared `bkit:generate`, and stops with the merge still in progress when a conflict needs judgement. `{STATUS}` is the `status.jsonl` path the Read list names:
+6. Run the auto-resolver before any hand-classification. It resolves every append-only ledger, the dependency lockfile, a generated register, the generated block of an embedding doc (a doc the register's script copies that block into) and the install record (`.bkit/version`), commits the merge once no conflicts remain, runs a declared `bkit:generate`, and stops with the merge still in progress when a conflict needs judgement. `{STATUS}` is the `status.jsonl` path the Read list names:
    ```bash
    BKIT="$(dirname "$(git rev-parse --path-format=absolute --git-common-dir)")/node_modules/.bin/bkit"
    [ -x "$BKIT" ] || BKIT="$(command -v bkit || echo "$BKIT")"
-   "$BKIT" branches sync --merge --target="{MERGE_TARGET}" --file="{STATUS}"
+   "$BKIT" branches sync --merge --target="{MERGE_TARGET}" --file="{STATUS}" --sentinel="$(dirname "{STATUS}")/.rebase-failed"
    case $? in
      0) echo "MERGE_COMPLETE" ;;
      24) echo "HAND_RESOLVE" ;;
diff --git a/.agents/plugins/bkit/skills/bkit-ship/SKILL.md b/.agents/plugins/bkit/skills/bkit-ship/SKILL.md
index 20eb54064..c8f17dc58 100644
--- a/.agents/plugins/bkit/skills/bkit-ship/SKILL.md
+++ b/.agents/plugins/bkit/skills/bkit-ship/SKILL.md
@@ -229,7 +229,7 @@ description: "Ship Feature — Autonomous merge and archive (Antigravity)"
    Reconcile and publish before probing or opening a PR, including on resume:
 
    ```bash
-   "{BKIT}" branches sync --reconcile-feature --fid="{FID}" --file="{STATUS}"
+   "{BKIT}" branches sync --reconcile-feature --fid="{FID}" --file="{STATUS}" --sentinel="docs/plans/{YYYYMM}/logs/{FID}/.rebase-failed"
    ```
 
    Route — first match wins:
@@ -386,7 +386,7 @@ description: "Ship Feature — Autonomous merge and archive (Antigravity)"
 
 1. Reconcile again on every integration retry, then publish before selecting `BASE_PATH`:
    ```bash
-   "{BKIT}" branches sync --reconcile-feature --fid="{FID}" --file="{STATUS}"
+   "{BKIT}" branches sync --reconcile-feature --fid="{FID}" --file="{STATUS}" --sentinel="docs/plans/{YYYYMM}/logs/{FID}/.rebase-failed"
    ```
    Hold `basePath` as `BASE_PATH`, `reconciledHead` as `ENTRY_HEAD` and `CODE_HEAD`. **If** exit 24 → hold `target` as `MERGE_TARGET`, `pending` as `PENDING`, set `RECONCILE_NEXT` = Step 3 → Step 4 sub-step 2. **If** another non-zero exit → **Failure Path**.
    ```bash
@@ -418,7 +418,7 @@ description: "Ship Feature — Autonomous merge and archive (Antigravity)"
 
 **Run only if** `BASE_PATH` = B **or** a feature reconciliation left `PENDING` conflicts.
 
-1. Merge `origin/dev` into `SHIP_BRANCH` locally. The block commits the run's uncommitted work first, unions the append-only ledgers, regenerates a conflicted lockfile from `dev`'s copy, rebuilds a conflicted generated register from `dev`'s copy, takes `dev`'s copy of the generated block in a conflicted embedding doc (a doc the register's script copies that block into) and merges the rest of that doc, merges a conflicted install record (`.bkit/version`) entry by entry with `dev`'s value where both sides changed an entry, runs a declared `bkit:generate`, and leaves every other conflict in the tree for sub-step 2. GitHub ignores `merge=union`, so the merged commit, not a server-side update or a rebase, is what makes the PR mergeable. No commit the block makes carries a skip token, so the sub-step 3 push starts CI at the merged head and Step 9 waits on that run:
+1. Merge `origin/dev` into `SHIP_BRANCH` locally. The block commits the run's uncommitted work first, unions the append-only ledgers, regenerates a conflicted lockfile from `dev`'s copy, rebuilds a conflicted generated register from `dev`'s copy, takes `dev`'s copy of the generated block in a conflicted embedding doc (a doc the register's script copies that block into) and merges the rest of that doc, merges a conflicted install record (`.bkit/version`) entry by entry with `dev`'s value where both sides changed an entry, runs a declared `bkit:generate`, and leaves every other conflict in the tree for sub-step 2. GitHub ignores `merge=union`, so the merged commit, not a server-side update or a rebase, makes the PR mergeable. No commit the block makes carries a skip token, so the sub-step 3 push starts CI at the merged head and Step 9 waits on that run:
    ```bash
    cd "{WORKTREE_PATH}" && "{BKIT}" branches sync --merge --fid="{FID}" --file="{STATUS}" --target="origin/dev" --sentinel="docs/plans/{YYYYMM}/logs/{FID}/.rebase-failed"
    ```
diff --git a/.agents/skills/bkit-ship/SKILL.md b/.agents/skills/bkit-ship/SKILL.md
index 971a042f0..d7fcbf4a2 100644
--- a/.agents/skills/bkit-ship/SKILL.md
+++ b/.agents/skills/bkit-ship/SKILL.md
@@ -231,7 +231,7 @@ description: "Ship Feature — Autonomous merge and archive (Codex)"
    Reconcile and publish before probing or opening a PR, including on resume:
 
    ```bash
-   "{BKIT}" branches sync --reconcile-feature --fid="{FID}" --file="{STATUS}"
+   "{BKIT}" branches sync --reconcile-feature --fid="{FID}" --file="{STATUS}" --sentinel="docs/plans/{YYYYMM}/logs/{FID}/.rebase-failed"
    ```
 
    Route — first match wins:
@@ -388,7 +388,7 @@ description: "Ship Feature — Autonomous merge and archive (Codex)"
 
 1. Reconcile again on every integration retry, then publish before selecting `BASE_PATH`:
    ```bash
-   "{BKIT}" branches sync --reconcile-feature --fid="{FID}" --file="{STATUS}"
+   "{BKIT}" branches sync --reconcile-feature --fid="{FID}" --file="{STATUS}" --sentinel="docs/plans/{YYYYMM}/logs/{FID}/.rebase-failed"
    ```
    Hold `basePath` as `BASE_PATH`, `reconciledHead` as `ENTRY_HEAD` and `CODE_HEAD`. **If** exit 24 → hold `target` as `MERGE_TARGET`, `pending` as `PENDING`, set `RECONCILE_NEXT` = Step 3 → Step 4 sub-step 2. **If** another non-zero exit → **Failure Path**.
    ```bash
@@ -420,7 +420,7 @@ description: "Ship Feature — Autonomous merge and archive (Codex)"
 
 **Run only if** `BASE_PATH` = B **or** a feature reconciliation left `PENDING` conflicts.
 
-1. Merge `origin/dev` into `SHIP_BRANCH` locally. The block commits the run's uncommitted work first, unions the append-only ledgers, regenerates a conflicted lockfile from `dev`'s copy, rebuilds a conflicted generated register from `dev`'s copy, takes `dev`'s copy of the generated block in a conflicted embedding doc (a doc the register's script copies that block into) and merges the rest of that doc, merges a conflicted install record (`.bkit/version`) entry by entry with `dev`'s value where both sides changed an entry, runs a declared `bkit:generate`, and leaves every other conflict in the tree for sub-step 2. GitHub ignores `merge=union`, so the merged commit, not a server-side update or a rebase, is what makes the PR mergeable. No commit the block makes carries a skip token, so the sub-step 3 push starts CI at the merged head and Step 9 waits on that run:
+1. Merge `origin/dev` into `SHIP_BRANCH` locally. The block commits the run's uncommitted work first, unions the append-only ledgers, regenerates a conflicted lockfile from `dev`'s copy, rebuilds a conflicted generated register from `dev`'s copy, takes `dev`'s copy of the generated block in a conflicted embedding doc (a doc the register's script copies that block into) and merges the rest of that doc, merges a conflicted install record (`.bkit/version`) entry by entry with `dev`'s value where both sides changed an entry, runs a declared `bkit:generate`, and leaves every other conflict in the tree for sub-step 2. GitHub ignores `merge=union`, so the merged commit, not a server-side update or a rebase, makes the PR mergeable. No commit the block makes carries a skip token, so the sub-step 3 push starts CI at the merged head and Step 9 waits on that run:
    ```bash
    cd "{WORKTREE_PATH}" && "{BKIT}" branches sync --merge --fid="{FID}" --file="{STATUS}" --target="origin/dev" --sentinel="docs/plans/{YYYYMM}/logs/{FID}/.rebase-failed"
    ```
diff --git a/.bkit/core/.bkit/workflows.md b/.bkit/core/.bkit/workflows.md
index b49d58ecd..a0b5529f5 100644
--- a/.bkit/core/.bkit/workflows.md
+++ b/.bkit/core/.bkit/workflows.md
@@ -849,7 +849,7 @@ Every command has a `🤖 Failure Path` section before Step 1. Any step, tool or
 | --- | --- | --- | --- |
 | 1 | Append-only ledgers (`docs/knowledge.jsonl`, `docs/decisions.jsonl`, `docs/deferrals.jsonl`, `docs/failures.jsonl`, `.bkit/issues.jsonl`, `docs/roadmap.md`, `.bkit/stats.jsonl`) + per-FID `status.jsonl` (`docs/plans/**/status.jsonl`) | `merge=union` — git auto-concatenates both sides | `.gitattributes` (template at `.bkit/shared/.gitattributes`, installed to consumer roots by `bkit install`); conflict never reaches the workflow |
 | 2 | Any combination of the Tier-1 ledgers, `.bkit/friction.jsonl`, the dependency lockfile (pnpm, npm, yarn, bun, cargo, go, uv), a generated register (`docs/capabilities.md`, `REGISTERS` in `.bkit/core/engine/commands/workflow/branches.ts`), an embedding doc (a doc the register's script copies a generated block into, listed by `GRAPH_EMBED_DOCS` in the repo's `scripts/graphify/bkit-graphify.sh`; the shipped template lists none), the install record (`.bkit/version`), and this feature's own plan files (`docs/plans/{YYYYMM}/logs/{FID}/` and `docs/plans/{YYYYMM}/{FID}-plan.md`, on a branch named `feat/{FID}`; a plan-closed branch left on the remote holds the same files `dev` does) | `bkit branches rebase` — union-resolves each ledger (`git merge-file --union` over the three index stages), takes the rebase target's lockfile and regenerates it (`LOCKFILE_REGENERATE`, `.bkit/core/engine/shared/package-manager.ts`), takes the rebase target's copy of a register and carries the branch's edit to its hand-written region (the overrides block) onto it, takes the rebase target's copy of an embedding doc's generated block and merges the rest of that doc as git would, merges the install record entry by entry (each entry takes the side that changed it, and the rebase target's value when both did), takes the rebase target's copy of this feature's own plan files (`RESOLVED {path} — took the rebase target's copy`; a branch copy that differs from the target's is first kept under the outbox's `{FID}/dropped-logs/{time}/{path}`, one `{time}` folder per rebase and `{time}/round-{N}/{path}` for a later round's copy of a path already kept, and that path is named on the `RESOLVED` line; a commit emptied by taking the target's copy over a branch side that changed or deleted the file is skipped with `SKIPPED a commit emptied by taking the rebase target's copy of {paths}`; when that copy cannot be kept aside the rebase refuses with `REFUSE {path} — the branch's differing copy could not be kept aside ({error}); routing to Failure Path`; another feature's plan logs and a plan file on a branch not named `feat/{FID}` still refuse, where `{FID}` is a slug of lowercase letters, digits and dashes, so `feat/logs/995-y/x` gets no plan-file rule), then drives `--continue` / `--skip` to completion. Once the rebase completes it runs the register's rebuild script (`scripts/graphify/bkit-graphify.sh refresh`) when that script exists, and commits only the paths the rebuild changed. The install record needs no rebuild: `bkit upgrade` refreshes a fingerprint left at the target's value once the file matches what bkit writes, and until then treats that file as edited by hand. When both sides changed the hand-written region, an embedding doc still conflicts outside its generated block, or a side deleted the install record, the rebase refuses, as in Tier 3. A rebuild that fails, or a missing script, leaves the target's copy and does not fail the rebase: the pre-push gate, CI and ship's `bkit:generate` still judge the register | `bkit worktrees setup` exits 3 on a conflicted resume rebase and leaves it in progress → Step 2 runs `bkit branches rebase --sentinel= --log-file= --file=` → re-runs `setup`; non-zero → Failure Path. A completed rebase writes one `engine-action` row (`action: rebase`, key `rebase/<old HEAD>`, ref the new HEAD) to `status.jsonl`, from `setup` itself or from `--file=`, so a rewritten branch history is on the record |
-| 3 | Code, configs, anything else | `bkit branches rebase` refuses (exit 3), aborts the rebase, and writes sentinel `docs/plans/{YYYYMM}/logs/{FID}/.rebase-failed` → Failure Path → conditional handover (`bkit workflows fail` reports `handoverNeeded`) | Sentinel-file pattern. In `/bkit-ship` Step 4, `bkit branches sync --merge` resolves the merge's ledgers, lockfile, generated register, embedding docs and install record itself, leaves the other paths conflicted with the merge in progress, writes no sentinel and exits 24 (`pending`); the workflow then invokes `@bkit-ship-conflict-resolve`, which resolves them by hand and runs the block again, which commits the merge. A ledger, lockfile, register, embedding-doc or install-record resolution that fails aborts the merge and writes the sentinel |
+| 3 | Code, configs, anything else | `bkit branches rebase` refuses (exit 3), aborts the rebase, and writes sentinel `docs/plans/{YYYYMM}/logs/{FID}/.rebase-failed` → Failure Path → conditional handover (`bkit workflows fail` reports `handoverNeeded`) | Sentinel-file pattern. In `/bkit-ship`, `bkit branches sync` (`--reconcile-feature` in Steps 2 and 3, `--merge` in Step 4 and `@bkit-ship-conflict-resolve`) removes `.rebase-failed` on entry and writes it on both `pending` (exit 24) and `refused` outcomes. On `pending`, `sync` resolves the merge's ledgers, lockfile, generated register, embedding docs and install record itself, leaves the other paths conflicted with the merge in progress, writes `.rebase-failed` and exits 24 (`pending`). Step 4 then invokes `@bkit-ship-conflict-resolve`, which resolves mechanical conflicts and runs `sync --merge` again, deleting `.rebase-failed` when the merge completes cleanly, or aborts on `FAIL` with `.rebase-failed` left in place for the Failure Path handover. A ledger, lockfile, register, embedding-doc, install-record or pre-merge check that refuses also leaves `.rebase-failed` in place |
 
 **Why Tier 1 `merge=union` not workflow step:** the trade-off is interleaved or duplicated rows when both sides append. Readers de-dupe on an identity tuple (`(kind, repo, key)`), so that is not a regression. `.gitattributes` is the standard git mechanism and pre-empts the conflict for all callers. It excludes `.bkit/friction.jsonl`, because same-`key` updates break the strict-append union safety.
 
@@ -1162,7 +1162,7 @@ The following table describes the local discovery route and shared step mechanic
 | 11 — Update Local Dev | — | `bkit branches sync-dev`: fetch + fast-forward local `dev` to `origin/dev`, no checkout (`merge --ff-only` + frozen install when the main checkout is on `dev` and `dev` moved; install failure → exit 16 → **Failure Path**). Local-only `dev` commits → logged with the publish command, never pushed; step still passes. Step key `ship-switch-to-dev`. |
 | 12 — Close Workflow | — | `runs gate --squash-of= --capstone-only --record= --wait` reads the squash commit, waits for its CI run on the PR's base branch to finish, then records the post-merge verdict; only the squash capstone decides. A run still going when the wait runs out is exit 11, with no row. `workflows close --flush` lands the path-scoped close record through the throwaway dev checkout, or a close PR when refused. Guarded cleanup removes a clean workflow-owned worktree and landed local ref only with fresh, matching evidence; dirty/index/unlanded work and changed refs are reported and retained. The remote ref is deleted at its proved landed tip, or remains when origin refuses. Record landing and lock release continue independently of retained work. Gate 12 reads status from dev. Copy/display the summary and tips, update the issue to review, then stop. |
 
-**Failure Path** books in `BOOK_ROOT` (not `--git-common-dir`), runs `bkit workflows fail` (aborts a rebase or merge, appends `workflow-failed`, releases the lock, clears `.deferred-blocked`), and includes conditional handover via `@bkit-debug-abort-handover` writing `ship-handover.md` when max-retry exhausted.
+**Failure Path** books in `BOOK_ROOT` (not `--git-common-dir`), runs `bkit workflows fail` (aborts a rebase or merge, appends `workflow-failed`, releases the lock, clears `.rebase-failed` and `.deferred-blocked`), and includes conditional handover via `@bkit-debug-abort-handover` writing `ship-handover.md` when `.rebase-failed` or `.deferred-blocked` was present or max-retry is exhausted.
 
 ### Audits
 
diff --git a/.bkit/core/engine/audits/workflows/ship-invariants.test.ts b/.bkit/core/engine/audits/workflows/ship-invariants.test.ts
index 031b840bd..2e14474d5 100644
--- a/.bkit/core/engine/audits/workflows/ship-invariants.test.ts
+++ b/.bkit/core/engine/audits/workflows/ship-invariants.test.ts
@@ -1156,3 +1156,34 @@ describe("ship PR conflict check switch", () => {
     for (const line of pushLines) expect(line).toContain("BKIT_PR_CONFLICT_CHECK=false");
   });
 });
+
+describe("ship conflict sentinel coverage", () => {
+  it("bkit-ship-conflict-resolve passes --sentinel on branches sync --merge", () => {
+    const resolver = fs.readFileSync(
+      path.join(REPO_ROOT, ".bkit/core/prompts/bkit-ship-conflict-resolve.md"),
+      "utf-8",
+    );
+    const mergeCalls = fences(resolver)
+      .flatMap((f) => f.split("\n").map((l) => l.trim()))
+      .filter((l) => /\bbranches sync --merge\b/.test(l));
+    expect(mergeCalls).toHaveLength(1);
+    expect(mergeCalls[0]).toContain('branches sync --merge --target="{MERGE_TARGET}"');
+    expect(mergeCalls[0]).toContain('--file="{STATUS}"');
+    expect(mergeCalls[0]).toContain('--sentinel="$(dirname "{STATUS}")/.rebase-failed"');
+  });
+
+  it("bkit-ship passes --sentinel on every branches sync --reconcile-feature call", () => {
+    const calls = fencedLinesByStep(readShip()).filter(({ line }) =>
+      /"\{BKIT\}" branches sync --reconcile-feature\b/.test(line),
+    );
+    expect(calls.map((c) => c.step)).toEqual([
+      "Verify PR (Worktree Setup + Regression Guard)",
+      "Base Check",
+    ]);
+    for (const { line } of calls) {
+      expect(line).toContain('--fid="{FID}"');
+      expect(line).toContain('--file="{STATUS}"');
+      expect(line).toContain('--sentinel="docs/plans/{YYYYMM}/logs/{FID}/.rebase-failed"');
+    }
+  });
+});
diff --git a/.bkit/core/engine/commands/workflow/branches.test.ts b/.bkit/core/engine/commands/workflow/branches.test.ts
index 3fb495e19..61f197c0f 100644
--- a/.bkit/core/engine/commands/workflow/branches.test.ts
+++ b/.bkit/core/engine/commands/workflow/branches.test.ts
@@ -12,6 +12,7 @@ import { runCommand } from "../lib";
 import { LOCKFILE_REGENERATE, PACKAGE_RUNNER } from "../../shared/package-manager";
 import { serializeBkitVersion } from "../../install/version-file";
 import {
+  EXIT_REFUSED,
   INSTALL_RECORD,
   LEDGERS,
   REGISTERS,
@@ -3430,6 +3431,81 @@ describe("branches sync feature reconciliation", { timeout: GIT_TIMEOUT }, () =>
     expect(sha(f.origin, "refs/heads/feat/1-x")).toBe(remote);
     expect(fs.existsSync(path.join(f.clone, "unpublished.txt"))).toBe(false);
   });
+
+  const FEATURE_SENTINEL = "docs/plans/202611/logs/1-x/.rebase-failed";
+
+  it("--reconcile-feature writes --sentinel when a feature merge leaves pending conflicts (24)", async () => {
+    const { clone, other } = published("feature-sentinel-pending");
+    commit(clone, { "src.txt": "laptop\n" }, "feat: laptop edit");
+    const local = sha(clone);
+    const remote = cloudCommit(other, { "src.txt": "cloud\n" });
+    const pending = await reconcile(clone, `--sentinel=${FEATURE_SENTINEL}`);
+    expect(pending.code).toBe(24);
+    expect(pending.json).toMatchObject({
+      outcome: "pending",
+      merged: false,
+      pending: ["src.txt"],
+      target: remote,
+      remoteHead: remote,
+      head: local,
+      sentinel: FEATURE_SENTINEL,
+    });
+    expect(git(clone, "rev-parse", "MERGE_HEAD").out).toBe(remote);
+    expect(fs.existsSync(path.join(clone, FEATURE_SENTINEL))).toBe(true);
+  });
+
+  it("--reconcile-feature writes --sentinel when a feature merge or pre-merge check is refused", async () => {
+    const lockfile = "uv.lock";
+    const tool = LOCKFILE_REGENERATE[lockfile]![0]!;
+    const bin = stubBin({ [tool]: "exit 1" });
+    const diverged = published("feature-sentinel-refused-merge");
+    commit(diverged.clone, { [lockfile]: "laptop pin\n" }, "feat: laptop pin");
+    const local = sha(diverged.clone);
+    const remote = cloudCommit(diverged.other, { [lockfile]: "cloud pin\n" });
+    const refusedMerge = await run(
+      diverged.clone,
+      ["sync", "--reconcile-feature", "--fid=1-x", `--sentinel=${FEATURE_SENTINEL}`],
+      { PATH: withBin(bin) },
+    );
+    expect(refusedMerge.code).toBe(11);
+    expect(refusedMerge.json).toMatchObject({
+      outcome: "refused",
+      merged: false,
+      aborted: true,
+      head: local,
+      remoteHead: remote,
+      target: remote,
+      sentinel: FEATURE_SENTINEL,
+    });
+    expect(fs.existsSync(path.join(diverged.clone, ".git/MERGE_HEAD"))).toBe(false);
+    expect(fs.existsSync(path.join(diverged.clone, FEATURE_SENTINEL))).toBe(true);
+
+    const dirty = published("feature-sentinel-refused-precheck");
+    const dirtyBefore = sha(dirty.clone);
+    write(dirty.clone, "src.txt", "uncommitted work\n");
+    const precheck = await reconcile(dirty.clone, `--sentinel=${FEATURE_SENTINEL}`);
+    expect(precheck.code).toBe(EXIT_REFUSED);
+    expect(sha(dirty.clone)).toBe(dirtyBefore);
+    expect(read(dirty.clone, "src.txt")).toBe("uncommitted work\n");
+    expect(fs.existsSync(path.join(dirty.clone, FEATURE_SENTINEL))).toBe(true);
+  });
+
+  it("--reconcile-feature clears a stale --sentinel and emits sentinel null when clean", async () => {
+    const { clone, other } = published("feature-sentinel-clean");
+    const remote = cloudCommit(other, { "cloud.txt": "cloud clean\n" });
+    write(clone, FEATURE_SENTINEL, "");
+    const result = await reconcile(clone, `--sentinel=${FEATURE_SENTINEL}`);
+    expect(result.code, result.err).toBe(0);
+    expect(result.json).toMatchObject({
+      head: remote,
+      reconciledHead: remote,
+      remoteHead: remote,
+      basePath: "A",
+      sentinel: null,
+    });
+    expect(fs.existsSync(path.join(clone, FEATURE_SENTINEL))).toBe(false);
+    expect(git(clone, "status", "--porcelain").out).toBe("");
+  });
 });
 
 describe("branches sync", { timeout: GIT_TIMEOUT }, () => {
@@ -3723,16 +3799,21 @@ describe("branches sync", { timeout: GIT_TIMEOUT }, () => {
       pending: ["src.txt"],
       resolved: [{ path: "docs/knowledge.jsonl", how: "union" }],
       aborted: false,
-      sentinel: null,
+      sentinel: SENTINEL,
     });
     expect(inMerge(clone)).toBe(true);
-    expect(fs.existsSync(path.join(clone, SENTINEL))).toBe(false);
+    expect(fs.existsSync(path.join(clone, SENTINEL))).toBe(true);
     expect(first.err).toContain("PENDING src.txt");
     // Run again with nothing resolved: still pending, merge still in progress.
     const again = await run(clone, ["sync", "--merge", `--sentinel=${SENTINEL}`]);
     expect(again.code).toBe(24);
-    expect(again.json).toMatchObject({ outcome: "pending", pending: ["src.txt"] });
+    expect(again.json).toMatchObject({
+      outcome: "pending",
+      pending: ["src.txt"],
+      sentinel: SENTINEL,
+    });
     expect(inMerge(clone)).toBe(true);
+    expect(fs.existsSync(path.join(clone, SENTINEL))).toBe(true);
     // The hand resolution: fix the file, stage it, run again.
     write(clone, "src.txt", "code v0\nbranch\ndev\n");
     git(clone, "add", "src.txt");
@@ -3742,9 +3823,11 @@ describe("branches sync", { timeout: GIT_TIMEOUT }, () => {
       outcome: "merged",
       merged: true,
       pending: [],
+      sentinel: null,
       head: sha(clone),
     });
     expect(inMerge(clone)).toBe(false);
+    expect(fs.existsSync(path.join(clone, SENTINEL))).toBe(false);
     expect(subject(clone)).toBe(MERGE_MSG);
     expect(read(clone, "src.txt")).toBe("code v0\nbranch\ndev\n");
     expect(ledgerKeys(clone, "docs/knowledge.jsonl")).toEqual(["A", "B", "C"]);
diff --git a/.bkit/core/engine/commands/workflow/branches.ts b/.bkit/core/engine/commands/workflow/branches.ts
index 77cd039dd..0ca8f0489 100644
--- a/.bkit/core/engine/commands/workflow/branches.ts
+++ b/.bkit/core/engine/commands/workflow/branches.ts
@@ -2467,11 +2467,20 @@ function recordMerge(statusFile: string, before: string | null, after: string |
   });
 }
 
+function writeSentinel(sentinelPath: string | undefined): boolean {
+  if (!sentinelPath) return false;
+  fs.mkdirSync(path.dirname(sentinelPath), { recursive: true });
+  fs.writeFileSync(sentinelPath, "");
+  return true;
+}
+
 function reconcileFeature(
   ctx: RunContext,
   top: string,
   branch: string,
   observed: { remoteHead: string | null },
+  sentinel: string | undefined,
+  sentinelPath: string | undefined,
 ): number {
   if (branch === "" || isSharedBranch(branch)) {
     throw new CommandError(EXIT.USAGE, "feature reconciliation needs a checked-out feature branch");
@@ -2566,7 +2575,18 @@ function reconcileFeature(
     const file = str(ctx.flags.file);
     if (m.merged && file !== undefined) recordMerge(path.resolve(ctx.cwd, file), m.before, after);
     if (m.code !== EXIT.OK) {
-      ctx.emit({ branch, head: after, remoteHead: observed.remoteHead, ...m, target });
+      const resolvedTarget =
+        git(top, ["rev-parse", "--verify", "--quiet", `${target}^{commit}`]) ?? target;
+      const wroteSentinel =
+        (m.outcome === "pending" || m.outcome === "refused") && writeSentinel(sentinelPath);
+      ctx.emit({
+        branch,
+        head: after,
+        remoteHead: observed.remoteHead,
+        ...m,
+        target: resolvedTarget,
+        sentinel: wroteSentinel ? sentinel! : null,
+      });
     }
     return m.code;
   };
@@ -2690,7 +2710,7 @@ function syncVerb(ctx: RunContext): number {
     throw new CommandError(EXIT.USAGE, "give --merge or --merge-docs, not both");
   const sentinel = str(ctx.flags.sentinel);
   const sentinelPath = sentinel === undefined ? undefined : path.resolve(ctx.cwd, sentinel);
-  if (merge && sentinelPath) fs.rmSync(sentinelPath, { force: true });
+  if ((merge || reconcile) && sentinelPath) fs.rmSync(sentinelPath, { force: true });
   const top = topLevel(ctx.cwd);
   const target =
     targetFlag === undefined
@@ -2706,8 +2726,11 @@ function syncVerb(ctx: RunContext): number {
   const branch = currentBranch(top);
   const observed = { remoteHead: null as string | null };
   if (reconcile) {
-    const code = reconcileFeature(ctx, top, branch, observed);
-    if (code !== EXIT.OK) return code;
+    const code = reconcileFeature(ctx, top, branch, observed, sentinel, sentinelPath);
+    if (code !== EXIT.OK) {
+      if (code === EXIT_REFUSED) writeSentinel(sentinelPath);
+      return code;
+    }
   }
   const head = git(top, [
     "rev-parse",
@@ -2734,7 +2757,7 @@ function syncVerb(ctx: RunContext): number {
   const out = {
     branch: branch === "" ? null : branch,
     head,
-    ...(reconcile ? { remoteHead: observed.remoteHead, reconciledHead: head } : {}),
+    ...(reconcile ? { remoteHead: observed.remoteHead, reconciledHead: head, sentinel: null } : {}),
     ...(featureState
       ? { featureCodeState: featureCodeState(top, head, month!, coverageFid!) }
       : {}),
@@ -2788,11 +2811,8 @@ function syncVerb(ctx: RunContext): number {
       },
       ctx.log,
     );
-    const refused = m.outcome === "refused";
-    if (refused && sentinelPath) {
-      fs.mkdirSync(path.dirname(sentinelPath), { recursive: true });
-      fs.writeFileSync(sentinelPath, "");
-    }
+    const wroteSentinel =
+      (m.outcome === "refused" || m.outcome === "pending") && writeSentinel(sentinelPath);
     const newHead = git(top, ["rev-parse", "HEAD"]) ?? head;
     ctx.emit({
       ...out,
@@ -2806,7 +2826,7 @@ function syncVerb(ctx: RunContext): number {
       carried: m.carried,
       pending: m.pending,
       aborted: m.aborted,
-      sentinel: refused && sentinel !== undefined ? sentinel : null,
+      sentinel: wroteSentinel ? sentinel! : null,
     });
     const statusFile = str(ctx.flags.file);
     if (m.merged && statusFile !== undefined)
@@ -3640,7 +3660,7 @@ export const branchesCommand: CommandSpec = {
         {
           name: "sentinel",
           type: "string",
-          help: "--merge: file removed at start and created on refusal, e.g. logs/{FID}/.rebase-failed",
+          help: "--merge / --reconcile-feature: file removed at start and created on pending or refused outcomes, e.g. logs/{FID}/.rebase-failed",
         },
       ],
       output: {
@@ -3668,7 +3688,8 @@ export const branchesCommand: CommandSpec = {
           "--merge: the commit that carried the uncommitted work before the merge (null when the tree was clean)",
         pending: "--merge: the paths left conflicted for a hand resolution (empty otherwise)",
         aborted: "--merge: a refused merge was aborted",
-        sentinel: "--merge: the sentinel written on refusal (null otherwise)",
+        sentinel:
+          "--merge / --reconcile-feature: the sentinel written on pending or refused outcomes (null otherwise)",
       },
       exitCodes: {
         [EXIT_DIFF_FAILED]:
diff --git a/.bkit/core/engine/commands/workflow/workflows.test.ts b/.bkit/core/engine/commands/workflow/workflows.test.ts
index 6a5c66ab4..8f456fab6 100644
--- a/.bkit/core/engine/commands/workflow/workflows.test.ts
+++ b/.bkit/core/engine/commands/workflow/workflows.test.ts
@@ -12,6 +12,7 @@ import { substituteWorkflow } from "../../render/trackers";
 import { runCommand } from "../lib";
 import { tipsText } from "../tips";
 import { newRecord, writeRecord } from "./ledgers";
+import { branchesCommand } from "./branches";
 import { EXIT_LOCK_BUSY, locksCommand } from "./locks";
 import { chatFingerprint } from "./run-facts";
 import { sessionPublication } from "./tracker";
@@ -123,11 +124,15 @@ const outsideCopy = {
 async function run(cwd: string, argv: string[]) {
   const out: string[] = [];
   const err: string[] = [];
-  const code = await runCommand([...argv, "--json"], [workflowsCommand, locksCommand], {
-    classicVerbs: new Set(),
-    cwd,
-    io: { stdout: (t) => out.push(t), stderr: (t) => err.push(t) },
-  });
+  const code = await runCommand(
+    [...argv, "--json"],
+    [workflowsCommand, locksCommand, branchesCommand],
+    {
+      classicVerbs: new Set(),
+      cwd,
+      io: { stdout: (t) => out.push(t), stderr: (t) => err.push(t) },
+    },
+  );
   return { code, json: out.length ? JSON.parse(out.join("")) : undefined, err: err.join("") };
 }
 
@@ -888,6 +893,49 @@ describe("bkit workflows fail", () => {
     expect(fs.existsSync(path.join(wt, REL, ".rebase-failed"))).toBe(false);
   });
 
+  it("reports handoverNeeded and clears .rebase-failed after branches sync --merge leaves a pending conflict", async () => {
+    const cwd = repo();
+    const remote = fs.realpathSync(
+      fs.mkdtempSync(path.join(os.tmpdir(), "bkit-workflows-remote-")),
+    );
+    dirs.push(remote);
+    git(remote, "init", "-q", "--bare");
+    git(cwd, "remote", "set-url", "origin", remote);
+    git(cwd, "push", "-q", "origin", "dev");
+    const wt = path.join(cwd, ".worktrees", FID);
+    git(cwd, "worktree", "add", "-q", wt, "-b", `feat/${FID}`);
+    write(wt, "a.txt", "feature\n");
+    git(wt, "add", "a.txt");
+    git(wt, "commit", "-qm", "feat: edit a.txt");
+    write(cwd, "a.txt", "dev\n");
+    git(cwd, "add", "a.txt");
+    git(cwd, "commit", "-qm", "chore: dev edit a.txt");
+    git(cwd, "push", "-q", "origin", "dev");
+    const sentinel = `${REL}/.rebase-failed`;
+    const sync = await run(wt, [
+      "branches",
+      "sync",
+      "--merge",
+      `--fid=${FID}`,
+      `--sentinel=${sentinel}`,
+    ]);
+    expect(sync.code).toBe(24);
+    expect(sync.json).toMatchObject({
+      outcome: "pending",
+      pending: ["a.txt"],
+    });
+    const r = await run(wt, wf("fail", "ship", `--month=${M}`, "--token=t"));
+    expect(r.code).toBe(0);
+    expect(r.json).toMatchObject({
+      rebaseAborted: true,
+      sentinels: [{ name: ".rebase-failed", path: path.join(wt, sentinel) }],
+      handoverNeeded: true,
+    });
+    expect(sync.json.sentinel).toBe(sentinel);
+    expect(fs.existsSync(path.join(wt, sentinel))).toBe(false);
+    expect(git(wt, "rev-parse", "-q", "--verify", "MERGE_HEAD")).toBe("");
+  });
+
   it("clears ship's .deferred-blocked in the worktree being shipped", async () => {
     const cwd = repo();
     const wt = path.join(cwd, ".worktrees", FID);
diff --git a/.bkit/core/engine/render/__snapshots__/bkit-ship.none.txt b/.bkit/core/engine/render/__snapshots__/bkit-ship.none.txt
index 98f503b8a..5487a6281 100644
--- a/.bkit/core/engine/render/__snapshots__/bkit-ship.none.txt
+++ b/.bkit/core/engine/render/__snapshots__/bkit-ship.none.txt
@@ -192,7 +192,7 @@ _No tracker connected, skip step._
    Reconcile and publish before probing or opening a PR, including on resume:
 
    ```bash
-   "{BKIT}" branches sync --reconcile-feature --fid="{FID}" --file="{STATUS}"
+   "{BKIT}" branches sync --reconcile-feature --fid="{FID}" --file="{STATUS}" --sentinel="docs/plans/{YYYYMM}/logs/{FID}/.rebase-failed"
    ```
 
    Route — first match wins:
@@ -349,7 +349,7 @@ _No tracker connected, skip step._
 
 1. Reconcile again on every integration retry, then publish before selecting `BASE_PATH`:
    ```bash
-   "{BKIT}" branches sync --reconcile-feature --fid="{FID}" --file="{STATUS}"
+   "{BKIT}" branches sync --reconcile-feature --fid="{FID}" --file="{STATUS}" --sentinel="docs/plans/{YYYYMM}/logs/{FID}/.rebase-failed"
    ```
    Hold `basePath` as `BASE_PATH`, `reconciledHead` as `ENTRY_HEAD` and `CODE_HEAD`. **If** exit 24 → hold `target` as `MERGE_TARGET`, `pending` as `PENDING`, set `RECONCILE_NEXT` = Step 3 → Step 4 sub-step 2. **If** another non-zero exit → **Failure Path**.
    ```bash
@@ -381,7 +381,7 @@ _No tracker connected, skip step._
 
 **Run only if** `BASE_PATH` = B **or** a feature reconciliation left `PENDING` conflicts.
 
-1. Merge `origin/dev` into `SHIP_BRANCH` locally. The block commits the run's uncommitted work first, unions the append-only ledgers, regenerates a conflicted lockfile from `dev`'s copy, rebuilds a conflicted generated register from `dev`'s copy, takes `dev`'s copy of the generated block in a conflicted embedding doc (a doc the register's script copies that block into) and merges the rest of that doc, merges a conflicted install record (`.bkit/version`) entry by entry with `dev`'s value where both sides changed an entry, runs a declared `bkit:generate`, and leaves every other conflict in the tree for sub-step 2. GitHub ignores `merge=union`, so the merged commit, not a server-side update or a rebase, is what makes the PR mergeable. No commit the block makes carries a skip token, so the sub-step 3 push starts CI at the merged head and Step 9 waits on that run:
+1. Merge `origin/dev` into `SHIP_BRANCH` locally. The block commits the run's uncommitted work first, unions the append-only ledgers, regenerates a conflicted lockfile from `dev`'s copy, rebuilds a conflicted generated register from `dev`'s copy, takes `dev`'s copy of the generated block in a conflicted embedding doc (a doc the register's script copies that block into) and merges the rest of that doc, merges a conflicted install record (`.bkit/version`) entry by entry with `dev`'s value where both sides changed an entry, runs a declared `bkit:generate`, and leaves every other conflict in the tree for sub-step 2. GitHub ignores `merge=union`, so the merged commit, not a server-side update or a rebase, makes the PR mergeable. No commit the block makes carries a skip token, so the sub-step 3 push starts CI at the merged head and Step 9 waits on that run:
    ```bash
    cd "{WORKTREE_PATH}" && "{BKIT}" branches sync --merge --fid="{FID}" --file="{STATUS}" --target="origin/dev" --sentinel="docs/plans/{YYYYMM}/logs/{FID}/.rebase-failed"
    ```
diff --git a/.bkit/core/prompts/bkit-ship-conflict-resolve.md b/.bkit/core/prompts/bkit-ship-conflict-resolve.md
index 0cc059a01..5af46efad 100644
--- a/.bkit/core/prompts/bkit-ship-conflict-resolve.md
+++ b/.bkit/core/prompts/bkit-ship-conflict-resolve.md
@@ -63,11 +63,11 @@ autoCompactWindow: 300000
      - Set `Verdict` = `FAIL` with `Edit`.
      - Go straight to setting `Verdict`.
    - Append a log entry.
-6. Run the auto-resolver before any hand-classification. It resolves every append-only ledger, the dependency lockfile, a generated register, the generated block of an embedding doc (a doc the register's script copies that block into) and the install record (`.bkit/version`), commits the merge once no conflicted path is left, runs a declared `bkit:generate`, and stops with the merge still in progress when a conflict needs judgement. `{STATUS}` is the `status.jsonl` path the Read list names:
+6. Run the auto-resolver before any hand-classification. It resolves every append-only ledger, the dependency lockfile, a generated register, the generated block of an embedding doc (a doc the register's script copies that block into) and the install record (`.bkit/version`), commits the merge once no conflicts remain, runs a declared `bkit:generate`, and stops with the merge still in progress when a conflict needs judgement. `{STATUS}` is the `status.jsonl` path the Read list names:
    ```bash
    BKIT="$(dirname "$(git rev-parse --path-format=absolute --git-common-dir)")/node_modules/.bin/bkit"
    [ -x "$BKIT" ] || BKIT="$(command -v bkit || echo "$BKIT")"
-   "$BKIT" branches sync --merge --target="{MERGE_TARGET}" --file="{STATUS}"
+   "$BKIT" branches sync --merge --target="{MERGE_TARGET}" --file="{STATUS}" --sentinel="$(dirname "{STATUS}")/.rebase-failed"
    case $? in
      0) echo "MERGE_COMPLETE" ;;
      24) echo "HAND_RESOLVE" ;;
diff --git a/.bkit/core/workflows/bkit-ship.md b/.bkit/core/workflows/bkit-ship.md
index e4ec90204..314d6e621 100644
--- a/.bkit/core/workflows/bkit-ship.md
+++ b/.bkit/core/workflows/bkit-ship.md
@@ -272,7 +272,7 @@ description: "Ship Feature — Autonomous merge and archive"
    Reconcile and publish before probing or opening a PR, including on resume:
 
    ```bash
-   "{BKIT}" branches sync --reconcile-feature --fid="{FID}" --file="{STATUS}"
+   "{BKIT}" branches sync --reconcile-feature --fid="{FID}" --file="{STATUS}" --sentinel="docs/plans/{YYYYMM}/logs/{FID}/.rebase-failed"
    ```
 
    Route — first match wins:
@@ -429,7 +429,7 @@ description: "Ship Feature — Autonomous merge and archive"
 
 1. Reconcile again on every integration retry, then publish before selecting `BASE_PATH`:
    ```bash
-   "{BKIT}" branches sync --reconcile-feature --fid="{FID}" --file="{STATUS}"
+   "{BKIT}" branches sync --reconcile-feature --fid="{FID}" --file="{STATUS}" --sentinel="docs/plans/{YYYYMM}/logs/{FID}/.rebase-failed"
    ```
    Hold `basePath` as `BASE_PATH`, `reconciledHead` as `ENTRY_HEAD` and `CODE_HEAD`. **If** exit 24 → hold `target` as `MERGE_TARGET`, `pending` as `PENDING`, set `RECONCILE_NEXT` = Step 3 → Step 4 sub-step 2. **If** another non-zero exit → **Failure Path**.
    ```bash
@@ -461,7 +461,7 @@ description: "Ship Feature — Autonomous merge and archive"
 
 **Run only if** `BASE_PATH` = B **or** a feature reconciliation left `PENDING` conflicts.
 
-1. Merge `origin/dev` into `SHIP_BRANCH` locally. The block commits the run's uncommitted work first, unions the append-only ledgers, regenerates a conflicted lockfile from `dev`'s copy, rebuilds a conflicted generated register from `dev`'s copy, takes `dev`'s copy of the generated block in a conflicted embedding doc (a doc the register's script copies that block into) and merges the rest of that doc, merges a conflicted install record (`.bkit/version`) entry by entry with `dev`'s value where both sides changed an entry, runs a declared `bkit:generate`, and leaves every other conflict in the tree for sub-step 2. GitHub ignores `merge=union`, so the merged commit, not a server-side update or a rebase, is what makes the PR mergeable. No commit the block makes carries a skip token, so the sub-step 3 push starts CI at the merged head and Step 9 waits on that run:
+1. Merge `origin/dev` into `SHIP_BRANCH` locally. The block commits the run's uncommitted work first, unions the append-only ledgers, regenerates a conflicted lockfile from `dev`'s copy, rebuilds a conflicted generated register from `dev`'s copy, takes `dev`'s copy of the generated block in a conflicted embedding doc (a doc the register's script copies that block into) and merges the rest of that doc, merges a conflicted install record (`.bkit/version`) entry by entry with `dev`'s value where both sides changed an entry, runs a declared `bkit:generate`, and leaves every other conflict in the tree for sub-step 2. GitHub ignores `merge=union`, so the merged commit, not a server-side update or a rebase, makes the PR mergeable. No commit the block makes carries a skip token, so the sub-step 3 push starts CI at the merged head and Step 9 waits on that run:
    ```bash
    cd "{WORKTREE_PATH}" && "{BKIT}" branches sync --merge --fid="{FID}" --file="{STATUS}" --target="origin/dev" --sentinel="docs/plans/{YYYYMM}/logs/{FID}/.rebase-failed"
    ```
diff --git a/.bkit/instructions.md b/.bkit/instructions.md
index 9558bf853..d9299443b 100644
--- a/.bkit/instructions.md
+++ b/.bkit/instructions.md
@@ -11085,7 +11085,7 @@ Each unconfirmed item deferred (`decisions pending --defer`)
 **If** `BASE_PATH` = A → Step 5 (skip integration — dev has not moved; no `bkit:generate`, because CI fails on a stale generated file and Step 10 regenerates when that is the only failure).
 **If** `BASE_PATH` = B → Step 4 (integration required; its merge runs `bkit:generate`).
 Ancestor verdict determined
-Merge `origin/dev` into `SHIP_BRANCH` locally. The block commits the run's uncommitted work first, unions the append-only ledgers, regenerates a conflicted lockfile from `dev`'s copy, rebuilds a conflicted generated register from `dev`'s copy, takes `dev`'s copy of the generated block in a conflicted embedding doc (a doc the register's script copies that block into) and merges the rest of that doc, merges a conflicted install record (`.bkit/version`) entry by entry with `dev`'s value where both sides changed an entry, runs a declared `bkit:generate`, and leaves every other conflict in the tree for sub-step 2. GitHub ignores `merge=union`, so the merged commit, not a server-side update or a rebase, is what makes the PR mergeable. No commit the block makes carries a skip token, so the sub-step 3 push starts CI at the merged head and Step 9 waits on that run:
+Merge `origin/dev` into `SHIP_BRANCH` locally. The block commits the run's uncommitted work first, unions the append-only ledgers, regenerates a conflicted lockfile from `dev`'s copy, rebuilds a conflicted generated register from `dev`'s copy, takes `dev`'s copy of the generated block in a conflicted embedding doc (a doc the register's script copies that block into) and merges the rest of that doc, merges a conflicted install record (`.bkit/version`) entry by entry with `dev`'s value where both sides changed an entry, runs a declared `bkit:generate`, and leaves every other conflict in the tree for sub-step 2. GitHub ignores `merge=union`, so the merged commit, not a server-side update or a rebase, makes the PR mergeable. No commit the block makes carries a skip token, so the sub-step 3 push starts CI at the merged head and Step 9 waits on that run:
 **If** exit 0 **and** `MERGE_OUTCOME` = merged → sub-step 3.
 **If** exit 0 **and** `MERGE_OUTCOME` = current → Step 5. `dev` has not moved since Step 3.
 **If** exit 24 → the merge is still in progress with the `PENDING` paths conflicted → sub-step 2.
@@ -12108,7 +12108,7 @@ Record the branch head with `git rev-parse HEAD`, and append a log entry naming
 Run `git rev-parse -q --verify MERGE_HEAD`.
 Go straight to setting `Verdict`.
 Append a log entry.
-Run the auto-resolver before any hand-classification. It resolves every append-only ledger, the dependency lockfile, a generated register, the generated block of an embedding doc (a doc the register's script copies that block into) and the install record (`.bkit/version`), commits the merge once no conflicted path is left, runs a declared `bkit:generate`, and stops with the merge still in progress when a conflict needs judgement. `{STATUS}` is the `status.jsonl` path the Read list names:
+Run the auto-resolver before any hand-classification. It resolves every append-only ledger, the dependency lockfile, a generated register, the generated block of an embedding doc (a doc the register's script copies that block into) and the install record (`.bkit/version`), commits the merge once no conflicts remain, runs a declared `bkit:generate`, and stops with the merge still in progress when a conflict needs judgement. `{STATUS}` is the `status.jsonl` path the Read list names:
 Append a log entry with what it printed and its `resolved` and `pending` paths.
 **If** it printed `MERGE_COMPLETE` → the merge is committed. Skip to the verify gate.
 **If** it printed `HAND_RESOLVE` → the merge is still in progress, and the paths in its `pending` list are still conflicted. Continue to classification.
diff --git a/.bkit/version b/.bkit/version
index 09f5ec8b7..c70eb20f2 100644
--- a/.bkit/version
+++ b/.bkit/version
@@ -16,7 +16,7 @@
     ".claude/commands/bkit-debug.md": "eac76c654393ae0f9ced5780cb99bb938713aaf61e03c4b23e75edf1db15edf4",
     ".claude/commands/bkit-design.md": "309989706b03f29dde90fd7ce99b2d3d15d9024accd3b65f05b842c1ce181b2c",
     ".claude/commands/bkit-plan.md": "c1f0095deb19c41f0773509f9b1bf96ed1504aaefa9c0a1a611ef5ebe24084e8",
-    ".claude/commands/bkit-ship.md": "5f31f22817bbffb57a94427b56ce2d81ac5cbb7cd828f5874ffde91792c95029",
+    ".claude/commands/bkit-ship.md": "7b116b1866eb3889a18f3a9a1b913f1a36069887857bcbd9d6def05040eee81e",
     ".claude/agents/bkit-build-challenge-1.md": "653b9f74d830440890d7ad8b482ad90e4fb73e39f8db1883f7b841152f53e94f",
     ".claude/agents/bkit-build-challenge-2.md": "6cd9b54810b1a6df703d9ade12a4941223affe911bbe2f99a2fbf86960963a27",
     ".claude/agents/bkit-build-install-skills.md": "3905d854b81e747583881186fed818a307ff5618d662e1c5d36f63d257fcaa98",
@@ -38,7 +38,7 @@
     ".claude/agents/bkit-plan-review-1.md": "56f5f64628a9931e7fe4f13d5874fd89ac5ed7128c7d7e2b5e7c6e8b5fc61867",
     ".claude/agents/bkit-plan-review-2.md": "2a5ca6a4bac1025893c66d1509fbe387f00a11288e089dbd330998781ac97b71",
     ".claude/agents/bkit-plan-update.md": "d93ac6562a60bc94615598c7b4aa6b750d150845725b5f245bab7c7c66a72f62",
-    ".claude/agents/bkit-ship-conflict-resolve.md": "6dbe3ebc5351554f731c528a3daa67fcab92537b7754fe21a1df96a4d9c59b62",
+    ".claude/agents/bkit-ship-conflict-resolve.md": "c943e967c8bcb49c1b71471f11c41198fb5705849cd4d38806041ef536b055e0",
     ".claude/agents/bkit-ship-deferred-sweep.md": "404edc2e241c103094c59affa4d2a33c0a7e764b1100510551bad4695ed906fb",
     ".claude/agents/bkit-ship-update-docs.md": "ea126c6a5337d2e480b73b9713da817cfe9a02eb73ee391414bb4aabcd33f0ef",
     ".claude/agents/bkit-utility-compress-markdown.md": "ad5534deab3f5dd139c643650eff44e92a241f6dadadb6a59ce937d67eec12fa",
@@ -48,7 +48,7 @@
     ".cursor/commands/bkit-debug.md": "82360c2fed1b386f3c964581cb770685fed0f7cd6f9ed2425a1fa13f9f6cb56a",
     ".cursor/commands/bkit-design.md": "8fe73437268ca5b8db68dc6aa4ae61296e25a45c573743d1666dfa868d7b1dd8",
     ".cursor/commands/bkit-plan.md": "26fb8bf2ec1dc17c1589a86c9235c55365a409263ddd387933e81e433d6f7150",
-    ".cursor/commands/bkit-ship.md": "2bb28d5c4afb738d77a54f65389a733180f728ecb2d3d842110b7cb8814f202c",
+    ".cursor/commands/bkit-ship.md": "aa68b8575b10351584e9a9e7b3ad753dca3276fe2a9ffff9bad5b742db440102",
     ".cursor/agents/bkit-build-challenge-1.md": "09b36a11bb8aec7ffd856a34a99785acd6dff3fe295b9432b61c91442a90a7d1",
     ".cursor/agents/bkit-build-challenge-2.md": "e0bb64c727c47eeb93f949fab944bb963a2ad6693e2f4d65a754cd7f2b4d8236",
     ".cursor/agents/bkit-build-install-skills.md": "6adb8ef3614f21f36d9ea8d152182c42565358224c6b5f54858ba2a3ada8d01e",
@@ -70,7 +70,7 @@
     ".cursor/agents/bkit-plan-review-1.md": "7d221cc7754d65ae17b75bbdbaed54fda1c68202c269f552306309a39d82e10c",
     ".cursor/agents/bkit-plan-review-2.md": "77c38574923ffd34af05a00e0ad69764824d25c66132654fea4cb1dfb7599632",
     ".cursor/agents/bkit-plan-update.md": "dd9d491b312b00416201a1e96544957b067e918f05aebf0f12a5d62aedee4457",
-    ".cursor/agents/bkit-ship-conflict-resolve.md": "8219be4d0b3af9f0366fa5c7f92fe9580cb957436fec015886a7117543f656b8",
+    ".cursor/agents/bkit-ship-conflict-resolve.md": "3d58ec148116432940bf48b9301364e65dd5cb731055f87023cbab6da79ec463",
     ".cursor/agents/bkit-ship-deferred-sweep.md": "5fb8ecb2919420450d2fa7264d20429681f5dc0485afc7afff142faabac73f04",
     ".cursor/agents/bkit-ship-update-docs.md": "fa4e00a8cdc8ecf887c876f2fe11f59c79e19e72ee81af38c3f4bc4120a6bfe4",
     ".cursor/agents/bkit-utility-compress-markdown.md": "c7ea3d8e82a2619fa0330430f48e865a15a9c7e5b0b8e9503546627e9e822dcb",
@@ -96,7 +96,7 @@
     ".opencode/agents/bkit-plan-review-1.md": "4f652f569d81ef1ea868f4a13a75c087e9d17d9fded7a2240bc94ef4f3cd6790",
     ".opencode/agents/bkit-plan-review-2.md": "da0abb6a8b04cfbbcfe1c6e40d737ff3122bd8f714a212197dd27ad8bffe9077",
     ".opencode/agents/bkit-plan-update.md": "b3c49590042525bbecf119ea7dfc2d6307f0f435e79a504cda9122cdf4d1475b",
-    ".opencode/agents/bkit-ship-conflict-resolve.md": "ca583059ecffad29c4969bb695bcb445b3131ce2de46c08446b4f7bb9f7617cd",
+    ".opencode/agents/bkit-ship-conflict-resolve.md": "08095ffeb02695e424fac9391b14c7b08de7b65f8912d7fcdef46b2fce18bb1d",
     ".opencode/agents/bkit-ship-deferred-sweep.md": "30ca5b39930ba7cfa780476dd55c5cf3d0c525c87331bed7113ff0bda0cd5edd",
     ".opencode/agents/bkit-ship-update-docs.md": "efeae12dd3c7122dc17d204dab233970a9f07c04cfca7dd80ffe7ee7e2579866",
     ".opencode/agents/bkit-utility-compress-markdown.md": "8861ee911b542e657505c38c08737783ed532b804d262bd410e002dc7121379d",
@@ -106,7 +106,7 @@
     ".opencode/commands/bkit-debug.md": "466a9e2649a783faa7a401e8e41e3e6bf70dcb4d1ab50a48a20805e89df4b554",
     ".opencode/commands/bkit-design.md": "9d7174ff0bef8d7520c953e9c1c3a8fe481a902302259d552799e9b98c1a7491",
     ".opencode/commands/bkit-plan.md": "62beeb67ef4351bcc690b65bc5fc48b6930bffc1aedefc522f1a92fb3eca1ad0",
-    ".opencode/commands/bkit-ship.md": "95c39c5f9297845e41cb5474cc0679ed2a0509199e3b80acfcaef954729daf34",
+    ".opencode/commands/bkit-ship.md": "154c8abe9dde00ba2438332e53f7bd946695d52efaf0deb2d856672252798fe1",
     ".claude/agents/bkit-design-spike.md": "4b5c5368d64980f047bdab4373cf4c256fe1a983d0d22a515340f25fbd5f8819",
     ".cursor/agents/bkit-design-spike.md": "e423623309902d4d05e714570d540a0ecbd4909d858e72dc8d0a485597b47228",
     ".opencode/agents/bkit-design-spike.md": "b97c0c504fe8ff8aa72d1073e7a052dee874922f7f2d2bbfb3309adc3716d4a5",
@@ -137,7 +137,7 @@
     ".codex/agents/bkit-plan-review-1.toml": "d0ce4301397ec55b2328ade902524ba42c9268e5048ee1dcdb00d138c0d10337",
     ".codex/agents/bkit-plan-review-2.toml": "1bd8bad79731b5b75bfcc4e2dae037e925f2543711605fabde2d129e1ee60c15",
     ".codex/agents/bkit-plan-update.toml": "711c25f67fddb4eda0f09f681456dd058ee40c6e55bba64b8a160f4ef5aba187",
-    ".codex/agents/bkit-ship-conflict-resolve.toml": "57c3fe93d493e8287e108065deb6a395c87683c4b1d91e1dae6d6de2eb6d4313",
+    ".codex/agents/bkit-ship-conflict-resolve.toml": "b08a5df80f92a18647bf9376636082ac0d62d48eb8b91115aa74f6b5a3cb563e",
     ".codex/agents/bkit-ship-deferred-sweep.toml": "d61f5bc4cabca94768291b34797249dd84123b3d3102d450b70d5e64ec8f6d08",
     ".codex/agents/bkit-ship-update-docs.toml": "0ea4eb99deb41c220845e1d35576c5a38a50b5a747b8b0685098be388e830d6d",
     ".codex/agents/bkit-utility-compress-markdown.toml": "f143e2e2f737d278b62efe295da946ee83c585808e8c92c8b4971d33d1580f42",
@@ -211,7 +211,7 @@
     ".bkit/providers.md": "2434def313378c0bd9e7a59a44f93e48f4db031547357c7a3fb44bbe14dd71d5",
     ".bkit/prompts.md": "50f193998512b8b71d053694228b33b0223d152aff87d3ad7fd586dd0a94d649",
     ".bkit/trackers.md": "e8101d0a97298b4af159736ae6e78ca33846c0f6951bd712e163302446b2bddf",
-    ".bkit/workflows.md": "4062ec129650647b833935f0ad59c5a41fb2299b80d79b7a6a344941e1609d45",
+    ".bkit/workflows.md": "88ec3e0323014a6aa556772d1677ac0bf6be55b2e019b9431325f070ea7ad19b",
     ".bkit/README.md": "d2877766eb1978622a516248122c9f61aa78d76e631df71180cfa0b480a038e8",
     ".cursor/rules/bkit-rules.mdc": "36782c0c77a3eabb5a89b82804465d9960ecc7bc4962531fdef9f5c5be07e84d",
     ".claude/hooks/bkit-gateguard.cjs": "ae6358523d8033cf3ccdb6bb306e91f3feaa702effd8b73ecd838c1ace04fa87",
diff --git a/.bkit/workflows.md b/.bkit/workflows.md
index 7b41ee48b..bd34ffcda 100644
--- a/.bkit/workflows.md
+++ b/.bkit/workflows.md
@@ -849,7 +849,7 @@ Every command has a `🤖 Failure Path` section before Step 1. Any step, tool or
 | --- | --- | --- | --- |
 | 1 | Append-only ledgers (`docs/knowledge.jsonl`, `docs/decisions.jsonl`, `docs/deferrals.jsonl`, `docs/failures.jsonl`, `.bkit/issues.jsonl`, `docs/roadmap.md`, `.bkit/stats.jsonl`) + per-FID `status.jsonl` (`docs/plans/**/status.jsonl`) | `merge=union` — git auto-concatenates both sides | `.gitattributes` (template at `.bkit/shared/.gitattributes`, installed to consumer roots by `bkit install`); conflict never reaches the workflow |
 | 2 | Any combination of the Tier-1 ledgers, `.bkit/friction.jsonl`, the dependency lockfile (pnpm, npm, yarn, bun, cargo, go, uv), a generated register (`docs/capabilities.md`, `REGISTERS` in `.bkit/core/engine/commands/workflow/branches.ts`), an embedding doc (a doc the register's script copies a generated block into, listed by `GRAPH_EMBED_DOCS` in the repo's `scripts/graphify/bkit-graphify.sh`; the shipped template lists none), the install record (`.bkit/version`), and this feature's own plan files (`docs/plans/{YYYYMM}/logs/{FID}/` and `docs/plans/{YYYYMM}/{FID}-plan.md`, on a branch named `feat/{FID}`; a plan-closed branch left on the remote holds the same files `dev` does) | `bkit branches rebase` — union-resolves each ledger (`git merge-file --union` over the three index stages), takes the rebase target's lockfile and regenerates it (`LOCKFILE_REGENERATE`, `.bkit/core/engine/shared/package-manager.ts`), takes the rebase target's copy of a register and carries the branch's edit to its hand-written region (the overrides block) onto it, takes the rebase target's copy of an embedding doc's generated block and merges the rest of that doc as git would, merges the install record entry by entry (each entry takes the side that changed it, and the rebase target's value when both did), takes the rebase target's copy of this feature's own plan files (`RESOLVED {path} — took the rebase target's copy`; a branch copy that differs from the target's is first kept under the outbox's `{FID}/dropped-logs/{time}/{path}`, one `{time}` folder per rebase and `{time}/round-{N}/{path}` for a later round's copy of a path already kept, and that path is named on the `RESOLVED` line; a commit emptied by taking the target's copy over a branch side that changed or deleted the file is skipped with `SKIPPED a commit emptied by taking the rebase target's copy of {paths}`; when that copy cannot be kept aside the rebase refuses with `REFUSE {path} — the branch's differing copy could not be kept aside ({error}); routing to Failure Path`; another feature's plan logs and a plan file on a branch not named `feat/{FID}` still refuse, where `{FID}` is a slug of lowercase letters, digits and dashes, so `feat/logs/995-y/x` gets no plan-file rule), then drives `--continue` / `--skip` to completion. Once the rebase completes it runs the register's rebuild script (`scripts/graphify/bkit-graphify.sh refresh`) when that script exists, and commits only the paths the rebuild changed. The install record needs no rebuild: `bkit upgrade` refreshes a fingerprint left at the target's value once the file matches what bkit writes, and until then treats that file as edited by hand. When both sides changed the hand-written region, an embedding doc still conflicts outside its generated block, or a side deleted the install record, the rebase refuses, as in Tier 3. A rebuild that fails, or a missing script, leaves the target's copy and does not fail the rebase: the pre-push gate, CI and ship's `bkit:generate` still judge the register | `bkit worktrees setup` exits 3 on a conflicted resume rebase and leaves it in progress → Step 2 runs `bkit branches rebase --sentinel= --log-file= --file=` → re-runs `setup`; non-zero → Failure Path. A completed rebase writes one `engine-action` row (`action: rebase`, key `rebase/<old HEAD>`, ref the new HEAD) to `status.jsonl`, from `setup` itself or from `--file=`, so a rewritten branch history is on the record |
-| 3 | Code, configs, anything else | `bkit branches rebase` refuses (exit 3), aborts the rebase, and writes sentinel `docs/plans/{YYYYMM}/logs/{FID}/.rebase-failed` → Failure Path → conditional handover (`bkit workflows fail` reports `handoverNeeded`) | Sentinel-file pattern. In `/bkit-ship` Step 4, `bkit branches sync --merge` resolves the merge's ledgers, lockfile, generated register, embedding docs and install record itself, leaves the other paths conflicted with the merge in progress, writes no sentinel and exits 24 (`pending`); the workflow then invokes `@bkit-ship-conflict-resolve`, which resolves them by hand and runs the block again, which commits the merge. A ledger, lockfile, register, embedding-doc or install-record resolution that fails aborts the merge and writes the sentinel |
+| 3 | Code, configs, anything else | `bkit branches rebase` refuses (exit 3), aborts the rebase, and writes sentinel `docs/plans/{YYYYMM}/logs/{FID}/.rebase-failed` → Failure Path → conditional handover (`bkit workflows fail` reports `handoverNeeded`) | Sentinel-file pattern. In `/bkit-ship`, `bkit branches sync` (`--reconcile-feature` in Steps 2 and 3, `--merge` in Step 4 and `@bkit-ship-conflict-resolve`) removes `.rebase-failed` on entry and writes it on both `pending` (exit 24) and `refused` outcomes. On `pending`, `sync` resolves the merge's ledgers, lockfile, generated register, embedding docs and install record itself, leaves the other paths conflicted with the merge in progress, writes `.rebase-failed` and exits 24 (`pending`). Step 4 then invokes `@bkit-ship-conflict-resolve`, which resolves mechanical conflicts and runs `sync --merge` again, deleting `.rebase-failed` when the merge completes cleanly, or aborts on `FAIL` with `.rebase-failed` left in place for the Failure Path handover. A ledger, lockfile, register, embedding-doc, install-record or pre-merge check that refuses also leaves `.rebase-failed` in place |
 
 **Why Tier 1 `merge=union` not workflow step:** the trade-off is interleaved or duplicated rows when both sides append. Readers de-dupe on an identity tuple (`(kind, repo, key)`), so that is not a regression. `.gitattributes` is the standard git mechanism and pre-empts the conflict for all callers. It excludes `.bkit/friction.jsonl`, because same-`key` updates break the strict-append union safety.
 
@@ -1162,7 +1162,7 @@ The following table describes the local discovery route and shared step mechanic
 | 11 — Update Local Dev | — | `bkit branches sync-dev`: fetch + fast-forward local `dev` to `origin/dev`, no checkout (`merge --ff-only` + frozen install when the main checkout is on `dev` and `dev` moved; install failure → exit 16 → **Failure Path**). Local-only `dev` commits → logged with the publish command, never pushed; step still passes. Step key `ship-switch-to-dev`. |
 | 12 — Close Workflow | — | `runs gate --squash-of= --capstone-only --record= --wait` reads the squash commit, waits for its CI run on the PR's base branch to finish, then records the post-merge verdict; only the squash capstone decides. A run still going when the wait runs out is exit 11, with no row. `workflows close --flush` lands the path-scoped close record through the throwaway dev checkout, or a close PR when refused. Guarded cleanup removes a clean workflow-owned worktree and landed local ref only with fresh, matching evidence; dirty/index/unlanded work and changed refs are reported and retained. The remote ref is deleted at its proved landed tip, or remains when origin refuses. Record landing and lock release continue independently of retained work. Gate 12 reads status from dev. Copy/display the summary and tips, update the issue to review, then stop. |
 
-**Failure Path** books in `BOOK_ROOT` (not `--git-common-dir`), runs `bkit workflows fail` (aborts a rebase or merge, appends `workflow-failed`, releases the lock, clears `.deferred-blocked`), and includes conditional handover via `@bkit-debug-abort-handover` writing `ship-handover.md` when max-retry exhausted.
+**Failure Path** books in `BOOK_ROOT` (not `--git-common-dir`), runs `bkit workflows fail` (aborts a rebase or merge, appends `workflow-failed`, releases the lock, clears `.rebase-failed` and `.deferred-blocked`), and includes conditional handover via `@bkit-debug-abort-handover` writing `ship-handover.md` when `.rebase-failed` or `.deferred-blocked` was present or max-retry is exhausted.
 
 ### Audits
 
diff --git a/.claude/agents/bkit-ship-conflict-resolve.md b/.claude/agents/bkit-ship-conflict-resolve.md
index e1c480129..64b997f4f 100644
--- a/.claude/agents/bkit-ship-conflict-resolve.md
+++ b/.claude/agents/bkit-ship-conflict-resolve.md
@@ -64,11 +64,11 @@ autoCompactWindow: 300000
      - Set `Verdict` = `FAIL` with `Edit`.
      - Go straight to setting `Verdict`.
    - Append a log entry.
-6. Run the auto-resolver before any hand-classification. It resolves every append-only ledger, the dependency lockfile, a generated register, the generated block of an embedding doc (a doc the register's script copies that block into) and the install record (`.bkit/version`), commits the merge once no conflicted path is left, runs a declared `bkit:generate`, and stops with the merge still in progress when a conflict needs judgement. `{STATUS}` is the `status.jsonl` path the Read list names:
+6. Run the auto-resolver before any hand-classification. It resolves every append-only ledger, the dependency lockfile, a generated register, the generated block of an embedding doc (a doc the register's script copies that block into) and the install record (`.bkit/version`), commits the merge once no conflicts remain, runs a declared `bkit:generate`, and stops with the merge still in progress when a conflict needs judgement. `{STATUS}` is the `status.jsonl` path the Read list names:
    ```bash
    BKIT="$(dirname "$(git rev-parse --path-format=absolute --git-common-dir)")/node_modules/.bin/bkit"
    [ -x "$BKIT" ] || BKIT="$(command -v bkit || echo "$BKIT")"
-   "$BKIT" branches sync --merge --target="{MERGE_TARGET}" --file="{STATUS}"
+   "$BKIT" branches sync --merge --target="{MERGE_TARGET}" --file="{STATUS}" --sentinel="$(dirname "{STATUS}")/.rebase-failed"
    case $? in
      0) echo "MERGE_COMPLETE" ;;
      24) echo "HAND_RESOLVE" ;;
diff --git a/.claude/commands/bkit-ship.md b/.claude/commands/bkit-ship.md
index 01c1e58ab..57edecded 100644
--- a/.claude/commands/bkit-ship.md
+++ b/.claude/commands/bkit-ship.md
@@ -227,7 +227,7 @@ description: "Ship Feature — Autonomous merge and archive"
    Reconcile and publish before probing or opening a PR, including on resume:
 
    ```bash
-   "{BKIT}" branches sync --reconcile-feature --fid="{FID}" --file="{STATUS}"
+   "{BKIT}" branches sync --reconcile-feature --fid="{FID}" --file="{STATUS}" --sentinel="docs/plans/{YYYYMM}/logs/{FID}/.rebase-failed"
    ```
 
    Route — first match wins:
@@ -384,7 +384,7 @@ description: "Ship Feature — Autonomous merge and archive"
 
 1. Reconcile again on every integration retry, then publish before selecting `BASE_PATH`:
    ```bash
-   "{BKIT}" branches sync --reconcile-feature --fid="{FID}" --file="{STATUS}"
+   "{BKIT}" branches sync --reconcile-feature --fid="{FID}" --file="{STATUS}" --sentinel="docs/plans/{YYYYMM}/logs/{FID}/.rebase-failed"
    ```
    Hold `basePath` as `BASE_PATH`, `reconciledHead` as `ENTRY_HEAD` and `CODE_HEAD`. **If** exit 24 → hold `target` as `MERGE_TARGET`, `pending` as `PENDING`, set `RECONCILE_NEXT` = Step 3 → Step 4 sub-step 2. **If** another non-zero exit → **Failure Path**.
    ```bash
@@ -416,7 +416,7 @@ description: "Ship Feature — Autonomous merge and archive"
 
 **Run only if** `BASE_PATH` = B **or** a feature reconciliation left `PENDING` conflicts.
 
-1. Merge `origin/dev` into `SHIP_BRANCH` locally. The block commits the run's uncommitted work first, unions the append-only ledgers, regenerates a conflicted lockfile from `dev`'s copy, rebuilds a conflicted generated register from `dev`'s copy, takes `dev`'s copy of the generated block in a conflicted embedding doc (a doc the register's script copies that block into) and merges the rest of that doc, merges a conflicted install record (`.bkit/version`) entry by entry with `dev`'s value where both sides changed an entry, runs a declared `bkit:generate`, and leaves every other conflict in the tree for sub-step 2. GitHub ignores `merge=union`, so the merged commit, not a server-side update or a rebase, is what makes the PR mergeable. No commit the block makes carries a skip token, so the sub-step 3 push starts CI at the merged head and Step 9 waits on that run:
+1. Merge `origin/dev` into `SHIP_BRANCH` locally. The block commits the run's uncommitted work first, unions the append-only ledgers, regenerates a conflicted lockfile from `dev`'s copy, rebuilds a conflicted generated register from `dev`'s copy, takes `dev`'s copy of the generated block in a conflicted embedding doc (a doc the register's script copies that block into) and merges the rest of that doc, merges a conflicted install record (`.bkit/version`) entry by entry with `dev`'s value where both sides changed an entry, runs a declared `bkit:generate`, and leaves every other conflict in the tree for sub-step 2. GitHub ignores `merge=union`, so the merged commit, not a server-side update or a rebase, makes the PR mergeable. No commit the block makes carries a skip token, so the sub-step 3 push starts CI at the merged head and Step 9 waits on that run:
    ```bash
    cd "{WORKTREE_PATH}" && "{BKIT}" branches sync --merge --fid="{FID}" --file="{STATUS}" --target="origin/dev" --sentinel="docs/plans/{YYYYMM}/logs/{FID}/.rebase-failed"
    ```
diff --git a/.codex/agents/bkit-ship-conflict-resolve.toml b/.codex/agents/bkit-ship-conflict-resolve.toml
index 994ea1347..e8e8de033 100644
--- a/.codex/agents/bkit-ship-conflict-resolve.toml
+++ b/.codex/agents/bkit-ship-conflict-resolve.toml
@@ -51,11 +51,11 @@ developer_instructions = """
      - Set `Verdict` = `FAIL` with `Edit`.
      - Go straight to setting `Verdict`.
    - Append a log entry.
-6. Run the auto-resolver before any hand-classification. It resolves every append-only ledger, the dependency lockfile, a generated register, the generated block of an embedding doc (a doc the register's script copies that block into) and the install record (`.bkit/version`), commits the merge once no conflicted path is left, runs a declared `bkit:generate`, and stops with the merge still in progress when a conflict needs judgement. `{STATUS}` is the `status.jsonl` path the Read list names:
+6. Run the auto-resolver before any hand-classification. It resolves every append-only ledger, the dependency lockfile, a generated register, the generated block of an embedding doc (a doc the register's script copies that block into) and the install record (`.bkit/version`), commits the merge once no conflicts remain, runs a declared `bkit:generate`, and stops with the merge still in progress when a conflict needs judgement. `{STATUS}` is the `status.jsonl` path the Read list names:
    ```bash
    BKIT="$(dirname "$(git rev-parse --path-format=absolute --git-common-dir)")/node_modules/.bin/bkit"
    [ -x "$BKIT" ] || BKIT="$(command -v bkit || echo "$BKIT")"
-   "$BKIT" branches sync --merge --target="{MERGE_TARGET}" --file="{STATUS}"
+   "$BKIT" branches sync --merge --target="{MERGE_TARGET}" --file="{STATUS}" --sentinel="$(dirname "{STATUS}")/.rebase-failed"
    case $? in
      0) echo "MERGE_COMPLETE" ;;
      24) echo "HAND_RESOLVE" ;;
diff --git a/.cursor/agents/bkit-ship-conflict-resolve.md b/.cursor/agents/bkit-ship-conflict-resolve.md
index dff6de25f..12e7e5358 100644
--- a/.cursor/agents/bkit-ship-conflict-resolve.md
+++ b/.cursor/agents/bkit-ship-conflict-resolve.md
@@ -61,11 +61,11 @@ tools:
      - Set `Verdict` = `FAIL` with `Edit`.
      - Go straight to setting `Verdict`.
    - Append a log entry.
-6. Run the auto-resolver before any hand-classification. It resolves every append-only ledger, the dependency lockfile, a generated register, the generated block of an embedding doc (a doc the register's script copies that block into) and the install record (`.bkit/version`), commits the merge once no conflicted path is left, runs a declared `bkit:generate`, and stops with the merge still in progress when a conflict needs judgement. `{STATUS}` is the `status.jsonl` path the Read list names:
+6. Run the auto-resolver before any hand-classification. It resolves every append-only ledger, the dependency lockfile, a generated register, the generated block of an embedding doc (a doc the register's script copies that block into) and the install record (`.bkit/version`), commits the merge once no conflicts remain, runs a declared `bkit:generate`, and stops with the merge still in progress when a conflict needs judgement. `{STATUS}` is the `status.jsonl` path the Read list names:
    ```bash
    BKIT="$(dirname "$(git rev-parse --path-format=absolute --git-common-dir)")/node_modules/.bin/bkit"
    [ -x "$BKIT" ] || BKIT="$(command -v bkit || echo "$BKIT")"
-   "$BKIT" branches sync --merge --target="{MERGE_TARGET}" --file="{STATUS}"
+   "$BKIT" branches sync --merge --target="{MERGE_TARGET}" --file="{STATUS}" --sentinel="$(dirname "{STATUS}")/.rebase-failed"
    case $? in
      0) echo "MERGE_COMPLETE" ;;
      24) echo "HAND_RESOLVE" ;;
diff --git a/.cursor/commands/bkit-ship.md b/.cursor/commands/bkit-ship.md
index 6e38e4c82..9ddb2f89b 100644
--- a/.cursor/commands/bkit-ship.md
+++ b/.cursor/commands/bkit-ship.md
@@ -226,7 +226,7 @@ Ship Feature — Autonomous merge and archive
    Reconcile and publish before probing or opening a PR, including on resume:
 
    ```bash
-   "{BKIT}" branches sync --reconcile-feature --fid="{FID}" --file="{STATUS}"
+   "{BKIT}" branches sync --reconcile-feature --fid="{FID}" --file="{STATUS}" --sentinel="docs/plans/{YYYYMM}/logs/{FID}/.rebase-failed"
    ```
 
    Route — first match wins:
@@ -383,7 +383,7 @@ Ship Feature — Autonomous merge and archive
 
 1. Reconcile again on every integration retry, then publish before selecting `BASE_PATH`:
    ```bash
-   "{BKIT}" branches sync --reconcile-feature --fid="{FID}" --file="{STATUS}"
+   "{BKIT}" branches sync --reconcile-feature --fid="{FID}" --file="{STATUS}" --sentinel="docs/plans/{YYYYMM}/logs/{FID}/.rebase-failed"
    ```
    Hold `basePath` as `BASE_PATH`, `reconciledHead` as `ENTRY_HEAD` and `CODE_HEAD`. **If** exit 24 → hold `target` as `MERGE_TARGET`, `pending` as `PENDING`, set `RECONCILE_NEXT` = Step 3 → Step 4 sub-step 2. **If** another non-zero exit → **Failure Path**.
    ```bash
@@ -415,7 +415,7 @@ Ship Feature — Autonomous merge and archive
 
 **Run only if** `BASE_PATH` = B **or** a feature reconciliation left `PENDING` conflicts.
 
-1. Merge `origin/dev` into `SHIP_BRANCH` locally. The block commits the run's uncommitted work first, unions the append-only ledgers, regenerates a conflicted lockfile from `dev`'s copy, rebuilds a conflicted generated register from `dev`'s copy, takes `dev`'s copy of the generated block in a conflicted embedding doc (a doc the register's script copies that block into) and merges the rest of that doc, merges a conflicted install record (`.bkit/version`) entry by entry with `dev`'s value where both sides changed an entry, runs a declared `bkit:generate`, and leaves every other conflict in the tree for sub-step 2. GitHub ignores `merge=union`, so the merged commit, not a server-side update or a rebase, is what makes the PR mergeable. No commit the block makes carries a skip token, so the sub-step 3 push starts CI at the merged head and Step 9 waits on that run:
+1. Merge `origin/dev` into `SHIP_BRANCH` locally. The block commits the run's uncommitted work first, unions the append-only ledgers, regenerates a conflicted lockfile from `dev`'s copy, rebuilds a conflicted generated register from `dev`'s copy, takes `dev`'s copy of the generated block in a conflicted embedding doc (a doc the register's script copies that block into) and merges the rest of that doc, merges a conflicted install record (`.bkit/version`) entry by entry with `dev`'s value where both sides changed an entry, runs a declared `bkit:generate`, and leaves every other conflict in the tree for sub-step 2. GitHub ignores `merge=union`, so the merged commit, not a server-side update or a rebase, makes the PR mergeable. No commit the block makes carries a skip token, so the sub-step 3 push starts CI at the merged head and Step 9 waits on that run:
    ```bash
    cd "{WORKTREE_PATH}" && "{BKIT}" branches sync --merge --fid="{FID}" --file="{STATUS}" --target="origin/dev" --sentinel="docs/plans/{YYYYMM}/logs/{FID}/.rebase-failed"
    ```
diff --git a/.opencode/agents/bkit-ship-conflict-resolve.md b/.opencode/agents/bkit-ship-conflict-resolve.md
index 7ab931721..90abbba22 100644
--- a/.opencode/agents/bkit-ship-conflict-resolve.md
+++ b/.opencode/agents/bkit-ship-conflict-resolve.md
@@ -62,11 +62,11 @@ tools:
      - Set `Verdict` = `FAIL` with `Edit`.
      - Go straight to setting `Verdict`.
    - Append a log entry.
-6. Run the auto-resolver before any hand-classification. It resolves every append-only ledger, the dependency lockfile, a generated register, the generated block of an embedding doc (a doc the register's script copies that block into) and the install record (`.bkit/version`), commits the merge once no conflicted path is left, runs a declared `bkit:generate`, and stops with the merge still in progress when a conflict needs judgement. `{STATUS}` is the `status.jsonl` path the Read list names:
+6. Run the auto-resolver before any hand-classification. It resolves every append-only ledger, the dependency lockfile, a generated register, the generated block of an embedding doc (a doc the register's script copies that block into) and the install record (`.bkit/version`), commits the merge once no conflicts remain, runs a declared `bkit:generate`, and stops with the merge still in progress when a conflict needs judgement. `{STATUS}` is the `status.jsonl` path the Read list names:
    ```bash
    BKIT="$(dirname "$(git rev-parse --path-format=absolute --git-common-dir)")/node_modules/.bin/bkit"
    [ -x "$BKIT" ] || BKIT="$(command -v bkit || echo "$BKIT")"
-   "$BKIT" branches sync --merge --target="{MERGE_TARGET}" --file="{STATUS}"
+   "$BKIT" branches sync --merge --target="{MERGE_TARGET}" --file="{STATUS}" --sentinel="$(dirname "{STATUS}")/.rebase-failed"
    case $? in
      0) echo "MERGE_COMPLETE" ;;
      24) echo "HAND_RESOLVE" ;;
diff --git a/.opencode/commands/bkit-ship.md b/.opencode/commands/bkit-ship.md
index 863ec2107..089b296ca 100644
--- a/.opencode/commands/bkit-ship.md
+++ b/.opencode/commands/bkit-ship.md
@@ -230,7 +230,7 @@ $ARGUMENTS
    Reconcile and publish before probing or opening a PR, including on resume:
 
    ```bash
-   "{BKIT}" branches sync --reconcile-feature --fid="{FID}" --file="{STATUS}"
+   "{BKIT}" branches sync --reconcile-feature --fid="{FID}" --file="{STATUS}" --sentinel="docs/plans/{YYYYMM}/logs/{FID}/.rebase-failed"
    ```
 
    Route — first match wins:
@@ -387,7 +387,7 @@ $ARGUMENTS
 
 1. Reconcile again on every integration retry, then publish before selecting `BASE_PATH`:
    ```bash
-   "{BKIT}" branches sync --reconcile-feature --fid="{FID}" --file="{STATUS}"
+   "{BKIT}" branches sync --reconcile-feature --fid="{FID}" --file="{STATUS}" --sentinel="docs/plans/{YYYYMM}/logs/{FID}/.rebase-failed"
    ```
    Hold `basePath` as `BASE_PATH`, `reconciledHead` as `ENTRY_HEAD` and `CODE_HEAD`. **If** exit 24 → hold `target` as `MERGE_TARGET`, `pending` as `PENDING`, set `RECONCILE_NEXT` = Step 3 → Step 4 sub-step 2. **If** another non-zero exit → **Failure Path**.
    ```bash
@@ -419,7 +419,7 @@ $ARGUMENTS
 
 **Run only if** `BASE_PATH` = B **or** a feature reconciliation left `PENDING` conflicts.
 
-1. Merge `origin/dev` into `SHIP_BRANCH` locally. The block commits the run's uncommitted work first, unions the append-only ledgers, regenerates a conflicted lockfile from `dev`'s copy, rebuilds a conflicted generated register from `dev`'s copy, takes `dev`'s copy of the generated block in a conflicted embedding doc (a doc the register's script copies that block into) and merges the rest of that doc, merges a conflicted install record (`.bkit/version`) entry by entry with `dev`'s value where both sides changed an entry, runs a declared `bkit:generate`, and leaves every other conflict in the tree for sub-step 2. GitHub ignores `merge=union`, so the merged commit, not a server-side update or a rebase, is what makes the PR mergeable. No commit the block makes carries a skip token, so the sub-step 3 push starts CI at the merged head and Step 9 waits on that run:
+1. Merge `origin/dev` into `SHIP_BRANCH` locally. The block commits the run's uncommitted work first, unions the append-only ledgers, regenerates a conflicted lockfile from `dev`'s copy, rebuilds a conflicted generated register from `dev`'s copy, takes `dev`'s copy of the generated block in a conflicted embedding doc (a doc the register's script copies that block into) and merges the rest of that doc, merges a conflicted install record (`.bkit/version`) entry by entry with `dev`'s value where both sides changed an entry, runs a declared `bkit:generate`, and leaves every other conflict in the tree for sub-step 2. GitHub ignores `merge=union`, so the merged commit, not a server-side update or a rebase, makes the PR mergeable. No commit the block makes carries a skip token, so the sub-step 3 push starts CI at the merged head and Step 9 waits on that run:
    ```bash
    cd "{WORKTREE_PATH}" && "{BKIT}" branches sync --merge --fid="{FID}" --file="{STATUS}" --target="origin/dev" --sentinel="docs/plans/{YYYYMM}/logs/{FID}/.rebase-failed"
    ```
diff --git a/dist/commands/workflow/branches.js b/dist/commands/workflow/branches.js
index 9528836ee..1a489808d 100644
--- a/dist/commands/workflow/branches.js
+++ b/dist/commands/workflow/branches.js
@@ -2024,7 +2024,14 @@ function recordMerge(statusFile, before, after) {
         ref: after,
     });
 }
-function reconcileFeature(ctx, top, branch, observed) {
+function writeSentinel(sentinelPath) {
+    if (!sentinelPath)
+        return false;
+    fs.mkdirSync(path.dirname(sentinelPath), { recursive: true });
+    fs.writeFileSync(sentinelPath, "");
+    return true;
+}
+function reconcileFeature(ctx, top, branch, observed, sentinel, sentinelPath) {
     if (branch === "" || isSharedBranch(branch)) {
         throw new CommandError(EXIT.USAGE, "feature reconciliation needs a checked-out feature branch");
     }
@@ -2108,7 +2115,16 @@ function reconcileFeature(ctx, top, branch, observed) {
         if (m.merged && file !== undefined)
             recordMerge(path.resolve(ctx.cwd, file), m.before, after);
         if (m.code !== EXIT.OK) {
-            ctx.emit({ branch, head: after, remoteHead: observed.remoteHead, ...m, target });
+            const resolvedTarget = git(top, ["rev-parse", "--verify", "--quiet", `${target}^{commit}`]) ?? target;
+            const wroteSentinel = (m.outcome === "pending" || m.outcome === "refused") && writeSentinel(sentinelPath);
+            ctx.emit({
+                branch,
+                head: after,
+                remoteHead: observed.remoteHead,
+                ...m,
+                target: resolvedTarget,
+                sentinel: wroteSentinel ? sentinel : null,
+            });
         }
         return m.code;
     };
@@ -2218,7 +2234,7 @@ function syncVerb(ctx) {
         throw new CommandError(EXIT.USAGE, "give --merge or --merge-docs, not both");
     const sentinel = str(ctx.flags.sentinel);
     const sentinelPath = sentinel === undefined ? undefined : path.resolve(ctx.cwd, sentinel);
-    if (merge && sentinelPath)
+    if ((merge || reconcile) && sentinelPath)
         fs.rmSync(sentinelPath, { force: true });
     const top = topLevel(ctx.cwd);
     const target = targetFlag === undefined
@@ -2234,9 +2250,12 @@ function syncVerb(ctx) {
     const branch = currentBranch(top);
     const observed = { remoteHead: null };
     if (reconcile) {
-        const code = reconcileFeature(ctx, top, branch, observed);
-        if (code !== EXIT.OK)
+        const code = reconcileFeature(ctx, top, branch, observed, sentinel, sentinelPath);
+        if (code !== EXIT.OK) {
+            if (code === EXIT_REFUSED)
+                writeSentinel(sentinelPath);
             return code;
+        }
     }
     const head = git(top, [
         "rev-parse",
@@ -2259,7 +2278,7 @@ function syncVerb(ctx) {
     const out = {
         branch: branch === "" ? null : branch,
         head,
-        ...(reconcile ? { remoteHead: observed.remoteHead, reconciledHead: head } : {}),
+        ...(reconcile ? { remoteHead: observed.remoteHead, reconciledHead: head, sentinel: null } : {}),
         ...(featureState
             ? { featureCodeState: featureCodeState(top, head, month, coverageFid) }
             : {}),
@@ -2307,11 +2326,7 @@ function syncVerb(ctx) {
                 ? runGit(top, ["merge-base", "--is-ancestor", target, "HEAD"]).ok
                 : out.basePath === "A",
         }, ctx.log);
-        const refused = m.outcome === "refused";
-        if (refused && sentinelPath) {
-            fs.mkdirSync(path.dirname(sentinelPath), { recursive: true });
-            fs.writeFileSync(sentinelPath, "");
-        }
+        const wroteSentinel = (m.outcome === "refused" || m.outcome === "pending") && writeSentinel(sentinelPath);
         const newHead = git(top, ["rev-parse", "HEAD"]) ?? head;
         ctx.emit({
             ...out,
@@ -2325,7 +2340,7 @@ function syncVerb(ctx) {
             carried: m.carried,
             pending: m.pending,
             aborted: m.aborted,
-            sentinel: refused && sentinel !== undefined ? sentinel : null,
+            sentinel: wroteSentinel ? sentinel : null,
         });
         const statusFile = str(ctx.flags.file);
         if (m.merged && statusFile !== undefined)
@@ -3014,7 +3029,7 @@ export const branchesCommand = {
                 {
                     name: "sentinel",
                     type: "string",
-                    help: "--merge: file removed at start and created on refusal, e.g. logs/{FID}/.rebase-failed",
+                    help: "--merge / --reconcile-feature: file removed at start and created on pending or refused outcomes, e.g. logs/{FID}/.rebase-failed",
                 },
             ],
             output: {
@@ -3035,7 +3050,7 @@ export const branchesCommand = {
                 carried: "--merge: the commit that carried the uncommitted work before the merge (null when the tree was clean)",
                 pending: "--merge: the paths left conflicted for a hand resolution (empty otherwise)",
                 aborted: "--merge: a refused merge was aborted",
-                sentinel: "--merge: the sentinel written on refusal (null otherwise)",
+                sentinel: "--merge / --reconcile-feature: the sentinel written on pending or refused outcomes (null otherwise)",
             },
             exitCodes: {
                 [EXIT_DIFF_FAILED]: "--feature-state: commit ancestry or bookkeeping classification could not be read",
