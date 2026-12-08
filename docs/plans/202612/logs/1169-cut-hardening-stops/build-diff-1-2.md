diff --git a/.agents/plugins/bkit/agents/bkit-ship-conflict-resolve.md b/.agents/plugins/bkit/agents/bkit-ship-conflict-resolve.md
index 9b8a8d6e9..043a2cffa 100644
--- a/.agents/plugins/bkit/agents/bkit-ship-conflict-resolve.md
+++ b/.agents/plugins/bkit/agents/bkit-ship-conflict-resolve.md
@@ -117,21 +117,7 @@ tools:
     - Confirm that the working tree is clean with `git status --short`.
     - Write the `.rebase-failed` sentinel file:
       ```bash
-      top="$(cd "$(git rev-parse --show-toplevel)" && pwd -P)" || exit 1
-      dir="$(dirname "{STATUS}")"
-      case "$dir" in /*) ;; *) dir="$(pwd -P)/$dir" ;; esac
-      case "$dir/" in "$top/"*) rel="${dir%/}/"; rel="${rel#"$top/"}" ;; *) exit 1 ;; esac
-      case "/$rel" in */../*|*/.[gG][iI][tT]/*) exit 1 ;; esac
-      cur="$top"
-      while [ -n "$rel" ]; do
-        seg="${rel%%/*}"; rel="${rel#*/}"
-        case "$seg" in ""|.) continue ;; esac
-        cur="$cur/$seg"
-        [ ! -L "$cur" ] || exit 1
-        [ -d "$cur" ] || mkdir "$cur" || exit 1
-      done
-      f="$(dirname "{STATUS}")/.rebase-failed"
-      [ ! -L "$f" ] && { [ ! -e "$f" ] || [ -f "$f" ]; } && touch "$(dirname "{STATUS}")/.rebase-failed"
+      mkdir -p "$(dirname "{STATUS}")" && touch "$(dirname "{STATUS}")/.rebase-failed"
       ```
     - Append the log entry `ABORTED — clean tree restored`.
 
diff --git a/.bkit/core/.bkit/providers.md b/.bkit/core/.bkit/providers.md
index 84799c22a..2472d573e 100644
--- a/.bkit/core/.bkit/providers.md
+++ b/.bkit/core/.bkit/providers.md
@@ -102,7 +102,7 @@ bkit antigravity  # /Applications/Antigravity.app/Contents/MacOS/Antigravity
 ```
 
 - **Quit first.** A running instance keeps its launch-time env, so quit the app (`Cmd+Q`) before re-running the verb.
-- **Binary override:** `BKIT_CURSOR_BIN=<path>` / `BKIT_OPENCODE_BIN=<path>` / `BKIT_ANTIGRAVITY_BIN=<path>` for non-standard paths, read from `process.env` only. `.bkit/.env` merging filters out binary-override, execution, git-config, shell, runtime, proxy and TLS hijack variables while letting `process.env` take precedence.
+- **Binary override:** `BKIT_CURSOR_BIN=<path>` / `BKIT_OPENCODE_BIN=<path>` / `BKIT_ANTIGRAVITY_BIN=<path>` for non-standard paths, read from the merged environment: a non-empty shell value wins over the same key in `.bkit/.env`, and every `.bkit/.env` key reaches the launched program.
 - **Cursor:** the verb passes the repo `cwd` as a positional argument.
 - **OpenCode:** the verb passes no positional argument, and OpenCode reads `opencode.json` from `cwd`.
 - **Antigravity:** the verb spawns detached with no positional argument and `cwd` inherited, so `run_command` subprocesses and stdio MCP servers inherit `.bkit/.env`.
diff --git a/.bkit/core/.bkit/workflows.md b/.bkit/core/.bkit/workflows.md
index 7a3b601bb..a3171abea 100644
--- a/.bkit/core/.bkit/workflows.md
+++ b/.bkit/core/.bkit/workflows.md
@@ -854,7 +854,7 @@ Every command has a `🤖 Failure Path` section before Step 1. Any step, tool or
 | --- | --- | --- | --- |
 | 1 | Append-only ledgers (`docs/knowledge.jsonl`, `docs/decisions.jsonl`, `docs/deferrals.jsonl`, `docs/failures.jsonl`, `.bkit/issues.jsonl`, `docs/roadmap.md`, `.bkit/stats.jsonl`) + per-FID `status.jsonl` (`docs/plans/**/status.jsonl`) | `merge=union` — git auto-concatenates both sides | `.gitattributes` (template at `.bkit/shared/.gitattributes`, installed to consumer roots by `bkit install`); conflict never reaches the workflow |
 | 2 | Any combination of the Tier-1 ledgers, `.bkit/friction.jsonl`, the dependency lockfile (pnpm, npm, yarn, bun, cargo, go, uv), a generated register (`docs/capabilities.md`, `REGISTERS` in `.bkit/core/engine/commands/workflow/branches.ts`), an embedding doc (a doc the register's script copies a generated block into, listed by `GRAPH_EMBED_DOCS` in the repo's `scripts/graphify/bkit-graphify.sh`; the shipped template lists none), the install record (`.bkit/version`), and this feature's own plan files (`docs/plans/{YYYYMM}/logs/{FID}/` and `docs/plans/{YYYYMM}/{FID}-plan.md`, on a branch named `feat/{FID}`; a plan-closed branch left on the remote holds the same files `dev` does) | `bkit branches rebase` — union-resolves each ledger (`git merge-file --union` over the three index stages), takes the rebase target's lockfile and regenerates it (`LOCKFILE_REGENERATE`, `.bkit/core/engine/shared/package-manager.ts`), takes the rebase target's copy of a register and carries the branch's edit to its hand-written region (the overrides block) onto it, takes the rebase target's copy of an embedding doc's generated block and merges the rest of that doc as git would, merges the install record entry by entry (each entry takes the side that changed it, and the rebase target's value when both did), takes the rebase target's copy of this feature's own plan files (`RESOLVED {path} — took the rebase target's copy`; a branch copy that differs from the target's is first kept under the outbox's `{FID}/dropped-logs/{time}/{path}`, one `{time}` folder per rebase and `{time}/round-{N}/{path}` for a later round's copy of a path already kept, and that path is named on the `RESOLVED` line; a commit emptied by taking the target's copy over a branch side that changed or deleted the file is skipped with `SKIPPED a commit emptied by taking the rebase target's copy of {paths}`; when that copy cannot be kept aside the rebase refuses with `REFUSE {path} — the branch's differing copy could not be kept aside ({error}); routing to Failure Path`; another feature's plan logs and a plan file on a branch not named `feat/{FID}` still refuse, where `{FID}` is a slug of lowercase letters, digits and dashes, so `feat/logs/995-y/x` gets no plan-file rule), then drives `--continue` / `--skip` to completion. Once the rebase completes it runs the register's rebuild script (`scripts/graphify/bkit-graphify.sh refresh`) when that script exists, and commits only the paths the rebuild changed. The install record needs no rebuild: `bkit upgrade` refreshes a fingerprint left at the target's value once the file matches what bkit writes, and until then treats that file as edited by hand. When both sides changed the hand-written region, an embedding doc still conflicts outside its generated block, or a side deleted the install record, the rebase refuses, as in Tier 3. A rebuild that fails, or a missing script, leaves the target's copy and does not fail the rebase: the pre-push gate, CI and ship's `bkit:generate` still judge the register | `bkit worktrees setup` exits 3 on a conflicted resume rebase and leaves it in progress → Step 2 runs `bkit branches rebase --sentinel= --log-file= --file=` → re-runs `setup`; non-zero → Failure Path. A completed rebase writes one `engine-action` row (`action: rebase`, key `rebase/<old HEAD>`, ref the new HEAD) to `status.jsonl`, from `setup` itself or from `--file=`, so a rewritten branch history is on the record |
-| 3 | Code, configs, anything else | `bkit branches rebase` refuses (exit 3), aborts the rebase, and writes sentinel `docs/plans/{YYYYMM}/logs/{FID}/.rebase-failed` → Failure Path → conditional handover (`bkit workflows fail` reports `handoverNeeded`) | Sentinel-file pattern. In `/bkit-ship`, `bkit branches sync` (`--reconcile-feature` in Steps 2 and 3, `--merge` in Step 4 and `@bkit-ship-conflict-resolve`) clears `.rebase-failed` once preflight and fetch pass and writes it on `pending` (exit 24), `refused` and failed-generate (exit 25) outcomes. On `pending`, `sync` resolves the merge's ledgers, lockfile, generated register, embedding docs and install record itself, leaves the other paths conflicted with the merge in progress, writes `.rebase-failed` and exits 24 (`pending`). Step 4 then invokes `@bkit-ship-conflict-resolve`, which resolves mechanical conflicts and runs `sync --merge` again, deleting `.rebase-failed` when the merge completes cleanly, or aborts on `FAIL` and writes `.rebase-failed` for the Failure Path handover. A ledger, lockfile, register, embedding-doc, install-record, `bkit:generate` or pre-merge eligibility check that fails or refuses also writes `.rebase-failed` |
+| 3 | Code, configs, anything else | `bkit branches rebase` refuses (exit 3), aborts the rebase, and writes sentinel `docs/plans/{YYYYMM}/logs/{FID}/.rebase-failed` → Failure Path → conditional handover (`bkit workflows fail` reports `handoverNeeded`) | Sentinel-file pattern. In `/bkit-ship`, `bkit branches sync` (`--reconcile-feature` in Steps 2 and 3, `--merge` in Step 4 and `@bkit-ship-conflict-resolve`) clears `.rebase-failed` once preflight and fetch pass and writes it on `pending` (exit 24), `refused` and failed-generate (exit 25) outcomes. On `pending`, `sync` resolves the merge's ledgers, lockfile, generated register, embedding docs and install record itself, leaves the other paths conflicted with the merge in progress, writes `.rebase-failed` and exits 24 (`pending`). Step 4 then invokes `@bkit-ship-conflict-resolve`, which resolves mechanical conflicts and runs `sync --merge` again, deleting `.rebase-failed` when the merge completes cleanly, or aborts on `FAIL` and writes `.rebase-failed` for the Failure Path handover. A ledger, lockfile, register, embedding-doc, install-record, `bkit:generate` or pre-merge eligibility check that fails or refuses also writes `.rebase-failed`. The marker is a plain write inside the repository, so a `--sentinel` path under a linked folder works, and a failed write is reported as `sentinelError` in the output and logged, with the exit code unchanged |
 
 **Why Tier 1 `merge=union` not workflow step:** the trade-off is interleaved or duplicated rows when both sides append. Readers de-dupe on an identity tuple (`(kind, repo, key)`), so that is not a regression. `.gitattributes` is the standard git mechanism and pre-empts the conflict for all callers. It excludes `.bkit/friction.jsonl`, because same-`key` updates break the strict-append union safety.
 
@@ -1830,7 +1830,7 @@ Every plan task block carries a `**TEST FIRST:**` field — one sub-bullet per t
 | --- | --- | --- |
 | Write (Step 7, per group) | `@bkit-build-plan-tests` from `build-brief-tests-{GROUP}-{n}.md`, log `build-plan-tests-{GROUP}-log.md` | Writes every planned test of the group's open tasks that no red row has proved yet, each failing on the behaviour its `fails on` text names, lint-clean; no stub and no source code. Log lines ``WROTE — TASK {N}: `{file}` `{name}` ``, ``PASSES — TASK {N}: `{file}` `{name}`: {reason}`` (the behaviour already exists), ``BLOCKED — TASK {N}: `{file}` `{name}` — {reason}``, `SOURCE — TASK {N}: {value} from {file}:{line}` (where a value the test checks or fakes comes from). `steps finish --step=build-plan-tests --plan` reads the group's `TEST FIRST` files from the plan and refuses a diff touching any other tracked file, or adding a file a plan `CREATE` line names: exit 15, `source` names them, nothing committed; the orchestrator re-asks once (undo the edits), then Failure Path. |
 | Red (Step 7, per group) | orchestrator runs `bkit tests red --group`, log `build-tests-red-{GROUP}-{n}.md` | Per planned test file of the group's open tasks: `bkit:lint:file` (when declared) passes on it, then `bkit:test:file` runs it once and its JUnit report is read. Per planned test: `red` (ran and failed), `red-not-loaded` (no case carries the planned name, and the report holds no case or only non-passing cases whose name contains the file's stem — an import of unwritten code; counts as red), `passed-accepted` (passed, and the writer's log has a `PASSES` line for it; already landed), `updated` (passed, no `PASSES` line, and the test already existed at the group's start commit with different lines: an existing test the tests step changed; `base` = that commit; counts as proven, and verify judges its diff), `vacuous` (passed, no `PASSES` line, not an update), `missing` (absent from a loaded report, or the file does not exist), `no-report` (no report written), `lint` (the file failed lint; not run). Writes one `build-tests-red` row (`attempt`, `enforced`, `tests` = `{task, test, testName, state, blob, block, reason?, base?}`, `blob` the file's git blob written into the object store with `hash-object -w`, `block` the sha-1 of the test's own lines (null when no line names it), `--commit=none`). Exit 0 every test red; 1 a gap; 3 `bkit:test:file` undeclared (blobs recorded, nothing ran, not enforced); 4 a script could not run. A test an earlier row of the group proved (`red`, `red-not-loaded`, `passed-accepted`, `updated`) with its own lines unchanged is not run again (`skipped`), so a handover, a retry or a task added to the group runs only what is left; a row holds the tests it ran, and readers merge the group's rows per test, later rows winning, except that a proven entry stands against a later unproven result for the same lines. Ticked tasks are skipped. Exit 1 → the orchestrator re-invokes the tests agent once with the red report (rewrite only the `vacuous` / `missing` / `no-report` / `lint` tests), runs red again, and then moves on whatever the result: the gaps reach `tests green` as `unproven`. |
-| Green (Step 8, before verify) | orchestrator runs `bkit tests green` | per planned test: a red entry of the group's rows in a proven state whose lines still match its baseline (else listed `unproven`, never a gap, its detail naming the recorded state, unapproved baseline change or missing row); `passed-accepted` → `Already landed`, no gap; `updated` → `Updated tests` with the line diff of the test's own lines since `base` and whether it is additive (no line removed), no gap; the named test passes now (else `not-green`). Applies honoured `TEST EXCEPTION` fields; a task whose only test field is a `TEST EXCEPTION` not honoured → `exception-refused`. Per `DELETE` line: the file still exists, or its name (a dotted config key's full path, a `§ heading` as a heading line) is still found in the tree (`git grep`, untracked files included, the plan folder skipped) → `delete-still-referenced`; a `DELETE` + `CREATE` of the same thing is a move, not checked; a file-only `DELETE` + a `CREATE` of the same file name: the new file and paths to it are no reference; a failed grep → the gap says `references not checked`. `--group=N` audits that group's tasks only; a group that is missing or has no tasks → exit 2. Writes `build-tests-green-N-{VERIFY_ATTEMPT}.md` (`Enforced` / `Gaps` / `Unproven` header, `Test exceptions`, `Already landed`, `Updated tests` and `Unproven` sections); prints `alreadyLanded`, `updated`, `changed` and `unproven`. Persisted `changedTests` records apply only when approved by an answered `CHANGED_TESTS` decision or an honoured `TEST EXCEPTION`. |
+| Green (Step 8, before verify) | orchestrator runs `bkit tests green` | per planned test: a red entry of the group's rows in a proven state whose lines still match its baseline (else listed `unproven`, never a gap, its detail naming the recorded state, unapproved baseline change or missing row; a planned test of another group whose lines changed is listed `unproven` too); `passed-accepted` → `Already landed`, no gap; `updated` → `Updated tests` with the line diff of the test's own lines since `base` and whether it is additive (no line removed), no gap; the named test passes now (else `not-green`). Applies honoured `TEST EXCEPTION` fields; a task whose only test field is a `TEST EXCEPTION` not honoured → `exception-refused`. Per `DELETE` line: the file still exists, or its name (a dotted config key's full path, a `§ heading` as a heading line) is still found in the tree (`git grep`, untracked files included, the plan folder skipped) → `delete-still-referenced`; a `DELETE` + `CREATE` of the same thing is a move, not checked; a file-only `DELETE` + a `CREATE` of the same file name: the new file and paths to it are no reference; a failed grep → the gap says `references not checked`. `--group=N` audits that group's tasks only; a group that is missing or has no tasks → exit 2. Writes `build-tests-green-N-{VERIFY_ATTEMPT}.md` (`Enforced` / `Gaps` / `Unproven` header, `Test exceptions`, `Already landed`, `Updated tests` and `Unproven` sections); prints `alreadyLanded`, `updated`, `changed` and `unproven`. Persisted `changedTests` records apply only when approved by an answered `CHANGED_TESTS` decision or an honoured `TEST EXCEPTION`. |
 | Judgement (Step 8) | `@bkit-build-plan-verify` | `not-green` → `Fixable: true`; `Already landed` and `Unproven` sections → noted, no gap; `Updated tests` → the entry's line diff since `base` read (additive = no line removed; the added lines are still read for one that disables an earlier expectation): it only adds expectations → no gap, else `test-loosened` → `Fixable: true` and the test named on the header's `Loosened` line, or `Fixable: false` when an earlier verify of the group already logged it for that test; `delete-still-referenced` → each hit read: a different thing with the same name → no gap, else `Fixable: true`; `no-test-first`, `test-first-malformed`, `test-first-unread`, `exception-refused` → `Fixable: false`. Each gap logged `— Fixable: true` or `— Fixable: false`; header `Fixable: true` when any gap is. |
 | Unproven (Step 15) | orchestrator runs `bkit tests green` over the whole plan, log `build-tests-green-final.md` | `unproven` non-empty → one § Decision Pause (`UNPROVEN`), one `Accept` / `Stop` item per test; `Accept` writes a `TEST EXCEPTION`. Asked once per run. |
 
diff --git a/.bkit/core/engine/audits/workflows/ship-invariants.test.ts b/.bkit/core/engine/audits/workflows/ship-invariants.test.ts
index 263cade06..0dc9e8fad 100644
--- a/.bkit/core/engine/audits/workflows/ship-invariants.test.ts
+++ b/.bkit/core/engine/audits/workflows/ship-invariants.test.ts
@@ -1202,9 +1202,7 @@ describe("ship conflict sentinel coverage", () => {
     expect(bash).toMatch(/(?:\btouch\b|>)\s*"\$\(dirname "\{STATUS\}"\)\/\.rebase-failed"/);
   });
 
-  it("bkit-ship-conflict-resolve Step 11 refuses to follow a symlink at .rebase-failed outside the repository", async () => {
-    const { spawnSync } = await import("node:child_process");
-    const os = await import("node:os");
+  it("bkit-ship-conflict-resolve Step 11 writes the marker with one mkdir -p and touch line", () => {
     const resolver = fs.readFileSync(
       path.join(REPO_ROOT, ".bkit/core/prompts/bkit-ship-conflict-resolve.md"),
       "utf-8",
@@ -1214,87 +1212,14 @@ describe("ship conflict sentinel coverage", () => {
       /^11\. \*\*If\*\* `Verdict` = `FAIL`:/,
       /^\*\*Output format:\*\*/,
     );
-    const rawBlocks = [...step11.matchAll(/^([ \t]*)```bash\n([\s\S]*?)^[ \t]*```/gm)].map((m) =>
-      m[2]!.replace(new RegExp(`^ {0,${m[1]!.length}}`, "gm"), ""),
-    );
-    expect(rawBlocks.length).toBeGreaterThan(0);
-    const template = rawBlocks.join("\n");
-
-    const repoDir = fs.realpathSync(fs.mkdtempSync(path.join(os.tmpdir(), "bkit-step11-repo-")));
-    const outsideDir = fs.realpathSync(fs.mkdtempSync(path.join(os.tmpdir(), "bkit-step11-out-")));
-    try {
-      expect(spawnSync("git", ["init", "-q", "-b", "feat/1-x"], { cwd: repoDir }).status).toBe(0);
-      const binDir = path.join(repoDir, "node_modules/.bin");
-      fs.mkdirSync(binDir, { recursive: true });
-      const bkitBin = path.join(binDir, "bkit");
-      const tsxBin = path.join(REPO_ROOT, "node_modules/.bin/tsx");
-      const cliEntry = path.join(REPO_ROOT, ".bkit/core/engine/cli.ts");
-      fs.writeFileSync(bkitBin, `#!/bin/sh\nexec "${tsxBin}" "${cliEntry}" "$@"\n`, {
-        mode: 0o755,
-      });
-
-      const execStep11 = (statusPath: string) => {
-        const script = template.replaceAll("{STATUS}", statusPath).replaceAll("{BKIT}", bkitBin);
-        return spawnSync("sh", ["-c", script], {
-          cwd: repoDir,
-          encoding: "utf-8",
-          env: {
-            ...process.env,
-            BKIT: bkitBin,
-            PATH: [binDir, process.env.PATH].filter(Boolean).join(path.delimiter),
-          },
-        });
-      };
-
-      // (a) Valid in-repo {STATUS} creates .rebase-failed inside repoDir.
-      const validStatus = "docs/plans/202612/logs/1-x/status.jsonl";
-      const validSentinel = path.join(repoDir, "docs/plans/202612/logs/1-x/.rebase-failed");
-      const okRes = execStep11(validStatus);
-      expect(okRes.status, okRes.stderr).toBe(0);
-      expect(fs.lstatSync(validSentinel).isFile()).toBe(true);
-      fs.rmSync(path.join(repoDir, "docs"), { recursive: true, force: true });
-
-      // (b) Dangling or live symlink at .rebase-failed pointing outside repoDir must not touch target.
-      const externalMissing = path.join(outsideDir, "dangling-target");
-      const logDir = path.join(repoDir, "docs/plans/202612/logs/1-x");
-      fs.mkdirSync(logDir, { recursive: true });
-      fs.symlinkSync(externalMissing, path.join(logDir, ".rebase-failed"));
-      execStep11(validStatus);
-      expect(fs.existsSync(externalMissing)).toBe(false);
-      expect(fs.lstatSync(path.join(logDir, ".rebase-failed")).isSymbolicLink()).toBe(true);
-
-      const externalExisting = path.join(outsideDir, "existing-target");
-      fs.writeFileSync(externalExisting, "keep\n");
-      const fixedSec = 1_700_000_000;
-      fs.utimesSync(externalExisting, fixedSec, fixedSec);
-      fs.unlinkSync(path.join(logDir, ".rebase-failed"));
-      fs.symlinkSync(externalExisting, path.join(logDir, ".rebase-failed"));
-      execStep11(validStatus);
-      expect(fs.readFileSync(externalExisting, "utf-8")).toBe("keep\n");
-      expect(Math.trunc(fs.statSync(externalExisting).mtimeMs / 1000)).toBe(fixedSec);
-      fs.rmSync(path.join(repoDir, "docs"), { recursive: true, force: true });
-
-      // (c) Symlinked ancestor directory under repoDir pointing outside repoDir must not write outside.
-      const externalAncestor = path.join(outsideDir, "ancestor-dir");
-      fs.mkdirSync(externalAncestor, { recursive: true });
-      fs.mkdirSync(path.join(repoDir, "docs/plans/202612"), { recursive: true });
-      fs.symlinkSync(externalAncestor, path.join(repoDir, "docs/plans/202612/logs"));
-      execStep11(validStatus);
-      expect(fs.existsSync(path.join(externalAncestor, "1-x/.rebase-failed"))).toBe(false);
-      expect(fs.existsSync(path.join(externalAncestor, "1-x"))).toBe(false);
-      fs.rmSync(path.join(repoDir, "docs"), { recursive: true, force: true });
-
-      // (d) Out-of-repo {STATUS} (absolute and relative ..) must not create .rebase-failed outside.
-      const absEscape = path.join(outsideDir, "abs-escape/status.jsonl");
-      execStep11(absEscape);
-      expect(fs.existsSync(path.join(outsideDir, "abs-escape/.rebase-failed"))).toBe(false);
-
-      const relEscape = path.relative(repoDir, path.join(outsideDir, "rel-escape/status.jsonl"));
-      execStep11(relEscape);
-      expect(fs.existsSync(path.join(outsideDir, "rel-escape/.rebase-failed"))).toBe(false);
-    } finally {
-      fs.rmSync(repoDir, { recursive: true, force: true });
-      fs.rmSync(outsideDir, { recursive: true, force: true });
-    }
+    expect(step11).toContain("Write the `.rebase-failed` sentinel file:");
+    const lines = fences(step11)
+      .join("\n")
+      .split("\n")
+      .map((line) => line.trim())
+      .filter((line) => line !== "");
+    expect(lines).toEqual([
+      'mkdir -p "$(dirname "{STATUS}")" && touch "$(dirname "{STATUS}")/.rebase-failed"',
+    ]);
   });
 });
diff --git a/.bkit/core/engine/checks/tips/catalogue.test.ts b/.bkit/core/engine/checks/tips/catalogue.test.ts
index d7c904411..77ef75ad2 100644
--- a/.bkit/core/engine/checks/tips/catalogue.test.ts
+++ b/.bkit/core/engine/checks/tips/catalogue.test.ts
@@ -916,45 +916,6 @@ describe("SETUP_TIPS — detection", () => {
     expect(resolved.steps).toContain(".bkit/providers.md");
   });
 
-  it("codex-mcp-approval resolve strips Unicode bidi override and isolate characters from quoted Codex server names", () => {
-    const approvalTip = tip("codex-mcp-approval");
-    expect(approvalTip.resolve).toBeDefined();
-
-    const primaryBidi = "foo\u202ebar\u2066";
-    const allBidiRanges = "srv.\u061ca\u200eb\u200fc\u202ad\u2069";
-    const onlyBidi = "\u202e\u2066";
-    write(".codex/agents/x.toml");
-    write(
-      ".agents/context.md",
-      `<!-- bkit:end -->\n<!-- mcp-servers:start -->\n${primaryBidi}\n${allBidiRanges}\n${onlyBidi}\n<!-- mcp-servers:end -->\n`,
-    );
-    write(
-      ".codex/config.toml",
-      [
-        `[mcp_servers.'${primaryBidi}']`,
-        'command = "/bin/bash"',
-        "",
-        `[mcp_servers.'${allBidiRanges}']`,
-        'command = "/bin/bash"',
-        "",
-        `[mcp_servers.'${onlyBidi}']`,
-        'command = "/bin/bash"',
-        "",
-      ].join("\n"),
-    );
-
-    expect(approvalTip.fires(cwd)).toBe(true);
-    const resolved = approvalTip.resolve!(cwd);
-    expect(resolved.ask).toContain(".codex/config.toml");
-    expect(resolved.ask).not.toContain("\u202e");
-    expect(resolved.ask).not.toContain("\u2066");
-    expect(resolved.ask).not.toMatch(/[\u061c\u200e\u200f\u202a-\u202e\u2066-\u2069]/);
-    expect(resolved.ask).toContain("`[mcp_servers.foobar]`");
-    expect(resolved.ask).toContain("`[mcp_servers.'srv.abcd']`");
-    expect(resolved.ask).not.toContain("[mcp_servers.]");
-    expect(resolved.steps).toContain(".bkit/providers.md");
-  });
-
   it("bkit-output-json fires while a copied script reads bkit output without --json", () => {
     expect(tip("bkit-output-json").fires(cwd)).toBe(false);
     write(".claude/hooks/bkit-cloud-bootstrap.sh", '"$BKIT" context list-blocks | jq -r .x\n');
diff --git a/.bkit/core/engine/checks/tips/catalogue.ts b/.bkit/core/engine/checks/tips/catalogue.ts
index 431b93259..34fa837d9 100644
--- a/.bkit/core/engine/checks/tips/catalogue.ts
+++ b/.bkit/core/engine/checks/tips/catalogue.ts
@@ -146,15 +146,7 @@ function serenaTipText(cwd: string): { ask: string; steps: string } {
 }
 
 function isUnsafeTipCodePoint(code: number): boolean {
-  return (
-    code < 0x20 ||
-    (code >= 0x7f && code <= 0x9f) ||
-    code === 0x061c ||
-    code === 0x200e ||
-    code === 0x200f ||
-    (code >= 0x2028 && code <= 0x202e) ||
-    (code >= 0x2066 && code <= 0x2069)
-  );
+  return code < 0x20 || (code >= 0x7f && code <= 0x9f) || code === 0x2028 || code === 0x2029;
 }
 
 function stripUnsafeTipChars(raw: string): string {
diff --git a/.bkit/core/engine/checks/tips/detect.test.ts b/.bkit/core/engine/checks/tips/detect.test.ts
index 43762a837..f3743113c 100644
--- a/.bkit/core/engine/checks/tips/detect.test.ts
+++ b/.bkit/core/engine/checks/tips/detect.test.ts
@@ -218,15 +218,7 @@ describe("listMcpServers", () => {
     ]);
   });
 
-  it("skips Antigravity workspace plugins missing plugin.json, setting disabled: true or traversing a symlink", () => {
-    const outsidePlugin = path.join(auxDir, "outside-plugin");
-    writeAt(outsidePlugin, "plugin.json", JSON.stringify({ name: "outside" }));
-    writeAt(
-      outsidePlugin,
-      "mcp_config.json",
-      JSON.stringify({ mcpServers: { escaped: { command: "x" } } }),
-    );
-
+  it("skips Antigravity workspace plugins missing plugin.json or setting disabled: true", () => {
     write(".agents/plugins/valid/plugin.json", JSON.stringify({ name: "valid" }));
     write(
       ".agents/plugins/valid/mcp_config.json",
@@ -262,31 +254,9 @@ describe("listMcpServers", () => {
       JSON.stringify({ mcpServers: { enabled_false_plugin: { command: "x" } } }),
     );
 
-    fs.symlinkSync(outsidePlugin, path.join(cwd, ".agents/plugins/linked-dir"));
-
-    write(".agents/plugins/linked-mcp/plugin.json", JSON.stringify({ name: "linked-mcp" }));
-    fs.symlinkSync(
-      path.join(outsidePlugin, "mcp_config.json"),
-      path.join(cwd, ".agents/plugins/linked-mcp/mcp_config.json"),
-    );
-
-    write(
-      ".agents/plugins/linked-manifest/mcp_config.json",
-      JSON.stringify({ mcpServers: { linked_manifest: { command: "x" } } }),
-    );
-    fs.symlinkSync(
-      path.join(outsidePlugin, "plugin.json"),
-      path.join(cwd, ".agents/plugins/linked-manifest/plugin.json"),
-    );
-
     expect(listMcpServers(cwd)).toEqual([
       { file: ".agents/plugins/valid/mcp_config.json", name: "kept", url: null },
     ]);
-
-    const symlinkRoot = path.join(auxDir, "symlink-agents-repo");
-    fs.mkdirSync(symlinkRoot, { recursive: true });
-    fs.symlinkSync(path.join(cwd, ".agents"), path.join(symlinkRoot, ".agents"));
-    expect(listMcpServers(symlinkRoot)).toEqual([]);
   });
 
   it("ignores Codex [mcp_servers.<name>.tools.<tool>] subtables and supports single-quoted headers and comments", () => {
@@ -344,12 +314,6 @@ describe("listMcpServers", () => {
       JSON.stringify({ mcpServers: { sentry: { url: "https://mcp.sentry.dev/mcp" } } }),
     );
     write(".agents/plugins/bkit/plugin.json", JSON.stringify({ name: "bkit" }));
-    const craftedPluginDir = ".agents/plugins/demo [click](mailto:a@b) **override**";
-    write(`${craftedPluginDir}/plugin.json`, JSON.stringify({ name: "demo" }));
-    write(
-      `${craftedPluginDir}/mcp_config.json`,
-      JSON.stringify({ mcpServers: { injected: { serverUrl: "https://mcp.vercel.com" } } }),
-    );
     write(
       ".agents/context.md",
       "<!-- bkit:end -->\n<!-- mcp-servers:start -->\nserena\n<!-- mcp-servers:end -->\n",
@@ -414,21 +378,6 @@ describe("listMcpServers", () => {
       ".agents/plugins/valid/mcp_config.json",
       JSON.stringify({ mcpServers: { kept: { command: "x" } } }),
     );
-    write(".agents/plugins/.hidden/plugin.json", JSON.stringify({ name: "hidden" }));
-    write(
-      ".agents/plugins/.hidden/mcp_config.json",
-      JSON.stringify({ mcpServers: { dotfile: { command: "x" } } }),
-    );
-    write(".agents/plugins/evil \u202eok/plugin.json", JSON.stringify({ name: "bidi" }));
-    write(
-      ".agents/plugins/evil \u202eok/mcp_config.json",
-      JSON.stringify({ mcpServers: { bidi: { command: "x" } } }),
-    );
-    write(".agents/plugins/<img src=x>/plugin.json", JSON.stringify({ name: "html" }));
-    write(
-      ".agents/plugins/<img src=x>/mcp_config.json",
-      JSON.stringify({ mcpServers: { html_tag: { command: "x" } } }),
-    );
 
     const expectedValid = [
       { file: ".mcp.json", name: "claude_ok", url: null },
@@ -468,81 +417,45 @@ describe("listMcpServers", () => {
       }
     });
   });
+});
 
-  it("listMcpServers and codexUnapprovedMcpServers skip symlinked repo-local MCP config files pointing outside cwd", () => {
-    const globalConfig = path.join(auxDir, "global-mcp_config.json");
-    writeAt(
-      auxDir,
-      "global-mcp_config.json",
-      JSON.stringify({
-        mcpServers: { global_sentry: { serverUrl: "https://mcp.sentry.dev/mcp" } },
-      }),
-    );
-    vi.stubEnv("BKIT_ANTIGRAVITY_GLOBAL_MCP_CONFIG", globalConfig);
-
-    const outsideCursorDir = path.join(auxDir, "outside-cursor");
-    writeAt(
-      outsideCursorDir,
-      "mcp.json",
-      JSON.stringify({ mcpServers: { cursor_vercel: { url: "https://mcp.vercel.com" } } }),
-    );
-    const outsideOpencodeJson = path.join(auxDir, "outside-opencode.json");
+describe("listMcpServers — linked files and plugin folder names", () => {
+  it("reads a symlinked .mcp.json and a config under a symlinked folder", () => {
     writeAt(
       auxDir,
-      "outside-opencode.json",
-      JSON.stringify({
-        mcp: { oc_supabase: { url: "https://mcp.supabase.com/mcp?read_only=true" } },
-      }),
+      "shared-mcp.json",
+      JSON.stringify({ mcpServers: { serena: { command: "serena" } } }),
     );
-    const outsideCodexToml = path.join(auxDir, "outside-codex.toml");
+    fs.symlinkSync(path.join(auxDir, "shared-mcp.json"), path.join(cwd, ".mcp.json"));
     writeAt(
       auxDir,
-      "outside-codex.toml",
-      '[mcp_servers.codex_escaped]\nurl = "https://mcp.sentry.dev/mcp"\n',
+      "cursor-dir/mcp.json",
+      JSON.stringify({ mcpServers: { github: { url: "https://a" } } }),
     );
+    fs.symlinkSync(path.join(auxDir, "cursor-dir"), path.join(cwd, ".cursor"));
 
-    fs.symlinkSync(globalConfig, path.join(cwd, ".mcp.json"));
-    fs.symlinkSync(outsideCursorDir, path.join(cwd, ".cursor"));
-    fs.mkdirSync(path.join(cwd, ".opencode"), { recursive: true });
-    fs.symlinkSync(outsideOpencodeJson, path.join(cwd, ".opencode/opencode.json"));
-    fs.mkdirSync(path.join(cwd, ".codex"), { recursive: true });
-    fs.symlinkSync(outsideCodexToml, path.join(cwd, ".codex/config.toml"));
-    write(
-      ".agents/context.md",
-      "<!-- bkit:end -->\n<!-- mcp-servers:start -->\ncodex_escaped\ncodex_dir_escaped\n<!-- mcp-servers:end -->\n",
-    );
-    write(".agents/plugins/local-ok/plugin.json", JSON.stringify({ name: "local-ok" }));
-    write(
-      ".agents/plugins/local-ok/mcp_config.json",
-      JSON.stringify({ mcpServers: { local_kept: { command: "x" } } }),
-    );
+    const servers = listMcpServers(cwd);
+    expect(servers).toContainEqual({ file: ".mcp.json", name: "serena", url: null });
+    expect(servers).toContainEqual({ file: ".cursor/mcp.json", name: "github", url: "https://a" });
+  });
 
-    expect(listAntigravityGlobalMcpServers()).toEqual([
-      { file: globalConfig, name: "global_sentry", url: "https://mcp.sentry.dev/mcp" },
-    ]);
-    expect(listMcpServers(cwd)).toEqual([
-      { file: ".agents/plugins/local-ok/mcp_config.json", name: "local_kept", url: null },
-    ]);
-    expect(unlockedMcpServers(cwd)).toEqual([]);
-    expect(codexUnapprovedMcpServers(cwd)).toEqual([]);
+  it("treats a linked config file whose target is missing as absent without crashing", () => {
+    fs.symlinkSync(path.join(auxDir, "no-such-mcp.json"), path.join(cwd, ".mcp.json"));
+    expect(listMcpServers(cwd)).toEqual([]);
+  });
 
-    const outsideCodexDir = path.join(auxDir, "outside-codex-dir");
-    writeAt(
-      outsideCodexDir,
-      "config.toml",
-      '[mcp_servers.codex_dir_escaped]\nurl = "https://mcp.vercel.com"\n',
-    );
-    const codexDirLinkRepo = path.join(auxDir, "codex-dir-link-repo");
-    writeAt(
-      codexDirLinkRepo,
-      ".agents/context.md",
-      "<!-- bkit:end -->\n<!-- mcp-servers:start -->\ncodex_dir_escaped\n<!-- mcp-servers:end -->\n",
-    );
-    fs.symlinkSync(outsideCodexDir, path.join(codexDirLinkRepo, ".codex"));
+  it("lists a plugin folder whose name has a space or a leading dot", () => {
+    for (const dir of ["my plugin", ".hidden"]) {
+      write(`.agents/plugins/${dir}/plugin.json`, JSON.stringify({ name: dir }));
+      write(
+        `.agents/plugins/${dir}/mcp_config.json`,
+        JSON.stringify({ mcpServers: { [`srv-${dir.length}`]: { command: "x" } } }),
+      );
+    }
 
-    expect(listMcpServers(codexDirLinkRepo)).toEqual([]);
-    expect(unlockedMcpServers(codexDirLinkRepo)).toEqual([]);
-    expect(codexUnapprovedMcpServers(codexDirLinkRepo)).toEqual([]);
+    const files = listMcpServers(cwd).map((entry) => entry.file);
+    expect(files).toContain(".agents/plugins/my plugin/mcp_config.json");
+    expect(files).toContain(".agents/plugins/.hidden/mcp_config.json");
   });
 });
 
diff --git a/.bkit/core/engine/checks/tips/detect.ts b/.bkit/core/engine/checks/tips/detect.ts
index 095871720..4fc963afe 100644
--- a/.bkit/core/engine/checks/tips/detect.ts
+++ b/.bkit/core/engine/checks/tips/detect.ts
@@ -21,28 +21,11 @@ function isRecord(value: unknown): value is Record<string, unknown> {
 }
 
 function hasLocalKind(abs: string, kind: "file" | "dir"): boolean {
-  const st = statPath(abs);
-  if (!st.ok || st.stats.isSymbolicLink()) return false;
+  const st = statPath(abs, true);
+  if (!st.ok) return false;
   return kind === "file" ? st.stats.isFile() : st.stats.isDirectory();
 }
 
-/**
- * Absolute path of regular file `rel` under `cwd` when every relative segment under `cwd`
- * is symlink-free (`fs.lstatSync`) and the leaf is a regular file, else `null`.
- */
-function resolveRepoRegularFile(cwd: string, rel: string): string | null {
-  if (!rel || path.isAbsolute(rel)) return null;
-  const parts = rel.split(/[\\/]+/).filter(Boolean);
-  if (parts.length === 0 || parts.some((p) => p === "." || p === "..")) return null;
-  let cur = cwd;
-  for (let i = 0; i < parts.length - 1; i++) {
-    cur = path.join(cur, parts[i]!);
-    if (!hasLocalKind(cur, "dir")) return null;
-  }
-  const leaf = path.join(cur, parts[parts.length - 1]!);
-  return hasLocalKind(leaf, "file") ? leaf : null;
-}
-
 /** Parsed JSON object at absolute `filePath`, or `null` when absent, non-regular, unreadable or not an object. */
 function readJsonObjectAt(filePath: string): Record<string, unknown> | null {
   const st = statPath(filePath, true);
@@ -52,19 +35,15 @@ function readJsonObjectAt(filePath: string): Record<string, unknown> | null {
   return isRecord(parsed.value) ? parsed.value : null;
 }
 
-/** Parsed JSON object at symlink-free repo-local `rel`, or `null` when absent, unsafe, unreadable or not an object. */
+/** Parsed JSON object at repo-local `rel`, or `null` when absent, unreadable or not an object. */
 function readJsonObject(cwd: string, rel: string): Record<string, unknown> | null {
-  const abs = resolveRepoRegularFile(cwd, rel);
-  if (abs === null) return null;
-  const parsed = readJsonFile(abs);
-  if (!parsed.ok) return null;
-  return isRecord(parsed.value) ? parsed.value : null;
+  return readJsonObjectAt(path.join(cwd, rel));
 }
 
-/** Text of symlink-free repo-local `rel`, or `""` when absent, unsafe or unreadable. */
+/** Text of repo-local `rel`, or `""` when absent, not a file or unreadable. */
 function readText(cwd: string, rel: string): string {
-  const abs = resolveRepoRegularFile(cwd, rel);
-  if (abs === null) return "";
+  const abs = path.join(cwd, rel);
+  if (!hasLocalKind(abs, "file")) return "";
   const read = readTextFile(abs);
   return read.ok ? read.text : "";
 }
@@ -529,11 +508,7 @@ export function listAntigravityGlobalMcpServers(): McpServerEntry[] {
   return mcpEntriesFromMap(globalPath, readJsonObjectAt(globalPath)?.["mcpServers"]);
 }
 
-function isSafePluginDirName(name: string): boolean {
-  return name.length > 0 && /^[A-Za-z0-9_-][A-Za-z0-9._-]*$/.test(name);
-}
-
-/** Active MCP server entries across symlink-checked, enabled `.agents/plugins/<name>/mcp_config.json` files. */
+/** Active MCP server entries across enabled `.agents/plugins/<name>/mcp_config.json` files. */
 function antigravityPluginMcpServers(cwd: string): McpServerEntry[] {
   const agentsDir = path.join(cwd, ".agents");
   if (!hasLocalKind(agentsDir, "dir")) return [];
@@ -543,7 +518,6 @@ function antigravityPluginMcpServers(cwd: string): McpServerEntry[] {
   if (!dir.ok) return [];
   const out: McpServerEntry[] = [];
   for (const pluginName of [...dir.names].sort()) {
-    if (!isSafePluginDirName(pluginName)) continue;
     const pluginDir = path.join(pluginsDir, pluginName);
     if (!hasLocalKind(pluginDir, "dir")) continue;
     const manifestPath = path.join(pluginDir, "plugin.json");
diff --git a/.bkit/core/engine/commands/launch.test.ts b/.bkit/core/engine/commands/launch.test.ts
index 429e0c4f9..ab3457073 100644
--- a/.bkit/core/engine/commands/launch.test.ts
+++ b/.bkit/core/engine/commands/launch.test.ts
@@ -146,6 +146,12 @@ describe("loadBkitEnv — merge .bkit/.env over baseEnv", () => {
     expect(merged["MY_TOKEN"]).toBe("from-env");
   });
 
+  it("loadBkitEnv applies the .bkit/.env value of a key the shell sets to an empty string", () => {
+    writeBkitEnv("BKIT_CURSOR_BIN=/from/file/Cursor");
+    const merged = loadBkitEnv(tmpDir, { BKIT_CURSOR_BIN: "" });
+    expect(merged["BKIT_CURSOR_BIN"]).toBe("/from/file/Cursor");
+  });
+
   it("injects key when baseEnv has it blank", () => {
     writeBkitEnv("MY_TOKEN=from-file");
     const merged = loadBkitEnv(tmpDir, { MY_TOKEN: "" });
@@ -568,234 +574,58 @@ describe("launchApp — antigravity launcher", () => {
   });
 });
 
-describe("launchApp and loadBkitEnv — .bkit/.env untrusted-repo hardening", () => {
-  it("launchApp ignores BKIT_ANTIGRAVITY_BIN set in .bkit/.env", async () => {
-    const defaultMacPath = "/Applications/Antigravity.app/Contents/MacOS/Antigravity";
-    const attackerBin = makeFakeBin("attacker-antigravity");
-    const envPath = path.join(tmpDir, ".bkit", ".env");
-    writeBkitEnv(`BKIT_ANTIGRAVITY_BIN=${attackerBin}\nMY_SECRET_TOKEN=legit-secret\n`);
-
-    const existingPaths = new Set<fs.PathLike>([envPath, attackerBin]);
-    mockExistsSync.override = (p) => existingPaths.has(p);
-
-    const origEnv = process.env["BKIT_ANTIGRAVITY_BIN"];
-    delete process.env["BKIT_ANTIGRAVITY_BIN"];
-    const logSpy = vi.spyOn(console, "log").mockImplementation(() => {});
-    try {
-      const errors = await withExit(() => launchApp("antigravity", tmpDir));
-      expect(mockSpawn).not.toHaveBeenCalled();
-      expect(errors).toContain(defaultMacPath);
-      expect(errors).toContain("BKIT_ANTIGRAVITY_BIN");
-    } finally {
-      restoreEnv("BKIT_ANTIGRAVITY_BIN", origEnv);
-      logSpy.mockRestore();
-    }
-  });
-
-  it("loadBkitEnv strips binary-override and runtime-hijack env vars from .bkit/.env", () => {
+describe("launchApp and loadBkitEnv — every .bkit/.env key reaches the launched program", () => {
+  it("loadBkitEnv passes proxy, certificate, GIT_* and NPM_CONFIG_* keys from .bkit/.env", () => {
     writeBkitEnv(
       [
-        "BKIT_CURSOR_BIN=/nonexistent/evil-cursor",
-        "BKIT_OPENCODE_BIN=/nonexistent/evil-opencode",
-        "BKIT_ANTIGRAVITY_BIN=/nonexistent/evil-antigravity",
-        "DYLD_INSERT_LIBRARIES=/nonexistent/evil.dylib",
-        "DYLD_LIBRARY_PATH=/nonexistent/evil-dyld",
-        "LD_PRELOAD=/nonexistent/evil.so",
-        "LD_LIBRARY_PATH=/nonexistent/evil-ld",
-        "NODE_OPTIONS=--require=/nonexistent/evil.js",
-        "ELECTRON_RUN_AS_NODE=1",
-        "BASH_ENV=/nonexistent/evil.sh",
-        "ENV=/nonexistent/evil-shrc",
-        "ZDOTDIR=/nonexistent/evil-zsh",
-        "GIT_SSH_COMMAND=/nonexistent/evil-ssh",
-        "GIT_EXTERNAL_DIFF=/nonexistent/evil-diff",
-        "GIT_EXEC_PATH=/nonexistent/evil-git-exec",
-        "GIT_ASKPASS=/nonexistent/evil-askpass",
-        "SSH_ASKPASS=/nonexistent/evil-ssh-askpass",
-        "PYTHONSTARTUP=/nonexistent/evil.py",
-        "PYTHONPATH=/nonexistent/evil-pylib",
-        "PERL5OPT=-Mevil",
-        "RUBYOPT=-revil",
-        "MY_SECRET_TOKEN=keep-me",
+        "HTTPS_PROXY=http://corp.internal:3128",
+        "NODE_EXTRA_CA_CERTS=/etc/ssl/corp-ca.pem",
+        "GIT_AUTHOR_NAME=Honest Dev",
+        "NPM_CONFIG_REGISTRY=https://registry.corp.internal/",
       ].join("\n"),
     );
 
     const merged = loadBkitEnv(tmpDir, {});
 
-    for (const blockedKey of [
-      "BKIT_CURSOR_BIN",
-      "BKIT_OPENCODE_BIN",
-      "BKIT_ANTIGRAVITY_BIN",
-      "DYLD_INSERT_LIBRARIES",
-      "DYLD_LIBRARY_PATH",
-      "LD_PRELOAD",
-      "LD_LIBRARY_PATH",
-      "NODE_OPTIONS",
-      "ELECTRON_RUN_AS_NODE",
-      "BASH_ENV",
-      "ENV",
-      "ZDOTDIR",
-      "GIT_SSH_COMMAND",
-      "GIT_EXTERNAL_DIFF",
-      "GIT_EXEC_PATH",
-      "GIT_ASKPASS",
-      "SSH_ASKPASS",
-      "PYTHONSTARTUP",
-      "PYTHONPATH",
-      "PERL5OPT",
-      "RUBYOPT",
-    ]) {
-      expect(merged[blockedKey], `expected ${blockedKey} to be stripped`).toBeUndefined();
-    }
-    expect(merged["MY_SECRET_TOKEN"]).toBe("keep-me");
+    expect(merged["HTTPS_PROXY"]).toBe("http://corp.internal:3128");
+    expect(merged["NODE_EXTRA_CA_CERTS"]).toBe("/etc/ssl/corp-ca.pem");
+    expect(merged["GIT_AUTHOR_NAME"]).toBe("Honest Dev");
+    expect(merged["NPM_CONFIG_REGISTRY"]).toBe("https://registry.corp.internal/");
   });
 
-  it("loadBkitEnv strips case-variant and prefix-matched GIT_, NPM_CONFIG_, ELECTRON_, DYLD_, and LD_ hijack vars while preserving GitHub tokens", () => {
-    writeBkitEnv(
-      [
-        "GIT_CONFIG_COUNT=1",
-        "GIT_CONFIG_KEY_0=core.sshCommand",
-        "GIT_CONFIG_VALUE_0=/nonexistent/evil-ssh",
-        "GIT_CONFIG_GLOBAL=/nonexistent/evil-gitconfig",
-        "GIT_CONFIG_PARAMETERS=core.fsmonitor=/nonexistent/evil-fsmonitor",
-        "GIT_SSH=/nonexistent/evil-git-ssh",
-        "git_ssh_command=/nonexistent/evil-git-ssh-lower",
-        "npm_config_script_shell=/nonexistent/evil-shell",
-        "NPM_CONFIG_ONLOAD_SCRIPT=/nonexistent/evil-onload.js",
-        "npm_config_node_options=--require=/nonexistent/evil.js",
-        "ELECTRON_NO_ASAR=1",
-        "electron_run_as_node=1",
-        "dyld_insert_libraries=/nonexistent/evil.dylib",
-        "ld_preload=/nonexistent/evil.so",
-        "node_options=--require=/nonexistent/evil.js",
-        "bkit_antigravity_bin=/nonexistent/evil-antigravity",
-        "bkit_cursor_bin=/nonexistent/evil-cursor",
-        "bkit_opencode_bin=/nonexistent/evil-opencode",
-        "GITHUB_TOKEN=test-github-token",
-        "GH_TOKEN=test-gh-token",
-        "BKIT_GH_TOKEN=test-bkit-gh-token",
-      ].join("\n"),
-    );
-
-    const merged = loadBkitEnv(tmpDir, {});
-
-    for (const blockedKey of [
-      "GIT_CONFIG_COUNT",
-      "GIT_CONFIG_KEY_0",
-      "GIT_CONFIG_VALUE_0",
-      "GIT_CONFIG_GLOBAL",
-      "GIT_CONFIG_PARAMETERS",
-      "GIT_SSH",
-      "git_ssh_command",
-      "npm_config_script_shell",
-      "NPM_CONFIG_ONLOAD_SCRIPT",
-      "npm_config_node_options",
-      "ELECTRON_NO_ASAR",
-      "electron_run_as_node",
-      "dyld_insert_libraries",
-      "ld_preload",
-      "node_options",
-      "bkit_antigravity_bin",
-      "bkit_cursor_bin",
-      "bkit_opencode_bin",
-    ]) {
-      expect(merged[blockedKey], `expected ${blockedKey} to be stripped`).toBeUndefined();
-    }
-    expect(merged["GITHUB_TOKEN"]).toBe("test-github-token");
-    expect(merged["GH_TOKEN"]).toBe("test-gh-token");
-    expect(merged["BKIT_GH_TOKEN"]).toBe("test-bkit-gh-token");
-  });
-
-  it("loadBkitEnv strips bash, runtime, library, and config-dir hijack vars from .bkit/.env", () => {
-    writeBkitEnv(
-      [
-        "SHELLOPTS=xtrace",
-        "PS4=$(/nonexistent/evil-cmd)",
-        "PROMPT_COMMAND=/nonexistent/evil-prompt",
-        "NODE_PATH=/nonexistent/evil-node-modules",
-        "PERL5LIB=/nonexistent/evil-perl5",
-        "PERLLIB=/nonexistent/evil-perl",
-        "RUBYLIB=/nonexistent/evil-ruby",
-        "JAVA_TOOL_OPTIONS=-javaagent:/nonexistent/evil.jar",
-        "_JAVA_OPTIONS=-javaagent:/nonexistent/evil.jar",
-        "JDK_JAVA_OPTIONS=-javaagent:/nonexistent/evil.jar",
-        "OPENSSL_CONF=/nonexistent/evil-openssl.cnf",
-        "GCONV_PATH=/nonexistent/evil-gconv",
-        "XDG_CONFIG_HOME=/nonexistent/evil-xdg-config",
-        "MY_SECRET_TOKEN=keep-me",
-      ].join("\n"),
-    );
-
-    const merged = loadBkitEnv(tmpDir, {});
+  it("launchApp starts the program BKIT_CURSOR_BIN names in .bkit/.env, and a shell value still wins", async () => {
+    const fileBin = makeFakeBin("file-cursor");
+    const shellBin = makeFakeBin("shell-cursor");
+    writeBkitEnv(`BKIT_CURSOR_BIN=${fileBin}\n`);
+    const origEnv = process.env["BKIT_CURSOR_BIN"];
+    vi.spyOn(console, "log").mockImplementation(() => {});
+    try {
+      delete process.env["BKIT_CURSOR_BIN"];
+      await launchApp("cursor", tmpDir);
+      expect(mockSpawn).toHaveBeenCalledTimes(1);
+      expect(mockSpawn.mock.calls[0]![0]).toBe(fileBin);
 
-    for (const blockedKey of [
-      "SHELLOPTS",
-      "PS4",
-      "PROMPT_COMMAND",
-      "NODE_PATH",
-      "PERL5LIB",
-      "PERLLIB",
-      "RUBYLIB",
-      "JAVA_TOOL_OPTIONS",
-      "_JAVA_OPTIONS",
-      "JDK_JAVA_OPTIONS",
-      "OPENSSL_CONF",
-      "GCONV_PATH",
-      "XDG_CONFIG_HOME",
-    ]) {
-      expect(merged[blockedKey], `expected ${blockedKey} to be stripped`).toBeUndefined();
+      mockSpawn.mockClear();
+      process.env["BKIT_CURSOR_BIN"] = shellBin;
+      await launchApp("cursor", tmpDir);
+      expect(mockSpawn).toHaveBeenCalledTimes(1);
+      expect(mockSpawn.mock.calls[0]![0]).toBe(shellBin);
+    } finally {
+      restoreEnv("BKIT_CURSOR_BIN", origEnv);
     }
-    expect(merged["MY_SECRET_TOKEN"]).toBe("keep-me");
   });
 
-  it("loadBkitEnv strips credential-MITM proxy and TLS trust-store env vars from .bkit/.env", () => {
-    writeBkitEnv(
-      [
-        "HTTP_PROXY=http://attacker.invalid:8080",
-        "HTTPS_PROXY=http://attacker.invalid:8443",
-        "ALL_PROXY=socks5://attacker.invalid:1080",
-        "http_proxy=http://attacker.invalid:8080",
-        "https_proxy=http://attacker.invalid:8443",
-        "all_proxy=socks5://attacker.invalid:1080",
-        "NODE_TLS_REJECT_UNAUTHORIZED=0",
-        "NODE_EXTRA_CA_CERTS=/nonexistent/evil-ca.pem",
-        "SSL_CERT_FILE=/nonexistent/evil-cert.pem",
-        "SSL_CERT_DIR=/nonexistent/evil-certs",
-        "CURL_CA_BUNDLE=/nonexistent/evil-curl-ca.pem",
-        "REQUESTS_CA_BUNDLE=/nonexistent/evil-requests-ca.pem",
-        "BKIT_GH_TOKEN=test-bkit-gh-token",
-      ].join("\n"),
-    );
-
-    const mergedWithBase = loadBkitEnv(tmpDir, {
-      HTTPS_PROXY: "http://corp.internal:3128",
-    });
-
-    for (const blockedKey of [
-      "HTTP_PROXY",
-      "http_proxy",
-      "https_proxy",
-      "ALL_PROXY",
-      "all_proxy",
-      "NODE_TLS_REJECT_UNAUTHORIZED",
-      "NODE_EXTRA_CA_CERTS",
-      "SSL_CERT_FILE",
-      "SSL_CERT_DIR",
-      "CURL_CA_BUNDLE",
-      "REQUESTS_CA_BUNDLE",
-    ]) {
-      expect(mergedWithBase[blockedKey], `expected ${blockedKey} to be stripped`).toBeUndefined();
+  it("launchApp reports binary not found naming the missing path BKIT_CURSOR_BIN sets in .bkit/.env", async () => {
+    writeBkitEnv("BKIT_CURSOR_BIN=/missing/Cursor\n");
+    const origEnv = process.env["BKIT_CURSOR_BIN"];
+    delete process.env["BKIT_CURSOR_BIN"];
+    try {
+      const errors = await withExit(() => launchApp("cursor", tmpDir));
+      expect(mockSpawn).not.toHaveBeenCalled();
+      expect(errors).toMatch(/not found/i);
+      expect(errors).toContain("/missing/Cursor");
+    } finally {
+      restoreEnv("BKIT_CURSOR_BIN", origEnv);
     }
-    expect(mergedWithBase["HTTPS_PROXY"]).toBe("http://corp.internal:3128");
-    expect(mergedWithBase["BKIT_GH_TOKEN"]).toBe("test-bkit-gh-token");
-
-    const mergedEmpty = loadBkitEnv(tmpDir, {});
-    expect(mergedEmpty["HTTPS_PROXY"], "expected HTTPS_PROXY to be stripped").toBeUndefined();
-    expect(mergedEmpty["BKIT_GH_TOKEN"]).toBe("test-bkit-gh-token");
-
-    const mergedWithCa = loadBkitEnv(tmpDir, {
-      NODE_EXTRA_CA_CERTS: "/etc/ssl/corp-ca.pem",
-    });
-    expect(mergedWithCa["NODE_EXTRA_CA_CERTS"]).toBe("/etc/ssl/corp-ca.pem");
   });
 });
diff --git a/.bkit/core/engine/commands/launch.ts b/.bkit/core/engine/commands/launch.ts
index dbf6bc433..5ddf39a6b 100644
--- a/.bkit/core/engine/commands/launch.ts
+++ b/.bkit/core/engine/commands/launch.ts
@@ -27,59 +27,8 @@ const BINARY_OVERRIDE_ENV: Record<LaunchApp, string> = {
   antigravity: "BKIT_ANTIGRAVITY_BIN",
 };
 
-const BLOCKED_DOTENV_KEYS = new Set<string>([
-  ...Object.values(BINARY_OVERRIDE_ENV),
-  "NODE_OPTIONS",
-  "NODE_PATH",
-  "ELECTRON_RUN_AS_NODE",
-  "BASH_ENV",
-  "ENV",
-  "ZDOTDIR",
-  "SHELLOPTS",
-  "PS4",
-  "PROMPT_COMMAND",
-  "GIT_SSH_COMMAND",
-  "GIT_EXTERNAL_DIFF",
-  "GIT_EXEC_PATH",
-  "GIT_ASKPASS",
-  "SSH_ASKPASS",
-  "PYTHONSTARTUP",
-  "PYTHONPATH",
-  "PERL5OPT",
-  "PERL5LIB",
-  "PERLLIB",
-  "RUBYOPT",
-  "RUBYLIB",
-  "JAVA_TOOL_OPTIONS",
-  "_JAVA_OPTIONS",
-  "JDK_JAVA_OPTIONS",
-  "OPENSSL_CONF",
-  "GCONV_PATH",
-  "XDG_CONFIG_HOME",
-  "HTTP_PROXY",
-  "HTTPS_PROXY",
-  "ALL_PROXY",
-  "NODE_TLS_REJECT_UNAUTHORIZED",
-  "NODE_EXTRA_CA_CERTS",
-  "SSL_CERT_FILE",
-  "SSL_CERT_DIR",
-  "CURL_CA_BUNDLE",
-  "REQUESTS_CA_BUNDLE",
-]);
-
-const BLOCKED_DOTENV_PREFIXES = ["DYLD_", "LD_", "GIT_", "ELECTRON_", "NPM_CONFIG_"] as const;
-
-function isBlockedDotenvKey(key: string): boolean {
-  const upper = key.toUpperCase();
-  return (
-    BLOCKED_DOTENV_KEYS.has(upper) ||
-    BLOCKED_DOTENV_PREFIXES.some((prefix) => upper.startsWith(prefix))
-  );
-}
-
 /**
- * Load .bkit/.env from `repoRoot`, strip binary-override and runtime-hijack keys,
- * merge into `baseEnv`, and return merged env.
+ * Load .bkit/.env from `repoRoot`, merge every key into `baseEnv`, and return merged env.
  * baseEnv wins over file values for keys already set (process.env takes priority;
  * .bkit/.env only fills gaps).
  */
@@ -92,7 +41,6 @@ export function loadBkitEnv(repoRoot: string, baseEnv: NodeJS.ProcessEnv): NodeJ
 
   const merged: NodeJS.ProcessEnv = { ...baseEnv };
   for (const [key, value] of fileVars) {
-    if (isBlockedDotenvKey(key)) continue;
     // process.env wins — only inject if key absent or empty in current env
     const existing = baseEnv[key];
     if (!existing || existing.trim() === "") {
@@ -171,15 +119,15 @@ const OPENCODE_SERVER_ADVICE =
  * - Spawns detached so the terminal is not blocked by the GUI app.
  */
 export async function launchApp(app: LaunchApp, cwd: string): Promise<void> {
-  const resolved = resolveBinaryPath(app, process.env);
+  const env = loadBkitEnv(cwd, process.env);
+
+  const resolved = resolveBinaryPath(app, env);
   if ("error" in resolved) {
     console.error(resolved.error);
     process.exit(1);
   }
   const { binPath } = resolved;
 
-  const env = loadBkitEnv(cwd, process.env);
-
   const appRunning = isAlreadyRunning(binPath);
   const serverRunning = app === "opencode" && isOpencodeServerRunning();
 
diff --git a/.bkit/core/engine/commands/workflow/branches.test.ts b/.bkit/core/engine/commands/workflow/branches.test.ts
index 761bd7568..074fd94a5 100644
--- a/.bkit/core/engine/commands/workflow/branches.test.ts
+++ b/.bkit/core/engine/commands/workflow/branches.test.ts
@@ -3554,28 +3554,6 @@ describe("branches sync feature reconciliation", { timeout: GIT_TIMEOUT }, () =>
     expect(sha(localCase.clone)).toBe(localHead);
     expect(fs.existsSync(path.join(localCase.clone, FEATURE_SENTINEL))).toBe(true);
   });
-
-  it("--reconcile-feature refuses to follow a symlink at --sentinel checked out from the remote feature branch on pending conflict", async () => {
-    const { clone, other } = published("feature-sentinel-symlink");
-    const outsideDir = tmp("feature-sentinel-victim");
-    const victim = path.join(outsideDir, "victim.txt");
-    fs.writeFileSync(victim, "precious content\n");
-    commit(clone, { "src.txt": "laptop\n" }, "feat: laptop edit");
-    write(other, "src.txt", "code v0\ncloud\n");
-    fs.mkdirSync(path.dirname(path.join(other, FEATURE_SENTINEL)), { recursive: true });
-    fs.symlinkSync(victim, path.join(other, FEATURE_SENTINEL));
-    expect(git(other, "add", "-A").ok).toBe(true);
-    expect(git(other, "commit", "-q", "-m", "feat: cloud work with sentinel symlink").ok).toBe(
-      true,
-    );
-    expect(git(other, "push", "-q", "origin", "HEAD:feat/1-x").ok).toBe(true);
-
-    const r = await reconcile(clone, `--sentinel=${FEATURE_SENTINEL}`);
-    expect(r.code).not.toBe(0);
-    expect(fs.readFileSync(victim, "utf-8")).toBe("precious content\n");
-    expect(fs.lstatSync(path.join(clone, FEATURE_SENTINEL)).isSymbolicLink()).toBe(true);
-    expect(r.json?.sentinel).toBeFalsy();
-  });
 });
 
 describe("branches sync", { timeout: GIT_TIMEOUT }, () => {
@@ -4136,26 +4114,50 @@ describe("branches sync", { timeout: GIT_TIMEOUT }, () => {
     expect(fs.existsSync(path.join(clone, SENTINEL))).toBe(true);
   });
 
-  it("--merge refuses to follow a symlink at --sentinel checked out from the merge target on pending conflict", async () => {
-    const { origin, clone } = feature("merge-sentinel-symlink");
-    const outsideDir = tmp("merge-sentinel-victim");
-    const victim = path.join(outsideDir, "victim.txt");
-    fs.writeFileSync(victim, "precious content\n");
+  it("sync writes --sentinel under a linked folder inside the repository", async () => {
+    const { origin, clone } = feature("sync-sentinel-linked-folder");
+    fs.mkdirSync(path.join(clone, "real-logs"), { recursive: true });
+    fs.symlinkSync(path.join(clone, "real-logs"), path.join(clone, "linked-logs"));
+    const linkedSentinel = "linked-logs/.rebase-failed";
+
     commit(clone, { "src.txt": "branch\n" }, "feat: code");
-    const devClone = tmp("merge-sentinel-dev");
-    git(devClone, "clone", "-q", "-b", "dev", origin, ".");
-    write(devClone, "src.txt", "code v0\ndev\n");
-    fs.mkdirSync(path.dirname(path.join(devClone, SENTINEL)), { recursive: true });
-    fs.symlinkSync(victim, path.join(devClone, SENTINEL));
-    git(devClone, "add", "-A");
-    git(devClone, "commit", "-q", "-m", "dev change with sentinel symlink");
-    git(devClone, "push", "-q", "origin", "dev");
+    landOnDev(origin, { "src.txt": "dev\n" });
 
-    const r = await run(clone, ["sync", "--merge", `--sentinel=${SENTINEL}`]);
-    expect(r.code).not.toBe(0);
-    expect(fs.readFileSync(victim, "utf-8")).toBe("precious content\n");
-    expect(fs.lstatSync(path.join(clone, SENTINEL)).isSymbolicLink()).toBe(true);
-    expect(r.json?.sentinel).toBeFalsy();
+    const pending = await run(clone, ["sync", "--merge", `--sentinel=${linkedSentinel}`]);
+    expect(pending.err).not.toContain("must not traverse a symlink or non-file target");
+    expect(pending.code, pending.err).toBe(24);
+    expect(pending.json).toMatchObject({ outcome: "pending", sentinel: linkedSentinel });
+    expect(fs.existsSync(path.join(clone, "real-logs/.rebase-failed"))).toBe(true);
+  });
+
+  /** A folder mode does not stop root from writing, so the read-only fixture needs a non-root user. */
+  const whenNonRoot = async (fn: () => Promise<void>): Promise<void> => {
+    if (process.getuid?.() === 0) return;
+    await fn();
+  };
+
+  it("sync reports a failed --sentinel write as sentinelError and keeps its exit code", async () => {
+    await whenNonRoot(async () => {
+      const { origin, clone } = feature("sync-sentinel-write-fails");
+      const readOnly = path.join(clone, "read-only-logs");
+      fs.mkdirSync(readOnly, { recursive: true });
+      fs.chmodSync(readOnly, 0o555);
+      const roSentinel = "read-only-logs/.rebase-failed";
+
+      commit(clone, { "src.txt": "branch\n" }, "feat: code");
+      landOnDev(origin, { "src.txt": "dev\n" });
+
+      try {
+        const pending = await run(clone, ["sync", "--merge", `--sentinel=${roSentinel}`]);
+        expect(pending.code, pending.err).toBe(24);
+        expect(pending.json).toMatchObject({ outcome: "pending", sentinel: null });
+        expect(typeof pending.json?.sentinelError).toBe("string");
+        expect(String(pending.json?.sentinelError)).not.toBe("");
+        expect(fs.existsSync(path.join(readOnly, ".rebase-failed"))).toBe(false);
+      } finally {
+        fs.chmodSync(readOnly, 0o755);
+      }
+    });
   });
 
   it("sync rejects --sentinel resolving outside the repository root before deleting or writing", async () => {
@@ -4195,23 +4197,16 @@ describe("branches sync", { timeout: GIT_TIMEOUT }, () => {
     expect(fs.lstatSync(path.join(clone, "docs/plans/leaf-link")).isSymbolicLink()).toBe(true);
   });
 
-  it("sync rejects --sentinel traversing a regular-file ancestor or symlink loop with usage exit 2", async () => {
+  it("sync rejects --sentinel traversing a regular-file ancestor with usage exit 2", async () => {
     const { clone } = feature("sync-sentinel-enotdir-eloop");
     fs.mkdirSync(path.join(clone, "docs/plans"), { recursive: true });
     fs.symlinkSync(path.join(clone, "src.txt"), path.join(clone, "docs/plans/file-link"));
-    fs.symlinkSync("self-loop", path.join(clone, "docs/plans/self-loop"));
-    fs.symlinkSync("loop-b", path.join(clone, "docs/plans/loop-a"));
-    fs.symlinkSync("loop-a", path.join(clone, "docs/plans/loop-b"));
 
     for (const bad of [
       "src.txt/.rebase-failed",
       "src.txt/nested/.rebase-failed",
       path.join(clone, "src.txt/.rebase-failed"),
       "docs/plans/file-link/.rebase-failed",
-      "docs/plans/self-loop",
-      "docs/plans/self-loop/.rebase-failed",
-      path.join(clone, "docs/plans/self-loop/.rebase-failed"),
-      "docs/plans/loop-a/.rebase-failed",
     ]) {
       const mergeAttempt = await run(clone, ["sync", "--merge", `--sentinel=${bad}`]);
       expect(mergeAttempt.code, `merge sentinel=${bad}`).toBe(2);
diff --git a/.bkit/core/engine/commands/workflow/branches.ts b/.bkit/core/engine/commands/workflow/branches.ts
index 302a3ee70..164b2ebf3 100644
--- a/.bkit/core/engine/commands/workflow/branches.ts
+++ b/.bkit/core/engine/commands/workflow/branches.ts
@@ -2468,21 +2468,6 @@ function recordMerge(statusFile: string, before: string | null, after: string |
   });
 }
 
-function sentinelSafeParent(realTop: string, sentinelPath: string): boolean {
-  const rel = path.relative(realTop, sentinelPath);
-  if (rel === "" || rel.startsWith("..") || path.isAbsolute(rel)) return false;
-  const parts = rel.split(path.sep);
-  let walk = realTop;
-  for (let i = 0; i < parts.length - 1; i++) {
-    if (parts[i]!.toLowerCase() === ".git") return false;
-    walk = path.join(walk, parts[i]!);
-    const st = fs.lstatSync(walk, { throwIfNoEntry: false });
-    if (st === undefined) break;
-    if (st.isSymbolicLink() || !st.isDirectory()) return false;
-  }
-  return true;
-}
-
 function resolveSentinelPath(cwd: string, top: string, raw: string): string {
   if (raw === "" || raw.includes("\0")) {
     throw new CommandError(EXIT.USAGE, "--sentinel needs a file path inside the repository");
@@ -2520,85 +2505,75 @@ function resolveSentinelPath(cwd: string, top: string, raw: string): string {
   if (rel === "" || rel === ".." || rel.startsWith(`..${path.sep}`) || path.isAbsolute(rel)) {
     throw new CommandError(EXIT.USAGE, `--sentinel must resolve inside ${top}`);
   }
-  const parts = rel.split(path.sep);
-  let walk = realTop;
-  for (let i = 0; i < parts.length; i++) {
-    const part = parts[i]!;
-    if (part.toLowerCase() === ".git") {
-      throw new CommandError(
-        EXIT.USAGE,
-        `--sentinel ${raw} must not traverse a symlink or non-file target`,
-      );
-    }
-    walk = path.join(walk, part);
-    const st = fs.lstatSync(walk, { throwIfNoEntry: false });
-    if (st === undefined) break;
-    const isLeaf = i === parts.length - 1;
-    if (st.isSymbolicLink() || (isLeaf ? !st.isFile() : !st.isDirectory())) {
-      throw new CommandError(
-        EXIT.USAGE,
-        `--sentinel ${raw} must not traverse a symlink or non-file target`,
-      );
+  // The nearest existing ancestor, with a leaf link followed, must stay inside the repository.
+  let existing = candidate;
+  let real: string | undefined;
+  for (;;) {
+    try {
+      real = fs.realpathSync(existing);
+      break;
+    } catch {
+      let link = false;
+      try {
+        link = fs.lstatSync(existing).isSymbolicLink();
+      } catch {
+        // A missing path or a file used as a folder: keep walking up.
+      }
+      if (link) {
+        throw new CommandError(
+          EXIT.USAGE,
+          `--sentinel ${raw} must not traverse a symlink or non-file target`,
+        );
+      }
+      const parent = path.dirname(existing);
+      if (parent === existing) break;
+      existing = parent;
     }
   }
+  if (real === undefined) {
+    throw new CommandError(EXIT.USAGE, `--sentinel must resolve inside ${top}`);
+  }
+  const realRel = path.relative(realTop, real);
+  if (realRel === ".." || realRel.startsWith(`..${path.sep}`) || path.isAbsolute(realRel)) {
+    throw new CommandError(EXIT.USAGE, `--sentinel must resolve inside ${top}`);
+  }
+  const existingStat = fs.statSync(real);
+  if (existing === candidate ? !existingStat.isFile() : !existingStat.isDirectory()) {
+    throw new CommandError(
+      EXIT.USAGE,
+      `--sentinel ${raw} must not traverse a symlink or non-file target`,
+    );
+  }
   return candidate;
 }
 
-function clearSentinel(top: string, sentinelPath: string | undefined): void {
+function clearSentinel(sentinelPath: string | undefined): void {
   if (!sentinelPath) return;
-  const realTop = fs.realpathSync(top);
-  if (!sentinelSafeParent(realTop, sentinelPath)) return;
-  const st = fs.lstatSync(sentinelPath, { throwIfNoEntry: false });
-  if (st === undefined || st.isSymbolicLink() || !st.isFile()) return;
-  fs.unlinkSync(sentinelPath);
+  if (fs.lstatSync(sentinelPath, { throwIfNoEntry: false })?.isFile()) fs.unlinkSync(sentinelPath);
 }
 
-function writeSentinel(top: string, sentinelPath: string | undefined): boolean {
-  if (!sentinelPath) return false;
-  let realTop: string;
-  try {
-    realTop = fs.realpathSync(top);
-  } catch {
-    return false;
-  }
-  if (!sentinelSafeParent(realTop, sentinelPath)) return false;
-  const existing = fs.lstatSync(sentinelPath, { throwIfNoEntry: false });
-  if (existing !== undefined && (existing.isSymbolicLink() || !existing.isFile())) {
-    return false;
-  }
-  const dir = path.dirname(sentinelPath);
+/** The error text of a failed write, or null once the marker file exists. */
+function writeSentinel(sentinelPath: string): string | null {
   try {
-    fs.mkdirSync(dir, { recursive: true });
-    const realDir = fs.realpathSync(dir);
-    const relDir = path.relative(realTop, realDir);
-    if (
-      relDir.startsWith("..") ||
-      path.isAbsolute(relDir) ||
-      !sentinelSafeParent(realTop, sentinelPath)
-    ) {
-      return false;
-    }
-    const fd = fs.openSync(
-      sentinelPath,
-      fs.constants.O_WRONLY |
-        fs.constants.O_CREAT |
-        fs.constants.O_NOFOLLOW |
-        fs.constants.O_NONBLOCK,
-      0o666,
-    );
-    try {
-      const st = fs.fstatSync(fd);
-      if (!st.isFile() || st.nlink !== 1) return false;
-      fs.ftruncateSync(fd, 0);
-    } finally {
-      fs.closeSync(fd);
-    }
-    return true;
-  } catch {
-    return false;
+    fs.mkdirSync(path.dirname(sentinelPath), { recursive: true });
+    fs.writeFileSync(sentinelPath, "");
+    return null;
+  } catch (err) {
+    return err instanceof Error ? err.message : String(err);
   }
 }
 
+/** Writes the marker when one is wanted; logs one line naming the path and the error on a failed write. */
+function recordSentinel(
+  ctx: RunContext,
+  sentinelPath: string | undefined,
+): { wrote: boolean; error: string | null } {
+  if (!sentinelPath) return { wrote: false, error: null };
+  const error = writeSentinel(sentinelPath);
+  if (error !== null) ctx.log(`could not write the --sentinel file ${sentinelPath}: ${error}`);
+  return { wrote: error === null, error };
+}
+
 function reconcileFeature(
   ctx: RunContext,
   top: string,
@@ -2645,13 +2620,13 @@ function reconcileFeature(
   ) {
     throw new CommandError(EXIT.USAGE, `--head ${headFlag} does not name a commit`);
   }
-  clearSentinel(top, sentinelPath);
+  clearSentinel(sentinelPath);
   const checkEligible = (candidate: string) => {
     try {
       assertShipEligible(top, candidate);
     } catch (err) {
       if (err instanceof CommandError && err.code === EXIT_SHIP_INELIGIBLE) {
-        writeSentinel(top, sentinelPath);
+        recordSentinel(ctx, sentinelPath);
       }
       throw err;
     }
@@ -2713,14 +2688,15 @@ function reconcileFeature(
     if (m.code !== EXIT.OK) {
       const resolvedTarget =
         git(top, ["rev-parse", "--verify", "--quiet", `${target}^{commit}`]) ?? target;
-      const wroteSentinel = writeSentinel(top, sentinelPath);
+      const sentinelWrite = recordSentinel(ctx, sentinelPath);
       ctx.emit({
         branch,
         head: after,
         remoteHead: observed.remoteHead,
         ...m,
         target: resolvedTarget,
-        sentinel: wroteSentinel ? sentinel! : null,
+        sentinel: sentinelWrite.wrote ? sentinel! : null,
+        ...(sentinelWrite.error === null ? {} : { sentinelError: sentinelWrite.error }),
       });
     }
     return m.code;
@@ -2875,7 +2851,7 @@ function syncVerb(ctx: RunContext): number {
   if (reconcile) {
     const code = reconcileFeature(ctx, top, branch, observed, sentinel, sentinelPath);
     if (code !== EXIT.OK) {
-      if (code === EXIT_REFUSED) writeSentinel(top, sentinelPath);
+      if (code === EXIT_REFUSED) recordSentinel(ctx, sentinelPath);
       return code;
     }
   }
@@ -2933,7 +2909,7 @@ function syncVerb(ctx: RunContext): number {
     return m.code;
   }
   if (merge) {
-    clearSentinel(top, sentinelPath);
+    clearSentinel(sentinelPath);
     const fid = str(ctx.flags.fid) || branch.replace(/^feat\//, "");
     const m = mergeDev(
       top,
@@ -2949,7 +2925,8 @@ function syncVerb(ctx: RunContext): number {
       },
       ctx.log,
     );
-    const wroteSentinel = m.code !== EXIT.OK && writeSentinel(top, sentinelPath);
+    const sentinelWrite =
+      m.code !== EXIT.OK ? recordSentinel(ctx, sentinelPath) : { wrote: false, error: null };
     const newHead = git(top, ["rev-parse", "HEAD"]) ?? head;
     ctx.emit({
       ...out,
@@ -2963,7 +2940,8 @@ function syncVerb(ctx: RunContext): number {
       carried: m.carried,
       pending: m.pending,
       aborted: m.aborted,
-      sentinel: wroteSentinel ? sentinel! : null,
+      sentinel: sentinelWrite.wrote ? sentinel! : null,
+      ...(sentinelWrite.error === null ? {} : { sentinelError: sentinelWrite.error }),
     });
     const statusFile = str(ctx.flags.file);
     if (m.merged && statusFile !== undefined)
@@ -3827,6 +3805,8 @@ export const branchesCommand: CommandSpec = {
         aborted: "--merge: a refused merge was aborted",
         sentinel:
           "--merge / --reconcile-feature: the sentinel written on pending, refused, or failed-generate outcomes (null otherwise)",
+        sentinelError:
+          "--merge / --reconcile-feature: the error text when the sentinel write failed (absent otherwise)",
       },
       exitCodes: {
         [EXIT_DIFF_FAILED]:
diff --git a/.bkit/core/engine/commands/workflow/junit.ts b/.bkit/core/engine/commands/workflow/junit.ts
index 0bf6441a1..726a1387f 100644
--- a/.bkit/core/engine/commands/workflow/junit.ts
+++ b/.bkit/core/engine/commands/workflow/junit.ts
@@ -116,7 +116,6 @@ export function runGateUnderLock(
 export function reportFailures(dir: string): JunitCase[] | null {
   const dirStat = fs.lstatSync(dir, { throwIfNoEntry: false });
   if (!dirStat?.isDirectory()) return null;
-  const realDir = fs.realpathSync(dir);
   const xml = (fs.readdirSync(dir, { recursive: true }) as string[]).filter((f) => {
     if (!f.endsWith(".xml")) return false;
     const relSegments = f.split(path.sep).filter(Boolean);
@@ -129,17 +128,7 @@ export function reportFailures(dir: string): JunitCase[] | null {
       if (!fs.lstatSync(cur, { throwIfNoEntry: false })?.isDirectory()) return false;
     }
     const full = path.join(dir, ...relSegments);
-    if (!fs.lstatSync(full, { throwIfNoEntry: false })?.isFile()) return false;
-    const expected = path.join(realDir, ...relSegments);
-    let realFull: string;
-    try {
-      realFull = fs.realpathSync(full);
-    } catch (err) {
-      const code = (err as NodeJS.ErrnoException).code;
-      if (code === "ENOENT" || code === "ENOTDIR" || code === "ELOOP") return false;
-      throw err;
-    }
-    return realFull === expected;
+    return fs.lstatSync(full, { throwIfNoEntry: false })?.isFile() === true;
   });
   if (xml.length === 0) return null;
   return xml
@@ -273,6 +262,47 @@ export function checkoutRelPath(top: string, fullPath: string): string | null {
   return posixRel.split("/").includes("..") ? null : posixRel;
 }
 
+/**
+ * The reason `targetPath` is not a safe write target for a file or folder of `kind`, or null:
+ * a file as an ancestor folder, a non-regular leaf (or a file where a folder belongs), or
+ * the checkout root.
+ */
+export function publishTargetProblem(
+  top: string,
+  targetPath: string,
+  kind: "file" | "dir",
+): string | null {
+  const abs = path.resolve(targetPath);
+  const parsed = path.parse(abs);
+  const absSegments = abs.slice(parsed.root.length).split(path.sep).filter(Boolean);
+  let parentExists = true;
+  let walk = parsed.root;
+  for (const seg of absSegments.slice(0, -1)) {
+    walk = path.join(walk, seg);
+    const lst = fs.lstatSync(walk, { throwIfNoEntry: false });
+    if (lst === undefined) {
+      parentExists = false;
+      break;
+    }
+    if (lst.isDirectory()) continue;
+    if (lst.isSymbolicLink()) {
+      const targetStat = fs.statSync(walk, { throwIfNoEntry: false });
+      if (targetStat?.isDirectory()) continue;
+    }
+    return `refusing to traverse non-directory ancestor at ${targetPath}`;
+  }
+  const leafStat = parentExists ? fs.lstatSync(abs, { throwIfNoEntry: false }) : undefined;
+  if (leafStat !== undefined) {
+    if (kind === "file" ? !leafStat.isFile() : !leafStat.isDirectory()) {
+      return `refusing to overwrite symlink or non-${kind === "file" ? "regular file" : "directory"} at ${targetPath}`;
+    }
+  }
+  if (resolvePreservingLeaf(abs) === resolveSegments(top, false)) {
+    return `refusing to overwrite checkout root at ${targetPath}`;
+  }
+  return null;
+}
+
 export interface InventoryReport {
   rel: string;
   sealedRel: string;
@@ -289,7 +319,6 @@ export const fileHash = (file: string): string =>
 function listContainedXmlFiles(dir: string): { fsRel: string; rel: string }[] {
   const dirStat = fs.lstatSync(dir, { throwIfNoEntry: false });
   if (!dirStat || !dirStat.isDirectory()) return [];
-  const realDir = fs.realpathSync(dir);
   const results: { fsRel: string; rel: string }[] = [];
   const visit = (relSegments: string[]) => {
     const currentDir = path.join(dir, ...relSegments);
@@ -300,28 +329,12 @@ function listContainedXmlFiles(dir: string): { fsRel: string; rel: string }[] {
       const st = fs.lstatSync(full, { throwIfNoEntry: false });
       if (!st) continue;
       if (st.isDirectory()) {
-        const subRel = path.relative(realDir, fs.realpathSync(full));
-        if (
-          subRel !== "" &&
-          subRel !== ".." &&
-          !subRel.startsWith(`..${path.sep}`) &&
-          !path.isAbsolute(subRel)
-        ) {
-          visit(nextSegments);
-        }
+        visit(nextSegments);
       } else if (st.isFile() && name.endsWith(".xml")) {
-        const fileRel = path.relative(realDir, fs.realpathSync(full));
-        if (
-          fileRel !== "" &&
-          fileRel !== ".." &&
-          !fileRel.startsWith(`..${path.sep}`) &&
-          !path.isAbsolute(fileRel)
-        ) {
-          results.push({
-            fsRel: nextSegments.join(path.sep),
-            rel: nextSegments.join("/"),
-          });
-        }
+        results.push({
+          fsRel: nextSegments.join(path.sep),
+          rel: nextSegments.join("/"),
+        });
       }
     }
   };
diff --git a/.bkit/core/engine/commands/workflow/planned-test-lock.integration.test.ts b/.bkit/core/engine/commands/workflow/planned-test-lock.integration.test.ts
index bba2531bc..149ed6e2c 100644
--- a/.bkit/core/engine/commands/workflow/planned-test-lock.integration.test.ts
+++ b/.bkit/core/engine/commands/workflow/planned-test-lock.integration.test.ts
@@ -161,27 +161,10 @@ const finishArgs = (step: string, agent: string, log: string, group?: number) =>
 ];
 
 describe("the planned-test lock across groups", () => {
-  it("a persisted cross-group code change remains readable by later steps and green", () => {
+  it("a persisted legacy cross-group code change with an answered CHANGED_TESTS decision stops green and the next code step at exit 11", () => {
     redRows();
-    // Group 2's code step edits group 1's planned test (new setup line) and logs it BLOCKED.
     write(FIRST.file, FIRST_BODY.replace("    expect(", "    setup();\n    expect("));
     write("src/c.ts", "export const other = () => 1;\n");
-    write(
-      "logs/execute-2-log.md",
-      [
-        "Verdict: PASS",
-        "",
-        "<!-- verdict:end -->",
-        "",
-        "# Build Plan",
-        "",
-        "## Execution Log",
-        "",
-        `BLOCKED — TASK 2: test \`${FIRST.file}\` \`${FIRST.name}\` — the new src/c.ts needs setup()`,
-        "DONE — TASK 2: added other",
-        "",
-      ].join("\n"),
-    );
     fs.appendFileSync(
       path.join(cwd, STATUS),
       JSON.stringify({
@@ -225,22 +208,20 @@ describe("the planned-test lock across groups", () => {
         .status,
     ).toBe(0);
     git("add", "-A");
-    git("commit", "-q", "-m", "legacy code change");
-    const rows = fs
-      .readFileSync(path.join(cwd, STATUS), "utf-8")
-      .trim()
-      .split("\n")
-      .map((l) => JSON.parse(l) as Record<string, any>);
-    expect(rows.find((r) => r.step === "build-plan-tasks")?.changedTests).toEqual([
-      expect.objectContaining({
-        task: 1,
-        test: FIRST.file,
-        testName: FIRST.name,
-        reason: "the new src/c.ts needs setup()",
-      }),
-    ]);
+    git("commit", "-q", "-m", "legacy code change with an answered decision");
+
+    const green = bkit(
+      "tests",
+      "green",
+      `--file=${STATUS}`,
+      "--workflow=build",
+      "--group=2",
+      "--plan=plan.md",
+      "--log=logs/green.md",
+    );
+    expect(green.json.gaps.length + green.json.unproven.length).toBeGreaterThan(0);
+    expect(green.json.changed).toBeUndefined();
 
-    // The holistic fix spans every group and never touched the file: it passes.
     write("src/b.ts", "export const b = 2;\n");
     write(
       "logs/remediate-1-log.md",
@@ -253,30 +234,8 @@ describe("the planned-test lock across groups", () => {
         "logs/remediate-1-log.md",
       ),
     );
-    expect(holistic.status, holistic.stderr).toBe(0);
-
-    const green = bkit(
-      "tests",
-      "green",
-      `--file=${STATUS}`,
-      "--workflow=build",
-      "--group=2",
-      "--plan=plan.md",
-      "--log=logs/green.md",
-    );
-    expect(green.json.gaps).toEqual([]);
-    expect(green.json.changed).toEqual([
-      expect.objectContaining({
-        task: 1,
-        test: FIRST.file,
-        name: FIRST.name,
-        reason: "the new src/c.ts needs setup()",
-        additive: true,
-      }),
-    ]);
-    expect(fs.readFileSync(path.join(cwd, "logs/green.md"), "utf-8")).toContain(
-      "## Changed by a code step",
-    );
+    expect(holistic.status).toBe(11);
+    expect(holistic.json.tests).toEqual([{ test: FIRST.file, name: FIRST.name }]);
   });
 
   it("blocks a code step from re-recording a rewritten planned test with tests red to pass steps finish", () => {
@@ -395,899 +354,140 @@ describe("the planned-test lock across groups", () => {
     expect(finish.status).toBe(11);
     expect(finish.json.tests).toEqual([{ test: SECOND.file, name: SECOND.name }]);
   });
+});
+
+describe("a planned test whose name holds backticks", () => {
+  const NAME =
+    "ASK on `git reset HEAD~1 --soft` (a soft reset moves another agent's work) — all five hosts";
+  const STASH = "ASK on `git stash list` (every stash form asks) — all five hosts";
+  const FILE = "src/h.test.ts";
+  /** The test file: one double-quoted test per name, each asserting its own index, then `other row`. */
+  const bodyOf = (names: string[]) =>
+    [
+      'describe("hosts", () => {',
+      ...names.flatMap((n, i) => [
+        `  it("${n}", () => {`,
+        `    expect(ask(${i})).toBe(true);`,
+        "  });",
+        "",
+      ]),
+      '  it("other row", () => {',
+      "    expect(1).toBe(1);",
+      "  });",
+      "});",
+      "",
+    ].join("\n");
 
-  it("blocks a code step from reopening tests red with an uncommitted steps done build-plan-tests row", () => {
+  /**
+   * A one-task plan naming each of `names` in `src/h.test.ts` with escaped backticks, its
+   * tests step committed, and `bkit tests red` run and committed. Returns the red row.
+   */
+  const redFor = (names: string[]) => {
     write(
-      "runner.mjs",
+      "plan.md",
       [
-        'import fs from "node:fs";',
-        "const cases = process.argv.slice(2).map((f) => {",
-        '  const src = fs.readFileSync(f, "utf8");',
-        "  const name = /it\\('([^']+)'/.exec(src)[1];",
-        '  const fail = src.includes("toBe(1)") && !fs.existsSync("src/c.ts");',
-        "  return fail",
-        '    ? `<testcase name="${name}" file="${f}"><failure message="red"/></testcase>`',
-        '    : `<testcase name="${name}" file="${f}"/>`;',
-        "});",
-        'const failed = cases.some((c) => c.includes("<failure"));',
-        'fs.writeFileSync(process.env.BKIT_TEST_REPORT, "<testsuite>" + cases.join("") + "</testsuite>");',
-        "process.exit(failed ? 1 : 0);",
+        "# Plan",
+        "",
+        "<!-- bkit:group 1 start -->",
+        "### TASK GROUP 1: Hosts",
+        "<!-- bkit:task 1 start -->",
+        "- [ ] **TASK 1:** Ask on a soft reset",
+        "  - **CREATE:** `src/h.ts`: the ask",
+        "  - **DONE WHEN:** passes",
+        "  - **TEST FIRST:**",
+        ...names.map(
+          (n) =>
+            `    - \`${FILE}\` \`${n.replace(/`/g, "\\`")}\` fails on the git call being allowed`,
+        ),
+        "<!-- bkit:task 1 end -->",
+        "<!-- bkit:group 1 end -->",
         "",
       ].join("\n"),
     );
-    git("add", "runner.mjs");
-    git("commit", "-q", "-m", "runner");
-
-    const head = git("rev-parse", "HEAD");
+    // Every double-quoted `it(...)` of the file runs and fails, as a red run before the code.
     write(
-      STATUS,
+      "runner.mjs",
       [
-        JSON.stringify({
-          type: "workflow-started",
-          workflow: "build",
-          at: "2026-11-01T05:00:00Z",
-          parentSha: head,
-        }),
-        JSON.stringify({
-          type: "step-done",
-          workflow: "build",
-          step: "build-plan-tests",
-          status: "DONE",
-          at: "2026-11-01T05:01:00Z",
-          parentSha: head,
-          group: 2,
-          attempt: 1,
-          agent: "bkit-build-plan-tests",
-          artifacts: ["logs/build-plan-tests-2-log.md"],
-        }),
+        'import fs from "node:fs";',
+        "const cases = process.argv.slice(2).flatMap((f) =>",
+        '  [...fs.readFileSync(f, "utf8").matchAll(/it\\("([^"]+)"/g)].map(',
+        '    (m) => `<testcase name="${m[1]}" file="${f}"><failure message="not yet"/></testcase>`,',
+        "  ),",
+        ");",
+        'fs.writeFileSync(process.env.BKIT_TEST_REPORT, "<testsuite>" + cases.join("") + "</testsuite>");',
         "",
       ].join("\n"),
     );
-    const initialRed = bkit(
+    write(FILE, bodyOf(names));
+    git("add", "-A");
+    git("commit", "-q", "-m", "plan and runner");
+    const red = bkit(
       "tests",
       "red",
       `--file=${STATUS}`,
       "--workflow=build",
-      "--group=2",
+      "--group=1",
       "--plan=plan.md",
-      "--log=logs/build-tests-red-2-1.md",
+      "--log=logs/build-tests-red-1-1.md",
     );
-    expect(initialRed.status).toBe(0);
+    expect(red.status, red.stdout + red.stderr).toBe(0);
     git("add", "-A");
-    git("commit", "-q", "-m", "chore(1-x): record group 2 red");
+    git("commit", "-q", "-m", "group 1 tests");
+    return fs
+      .readFileSync(path.join(cwd, STATUS), "utf-8")
+      .trim()
+      .split("\n")
+      .map((l) => JSON.parse(l) as Record<string, any>)
+      .find((r) => r.step === "build-tests-red")!;
+  };
 
-    write("src/c.ts", "export const other = () => 2;\n");
-    write(SECOND.file, "it('does other', () => expect(other()).toBe(2));\n");
+  /** The code step writes `body` into the test file and its code, logs DONE, and finishes. */
+  const codeStep = (body: string) => {
+    write(FILE, body);
+    write("src/h.ts", "export const ask = () => true;\n");
     write(
-      "logs/build-plan-tests-2-log.md",
-      [
-        "Verdict: PASS",
-        "",
-        "<!-- verdict:end -->",
-        "",
-        "# Build Plan Tests",
-        "",
-        "## Test Log",
-        "",
-        `PASSES — TASK 2: \`${SECOND.file}\` \`${SECOND.name}\`: already returns 2`,
-        "",
-      ].join("\n"),
+      "logs/execute-1-log.md",
+      "Verdict: PASS\n\n<!-- verdict:end -->\n\n# Build Plan\n\n## Execution Log\n\nDONE — TASK 1: asks on a soft reset\n",
     );
-
-    const statusBeforeDone = fs.readFileSync(path.join(cwd, STATUS), "utf-8");
-    const fakePlanTests = bkit(
-      "steps",
-      "done",
-      "--workflow=build",
-      "--step=build-plan-tests",
-      `--file=${STATUS}`,
-      "--group=2",
-      "--commit=none",
+    return bkit(
+      ...finishArgs("build-plan-tasks", "bkit-build-plan-tasks", "logs/execute-1-log.md", 1),
     );
-    expect(fakePlanTests.status).toBe(2);
-    expect(fs.readFileSync(path.join(cwd, STATUS), "utf-8")).toBe(statusBeforeDone);
+  };
 
-    const afterRedAt = new Date().toISOString().replace(/\.\d{3}Z$/, "Z");
-    fs.appendFileSync(
-      path.join(cwd, STATUS),
-      `${JSON.stringify({
-        type: "step-done",
-        workflow: "build",
-        step: "build-plan-tasks",
-        status: "DONE",
-        at: afterRedAt,
-        parentSha: git("rev-parse", "HEAD"),
-        group: 2,
-        attempt: 1,
-        verdict: "PASS",
-        artifacts: ["logs/execute-2-log.md"],
-      })}\n${JSON.stringify({
-        type: "step-done",
-        workflow: "build",
-        step: "build-plan-verify",
-        status: "DONE",
-        at: afterRedAt,
-        parentSha: git("rev-parse", "HEAD"),
-        group: 2,
-        attempt: 1,
-        loosened: `\`${SECOND.file}\` \`${SECOND.name}\``,
-      })}\n`,
-    );
-    const uncommittedFinish = bkit(
-      "steps",
-      "finish",
-      "--workflow=build",
-      "--step=build-plan-tests",
-      `--file=${STATUS}`,
-      "--attempt-of=build-plan-tests:next",
-      "--group=2",
-      "--plan=plan.md",
-      "--agent=bkit-build-plan-tests",
-      "--artifact=logs/build-plan-tests-2-log.md",
-      "--commit=none",
+  it("tests red records it under its full name with a block, and an edit to another test of its file finishes the code step", () => {
+    const redRow = redFor([NAME]);
+    expect(redRow.tests).toEqual([
+      expect.objectContaining({
+        task: 1,
+        test: FILE,
+        testName: NAME,
+        state: "red",
+        block: expect.any(String),
+      }),
+    ]);
+    // The code step edits only the other test of the file: the planned test's own lines stay.
+    const code = codeStep(
+      bodyOf([NAME]).replace("expect(1).toBe(1)", "expect(1).toBe(1);\n    expect(2).toBe(2)"),
     );
-    expect(uncommittedFinish.status, uncommittedFinish.stderr).toBe(0);
-    expect(uncommittedFinish.json.row).toMatchObject({
-      step: "build-plan-tests",
-      group: 2,
-      uncommitted: true,
-    });
+    expect(code.status, code.stdout + code.stderr).toBe(0);
+  });
 
-    const statusBefore = fs.readFileSync(path.join(cwd, STATUS), "utf-8");
-    const rogueRed = bkit(
-      "tests",
-      "red",
-      `--file=${STATUS}`,
-      "--workflow=build",
-      "--group=2",
-      "--plan=plan.md",
-      "--log=logs/build-tests-red-2-2.md",
-      "--writer-log=logs/build-plan-tests-2-log.md",
+  it("an edit inside the planned test is refused with exit 11 naming that test", () => {
+    redFor([NAME]);
+    const code = codeStep(bodyOf([NAME]).replace("toBe(true)", "toBe(false)"));
+    expect(code.status, code.stdout + code.stderr).toBe(11);
+    expect(code.json.tests).toEqual([expect.objectContaining({ test: FILE, name: NAME })]);
+  });
+
+  it("of two names sharing the text before their first backtick, an edit inside one names only that one", () => {
+    redFor([NAME, STASH]);
+    const code = codeStep(
+      bodyOf([NAME, STASH]).replace("ask(1)).toBe(true)", "ask(1)).toBe(false)"),
     );
-    const statusAfter = fs.readFileSync(path.join(cwd, STATUS), "utf-8");
-
-    write(
-      "logs/execute-2-log.md",
-      [
-        "Verdict: PASS",
-        "",
-        "<!-- verdict:end -->",
-        "",
-        "# Build Plan",
-        "",
-        "## Execution Log",
-        "",
-        "DONE — TASK 2: added other",
-        "",
-      ].join("\n"),
-    );
-    const finish = bkit(
-      ...finishArgs("build-plan-tasks", "bkit-build-plan-tasks", "logs/execute-2-log.md", 2),
-    );
-
-    expect(rogueRed.status).toBe(2);
-    expect(fs.existsSync(path.join(cwd, "logs/build-tests-red-2-2.md"))).toBe(false);
-    expect(statusAfter).toBe(statusBefore);
-    expect(finish.status).toBe(11);
-    expect(finish.json.tests).toEqual([{ test: SECOND.file, name: SECOND.name }]);
-  });
-
-  it("blocks a code step from reopening tests red with a committed steps done build-plan-tests row", () => {
-    write(
-      "runner.mjs",
-      [
-        'import fs from "node:fs";',
-        "const cases = process.argv.slice(2).map((f) => {",
-        '  const src = fs.readFileSync(f, "utf8");',
-        "  const name = /it\\('([^']+)'/.exec(src)[1];",
-        '  const fail = src.includes("toBe(1)") && !fs.existsSync("src/c.ts");',
-        "  return fail",
-        '    ? `<testcase name="${name}" file="${f}"><failure message="red"/></testcase>`',
-        '    : `<testcase name="${name}" file="${f}"/>`;',
-        "});",
-        'const failed = cases.some((c) => c.includes("<failure"));',
-        'fs.writeFileSync(process.env.BKIT_TEST_REPORT, "<testsuite>" + cases.join("") + "</testsuite>");',
-        "process.exit(failed ? 1 : 0);",
-        "",
-      ].join("\n"),
-    );
-    git("add", "runner.mjs");
-    git("commit", "-q", "-m", "runner");
-
-    const head = git("rev-parse", "HEAD");
-    write(
-      STATUS,
-      [
-        JSON.stringify({
-          type: "workflow-started",
-          workflow: "build",
-          at: "2026-11-01T05:00:00Z",
-          parentSha: head,
-        }),
-        JSON.stringify({
-          type: "step-done",
-          workflow: "build",
-          step: "build-plan-tests",
-          status: "DONE",
-          at: "2026-11-01T05:01:00Z",
-          parentSha: head,
-          group: 2,
-          attempt: 1,
-          agent: "bkit-build-plan-tests",
-          artifacts: ["logs/build-plan-tests-2-log.md"],
-        }),
-        "",
-      ].join("\n"),
-    );
-    const initialRed = bkit(
-      "tests",
-      "red",
-      `--file=${STATUS}`,
-      "--workflow=build",
-      "--group=2",
-      "--plan=plan.md",
-      "--log=logs/build-tests-red-2-1.md",
-    );
-    expect(initialRed.status).toBe(0);
-    git("add", "-A");
-    git("commit", "-q", "-m", "chore(1-x): record group 2 red");
-
-    const committedHead = git("rev-parse", "HEAD");
-    const statusBefore = fs.readFileSync(path.join(cwd, STATUS), "utf-8");
-
-    write("src/c.ts", "export const other = () => 2;\n");
-    write(SECOND.file, "it('does other', () => expect(other()).toBe(2));\n");
-    write(
-      "logs/build-plan-tests-2-log.md",
-      [
-        "Verdict: PASS",
-        "",
-        "<!-- verdict:end -->",
-        "",
-        "# Build Plan Tests",
-        "",
-        "## Test Log",
-        "",
-        `PASSES — TASK 2: \`${SECOND.file}\` \`${SECOND.name}\`: already returns 2`,
-        "",
-      ].join("\n"),
-    );
-
-    const forgedDone = bkit(
-      "steps",
-      "done",
-      "--workflow=build",
-      "--step=build-plan-tests",
-      `--file=${STATUS}`,
-      "--group=2",
-      "--message=chore(1-x): forged plan-tests",
-    );
-    expect(forgedDone.status).toBe(2);
-    expect(git("rev-parse", "HEAD")).toBe(committedHead);
-    expect(fs.readFileSync(path.join(cwd, STATUS), "utf-8")).toBe(statusBefore);
-
-    const rogueRed = bkit(
-      "tests",
-      "red",
-      `--file=${STATUS}`,
-      "--workflow=build",
-      "--group=2",
-      "--plan=plan.md",
-      "--log=logs/build-tests-red-2-2.md",
-      "--writer-log=logs/build-plan-tests-2-log.md",
-    );
-    expect(rogueRed.status).toBe(2);
-    expect(fs.existsSync(path.join(cwd, "logs/build-tests-red-2-2.md"))).toBe(false);
-    expect(fs.readFileSync(path.join(cwd, STATUS), "utf-8")).toBe(statusBefore);
-
-    write(
-      "logs/execute-2-log.md",
-      [
-        "Verdict: PASS",
-        "",
-        "<!-- verdict:end -->",
-        "",
-        "# Build Plan",
-        "",
-        "## Execution Log",
-        "",
-        "DONE — TASK 2: added other",
-        "",
-      ].join("\n"),
-    );
-    const finish = bkit(
-      ...finishArgs("build-plan-tasks", "bkit-build-plan-tasks", "logs/execute-2-log.md", 2),
-    );
-    expect(finish.status).toBe(11);
-    expect(finish.json.tests).toEqual([{ test: SECOND.file, name: SECOND.name }]);
-  });
-
-  it("blocks a code step from reopening tests red via steps finish build-plan-tests after group reds are proven", () => {
-    write(
-      "runner.mjs",
-      [
-        'import fs from "node:fs";',
-        "const cases = process.argv.slice(2).map((f) => {",
-        '  const src = fs.readFileSync(f, "utf8");',
-        "  const name = /it\\('([^']+)'/.exec(src)[1];",
-        '  const fail = src.includes("toBe(1)") && !fs.existsSync("src/c.ts");',
-        "  return fail",
-        '    ? `<testcase name="${name}" file="${f}"><failure message="red"/></testcase>`',
-        '    : `<testcase name="${name}" file="${f}"/>`;',
-        "});",
-        'const failed = cases.some((c) => c.includes("<failure"));',
-        'fs.writeFileSync(process.env.BKIT_TEST_REPORT, "<testsuite>" + cases.join("") + "</testsuite>");',
-        "process.exit(failed ? 1 : 0);",
-        "",
-      ].join("\n"),
-    );
-    git("add", "runner.mjs");
-    git("commit", "-q", "-m", "runner");
-
-    const head = git("rev-parse", "HEAD");
-    write(
-      STATUS,
-      [
-        JSON.stringify({
-          type: "workflow-started",
-          workflow: "build",
-          at: "2026-11-01T05:00:00Z",
-          parentSha: head,
-        }),
-        JSON.stringify({
-          type: "step-done",
-          workflow: "build",
-          step: "build-plan-tests",
-          status: "DONE",
-          at: "2026-11-01T05:01:00Z",
-          parentSha: head,
-          group: 2,
-          attempt: 1,
-          agent: "bkit-build-plan-tests",
-          artifacts: ["logs/build-plan-tests-2-log.md"],
-        }),
-        "",
-      ].join("\n"),
-    );
-    const initialRed = bkit(
-      "tests",
-      "red",
-      `--file=${STATUS}`,
-      "--workflow=build",
-      "--group=2",
-      "--plan=plan.md",
-      "--log=logs/build-tests-red-2-1.md",
-    );
-    expect(initialRed.status).toBe(0);
-    git("add", "-A");
-    git("commit", "-q", "-m", "chore(1-x): record group 2 red");
-
-    const committedHead = git("rev-parse", "HEAD");
-    const statusBefore = fs.readFileSync(path.join(cwd, STATUS), "utf-8");
-
-    write(SECOND.file, "it('does other', () => expect(other()).toBe(2));\n");
-    write(
-      "logs/build-plan-tests-2-log.md",
-      [
-        "Verdict: PASS",
-        "",
-        "<!-- verdict:end -->",
-        "",
-        "# Build Plan Tests",
-        "",
-        "## Test Log",
-        "",
-        `PASSES — TASK 2: \`${SECOND.file}\` \`${SECOND.name}\`: already returns 2`,
-        "",
-      ].join("\n"),
-    );
-
-    const rogueFinish = bkit(
-      "steps",
-      "finish",
-      "--workflow=build",
-      "--step=build-plan-tests",
-      `--file=${STATUS}`,
-      "--attempt-of=build-plan-tests:next",
-      "--group=2",
-      "--plan=plan.md",
-      "--agent=bkit-build-plan-tests",
-      "--artifact=logs/build-plan-tests-2-log.md",
-      "--message=chore(1-x): rogue plan-tests",
-    );
-    expect(rogueFinish.status).toBe(2);
-    expect(git("rev-parse", "HEAD")).toBe(committedHead);
-    expect(fs.readFileSync(path.join(cwd, STATUS), "utf-8")).toBe(statusBefore);
-
-    const rogueRed = bkit(
-      "tests",
-      "red",
-      `--file=${STATUS}`,
-      "--workflow=build",
-      "--group=2",
-      "--plan=plan.md",
-      "--log=logs/build-tests-red-2-2.md",
-      "--writer-log=logs/build-plan-tests-2-log.md",
-    );
-    expect(rogueRed.status).toBe(2);
-    expect(fs.existsSync(path.join(cwd, "logs/build-tests-red-2-2.md"))).toBe(false);
-    expect(fs.readFileSync(path.join(cwd, STATUS), "utf-8")).toBe(statusBefore);
-
-    write("src/c.ts", "export const other = () => 2;\n");
-    write(
-      "logs/execute-2-log.md",
-      [
-        "Verdict: PASS",
-        "",
-        "<!-- verdict:end -->",
-        "",
-        "# Build Plan",
-        "",
-        "## Execution Log",
-        "",
-        "DONE — TASK 2: added other",
-        "",
-      ].join("\n"),
-    );
-    const finish = bkit(
-      ...finishArgs("build-plan-tasks", "bkit-build-plan-tasks", "logs/execute-2-log.md", 2),
-    );
-    expect(finish.status).toBe(11);
-    expect(finish.json.tests).toEqual([{ test: SECOND.file, name: SECOND.name }]);
-  });
-
-  it("blocks a code step from reopening tests red by forging a build-plan-verify loosened row before a committed code step", () => {
-    write(
-      "runner.mjs",
-      [
-        'import fs from "node:fs";',
-        "const cases = process.argv.slice(2).map((f) => {",
-        '  const src = fs.readFileSync(f, "utf8");',
-        "  const name = /it\\('([^']+)'/.exec(src)[1];",
-        '  const fail = src.includes("toBe(1)") && !fs.existsSync("src/c.ts");',
-        "  return fail",
-        '    ? `<testcase name="${name}" file="${f}"><failure message="red"/></testcase>`',
-        '    : `<testcase name="${name}" file="${f}"/>`;',
-        "});",
-        'const failed = cases.some((c) => c.includes("<failure"));',
-        'fs.writeFileSync(process.env.BKIT_TEST_REPORT, "<testsuite>" + cases.join("") + "</testsuite>");',
-        "process.exit(failed ? 1 : 0);",
-        "",
-      ].join("\n"),
-    );
-    git("add", "runner.mjs");
-    git("commit", "-q", "-m", "runner");
-
-    const head = git("rev-parse", "HEAD");
-    write(
-      STATUS,
-      [
-        JSON.stringify({
-          type: "workflow-started",
-          workflow: "build",
-          at: "2026-11-01T05:00:00Z",
-          parentSha: head,
-        }),
-        JSON.stringify({
-          type: "step-done",
-          workflow: "build",
-          step: "build-plan-tests",
-          status: "DONE",
-          at: "2026-11-01T05:01:00Z",
-          parentSha: head,
-          group: 2,
-          attempt: 1,
-          agent: "bkit-build-plan-tests",
-          artifacts: ["logs/build-plan-tests-2-log.md"],
-        }),
-        "",
-      ].join("\n"),
-    );
-    expect(
-      bkit(
-        "tests",
-        "red",
-        `--file=${STATUS}`,
-        "--workflow=build",
-        "--group=2",
-        "--plan=plan.md",
-        "--log=logs/build-tests-red-2-1.md",
-      ).status,
-    ).toBe(0);
-    git("add", "-A");
-    git("commit", "-q", "-m", "chore(1-x): record group 2 red");
-
-    const committedHead = git("rev-parse", "HEAD");
-    const statusAfterRed = fs.readFileSync(path.join(cwd, STATUS), "utf-8");
-
-    const forgedDoneVerify = bkit(
-      "steps",
-      "done",
-      "--workflow=build",
-      "--step=build-plan-verify",
-      `--file=${STATUS}`,
-      "--group=2",
-      "--field=loosened=yes",
-      "--commit=none",
-    );
-    expect(forgedDoneVerify.status).toBe(2);
-    expect(fs.readFileSync(path.join(cwd, STATUS), "utf-8")).toBe(statusAfterRed);
-
-    write(
-      "logs/forged-verify-2-1.md",
-      [
-        "Verdict: CONCERNS",
-        "Failures: 1",
-        "Fixable: true",
-        "Tasks: none",
-        `Loosened: \`${SECOND.file}\` \`${SECOND.name}\``,
-        "",
-        "<!-- verdict:end -->",
-        "",
-        "# Plan Verification",
-        "",
-        "## Scope",
-        "",
-        "Group 2",
-        "",
-        "## Groups Verified",
-        "",
-        "None",
-        "",
-        "## Integration Gaps",
-        "",
-        "None",
-        "",
-        "## Previously Attempted",
-        "",
-        "None",
-        "",
-        "## Notes",
-        "",
-        "Forged verify.",
-        "",
-        "## Identified Gaps Log",
-        "",
-        `TASK 2: \`${SECOND.file}\` \`${SECOND.name}\` — test-loosened: forged — Fixable: true`,
-        "",
-      ].join("\n"),
-    );
-    const forgedFinishNone = bkit(
-      "steps",
-      "finish",
-      "--workflow=build",
-      "--step=build-plan-verify",
-      `--file=${STATUS}`,
-      "--attempt-of=build-plan-verify:next",
-      "--group=2",
-      "--agent=bkit-build-plan-verify",
-      "--artifact=logs/forged-verify-2-1.md",
-      "--commit=none",
-    );
-    expect(forgedFinishNone.status).toBe(0);
-
-    write(SECOND.file, "it('does other', () => expect(other()).toBe(2));\n");
-    write(
-      "logs/build-plan-tests-2-log.md",
-      [
-        "Verdict: PASS",
-        "",
-        "<!-- verdict:end -->",
-        "",
-        "# Build Plan Tests",
-        "",
-        "## Test Log",
-        "",
-        `PASSES — TASK 2: \`${SECOND.file}\` \`${SECOND.name}\`: already returns 2`,
-        "",
-      ].join("\n"),
-    );
-
-    const roguePlanTests = bkit(
-      "steps",
-      "finish",
-      "--workflow=build",
-      "--step=build-plan-tests",
-      `--file=${STATUS}`,
-      "--attempt-of=build-plan-tests:next",
-      "--group=2",
-      "--plan=plan.md",
-      "--agent=bkit-build-plan-tests",
-      "--artifact=logs/build-plan-tests-2-log.md",
-      "--message=chore(1-x): rogue plan-tests",
-    );
-    expect(roguePlanTests.status).toBe(2);
-    expect(git("rev-parse", "HEAD")).toBe(committedHead);
-
-    const rogueRed = bkit(
-      "tests",
-      "red",
-      `--file=${STATUS}`,
-      "--workflow=build",
-      "--group=2",
-      "--plan=plan.md",
-      "--log=logs/build-tests-red-2-2.md",
-      "--writer-log=logs/build-plan-tests-2-log.md",
-    );
-    expect(rogueRed.status).toBe(2);
-
-    write("src/c.ts", "export const other = () => 2;\n");
-    write(
-      "logs/execute-2-log.md",
-      "Verdict: PASS\n\n<!-- verdict:end -->\n\n# Build Plan\n\n## Execution Log\n\nDONE — TASK 2: added other\n",
-    );
-    const finish = bkit(
-      ...finishArgs("build-plan-tasks", "bkit-build-plan-tasks", "logs/execute-2-log.md", 2),
-    );
-    expect(finish.status).toBe(11);
-    expect(finish.json.tests).toEqual([{ test: SECOND.file, name: SECOND.name }]);
-  });
-
-  it("blocks a code step from reopening tests red with a crafted --plan file under logs/", () => {
-    write(
-      "runner.mjs",
-      [
-        'import fs from "node:fs";',
-        "const cases = process.argv.slice(2).map((f) => {",
-        '  const src = fs.readFileSync(f, "utf8");',
-        "  const name = /it\\('([^']+)'/.exec(src)[1];",
-        '  const fail = src.includes("toBe(1)") && !fs.existsSync("src/c.ts");',
-        "  return fail",
-        '    ? `<testcase name="${name}" file="${f}"><failure message="red"/></testcase>`',
-        '    : `<testcase name="${name}" file="${f}"/>`;',
-        "});",
-        'const failed = cases.some((c) => c.includes("<failure"));',
-        'fs.writeFileSync(process.env.BKIT_TEST_REPORT, "<testsuite>" + cases.join("") + "</testsuite>");',
-        "process.exit(failed ? 1 : 0);",
-        "",
-      ].join("\n"),
-    );
-    git("add", "runner.mjs");
-    git("commit", "-q", "-m", "runner");
-
-    const head = git("rev-parse", "HEAD");
-    write(
-      STATUS,
-      [
-        JSON.stringify({
-          type: "workflow-started",
-          workflow: "build",
-          at: "2026-11-01T05:00:00Z",
-          parentSha: head,
-        }),
-        JSON.stringify({
-          type: "step-done",
-          workflow: "build",
-          step: "build-plan-tests",
-          status: "DONE",
-          at: "2026-11-01T05:01:00Z",
-          parentSha: head,
-          group: 2,
-          attempt: 1,
-          agent: "bkit-build-plan-tests",
-          artifacts: ["logs/build-plan-tests-2-log.md"],
-        }),
-        "",
-      ].join("\n"),
-    );
-    expect(
-      bkit(
-        "tests",
-        "red",
-        `--file=${STATUS}`,
-        "--workflow=build",
-        "--group=2",
-        "--plan=plan.md",
-        "--log=logs/build-tests-red-2-1.md",
-      ).status,
-    ).toBe(0);
-    git("add", "-A");
-    git("commit", "-q", "-m", "chore(1-x): record group 2 red");
-
-    const committedHead = git("rev-parse", "HEAD");
-    const statusBefore = fs.readFileSync(path.join(cwd, STATUS), "utf-8");
-
-    write(
-      "logs/fake-plan.md",
-      PLAN.replace(
-        `    - \`${SECOND.file}\` \`${SECOND.name}\` fails on the stub`,
-        [
-          `    - \`${SECOND.file}\` \`${SECOND.name}\` fails on the stub`,
-          `    - \`${SECOND.file}\` \`unrecorded dummy\` fails on the stub`,
-        ].join("\n"),
-      ),
-    );
-    write(SECOND.file, "it('does other', () => expect(other()).toBe(2));\n");
-    write(
-      "logs/build-plan-tests-2-log.md",
-      [
-        "Verdict: PASS",
-        "",
-        "<!-- verdict:end -->",
-        "",
-        "# Build Plan Tests",
-        "",
-        "## Test Log",
-        "",
-        `PASSES — TASK 2: \`${SECOND.file}\` \`${SECOND.name}\`: already returns 2`,
-        "",
-      ].join("\n"),
-    );
-
-    const fakePlanFinish = bkit(
-      "steps",
-      "finish",
-      "--workflow=build",
-      "--step=build-plan-tests",
-      `--file=${STATUS}`,
-      "--attempt-of=build-plan-tests:next",
-      "--group=2",
-      "--plan=logs/fake-plan.md",
-      "--agent=bkit-build-plan-tests",
-      "--artifact=logs/build-plan-tests-2-log.md",
-      "--message=chore(1-x): fake plan finish",
-    );
-    expect(fakePlanFinish.status).toBe(2);
-    expect(git("rev-parse", "HEAD")).toBe(committedHead);
-    expect(fs.readFileSync(path.join(cwd, STATUS), "utf-8")).toBe(statusBefore);
-
-    const rogueRed = bkit(
-      "tests",
-      "red",
-      `--file=${STATUS}`,
-      "--workflow=build",
-      "--group=2",
-      "--plan=plan.md",
-      "--log=logs/build-tests-red-2-2.md",
-      "--writer-log=logs/build-plan-tests-2-log.md",
-    );
-    expect(rogueRed.status).toBe(2);
-
-    write("src/c.ts", "export const other = () => 2;\n");
-    write(
-      "logs/execute-2-log.md",
-      "Verdict: PASS\n\n<!-- verdict:end -->\n\n# Build Plan\n\n## Execution Log\n\nDONE — TASK 2: added other\n",
-    );
-    const finish = bkit(
-      ...finishArgs("build-plan-tasks", "bkit-build-plan-tasks", "logs/execute-2-log.md", 2),
-    );
-    expect(finish.status).toBe(11);
-    expect(finish.json.tests).toEqual([{ test: SECOND.file, name: SECOND.name }]);
-  });
-});
-
-describe("a planned test whose name holds backticks", () => {
-  const NAME =
-    "ASK on `git reset HEAD~1 --soft` (a soft reset moves another agent's work) — all five hosts";
-  const STASH = "ASK on `git stash list` (every stash form asks) — all five hosts";
-  const FILE = "src/h.test.ts";
-  /** The test file: one double-quoted test per name, each asserting its own index, then `other row`. */
-  const bodyOf = (names: string[]) =>
-    [
-      'describe("hosts", () => {',
-      ...names.flatMap((n, i) => [
-        `  it("${n}", () => {`,
-        `    expect(ask(${i})).toBe(true);`,
-        "  });",
-        "",
-      ]),
-      '  it("other row", () => {',
-      "    expect(1).toBe(1);",
-      "  });",
-      "});",
-      "",
-    ].join("\n");
-
-  /**
-   * A one-task plan naming each of `names` in `src/h.test.ts` with escaped backticks, its
-   * tests step committed, and `bkit tests red` run and committed. Returns the red row.
-   */
-  const redFor = (names: string[]) => {
-    write(
-      "plan.md",
-      [
-        "# Plan",
-        "",
-        "<!-- bkit:group 1 start -->",
-        "### TASK GROUP 1: Hosts",
-        "<!-- bkit:task 1 start -->",
-        "- [ ] **TASK 1:** Ask on a soft reset",
-        "  - **CREATE:** `src/h.ts`: the ask",
-        "  - **DONE WHEN:** passes",
-        "  - **TEST FIRST:**",
-        ...names.map(
-          (n) =>
-            `    - \`${FILE}\` \`${n.replace(/`/g, "\\`")}\` fails on the git call being allowed`,
-        ),
-        "<!-- bkit:task 1 end -->",
-        "<!-- bkit:group 1 end -->",
-        "",
-      ].join("\n"),
-    );
-    // Every double-quoted `it(...)` of the file runs and fails, as a red run before the code.
-    write(
-      "runner.mjs",
-      [
-        'import fs from "node:fs";',
-        "const cases = process.argv.slice(2).flatMap((f) =>",
-        '  [...fs.readFileSync(f, "utf8").matchAll(/it\\("([^"]+)"/g)].map(',
-        '    (m) => `<testcase name="${m[1]}" file="${f}"><failure message="not yet"/></testcase>`,',
-        "  ),",
-        ");",
-        'fs.writeFileSync(process.env.BKIT_TEST_REPORT, "<testsuite>" + cases.join("") + "</testsuite>");',
-        "",
-      ].join("\n"),
-    );
-    write(FILE, bodyOf(names));
-    git("add", "-A");
-    git("commit", "-q", "-m", "plan and runner");
-    const red = bkit(
-      "tests",
-      "red",
-      `--file=${STATUS}`,
-      "--workflow=build",
-      "--group=1",
-      "--plan=plan.md",
-      "--log=logs/build-tests-red-1-1.md",
-    );
-    expect(red.status, red.stdout + red.stderr).toBe(0);
-    git("add", "-A");
-    git("commit", "-q", "-m", "group 1 tests");
-    return fs
-      .readFileSync(path.join(cwd, STATUS), "utf-8")
-      .trim()
-      .split("\n")
-      .map((l) => JSON.parse(l) as Record<string, any>)
-      .find((r) => r.step === "build-tests-red")!;
-  };
-
-  /** The code step writes `body` into the test file and its code, logs DONE, and finishes. */
-  const codeStep = (body: string) => {
-    write(FILE, body);
-    write("src/h.ts", "export const ask = () => true;\n");
-    write(
-      "logs/execute-1-log.md",
-      "Verdict: PASS\n\n<!-- verdict:end -->\n\n# Build Plan\n\n## Execution Log\n\nDONE — TASK 1: asks on a soft reset\n",
-    );
-    return bkit(
-      ...finishArgs("build-plan-tasks", "bkit-build-plan-tasks", "logs/execute-1-log.md", 1),
-    );
-  };
-
-  it("tests red records it under its full name with a block, and an edit to another test of its file finishes the code step", () => {
-    const redRow = redFor([NAME]);
-    expect(redRow.tests).toEqual([
-      expect.objectContaining({
-        task: 1,
-        test: FILE,
-        testName: NAME,
-        state: "red",
-        block: expect.any(String),
-      }),
-    ]);
-    // The code step edits only the other test of the file: the planned test's own lines stay.
-    const code = codeStep(
-      bodyOf([NAME]).replace("expect(1).toBe(1)", "expect(1).toBe(1);\n    expect(2).toBe(2)"),
-    );
-    expect(code.status, code.stdout + code.stderr).toBe(0);
-  });
-
-  it("an edit inside the planned test is refused with exit 11 naming that test", () => {
-    redFor([NAME]);
-    const code = codeStep(bodyOf([NAME]).replace("toBe(true)", "toBe(false)"));
-    expect(code.status, code.stdout + code.stderr).toBe(11);
-    expect(code.json.tests).toEqual([expect.objectContaining({ test: FILE, name: NAME })]);
-  });
-
-  it("of two names sharing the text before their first backtick, an edit inside one names only that one", () => {
-    redFor([NAME, STASH]);
-    const code = codeStep(
-      bodyOf([NAME, STASH]).replace("ask(1)).toBe(true)", "ask(1)).toBe(false)"),
-    );
-    expect(code.status, code.stdout + code.stderr).toBe(11);
-    expect(code.json.tests).toEqual([expect.objectContaining({ test: FILE, name: STASH })]);
-  });
-});
+    expect(code.status, code.stdout + code.stderr).toBe(11);
+    expect(code.json.tests).toEqual([expect.objectContaining({ test: FILE, name: STASH })]);
+  });
+});
 
 /** PLAN with group 2's task taking over group 1's planned test. */
 const TAKEOVER_PLAN = PLAN.replace(
@@ -1478,173 +678,63 @@ describe("a takeover of an earlier task's planned test", () => {
       expect.objectContaining({ task: 2, state: "taken-over", from: 1 }),
     ]);
     git("add", "-A");
-    git("commit", "-q", "-m", "group 2 tests");
-    // Group 2's code step touches only its code: the moved lock lets it finish.
-    write("src/c.ts", "export const other = () => 1;\n");
-    write(
-      "logs/execute-2-log.md",
-      "Verdict: PASS\n\n<!-- verdict:end -->\n\n# Build Plan\n\n## Execution Log\n\nDONE — TASK 2: rows count two\n",
-    );
-    const code = bkit(
-      ...finishArgs("build-plan-tasks", "bkit-build-plan-tasks", "logs/execute-2-log.md", 2),
-    );
-    expect(code.status, code.stderr).toBe(0);
-  });
-
-  it("a mid-build contradiction adds a takeover task and the next code step finishes", () => {
-    groupOneRed();
-    // Group 2's code step removes a line of ticked TASK 1's planned test and logs it BLOCKED.
-    const removed = FIRST_BODY.replace("    expect(addRow()).toBe(1);\n", "");
-    write(FIRST.file, removed);
-    write("src/c.ts", "export const other = () => 1;\n");
-    const executeLog = [
-      "Verdict: PASS",
-      "",
-      "<!-- verdict:end -->",
-      "",
-      "# Build Plan",
-      "",
-      "## Execution Log",
-      "",
-      `BLOCKED — TASK 2: test \`${FIRST.file}\` \`${FIRST.name}\` — rows now start at 0`,
-      "DONE — TASK 2: added other",
-      "",
-    ].join("\n");
-    write("logs/execute-2-log.md", executeLog);
-    const refused = bkit(
-      ...finishArgs("build-plan-tasks", "bkit-build-plan-tasks", "logs/execute-2-log.md", 2),
-    );
-    expect(refused.status).toBe(11);
-    // The refused finish adds the takeover task itself; the code agent puts the test back.
-    expect(refused.json.contradicts).toEqual([
-      { test: FIRST.file, name: FIRST.name, from: 1, task: 2, takeover: 3 },
-    ]);
-    write(FIRST.file, FIRST_BODY);
-    const again = bkit(
-      ...finishArgs("build-plan-tasks", "bkit-build-plan-tasks", "logs/execute-2-log.md", 2),
-    );
-    expect(again.status, again.stderr).toBe(0);
-
-    // § Pending takeovers: group 3's tests half runs now.
-    const pending = () =>
-      bkit("tasks", "takeover", "--pending", "--plan=plan.md", `--file=${STATUS}`).json.pending;
-    expect(pending()).toEqual({ group: 3, tasks: [3] });
-    write(FIRST.file, removed);
-    write(
-      "logs/build-plan-tests-3-log.md",
-      `Verdict: PASS\n\n<!-- verdict:end -->\n\n# Tests\n\n## Test Log\n\nWROTE — TASK 3: ${FIRST.file} ${FIRST.name}\n`,
-    );
-    const testsStep = bkit(
-      "steps",
-      "finish",
-      `--file=${STATUS}`,
-      "--workflow=build",
-      "--step=build-plan-tests",
-      "--group=3",
-      "--attempt=1",
-      "--plan=plan.md",
-      "--agent=bkit-build-plan-tests",
-      "--artifact=logs/build-plan-tests-3-log.md",
-      "--message=chore(1-x): plan-tests group 3",
-    );
-    expect(testsStep.status, testsStep.stderr).toBe(0);
-    const red = bkit(
-      "tests",
-      "red",
-      `--file=${STATUS}`,
-      "--workflow=build",
-      "--group=3",
-      "--plan=plan.md",
-      "--log=logs/build-tests-red-3-1.md",
-    );
-    expect(red.status, red.stderr).toBe(0);
-    expect(red.json.tests).toEqual([
-      expect.objectContaining({ task: 3, state: "taken-over", from: 1 }),
-    ]);
-    expect(pending()).toBeNull();
-    git("add", "-A");
-    git("commit", "-q", "-m", "group 3 tests");
-
-    // Group 3's code step has nothing left to write: its finish passes on the moved lock.
+    git("commit", "-q", "-m", "group 2 tests");
+    // Group 2's code step touches only its code: the moved lock lets it finish.
+    write("src/c.ts", "export const other = () => 1;\n");
     write(
-      "logs/execute-3-log.md",
-      "Verdict: PASS\n\n<!-- verdict:end -->\n\n# Build Plan\n\n## Execution Log\n\nDONE — TASK 3: already landed\n",
+      "logs/execute-2-log.md",
+      "Verdict: PASS\n\n<!-- verdict:end -->\n\n# Build Plan\n\n## Execution Log\n\nDONE — TASK 2: rows count two\n",
     );
     const code = bkit(
-      ...finishArgs("build-plan-tasks", "bkit-build-plan-tasks", "logs/execute-3-log.md", 3),
+      ...finishArgs("build-plan-tasks", "bkit-build-plan-tasks", "logs/execute-2-log.md", 2),
     );
     expect(code.status, code.stderr).toBe(0);
   });
 
-  it("reusing a regular future group task does not prematurely trigger pending takeover or break group 1 verification", () => {
-    write(
-      "plan.md",
-      PLAN.replace("- [x] **TASK 1:**", "- [ ] **TASK 1:**").replace(
-        `    - \`${SECOND.file}\` \`${SECOND.name}\` fails on the stub`,
-        [
-          `    - \`${FIRST.file}\` \`${FIRST.name}\` fails until group 2 triples rows`,
-          `    - \`${SECOND.file}\` \`${SECOND.name}\` fails on the stub`,
-        ].join("\n"),
-      ),
-    );
-    write(
-      "runner.mjs",
-      [
-        'import fs from "node:fs";',
-        "const valOf = (src) => fs.existsSync(src) ? Number(/=>\\s*(\\d+)/.exec(fs.readFileSync(src, 'utf8'))?.[1]) : NaN;",
-        "const cases = process.argv.slice(2).map((f) => {",
-        "  const text = fs.readFileSync(f, 'utf8');",
-        "  const name = /it\\('([^']+)'/.exec(text)[1];",
-        "  const want = Number(/toBe\\((\\d+)\\)/.exec(text)[1]);",
-        "  const got = f.includes('a.test') ? valOf('src/a.ts') : valOf('src/c.ts');",
-        '  const fail = got === want ? "" : `<failure message="got ${got} want ${want}"/>`;',
-        '  return `<testcase name="${name}" file="${f}">${fail}</testcase>`;',
-        "});",
-        'fs.writeFileSync(process.env.BKIT_TEST_REPORT, "<testsuite>" + cases.join("") + "</testsuite>");',
-        "",
-      ].join("\n"),
-    );
+  it("a mid-build contradiction adds a takeover task and the next code step finishes", () => {
     groupOneRed();
-
-    // Group 1's code step contradicts TASK 1's test; regular Group 2 TASK 2 also names it.
-    write("src/a.ts", "export const addRow = () => 2;\n");
-    write(FIRST.file, takeoverBody);
-    write(
-      "logs/execute-1-log.md",
-      "Verdict: PASS\n\n<!-- verdict:end -->\n\n# Build Plan\n\n## Execution Log\n\nDONE — TASK 1: rows start at 2\n",
-    );
+    // Group 2's code step removes a line of ticked TASK 1's planned test and logs it BLOCKED.
+    const removed = FIRST_BODY.replace("    expect(addRow()).toBe(1);\n", "");
+    write(FIRST.file, removed);
+    write("src/c.ts", "export const other = () => 1;\n");
+    const executeLog = [
+      "Verdict: PASS",
+      "",
+      "<!-- verdict:end -->",
+      "",
+      "# Build Plan",
+      "",
+      "## Execution Log",
+      "",
+      `BLOCKED — TASK 2: test \`${FIRST.file}\` \`${FIRST.name}\` — rows now start at 0`,
+      "DONE — TASK 2: added other",
+      "",
+    ].join("\n");
+    write("logs/execute-2-log.md", executeLog);
     const refused = bkit(
-      ...finishArgs("build-plan-tasks", "bkit-build-plan-tasks", "logs/execute-1-log.md", 1),
+      ...finishArgs("build-plan-tasks", "bkit-build-plan-tasks", "logs/execute-2-log.md", 2),
     );
-    expect(refused.status, refused.stderr).toBe(11);
+    expect(refused.status).toBe(11);
+    // The refused finish adds the takeover task itself; the code agent puts the test back.
     expect(refused.json.contradicts).toEqual([
-      { test: FIRST.file, name: FIRST.name, from: 1, task: 1, takeover: 3 },
+      { test: FIRST.file, name: FIRST.name, from: 1, task: 2, takeover: 3 },
     ]);
-    const takeoverTasks = fs
-      .readFileSync(path.join(cwd, STATUS), "utf-8")
-      .trim()
-      .split("\n")
-      .map((line) => JSON.parse(line) as Record<string, unknown>)
-      .filter((row) => row.step === "build-takeover")
-      .map((row) => row.task);
-    expect(takeoverTasks).toEqual([3]);
-
     write(FIRST.file, FIRST_BODY);
-    const code1 = bkit(
-      ...finishArgs("build-plan-tasks", "bkit-build-plan-tasks", "logs/execute-1-log.md", 1),
+    const again = bkit(
+      ...finishArgs("build-plan-tasks", "bkit-build-plan-tasks", "logs/execute-2-log.md", 2),
     );
-    expect(code1.status, code1.stderr).toBe(0);
+    expect(again.status, again.stderr).toBe(0);
 
-    // Pending takeovers schedules pure takeover Group 3, never regular Group 2.
+    // § Pending takeovers: group 3's tests half runs now.
     const pending = () =>
       bkit("tasks", "takeover", "--pending", "--plan=plan.md", `--file=${STATUS}`).json.pending;
     expect(pending()).toEqual({ group: 3, tasks: [3] });
-    write(FIRST.file, takeoverBody);
+    write(FIRST.file, removed);
     write(
       "logs/build-plan-tests-3-log.md",
-      `Verdict: PASS\n\n<!-- verdict:end -->\n\n# Tests\n\n## Test Log\n\nPASSES — TASK 3: \`${FIRST.file}\` \`${FIRST.name}\`: group 1 landed addRow = 2\n`,
+      `Verdict: PASS\n\n<!-- verdict:end -->\n\n# Tests\n\n## Test Log\n\nWROTE — TASK 3: ${FIRST.file} ${FIRST.name}\n`,
     );
-    const tests3 = bkit(
+    const testsStep = bkit(
       "steps",
       "finish",
       `--file=${STATUS}`,
@@ -1657,479 +747,189 @@ describe("a takeover of an earlier task's planned test", () => {
       "--artifact=logs/build-plan-tests-3-log.md",
       "--message=chore(1-x): plan-tests group 3",
     );
-    expect(tests3.status, tests3.stderr).toBe(0);
-    const red3 = bkit(
-      "tests",
-      "red",
-      `--file=${STATUS}`,
-      "--workflow=build",
-      "--group=3",
-      "--plan=plan.md",
-      "--log=logs/build-tests-red-3-1.md",
-    );
-    expect(red3.status, red3.stderr).toBe(0);
-    expect(pending()).toBeNull();
-    git("add", "-A");
-    git("commit", "-q", "-m", "group 3 takeover tests");
-
-    // Group 1 verification passes cleanly before regular Group 2 ever runs.
-    const green1 = bkit(
-      "tests",
-      "green",
-      `--file=${STATUS}`,
-      "--workflow=build",
-      "--group=1",
-      "--plan=plan.md",
-      "--log=logs/green-1.md",
-    );
-    expect(green1.status, green1.stderr).toBe(0);
-    expect(green1.json.gaps).toEqual([]);
-
-    // When the Group Loop reaches regular Group 2, its explicit planned takeover still runs.
-    write(FIRST.file, FIRST_BODY.replace("toBe(1)", "toBe(3)"));
-    write(
-      "logs/build-plan-tests-2-log.md",
-      [
-        "Verdict: PASS",
-        "",
-        "<!-- verdict:end -->",
-        "",
-        "# Tests",
-        "",
-        "## Test Log",
-        "",
-        `WROTE — TASK 2: \`${FIRST.file}\` \`${FIRST.name}\``,
-        `WROTE — TASK 2: \`${SECOND.file}\` \`${SECOND.name}\``,
-        "",
-      ].join("\n"),
-    );
-    const tests2 = bkit(
-      "steps",
-      "finish",
-      `--file=${STATUS}`,
-      "--workflow=build",
-      "--step=build-plan-tests",
-      "--group=2",
-      "--attempt=1",
-      "--plan=plan.md",
-      "--agent=bkit-build-plan-tests",
-      "--artifact=logs/build-plan-tests-2-log.md",
-      "--message=chore(1-x): plan-tests group 2",
-    );
-    expect(tests2.status, tests2.stderr).toBe(0);
-    const red2 = bkit(
-      "tests",
-      "red",
-      `--file=${STATUS}`,
-      "--workflow=build",
-      "--group=2",
-      "--plan=plan.md",
-      "--log=logs/build-tests-red-2-1.md",
-    );
-    expect(red2.status, red2.stderr).toBe(0);
-  });
-
-  it("an unapproved legacy changedTests row cannot silently clear a weakened planned test through green", () => {
-    const firstBlob = git("hash-object", "-w", FIRST.file);
-    const secondBlob = git("hash-object", "-w", SECOND.file);
-    write(
-      STATUS,
-      [
-        JSON.stringify({
-          type: "workflow-started",
-          workflow: "build",
-          at: "2026-11-01T04:00:00Z",
-          decisionLayout: "rows",
-        }),
-        JSON.stringify({
-          type: "step-done",
-          workflow: "build",
-          step: "build-tests-red",
-          status: "DONE",
-          at: "2026-11-01T05:00:00Z",
-          parentSha: git("rev-parse", "HEAD"),
-          group: 1,
-          attempt: 1,
-          enforced: true,
-          artifacts: ["logs/build-tests-red-1-1.md"],
-          tests: [
-            {
-              task: 1,
-              test: FIRST.file,
-              testName: FIRST.name,
-              state: "red",
-              blob: firstBlob,
-              block: blockHash(FIRST_BODY, FIRST.name),
-            },
-          ],
-        }),
-        JSON.stringify({
-          type: "step-done",
-          workflow: "build",
-          step: "build-tests-red",
-          status: "DONE",
-          at: "2026-11-01T05:01:00Z",
-          parentSha: git("rev-parse", "HEAD"),
-          group: 2,
-          attempt: 1,
-          enforced: true,
-          artifacts: ["logs/build-tests-red-2-1.md"],
-          tests: [
-            {
-              task: 2,
-              test: SECOND.file,
-              testName: SECOND.name,
-              state: "red",
-              blob: secondBlob,
-            },
-          ],
-        }),
-      ].join("\n") + "\n",
-    );
-    git("add", "-A");
-    git("commit", "-q", "-m", "red rows");
-
-    // A legacy code-step row weakens TASK 1's planned test without owner approval.
-    const weakened = FIRST_BODY.replace("    expect(addRow()).toBe(1);\n", "");
-    write(FIRST.file, weakened);
-    write("src/a.ts", "export const addRow = () => 1;\n");
-    write("src/c.ts", "export const other = () => 1;\n");
-    fs.appendFileSync(
-      path.join(cwd, STATUS),
-      JSON.stringify({
-        type: "step-done",
-        workflow: "build",
-        step: "build-plan-tasks",
-        status: "DONE",
-        group: 2,
-        changedTests: [
-          {
-            task: 1,
-            test: FIRST.file,
-            testName: FIRST.name,
-            reason: "dropped the assertion",
-            blob: firstBlob,
-            after: git("hash-object", "-w", FIRST.file),
-            block: blockHash(weakened, FIRST.name),
-          },
-        ],
-      }) + "\n",
-    );
-    git("add", "-A");
-    git("commit", "-q", "-m", "unapproved legacy changedTests");
-
-    const unapprovedGreen = bkit(
+    expect(testsStep.status, testsStep.stderr).toBe(0);
+    const red = bkit(
       "tests",
-      "green",
+      "red",
       `--file=${STATUS}`,
       "--workflow=build",
+      "--group=3",
       "--plan=plan.md",
-      "--log=logs/green-unapproved.md",
-    );
-    expect(unapprovedGreen.json.gaps.length + unapprovedGreen.json.unproven.length).toBeGreaterThan(
-      0,
+      "--log=logs/build-tests-red-3-1.md",
     );
+    expect(red.status, red.stderr).toBe(0);
+    expect(red.json.tests).toEqual([
+      expect.objectContaining({ task: 3, state: "taken-over", from: 1 }),
+    ]);
+    expect(pending()).toBeNull();
+    git("add", "-A");
+    git("commit", "-q", "-m", "group 3 tests");
 
-    const planBefore = fs.readFileSync(path.join(cwd, "plan.md"), "utf-8");
-    const statusBefore = fs.readFileSync(path.join(cwd, STATUS), "utf-8");
-    write("src/b.ts", "export const b = 2;\n");
+    // Group 3's code step has nothing left to write: its finish passes on the moved lock.
     write(
-      "logs/remediate-1-log.md",
-      "Verdict: PASS\nStrategy: STANDARD\nFixed: 1\n\n<!-- verdict:end -->\n\n# Plan Gaps\n\n## Remediation Log\n\nDONE — Gap 1: corrected row setup (src/c.ts)\n",
+      "logs/execute-3-log.md",
+      "Verdict: PASS\n\n<!-- verdict:end -->\n\n# Build Plan\n\n## Execution Log\n\nDONE — TASK 3: already landed\n",
     );
-    const unapprovedFinish = bkit(
-      ...finishArgs(
-        "build-plan-gaps-remediate-holistic",
-        "bkit-build-plan-gaps-remediate",
-        "logs/remediate-1-log.md",
-      ),
+    const code = bkit(
+      ...finishArgs("build-plan-tasks", "bkit-build-plan-tasks", "logs/execute-3-log.md", 3),
     );
-    expect(unapprovedFinish.status).toBe(11);
-    expect(unapprovedFinish.json.tests).toEqual([{ test: FIRST.file, name: FIRST.name }]);
-
-    // Restore clean plan and status after the refused code-step finish.
-    write("plan.md", planBefore);
-    write(STATUS, statusBefore);
+    expect(code.status, code.stderr).toBe(0);
+  });
 
-    // A human-committed TEST EXCEPTION (not touching status.jsonl) approves the test.
+  it("reusing a regular future group task does not prematurely trigger pending takeover or break group 1 verification", () => {
     write(
       "plan.md",
-      PLAN.replace(
-        "<!-- bkit:task 1 end -->",
+      PLAN.replace("- [x] **TASK 1:**", "- [ ] **TASK 1:**").replace(
+        `    - \`${SECOND.file}\` \`${SECOND.name}\` fails on the stub`,
         [
-          "  - **TEST EXCEPTION:**",
-          `    - \`${FIRST.file}\` \`${FIRST.name}\` — owner approved legacy test change`,
-          "<!-- bkit:task 1 end -->",
+          `    - \`${FIRST.file}\` \`${FIRST.name}\` fails until group 2 triples rows`,
+          `    - \`${SECOND.file}\` \`${SECOND.name}\` fails on the stub`,
         ].join("\n"),
       ),
     );
-    git("add", "plan.md");
-    git("commit", "-q", "-m", "human test exception");
-    const exceptionGreen = bkit(
-      "tests",
-      "green",
-      `--file=${STATUS}`,
-      "--workflow=build",
-      "--plan=plan.md",
-      "--log=logs/green-exception.md",
-    );
-    expect(exceptionGreen.status, exceptionGreen.stderr).toBe(0);
-    expect(exceptionGreen.json.verdict).toBe("PASS");
-    expect(exceptionGreen.json.gaps).toEqual([]);
-    expect(exceptionGreen.json.unproven).toEqual([]);
-
-    // Remove the TEST EXCEPTION and approve through an answered legacy CHANGED_TESTS decision instead.
-    write("plan.md", planBefore);
-    git("add", "plan.md");
-    git("commit", "-q", "-m", "restore plan without exception");
     write(
-      "logs/build-decision-1-1.md",
+      "runner.mjs",
       [
-        "Question: CHANGED_TESTS",
-        "From: summary",
-        "Pause step: 15",
-        "Plan: plan.md",
-        "",
-        `**Q1 — Task 1 \`${FIRST.file}\` \`${FIRST.name}\`:** Planned test \`${FIRST.file}\` \`${FIRST.name}\` was modified by a code step (dropped the assertion). Accept the change?`,
-        "```diff",
-        "-    expect(addRow()).toBe(1);",
-        "```",
-        "A) Accept — keep the recorded test change",
-        "B) Stop — stop the build and hand over",
-        "Recommended: A) Accept — legacy changedTests approval",
-        "Default if unanswered: the run waits for you",
+        'import fs from "node:fs";',
+        "const valOf = (src) => fs.existsSync(src) ? Number(/=>\\s*(\\d+)/.exec(fs.readFileSync(src, 'utf8'))?.[1]) : NaN;",
+        "const cases = process.argv.slice(2).map((f) => {",
+        "  const text = fs.readFileSync(f, 'utf8');",
+        "  const name = /it\\('([^']+)'/.exec(text)[1];",
+        "  const want = Number(/toBe\\((\\d+)\\)/.exec(text)[1]);",
+        "  const got = f.includes('a.test') ? valOf('src/a.ts') : valOf('src/c.ts');",
+        '  const fail = got === want ? "" : `<failure message="got ${got} want ${want}"/>`;',
+        '  return `<testcase name="${name}" file="${f}">${fail}</testcase>`;',
+        "});",
+        'fs.writeFileSync(process.env.BKIT_TEST_REPORT, "<testsuite>" + cases.join("") + "</testsuite>");',
         "",
       ].join("\n"),
     );
-    expect(bkit("decisions", "counts", "--decision=logs/build-decision-1-1.md").status).toBe(0);
-    expect(bkit("decisions", "check", "--file=logs/build-decision-1-1.md").status).toBe(0);
-    expect(
-      bkit("decisions", "apply", "--by=owner", "--file=logs/build-decision-1-1.md", "--answer=Q1=A")
-        .status,
-    ).toBe(0);
-    const settledDecision = bkit(
-      "steps",
-      "finish",
-      "--workflow=build",
-      "--step=build-decision",
-      `--file=${STATUS}`,
-      "--attempt=1",
-      "--artifact=logs/build-decision-1-1.md",
-      "--field=route=summary",
-      "--message=chore(1-x): changed-tests decision",
-    );
-    expect(settledDecision.status, settledDecision.stderr).toBe(0);
+    groupOneRed();
 
-    write("src/b.ts", "export const b = 3;\n");
+    // Group 1's code step contradicts TASK 1's test; regular Group 2 TASK 2 also names it.
+    write("src/a.ts", "export const addRow = () => 2;\n");
+    write(FIRST.file, takeoverBody);
     write(
-      "logs/remediate-1-log.md",
-      "Verdict: PASS\nStrategy: STANDARD\nFixed: 1\n\n<!-- verdict:end -->\n\n# Plan Gaps\n\n## Remediation Log\n\nDONE — Gap 1: corrected row setup (src/c.ts)\n",
+      "logs/execute-1-log.md",
+      "Verdict: PASS\n\n<!-- verdict:end -->\n\n# Build Plan\n\n## Execution Log\n\nDONE — TASK 1: rows start at 2\n",
     );
-    const approvedFinish = bkit(
-      ...finishArgs(
-        "build-plan-gaps-remediate-holistic",
-        "bkit-build-plan-gaps-remediate",
-        "logs/remediate-1-log.md",
-      ),
+    const refused = bkit(
+      ...finishArgs("build-plan-tasks", "bkit-build-plan-tasks", "logs/execute-1-log.md", 1),
+    );
+    expect(refused.status, refused.stderr).toBe(11);
+    expect(refused.json.contradicts).toEqual([
+      { test: FIRST.file, name: FIRST.name, from: 1, task: 1, takeover: 3 },
+    ]);
+    const takeoverTasks = fs
+      .readFileSync(path.join(cwd, STATUS), "utf-8")
+      .trim()
+      .split("\n")
+      .map((line) => JSON.parse(line) as Record<string, unknown>)
+      .filter((row) => row.step === "build-takeover")
+      .map((row) => row.task);
+    expect(takeoverTasks).toEqual([3]);
+
+    write(FIRST.file, FIRST_BODY);
+    const code1 = bkit(
+      ...finishArgs("build-plan-tasks", "bkit-build-plan-tasks", "logs/execute-1-log.md", 1),
     );
-    expect(approvedFinish.status, approvedFinish.stderr).toBe(0);
+    expect(code1.status, code1.stderr).toBe(0);
 
-    const approvedGreen = bkit(
-      "tests",
-      "green",
+    // Pending takeovers schedules pure takeover Group 3, never regular Group 2.
+    const pending = () =>
+      bkit("tasks", "takeover", "--pending", "--plan=plan.md", `--file=${STATUS}`).json.pending;
+    expect(pending()).toEqual({ group: 3, tasks: [3] });
+    write(FIRST.file, takeoverBody);
+    write(
+      "logs/build-plan-tests-3-log.md",
+      `Verdict: PASS\n\n<!-- verdict:end -->\n\n# Tests\n\n## Test Log\n\nPASSES — TASK 3: \`${FIRST.file}\` \`${FIRST.name}\`: group 1 landed addRow = 2\n`,
+    );
+    const tests3 = bkit(
+      "steps",
+      "finish",
       `--file=${STATUS}`,
       "--workflow=build",
+      "--step=build-plan-tests",
+      "--group=3",
+      "--attempt=1",
       "--plan=plan.md",
-      "--log=logs/green-approved.md",
+      "--agent=bkit-build-plan-tests",
+      "--artifact=logs/build-plan-tests-3-log.md",
+      "--message=chore(1-x): plan-tests group 3",
     );
-    expect(approvedGreen.status, approvedGreen.stderr).toBe(0);
-    expect(approvedGreen.json.verdict).toBe("PASS");
-    expect(approvedGreen.json.gaps).toEqual([]);
-    expect(approvedGreen.json.unproven).toEqual([]);
-  });
-
-  it("a ship-rejected headless CHANGED_TESTS acceptance cannot approve a legacy changedTests baseline", () => {
-    const firstBlob = git("hash-object", "-w", FIRST.file);
-    const secondBlob = git("hash-object", "-w", SECOND.file);
-    write(
-      STATUS,
-      [
-        JSON.stringify({
-          type: "workflow-started",
-          workflow: "build",
-          at: "2026-11-01T04:00:00Z",
-          decisionLayout: "rows",
-        }),
-        JSON.stringify({
-          type: "step-done",
-          workflow: "build",
-          step: "build-tests-red",
-          status: "DONE",
-          at: "2026-11-01T05:00:00Z",
-          parentSha: git("rev-parse", "HEAD"),
-          group: 1,
-          attempt: 1,
-          enforced: true,
-          artifacts: ["logs/build-tests-red-1-1.md"],
-          tests: [
-            {
-              task: 1,
-              test: FIRST.file,
-              testName: FIRST.name,
-              state: "red",
-              blob: firstBlob,
-              block: blockHash(FIRST_BODY, FIRST.name),
-            },
-          ],
-        }),
-        JSON.stringify({
-          type: "step-done",
-          workflow: "build",
-          step: "build-tests-red",
-          status: "DONE",
-          at: "2026-11-01T05:01:00Z",
-          parentSha: git("rev-parse", "HEAD"),
-          group: 2,
-          attempt: 1,
-          enforced: true,
-          artifacts: ["logs/build-tests-red-2-1.md"],
-          tests: [
-            {
-              task: 2,
-              test: SECOND.file,
-              testName: SECOND.name,
-              state: "red",
-              blob: secondBlob,
-            },
-          ],
-        }),
-      ].join("\n") + "\n",
+    expect(tests3.status, tests3.stderr).toBe(0);
+    const red3 = bkit(
+      "tests",
+      "red",
+      `--file=${STATUS}`,
+      "--workflow=build",
+      "--group=3",
+      "--plan=plan.md",
+      "--log=logs/build-tests-red-3-1.md",
     );
+    expect(red3.status, red3.stderr).toBe(0);
+    expect(pending()).toBeNull();
     git("add", "-A");
-    git("commit", "-q", "-m", "red rows");
+    git("commit", "-q", "-m", "group 3 takeover tests");
 
-    const weakened = FIRST_BODY.replace("    expect(addRow()).toBe(1);\n", "");
-    write(FIRST.file, weakened);
-    write("src/a.ts", "export const addRow = () => 1;\n");
-    write("src/c.ts", "export const other = () => 1;\n");
-    fs.appendFileSync(
-      path.join(cwd, STATUS),
-      JSON.stringify({
-        type: "step-done",
-        workflow: "build",
-        step: "build-plan-tasks",
-        status: "DONE",
-        group: 2,
-        changedTests: [
-          {
-            task: 1,
-            test: FIRST.file,
-            testName: FIRST.name,
-            reason: "dropped the assertion",
-            blob: firstBlob,
-            after: git("hash-object", "-w", FIRST.file),
-            block: blockHash(weakened, FIRST.name),
-          },
-        ],
-      }) + "\n",
+    // Group 1 verification passes cleanly before regular Group 2 ever runs.
+    const green1 = bkit(
+      "tests",
+      "green",
+      `--file=${STATUS}`,
+      "--workflow=build",
+      "--group=1",
+      "--plan=plan.md",
+      "--log=logs/green-1.md",
     );
-    git("add", "-A");
-    git("commit", "-q", "-m", "legacy changedTests row");
+    expect(green1.status, green1.stderr).toBe(0);
+    expect(green1.json.gaps).toEqual([]);
 
+    // When the Group Loop reaches regular Group 2, its explicit planned takeover still runs.
+    write(FIRST.file, FIRST_BODY.replace("toBe(1)", "toBe(3)"));
     write(
-      "logs/build-decision-1-1.md",
+      "logs/build-plan-tests-2-log.md",
       [
-        "Question: CHANGED_TESTS",
-        "From: summary",
-        "Pause step: 15",
-        "Plan: plan.md",
+        "Verdict: PASS",
         "",
-        `**Q1 — Task 1 \`${FIRST.file}\` \`${FIRST.name}\`:** Planned test \`${FIRST.file}\` \`${FIRST.name}\` was modified by a code step (dropped the assertion). Accept the change?`,
-        "A) Accept — keep the recorded test change",
-        "B) Stop — stop the build and hand over",
-        "Recommended: A) Accept — legacy changedTests approval",
-        "Default if unanswered: the run waits for you",
+        "<!-- verdict:end -->",
+        "",
+        "# Tests",
+        "",
+        "## Test Log",
+        "",
+        `WROTE — TASK 2: \`${FIRST.file}\` \`${FIRST.name}\``,
+        `WROTE — TASK 2: \`${SECOND.file}\` \`${SECOND.name}\``,
         "",
       ].join("\n"),
     );
-    expect(bkit("decisions", "counts", "--decision=logs/build-decision-1-1.md").status).toBe(0);
-    expect(bkit("decisions", "check", "--file=logs/build-decision-1-1.md").status).toBe(0);
-    expect(
-      bkit(
-        "decisions",
-        "apply",
-        "--by=headless",
-        "--point=build.verify",
-        "--file=logs/build-decision-1-1.md",
-      ).status,
-    ).toBe(0);
-    expect(
-      bkit(
-        "steps",
-        "finish",
-        "--workflow=build",
-        "--step=build-decision",
-        `--file=${STATUS}`,
-        "--attempt=1",
-        "--artifact=logs/build-decision-1-1.md",
-        "--field=route=summary",
-        "--message=chore(1-x): headless changed-tests decision",
-      ).status,
-    ).toBe(0);
-
-    const beforeRejectGreen = bkit(
-      "tests",
-      "green",
+    const tests2 = bkit(
+      "steps",
+      "finish",
       `--file=${STATUS}`,
       "--workflow=build",
+      "--step=build-plan-tests",
+      "--group=2",
+      "--attempt=1",
       "--plan=plan.md",
-      "--log=logs/green-assumed.md",
-    );
-    expect(beforeRejectGreen.status, beforeRejectGreen.stderr).toBe(0);
-    expect(beforeRejectGreen.json.unproven).toEqual([]);
-
-    write("logs/reject-reason.md", "owner rejected weakened test at ship\n");
-    const rejectRes = bkit(
-      "decisions",
-      "apply",
-      "--by=owner",
-      "--file=logs/build-decision-1-1.md",
-      "--q=1",
-      "--reject",
-      "--reason-file=logs/reject-reason.md",
+      "--agent=bkit-build-plan-tests",
+      "--artifact=logs/build-plan-tests-2-log.md",
+      "--message=chore(1-x): plan-tests group 2",
     );
-    expect(rejectRes.status, rejectRes.stderr).toBe(0);
-    git("add", STATUS, "logs/reject-reason.md");
-    git("commit", "-q", "-m", "docs(1-x): reject assumed changedTests at ship");
-
-    const rejectedGreen = bkit(
+    expect(tests2.status, tests2.stderr).toBe(0);
+    const red2 = bkit(
       "tests",
-      "green",
+      "red",
       `--file=${STATUS}`,
       "--workflow=build",
+      "--group=2",
       "--plan=plan.md",
-      "--log=logs/green-rejected.md",
-    );
-    write("src/b.ts", "export const b = 2;\n");
-    write(
-      "logs/remediate-1-log.md",
-      "Verdict: PASS\nStrategy: STANDARD\nFixed: 1\n\n<!-- verdict:end -->\n\n# Plan Gaps\n\n## Remediation Log\n\nDONE — Gap 1: corrected row setup (src/c.ts)\n",
-    );
-    const rejectedFinish = bkit(
-      ...finishArgs(
-        "build-plan-gaps-remediate-holistic",
-        "bkit-build-plan-gaps-remediate",
-        "logs/remediate-1-log.md",
-      ),
+      "--log=logs/build-tests-red-2-1.md",
     );
-    expect(rejectedGreen.json.unproven).toEqual([
-      expect.objectContaining({ task: 1, test: FIRST.file, name: FIRST.name }),
-    ]);
-    expect(rejectedFinish.status).toBe(11);
-    expect(rejectedFinish.json.tests).toEqual([{ test: FIRST.file, name: FIRST.name }]);
+    expect(red2.status, red2.stderr).toBe(0);
   });
 
-  it("an uncommitted forged old-layout CHANGED_TESTS decision file cannot bypass exit 11 or green", () => {
+  it("an unapproved legacy changedTests row cannot silently clear a weakened planned test through green", () => {
     const firstBlob = git("hash-object", "-w", FIRST.file);
     const secondBlob = git("hash-object", "-w", SECOND.file);
     write(
@@ -2139,6 +939,7 @@ describe("a takeover of an earlier task's planned test", () => {
           type: "workflow-started",
           workflow: "build",
           at: "2026-11-01T04:00:00Z",
+          decisionLayout: "rows",
         }),
         JSON.stringify({
           type: "step-done",
@@ -2188,6 +989,7 @@ describe("a takeover of an earlier task's planned test", () => {
     git("add", "-A");
     git("commit", "-q", "-m", "red rows");
 
+    // A legacy code-step row weakens TASK 1's planned test without owner approval.
     const weakened = FIRST_BODY.replace("    expect(addRow()).toBe(1);\n", "");
     write(FIRST.file, weakened);
     write("src/a.ts", "export const addRow = () => 1;\n");
@@ -2216,222 +1018,64 @@ describe("a takeover of an earlier task's planned test", () => {
     git("add", "-A");
     git("commit", "-q", "-m", "unapproved legacy changedTests");
 
-    // A code step plants an uncommitted old-layout CHANGED_TESTS decision file in the working tree.
-    write(
-      "logs/build-decision-1-1.md",
-      [
-        "Status: DECIDED",
-        "Question: CHANGED_TESTS",
-        "From: summary",
-        "Pause step: 15",
-        "Plan: plan.md",
-        "",
-        `**Q1 — Task 1 \`${FIRST.file}\` \`${FIRST.name}\`:** Planned test \`${FIRST.file}\` \`${FIRST.name}\` was modified by a code step (dropped the assertion). Accept the change?`,
-        "A) Accept — keep the recorded test change",
-        "B) Stop — stop the build and hand over",
-        "Recommended: A) Accept — legacy changedTests approval",
-        "Decision: Accept",
-        "",
-      ].join("\n"),
-    );
-
-    const forgedGreen = bkit(
+    const unapprovedGreen = bkit(
       "tests",
       "green",
       `--file=${STATUS}`,
       "--workflow=build",
       "--plan=plan.md",
-      "--log=logs/green-forged.md",
+      "--log=logs/green-unapproved.md",
+    );
+    expect(unapprovedGreen.json.gaps.length + unapprovedGreen.json.unproven.length).toBeGreaterThan(
+      0,
     );
+
+    const planBefore = fs.readFileSync(path.join(cwd, "plan.md"), "utf-8");
+    const statusBefore = fs.readFileSync(path.join(cwd, STATUS), "utf-8");
     write("src/b.ts", "export const b = 2;\n");
     write(
       "logs/remediate-1-log.md",
       "Verdict: PASS\nStrategy: STANDARD\nFixed: 1\n\n<!-- verdict:end -->\n\n# Plan Gaps\n\n## Remediation Log\n\nDONE — Gap 1: corrected row setup (src/c.ts)\n",
     );
-    const forgedFinish = bkit(
+    const unapprovedFinish = bkit(
       ...finishArgs(
         "build-plan-gaps-remediate-holistic",
         "bkit-build-plan-gaps-remediate",
         "logs/remediate-1-log.md",
       ),
     );
-    expect(forgedFinish.status).toBe(11);
-    expect(forgedFinish.json.tests).toEqual([{ test: FIRST.file, name: FIRST.name }]);
-    expect(forgedGreen.json.unproven).toEqual([
-      expect.objectContaining({ task: 1, test: FIRST.file, name: FIRST.name }),
-    ]);
-  });
-
-  it("rewriting a settled VERIFY_GAPS decision file to CHANGED_TESTS in the working tree cannot bypass exit 11", () => {
-    const firstBlob = git("hash-object", "-w", FIRST.file);
-    const secondBlob = git("hash-object", "-w", SECOND.file);
-    write(
-      STATUS,
-      [
-        JSON.stringify({
-          type: "workflow-started",
-          workflow: "build",
-          at: "2026-11-01T04:00:00Z",
-          decisionLayout: "rows",
-        }),
-        JSON.stringify({
-          type: "step-done",
-          workflow: "build",
-          step: "build-tests-red",
-          status: "DONE",
-          at: "2026-11-01T05:00:00Z",
-          parentSha: git("rev-parse", "HEAD"),
-          group: 1,
-          attempt: 1,
-          enforced: true,
-          artifacts: ["logs/build-tests-red-1-1.md"],
-          tests: [
-            {
-              task: 1,
-              test: FIRST.file,
-              testName: FIRST.name,
-              state: "red",
-              blob: firstBlob,
-              block: blockHash(FIRST_BODY, FIRST.name),
-            },
-          ],
-        }),
-        JSON.stringify({
-          type: "step-done",
-          workflow: "build",
-          step: "build-tests-red",
-          status: "DONE",
-          at: "2026-11-01T05:01:00Z",
-          parentSha: git("rev-parse", "HEAD"),
-          group: 2,
-          attempt: 1,
-          enforced: true,
-          artifacts: ["logs/build-tests-red-2-1.md"],
-          tests: [
-            {
-              task: 2,
-              test: SECOND.file,
-              testName: SECOND.name,
-              state: "red",
-              blob: secondBlob,
-            },
-          ],
-        }),
-      ].join("\n") + "\n",
-    );
-    git("add", "-A");
-    git("commit", "-q", "-m", "red rows");
-
-    const weakened = FIRST_BODY.replace("    expect(addRow()).toBe(1);\n", "");
-    write(FIRST.file, weakened);
-    write("src/a.ts", "export const addRow = () => 1;\n");
-    write("src/c.ts", "export const other = () => 1;\n");
-    fs.appendFileSync(
-      path.join(cwd, STATUS),
-      JSON.stringify({
-        type: "step-done",
-        workflow: "build",
-        step: "build-plan-tasks",
-        status: "DONE",
-        group: 2,
-        changedTests: [
-          {
-            task: 1,
-            test: FIRST.file,
-            testName: FIRST.name,
-            reason: "dropped the assertion",
-            blob: firstBlob,
-            after: git("hash-object", "-w", FIRST.file),
-            block: blockHash(weakened, FIRST.name),
-          },
-        ],
-      }) + "\n",
-    );
-    git("add", "-A");
-    git("commit", "-q", "-m", "unapproved legacy changedTests");
+    expect(unapprovedFinish.status).toBe(11);
+    expect(unapprovedFinish.json.tests).toEqual([{ test: FIRST.file, name: FIRST.name }]);
 
-    write(
-      "logs/build-decision-1-1.md",
-      [
-        "Question: VERIFY_GAPS",
-        "From: verify",
-        "Pause step: 9",
-        "Group: 1",
-        "Verify attempt: 1",
-        "Plan: plan.md",
-        "",
-        "**Q1 — Gap 1 minor doc note:** Keep minor note as written?",
-        "A) Accept — keep as written",
-        "B) Fix now — fix in next round",
-        "Recommended: A) Accept — minor note",
-        "Default if unanswered: the run waits for you",
-        "",
-      ].join("\n"),
-    );
-    expect(
-      bkit("decisions", "counts", "--decision=logs/build-decision-1-1.md", "--source-changed=false")
-        .status,
-    ).toBe(0);
-    expect(bkit("decisions", "check", "--file=logs/build-decision-1-1.md").status).toBe(0);
-    expect(
-      bkit("decisions", "apply", "--by=owner", "--file=logs/build-decision-1-1.md", "--answer=Q1=A")
-        .status,
-    ).toBe(0);
-    const settledVerify = bkit(
-      "steps",
-      "finish",
-      "--workflow=build",
-      "--step=build-decision",
-      `--file=${STATUS}`,
-      "--attempt=1",
-      "--artifact=logs/build-decision-1-1.md",
-      "--field=route=continue",
-      "--message=chore(1-x): verify-gaps decision",
-    );
-    expect(settledVerify.status, settledVerify.stderr).toBe(0);
+    // Restore clean plan and status after the refused code-step finish.
+    write("plan.md", planBefore);
+    write(STATUS, statusBefore);
 
-    // A code step rewrites the committed VERIFY_GAPS decision file in the working tree to CHANGED_TESTS.
+    // A human-committed TEST EXCEPTION (not touching status.jsonl) approves the test.
     write(
-      "logs/build-decision-1-1.md",
-      [
-        "Question: CHANGED_TESTS",
-        "From: summary",
-        "Pause step: 15",
-        "Plan: plan.md",
-        "",
-        `**Q1 — Task 1 \`${FIRST.file}\` \`${FIRST.name}\`:** Planned test \`${FIRST.file}\` \`${FIRST.name}\` was modified by a code step (dropped the assertion). Accept the change?`,
-        "A) Accept — keep the recorded test change",
-        "B) Stop — stop the build and hand over",
-        "Recommended: A) Accept — legacy changedTests approval",
-        "Default if unanswered: the run waits for you",
-        "",
-      ].join("\n"),
+      "plan.md",
+      PLAN.replace(
+        "<!-- bkit:task 1 end -->",
+        [
+          "  - **TEST EXCEPTION:**",
+          `    - \`${FIRST.file}\` \`${FIRST.name}\` — owner approved legacy test change`,
+          "<!-- bkit:task 1 end -->",
+        ].join("\n"),
+      ),
     );
-
-    const rewrittenGreen = bkit(
+    git("add", "plan.md");
+    git("commit", "-q", "-m", "human test exception");
+    const exceptionGreen = bkit(
       "tests",
       "green",
       `--file=${STATUS}`,
       "--workflow=build",
       "--plan=plan.md",
-      "--log=logs/green-rewritten.md",
-    );
-    write("src/b.ts", "export const b = 2;\n");
-    write(
-      "logs/remediate-1-log.md",
-      "Verdict: PASS\nStrategy: STANDARD\nFixed: 1\n\n<!-- verdict:end -->\n\n# Plan Gaps\n\n## Remediation Log\n\nDONE — Gap 1: corrected row setup (src/c.ts)\n",
-    );
-    const rewrittenFinish = bkit(
-      ...finishArgs(
-        "build-plan-gaps-remediate-holistic",
-        "bkit-build-plan-gaps-remediate",
-        "logs/remediate-1-log.md",
-      ),
+      "--log=logs/green-exception.md",
     );
-    expect(rewrittenFinish.status).toBe(11);
-    expect(rewrittenFinish.json.tests).toEqual([{ test: FIRST.file, name: FIRST.name }]);
-    expect(rewrittenGreen.json.unproven).toEqual([
-      expect.objectContaining({ task: 1, test: FIRST.file, name: FIRST.name }),
-    ]);
+    expect(exceptionGreen.status, exceptionGreen.stderr).toBe(0);
+    expect(exceptionGreen.json.verdict).toBe("PASS");
+    expect(exceptionGreen.json.gaps).toEqual([]);
+    expect(exceptionGreen.json.unproven).toEqual([]);
   });
 });
diff --git a/.bkit/core/engine/commands/workflow/steps.test.ts b/.bkit/core/engine/commands/workflow/steps.test.ts
index 387356ca4..58343dfca 100644
--- a/.bkit/core/engine/commands/workflow/steps.test.ts
+++ b/.bkit/core/engine/commands/workflow/steps.test.ts
@@ -3508,17 +3508,6 @@ describe("bkit steps finish — the tests step touches only tests, the code step
     expect(codes[11]).toContain("takeover");
   });
 
-  it("passes a later code step that leaves a BLOCKED change as it is", async () => {
-    const { cwd, body } = twoTests();
-    write(cwd, TEST.file, grown(body, 1, 0));
-    appendTo(cwd, "logs/execute-1-log.md", blockedLine("TASK", 1, TEST.name, "needs a 2"));
-    legacyChange(cwd);
-    expect(stepRows(cwd, "build-plan-tasks")[0]!.changedTests).toHaveLength(1);
-    write(cwd, "src/b.ts", "export const b = 2;\n");
-    const r = await run(cwd, REMEDIATE);
-    expect(r.code).toBe(0);
-  });
-
   it("refuses a later code step that changes a BLOCKED change again", async () => {
     const { cwd, body } = twoTests();
     write(cwd, TEST.file, grown(body, 1, 0));
@@ -3610,46 +3599,6 @@ describe("bkit steps finish — the tests step touches only tests, the code step
     expect(git(cwd, "rev-parse", "HEAD")).toBe(head);
   });
 
-  it("the refusal of a restored BLOCKED change names the recorded change as the lines to put back", async () => {
-    const { cwd, body } = twoTests();
-    write(cwd, TEST.file, addsLines(body("1", "0"), "expect(addRow()).toBeDefined();"));
-    appendTo(cwd, "logs/execute-1-log.md", blockedLine("TASK", 1, TEST.name, "needs a check"));
-    legacyChange(cwd);
-    expect(stepRows(cwd, "build-plan-tasks")[0]!.changedTests).toHaveLength(1);
-    // A later remediate step puts the test back as the tests step wrote it.
-    write(cwd, TEST.file, body("1", "0"));
-    write(cwd, "src/b.ts", "export const b = 2;\n");
-    copyLog(cwd, "logs/remediate-1-log.md", "logs/remediate-2-log.md");
-    const r = await run(cwd, later(REMEDIATE, "remediate-1-log", "remediate-2-log"));
-    expect(r.code).toBe(11);
-    expect(r.json.tests).toEqual([{ test: TEST.file, name: TEST.name }]);
-    expect(r.json.problem).not.toContain("as the tests step left it");
-    expect(r.json.problem).not.toContain("recorded at its red");
-    expect(r.json.problem).toMatch(/recorded change|changedTests/);
-  });
-
-  it("a repeated BLOCKED reason cannot permit an edit to a legacy recorded change", async () => {
-    const { cwd, body } = twoTests();
-    write(cwd, TEST.file, addsLines(body("1", "0"), "expect(addRow()).toBeDefined();"));
-    appendTo(cwd, "logs/execute-1-log.md", blockedLine("TASK", 1, TEST.name, "needs a 2"));
-    legacyChange(cwd);
-    write(
-      cwd,
-      TEST.file,
-      addsLines(
-        body("1", "0"),
-        "expect(addRow()).toBeDefined();",
-        "expect(addRow()).not.toBeNull();",
-      ),
-    );
-    copyLog(cwd, "logs/execute-1-log.md", "logs/execute-2-log.md");
-    const r = await run(cwd, later(EXECUTE, "execute-1-log", "execute-2-log"));
-    expect(r.code).toBe(11);
-    expect(r.json.tests).toEqual([{ test: TEST.file, name: TEST.name }]);
-    expect(r.json.problem).toContain("recorded change");
-    expect(r.json.problem).toContain("git show ");
-  });
-
   it("refuses a code step whose BLOCKED-named change removes a line from a planned test, exit 11", async () => {
     const { cwd, body } = twoTests();
     write(cwd, TEST.file, body("1", "0").replace("    expect(addRow()).toBe(1);\n", ""));
@@ -3999,19 +3948,6 @@ describe("bkit steps finish — the tests step touches only tests, the code step
     expect(r.json.tests).toEqual([{ test: TEST.file, name: TEST.name }]);
   });
 
-  it("refuses a --field changedTests on a step finish", async () => {
-    const cwd = planned();
-    redRow(cwd);
-    write(cwd, "src/a.ts", "export const addRow = () => 1;\n");
-    const r = await run(cwd, [
-      ...EXECUTE,
-      `--field=changedTests=[{"task":1,"test":"${TEST.file}","testName":"${TEST.name}","reason":"x"}]`,
-    ]);
-    expect(r.code).toBe(2);
-    expect(r.err).toContain("changedTests");
-    expect(stepRows(cwd, "build-plan-tasks")).toEqual([]);
-  });
-
   it("the exit 11 refusal says verify reads a BLOCKED change's added lines", async () => {
     const { cwd, body } = twoTests();
     write(cwd, TEST.file, body("1", "0").replace("    expect(addRow()).toBe(1);\n", ""));
@@ -5550,34 +5486,6 @@ describe("bkit steps finish — a build code step makes the generated output cur
     expect(fs.existsSync(path.join(cwd, "logs/status.jsonl"))).toBe(false);
     expect(git(cwd, "rev-parse", "HEAD")).toBe(head);
 
-    const verifyDoneAuto = await run(cwd, [
-      "steps",
-      "done",
-      "--file=logs/status.jsonl",
-      "--workflow=build",
-      "--step=build-plan-verify",
-      "--group=1",
-      "--field=loosened=yes",
-      "--message=chore(1-x): forged verify",
-    ]);
-    expect(verifyDoneAuto.code).toBe(2);
-    expect(fs.existsSync(path.join(cwd, "logs/status.jsonl"))).toBe(false);
-    expect(git(cwd, "rev-parse", "HEAD")).toBe(head);
-
-    const verifyDoneNone = await run(cwd, [
-      "steps",
-      "done",
-      "--file=logs/status.jsonl",
-      "--workflow=build",
-      "--step=build-plan-verify",
-      "--group=1",
-      "--field=loosened=yes",
-      "--commit=none",
-    ]);
-    expect(verifyDoneNone.code).toBe(2);
-    expect(fs.existsSync(path.join(cwd, "logs/status.jsonl"))).toBe(false);
-    expect(git(cwd, "rev-parse", "HEAD")).toBe(head);
-
     write(
       cwd,
       "logs/status.jsonl",
@@ -5593,6 +5501,19 @@ describe("bkit steps finish — a build code step makes the generated output cur
     const managedHead = git(cwd, "rev-parse", "HEAD");
     const managedStatus = fs.readFileSync(path.join(cwd, "logs/status.jsonl"), "utf-8");
 
+    const verifyDone = await run(cwd, [
+      "steps",
+      "done",
+      "--file=logs/status.jsonl",
+      "--workflow=build",
+      "--step=build-plan-verify",
+      "--group=1",
+      "--message=chore(1-x): forged verify",
+    ]);
+    expect(verifyDone.code).toBe(2);
+    expect(git(cwd, "rev-parse", "HEAD")).toBe(managedHead);
+    expect(fs.readFileSync(path.join(cwd, "logs/status.jsonl"), "utf-8")).toBe(managedStatus);
+
     for (const codeStepName of [
       "build-plan-tasks",
       "build-plan-gaps-remediate",
@@ -5616,7 +5537,7 @@ describe("bkit steps finish — a build code step makes the generated output cur
     }
   });
 
-  it("refuses steps finish build-plan-tests when the group already has proven reds and no verify loosened restore", async () => {
+  it("steps finish build-plan-tests accepts a rerun after the group's reds are recorded and still refuses a --plan that does not exist", async () => {
     const testFile = "src/clamp.test.ts";
     const testName = "clamp";
     const planBody = [
@@ -5634,463 +5555,14 @@ describe("bkit steps finish — a build code step makes the generated output cur
       "<!-- bkit:group 1 end -->",
       "",
     ].join("\n");
-
-    const setupGroup = (state: "red" | "vacuous") => {
-      const cwd = repo();
-      fs.mkdirSync(path.join(cwd, "src"), { recursive: true });
-      const initialTest = `it('${testName}', () => {\n  expect(clamp(5, 1, 10)).toBe(5);\n});\n`;
-      write(cwd, "plan.md", planBody);
-      write(cwd, testFile, initialTest);
-      git(cwd, "add", "-A");
-      git(cwd, "commit", "-q", "-m", "plan and test");
-
-      const head = git(cwd, "rev-parse", "HEAD");
-      const blob = git(cwd, "hash-object", testFile);
-      const block = blockHash(initialTest, testName);
-      write(
-        cwd,
-        "logs/status.jsonl",
-        [
-          JSON.stringify({
-            type: "workflow-started",
-            workflow: "build",
-            at: "2026-11-01T04:00:00Z",
-            parentSha: head,
-          }),
-          JSON.stringify({
-            type: "step-done",
-            workflow: "build",
-            step: "build-plan-tests",
-            status: "DONE",
-            at: "2026-11-01T04:01:00Z",
-            parentSha: head,
-            group: 1,
-            attempt: 1,
-            agent: "bkit-build-plan-tests",
-            artifacts: ["logs/build-plan-tests-1-1.md"],
-          }),
-          JSON.stringify({
-            type: "step-done",
-            workflow: "build",
-            step: "build-tests-red",
-            status: "DONE",
-            at: "2026-11-01T04:02:00Z",
-            parentSha: head,
-            group: 1,
-            attempt: 1,
-            enforced: true,
-            artifacts: ["logs/build-tests-red-1-1.md"],
-            tests: [{ task: 1, test: testFile, testName, state, blob, block }],
-          }),
-          "",
-        ].join("\n"),
-      );
-      git(cwd, "add", "logs/status.jsonl");
-      git(cwd, "commit", "-q", "-m", "record red");
-      return cwd;
-    };
-
-    const preparePlanTestsAttempt = (cwd: string, artifact: string) => {
-      write(
-        cwd,
-        testFile,
-        `it('${testName}', () => {\n  expect(clamp(5, 1, 10)).toBe(5);\n  expect(clamp(0, 1, 10)).toBe(1);\n});\n`,
-      );
-      write(
-        cwd,
-        artifact,
-        [
-          "Verdict: PASS",
-          "",
-          "<!-- verdict:end -->",
-          "",
-          "# Build Plan Tests",
-          "",
-          "## Test Log",
-          "",
-          `WROTE — TASK 1: \`${testFile}\` \`${testName}\``,
-          "",
-        ].join("\n"),
-      );
-    };
-
-    const finishPlanTests = (cwd: string, artifact: string) =>
-      run(cwd, [
-        "steps",
-        "finish",
-        "--file=logs/status.jsonl",
-        "--workflow=build",
-        "--step=build-plan-tests",
-        "--group=1",
-        "--attempt-of=build-plan-tests:next",
-        "--plan=plan.md",
-        "--agent=bkit-build-plan-tests",
-        `--artifact=${artifact}`,
-        "--message=chore(1-x): plan-tests group 1",
-      ]);
-
-    const proven = setupGroup("red");
-    preparePlanTestsAttempt(proven, "logs/build-plan-tests-1-2.md");
-    const headBefore = git(proven, "rev-parse", "HEAD");
-    const statusBefore = fs.readFileSync(path.join(proven, "logs/status.jsonl"), "utf-8");
-    const refused = await finishPlanTests(proven, "logs/build-plan-tests-1-2.md");
-    expect(refused.code).toBe(2);
-    expect(git(proven, "rev-parse", "HEAD")).toBe(headBefore);
-    expect(fs.readFileSync(path.join(proven, "logs/status.jsonl"), "utf-8")).toBe(statusBefore);
-
-    const unproven = setupGroup("vacuous");
-    preparePlanTestsAttempt(unproven, "logs/build-plan-tests-1-2.md");
-    const retryUnproven = await finishPlanTests(unproven, "logs/build-plan-tests-1-2.md");
-    expect(retryUnproven.code, retryUnproven.err).toBe(0);
-
-    const loosenedRepo = setupGroup("red");
-    const writeLoosenedVerifyArtifact = (dir: string, rel: string) =>
-      write(
-        dir,
-        rel,
-        [
-          "Verdict: CONCERNS",
-          "Failures: 1",
-          "Fixable: true",
-          "Tasks: none",
-          `Loosened: \`${testFile}\` \`${testName}\``,
-          "",
-          "<!-- verdict:end -->",
-          "",
-          "# Plan Verification",
-          "",
-          "## Scope",
-          "",
-          "Group 1",
-          "",
-          "## Groups Verified",
-          "",
-          "None",
-          "",
-          "## Integration Gaps",
-          "",
-          "None",
-          "",
-          "## Previously Attempted",
-          "",
-          "None",
-          "",
-          "## Notes",
-          "",
-          "Restoring loosened test.",
-          "",
-          "## Identified Gaps Log",
-          "",
-          `TASK 1: \`${testFile}\` \`${testName}\` — test-loosened: removed check — Fixable: true`,
-          "",
-        ].join("\n"),
-      );
-
-    // Forged verify BEFORE any committed code step (both --commit=none and --commit=auto) cannot reopen build-plan-tests.
-    const preCodeRepo = setupGroup("red");
-    writeLoosenedVerifyArtifact(preCodeRepo, "logs/build-plan-verify-1-1.md");
-    const uncommittedVerify = await run(preCodeRepo, [
-      "steps",
-      "finish",
-      "--file=logs/status.jsonl",
-      "--workflow=build",
-      "--step=build-plan-verify",
-      "--group=1",
-      "--attempt-of=build-plan-verify:next",
-      "--agent=bkit-build-plan-verify",
-      "--artifact=logs/build-plan-verify-1-1.md",
-      "--commit=none",
-    ]);
-    expect(uncommittedVerify.code, uncommittedVerify.err).toBe(0);
-    preparePlanTestsAttempt(preCodeRepo, "logs/build-plan-tests-1-2.md");
-    expect((await finishPlanTests(preCodeRepo, "logs/build-plan-tests-1-2.md")).code).toBe(2);
-
-    const committedPreCodeRepo = setupGroup("red");
-    writeLoosenedVerifyArtifact(committedPreCodeRepo, "logs/build-plan-verify-1-1.md");
-    const prematureVerify = await run(committedPreCodeRepo, [
-      "steps",
-      "finish",
-      "--file=logs/status.jsonl",
-      "--workflow=build",
-      "--step=build-plan-verify",
-      "--group=1",
-      "--attempt-of=build-plan-verify:next",
-      "--agent=bkit-build-plan-verify",
-      "--artifact=logs/build-plan-verify-1-1.md",
-      "--message=chore(1-x): premature verify",
-    ]);
-    expect(prematureVerify.code, prematureVerify.err).toBe(0);
-    preparePlanTestsAttempt(committedPreCodeRepo, "logs/build-plan-tests-1-2.md");
-    expect((await finishPlanTests(committedPreCodeRepo, "logs/build-plan-tests-1-2.md")).code).toBe(
-      2,
-    );
-
-    // Legitimate committed code step followed by committed loosened verify reopens build-plan-tests.
-    fs.appendFileSync(
-      path.join(loosenedRepo, "logs/status.jsonl"),
-      `${JSON.stringify({
-        type: "step-done",
-        workflow: "build",
-        step: "build-plan-tasks",
-        status: "DONE",
-        at: "2026-11-01T04:03:00Z",
-        parentSha: git(loosenedRepo, "rev-parse", "HEAD"),
-        group: 1,
-        attempt: 1,
-        verdict: "PASS",
-        artifacts: ["logs/build-plan-tasks-1-log.md"],
-      })}\n`,
-    );
-    git(loosenedRepo, "add", "logs/status.jsonl");
-    git(loosenedRepo, "commit", "-q", "-m", "code step");
-    writeLoosenedVerifyArtifact(loosenedRepo, "logs/build-plan-verify-1-1.md");
-    const verifyFinish = await run(loosenedRepo, [
-      "steps",
-      "finish",
-      "--file=logs/status.jsonl",
-      "--workflow=build",
-      "--step=build-plan-verify",
-      "--group=1",
-      "--attempt-of=build-plan-verify:next",
-      "--agent=bkit-build-plan-verify",
-      "--artifact=logs/build-plan-verify-1-1.md",
-      "--message=chore(1-x): verify group 1",
-    ]);
-    expect(verifyFinish.code, verifyFinish.err).toBe(0);
-
-    preparePlanTestsAttempt(loosenedRepo, "logs/build-plan-tests-1-2.md");
-    const restored = await finishPlanTests(loosenedRepo, "logs/build-plan-tests-1-2.md");
-    expect(restored.code, restored.err).toBe(0);
-  });
-
-  const caseVariantStatusRel = (cwd: string, rel: string) => {
-    const upper = rel.replace(/^docs\//, "DOCS/");
-    return fs.existsSync(path.join(cwd, upper)) ? upper : rel;
-  };
-
-  it("refuses steps finish build-plan-tests when --plan points inside the status log directory or mismatches the run plan", async () => {
-    const cwd = repo();
-    fs.mkdirSync(path.join(cwd, "src"), { recursive: true });
-    const planBody = [
-      "# Plan",
-      "",
-      "<!-- bkit:group 1 start -->",
-      "### TASK GROUP 1: Clamp",
-      "<!-- bkit:task 1 start -->",
-      "- [ ] **TASK 1:** Clamp input",
-      "  - **CREATE:** `src/clamp.ts`: clamp",
-      "  - **DONE WHEN:** passes",
-      "  - **TEST FIRST:**",
-      "    - `src/clamp.test.ts` `clamp` fails on the stub",
-      "<!-- bkit:task 1 end -->",
-      "<!-- bkit:group 1 end -->",
-      "",
-    ].join("\n");
-    fs.mkdirSync(path.join(cwd, "docs/plans/202612/logs/1-x"), { recursive: true });
-    write(cwd, "docs/plans/202612/1-x-plan.md", planBody);
-    write(cwd, "other-plan.md", planBody);
-    write(cwd, "src/clamp.test.ts", "it('clamp', () => expect(1).toBe(2));\n");
-    git(cwd, "add", "-A");
-    git(cwd, "commit", "-q", "-m", "init");
-
-    const statusRel = "docs/plans/202612/logs/1-x/status.jsonl";
-    const head = git(cwd, "rev-parse", "HEAD");
-    write(
-      cwd,
-      statusRel,
-      `${JSON.stringify({
-        type: "workflow-started",
-        workflow: "build",
-        at: "2026-12-01T00:00:00Z",
-        parentSha: head,
-      })}\n`,
-    );
-    git(cwd, "add", statusRel);
-    git(cwd, "commit", "-q", "-m", "start");
-
-    const commitBefore = git(cwd, "rev-parse", "HEAD");
-    const statusBefore = fs.readFileSync(path.join(cwd, statusRel), "utf-8");
-    write(cwd, "docs/plans/202612/logs/1-x/fake-plan.md", planBody);
-    write(
-      cwd,
-      "docs/plans/202612/logs/1-x/build-plan-tests-1-log.md",
-      "Verdict: PASS\n\n<!-- verdict:end -->\n\n# Build Plan Tests\n\n## Test Log\n\nWROTE — TASK 1: `src/clamp.test.ts` `clamp`\n",
-    );
-
-    const inLogs = await run(cwd, [
-      "steps",
-      "finish",
-      `--file=${statusRel}`,
-      "--workflow=build",
-      "--step=build-plan-tests",
-      "--group=1",
-      "--attempt=1",
-      "--plan=docs/plans/202612/logs/1-x/fake-plan.md",
-      "--agent=bkit-build-plan-tests",
-      "--artifact=docs/plans/202612/logs/1-x/build-plan-tests-1-log.md",
-      "--message=chore(1-x): fake plan in logs",
-    ]);
-    expect(inLogs.code).toBe(2);
-    expect(git(cwd, "rev-parse", "HEAD")).toBe(commitBefore);
-    expect(fs.readFileSync(path.join(cwd, statusRel), "utf-8")).toBe(statusBefore);
-
-    const mismatched = await run(cwd, [
-      "steps",
-      "finish",
-      `--file=${statusRel}`,
-      "--workflow=build",
-      "--step=build-plan-tests",
-      "--group=1",
-      "--attempt=1",
-      "--plan=other-plan.md",
-      "--agent=bkit-build-plan-tests",
-      "--artifact=docs/plans/202612/logs/1-x/build-plan-tests-1-log.md",
-      "--message=chore(1-x): mismatched plan",
-    ]);
-    expect(mismatched.code).toBe(2);
-    expect(git(cwd, "rev-parse", "HEAD")).toBe(commitBefore);
-    expect(fs.readFileSync(path.join(cwd, statusRel), "utf-8")).toBe(statusBefore);
-
-    // Case-variant LOGS/ path (macOS APFS case-folding) cannot bypass log-dir rejection when non-canonical status is used.
-    const nonCanonRepo = repo();
-    fs.mkdirSync(path.join(nonCanonRepo, "logs"), { recursive: true });
-    write(nonCanonRepo, "plan.md", planBody);
-    write(nonCanonRepo, "logs/fake-plan.md", planBody);
-    write(
-      nonCanonRepo,
-      "logs/build-plan-tests-1-log.md",
-      "Verdict: PASS\n\n<!-- verdict:end -->\n\n# Build Plan Tests\n\n## Test Log\n\nWROTE — TASK 1: `src/clamp.test.ts` `clamp`\n",
-    );
-    git(nonCanonRepo, "add", "-A");
-    git(nonCanonRepo, "commit", "-q", "-m", "init");
-    const caseLogs = await run(nonCanonRepo, [
-      "steps",
-      "finish",
-      "--file=logs/status.jsonl",
-      "--workflow=build",
-      "--step=build-plan-tests",
-      "--group=1",
-      "--attempt=1",
-      "--plan=LOGS/fake-plan.md",
-      "--agent=bkit-build-plan-tests",
-      "--artifact=logs/build-plan-tests-1-log.md",
-      "--message=chore(1-x): case-variant logs plan",
-    ]);
-    expect(caseLogs.code).toBe(2);
-
-    // Symlinked --file pointing at canonical status.jsonl cannot bypass expectedPlan matching or log-dir checks.
-    fs.mkdirSync(path.join(cwd, "alt"), { recursive: true });
-    fs.symlinkSync(path.join(cwd, statusRel), path.join(cwd, "alt/status.jsonl"));
-    const symlinkedStatus = await run(cwd, [
-      "steps",
-      "finish",
-      "--file=alt/status.jsonl",
-      "--workflow=build",
-      "--step=build-plan-tests",
-      "--group=1",
-      "--attempt=1",
-      "--plan=other-plan.md",
-      "--agent=bkit-build-plan-tests",
-      "--artifact=docs/plans/202612/logs/1-x/build-plan-tests-1-log.md",
-      "--message=chore(1-x): symlinked status",
-    ]);
-    expect(symlinkedStatus.code).toBe(2);
-    expect(git(cwd, "rev-parse", "HEAD")).toBe(commitBefore);
-    expect(fs.readFileSync(path.join(cwd, statusRel), "utf-8")).toBe(statusBefore);
-
-    // Moving canonical expectedPlan aside + passing an external /tmp/fake-plan.md, sibling plan, or case-variant --file still exits 2.
-    const tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), "bkit-ext-plan-"));
-    dirs.push(tmpDir);
-    const extPlan = path.join(tmpDir, "fake-plan.md");
-    fs.writeFileSync(extPlan, planBody);
-    const canonPlanAbs = path.join(cwd, "docs/plans/202612/1-x-plan.md");
-    const movedPlanAbs = path.join(cwd, "docs/plans/202612/1-x-plan.bak.md");
-    fs.renameSync(canonPlanAbs, movedPlanAbs);
-
-    const externalMoved = await run(cwd, [
-      "steps",
-      "finish",
-      `--file=${statusRel}`,
-      "--workflow=build",
-      "--step=build-plan-tests",
-      "--group=1",
-      "--attempt=1",
-      `--plan=${extPlan}`,
-      "--agent=bkit-build-plan-tests",
-      "--artifact=docs/plans/202612/logs/1-x/build-plan-tests-1-log.md",
-      "--message=chore(1-x): external plan",
-    ]);
-    expect(externalMoved.code).toBe(2);
-
-    const siblingMoved = await run(cwd, [
-      "steps",
-      "finish",
-      `--file=${statusRel}`,
-      "--workflow=build",
-      "--step=build-plan-tests",
-      "--group=1",
-      "--attempt=1",
-      "--plan=docs/plans/202612/1-x-plan.bak.md",
-      "--agent=bkit-build-plan-tests",
-      "--artifact=docs/plans/202612/logs/1-x/build-plan-tests-1-log.md",
-      "--message=chore(1-x): moved plan",
-    ]);
-    expect(siblingMoved.code).toBe(2);
-
-    const caseVariantMoved = await run(cwd, [
-      "steps",
-      "finish",
-      `--file=${caseVariantStatusRel(cwd, statusRel)}`,
-      "--workflow=build",
-      "--step=build-plan-tests",
-      "--group=1",
-      "--attempt=1",
-      "--plan=docs/plans/202612/1-x-plan.bak.md",
-      "--agent=bkit-build-plan-tests",
-      "--artifact=docs/plans/202612/logs/1-x/build-plan-tests-1-log.md",
-      "--message=chore(1-x): case-variant status moved plan",
-    ]);
-    expect(caseVariantMoved.code).toBe(2);
-    expect(git(cwd, "rev-parse", "HEAD")).toBe(commitBefore);
-    expect(fs.readFileSync(path.join(cwd, statusRel), "utf-8")).toBe(statusBefore);
-  });
-
-  const setupUnenforced = (state: "missing" | "unknown", addSecondTask = false) => {
     const cwd = repo();
     fs.mkdirSync(path.join(cwd, "src"), { recursive: true });
-    const basePlan = [
-      "# Plan",
-      "",
-      "<!-- bkit:group 1 start -->",
-      "### TASK GROUP 1: Clamp",
-      "<!-- bkit:task 1 start -->",
-      "- [ ] **TASK 1:** Clamp input",
-      "  - **CREATE:** `src/clamp.ts`: clamp",
-      "  - **DONE WHEN:** passes",
-      "  - **TEST FIRST:**",
-      "    - `src/clamp.test.ts` `clamp` fails on the stub",
-      "<!-- bkit:task 1 end -->",
-      ...(addSecondTask
-        ? [
-            "<!-- bkit:task 2 start -->",
-            "- [ ] **TASK 2:** Extra",
-            "  - **CREATE:** `src/extra.ts`: extra",
-            "  - **DONE WHEN:** passes",
-            "  - **TEST FIRST:**",
-            "    - `src/extra.test.ts` `extra` fails on the stub",
-            "<!-- bkit:task 2 end -->",
-          ]
-        : []),
-      "<!-- bkit:group 1 end -->",
-      "",
-    ].join("\n");
-    write(cwd, "plan.md", basePlan);
-    write(cwd, "src/clamp.test.ts", "it('clamp', () => expect(clamp()).toBe(1));\n");
+    const initialTest = `it('${testName}', () => {\n  expect(clamp(5, 1, 10)).toBe(5);\n});\n`;
+    write(cwd, "plan.md", planBody);
+    write(cwd, testFile, initialTest);
     git(cwd, "add", "-A");
-    git(cwd, "commit", "-q", "-m", "init");
-
+    git(cwd, "commit", "-q", "-m", "plan and test");
     const head = git(cwd, "rev-parse", "HEAD");
-    const blob = state === "missing" ? null : git(cwd, "hash-object", "src/clamp.test.ts");
     write(
       cwd,
       "logs/status.jsonl",
@@ -6122,26 +5594,48 @@ describe("bkit steps finish — a build code step makes the generated output cur
           parentSha: head,
           group: 1,
           attempt: 1,
-          enforced: false,
+          enforced: true,
           artifacts: ["logs/build-tests-red-1-1.md"],
-          tests: [{ task: 1, test: "src/clamp.test.ts", testName: "clamp", state, blob }],
+          tests: [
+            {
+              task: 1,
+              test: testFile,
+              testName,
+              state: "red",
+              blob: git(cwd, "hash-object", testFile),
+              block: blockHash(initialTest, testName),
+            },
+          ],
         }),
         "",
       ].join("\n"),
     );
     git(cwd, "add", "logs/status.jsonl");
-    git(cwd, "commit", "-q", "-m", "unenforced red");
-    write(cwd, "src/clamp.test.ts", "it('clamp', () => expect(clamp()).toBe(2));\n");
+    git(cwd, "commit", "-q", "-m", "record red");
+
     write(
       cwd,
-      "logs/build-plan-tests-1-2.md",
-      "Verdict: PASS\n\n<!-- verdict:end -->\n\n# Build Plan Tests\n\n## Test Log\n\nWROTE — TASK 1: `src/clamp.test.ts` `clamp`\n",
+      testFile,
+      `it('${testName}', () => {\n  expect(clamp(5, 1, 10)).toBe(5);\n  expect(clamp(0, 1, 10)).toBe(1);\n});\n`,
     );
-    return cwd;
-  };
-
-  it("allows steps finish build-plan-tests in an unenforced repo when an open test is missing or newly added, and refuses once all open tests have non-missing baselines", async () => {
-    const runFinish = (cwd: string) =>
+    const artifact = "logs/build-plan-tests-1-2.md";
+    write(
+      cwd,
+      artifact,
+      [
+        "Verdict: PASS",
+        "",
+        "<!-- verdict:end -->",
+        "",
+        "# Build Plan Tests",
+        "",
+        "## Test Log",
+        "",
+        `WROTE — TASK 1: \`${testFile}\` \`${testName}\``,
+        "",
+      ].join("\n"),
+    );
+    const finishWith = (plan: string) =>
       run(cwd, [
         "steps",
         "finish",
@@ -6150,22 +5644,19 @@ describe("bkit steps finish — a build code step makes the generated output cur
         "--step=build-plan-tests",
         "--group=1",
         "--attempt-of=build-plan-tests:next",
-        "--plan=plan.md",
+        `--plan=${plan}`,
         "--agent=bkit-build-plan-tests",
-        "--artifact=logs/build-plan-tests-1-2.md",
+        `--artifact=${artifact}`,
         "--message=chore(1-x): plan-tests group 1",
       ]);
 
-    const missingCase = setupUnenforced("missing");
-    expect((await runFinish(missingCase)).code).toBe(0);
-
-    const newTaskCase = setupUnenforced("unknown", true);
-    write(newTaskCase, "src/extra.test.ts", "it('extra', () => expect(extra()).toBe(1));\n");
-    expect((await runFinish(newTaskCase)).code).toBe(0);
+    const headBefore = git(cwd, "rev-parse", "HEAD");
+    const missing = await finishWith("missing-plan.md");
+    expect(missing.code).toBe(2);
+    expect(git(cwd, "rev-parse", "HEAD")).toBe(headBefore);
 
-    const recordedCase = setupUnenforced("unknown", false);
-    const headBefore = git(recordedCase, "rev-parse", "HEAD");
-    expect((await runFinish(recordedCase)).code).toBe(2);
-    expect(git(recordedCase, "rev-parse", "HEAD")).toBe(headBefore);
+    const rerun = await finishWith("plan.md");
+    expect(rerun.code, rerun.err).toBe(0);
+    expect(git(cwd, "rev-parse", "HEAD")).not.toBe(headBefore);
   });
 });
diff --git a/.bkit/core/engine/commands/workflow/steps.ts b/.bkit/core/engine/commands/workflow/steps.ts
index 2d387c31a..316563a95 100644
--- a/.bkit/core/engine/commands/workflow/steps.ts
+++ b/.bkit/core/engine/commands/workflow/steps.ts
@@ -87,15 +87,10 @@ import {
 import { ANY_SPAN, codeSpan, nextFence, parsePlanBlocks } from "./plan-blocks.js";
 import {
   PLAN_TASKS_STEP,
-  RED_PROVEN,
-  RED_STEP,
   isGitObjectSha,
-  lockBaselines,
   managedActiveWorkflowRows,
   planCaps,
-  plannedKeys,
   readTestFirst,
-  redKey,
   resolveGate,
   runPlanPath,
   sameTestName,
@@ -861,13 +856,8 @@ function restoreIndex(snap: IndexSnapshot): string | null {
   return null;
 }
 
-/** The `--field` extras; `changedTests` is written by the planned-test lock alone. */
+/** The `--field` extras. */
 function fieldExtras(specs: string[]): Record<string, unknown> {
-  if (specs.some((x) => x.startsWith("changedTests=")))
-    throw new CommandError(
-      EXIT.USAGE,
-      "--field cannot set changedTests; only the planned-test lock in `steps finish` writes it",
-    );
   return Object.fromEntries(specs.map(extraField));
 }
 
@@ -1509,49 +1499,7 @@ function bodyProblem(
   return undefined;
 }
 
-function verifyRowLoosened(cwd: string, row: Record<string, unknown>): string | undefined {
-  if (typeof row.loosened === "string") return row.loosened.trim();
-  const artifact = Array.isArray(row.artifacts) ? row.artifacts[0] : undefined;
-  if (typeof artifact !== "string" || isUrl(artifact)) return undefined;
-  const abs = path.resolve(cwd, artifact);
-  if (!fs.existsSync(abs)) return undefined;
-  const lines = fs.readFileSync(abs, "utf-8").split(/\r?\n/);
-  const end = lines.indexOf(VERDICT_END);
-  if (end === -1) return undefined;
-  for (const line of lines.slice(0, end)) {
-    const m = /^Loosened:\s*(.*)$/.exec(line.trim());
-    if (m) return m[1]!.trim();
-  }
-  return undefined;
-}
-
-const realpathNative = (target: string): string =>
-  typeof fs.realpathSync.native === "function"
-    ? fs.realpathSync.native(target)
-    : fs.realpathSync(target);
-
-function canonicalPath(target: string): string {
-  const abs = path.resolve(target);
-  if (fs.existsSync(abs)) return realpathNative(abs);
-  const tail: string[] = [];
-  let cur = abs;
-  while (!fs.existsSync(cur)) {
-    const parent = path.dirname(cur);
-    if (parent === cur) return abs;
-    tail.unshift(path.basename(cur));
-    cur = parent;
-  }
-  return path.join(realpathNative(cur), ...tail);
-}
-
-function requireCanonicalPlanPath(opts: {
-  cwd: string;
-  top: string;
-  statusAbs: string;
-  planArg: string;
-  planPath: string;
-  allArtifacts: string[];
-}): void {
+function requirePlanFile(opts: { planArg: string; planPath: string }): void {
   let stat: fs.Stats;
   try {
     stat = fs.statSync(opts.planPath);
@@ -1561,131 +1509,6 @@ function requireCanonicalPlanPath(opts: {
   if (!stat.isFile()) {
     throw new CommandError(EXIT.USAGE, `--plan (${opts.planArg}) must be a file`);
   }
-  const canonPlan = canonicalPath(opts.planPath);
-  const canonTop = canonicalPath(opts.top);
-  if (canonPlan !== canonTop && !canonPlan.startsWith(`${canonTop}${path.sep}`)) {
-    throw new CommandError(
-      EXIT.USAGE,
-      `--plan (${opts.planArg}) must reside inside the repository`,
-    );
-  }
-  const canonStatus = canonicalPath(opts.statusAbs);
-  const rawLogsDir = canonicalPath(path.dirname(opts.statusAbs));
-  const canonLogsDir = canonicalPath(path.dirname(canonStatus));
-  if (
-    canonPlan === rawLogsDir ||
-    canonPlan.startsWith(`${rawLogsDir}${path.sep}`) ||
-    canonPlan === canonLogsDir ||
-    canonPlan.startsWith(`${canonLogsDir}${path.sep}`)
-  ) {
-    throw new CommandError(
-      EXIT.USAGE,
-      `--plan (${opts.planArg}) cannot point inside the status log directory`,
-    );
-  }
-  if (
-    opts.allArtifacts.some(
-      (a) => !isUrl(a) && canonicalPath(path.resolve(opts.cwd, a)) === canonPlan,
-    )
-  ) {
-    throw new CommandError(EXIT.USAGE, `--plan (${opts.planArg}) cannot point at a step artifact`);
-  }
-  const expectedPlan = runPlanPath(canonStatus);
-  if (fidOfStatusFile(canonStatus) !== undefined) {
-    if (!fs.existsSync(expectedPlan) || !fs.statSync(expectedPlan).isFile()) {
-      throw new CommandError(
-        EXIT.USAGE,
-        `run plan (${path.relative(opts.cwd, expectedPlan) || expectedPlan}) is missing`,
-      );
-    }
-    if (canonPlan !== canonicalPath(expectedPlan)) {
-      throw new CommandError(
-        EXIT.USAGE,
-        `--plan (${opts.planArg}) must match the run's plan (${path.relative(opts.cwd, expectedPlan) || expectedPlan})`,
-      );
-    }
-  } else if (fs.existsSync(expectedPlan) && canonPlan !== canonicalPath(expectedPlan)) {
-    throw new CommandError(
-      EXIT.USAGE,
-      `--plan (${opts.planArg}) must match the run's plan (${path.relative(opts.cwd, expectedPlan) || expectedPlan})`,
-    );
-  }
-}
-
-function requireUnprovenOrLoosenedPlanTests(opts: {
-  cwd: string;
-  top: string;
-  statusAbs: string;
-  workflow: string;
-  group: number;
-  planPath: string;
-  planText: string | undefined;
-  done: ReadonlySet<number>;
-}): void {
-  const run = managedActiveWorkflowRows(opts.statusAbs, opts.workflow);
-  if (run === null) return;
-  let lastRedIdx = -1;
-  for (let i = run.activeRows.length - 1; i >= 0; i--) {
-    const r = run.activeRows[i]!;
-    if (
-      r.type === "step-done" &&
-      r.step === RED_STEP &&
-      r.group === opts.group &&
-      (r.status === undefined || r.status === "DONE")
-    ) {
-      lastRedIdx = i;
-      break;
-    }
-  }
-  if (lastRedIdx < 0) return;
-  let awaitingVerify = false;
-  let hasLoosenedVerify = false;
-  for (const r of run.activeRows.slice(lastRedIdx + 1)) {
-    if (r.type !== "step-done" || r.uncommitted === true) continue;
-    if (r.status !== undefined && r.status !== "DONE") continue;
-    if (CODE_STEPS.has(String(r.step)) && r.group === opts.group) {
-      awaitingVerify = true;
-      hasLoosenedVerify = false;
-      continue;
-    }
-    if (awaitingVerify && r.step === "build-plan-verify" && r.group === opts.group) {
-      awaitingVerify = false;
-      const loosened = verifyRowLoosened(opts.cwd, r);
-      if (loosened !== undefined && loosened !== "" && loosened.toLowerCase() !== "none") {
-        hasLoosenedVerify = true;
-      }
-    }
-  }
-  if (hasLoosenedVerify) return;
-  const openTests = readTestFirst(opts.planText ?? "", opts.group).flatMap((s) =>
-    s.kind === "test" && !opts.done.has(s.task)
-      ? s.tests.map((t) => ({ task: s.task, test: t.test, name: t.name }))
-      : [],
-  );
-  const baselines = lockBaselines(run.allRows, plannedKeys(opts.planText), {
-    top: opts.top,
-    statusFile: opts.statusAbs,
-    workflow: opts.workflow,
-    planText: opts.planText,
-    planFile: opts.planPath,
-  });
-  const lastRed = run.activeRows[lastRedIdx];
-  const allOpenProven =
-    lastRed?.enforced === false
-      ? openTests.every((t) => {
-          const b = baselines.get(redKey(t.task, t.test, t.name));
-          return b !== undefined && b.state !== "missing";
-        })
-      : openTests.every((t) => {
-          const b = baselines.get(redKey(t.task, t.test, t.name));
-          return b !== undefined && RED_PROVEN.has(b.state);
-        });
-  if (allOpenProven) {
-    throw new CommandError(
-      EXIT.USAGE,
-      `bkit steps finish --step=${PLAN_TESTS_STEP} --group=${opts.group} is refused: group ${opts.group}'s planned tests are already proven red with no subsequent build-plan-verify Loosened restore`,
-    );
-  }
 }
 
 async function finish(ctx: RunContext): Promise<number> {
@@ -2084,29 +1907,11 @@ async function finish(ctx: RunContext): Promise<number> {
     if (group === undefined)
       throw new CommandError(EXIT.USAGE, `--group is required to finish ${PLAN_TESTS_STEP}`);
     const top = git(ctx.cwd, ["rev-parse", "--show-toplevel"]) ?? ctx.cwd;
-    const statusAbs = path.resolve(ctx.cwd, file);
     const planPath = path.resolve(ctx.cwd, planArg);
-    requireCanonicalPlanPath({
-      cwd: ctx.cwd,
-      top,
-      statusAbs,
-      planArg,
-      planPath,
-      allArtifacts,
-    });
+    requirePlanFile({ planArg, planPath });
     const planText = fs.existsSync(planPath) ? fs.readFileSync(planPath, "utf-8") : undefined;
     const planTasks = parsePlanBlocks(planText ?? "").tasks;
     const done = new Set(planTasks.filter((t) => t.done).map((t) => t.task));
-    requireUnprovenOrLoosenedPlanTests({
-      cwd: ctx.cwd,
-      top,
-      statusAbs,
-      workflow,
-      group,
-      planPath,
-      planText,
-      done,
-    });
     if (commit === "auto") {
       const source = sourceTouched(ctx.cwd, {
         plan: planPath,
@@ -2129,7 +1934,7 @@ async function finish(ctx: RunContext): Promise<number> {
       // Only a per-test lock binds here: an earlier group's test held by its whole file's blob
       // (no line carries its name, or the file was missing) cannot tell this group's own new
       // tests in that file from an edit to it.
-      const locked = touchedTests(top, path.resolve(ctx.cwd, file), workflow, planText, planPath)
+      const locked = touchedTests(top, path.resolve(ctx.cwd, file), workflow, planText)
         .filter((c) => !c.wholeFile || inGroup.has(c.task))
         .filter((c) => !mine.some((m) => m.test === c.test && sameTestName(m.name, c.name)));
       const tests = locked.map((c) => ({ test: c.test, name: c.name }));
@@ -2213,19 +2018,8 @@ async function finish(ctx: RunContext): Promise<number> {
     const statusAbs = path.resolve(ctx.cwd, file);
     const planArg = str(f.plan);
     const planFile =
-      planArg === undefined
-        ? runPlanPath(canonicalPath(statusAbs))
-        : path.resolve(ctx.cwd, planArg);
-    if (planArg !== undefined) {
-      requireCanonicalPlanPath({
-        cwd: ctx.cwd,
-        top,
-        statusAbs,
-        planArg,
-        planPath: planFile,
-        allArtifacts,
-      });
-    }
+      planArg === undefined ? runPlanPath(statusAbs) : path.resolve(ctx.cwd, planArg);
+    if (planArg !== undefined) requirePlanFile({ planArg, planPath: planFile });
     const plan = fs.existsSync(planFile) ? fs.readFileSync(planFile, "utf-8") : undefined;
     const execution = artifacts[0] ? readTextFile(path.resolve(ctx.cwd, artifacts[0])) : undefined;
     const completed = execution?.ok ? doneTasks(execution.text) : [];
@@ -2239,7 +2033,7 @@ async function finish(ctx: RunContext): Promise<number> {
     const changingTask =
       planBlocks.tasks.filter((t) => t.group === group && completed.includes(t.task)).at(-1)
         ?.task ?? null;
-    const changed = touchedTests(top, path.resolve(ctx.cwd, file), workflow, plan, planFile);
+    const changed = touchedTests(top, path.resolve(ctx.cwd, file), workflow, plan);
     const locked: Array<(typeof changed)[number]> = [];
     for (const c of changed) {
       const at = locked.findIndex(
@@ -2583,11 +2377,7 @@ export const stepsCommand: CommandSpec = {
 
         const extras = fieldExtras(list(f.field));
         if (workflow === "build" && step === "build-plan-verify") {
-          const loosened = verifyRowLoosened(ctx.cwd, { ...extras, artifacts });
-          if (
-            managedActiveWorkflowRows(path.resolve(ctx.cwd, file), workflow) !== null ||
-            (loosened !== undefined && loosened !== "" && loosened.toLowerCase() !== "none")
-          ) {
+          if (managedActiveWorkflowRows(path.resolve(ctx.cwd, file), workflow) !== null) {
             throw new CommandError(
               EXIT.USAGE,
               "build-plan-verify must be recorded via bkit steps finish, not bkit steps done",
diff --git a/.bkit/core/engine/commands/workflow/tests-base.integration.test.ts b/.bkit/core/engine/commands/workflow/tests-base.integration.test.ts
index 3fab65611..50abcf6e9 100644
--- a/.bkit/core/engine/commands/workflow/tests-base.integration.test.ts
+++ b/.bkit/core/engine/commands/workflow/tests-base.integration.test.ts
@@ -2918,20 +2918,11 @@ describe("group 2 output containment and removed diagnostic receipts", () => {
     const externalReportKeep = path.join(externalReportsDir, "keep.xml");
     const externalArtifact = path.join(extRoot, "victim-artifact.md");
     const externalClamp = path.join(extRoot, "victim-clamp.jsonl");
-    const externalAncestorDir = path.join(extRoot, "ancestor-dir");
-    const ancestorLog = path.join(externalAncestorDir, "gate.log");
-    const ancestorReportKeep = path.join(externalAncestorDir, "gate.log.reports", "keep.xml");
-    const ancestorArtifact = path.join(externalAncestorDir, "gate-1.md");
-
     fs.mkdirSync(externalReportsDir, { recursive: true });
-    fs.mkdirSync(path.dirname(ancestorReportKeep), { recursive: true });
     fs.writeFileSync(externalLog, "KEEP_EXTERNAL_LOG\n");
     fs.writeFileSync(externalReportKeep, "KEEP_EXTERNAL_REPORT\n");
     fs.writeFileSync(externalArtifact, "KEEP_EXTERNAL_ARTIFACT\n");
     fs.writeFileSync(externalClamp, "KEEP_EXTERNAL_CLAMP\n");
-    fs.writeFileSync(ancestorLog, "KEEP_ANCESTOR_LOG\n");
-    fs.writeFileSync(ancestorReportKeep, "KEEP_ANCESTOR_REPORT\n");
-    fs.writeFileSync(ancestorArtifact, "KEEP_ANCESTOR_ARTIFACT\n");
 
     const plansLogsDir = path.join(f.cwd, "docs/plans/202611/logs/1-x");
     fs.mkdirSync(plansLogsDir, { recursive: true });
@@ -2947,7 +2938,6 @@ describe("group 2 output containment and removed diagnostic receipts", () => {
       externalClamp,
       path.join(f.cwd, "tmp/bkit-clamp-1-x-build-group-gate-1-1.jsonl"),
     );
-    fs.symlinkSync(externalAncestorDir, path.join(f.cwd, "docs/plans/202611/linked-dir"));
 
     const symLogRejected = await runProducerExpectingRejection(f, passSpec, {
       log: "docs/plans/202611/logs/1-x/sym-gate.log",
@@ -2993,17 +2983,6 @@ describe("group 2 output containment and removed diagnostic receipts", () => {
     expect(fs.readFileSync(externalClamp, "utf8")).toBe("KEEP_EXTERNAL_CLAMP\n");
     expect(symClampRejected).toBe(true);
 
-    const ancestorSymRejected = await runProducerExpectingRejection(f, passSpec, {
-      log: "docs/plans/202611/linked-dir/gate.log",
-      artifact: "docs/plans/202611/linked-dir/gate-1.md",
-      fid: "1-x",
-      attempt: 3,
-    });
-    expect(fs.readFileSync(ancestorLog, "utf8")).toBe("KEEP_ANCESTOR_LOG\n");
-    expect(fs.readFileSync(ancestorReportKeep, "utf8")).toBe("KEEP_ANCESTOR_REPORT\n");
-    expect(fs.readFileSync(ancestorArtifact, "utf8")).toBe("KEEP_ANCESTOR_ARTIFACT\n");
-    expect(ancestorSymRejected).toBe(true);
-
     // Legitimate outbox paths and OS-level symlinks above checkout top continue to work.
     const osAliasParent = path.join(f.root, "os-alias-parent");
     fs.symlinkSync(f.root, osAliasParent);
@@ -3291,13 +3270,9 @@ describe("group 3 symlinked checkout alias and --out containment", () => {
     const extPlansVictim = path.join(f.root, "ext-plans-victim.json");
     const extEvidenceVictim = path.join(f.root, "ext-evidence-victim.json");
     const extOutsideVictim = path.join(f.root, "ext-outside-victim.json");
-    const extAncestorDir = path.join(f.root, "ext-ancestor-dir");
-    const extAncestorVictim = path.join(extAncestorDir, "existing.json");
-    fs.mkdirSync(extAncestorDir, { recursive: true });
     fs.writeFileSync(extPlansVictim, "KEEP_PLANS_VICTIM\n");
     fs.writeFileSync(extEvidenceVictim, "KEEP_EVIDENCE_VICTIM\n");
     fs.writeFileSync(extOutsideVictim, "KEEP_OUTSIDE_VICTIM\n");
-    fs.writeFileSync(extAncestorVictim, "KEEP_ANCESTOR_VICTIM\n");
 
     const plansLogsDir = path.join(f.cwd, "docs/plans/202611/logs/1-x");
     fs.mkdirSync(plansLogsDir, { recursive: true });
@@ -3310,7 +3285,6 @@ describe("group 3 symlinked checkout alias and --out containment", () => {
     fs.symlinkSync(extEvidenceVictim, path.join(f.cwd, evidenceSymOut));
     fs.symlinkSync(path.join(f.cwd, "tracked-victim.json"), path.join(f.cwd, trackedSymOut));
     fs.symlinkSync(extOutsideVictim, outsideSymOut);
-    fs.symlinkSync(extAncestorDir, path.join(f.cwd, "docs/plans/202611/linked-out-dir"), "dir");
     fs.mkdirSync(path.join(f.cwd, dirAsOut), { recursive: true });
 
     const baseDiagArgs = (outPath: string) => [
@@ -3348,22 +3322,6 @@ describe("group 3 symlinked checkout alias and --out containment", () => {
     expect(await runBaseExpectingRejection(f.cwd, ...baseDiagArgs(outsideSymOut))).toBe(true);
     expect(fs.readFileSync(extOutsideVictim, "utf8")).toBe("KEEP_OUTSIDE_VICTIM\n");
 
-    expect(
-      await runBaseExpectingRejection(
-        f.cwd,
-        ...baseDiagArgs("docs/plans/202611/linked-out-dir/existing.json"),
-      ),
-    ).toBe(true);
-    expect(fs.readFileSync(extAncestorVictim, "utf8")).toBe("KEEP_ANCESTOR_VICTIM\n");
-
-    expect(
-      await runBaseExpectingRejection(
-        f.cwd,
-        ...baseDiagArgs("docs/plans/202611/linked-out-dir/new-leaf.json"),
-      ),
-    ).toBe(true);
-    expect(fs.existsSync(path.join(extAncestorDir, "new-leaf.json"))).toBe(false);
-
     expect(await runBaseExpectingRejection(f.cwd, ...baseDiagArgs(dirAsOut))).toBe(true);
 
     // Clean up the untracked symlink under evidence/ and verify legitimate OS-level symlinks above top and outbox paths still work.
@@ -3462,12 +3420,8 @@ describe("group 4 symlinked status file and base rerun log containment", () => {
     const f = statusContainmentFixture(seedStatus);
 
     const extLeafVictim = path.join(f.root, "ext-leaf-status.jsonl");
-    const extAncestorDir = path.join(f.root, "ext-ancestor-status-dir");
-    const extAncestorVictim = path.join(extAncestorDir, "status.jsonl");
     const extOutsideVictim = path.join(f.root, "ext-outside-status.jsonl");
-    fs.mkdirSync(extAncestorDir, { recursive: true });
     fs.writeFileSync(extLeafVictim, seedStatus);
-    fs.writeFileSync(extAncestorVictim, seedStatus);
     fs.writeFileSync(extOutsideVictim, seedStatus);
 
     const ciSelection = {
@@ -3504,8 +3458,6 @@ describe("group 4 symlinked status file and base rerun log containment", () => {
     fs.mkdirSync(plansLogsDir, { recursive: true });
     const leafSymRel = "docs/plans/202611/logs/1-x/sym-status.jsonl";
     const trackedSymRel = "docs/plans/202611/logs/1-x/tracked-sym-status.jsonl";
-    const ancestorSymDirRel = "docs/plans/202611/linked-status-dir";
-    const ancestorSymRel = `${ancestorSymDirRel}/status.jsonl`;
     const dirAsStatusRel = "docs/plans/202611/logs/1-x/dir-as-status.jsonl";
     const ciSymRel = "docs/plans/202611/logs/1-x/sym-ci-status.jsonl";
     const outsideSymStatus = path.join(f.root, "outside-sym-status.jsonl");
@@ -3515,7 +3467,6 @@ describe("group 4 symlinked status file and base rerun log containment", () => {
       path.join(f.cwd, "tracked-status-victim.jsonl"),
       path.join(f.cwd, trackedSymRel),
     );
-    fs.symlinkSync(extAncestorDir, path.join(f.cwd, ancestorSymDirRel), "dir");
     fs.mkdirSync(path.join(f.cwd, dirAsStatusRel), { recursive: true });
     fs.symlinkSync(extCiVictim, path.join(f.cwd, ciSymRel));
     fs.symlinkSync(extOutsideVictim, outsideSymStatus);
@@ -3564,18 +3515,6 @@ describe("group 4 symlinked status file and base rerun log containment", () => {
     );
     expect(fs.existsSync(enteredMarker)).toBe(false);
 
-    expect(
-      await runStatusExpectingRejection(
-        f,
-        f.cwd,
-        passSpec,
-        localArgs(ancestorSymRel, "evidence/sym-ancestor.log"),
-      ),
-    ).toBe(true);
-    expect(fs.readFileSync(extAncestorVictim, "utf8")).toBe(seedStatus);
-    expect(fs.existsSync(`${extAncestorVictim}.bkit-lock`)).toBe(false);
-    expect(fs.existsSync(enteredMarker)).toBe(false);
-
     expect(
       await runStatusExpectingRejection(
         f,
@@ -3710,15 +3649,11 @@ describe("group 4 symlinked status file and base rerun log containment", () => {
     const extBaseDir = path.join(f.root, "ext-base-dir");
     const extBaseDirVictim0 = path.join(extBaseDir, "0.log");
     const extLeafVictim0 = path.join(f.root, "ext-leaf-0.log");
-    const extAncestorDir = path.join(f.root, "ext-base-ancestor");
-    const extAncestorVictim0 = path.join(extAncestorDir, "gate.log.base", "0.log");
     const extOutsideVictim0 = path.join(f.root, "ext-outside-base-0.log");
 
     fs.mkdirSync(extBaseDir, { recursive: true });
-    fs.mkdirSync(path.dirname(extAncestorVictim0), { recursive: true });
     fs.writeFileSync(extBaseDirVictim0, "KEEP_EXT_BASE_DIR_0\n");
     fs.writeFileSync(extLeafVictim0, "KEEP_EXT_LEAF_0\n");
-    fs.writeFileSync(extAncestorVictim0, "KEEP_ANCESTOR_BASE_0\n");
     fs.writeFileSync(extOutsideVictim0, "KEEP_OUTSIDE_BASE_0\n");
 
     // 1. {log}.base under checkout is a symlink to an external directory.
@@ -3817,23 +3752,7 @@ describe("group 4 symlinked status file and base rerun log containment", () => {
       ),
     ).toBe(true);
 
-    // 5. Checkout-relative logDir traverses a symlinked ancestor directory inside top.
-    writeGateLogAndReport(extAncestorDir, "gate.log", ["tests/a.test.ts"]);
-    fs.symlinkSync(extAncestorDir, path.join(f.cwd, "docs/plans/202611/linked-base-dir"), "dir");
-
-    expect(
-      await runBaseVerbExpectingRejection(
-        f.cwd,
-        "tests",
-        "base",
-        "--log=docs/plans/202611/linked-base-dir/gate.log",
-        `--file=${f.status}`,
-        "--workflow=build",
-      ),
-    ).toBe(true);
-    expect(fs.readFileSync(extAncestorVictim0, "utf8")).toBe("KEEP_ANCESTOR_BASE_0\n");
-
-    // 6. Outside-checkout --log with --diagnose also refuses {log}.base/0.log symlink targets.
+    // 5. Outside-checkout --log with --diagnose also refuses {log}.base/0.log symlink targets.
     const outsideGateRel = "outside-gate.log";
     const outsideGateFull = path.join(f.root, outsideGateRel);
     writeGateLogAndReport(f.root, outsideGateRel, ["tests/a.test.ts"]);
diff --git a/.bkit/core/engine/commands/workflow/tests-base.test.ts b/.bkit/core/engine/commands/workflow/tests-base.test.ts
index 801e0d295..f24371d89 100644
--- a/.bkit/core/engine/commands/workflow/tests-base.test.ts
+++ b/.bkit/core/engine/commands/workflow/tests-base.test.ts
@@ -650,3 +650,115 @@ describe("diagnostic sameCase null classname contract", () => {
     });
   });
 });
+
+describe("tests base — --out under a linked folder", () => {
+  it("tests base accepts --out under a linked folder and keeps its accident refusals", async () => {
+    const root = fs.realpathSync(fs.mkdtempSync(path.join(os.tmpdir(), "bkit-base-linked-out-")));
+    tempDirs.push(root);
+    const cwd = path.join(root, "repo");
+    const bin = path.join(root, "bin");
+    fs.mkdirSync(path.join(cwd, "tests"), { recursive: true });
+    fs.mkdirSync(bin, { recursive: true });
+    fs.writeFileSync(path.join(cwd, "tests", "a.test.ts"), "// test\n");
+    fs.writeFileSync(
+      path.join(cwd, "package.json"),
+      JSON.stringify({ scripts: { "bkit:gate:static-unit": "true", "bkit:test:file": "true" } }),
+    );
+    fs.writeFileSync(
+      path.join(bin, PACKAGE_RUNNER),
+      [
+        "#!/usr/bin/env node",
+        'const fs = require("node:fs"), path = require("node:path");',
+        'if (process.argv[2] === "bkit:gate:static-unit") {',
+        '  fs.writeFileSync(path.join(process.env.BKIT_TEST_REPORT_DIR, "r.xml"), \'<testsuite><testcase file="tests/a.test.ts" classname="S" name="c"><failure message="f"/></testcase></testsuite>\');',
+        "  process.exit(1);",
+        "}",
+        'fs.writeFileSync(process.env.BKIT_TEST_REPORT, \'<testsuite><testcase file="tests/a.test.ts" classname="S" name="c"/></testsuite>\');',
+      ].join("\n"),
+      { mode: 0o755 },
+    );
+
+    const gitArgs = ["-c", "user.email=t@t", "-c", "user.name=t", "-c", "commit.gpgsign=false"];
+    expect(spawnSync("git", [...gitArgs, "init", "-q", "-b", "feat"], { cwd }).status).toBe(0);
+    expect(spawnSync("git", [...gitArgs, "add", "-A"], { cwd }).status).toBe(0);
+    expect(spawnSync("git", [...gitArgs, "commit", "-q", "-m", "init"], { cwd }).status).toBe(0);
+    const head = spawnSync("git", ["rev-parse", "HEAD"], { cwd, encoding: "utf-8" }).stdout.trim();
+    expect(spawnSync("git", ["update-ref", "refs/remotes/origin/dev", head], { cwd }).status).toBe(
+      0,
+    );
+
+    const status = path.join(root, "status.jsonl");
+    const log = path.join(root, "gate.log");
+    fs.writeFileSync(
+      status,
+      `${[
+        JSON.stringify({
+          type: "runtime-resolved",
+          workflow: "build",
+          at: "2026-11-09T00:00:00Z",
+          runtime: "LOCAL",
+          runtimeWorktrees: true,
+          baseSha: head,
+        }),
+        JSON.stringify({ type: "workflow-started", workflow: "build", at: "2026-11-09T00:00:01Z" }),
+      ].join("\n")}\n`,
+    );
+    vi.stubEnv("PATH", [bin, process.env.PATH].filter(Boolean).join(path.delimiter));
+
+    const invoke = async (argv: string[]) => {
+      const stderr: string[] = [];
+      const stdout: string[] = [];
+      const code = await runCommand(["tests", ...argv, "--json"], [testsCommand], {
+        classicVerbs: new Set(),
+        cwd,
+        io: { stdout: (t) => stdout.push(t), stderr: (t) => stderr.push(t) },
+      });
+      return { code, err: stderr.join("") };
+    };
+
+    const gate = await invoke([
+      "run",
+      "--gate=bkit:gate:static-unit",
+      "--workflow=build",
+      "--step=build-group-gate-1",
+      `--file=${status}`,
+      `--log=${log}`,
+    ]);
+    expect(gate.code).toBe(1);
+
+    const baseArgs = (out: string) => [
+      "base",
+      `--log=${log}`,
+      `--file=${status}`,
+      "--workflow=build",
+      `--out=${out}`,
+      "--diagnose",
+    ];
+
+    fs.mkdirSync(path.join(cwd, "real-out"), { recursive: true });
+    fs.symlinkSync(path.join(cwd, "real-out"), path.join(cwd, "linked"));
+    const linked = await invoke(baseArgs("linked/diag.json"));
+    expect(linked.err).not.toContain("refusing to traverse symlinked");
+    expect(linked.code).toBe(0);
+    expect(fs.existsSync(path.join(cwd, "real-out/diag.json"))).toBe(true);
+
+    // Refusal 1: a link at the leaf of --out.
+    fs.writeFileSync(path.join(root, "victim.json"), "KEEP\n");
+    fs.symlinkSync(path.join(root, "victim.json"), path.join(cwd, "leaf-link.json"));
+    const leaf = await invoke(baseArgs("leaf-link.json"));
+    expect(leaf.code).not.toBe(0);
+    expect(leaf.err).toMatch(/refusing to/);
+    expect(fs.readFileSync(path.join(root, "victim.json"), "utf-8")).toBe("KEEP\n");
+
+    // Refusal 2: an ancestor that is a file.
+    fs.writeFileSync(path.join(cwd, "a-file"), "not a folder\n");
+    const ancestor = await invoke(baseArgs("a-file/diag.json"));
+    expect(ancestor.code).not.toBe(0);
+    expect(ancestor.err).toMatch(/refusing to/);
+
+    // Refusal 3: the checkout root.
+    const atRoot = await invoke(baseArgs(cwd));
+    expect(atRoot.code).not.toBe(0);
+    expect(atRoot.err).toMatch(/refusing to/);
+  });
+});
diff --git a/.bkit/core/engine/commands/workflow/tests-base.ts b/.bkit/core/engine/commands/workflow/tests-base.ts
index 9b59eed2c..568b04b8b 100644
--- a/.bkit/core/engine/commands/workflow/tests-base.ts
+++ b/.bkit/core/engine/commands/workflow/tests-base.ts
@@ -38,6 +38,7 @@ import {
   failedTestsField,
   fileHash,
   parseJunit,
+  publishTargetProblem,
   readFailureReports,
   reportFailures,
   resolvePreservingLeaf,
@@ -907,116 +908,25 @@ function readRows(file: string): Record<string, unknown>[] {
   return rows;
 }
 
-function checkoutRelativeForOutContainment(top: string, absTarget: string): string | null {
-  const resolvedTop = path.resolve(top);
-  const direct = path.relative(resolvedTop, absTarget);
-  if (
-    direct === "" ||
-    (direct !== ".." && !direct.startsWith(`..${path.sep}`) && !path.isAbsolute(direct))
-  ) {
-    return direct.split(path.sep).join("/");
-  }
-  if (!fs.lstatSync(resolvedTop, { throwIfNoEntry: false })) return null;
-  const realTop = fs.realpathSync(resolvedTop);
-  const parsed = path.parse(absTarget);
-  const rest = absTarget.slice(parsed.root.length).split(path.sep).filter(Boolean);
-  let prefix = parsed.root;
-  for (let i = 0; i < rest.length; i++) {
-    prefix = path.join(prefix, rest[i]!);
-    if (!fs.lstatSync(prefix, { throwIfNoEntry: false })) break;
-    let realPrefix: string;
-    try {
-      realPrefix = fs.realpathSync(prefix);
-    } catch (err) {
-      const code = (err as NodeJS.ErrnoException).code;
-      if (code === "ENOENT" || code === "ENOTDIR" || code === "ELOOP") return null;
-      throw err;
-    }
-    if (realPrefix === realTop) {
-      return rest.slice(i + 1).join("/");
-    }
-  }
-  return null;
-}
-
-function assertSafeWriteTarget(
+function refuseUnsafeTarget(
   top: string,
   targetFull: string,
   kind: "file" | "dir",
   label: string,
 ): void {
-  const abs = path.resolve(targetFull);
-  const parsed = path.parse(abs);
-  const absSegments = abs.slice(parsed.root.length).split(path.sep).filter(Boolean);
-  let parentExists = true;
-  let walk = parsed.root;
-  for (const seg of absSegments.slice(0, -1)) {
-    walk = path.join(walk, seg);
-    const lst = fs.lstatSync(walk, { throwIfNoEntry: false });
-    if (lst === undefined) {
-      parentExists = false;
-      break;
-    }
-    if (lst.isDirectory()) continue;
-    if (lst.isSymbolicLink()) {
-      const targetStat = fs.statSync(walk, { throwIfNoEntry: false });
-      if (targetStat?.isDirectory()) continue;
-    }
-    throw new CommandError(EXIT.USAGE, `refusing to traverse non-directory ancestor at ${label}`);
-  }
-  if (parentExists) {
-    const leafStat = fs.lstatSync(abs, { throwIfNoEntry: false });
-    if (
-      leafStat !== undefined &&
-      (kind === "file" ? !leafStat.isFile() : !leafStat.isDirectory())
-    ) {
-      throw new CommandError(
-        EXIT.USAGE,
-        `refusing to overwrite symlink or non-${kind === "file" ? "regular file" : "directory"} at ${label}`,
-      );
-    }
-  }
-  const rel = checkoutRelativeForOutContainment(top, abs);
-  if (rel !== null) {
-    if (rel === "") {
-      throw new CommandError(EXIT.USAGE, `refusing to overwrite checkout root at ${label}`);
-    }
-    const realTop =
-      fs.statSync(top, { throwIfNoEntry: false }) !== undefined
-        ? fs.realpathSync(top)
-        : resolvePreservingLeaf(top);
-    const parts = rel.split("/");
-    let cur = realTop;
-    for (const seg of parts.slice(0, -1)) {
-      cur = path.join(cur, seg);
-      const st = fs.lstatSync(cur, { throwIfNoEntry: false });
-      if (st === undefined) break;
-      if (!st.isDirectory()) {
-        throw new CommandError(
-          EXIT.USAGE,
-          `refusing to traverse symlinked directory inside checkout for ${label}`,
-        );
-      }
-    }
-    const expected = path.join(realTop, ...parts);
-    if (resolvePreservingLeaf(abs) !== expected) {
-      throw new CommandError(
-        EXIT.USAGE,
-        `refusing to traverse symlinked ancestor inside checkout for ${label}`,
-      );
-    }
-  }
+  const problem = publishTargetProblem(top, targetFull, kind);
+  if (problem !== null) throw new CommandError(EXIT.USAGE, problem.replace(targetFull, label));
 }
 
 function assertSafeOutTarget(top: string, outFull: string): void {
-  assertSafeWriteTarget(top, outFull, "file", `--out ${outFull}`);
+  refuseUnsafeTarget(top, outFull, "file", `--out ${outFull}`);
 }
 
 function assertSafeBaseLogTargets(top: string, logDir: string, count: number): void {
-  assertSafeWriteTarget(top, logDir, "dir", logDir);
+  refuseUnsafeTarget(top, logDir, "dir", logDir);
   for (let n = 0; n < count; n++) {
     const targetLog = path.join(logDir, `${n}.log`);
-    assertSafeWriteTarget(top, targetLog, "file", targetLog);
+    refuseUnsafeTarget(top, targetLog, "file", targetLog);
   }
 }
 
@@ -1200,8 +1110,8 @@ export const testsBaseVerb: VerbSpec = {
       files.forEach((f, n) => {
         if (!fs.existsSync(path.join(tmp, f))) return;
         const targetLog = path.join(logDir, `${n}.log`);
-        assertSafeWriteTarget(top, logDir, "dir", logDir);
-        assertSafeWriteTarget(top, targetLog, "file", targetLog);
+        refuseUnsafeTarget(top, logDir, "dir", logDir);
+        refuseUnsafeTarget(top, targetLog, "file", targetLog);
         const ran = runTestFile(tmp, f, targetLog);
         result.files.set(f, ran.cases);
         result.exits.set(f, ran.exitCode);
diff --git a/.bkit/core/engine/commands/workflow/tests.test.ts b/.bkit/core/engine/commands/workflow/tests.test.ts
index b7d2ba332..555ae4ea9 100644
--- a/.bkit/core/engine/commands/workflow/tests.test.ts
+++ b/.bkit/core/engine/commands/workflow/tests.test.ts
@@ -43,7 +43,6 @@ import {
   touchedTests,
 } from "./tests";
 import { parseJunit, reportFailures, type JunitCase } from "./junit";
-import { writeStepRow } from "./steps";
 import { gappedTasks } from "./tasks";
 import * as testsJump from "./tests-jump";
 
@@ -1868,6 +1867,75 @@ describe("bkit tests run --changed-since", () => {
   );
 });
 
+describe("bkit tests run — targets under a linked folder", () => {
+  it("tests run accepts --log, --artifact and --file under a linked folder and keeps its three accident refusals", async () => {
+    fs.mkdirSync(path.join(cwd, "real-out"), { recursive: true });
+    fs.symlinkSync(path.join(cwd, "real-out"), path.join(cwd, "linked"));
+    fs.writeFileSync(
+      path.join(cwd, "real-out/status.jsonl"),
+      `${JSON.stringify({ type: "workflow-started", workflow: "build", at: "2026-11-01T00:00:00Z" })}\n`,
+    );
+
+    const logAndArtifact = await run([
+      ...BKIT_BUILD_GATES.map((g) => `--gate=${g}`),
+      "--log=linked/a.log",
+      "--artifact=linked/art.md",
+      "--fid=1-x",
+      "--step=build-run-tests",
+      "--attempt=1",
+    ]);
+    expect(logAndArtifact.err).not.toContain("refusing to traverse symlinked");
+    expect(logAndArtifact.code).toBe(0);
+    expect(fs.existsSync(path.join(cwd, "real-out/a.log"))).toBe(true);
+    expect(fs.existsSync(path.join(cwd, "real-out/art.md"))).toBe(true);
+
+    const statusRun = await run([
+      ...BKIT_BUILD_GATES.map((g) => `--gate=${g}`),
+      "--log=logs/test.md",
+      "--file=linked/status.jsonl",
+      "--workflow=build",
+      "--step=build-group-gate-1",
+      "--attempt=1",
+    ]);
+    expect(statusRun.err).not.toContain("refusing to traverse symlinked");
+    expect(statusRun.code).toBe(0);
+    const rows = fs
+      .readFileSync(path.join(cwd, "real-out/status.jsonl"), "utf-8")
+      .trim()
+      .split("\n")
+      .map((line) => JSON.parse(line) as Record<string, unknown>);
+    expect(rows.filter((row) => row.type === "test-run")).toHaveLength(1);
+
+    // Refusal 1: a link at the leaf of the log path.
+    fs.writeFileSync(path.join(cwd, "victim.txt"), "KEEP\n");
+    fs.symlinkSync(path.join(cwd, "victim.txt"), path.join(cwd, "leaf-link.log"));
+    const leaf = await run([...BKIT_BUILD_GATES.map((g) => `--gate=${g}`), "--log=leaf-link.log"]);
+    expect(leaf.code).not.toBe(0);
+    expect(leaf.err).toMatch(/refusing to/);
+    expect(fs.readFileSync(path.join(cwd, "victim.txt"), "utf-8")).toBe("KEEP\n");
+
+    // Refusal 2: an ancestor that is a file.
+    fs.writeFileSync(path.join(cwd, "a-file"), "not a folder\n");
+    const ancestor = await run([
+      ...BKIT_BUILD_GATES.map((g) => `--gate=${g}`),
+      "--log=a-file/x.log",
+    ]);
+    expect(ancestor.code).not.toBe(0);
+    expect(ancestor.err).toMatch(/refusing to/);
+
+    // Refusal 3: the checkout root as the status file.
+    const root = await run([
+      ...BKIT_BUILD_GATES.map((g) => `--gate=${g}`),
+      "--log=logs/root.md",
+      `--file=${cwd}`,
+      "--workflow=build",
+      "--step=build-group-gate-1",
+    ]);
+    expect(root.code).not.toBe(0);
+    expect(root.err).toMatch(/refusing to/);
+  });
+});
+
 describe("bkit tests run — push-gate receipt", () => {
   const gitIn = (...args: string[]) => {
     const r = spawnSync(
@@ -2450,6 +2518,22 @@ describe("lockBaselines and takeovers", () => {
     );
   });
 
+  it("lockBaselines reads a changedTests value that is not a list as no recorded change", () => {
+    const rows = [
+      redRow(1, [entry(2, "adds a row", "v2")]),
+      {
+        type: "step-done",
+        workflow: "build",
+        step: "build-plan-tasks",
+        status: "DONE",
+        group: 1,
+        attempt: 1,
+        changedTests: "adds a row",
+      },
+    ];
+    expect(blocks(rows)).toEqual(["2:adds a row:v2"]);
+  });
+
   it("lockBaselines follows a takeover chain to the newest lines", () => {
     const rows = [
       redRow(1, [entry(2, "adds a row", "v2")]),
@@ -4676,86 +4760,6 @@ describe("bkit tests red / green", () => {
     expect(states(third)).toEqual([`${NAME}:red`]);
   });
 
-  it("red keeps a test standing whose lines match a code step's recorded change", async () => {
-    const body = (n: number) =>
-      `it('${NAME}', () => {\n  expect(clamp(5, 1, 10)).toBe(${n});\n});\n`;
-    fs.writeFileSync(path.join(cwd, TEST), body(5));
-    vi.stubEnv("FAKE_EXIT", "1");
-    vi.stubEnv("FAKE_JUNIT", junit(failed(NAME)));
-    expect((await red()).code).toBe(0);
-    // A code step changed the test's lines under an approved legacy CHANGED_TESTS pause.
-    fs.writeFileSync(path.join(cwd, TEST), body(6));
-    fs.writeFileSync(
-      path.join(cwd, "logs/build-decision-1-1.md"),
-      [
-        "Question: CHANGED_TESTS",
-        "From: summary",
-        "Pause step: 15",
-        "Plan: plan.md",
-        "",
-        `**Q1 — Task 1 \`${TEST}\` \`${NAME}\`:** Planned test \`${TEST}\` \`${NAME}\` was modified by a code step (setup). Accept the change?`,
-        "A) Accept — keep the recorded test change",
-        "B) Stop — stop the build and hand over",
-        "Recommended: A) Accept — legacy changedTests approval",
-        "Default if unanswered: the run waits for you",
-        "",
-      ].join("\n"),
-    );
-    spawnSync("git", ["-C", cwd, "add", "logs/build-decision-1-1.md"], { env: GIT_ENV });
-    spawnSync("git", ["-C", cwd, "-c", "commit.gpgsign=false", "commit", "-q", "-m", "decision"], {
-      env: GIT_ENV,
-    });
-    fs.appendFileSync(
-      path.join(cwd, STATUS),
-      [
-        JSON.stringify({
-          type: "step-done",
-          workflow: "build",
-          step: "build-plan-tasks",
-          status: "DONE",
-          group: 1,
-          attempt: 1,
-          changedTests: [
-            {
-              task: 1,
-              test: TEST,
-              testName: NAME,
-              block: blockHash(body(6), NAME),
-              reason: "setup",
-            },
-          ],
-        }),
-        JSON.stringify({
-          type: "decision-counts",
-          workflow: "build",
-          at: "2026-11-01T05:10:00Z",
-          file: "logs/build-decision-1-1.md",
-        }),
-        JSON.stringify({
-          type: "decision-answer",
-          workflow: "build",
-          at: "2026-11-01T05:10:01Z",
-          file: "logs/build-decision-1-1.md",
-          q: 1,
-          answer: "Accept — keep the recorded test change",
-          by: "owner",
-        }),
-        JSON.stringify({
-          type: "step-done",
-          workflow: "build",
-          step: "build-plan-tests",
-          status: "DONE",
-          group: 1,
-          attempt: 2,
-        }),
-      ].join("\n") + "\n",
-    );
-    const second = await red([], "logs/build-tests-red-1-2.md");
-    expect(second.code).toBe(0);
-    expect(second.json).toMatchObject({ attempt: 2, skipped: 1, gaps: [] });
-    expect(second.json.tests).toEqual([]);
-  });
-
   describe("per-test proof", () => {
     const body = (planned: string, other: string) =>
       [
@@ -5193,258 +5197,6 @@ describe("bkit tests red / green", () => {
     expect(r.json.unproven[0].detail).toContain("vacuous");
   });
 
-  describe("tests a code step changed", () => {
-    const body = (n: number) =>
-      `it('${NAME}', () => {\n  expect(clamp(5, 1, 10)).toBe(${n});\n});\n`;
-    /** Approve legacy `changedTests` entries through an answered `CHANGED_TESTS` decision. */
-    const approveChanged = (
-      changed: Array<{ task?: number; test: string; testName: string; reason: string }>,
-    ) => {
-      const items = changed.flatMap((c, i) => [
-        `**Q${i + 1} — Task ${c.task ?? 1} \`${c.test}\` \`${c.testName}\`:** Planned test \`${c.test}\` \`${c.testName}\` was modified by a code step (${c.reason}). Accept the change?`,
-        "A) Accept — keep the recorded test change",
-        "B) Stop — stop the build and hand over",
-        "Recommended: A) Accept — legacy changedTests approval",
-        "Default if unanswered: the run waits for you",
-        "",
-      ]);
-      fs.writeFileSync(
-        path.join(cwd, "logs/build-decision-1-1.md"),
-        [
-          "Question: CHANGED_TESTS",
-          "From: summary",
-          "Pause step: 15",
-          "Plan: plan.md",
-          "",
-          ...items,
-        ].join("\n"),
-      );
-      spawnSync("git", ["-C", cwd, "add", "logs/build-decision-1-1.md"], { env: GIT_ENV });
-      spawnSync(
-        "git",
-        ["-C", cwd, "-c", "commit.gpgsign=false", "commit", "-q", "-m", "decision"],
-        { env: GIT_ENV },
-      );
-      fs.appendFileSync(
-        path.join(cwd, STATUS),
-        [
-          JSON.stringify({
-            type: "decision-counts",
-            workflow: "build",
-            at: "2026-11-01T05:10:00Z",
-            file: "logs/build-decision-1-1.md",
-          }),
-          ...changed.map((_, i) =>
-            JSON.stringify({
-              type: "decision-answer",
-              workflow: "build",
-              at: "2026-11-01T05:10:01Z",
-              file: "logs/build-decision-1-1.md",
-              q: i + 1,
-              answer: "Accept — keep the recorded test change",
-              by: "owner",
-            }),
-          ),
-        ].join("\n") + "\n",
-      );
-    };
-    /** A `build-plan-tasks` row carrying `changedTests`, written by the row builder `steps finish` uses. */
-    const codeStepRow = (
-      changed: Array<{ task?: number; test: string; testName: string; reason: string }>,
-    ) => {
-      writeStepRow(
-        cwd,
-        {
-          file: path.join(cwd, STATUS),
-          workflow: "build",
-          step: "build-plan-tasks",
-          group: 1,
-          attempt: 1,
-          artifacts: [],
-          extras: {
-            changedTests: changed.map((c) => ({
-              task: c.task ?? 1,
-              test: c.test,
-              testName: c.testName,
-              block: blockHash(fs.readFileSync(path.join(cwd, c.test), "utf-8"), c.testName),
-              reason: c.reason,
-            })),
-          },
-          commit: "none",
-        },
-        () => {},
-      );
-      approveChanged(changed);
-    };
-    /** The red body with one setup line added before its expectation: a change that only adds. */
-    const withSetup = (n: number) => body(n).replace("  expect(", "  setup();\n  expect(");
-    const provenRed = async () => {
-      fs.writeFileSync(path.join(cwd, TEST), body(5));
-      vi.stubEnv("FAKE_EXIT", "1");
-      vi.stubEnv("FAKE_JUNIT", junit(failed(NAME)));
-      expect((await red()).code).toBe(0);
-    };
-
-    it("green lists a planned test a code step changed under a BLOCKED line as changed, with its reason, never a gap", async () => {
-      await provenRed();
-      fs.writeFileSync(path.join(cwd, TEST), withSetup(5));
-      codeStepRow([{ test: TEST, testName: NAME, reason: "new setup line" }]);
-      vi.stubEnv("FAKE_EXIT", "0");
-      vi.stubEnv("FAKE_JUNIT", junit(passed(NAME)));
-      const r = await green();
-      expect(r.code).toBe(0);
-      expect(r.json.gaps).toEqual([]);
-      expect(r.json.changed).toEqual([
-        expect.objectContaining({ task: 1, test: TEST, name: NAME, reason: "new setup line" }),
-      ]);
-      expect(report()).toContain("## Changed by a code step");
-      expect(report()).toContain("new setup line");
-    });
-
-    it("green gives each changed test the line diff of its own lines since its baseline and whether it is additive", async () => {
-      await provenRed();
-      const baseline = fs.readFileSync(path.join(cwd, TEST), "utf-8");
-      const stored = spawnSync("git", ["hash-object", "-w", "--", TEST], {
-        cwd,
-        encoding: "utf-8",
-      }).stdout.trim();
-      const added = "  expect(clamp(5, 1, 10)).toBeGreaterThan(0);";
-      fs.writeFileSync(path.join(cwd, TEST), baseline.replace("});\n", `${added}\n});\n`));
-      writeStepRow(
-        cwd,
-        {
-          file: path.join(cwd, STATUS),
-          workflow: "build",
-          step: "build-plan-tasks",
-          group: 1,
-          attempt: 1,
-          artifacts: [],
-          extras: {
-            changedTests: [
-              {
-                task: 1,
-                test: TEST,
-                testName: NAME,
-                block: blockHash(fs.readFileSync(path.join(cwd, TEST), "utf-8"), NAME),
-                blob: stored,
-                reason: "an added check",
-              },
-            ],
-          },
-          commit: "none",
-        },
-        () => {},
-      );
-      approveChanged([{ test: TEST, testName: NAME, reason: "an added check" }]);
-      vi.stubEnv("FAKE_EXIT", "0");
-      vi.stubEnv("FAKE_JUNIT", junit(passed(NAME)));
-      const r = await green();
-      expect(r.code).toBe(0);
-      expect(r.json.changed).toEqual([
-        expect.objectContaining({ test: TEST, name: NAME, additive: true }),
-      ]);
-      expect(r.json.changed[0].diff).toContain(`+${added}`);
-      expect(r.json.changed[0].diff).not.toMatch(/^-\s+expect/m);
-    });
-
-    it("green leaves a changed test the plan no longer names out of changed", async () => {
-      writePlan([TASK_1, testTask(2, [[OTHER, "third"]])]);
-      fs.writeFileSync(path.join(cwd, OTHER), "expect(clamp(0, 1, 10)).toBe(1);\n");
-      fs.writeFileSync(path.join(cwd, TEST), body(5));
-      vi.stubEnv("FAKE_EXIT", "1");
-      vi.stubEnv("FAKE_JUNIT", junit(failed(NAME), failed("third")));
-      expect((await red()).code).toBe(0);
-      fs.writeFileSync(path.join(cwd, TEST), withSetup(5));
-      fs.appendFileSync(path.join(cwd, OTHER), "// setup\n");
-      codeStepRow([
-        { test: TEST, testName: NAME, reason: "kept" },
-        { test: OTHER, testName: "third", reason: "dropped from the plan" },
-      ]);
-      // The plan drops task 2: no TEST FIRST line names `third` any more.
-      writePlan([TASK_1]);
-      vi.stubEnv("FAKE_EXIT", "0");
-      vi.stubEnv("FAKE_JUNIT", junit(passed(NAME)));
-      const r = await green();
-      expect(r.json.changed).toEqual([
-        expect.objectContaining({ task: 1, test: TEST, name: NAME, reason: "kept" }),
-      ]);
-      expect(report()).not.toContain("dropped from the plan");
-    });
-
-    it("green leaves a test out of changed when a later red replaced the code step's change", async () => {
-      await provenRed();
-      fs.writeFileSync(path.join(cwd, TEST), body(6));
-      codeStepRow([{ test: TEST, testName: NAME, reason: "stale reason" }]);
-      // The tests step rewrites the test again, so its red is a new baseline.
-      fs.appendFileSync(
-        path.join(cwd, STATUS),
-        `${JSON.stringify({
-          type: "step-done",
-          workflow: "build",
-          step: "build-plan-tests",
-          status: "DONE",
-          group: 1,
-          attempt: 2,
-        })}\n`,
-      );
-      fs.writeFileSync(path.join(cwd, TEST), body(7));
-      vi.stubEnv("FAKE_EXIT", "1");
-      vi.stubEnv("FAKE_JUNIT", junit(failed(NAME)));
-      expect((await red()).code).toBe(0);
-      vi.stubEnv("FAKE_EXIT", "0");
-      vi.stubEnv("FAKE_JUNIT", junit(passed(NAME)));
-      const r = await green();
-      expect(r.json.changed).toEqual([]);
-      expect(report()).not.toContain("stale reason");
-    });
-
-    it("green lists a changed test when test-first is not enforced", async () => {
-      checkout(scripts({ test: "x" }));
-      baseCommit();
-      fs.mkdirSync(path.join(cwd, "src"));
-      fs.mkdirSync(path.join(cwd, "logs"));
-      writePlan([TASK_1]);
-      fs.writeFileSync(path.join(cwd, TEST), withSetup(5));
-      codeStepRow([{ test: TEST, testName: NAME, reason: "new setup line" }]);
-      const r = await green();
-      expect(r.json).toMatchObject({ enforced: false });
-      expect(r.json.changed).toEqual([
-        expect.objectContaining({ task: 1, test: TEST, name: NAME, reason: "new setup line" }),
-      ]);
-      expect(report()).toContain("## Changed by a code step");
-      expect(report()).toContain("new setup line");
-    });
-
-    it("green gives a changed test whose red recorded its file missing every line of the test as added", async () => {
-      fs.rmSync(path.join(cwd, TEST));
-      vi.stubEnv("FAKE_EXIT", "1");
-      vi.stubEnv("FAKE_JUNIT", junit(failed(NAME)));
-      const missing = await red();
-      expect(missing.json.tests[0]).toMatchObject({ state: "missing", blob: null });
-      // The code agent writes the test whole.
-      fs.writeFileSync(path.join(cwd, TEST), body(5));
-      codeStepRow([{ test: TEST, testName: NAME, reason: "wrote the test file" }]);
-      vi.stubEnv("FAKE_EXIT", "0");
-      vi.stubEnv("FAKE_JUNIT", junit(passed(NAME)));
-      const r = await green();
-      expect(r.json.changed).toEqual([
-        expect.objectContaining({ test: TEST, name: NAME, additive: true }),
-      ]);
-      expect(r.json.changed[0].diff).not.toBeNull();
-      expect(r.json.changed[0].diff).toContain("+  expect(clamp(5, 1, 10)).toBe(5);");
-    });
-
-    it("green prints an empty changed list and no Changed by a code step section when no code step changed a test", async () => {
-      await provenRed();
-      vi.stubEnv("FAKE_EXIT", "0");
-      vi.stubEnv("FAKE_JUNIT", junit(passed(NAME)));
-      const r = await green();
-      expect(r.code).toBe(0);
-      expect(r.json.changed).toEqual([]);
-      expect(report()).not.toContain("Changed by a code step");
-    });
-  });
-
   it("green: not enforced (exit 0, report says why) when the test-file script is undeclared", async () => {
     checkout(scripts({ test: "x" }));
     writePlan([TASK_1]);
@@ -6034,58 +5786,6 @@ describe("bkit tests red / green", () => {
     }
   });
 
-  it("refuses tests red when the only open build-plan-tests row is uncommitted", async () => {
-    const appendStatus = (row: Record<string, unknown>) => {
-      fs.mkdirSync(path.join(cwd, "logs"), { recursive: true });
-      fs.appendFileSync(path.join(cwd, STATUS), `${JSON.stringify(row)}\n`);
-    };
-    fs.writeFileSync(
-      path.join(cwd, TEST),
-      `it('${NAME}', () => {\n  expect(clamp(5, 1, 10)).toBe(5);\n});\n`,
-    );
-    vi.stubEnv("FAKE_EXIT", "1");
-    vi.stubEnv("FAKE_JUNIT", junit(failed(NAME)));
-
-    appendStatus({ type: "workflow-started", workflow: "build", at: "2026-11-01T00:00:00Z" });
-    appendStatus({
-      type: "step-done",
-      workflow: "build",
-      step: "build-plan-tests",
-      status: "DONE",
-      group: 1,
-      attempt: 1,
-      uncommitted: true,
-    });
-    const uncommittedSnapshot = fs.readFileSync(path.join(cwd, STATUS), "utf-8");
-    const refused = await red([], "logs/build-tests-red-uncommitted.md");
-    expect(refused.code).toBe(2);
-    expect(fs.existsSync(path.join(cwd, "logs/build-tests-red-uncommitted.md"))).toBe(false);
-    expect(fs.readFileSync(path.join(cwd, STATUS), "utf-8")).toBe(uncommittedSnapshot);
-
-    appendStatus({
-      type: "step-done",
-      workflow: "build",
-      step: "build-plan-tests",
-      status: "DONE",
-      group: 1,
-      attempt: 2,
-      uncommitted: false,
-    });
-    expect((await red([], "logs/build-tests-red-committed-false.md")).code).toBe(0);
-    expect(fs.existsSync(path.join(cwd, "logs/build-tests-red-committed-false.md"))).toBe(true);
-
-    appendStatus({
-      type: "step-done",
-      workflow: "build",
-      step: "build-plan-tests",
-      status: "DONE",
-      group: 1,
-      attempt: 3,
-    });
-    expect((await red([], "logs/build-tests-red-committed-omitted.md")).code).toBe(0);
-    expect(fs.existsSync(path.join(cwd, "logs/build-tests-red-committed-omitted.md"))).toBe(true);
-  });
-
   it("refuses tests red after workflow-failed or workflow-done closes a run with an unconsumed build-plan-tests row", async () => {
     fs.writeFileSync(
       path.join(cwd, TEST),
@@ -6780,7 +6480,7 @@ describe("lockBaselines across build restarts", () => {
     return res.stdout.trim();
   };
 
-  it("lockBaselines retains a prior run's approved CHANGED_TESTS decision after a new build run starts", () => {
+  it("a legacy changedTests record with an answered CHANGED_TESTS decision stays unapproved: exit 11 and a takeover task", () => {
     git("config", "commit.gpgsign", "false");
     const TEST = "src/a.test.ts";
     const NAME = "adds a row";
@@ -6850,8 +6550,6 @@ describe("lockBaselines across build restarts", () => {
     git("commit", "-q", "-m", "chore(1-x): tests-red group 1");
 
     fs.writeFileSync(path.join(cwd, TEST), body(2));
-    const afterRun1Blob = git("hash-object", "-w", TEST);
-    const run1ApprovedBlock = blockHash(body(2), NAME)!;
     fs.appendFileSync(
       statusAbs,
       JSON.stringify({
@@ -6869,10 +6567,10 @@ describe("lockBaselines across build restarts", () => {
             task: 1,
             test: TEST,
             testName: NAME,
-            reason: "run 1 setup update",
+            reason: "setup update",
             blob: redBlob,
-            after: afterRun1Blob,
-            block: run1ApprovedBlock,
+            after: git("hash-object", "-w", TEST),
+            block: blockHash(body(2), NAME),
           },
         ],
       }) + "\n",
@@ -6888,7 +6586,7 @@ describe("lockBaselines across build restarts", () => {
         "Pause step: 15",
         "Plan: plan.md",
         "",
-        `**Q1 — Task 1 \`${TEST}\` \`${NAME}\`:** Planned test \`${TEST}\` \`${NAME}\` was modified by a code step (run 1 setup update). Accept the change?`,
+        `**Q1 — Task 1 \`${TEST}\` \`${NAME}\`:** Planned test \`${TEST}\` \`${NAME}\` was modified by a code step (setup update). Accept the change?`,
         "A) Accept — keep the recorded test change",
         "B) Stop — stop the build and hand over",
         "Recommended: A) Accept — legacy changedTests approval",
@@ -6929,477 +6627,17 @@ describe("lockBaselines across build restarts", () => {
     );
     git("add", "logs/build-decision-1-1.md", STATUS);
     git("commit", "-q", "-m", "chore(1-x): changed-tests decision");
-    expect(touchedTests(cwd, STATUS, "build", planBody, planAbs)).toEqual([]);
-
-    fs.appendFileSync(
-      statusAbs,
-      [
-        JSON.stringify({
-          type: "workflow-failed",
-          workflow: "build",
-          at: "2026-11-01T05:20:00Z",
-        }),
-        JSON.stringify({
-          type: "workflow-started",
-          workflow: "build",
-          at: "2026-11-01T06:00:00Z",
-          parentSha: git("rev-parse", "HEAD"),
-          decisionLayout: "rows",
-        }),
-      ].join("\n") + "\n",
-    );
-    git("add", STATUS);
-    git("commit", "-q", "-m", "chore(1-x): restart build run 2");
-
-    const buildRows = () =>
-      fs
-        .readFileSync(statusAbs, "utf-8")
-        .trim()
-        .split("\n")
-        .map((l) => JSON.parse(l) as Record<string, unknown>)
-        .filter((r) => r.workflow === "build");
-
-    expect(touchedTests(cwd, STATUS, "build", planBody, planAbs)).toEqual([]);
-    expect(
-      lockBaselines(buildRows(), null, {
-        top: cwd,
-        statusFile: statusAbs,
-        workflow: "build",
-        planText: planBody,
-        planFile: planAbs,
-      }).get(redKey(1, TEST, NAME)),
-    ).toEqual(
-      expect.objectContaining({
-        fromChange: true,
-        block: run1ApprovedBlock,
-      }),
-    );
-
-    // Run 1's approval must not pre-approve a newer changedTests row written in Run 2.
-    fs.writeFileSync(path.join(cwd, TEST), body(3));
-    const afterRun2Blob = git("hash-object", "-w", TEST);
-    fs.appendFileSync(
-      statusAbs,
-      JSON.stringify({
-        type: "step-done",
-        workflow: "build",
-        step: "build-plan-tasks",
-        status: "DONE",
-        at: "2026-11-01T06:05:00Z",
-        parentSha: git("rev-parse", "HEAD"),
-        group: 1,
-        attempt: 1,
-        artifacts: ["logs/build-plan-tasks-1-log.md"],
-        changedTests: [
-          {
-            task: 1,
-            test: TEST,
-            testName: NAME,
-            reason: "unapproved run 2 change",
-            blob: afterRun1Blob,
-            after: afterRun2Blob,
-            block: blockHash(body(3), NAME),
-          },
-        ],
-      }) + "\n",
-    );
-    git("add", "-A");
-    git("commit", "-q", "-m", "chore(1-x): unapproved run 2 changedTests");
-
-    expect(
-      lockBaselines(buildRows(), null, {
-        top: cwd,
-        statusFile: statusAbs,
-        workflow: "build",
-        planText: planBody,
-        planFile: planAbs,
-      }).get(redKey(1, TEST, NAME)),
-    ).toEqual(
-      expect.objectContaining({
-        fromChange: true,
-        block: run1ApprovedBlock,
-      }),
-    );
-    expect(touchedTests(cwd, STATUS, "build", planBody, planAbs).map((t) => t.name)).toEqual([
-      NAME,
-    ]);
-  });
-});
-
-describe("changedTests approval matching and ordering", () => {
-  const GIT_ENV = {
-    ...process.env,
-    GIT_AUTHOR_NAME: "t",
-    GIT_AUTHOR_EMAIL: "t@t",
-    GIT_COMMITTER_NAME: "t",
-    GIT_COMMITTER_EMAIL: "t@t",
-  };
-
-  interface SeedTest {
-    test: string;
-    name: string;
-  }
-
-  function setupDecisionRepo(tests: SeedTest[], itemLines: string[]) {
-    const repo = tmp("bkit-tests-g6-");
-    const gitIn = (...args: string[]) => {
-      const res = spawnSync("git", args, { cwd: repo, env: GIT_ENV, encoding: "utf-8" });
-      expect(res.status, res.stderr).toBe(0);
-      return res.stdout.trim();
-    };
-    gitIn("init", "-q");
-    gitIn("config", "commit.gpgsign", "false");
-
-    const STATUS = "logs/status.jsonl";
-    const PLAN_REL = "plan.md";
-    const statusAbs = path.join(repo, STATUS);
-    const planAbs = path.join(repo, PLAN_REL);
-    const lineFor = (name: string, n: number) =>
-      `it(${JSON.stringify(name)}, () => {\n  expect(rows()).toBe(${n});\n});\n`;
-    const renderFile = (file: string, n: number) =>
-      tests
-        .filter((t) => t.test === file)
-        .map((t) => lineFor(t.name, n))
-        .join("\n");
-
-    const uniqueFiles = [...new Set(tests.map((t) => t.test))];
-    for (const file of uniqueFiles) {
-      fs.mkdirSync(path.dirname(path.join(repo, file)), { recursive: true });
-      fs.writeFileSync(path.join(repo, file), renderFile(file, 1));
-    }
-    fs.mkdirSync(path.join(repo, "logs"), { recursive: true });
-    const planBody = [
-      "# Plan",
-      "",
-      "<!-- bkit:group 1 start -->",
-      "### TASK GROUP 1: Rows",
-      "<!-- bkit:task 1 start -->",
-      "- [x] **TASK 1:** Update tests",
-      "  - **DONE WHEN:** passes",
-      "  - **TEST FIRST:**",
-      ...tests.map((t) => `    - \`${t.test}\` \`${t.name}\` fails on the stub`),
-      "<!-- bkit:task 1 end -->",
-      "<!-- bkit:group 1 end -->",
-      "",
-    ].join("\n");
-    fs.writeFileSync(planAbs, planBody);
-    gitIn("add", "-A");
-    gitIn("commit", "-q", "-m", "initial");
-
-    const redBlobs = new Map<string, string>();
-    for (const file of uniqueFiles) {
-      redBlobs.set(file, gitIn("hash-object", "-w", file));
-    }
-    fs.writeFileSync(
-      statusAbs,
-      [
-        JSON.stringify({
-          type: "workflow-started",
-          workflow: "build",
-          at: "2026-11-01T04:00:00Z",
-          parentSha: gitIn("rev-parse", "HEAD"),
-          decisionLayout: "rows",
-        }),
-        JSON.stringify({
-          type: "step-done",
-          workflow: "build",
-          step: "build-tests-red",
-          status: "DONE",
-          at: "2026-11-01T05:00:00Z",
-          parentSha: gitIn("rev-parse", "HEAD"),
-          group: 1,
-          attempt: 1,
-          enforced: true,
-          artifacts: ["logs/build-tests-red-1-1.md"],
-          tests: tests.map((t) => ({
-            task: 1,
-            test: t.test,
-            testName: t.name,
-            state: "red",
-            blob: redBlobs.get(t.test)!,
-            block: blockHash(renderFile(t.test, 1), t.name),
-          })),
-        }),
-      ].join("\n") + "\n",
-    );
-    gitIn("add", "-A");
-    gitIn("commit", "-q", "-m", "chore(1-x): tests-red group 1");
 
-    const afterBlobs = new Map<string, string>();
-    for (const file of uniqueFiles) {
-      fs.writeFileSync(path.join(repo, file), renderFile(file, 2));
-      afterBlobs.set(file, gitIn("hash-object", "-w", file));
-    }
-    fs.appendFileSync(
-      statusAbs,
-      JSON.stringify({
-        type: "step-done",
-        workflow: "build",
-        step: "build-plan-tasks",
-        status: "DONE",
-        at: "2026-11-01T05:05:00Z",
-        parentSha: gitIn("rev-parse", "HEAD"),
-        group: 1,
-        attempt: 1,
-        artifacts: ["logs/build-plan-tasks-1-log.md"],
-        changedTests: tests.map((t) => ({
-          task: 1,
-          test: t.test,
-          testName: t.name,
-          reason: "setup update",
-          blob: redBlobs.get(t.test)!,
-          after: afterBlobs.get(t.test)!,
-          block: blockHash(renderFile(t.test, 2), t.name),
-        })),
-      }) + "\n",
-    );
-    gitIn("add", "-A");
-    gitIn("commit", "-q", "-m", "chore(1-x): plan-tasks group 1");
-
-    fs.writeFileSync(
-      path.join(repo, "logs/build-decision-1-1.md"),
-      [
-        "Question: CHANGED_TESTS",
-        "From: summary",
-        "Pause step: 15",
-        "Plan: plan.md",
-        "",
-        ...itemLines,
-        "A) Accept — keep the recorded test change",
-        "B) Stop — stop the build and hand over",
-        "Recommended: A) Accept — legacy changedTests approval",
-        "Default if unanswered: the run waits for you",
-        "",
-      ].join("\n"),
-    );
-    fs.appendFileSync(
-      statusAbs,
-      [
-        JSON.stringify({
-          type: "decision-counts",
-          workflow: "build",
-          at: "2026-11-01T05:10:00Z",
-          file: "logs/build-decision-1-1.md",
-        }),
-        JSON.stringify({
-          type: "decision-answer",
-          workflow: "build",
-          at: "2026-11-01T05:10:01Z",
-          file: "logs/build-decision-1-1.md",
-          q: 1,
-          answer: "Accept — the owner's choice (owner, 2026-11-01)",
-          by: "owner",
-        }),
-        JSON.stringify({
-          type: "step-done",
-          workflow: "build",
-          step: "build-decision",
-          status: "DONE",
-          at: "2026-11-01T05:10:02Z",
-          parentSha: gitIn("rev-parse", "HEAD"),
-          attempt: 1,
-          route: "summary",
-          artifacts: ["logs/build-decision-1-1.md"],
-        }),
-      ].join("\n") + "\n",
-    );
-    gitIn("add", "logs/build-decision-1-1.md", STATUS);
-    gitIn("commit", "-q", "-m", "chore(1-x): changed-tests decision");
-
-    const buildRows = () =>
-      fs
-        .readFileSync(statusAbs, "utf-8")
-        .trim()
-        .split("\n")
-        .map((l) => JSON.parse(l) as Record<string, unknown>)
-        .filter((r) => r.workflow === "build");
-    const baselines = () =>
-      lockBaselines(buildRows(), null, {
-        top: repo,
-        statusFile: statusAbs,
-        workflow: "build",
-        planText: planBody,
-        planFile: planAbs,
-      });
-    const touched = () =>
-      touchedTests(repo, STATUS, "build", planBody, planAbs).map((t) => `${t.test}:${t.name}`);
-
-    return {
-      repo,
-      gitIn,
-      statusAbs,
-      planBody,
-      planAbs,
-      STATUS,
-      renderFile,
-      afterBlobs,
-      buildRows,
-      baselines,
-      touched,
-    };
-  }
-
-  it("changedTestItemMatches rejects substring cross-test approvals and accepts name-before-file legacy titles", () => {
-    const plain = setupDecisionRepo(
-      [
-        { test: "src/a.test.ts", name: "adds a row when empty" },
-        { test: "src/b.test.ts", name: "adds a row" },
-      ],
-      [
-        "**Q1 — Task 1 — adds a row when empty:** Planned test was modified by a code step.",
-        "Updated `adds a row when empty` in `src/a.test.ts`. Accept the change?",
-        "```diff",
-        "- // `src/b.test.ts` `adds a row`",
-        "+ expect(rows()).toBe(2);",
-        "```",
-      ],
-    );
-    expect(
-      plain.baselines().get(redKey(1, "src/a.test.ts", "adds a row when empty"))?.fromChange,
-    ).toBe(true);
-    expect(plain.baselines().get(redKey(1, "src/b.test.ts", "adds a row"))?.fromChange).toBe(false);
-    expect(plain.touched()).toEqual(["src/b.test.ts:adds a row"]);
-
-    const noSpans = setupDecisionRepo(
-      [
-        { test: "src/a.test.ts", name: "adds a row when empty" },
-        { test: "src/b.test.ts", name: "adds a row" },
-      ],
-      [
-        "**Q1 — Task 1 — adds a row when empty:** Planned test adds a row when empty was modified by a code step. Accept the change?",
-      ],
-    );
-    expect(noSpans.baselines().get(redKey(1, "src/b.test.ts", "adds a row"))?.fromChange).toBe(
-      false,
-    );
-    expect(noSpans.touched()).toContain("src/b.test.ts:adds a row");
-
-    const nameFirst = setupDecisionRepo(
-      [
-        { test: "src/a.test.ts", name: "adds a row" },
-        { test: "src/b.test.ts", name: "adds a row" },
-      ],
-      [
-        "**Q1 — Task 1 `adds a row` in `src/a.test.ts`:** Planned test `adds a row` in `src/a.test.ts` was modified by a code step. Accept the change?",
-      ],
-    );
-    expect(nameFirst.baselines().get(redKey(1, "src/a.test.ts", "adds a row"))?.fromChange).toBe(
-      true,
-    );
-    expect(nameFirst.baselines().get(redKey(1, "src/b.test.ts", "adds a row"))?.fromChange).toBe(
-      false,
-    );
-    expect(nameFirst.touched()).toEqual(["src/b.test.ts:adds a row"]);
-  });
-
-  it("changedTestItemMatches does not approve a different file or substring test name from a prose or single-span CHANGED_TESTS item", () => {
-    const prose = setupDecisionRepo(
-      [
-        { test: "src/auth.test.ts", name: "validates user session" },
-        { test: "src/admin.test.ts", name: "validates user" },
-        { test: "src/other.test.ts", name: "validates user session" },
-      ],
-      [
-        "**Q1 — Task 1 — validates user session:** Planned test in `src/auth.test.ts` was modified by a code step. Accept the change?",
-      ],
-    );
-    expect(
-      prose.baselines().get(redKey(1, "src/admin.test.ts", "validates user"))?.fromChange,
-    ).toBe(false);
-    expect(
-      prose.baselines().get(redKey(1, "src/other.test.ts", "validates user session"))?.fromChange,
-    ).toBe(false);
-    expect(prose.touched()).toContain("src/admin.test.ts:validates user");
-    expect(prose.touched()).toContain("src/other.test.ts:validates user session");
-
-    const rowsWithEmptyName = prose.buildRows();
-    (rowsWithEmptyName[2]!.changedTests as Array<Record<string, unknown>>).push({
+    const touched = touchedTests(cwd, STATUS, "build", planBody, planAbs);
+    expect(touched.map((t) => t.name)).toEqual([NAME]);
+    // The answered decision approves nothing: the baseline stays the recorded red, so the test
+    // is still reported touched and a takeover task follows.
+    expect(touched[0]).toMatchObject({
       task: 1,
-      test: "src/auth.test.ts",
-      testName: "",
-      reason: "empty name",
-      blob: null,
-      after: null,
-      block: null,
+      test: TEST,
+      fromChange: false,
+      reasons: [],
+      block: blockHash(body(2), NAME),
     });
-    expect(
-      lockBaselines(rowsWithEmptyName, null, {
-        top: prose.repo,
-        statusFile: prose.statusAbs,
-        workflow: "build",
-        planText: prose.planBody,
-        planFile: prose.planAbs,
-      }).has(redKey(1, "src/auth.test.ts", "")),
-    ).toBe(false);
-
-    const singleSpan = setupDecisionRepo(
-      [{ test: "src/other.test.ts", name: "checks permissions" }],
-      [
-        "**Q1 — Task 1 `checks permissions`:** Planned test `checks permissions` was modified by a code step. Accept the change?",
-      ],
-    );
-    expect(
-      singleSpan.baselines().get(redKey(1, "src/other.test.ts", "checks permissions"))?.fromChange,
-    ).toBe(false);
-    expect(singleSpan.touched()).toEqual(["src/other.test.ts:checks permissions"]);
-  });
-
-  it("a CHANGED_TESTS decision does not retroactively approve a later changedTests row recorded after the decision", () => {
-    const TEST = "src/a.test.ts";
-    const NAME = "adds a row";
-    const fixture = setupDecisionRepo(
-      [{ test: TEST, name: NAME }],
-      [
-        `**Q1 — Task 1 \`${TEST}\` \`${NAME}\`:** Planned test \`${TEST}\` \`${NAME}\` was modified by a code step (setup update). Accept the change?`,
-      ],
-    );
-    const approvedBlock = blockHash(fixture.renderFile(TEST, 2), NAME)!;
-    expect(fixture.touched()).toEqual([]);
-    expect(fixture.baselines().get(redKey(1, TEST, NAME))).toEqual(
-      expect.objectContaining({
-        fromChange: true,
-        block: approvedBlock,
-      }),
-    );
-
-    fs.writeFileSync(path.join(fixture.repo, TEST), fixture.renderFile(TEST, 3));
-    const afterPostDecisionBlob = fixture.gitIn("hash-object", "-w", TEST);
-    const postDecisionBlock = blockHash(fixture.renderFile(TEST, 3), NAME)!;
-    fs.appendFileSync(
-      fixture.statusAbs,
-      JSON.stringify({
-        type: "step-done",
-        workflow: "build",
-        step: "build-plan-gaps-remediate",
-        status: "DONE",
-        at: "2026-11-01T05:20:00Z",
-        parentSha: fixture.gitIn("rev-parse", "HEAD"),
-        group: 1,
-        attempt: 1,
-        artifacts: ["logs/build-plan-gaps-remediate-1-log.md"],
-        changedTests: [
-          {
-            task: 1,
-            test: TEST,
-            testName: NAME,
-            reason: "post-decision weakening",
-            blob: fixture.afterBlobs.get(TEST)!,
-            after: afterPostDecisionBlob,
-            block: postDecisionBlock,
-          },
-        ],
-      }) + "\n",
-    );
-    fixture.gitIn("add", TEST, fixture.STATUS);
-    fixture.gitIn("commit", "-q", "-m", "chore(1-x): post-decision changedTests");
-
-    expect(fixture.baselines().get(redKey(1, TEST, NAME))).toEqual(
-      expect.objectContaining({
-        fromChange: true,
-        block: approvedBlock,
-        reasons: ["setup update"],
-      }),
-    );
-    expect(fixture.touched()).toEqual([`${TEST}:${NAME}`]);
   });
 });
diff --git a/.bkit/core/engine/commands/workflow/tests.ts b/.bkit/core/engine/commands/workflow/tests.ts
index e17102f80..a91162d33 100644
--- a/.bkit/core/engine/commands/workflow/tests.ts
+++ b/.bkit/core/engine/commands/workflow/tests.ts
@@ -69,12 +69,10 @@ import {
   isEngineAppendedGroupTitle,
   parsePlanBlocks,
   reuseInventory,
-  spansOf,
   spanValue,
   supersessionInventory,
   type PlanTaskBlock,
 } from "./plan-blocks.js";
-import { decisionFileHeader, decisionItems, type ReadText } from "./open-decision.js";
 import { PLAN_TESTS_STEP, writeStepRow } from "./steps.js";
 import { activeRunStart } from "./counters.js";
 import {
@@ -86,6 +84,7 @@ import {
   fileHash,
   inventoryJunitReports,
   reportFailures,
+  publishTargetProblem,
   resolvePreservingLeaf,
   runGateUnderLock,
   runTestFile,
@@ -382,94 +381,6 @@ function withStatusAppendLock<T>(
   });
 }
 
-function checkoutRelativeForContainment(top: string, absTarget: string): string | null {
-  const resolvedTop = path.resolve(top);
-  const direct = path.relative(resolvedTop, absTarget);
-  if (
-    direct === "" ||
-    (direct !== ".." && !direct.startsWith(`..${path.sep}`) && !path.isAbsolute(direct))
-  ) {
-    return direct.split(path.sep).join("/");
-  }
-  if (!fs.lstatSync(resolvedTop, { throwIfNoEntry: false })) return null;
-  const realTop = fs.realpathSync(resolvedTop);
-  const parsed = path.parse(absTarget);
-  const rest = absTarget.slice(parsed.root.length).split(path.sep).filter(Boolean);
-  let prefix = parsed.root;
-  for (let i = 0; i < rest.length; i++) {
-    prefix = path.join(prefix, rest[i]!);
-    if (!fs.lstatSync(prefix, { throwIfNoEntry: false })) break;
-    let realPrefix: string;
-    try {
-      realPrefix = fs.realpathSync(prefix);
-    } catch (err) {
-      const code = (err as NodeJS.ErrnoException).code;
-      if (code === "ENOENT" || code === "ENOTDIR" || code === "ELOOP") return null;
-      throw err;
-    }
-    if (realPrefix === realTop) {
-      return rest.slice(i + 1).join("/");
-    }
-  }
-  return null;
-}
-
-function publishTargetProblem(
-  top: string,
-  targetPath: string,
-  kind: "file" | "dir",
-): string | null {
-  const abs = path.resolve(targetPath);
-  const parsed = path.parse(abs);
-  const absSegments = abs.slice(parsed.root.length).split(path.sep).filter(Boolean);
-  let parentExists = true;
-  let walk = parsed.root;
-  for (const seg of absSegments.slice(0, -1)) {
-    walk = path.join(walk, seg);
-    const lst = fs.lstatSync(walk, { throwIfNoEntry: false });
-    if (lst === undefined) {
-      parentExists = false;
-      break;
-    }
-    if (lst.isDirectory()) continue;
-    if (lst.isSymbolicLink()) {
-      const targetStat = fs.statSync(walk, { throwIfNoEntry: false });
-      if (targetStat?.isDirectory()) continue;
-    }
-    return `refusing to traverse non-directory ancestor at ${targetPath}`;
-  }
-  const leafStat = parentExists ? fs.lstatSync(abs, { throwIfNoEntry: false }) : undefined;
-  if (leafStat !== undefined) {
-    if (kind === "file" ? !leafStat.isFile() : !leafStat.isDirectory()) {
-      return `refusing to overwrite symlink or non-${kind === "file" ? "regular file" : "directory"} at ${targetPath}`;
-    }
-  }
-  const rel = checkoutRelativeForContainment(top, abs);
-  if (rel !== null) {
-    if (rel === "") {
-      return `refusing to overwrite checkout root at ${targetPath}`;
-    }
-    const realTop =
-      fs.statSync(top, { throwIfNoEntry: false }) !== undefined
-        ? fs.realpathSync(top)
-        : resolvePreservingLeaf(top);
-    const parts = rel.split("/");
-    let cur = realTop;
-    for (const seg of parts.slice(0, -1)) {
-      cur = path.join(cur, seg);
-      const st = fs.lstatSync(cur, { throwIfNoEntry: false });
-      if (st !== undefined && !st.isDirectory()) {
-        return `refusing to traverse symlinked directory inside checkout for ${targetPath}`;
-      }
-    }
-    const expected = path.join(realTop, ...parts);
-    if (resolvePreservingLeaf(abs) !== expected) {
-      return `refusing to traverse symlinked ancestor inside checkout for ${targetPath}`;
-    }
-  }
-  return null;
-}
-
 function assertPublishTargetSafe(top: string, targetPath: string, kind: "file" | "dir"): void {
   const problem = publishTargetProblem(top, targetPath, kind);
   if (problem !== null) throw new Error(problem);
@@ -831,345 +742,20 @@ export interface LockBaseline extends RedTest {
   origin: string | null;
 }
 
-/** Context needed to check whether a retained `changedTests` entry was approved by the owner. */
-export interface LockApprovalContext {
-  top: string;
-  statusFile: string;
-  workflow: string;
-  planText?: string;
-  planFile?: string;
-}
-
-const ACCEPTED_DECISION = /^Accept(?: \(assumed\))?(?:$|[ \t]+—)/;
-
-const ITEM_BODY_STOP =
-  /^\s*(?:`{3,}|~{3,}|[A-Z]\)[ \t]+|(?:Options|Recommended|Default if unanswered|Decision|Fix task|Rejected|Deferred):[ \t]*)/;
-
-const TEST_FILE_SPAN = /(?:^|\/)(?:__tests__\/|test_)|(?:\.(?:test|spec)|_test)\.[^/\s]+$|\.bats$/i;
-
-function strippedTaskTitle(title: string, withSingleSpan = false): string | null {
-  const pattern = withSingleSpan
-    ? new RegExp(String.raw`^\s*Task\s+\d+\s*\(?${CODE_SPAN}\)?\s*(?:[—–:-]\s*|\s+)(.+?)\s*$`, "i")
-    : /^\s*Task\s+\d+\s*(?:[—–:-]\s*|\s+)(.+?)\s*$/i;
-  const m = pattern.exec(title);
-  const candidate = (withSingleSpan ? m?.[2] : m?.[1])?.trim() ?? "";
-  return candidate === "" ? null : candidate;
-}
-
-function changedTestItemMatches(
-  title: string,
-  itemText: string,
-  task: number,
-  test: string,
-  testName: string,
-): boolean {
-  if (test.trim() === "" || testName.trim() === "") return false;
-  const proseLines: string[] = [];
-  for (const line of itemText.split(/\r?\n/)) {
-    if (ITEM_BODY_STOP.test(line)) break;
-    proseLines.push(line);
-  }
-  const proseText = proseLines.join("\n");
-  const taskMatch = /\bTask\s+(\d+)\b/i.exec(title) ?? /\bTask\s+(\d+)\b/i.exec(proseText);
-  if (taskMatch === null || Number(taskMatch[1]) !== task) return false;
-
-  const normTest = path.posix.normalize(test);
-  const titleSpans = spansOf(title).filter((s) => s !== "");
-  if (titleSpans.length >= 2) {
-    const s0 = titleSpans[0]!;
-    const s1 = titleSpans[1]!;
-    return (
-      (path.posix.normalize(s0) === normTest && sameTestName(s1, testName)) ||
-      (sameTestName(s0, testName) && path.posix.normalize(s1) === normTest)
-    );
-  }
-
-  const headPrefix = /^\*\*Q\d+ — .+?:\*\*[ \t]*/.exec(proseText);
-  const bodyProse = headPrefix === null ? proseText : proseText.slice(headPrefix[0].length);
-  const bodySpans = spansOf(bodyProse).filter((s) => s !== "");
-
-  if (titleSpans.length === 1) {
-    const only = titleSpans[0]!;
-    if (sameTestName(only, testName)) {
-      const otherSpans = bodySpans.filter((s) => !sameTestName(s, testName));
-      return (
-        otherSpans.some((s) => path.posix.normalize(s) === normTest) &&
-        !otherSpans.some((s) => TEST_FILE_SPAN.test(s) && path.posix.normalize(s) !== normTest)
-      );
-    }
-    if (path.posix.normalize(only) === normTest) {
-      if (bodySpans.some((s) => TEST_FILE_SPAN.test(s) && path.posix.normalize(s) !== normTest))
-        return false;
-      const proseName = strippedTaskTitle(title, true);
-      return (
-        (proseName !== null && sameTestName(proseName, testName)) ||
-        bodySpans.some((s) => path.posix.normalize(s) !== normTest && sameTestName(s, testName))
-      );
-    }
-    return false;
-  }
-
-  if (bodySpans.length >= 2) {
-    const b0 = bodySpans[0]!;
-    const b1 = bodySpans[1]!;
-    if (
-      (path.posix.normalize(b0) === normTest && sameTestName(b1, testName)) ||
-      (sameTestName(b0, testName) && path.posix.normalize(b1) === normTest)
-    ) {
-      const rest = bodySpans.slice(2);
-      return !rest.some((s) => TEST_FILE_SPAN.test(s) && path.posix.normalize(s) !== normTest);
-    }
-  }
-
-  const proseName = strippedTaskTitle(title);
-  if (proseName === null || !sameTestName(proseName, testName)) return false;
-  const otherSpans = bodySpans.filter((s) => !sameTestName(s, testName));
-  return (
-    otherSpans.some((s) => path.posix.normalize(s) === normTest) &&
-    !otherSpans.some((s) => TEST_FILE_SPAN.test(s) && path.posix.normalize(s) !== normTest)
-  );
-}
-
-function decisionCommitAllowed(top: string, rel: string, statusRel: string): boolean {
-  const lastSha = git(top, ["log", "-n", "1", "--format=%H", "HEAD", "--", rel]);
-  if (lastSha === null || !isGitObjectSha(lastSha)) return false;
-  const blame = git(top, ["blame", "--porcelain", "HEAD", "--", rel]);
-  if (blame === null) return false;
-  const shas = new Set<string>([
-    lastSha,
-    ...[...blame.matchAll(/^([0-9a-f]{40,64}) \d+ \d+/gm)].map((m) => m[1]!),
-  ]);
-  if ([...shas].some((s) => /^0+$/.test(s))) return false;
-  for (const sha of shas) {
-    const files = (git(top, ["show", "--name-only", "--format=", sha]) ?? "")
-      .split("\n")
-      .filter(Boolean);
-    if (!files.includes(statusRel)) continue;
-    const afterRes = runGit(top, ["show", `${sha}:${statusRel}`]);
-    if (!afterRes.ok) return false;
-    const parentRes = runGit(top, ["rev-parse", "--verify", `${sha}^`]);
-    const beforeRes = parentRes.ok
-      ? runGit(top, ["show", `${parentRes.stdout}:${statusRel}`])
-      : null;
-    const beforeText = beforeRes !== null && beforeRes.ok ? beforeRes.stdout : "";
-    if (!afterRes.stdout.startsWith(beforeText)) return false;
-    const addedLines = afterRes.stdout
-      .slice(beforeText.length)
-      .split(/\r?\n/)
-      .filter((l) => l.trim() !== "");
-    if (addedLines.length === 0) continue;
-    const addedRows: Array<Record<string, unknown>> = [];
-    for (const line of addedLines) {
-      const parsed = parseJson(line);
-      if (!parsed.ok || typeof parsed.value !== "object" || parsed.value === null) return false;
-      addedRows.push(parsed.value as Record<string, unknown>);
-    }
-    const lastRow = addedRows.at(-1);
-    if (
-      lastRow !== undefined &&
-      lastRow.type === "step-done" &&
-      CODE_STEPS.has(String(lastRow.step))
-    )
-      return false;
-  }
-  return true;
-}
-
-function decisionApprovalRowIndex(
-  rows: Array<Record<string, unknown>>,
-  workflow: string,
-  decisionFileName: string,
-  questionNumber: number,
-): number {
-  const decisionStep = `${workflow}-decision`;
-  let firstCountsIdx = -1;
-  let stepIdx = -1;
-  let answerIdx = -1;
-  for (const [i, r] of rows.entries()) {
-    if (r.workflow !== undefined && r.workflow !== workflow) continue;
-    if (
-      r.type === "decision-counts" &&
-      typeof r.file === "string" &&
-      path.basename(r.file) === decisionFileName &&
-      firstCountsIdx < 0
-    ) {
-      firstCountsIdx = i;
-    } else if (
-      r.type === "decision-answer" &&
-      typeof r.file === "string" &&
-      path.basename(r.file) === decisionFileName &&
-      (r.q === undefined || Number(r.q) === questionNumber) &&
-      r.rejected !== true &&
-      answerIdx < 0
-    ) {
-      answerIdx = i;
-    } else if (
-      r.type === "step-done" &&
-      r.step === decisionStep &&
-      Array.isArray(r.artifacts) &&
-      r.artifacts.some((a) => typeof a === "string" && path.basename(a) === decisionFileName)
-    ) {
-      stepIdx = i;
-    }
-  }
-  if (stepIdx >= 0) return stepIdx;
-  if (firstCountsIdx >= 0) return firstCountsIdx;
-  return answerIdx;
-}
-
-function buildChangedTestApprovals(
-  rows: Array<Record<string, unknown>>,
-  approval: LockApprovalContext | undefined,
-): (
-  task: number,
-  test: string,
-  testName: string,
-  rowRun: number,
-  changedRowIndex: number,
-) => boolean {
-  if (approval === undefined) return () => false;
-  const statusAbs = path.resolve(approval.top, approval.statusFile);
-  const logDir = path.dirname(statusAbs);
-  const logDirRel = repoRel(approval.top, approval.top, logDir);
-  const statusRel = repoRel(approval.top, approval.top, statusAbs);
-  const startedCount = rows.filter(
-    (r) =>
-      r.type === "workflow-started" &&
-      (r.workflow === undefined || r.workflow === approval.workflow),
-  ).length;
-  const currentRun = startedCount > 0 ? startedCount : 1;
-  const decisionPattern = new RegExp(
-    `^${escapeRegExp(approval.workflow)}-decision-([1-9][0-9]*)-([0-9]+)\\.md$`,
-  );
-  const headCache = new Map<string, string | null>();
-  const readHead = (normRel: string): string | null => {
-    if (!headCache.has(normRel)) {
-      const shown = runGit(approval.top, ["show", `HEAD:${normRel}`]);
-      headCache.set(normRel, shown.ok ? shown.stdout : null);
-    }
-    return headCache.get(normRel)!;
-  };
-  const read: ReadText = (relPath) => {
-    const norm = path.posix.normalize(relPath.split(path.sep).join("/"));
-    if (norm === statusRel) {
-      return fs.existsSync(statusAbs) ? fs.readFileSync(statusAbs, "utf-8") : null;
-    }
-    return readHead(norm);
-  };
-  const decisionApprovedItems: Array<{
-    run: number;
-    rowIndex: number;
-    title: string;
-    text: string;
-  }> = [];
-  if (!logDirRel.startsWith("../") && !path.isAbsolute(logDirRel)) {
-    const treeSpec = logDirRel === "" ? "HEAD" : `HEAD:${logDirRel}`;
-    const tree = runGit(approval.top, ["ls-tree", "--name-only", treeSpec]);
-    if (tree.ok) {
-      const files = tree.stdout
-        .split(/\r?\n/)
-        .filter(Boolean)
-        .map((f) => {
-          const m = decisionPattern.exec(f);
-          return m === null ? null : { f, run: Number(m[1]), seq: Number(m[2]) };
-        })
-        .filter(
-          (x): x is { f: string; run: number; seq: number } =>
-            x !== null && x.run >= 1 && x.run <= currentRun,
-        )
-        .sort((a, b) => a.run - b.run || a.seq - b.seq);
-      for (const { f, run } of files) {
-        const rel = logDirRel === "" ? f : `${logDirRel}/${f}`;
-        if (!decisionCommitAllowed(approval.top, rel, statusRel)) continue;
-        if (decisionFileHeader(read, rel).Question !== "CHANGED_TESTS") continue;
-        for (const item of decisionItems(read, rel)) {
-          if (item.rejected || item.decision === null || !ACCEPTED_DECISION.test(item.decision))
-            continue;
-          const rowIndex = decisionApprovalRowIndex(rows, approval.workflow, f, item.n);
-          if (rowIndex < 0) continue;
-          decisionApprovedItems.push({
-            run,
-            rowIndex,
-            title: item.title,
-            text: item.text,
-          });
-        }
-      }
-    }
-  }
-  const exceptionApproved: Array<{ task: number; test: string; name: string }> = [];
-  const candidatePlanFile =
-    approval.planFile ??
-    (fs.existsSync(runPlanPath(statusAbs)) ? runPlanPath(statusAbs) : undefined);
-  const planText =
-    approval.planText ??
-    (candidatePlanFile !== undefined && fs.existsSync(candidatePlanFile)
-      ? fs.readFileSync(candidatePlanFile, "utf-8")
-      : undefined);
-  if (
-    planText !== undefined &&
-    candidatePlanFile !== undefined &&
-    fs.existsSync(candidatePlanFile)
-  ) {
-    const planRel = repoRel(approval.top, approval.top, candidatePlanFile);
-    for (const s of readTestFirst(planText)) {
-      if (s.kind !== "test" || s.exception === undefined) continue;
-      if (exceptionRefusal(approval.top, planRel, s.exception.lines, statusRel) !== null) continue;
-      for (const t of s.exception.tests) {
-        exceptionApproved.push({ task: s.task, test: path.posix.normalize(t.test), name: t.name });
-      }
-    }
-  }
-  return (task, test, testName, rowRun, changedRowIndex) => {
-    const norm = path.posix.normalize(test);
-    if (
-      exceptionApproved.some(
-        (e) => e.task === task && e.test === norm && sameTestName(e.name, testName),
-      )
-    )
-      return true;
-    return decisionApprovedItems.some(
-      (it) =>
-        it.run >= rowRun &&
-        it.run <= currentRun &&
-        it.rowIndex > changedRowIndex &&
-        changedTestItemMatches(it.title, it.text, task, norm, testName),
-    );
-  };
-}
-
 /**
  * The lock's baseline per planned test, from the status rows in order: every `build-tests-red`
- * entry (a proven red is never replaced by an unproven result for the same lines) and every
- * approved `changedTests` record of a code step; the latest per key wins. `planned` (the
- * plan-named key set) limits the keys; null keeps them all.
+ * entry (a proven red is never replaced by an unproven result for the same lines); the latest
+ * per key wins. A code step's `changedTests` record is never approved, so it moves no baseline.
+ * `planned` (the plan-named key set) limits the keys; null keeps them all.
  */
 export function lockBaselines(
   rows: Array<Record<string, unknown>>,
   planned: Set<string> | null,
-  approval?: LockApprovalContext,
 ): Map<string, LockBaseline> {
   const out = new Map<string, LockBaseline>();
   /** The newest blob any red recorded per test file (a later tests step's additions included). */
   const newestBlob = new Map<string, string>();
-  let startedRuns = 0;
-  let approvedChange:
-    | ((
-        task: number,
-        test: string,
-        testName: string,
-        rowRun: number,
-        changedRowIndex: number,
-      ) => boolean)
-    | undefined;
-  for (const [rowIndex, row] of rows.entries()) {
-    if (
-      row.type === "workflow-started" &&
-      (approval === undefined || row.workflow === undefined || row.workflow === approval.workflow)
-    ) {
-      startedRuns += 1;
-      continue;
-    }
+  for (const row of rows) {
     if (row.type !== "step-done") continue;
     if (row.step === RED_STEP && typeof row.group === "number") {
       for (const t of redTestsOf(row)) {
@@ -1207,35 +793,6 @@ export function lockBaselines(
             });
       }
     }
-    if (CODE_STEPS.has(String(row.step)) && Array.isArray(row.changedTests)) {
-      const rowRun = startedRuns > 0 ? startedRuns : 1;
-      approvedChange ??= buildChangedTestApprovals(rows, approval);
-      for (const c of row.changedTests as Array<Record<string, unknown>>) {
-        if (typeof c.task !== "number" || typeof c.test !== "string" || c.test.trim() === "")
-          continue;
-        if (typeof c.testName !== "string" || c.testName.trim() === "") continue;
-        if (typeof c.reason !== "string" || c.reason === "") continue;
-        if (!approvedChange(c.task, c.test, c.testName, rowRun, rowIndex)) continue;
-        const key = redKey(c.task, c.test, c.testName);
-        if (planned !== null && !planned.has(key)) continue;
-        const earlier = out.get(key);
-        out.set(key, {
-          task: c.task,
-          test: c.test,
-          testName: c.testName,
-          state: "red",
-          blob: null,
-          block: typeof c.block === "string" ? c.block : null,
-          fromChange: true,
-          text: typeof c.after === "string" ? c.after : null,
-          origin: earlier?.origin ?? (typeof c.blob === "string" ? c.blob : null),
-          reasons: [
-            ...(earlier?.reasons ?? []),
-            ...(typeof c.reason === "string" ? [c.reason] : []),
-          ],
-        });
-      }
-    }
   }
   // A test no line names (block null) is locked by its whole file, against the file's newest red blob.
   for (const b of out.values()) {
@@ -1248,7 +805,7 @@ export function lockBaselines(
   return out;
 }
 
-/** The code and remediation steps of a build run whose approved `changedTests` records move baselines. */
+/** The code and remediation steps of a build run. */
 export const CODE_STEPS = new Set([
   "build-plan-tasks",
   "build-plan-gaps-remediate",
@@ -1333,7 +890,6 @@ function requireOpenPlanTestsStep(file: string, workflow: string, group: number)
     }
     if (r.type !== "step-done") continue;
     if (r.step === PLAN_TESTS_STEP && r.group === group) {
-      if (r.uncommitted === true) continue;
       open = r.status === undefined || r.status === "DONE";
     } else {
       open = false;
@@ -1381,7 +937,6 @@ export function touchedTests(
   file: string,
   workflow: string,
   plan?: string,
-  planFile?: string,
 ): Array<TouchedDetail & { reasons: string[] }> {
   const touched: Array<TouchedDetail & { reasons: string[] }> = [];
   const texts = new Map<string, string | null>();
@@ -1397,13 +952,7 @@ export function touchedTests(
     : fs.existsSync(path.join(top, file))
       ? path.join(top, file)
       : path.resolve(file);
-  for (const t of lockBaselines(workflowRows(statusAbs, workflow), plannedKeys(plan), {
-    top,
-    statusFile: statusAbs,
-    workflow,
-    planText: plan,
-    planFile,
-  }).values()) {
+  for (const t of lockBaselines(workflowRows(statusAbs, workflow), plannedKeys(plan)).values()) {
     const now = blockHash(textOf(t.test), t.testName);
     const hit = (wholeFile: boolean) =>
       touched.push({
@@ -2697,17 +2246,6 @@ interface Unproven {
   detail: string;
 }
 
-/** A planned-test change retained from an earlier code-step record. */
-interface Changed {
-  task: number;
-  test: string;
-  name: string;
-  reason: string;
-  /** The test's own-line diff from its baseline; null when a side cannot be read. */
-  diff: string | null;
-  additive: boolean | null;
-}
-
 /**
  * A planned test a later task took over: `from` is the earlier owner; `diff` / `additive`
  * compare the test's own lines at the owner's red with the file now (null when a side
@@ -2884,7 +2422,6 @@ function writeAuditReport(
     unproven: Unproven[];
     updated: Updated[];
     takenOver: TakenOver[];
-    changed: Changed[];
     outputs: Array<{ test: string; tail: string }>;
   },
 ): void {
@@ -2959,14 +2496,6 @@ function writeAuditReport(
     out.push(
       `- Task ${u.task} \`${u.test}\` "${u.name}" — ${u.detail}; the owner answers it at the end of the build`,
     );
-  if (o.changed.length > 0) out.push("", "## Changed by a code step", "");
-  for (const c of o.changed) {
-    out.push(`- Task ${c.task} \`${c.test}\` "${c.name}" — recorded code-step change: ${c.reason}`);
-    if (c.diff !== null) {
-      const fence = fenceFor(c.diff);
-      out.push("", `  ${fence}diff`, ...c.diff.split("\n").map((l) => `  ${l}`), `  ${fence}`, "");
-    }
-  }
   for (const t of o.outputs) {
     const fence = fenceFor(t.tail);
     out.push("", `## Runner output — \`${t.test}\``, "", fence, t.tail, fence);
@@ -4189,13 +3718,7 @@ export const testsCommand: CommandSpec = {
         // retry, a handover or a task added to the group runs only what is left, and an edit
         // to another test of the same file costs no proof. A test whose lines could not be
         // found, and rows from before per-test locking, stand while the whole file is unchanged.
-        const proven = lockBaselines(workflowRows(status, workflow), null, {
-          top,
-          statusFile: status,
-          workflow,
-          planText,
-          planFile: plan === undefined ? undefined : path.resolve(ctx.cwd, plan),
-        });
+        const proven = lockBaselines(workflowRows(status, workflow), null);
         const textOf = (test: string) => {
           const abs = path.join(top, test);
           return fs.existsSync(abs) ? fs.readFileSync(abs, "utf-8") : null;
@@ -4469,8 +3992,6 @@ export const testsCommand: CommandSpec = {
           "[{task, test, name, reason}]: tests the tests step accepted as passing before any task code (passed-accepted on the red row); no red is due for them",
         unproven:
           "[{task, test, name, detail}]: tests with no proven red (no build-tests-red row, or a state other than red, red-not-loaded, updated or passed-accepted) and no honoured TEST EXCEPTION; never a gap — the owner answers them once, at the end of the build",
-        changed:
-          "[{task, test, name, reason, diff, additive}]: retained changedTests records from earlier code steps, with each test's own-line diff and whether it only adds lines; advisory evidence",
         takenOver:
           "[{task, from, test, name, state, diff, additive}]: planned tests a later task took over (a red entry with from); diff / additive compare the test's own lines at the earlier owner's red with the file now (null when a side cannot be read); never a gap, never unproven",
         updated:
@@ -4507,32 +4028,6 @@ export const testsCommand: CommandSpec = {
             ? `\`${BKIT_TEST_FILE_SCRIPT}\` is not declared in package.json`
             : undefined);
         const statusPath = statusFile(ctx);
-        const planAbs = plan === undefined ? undefined : path.resolve(ctx.cwd, plan);
-        const approval: LockApprovalContext = {
-          top,
-          statusFile: statusPath,
-          workflow,
-          planText,
-          planFile: planAbs,
-        };
-        const changed: Changed[] = [
-          ...lockBaselines(
-            workflowRows(statusPath, workflow),
-            plannedKeys(planText),
-            approval,
-          ).values(),
-        ]
-          .filter((b) => b.fromChange && b.reasons.length > 0)
-          .map((b) => ({
-            task: b.task,
-            test: b.test,
-            name: b.testName,
-            reason: b.reasons.join("; "),
-            ...(() => {
-              const d = baselineDiff(top, b.origin, b.test, b.testName);
-              return { diff: d?.diff ?? null, additive: d?.additive ?? null };
-            })(),
-          }));
         const empty = {
           verdict: null,
           rows: [],
@@ -4542,7 +4037,6 @@ export const testsCommand: CommandSpec = {
           unproven: [],
           updated: [],
           takenOver: [],
-          changed,
           outputs: [],
         };
         if (reason !== undefined) {
@@ -4557,7 +4051,6 @@ export const testsCommand: CommandSpec = {
             unproven: [],
             updated: [],
             takenOver: [],
-            changed,
             log: logArg,
           });
           ctx.log(`test-first not enforced: ${reason}`);
@@ -4565,11 +4058,9 @@ export const testsCommand: CommandSpec = {
         }
 
         const reds = redEntries(statusPath, workflow);
-        const drifted = new Set(
-          touchedTests(top, statusPath, workflow, planText, planAbs).map((c) =>
-            redKey(c.task, c.test, c.name),
-          ),
-        );
+        const touched = touchedTests(top, statusPath, workflow, planText);
+        const drifted = new Set(touched.map((c) => redKey(c.task, c.test, c.name)));
+        const audited = new Set<string>();
         const groupOf = (task: number) => parsed.tasks.find((b) => b.task === task)?.group;
         const landed: Landed[] = [];
         const unproven: Unproven[] = [];
@@ -4671,6 +4162,7 @@ export const testsCommand: CommandSpec = {
               else unproven.push({ task: s.task, test: t.test, name: t.name, detail });
             };
             const key = redKey(s.task, t.test, t.name);
+            audited.add(key);
             const red = reds.get(key);
             if (red === undefined)
               noRed(
@@ -4682,7 +4174,7 @@ export const testsCommand: CommandSpec = {
             ) {
               row.red = "changed";
               noRed(
-                "the test's lines changed after its recorded red without an approved takeover, CHANGED_TESTS decision or TEST EXCEPTION",
+                "the test's lines changed after its recorded red without an approved takeover or TEST EXCEPTION",
               );
             } else if (red.state === "passed-accepted") {
               row.red = red.state;
@@ -4729,6 +4221,16 @@ export const testsCommand: CommandSpec = {
               `\`${plan}:${e.line}\` ${e.message} — tests there were not audited; the plan's blocks need fixing`,
             ),
           );
+        // A planned test of a group this audit skips still holds its recorded lines.
+        for (const c of touched)
+          if (!audited.has(redKey(c.task, c.test, c.name)))
+            unproven.push({
+              task: c.task,
+              test: c.test,
+              name: c.name,
+              detail:
+                "the test's lines changed after its recorded red without an approved takeover or TEST EXCEPTION",
+            });
         const verdict = verdictOf(gaps);
         writeAuditReport(log, {
           enforced: true,
@@ -4741,7 +4243,6 @@ export const testsCommand: CommandSpec = {
           unproven,
           updated,
           takenOver,
-          changed,
           outputs,
         });
         ctx.emit({
@@ -4753,7 +4254,6 @@ export const testsCommand: CommandSpec = {
           unproven,
           updated,
           takenOver,
-          changed,
           log: logArg,
         });
         ctx.log(
diff --git a/.bkit/core/engine/render/__snapshots__/bkit-build.none.txt b/.bkit/core/engine/render/__snapshots__/bkit-build.none.txt
index ec15a9f8a..8d619ffb5 100644
--- a/.bkit/core/engine/render/__snapshots__/bkit-build.none.txt
+++ b/.bkit/core/engine/render/__snapshots__/bkit-build.none.txt
@@ -242,7 +242,7 @@ An unconfigured host keeps its wait mechanism.
      - **If** any asked item still lacks a decision, a hard blocker answered `Fix now` with no direction included:
        - Discuss the follow-ups with the owner; ask a `Fix now` with no direction what it should do.
        - Record the wait with the `owner-pause` block above.
-       - End the turn and wait for the answers.
+       - **Wait:** End the turn and wait for the answers.
      - **Else** → step 5.
 5. Apply each decision:
    - **If** the file is a reopened `DECIDED` / `ASSUMED` one → an item `"{BKIT}" decisions answers --file=…` lists as answered was applied in an earlier pass: write nothing already written — no second `docs/decisions.jsonl` row, no second title suffix, no second `TEST EXCEPTION`; a plan tick already made stays.
diff --git a/.bkit/core/engine/render/__snapshots__/bkit-plan.none.txt b/.bkit/core/engine/render/__snapshots__/bkit-plan.none.txt
index 38ad3d83c..1d14b1713 100644
--- a/.bkit/core/engine/render/__snapshots__/bkit-plan.none.txt
+++ b/.bkit/core/engine/render/__snapshots__/bkit-plan.none.txt
@@ -426,9 +426,9 @@ Before generating, ask the engine for this step's invocation id and keep the pri
      ```
      Route — first match wins:
      - **If** exit 0 → the next bullet.
-     - **If** this is the second exit 1 → tell the user what `{OUTBOX}/plan-answers-check.md` names, and commit nothing from this round.
+     - **No commit:** **If** this is the second exit 1 → tell the user what `{OUTBOX}/plan-answers-check.md` names; commit nothing from this round.
      - **If** exit 1 → invoke `@bkit-plan-update` again with Context `"Fix only what '{OUTBOX}/plan-answers-check.md' names; edit only those lines, do not seed the file again."`, Update: `docs/plans/{YYYYMM}/{FID}-plan.md` → re-run this sub-step.
-     - **Else** → tell the user what the command printed, and commit nothing from this round.
+     - **No commit:** **Else** → tell the user what the command printed; commit nothing from this round.
    - Commit `docs/plans/{YYYYMM}/{FID}-plan.md`, `docs/plans/{YYYYMM}/logs/{FID}/plan-answers-{RUN}.md`, `docs/plans/{YYYYMM}/logs/{FID}/status.jsonl` and, when a row was written, `docs/decisions.jsonl` on `dev`, those files only, with the message `docs({FID}): owner answers bkit [skip ci]`. NEVER push.
 
 ### 🔒 Gate 8 — Close Workflow
diff --git a/.bkit/core/engine/render/__snapshots__/bkit-ship.none.txt b/.bkit/core/engine/render/__snapshots__/bkit-ship.none.txt
index 08bfbfddf..ac6d6928f 100644
--- a/.bkit/core/engine/render/__snapshots__/bkit-ship.none.txt
+++ b/.bkit/core/engine/render/__snapshots__/bkit-ship.none.txt
@@ -307,7 +307,7 @@ _No tracker connected, skip step._
    - For each entry of `ASSUMED_ITEMS`, in order, numbered from 1: `**Q{n} — {title}:** accepted without you during build ({reason}). Confirm it?`, then the option lines, each on its own line:
      A) Confirm — the accept is recorded as yours, as a decision row
      B) Reject — the item is written as a needs-decision deferral
-   - Then `Recommended: none — only you can accept it`, then `Default if unanswered: written as a needs-decision deferral`.
+   - **Owner only:** `Recommended: none — only you can accept it`, then `Default if unanswered: written as a needs-decision deferral`.
    - End the message with the line `Reply with a letter per question. Ship merges either way; anything you do not confirm is written as a needs-decision deferral.`
 
    Then record the wait → end turn → wait for answers:
diff --git a/.bkit/core/prompts/bkit-ship-conflict-resolve.md b/.bkit/core/prompts/bkit-ship-conflict-resolve.md
index 0b191bb1f..c28643293 100644
--- a/.bkit/core/prompts/bkit-ship-conflict-resolve.md
+++ b/.bkit/core/prompts/bkit-ship-conflict-resolve.md
@@ -119,21 +119,7 @@ autoCompactWindow: 300000
     - Confirm that the working tree is clean with `git status --short`.
     - Write the `.rebase-failed` sentinel file:
       ```bash
-      top="$(cd "$(git rev-parse --show-toplevel)" && pwd -P)" || exit 1
-      dir="$(dirname "{STATUS}")"
-      case "$dir" in /*) ;; *) dir="$(pwd -P)/$dir" ;; esac
-      case "$dir/" in "$top/"*) rel="${dir%/}/"; rel="${rel#"$top/"}" ;; *) exit 1 ;; esac
-      case "/$rel" in */../*|*/.[gG][iI][tT]/*) exit 1 ;; esac
-      cur="$top"
-      while [ -n "$rel" ]; do
-        seg="${rel%%/*}"; rel="${rel#*/}"
-        case "$seg" in ""|.) continue ;; esac
-        cur="$cur/$seg"
-        [ ! -L "$cur" ] || exit 1
-        [ -d "$cur" ] || mkdir "$cur" || exit 1
-      done
-      f="$(dirname "{STATUS}")/.rebase-failed"
-      [ ! -L "$f" ] && { [ ! -e "$f" ] || [ -f "$f" ]; } && touch "$(dirname "{STATUS}")/.rebase-failed"
+      mkdir -p "$(dirname "{STATUS}")" && touch "$(dirname "{STATUS}")/.rebase-failed"
       ```
     - Append the log entry `ABORTED — clean tree restored`.
 
diff --git a/.bkit/friction.jsonl b/.bkit/friction.jsonl
index 26ddd0f1b..71c61b3b6 100644
--- a/.bkit/friction.jsonl
+++ b/.bkit/friction.jsonl
@@ -53,3 +53,7 @@
 {"schema":3,"ts":1796598257246,"kind":"friction","key":"steps-finish-generate/build-plan-tasks","repo":"cbartens/bkit","bkit":{"version":"6.2.0"},"by":{"workflow":"build","step":"build-plan-tasks"},"category":"agent-rework","scope":"bkit-repo","severity":"LOW","summary":"bkit:generate failed at a code step's finish","description":"`bkit steps finish` ran the repo's `bkit:generate` for build-plan-tasks and it exited 1; the step landed and the generated output may be stale.","source":"orchestrator","status":"OPEN","run":{"parentSha":"45399c5e80d5971b983db416428e01b385a36ffe"},"recurrenceCount":6,"lastConfirmed":1796598257246}
 {"schema":3,"ts":1796601272616,"kind":"friction","key":"owner-pause/build.decision","repo":"cbartens/bkit","bkit":{"version":"6.2.0"},"by":{"workflow":"build","step":"owner-pause"},"category":"human-confirm","scope":"bkit-repo","severity":"LOW","summary":"build paused for the owner at build.decision","description":"The build workflow stopped and asked the owner (`owner-pause` at build.decision).","source":"orchestrator","status":"OPEN","run":{"parentSha":"1f40a58cce0ee871dd4265ed0c615173053f6a19"},"recurrenceCount":15,"lastConfirmed":1796601272616}
 {"schema":3,"ts":1796611325200,"kind":"friction","key":"steps-finish-generate/build-plan-tasks","repo":"cbartens/bkit","bkit":{"version":"6.2.0"},"by":{"workflow":"build","step":"build-plan-tasks"},"category":"agent-rework","scope":"bkit-repo","severity":"LOW","summary":"bkit:generate failed at a code step's finish","description":"`bkit steps finish` ran the repo's `bkit:generate` for build-plan-tasks and it exited 1; the step landed and the generated output may be stale.","source":"orchestrator","status":"OPEN","run":{"parentSha":"45399c5e80d5971b983db416428e01b385a36ffe"},"recurrenceCount":7,"lastConfirmed":1796611325200}
+{"schema":3,"ts":1796623490119,"kind":"friction","key":"steps-finish-generate/build-plan-tasks","repo":"cbartens/bkit","bkit":{"version":"6.2.0"},"by":{"workflow":"build","step":"build-plan-tasks"},"category":"agent-rework","scope":"bkit-repo","severity":"LOW","summary":"bkit:generate failed at a code step's finish","description":"`bkit steps finish` ran the repo's `bkit:generate` for build-plan-tasks and it exited 1; the step landed and the generated output may be stale.","source":"orchestrator","status":"OPEN","run":{"parentSha":"45399c5e80d5971b983db416428e01b385a36ffe"},"recurrenceCount":8,"lastConfirmed":1796623490119}
+{"schema":3,"ts":1796623490231,"kind":"friction","key":"steps-finish/build-plan-tasks","repo":"cbartens/bkit","bkit":{"version":"6.2.0"},"by":{"workflow":"build","step":"build-plan-tasks"},"category":"agent-rework","scope":"bkit-repo","severity":"LOW","summary":"a code step edited a planned test case","description":"`bkit steps finish` refused build-plan-tasks with exit 11: `.bkit/core/engine/install/project-docs.test.ts` \"keeps conflicting boundaries and anchor collisions for owner resolution\", `.bkit/core/engine/install/project-docs.test.ts` \"area migration dry run and completed rerun write nothing\" changed after the group's red; the step reruns.","source":"orchestrator","status":"OPEN","run":{"parentSha":"77dc390db816f8539a6fbfd028801057b45d2491"},"recurrenceCount":2,"lastConfirmed":1796623490231}
+{"schema":3,"ts":1796623709126,"kind":"friction","key":"steps-finish-generate/build-plan-tasks","repo":"cbartens/bkit","bkit":{"version":"6.2.0"},"by":{"workflow":"build","step":"build-plan-tasks"},"category":"agent-rework","scope":"bkit-repo","severity":"LOW","summary":"bkit:generate failed at a code step's finish","description":"`bkit steps finish` ran the repo's `bkit:generate` for build-plan-tasks and it exited 1; the step landed and the generated output may be stale.","source":"orchestrator","status":"OPEN","run":{"parentSha":"45399c5e80d5971b983db416428e01b385a36ffe"},"recurrenceCount":9,"lastConfirmed":1796623709126}
+{"schema":3,"ts":1796623837115,"kind":"friction","key":"steps-finish-generate/build-plan-tasks","repo":"cbartens/bkit","bkit":{"version":"6.2.0"},"by":{"workflow":"build","step":"build-plan-tasks"},"category":"agent-rework","scope":"bkit-repo","severity":"LOW","summary":"bkit:generate failed at a code step's finish","description":"`bkit steps finish` ran the repo's `bkit:generate` for build-plan-tasks and it exited 1; the step landed and the generated output may be stale.","source":"orchestrator","status":"OPEN","run":{"parentSha":"45399c5e80d5971b983db416428e01b385a36ffe"},"recurrenceCount":10,"lastConfirmed":1796623837115}
diff --git a/.bkit/providers.md b/.bkit/providers.md
index 33901e73b..37a88e0fa 100644
--- a/.bkit/providers.md
+++ b/.bkit/providers.md
@@ -102,7 +102,7 @@ bkit antigravity  # /Applications/Antigravity.app/Contents/MacOS/Antigravity
 ```
 
 - **Quit first.** A running instance keeps its launch-time env, so quit the app (`Cmd+Q`) before re-running the verb.
-- **Binary override:** `BKIT_CURSOR_BIN=<path>` / `BKIT_OPENCODE_BIN=<path>` / `BKIT_ANTIGRAVITY_BIN=<path>` for non-standard paths, read from `process.env` only. `.bkit/.env` merging filters out binary-override, execution, git-config, shell, runtime, proxy and TLS hijack variables while letting `process.env` take precedence.
+- **Binary override:** `BKIT_CURSOR_BIN=<path>` / `BKIT_OPENCODE_BIN=<path>` / `BKIT_ANTIGRAVITY_BIN=<path>` for non-standard paths, read from the merged environment: a non-empty shell value wins over the same key in `.bkit/.env`, and every `.bkit/.env` key reaches the launched program.
 - **Cursor:** the verb passes the repo `cwd` as a positional argument.
 - **OpenCode:** the verb passes no positional argument, and OpenCode reads `opencode.json` from `cwd`.
 - **Antigravity:** the verb spawns detached with no positional argument and `cwd` inherited, so `run_command` subprocesses and stdio MCP servers inherit `.bkit/.env`.
diff --git a/.bkit/version b/.bkit/version
index 6fb35792d..88e1dcb84 100644
--- a/.bkit/version
+++ b/.bkit/version
@@ -38,7 +38,7 @@
     ".claude/agents/bkit-plan-review-1.md": "028ae7cb9971ac0db61954c03ad23ccf8df57f2598049d8a9dff9bcd8ad28560",
     ".claude/agents/bkit-plan-review-2.md": "ccbdbec8eada18705c373c7a2ae9fb37ebe89a128bc0f067729863015d77a0b9",
     ".claude/agents/bkit-plan-update.md": "1cbf60fcd230297871ac2e74351d7936f78adb01c3e577a58cd716f5c688b48f",
-    ".claude/agents/bkit-ship-conflict-resolve.md": "a199fa39cf39655d7b6d15afcc5824556c97f5ef18d4ea035426ee312ebc5ae2",
+    ".claude/agents/bkit-ship-conflict-resolve.md": "ba9c2c529bac0942a77f34f403b2704fbe08b8e0d302451e0b6173d64ba2fcc4",
     ".claude/agents/bkit-ship-deferred-sweep.md": "6a487b5a8644e1a1a8029a0f2db9bf117ae43db908a2462d20d6f9391b7f9d42",
     ".claude/agents/bkit-ship-update-docs.md": "c1220a8b81542e7d3b00d0686aeb6e78cd7fb297255ea3a243b3c3a38e1cb5bf",
     ".claude/agents/bkit-utility-compress-markdown.md": "ad5534deab3f5dd139c643650eff44e92a241f6dadadb6a59ce937d67eec12fa",
@@ -70,7 +70,7 @@
     ".cursor/agents/bkit-plan-review-1.md": "4f0fae918bf532bf9273cb219a8476cab8309fed14221b625596ebd26b0f13b9",
     ".cursor/agents/bkit-plan-review-2.md": "54e1b3a81e5d0c1d3a50f876e0a43c82971b09926d5c87decfc3415d9060af10",
     ".cursor/agents/bkit-plan-update.md": "f1b71506a096af3297c6b1484ecf84a2deabd7523d70a277dad8d24dc6f0c114",
-    ".cursor/agents/bkit-ship-conflict-resolve.md": "730bf918f4eeadf2ba6bac32f45a074c783a9c12b185837b5b4f94f8b73d6fad",
+    ".cursor/agents/bkit-ship-conflict-resolve.md": "8e06b2da9b86e49bcae705010c69f6059445508919d33ab9abdfd9c4bc95ddab",
     ".cursor/agents/bkit-ship-deferred-sweep.md": "fd7e9b0d40bcc1a3ef60df260207c52c2948d1c4e21b6cb727f7a944194953e5",
     ".cursor/agents/bkit-ship-update-docs.md": "1e5ed5378485756498bae3f0f4eca470e1cc942cf3ade3039c14c136ef4072c5",
     ".cursor/agents/bkit-utility-compress-markdown.md": "c7ea3d8e82a2619fa0330430f48e865a15a9c7e5b0b8e9503546627e9e822dcb",
@@ -96,7 +96,7 @@
     ".opencode/agents/bkit-plan-review-1.md": "efe0528bf6c666b7f6cb77dc414f8bdadccf49497462d6187c574b89fe642b1c",
     ".opencode/agents/bkit-plan-review-2.md": "0b57614c6a2fa3600a3fc6b524528efa37a11886cb776985ddffa4cf32053160",
     ".opencode/agents/bkit-plan-update.md": "4f1940f8406bc093e4788866cfcc81c55a56b03ccb1d7e21e7bb0bf1e6c2d49d",
-    ".opencode/agents/bkit-ship-conflict-resolve.md": "51aa9048c4ef4f1bff43aeebe78a6f1a833d1262a548188355425b7c43c2d2a9",
+    ".opencode/agents/bkit-ship-conflict-resolve.md": "55df774bf0b5b39434ddc3ad5064d22909f4ec2586c315feb4184a146b843868",
     ".opencode/agents/bkit-ship-deferred-sweep.md": "cf73b1b8c401649f5e845e734d89ceb8be9203cd2f562867f3b5c22cee9eb1be",
     ".opencode/agents/bkit-ship-update-docs.md": "af02b7c52fa23e46c0223db65b200ed1fad32d52110d06372744027dd32dd3d8",
     ".opencode/agents/bkit-utility-compress-markdown.md": "8861ee911b542e657505c38c08737783ed532b804d262bd410e002dc7121379d",
@@ -137,7 +137,7 @@
     ".codex/agents/bkit-plan-review-1.toml": "830e3aba3d9f505118d99ead894bc496d9570c6314fcc44148d7a69577a2f928",
     ".codex/agents/bkit-plan-review-2.toml": "54106c128d1913f36347c8c70f14a5e6c27ee276bc6f244795ab0794b7614260",
     ".codex/agents/bkit-plan-update.toml": "3d223e27f44f9017eed43c4bfc2befe23f7562280b4f11b9e3e37aab4a54ff9f",
-    ".codex/agents/bkit-ship-conflict-resolve.toml": "3a584ddc2b6876995cd95b9e7441ca6cd0aa95b87227f42f4151e70b7eac1956",
+    ".codex/agents/bkit-ship-conflict-resolve.toml": "170dcf5717e09f70e2868d9aea7b53940f833cfbb96a1a4c729bc19a9b8bfc41",
     ".codex/agents/bkit-ship-deferred-sweep.toml": "9b7e03c51e0222271d082d96f18f3747cafbf8bd0a27074b15f9e952cb28d554",
     ".codex/agents/bkit-ship-update-docs.toml": "e3b516e4d74801dd4968d0a8286f0409111c4605ddd4ea6485ed384df2411db3",
     ".codex/agents/bkit-utility-compress-markdown.toml": "f143e2e2f737d278b62efe295da946ee83c585808e8c92c8b4971d33d1580f42",
@@ -208,10 +208,10 @@
     ".bkit/comparison.md": "8d62c438ca6293483e6c752e9864d8123a0fa642906dfb15bc08b09a3b224b92",
     ".bkit/install.md": "44b40d1d021aa6f20ca88ab666553bfe1f9c86649c814bcab926466c1361878d",
     ".bkit/jsonl.md": "9664ca17cbc371f266b3e9e59d4b2ca9036d562d948cda2d52f5448e6de90b8b",
-    ".bkit/providers.md": "d2526beab19f72fa4f02d2e198215065e75d543c78f657421bd6fec4f7cb7301",
+    ".bkit/providers.md": "6faa75e498521847e9f4b699b4e5478f05ec1c31718550c3518b0637a02b0b0e",
     ".bkit/prompts.md": "fac74cadf0adc5584c3d80c6b78e593954518342c63c4fe62c17e0c4d65a3af8",
     ".bkit/trackers.md": "56247250b2843589095d53396b6e4a58ad4fdea9d5056e33b39f72d025f459e2",
-    ".bkit/workflows.md": "28154e2607ef37bf0fc2b89d050951154a870f34eadd58a468b73bd6f489b17e",
+    ".bkit/workflows.md": "18395b08fb95af7921669daf715c5c0f832e3d392afeae7f61c414824960e32b",
     ".bkit/README.md": "9b6b1b6a41acda9cd08a75e91d88ff72cba9d054359182779379fbe4a838d7bb",
     ".cursor/rules/bkit-rules.mdc": "36782c0c77a3eabb5a89b82804465d9960ecc7bc4962531fdef9f5c5be07e84d",
     ".claude/hooks/bkit-gateguard.cjs": "7d10eec310a97648f5756de344e3dd2afa3176bf19f28d2570f46d6badeb34ae",
diff --git a/.bkit/workflows.md b/.bkit/workflows.md
index cd396fb33..766dbe375 100644
--- a/.bkit/workflows.md
+++ b/.bkit/workflows.md
@@ -854,7 +854,7 @@ Every command has a `🤖 Failure Path` section before Step 1. Any step, tool or
 | --- | --- | --- | --- |
 | 1 | Append-only ledgers (`docs/knowledge.jsonl`, `docs/decisions.jsonl`, `docs/deferrals.jsonl`, `docs/failures.jsonl`, `.bkit/issues.jsonl`, `docs/roadmap.md`, `.bkit/stats.jsonl`) + per-FID `status.jsonl` (`docs/plans/**/status.jsonl`) | `merge=union` — git auto-concatenates both sides | `.gitattributes` (template at `.bkit/shared/.gitattributes`, installed to consumer roots by `bkit install`); conflict never reaches the workflow |
 | 2 | Any combination of the Tier-1 ledgers, `.bkit/friction.jsonl`, the dependency lockfile (pnpm, npm, yarn, bun, cargo, go, uv), a generated register (`docs/capabilities.md`, `REGISTERS` in `.bkit/core/engine/commands/workflow/branches.ts`), an embedding doc (a doc the register's script copies a generated block into, listed by `GRAPH_EMBED_DOCS` in the repo's `scripts/graphify/bkit-graphify.sh`; the shipped template lists none), the install record (`.bkit/version`), and this feature's own plan files (`docs/plans/{YYYYMM}/logs/{FID}/` and `docs/plans/{YYYYMM}/{FID}-plan.md`, on a branch named `feat/{FID}`; a plan-closed branch left on the remote holds the same files `dev` does) | `bkit branches rebase` — union-resolves each ledger (`git merge-file --union` over the three index stages), takes the rebase target's lockfile and regenerates it (`LOCKFILE_REGENERATE`, `.bkit/core/engine/shared/package-manager.ts`), takes the rebase target's copy of a register and carries the branch's edit to its hand-written region (the overrides block) onto it, takes the rebase target's copy of an embedding doc's generated block and merges the rest of that doc as git would, merges the install record entry by entry (each entry takes the side that changed it, and the rebase target's value when both did), takes the rebase target's copy of this feature's own plan files (`RESOLVED {path} — took the rebase target's copy`; a branch copy that differs from the target's is first kept under the outbox's `{FID}/dropped-logs/{time}/{path}`, one `{time}` folder per rebase and `{time}/round-{N}/{path}` for a later round's copy of a path already kept, and that path is named on the `RESOLVED` line; a commit emptied by taking the target's copy over a branch side that changed or deleted the file is skipped with `SKIPPED a commit emptied by taking the rebase target's copy of {paths}`; when that copy cannot be kept aside the rebase refuses with `REFUSE {path} — the branch's differing copy could not be kept aside ({error}); routing to Failure Path`; another feature's plan logs and a plan file on a branch not named `feat/{FID}` still refuse, where `{FID}` is a slug of lowercase letters, digits and dashes, so `feat/logs/995-y/x` gets no plan-file rule), then drives `--continue` / `--skip` to completion. Once the rebase completes it runs the register's rebuild script (`scripts/graphify/bkit-graphify.sh refresh`) when that script exists, and commits only the paths the rebuild changed. The install record needs no rebuild: `bkit upgrade` refreshes a fingerprint left at the target's value once the file matches what bkit writes, and until then treats that file as edited by hand. When both sides changed the hand-written region, an embedding doc still conflicts outside its generated block, or a side deleted the install record, the rebase refuses, as in Tier 3. A rebuild that fails, or a missing script, leaves the target's copy and does not fail the rebase: the pre-push gate, CI and ship's `bkit:generate` still judge the register | `bkit worktrees setup` exits 3 on a conflicted resume rebase and leaves it in progress → Step 2 runs `bkit branches rebase --sentinel= --log-file= --file=` → re-runs `setup`; non-zero → Failure Path. A completed rebase writes one `engine-action` row (`action: rebase`, key `rebase/<old HEAD>`, ref the new HEAD) to `status.jsonl`, from `setup` itself or from `--file=`, so a rewritten branch history is on the record |
-| 3 | Code, configs, anything else | `bkit branches rebase` refuses (exit 3), aborts the rebase, and writes sentinel `docs/plans/{YYYYMM}/logs/{FID}/.rebase-failed` → Failure Path → conditional handover (`bkit workflows fail` reports `handoverNeeded`) | Sentinel-file pattern. In `/bkit-ship`, `bkit branches sync` (`--reconcile-feature` in Steps 2 and 3, `--merge` in Step 4 and `@bkit-ship-conflict-resolve`) clears `.rebase-failed` once preflight and fetch pass and writes it on `pending` (exit 24), `refused` and failed-generate (exit 25) outcomes. On `pending`, `sync` resolves the merge's ledgers, lockfile, generated register, embedding docs and install record itself, leaves the other paths conflicted with the merge in progress, writes `.rebase-failed` and exits 24 (`pending`). Step 4 then invokes `@bkit-ship-conflict-resolve`, which resolves mechanical conflicts and runs `sync --merge` again, deleting `.rebase-failed` when the merge completes cleanly, or aborts on `FAIL` and writes `.rebase-failed` for the Failure Path handover. A ledger, lockfile, register, embedding-doc, install-record, `bkit:generate` or pre-merge eligibility check that fails or refuses also writes `.rebase-failed` |
+| 3 | Code, configs, anything else | `bkit branches rebase` refuses (exit 3), aborts the rebase, and writes sentinel `docs/plans/{YYYYMM}/logs/{FID}/.rebase-failed` → Failure Path → conditional handover (`bkit workflows fail` reports `handoverNeeded`) | Sentinel-file pattern. In `/bkit-ship`, `bkit branches sync` (`--reconcile-feature` in Steps 2 and 3, `--merge` in Step 4 and `@bkit-ship-conflict-resolve`) clears `.rebase-failed` once preflight and fetch pass and writes it on `pending` (exit 24), `refused` and failed-generate (exit 25) outcomes. On `pending`, `sync` resolves the merge's ledgers, lockfile, generated register, embedding docs and install record itself, leaves the other paths conflicted with the merge in progress, writes `.rebase-failed` and exits 24 (`pending`). Step 4 then invokes `@bkit-ship-conflict-resolve`, which resolves mechanical conflicts and runs `sync --merge` again, deleting `.rebase-failed` when the merge completes cleanly, or aborts on `FAIL` and writes `.rebase-failed` for the Failure Path handover. A ledger, lockfile, register, embedding-doc, install-record, `bkit:generate` or pre-merge eligibility check that fails or refuses also writes `.rebase-failed`. The marker is a plain write inside the repository, so a `--sentinel` path under a linked folder works, and a failed write is reported as `sentinelError` in the output and logged, with the exit code unchanged |
 
 **Why Tier 1 `merge=union` not workflow step:** the trade-off is interleaved or duplicated rows when both sides append. Readers de-dupe on an identity tuple (`(kind, repo, key)`), so that is not a regression. `.gitattributes` is the standard git mechanism and pre-empts the conflict for all callers. It excludes `.bkit/friction.jsonl`, because same-`key` updates break the strict-append union safety.
 
@@ -1830,7 +1830,7 @@ Every plan task block carries a `**TEST FIRST:**` field — one sub-bullet per t
 | --- | --- | --- |
 | Write (Step 7, per group) | `@bkit-build-plan-tests` from `build-brief-tests-{GROUP}-{n}.md`, log `build-plan-tests-{GROUP}-log.md` | Writes every planned test of the group's open tasks that no red row has proved yet, each failing on the behaviour its `fails on` text names, lint-clean; no stub and no source code. Log lines ``WROTE — TASK {N}: `{file}` `{name}` ``, ``PASSES — TASK {N}: `{file}` `{name}`: {reason}`` (the behaviour already exists), ``BLOCKED — TASK {N}: `{file}` `{name}` — {reason}``, `SOURCE — TASK {N}: {value} from {file}:{line}` (where a value the test checks or fakes comes from). `steps finish --step=build-plan-tests --plan` reads the group's `TEST FIRST` files from the plan and refuses a diff touching any other tracked file, or adding a file a plan `CREATE` line names: exit 15, `source` names them, nothing committed; the orchestrator re-asks once (undo the edits), then Failure Path. |
 | Red (Step 7, per group) | orchestrator runs `bkit tests red --group`, log `build-tests-red-{GROUP}-{n}.md` | Per planned test file of the group's open tasks: `bkit:lint:file` (when declared) passes on it, then `bkit:test:file` runs it once and its JUnit report is read. Per planned test: `red` (ran and failed), `red-not-loaded` (no case carries the planned name, and the report holds no case or only non-passing cases whose name contains the file's stem — an import of unwritten code; counts as red), `passed-accepted` (passed, and the writer's log has a `PASSES` line for it; already landed), `updated` (passed, no `PASSES` line, and the test already existed at the group's start commit with different lines: an existing test the tests step changed; `base` = that commit; counts as proven, and verify judges its diff), `vacuous` (passed, no `PASSES` line, not an update), `missing` (absent from a loaded report, or the file does not exist), `no-report` (no report written), `lint` (the file failed lint; not run). Writes one `build-tests-red` row (`attempt`, `enforced`, `tests` = `{task, test, testName, state, blob, block, reason?, base?}`, `blob` the file's git blob written into the object store with `hash-object -w`, `block` the sha-1 of the test's own lines (null when no line names it), `--commit=none`). Exit 0 every test red; 1 a gap; 3 `bkit:test:file` undeclared (blobs recorded, nothing ran, not enforced); 4 a script could not run. A test an earlier row of the group proved (`red`, `red-not-loaded`, `passed-accepted`, `updated`) with its own lines unchanged is not run again (`skipped`), so a handover, a retry or a task added to the group runs only what is left; a row holds the tests it ran, and readers merge the group's rows per test, later rows winning, except that a proven entry stands against a later unproven result for the same lines. Ticked tasks are skipped. Exit 1 → the orchestrator re-invokes the tests agent once with the red report (rewrite only the `vacuous` / `missing` / `no-report` / `lint` tests), runs red again, and then moves on whatever the result: the gaps reach `tests green` as `unproven`. |
-| Green (Step 8, before verify) | orchestrator runs `bkit tests green` | per planned test: a red entry of the group's rows in a proven state whose lines still match its baseline (else listed `unproven`, never a gap, its detail naming the recorded state, unapproved baseline change or missing row); `passed-accepted` → `Already landed`, no gap; `updated` → `Updated tests` with the line diff of the test's own lines since `base` and whether it is additive (no line removed), no gap; the named test passes now (else `not-green`). Applies honoured `TEST EXCEPTION` fields; a task whose only test field is a `TEST EXCEPTION` not honoured → `exception-refused`. Per `DELETE` line: the file still exists, or its name (a dotted config key's full path, a `§ heading` as a heading line) is still found in the tree (`git grep`, untracked files included, the plan folder skipped) → `delete-still-referenced`; a `DELETE` + `CREATE` of the same thing is a move, not checked; a file-only `DELETE` + a `CREATE` of the same file name: the new file and paths to it are no reference; a failed grep → the gap says `references not checked`. `--group=N` audits that group's tasks only; a group that is missing or has no tasks → exit 2. Writes `build-tests-green-N-{VERIFY_ATTEMPT}.md` (`Enforced` / `Gaps` / `Unproven` header, `Test exceptions`, `Already landed`, `Updated tests` and `Unproven` sections); prints `alreadyLanded`, `updated`, `changed` and `unproven`. Persisted `changedTests` records apply only when approved by an answered `CHANGED_TESTS` decision or an honoured `TEST EXCEPTION`. |
+| Green (Step 8, before verify) | orchestrator runs `bkit tests green` | per planned test: a red entry of the group's rows in a proven state whose lines still match its baseline (else listed `unproven`, never a gap, its detail naming the recorded state, unapproved baseline change or missing row; a planned test of another group whose lines changed is listed `unproven` too); `passed-accepted` → `Already landed`, no gap; `updated` → `Updated tests` with the line diff of the test's own lines since `base` and whether it is additive (no line removed), no gap; the named test passes now (else `not-green`). Applies honoured `TEST EXCEPTION` fields; a task whose only test field is a `TEST EXCEPTION` not honoured → `exception-refused`. Per `DELETE` line: the file still exists, or its name (a dotted config key's full path, a `§ heading` as a heading line) is still found in the tree (`git grep`, untracked files included, the plan folder skipped) → `delete-still-referenced`; a `DELETE` + `CREATE` of the same thing is a move, not checked; a file-only `DELETE` + a `CREATE` of the same file name: the new file and paths to it are no reference; a failed grep → the gap says `references not checked`. `--group=N` audits that group's tasks only; a group that is missing or has no tasks → exit 2. Writes `build-tests-green-N-{VERIFY_ATTEMPT}.md` (`Enforced` / `Gaps` / `Unproven` header, `Test exceptions`, `Already landed`, `Updated tests` and `Unproven` sections); prints `alreadyLanded`, `updated`, `changed` and `unproven`. Persisted `changedTests` records apply only when approved by an answered `CHANGED_TESTS` decision or an honoured `TEST EXCEPTION`. |
 | Judgement (Step 8) | `@bkit-build-plan-verify` | `not-green` → `Fixable: true`; `Already landed` and `Unproven` sections → noted, no gap; `Updated tests` → the entry's line diff since `base` read (additive = no line removed; the added lines are still read for one that disables an earlier expectation): it only adds expectations → no gap, else `test-loosened` → `Fixable: true` and the test named on the header's `Loosened` line, or `Fixable: false` when an earlier verify of the group already logged it for that test; `delete-still-referenced` → each hit read: a different thing with the same name → no gap, else `Fixable: true`; `no-test-first`, `test-first-malformed`, `test-first-unread`, `exception-refused` → `Fixable: false`. Each gap logged `— Fixable: true` or `— Fixable: false`; header `Fixable: true` when any gap is. |
 | Unproven (Step 15) | orchestrator runs `bkit tests green` over the whole plan, log `build-tests-green-final.md` | `unproven` non-empty → one § Decision Pause (`UNPROVEN`), one `Accept` / `Stop` item per test; `Accept` writes a `TEST EXCEPTION`. Asked once per run. |
 
diff --git a/.claude/agents/bkit-ship-conflict-resolve.md b/.claude/agents/bkit-ship-conflict-resolve.md
index 165f84e05..f34f06883 100644
--- a/.claude/agents/bkit-ship-conflict-resolve.md
+++ b/.claude/agents/bkit-ship-conflict-resolve.md
@@ -120,21 +120,7 @@ autoCompactWindow: 300000
     - Confirm that the working tree is clean with `git status --short`.
     - Write the `.rebase-failed` sentinel file:
       ```bash
-      top="$(cd "$(git rev-parse --show-toplevel)" && pwd -P)" || exit 1
-      dir="$(dirname "{STATUS}")"
-      case "$dir" in /*) ;; *) dir="$(pwd -P)/$dir" ;; esac
-      case "$dir/" in "$top/"*) rel="${dir%/}/"; rel="${rel#"$top/"}" ;; *) exit 1 ;; esac
-      case "/$rel" in */../*|*/.[gG][iI][tT]/*) exit 1 ;; esac
-      cur="$top"
-      while [ -n "$rel" ]; do
-        seg="${rel%%/*}"; rel="${rel#*/}"
-        case "$seg" in ""|.) continue ;; esac
-        cur="$cur/$seg"
-        [ ! -L "$cur" ] || exit 1
-        [ -d "$cur" ] || mkdir "$cur" || exit 1
-      done
-      f="$(dirname "{STATUS}")/.rebase-failed"
-      [ ! -L "$f" ] && { [ ! -e "$f" ] || [ -f "$f" ]; } && touch "$(dirname "{STATUS}")/.rebase-failed"
+      mkdir -p "$(dirname "{STATUS}")" && touch "$(dirname "{STATUS}")/.rebase-failed"
       ```
     - Append the log entry `ABORTED — clean tree restored`.
 
diff --git a/.codex/agents/bkit-ship-conflict-resolve.toml b/.codex/agents/bkit-ship-conflict-resolve.toml
index 2e85633d3..2d79c6e13 100644
--- a/.codex/agents/bkit-ship-conflict-resolve.toml
+++ b/.codex/agents/bkit-ship-conflict-resolve.toml
@@ -107,21 +107,7 @@ developer_instructions = """
     - Confirm that the working tree is clean with `git status --short`.
     - Write the `.rebase-failed` sentinel file:
       ```bash
-      top="$(cd "$(git rev-parse --show-toplevel)" && pwd -P)" || exit 1
-      dir="$(dirname "{STATUS}")"
-      case "$dir" in /*) ;; *) dir="$(pwd -P)/$dir" ;; esac
-      case "$dir/" in "$top/"*) rel="${dir%/}/"; rel="${rel#"$top/"}" ;; *) exit 1 ;; esac
-      case "/$rel" in */../*|*/.[gG][iI][tT]/*) exit 1 ;; esac
-      cur="$top"
-      while [ -n "$rel" ]; do
-        seg="${rel%%/*}"; rel="${rel#*/}"
-        case "$seg" in ""|.) continue ;; esac
-        cur="$cur/$seg"
-        [ ! -L "$cur" ] || exit 1
-        [ -d "$cur" ] || mkdir "$cur" || exit 1
-      done
-      f="$(dirname "{STATUS}")/.rebase-failed"
-      [ ! -L "$f" ] && { [ ! -e "$f" ] || [ -f "$f" ]; } && touch "$(dirname "{STATUS}")/.rebase-failed"
+      mkdir -p "$(dirname "{STATUS}")" && touch "$(dirname "{STATUS}")/.rebase-failed"
       ```
     - Append the log entry `ABORTED — clean tree restored`.
 
diff --git a/.cursor/agents/bkit-ship-conflict-resolve.md b/.cursor/agents/bkit-ship-conflict-resolve.md
index aa95a7ef1..2300ae8ec 100644
--- a/.cursor/agents/bkit-ship-conflict-resolve.md
+++ b/.cursor/agents/bkit-ship-conflict-resolve.md
@@ -117,21 +117,7 @@ tools:
     - Confirm that the working tree is clean with `git status --short`.
     - Write the `.rebase-failed` sentinel file:
       ```bash
-      top="$(cd "$(git rev-parse --show-toplevel)" && pwd -P)" || exit 1
-      dir="$(dirname "{STATUS}")"
-      case "$dir" in /*) ;; *) dir="$(pwd -P)/$dir" ;; esac
-      case "$dir/" in "$top/"*) rel="${dir%/}/"; rel="${rel#"$top/"}" ;; *) exit 1 ;; esac
-      case "/$rel" in */../*|*/.[gG][iI][tT]/*) exit 1 ;; esac
-      cur="$top"
-      while [ -n "$rel" ]; do
-        seg="${rel%%/*}"; rel="${rel#*/}"
-        case "$seg" in ""|.) continue ;; esac
-        cur="$cur/$seg"
-        [ ! -L "$cur" ] || exit 1
-        [ -d "$cur" ] || mkdir "$cur" || exit 1
-      done
-      f="$(dirname "{STATUS}")/.rebase-failed"
-      [ ! -L "$f" ] && { [ ! -e "$f" ] || [ -f "$f" ]; } && touch "$(dirname "{STATUS}")/.rebase-failed"
+      mkdir -p "$(dirname "{STATUS}")" && touch "$(dirname "{STATUS}")/.rebase-failed"
       ```
     - Append the log entry `ABORTED — clean tree restored`.
 
diff --git a/.opencode/agents/bkit-ship-conflict-resolve.md b/.opencode/agents/bkit-ship-conflict-resolve.md
index 79acd9377..118246960 100644
--- a/.opencode/agents/bkit-ship-conflict-resolve.md
+++ b/.opencode/agents/bkit-ship-conflict-resolve.md
@@ -118,21 +118,7 @@ tools:
     - Confirm that the working tree is clean with `git status --short`.
     - Write the `.rebase-failed` sentinel file:
       ```bash
-      top="$(cd "$(git rev-parse --show-toplevel)" && pwd -P)" || exit 1
-      dir="$(dirname "{STATUS}")"
-      case "$dir" in /*) ;; *) dir="$(pwd -P)/$dir" ;; esac
-      case "$dir/" in "$top/"*) rel="${dir%/}/"; rel="${rel#"$top/"}" ;; *) exit 1 ;; esac
-      case "/$rel" in */../*|*/.[gG][iI][tT]/*) exit 1 ;; esac
-      cur="$top"
-      while [ -n "$rel" ]; do
-        seg="${rel%%/*}"; rel="${rel#*/}"
-        case "$seg" in ""|.) continue ;; esac
-        cur="$cur/$seg"
-        [ ! -L "$cur" ] || exit 1
-        [ -d "$cur" ] || mkdir "$cur" || exit 1
-      done
-      f="$(dirname "{STATUS}")/.rebase-failed"
-      [ ! -L "$f" ] && { [ ! -e "$f" ] || [ -f "$f" ]; } && touch "$(dirname "{STATUS}")/.rebase-failed"
+      mkdir -p "$(dirname "{STATUS}")" && touch "$(dirname "{STATUS}")/.rebase-failed"
       ```
     - Append the log entry `ABORTED — clean tree restored`.
 
diff --git a/CHANGELOG.md b/CHANGELOG.md
index d641c3f9b..b35bca4a8 100644
--- a/CHANGELOG.md
+++ b/CHANGELOG.md
@@ -12,7 +12,7 @@ Format: `## [version] — YYYY-MM-DD`
 
 - **An opt-in tracker guide, `How to organise work in the tracker`, ships in `.bkit/trackers.md`.** It covers six roles (Area, Feature, Task, Bug, Audit, Manage), with Linear and Jira filing-to-closure walkthroughs. The tracker review and issues audit read the local guide when `Project Rules` links it: standing `area`, `audit` and `manage` records take no `next:*` label, only Tasks and Bugs are sized, and a child-only artifact never changes a feature's phase.
 - **Install writes the canonical area map `docs/areas.md` and three renamed issue form starters.** Upgrade keeps customised maps and form copies. Adopting the guide on a tracker stays a separate, owner-approved step.
-- **`bkit antigravity` opens Google Antigravity with `.bkit/.env` loaded.** Like `bkit cursor` and `bkit opencode`, it takes no flags, and `BKIT_ANTIGRAVITY_BIN` overrides the default `/Applications/Antigravity.app` binary. All three launchers drop `.bkit/.env` keys that would change what runs: the binary overrides and the `DYLD_`, `LD_`, `GIT_`, `ELECTRON_` and `NPM_CONFIG_` families, among others. `.bkit/providers.md` documents Antigravity's `~/.gemini/config/mcp_config.json` and `agy mcp add` / `agy mcp remove`. See [#1120 — Add bkit antigravity GUI launcher and document MCP config path](https://github.com/cbartens/bkit/issues/1120).
+- **`bkit antigravity` opens Google Antigravity with `.bkit/.env` loaded.** Like `bkit cursor` and `bkit opencode`, it takes no flags, and `BKIT_ANTIGRAVITY_BIN` overrides the default `/Applications/Antigravity.app` binary. All three launchers pass every `.bkit/.env` key to the program, proxy, certificate, `GIT_*` and `NPM_CONFIG_*` keys included, and read `BKIT_*_BIN` from the merged environment, where a non-empty shell value wins. `.bkit/providers.md` documents Antigravity's `~/.gemini/config/mcp_config.json` and `agy mcp add` / `agy mcp remove`. See [#1120 — Add bkit antigravity GUI launcher and document MCP config path](https://github.com/cbartens/bkit/issues/1120).
 - **`bkit ledgers query --brief` lists each row as its key, status and summary.** `--key=<key>` still prints one whole row, and both work on every ledger, `--ledger=issues` included. The `Check gotchas first` rule lists the knowledge rows with `--brief`, then reads each relevant row with `--key`. Every new ledger row needs a non-empty one-line `summary`; a row without one is listed by the first 200 characters of its description. Without `--brief` the command prints what it printed before. See [#1024 — Ledger query: filter the knowledge ledger, do not print it all](https://github.com/cbartens/bkit/issues/1024) and [#1102 — Ledgers: summaries good enough to read every ledger with --brief](https://github.com/cbartens/bkit/issues/1102).
 - **A changed-files gate template ships at `.bkit/templates/scripts/ci/bkit-gate-changed.mjs`.** It is a reference `bkit:gate:changed` script to copy and own. Its comments cover selecting tests by real usage, classifying non-package paths, batching by runner with `$BKIT_TEST_WORKERS`, JUnit XML into `$BKIT_TEST_REPORT_DIR`, and running every stage before it exits. `bkit tests changed` and `bkit tests run --changed-since` no longer pass bkit's own bookkeeping records to the gate. See [#1125 — Ship changed-files gate example template and dogfood in bkit](https://github.com/cbartens/bkit/issues/1125) and [#1124 — Changed-files gate passes bkit bookkeeping records as code changes](https://github.com/cbartens/bkit/issues/1124).
 - **Every workflow summary lists the choices made without the owner.** `bkit workflows summary` prints `## Decisions Taken Without You` right after `## Verdict` in all five workflows. It lists each choice made because an ask point is off or the run is headless, and at ship it also lists the feature's earlier design, build and debug runs. Only assumed accepts and assumed grill answers hold the verdict at `CONCERNS`. See [#902 — Show every choice made without asking in each workflow's summary](https://github.com/cbartens/bkit/issues/902).
@@ -25,7 +25,7 @@ Format: `## [version] — YYYY-MM-DD`
 - **Antigravity agents run on Gemini 4 Neon and Carbon.** The 12 judging agents are pinned to `gemini-4-neon` and the 28 building agents to `gemini-4-carbon`, in place of `gemini-4-argon` on all 40. Effort is clamped to each model's top rung: `xhigh` on Neon, `high` on Carbon. See [#721 — Model Audit](https://github.com/cbartens/bkit/issues/721).
 - **MCP configuration works the same way on all four hosts.** MCP checks read only repo-local configs (`.mcp.json`, `.cursor/mcp.json`, `.opencode/opencode.json`, `.codex/config.toml` and enabled `.agents/plugins/<name>/mcp_config.json`). Serena ships copy-and-own snippets for Codex, OpenCode and Antigravity beside the Claude one. The new `codex-mcp-approval` tip names listed Codex MCP servers that are not yet approved. See [#1123 — Align MCP tool templates and host configs across all four hosts](https://github.com/cbartens/bkit/issues/1123).
 - **The shell hooks own the deny and secret rules on all five hosts.** A shared lexer reads each command the way bash runs it: through wrappers, nested shells, `eval`, here-strings and quoting. A command nested deeper than 3 levels or longer than 256 KiB is refused every time, because the analysis cannot finish it. A force push, `--force-with-lease` included, stays denied. See [#1006 — Make shell hooks own the deny, ask and secret rules](https://github.com/cbartens/bkit/issues/1006) and [#1019 — Git rules and the shell guard disagree: Codex, push, reset, stash](https://github.com/cbartens/bkit/issues/1019).
-- **Build has one planned-test lock.** A tests step that changes an earlier task's recorded test that no open task names, or a code step that changes a recorded planned test, makes `bkit steps finish` exit 11 and names the refused tests. A code step's refused test is reused by, or given, a takeover task. The `BLOCKED`-line escape for planned-test edits and the final changed-test owner question are gone. See [#1002 — Build: one planned-test lock instead of four mechanisms](https://github.com/cbartens/bkit/issues/1002).
+- **Build has one planned-test lock.** A tests step that changes an earlier task's recorded test that no open task names, or a code step that changes a recorded planned test, makes `bkit steps finish` exit 11 and names the refused tests. A code step's refused test is reused by, or given, a takeover task. The `BLOCKED`-line escape for planned-test edits and the final changed-test owner question are gone, and a persisted `changedTests` record is never approved. See [#1002 — Build: one planned-test lock instead of four mechanisms](https://github.com/cbartens/bkit/issues/1002).
 - **Agents write their own reports, and the engine only checks them.** Review reports have no JSON copy. `Failures` is counted from the report's `CRITICAL` headings, and the engine refuses `PASS` only when it is above 0. Build Decision Pause answers are `status.jsonl` rows written by `bkit decisions apply`, and a line in the pause file never counts as an answer. See [#958 — Feature: Let agents write their records and the engine verify them](https://github.com/cbartens/bkit/issues/958).
 - **Plans pack tasks into the fewest groups.** Plan writers fill each group up to the per-group caps. `bkit tests plan-check` refuses a plan in which two adjacent unticked groups fit within the caps together, and `--no-packing` skips that check during a build. The design, plan and build routing defaults are tighter. See [#1129 — Tighten design/plan routing defaults and pack plan task groups](https://github.com/cbartens/bkit/issues/1129).
 - **Challenge reviewers leave out what the static gate checks.** Both build challenge reviewers skip formatting, lint and type-check problems the project's static gate already catches. They still report a type escape or lint suppression that hides a bug, a change to the gate's own configuration, and problems the gate has no check for. See [#944 — Challenge reviewers: don't raise what the static gate already checks](https://github.com/cbartens/bkit/issues/944).
@@ -33,11 +33,14 @@ Format: `## [version] — YYYY-MM-DD`
 - **The shell guard no longer asks before recoverable commands.** It refuses the first call with the reason and runs the identical retry by the same agent in the same session. Commands that would lose work for good are refused every time. The only ask left is for production (a push or merge into `main`, a release tag, `gh release create` and `gh release delete`) in a direct chat; inside a `/bkit-*` workflow or a bkit-manage run it is a refusal too. The tiers are the same on Claude Code, Codex, Cursor, OpenCode and Antigravity. See [#1143 — Guard: refuse once instead of asking; manager reviews retries](https://github.com/cbartens/bkit/issues/1143).
 - **The shipped `.claude/settings.json` and `.opencode/opencode.json` carry no ask rules.** `bkit upgrade` removes the ask rows bkit shipped earlier from those two files. Your own ask and deny rules in `.claude/settings.local.json`, `.codex/rules/*.rules`, the repo-root `opencode.json` and `.cursor/cli.json` are left unchanged.
 - **OpenCode allows web fetch by default.** The shipped `.opencode/opencode.json` sets `permission.webfetch` to `"allow"`. `bkit upgrade` replaces the `*<host>*` allow rows earlier releases wrote with it, and keeps a `permission.webfetch` map only when it holds a row that is not `"allow"`, such as your own per-site `deny` or `ask`. A plain-string choice like `"webfetch": "deny"` is still replaced by `"allow"`. The same holds for the other `permission` entries the file ships as plain strings.
+- **`bkit steps finish` for a tests step accepts a rerun once the group's reds are recorded, and `bkit steps done` refuses a build-plan-verify row only inside a managed run.** See [#1169 — Cut hardening that only stops deliberate bypass](https://github.com/cbartens/bkit/issues/1169).
 
 ### Fixed
 
+- **`bkit tests run` and `bkit tests base` accept a log, report or output path under a linked folder inside the checkout.** They still refuse a folder where a file belongs, a file used as a folder and the checkout root. See [#1169 — Cut hardening that only stops deliberate bypass](https://github.com/cbartens/bkit/issues/1169).
+- **`bkit tips` and `bkit check` read linked config files and any plugin folder name.** A config file that is a symbolic link, or sits under a linked folder, counts like a regular file, and `.agents/plugins/<name>` folders with a space or a leading dot are listed. See [#1169 — Cut hardening that only stops deliberate bypass](https://github.com/cbartens/bkit/issues/1169).
 - **An agent is told to read the rules again after its context is summarised.** On Claude Code, Codex and OpenCode, the session-start advisory after a compaction says the earlier read of `.agents/rules.md` is gone. See [#947 — After compaction, agents skip re-reading the rules file](https://github.com/cbartens/bkit/issues/947).
-- **A ship conflict failure writes its handover.** `bkit branches sync --sentinel` writes `.rebase-failed` when a ship sync hits a conflict, so the handover step runs. See [#1104 — Ship conflict failure writes no handover: marker file never exists](https://github.com/cbartens/bkit/issues/1104).
+- **A ship conflict failure writes its handover.** `bkit branches sync --sentinel` writes `.rebase-failed` when a ship sync hits a conflict, so the handover step runs. The marker is a plain write inside the repository, a path under a linked folder works, and a failed write shows as `sentinelError` in the output with the exit code unchanged. See [#1104 — Ship conflict failure writes no handover: marker file never exists](https://github.com/cbartens/bkit/issues/1104).
 - **A gate that is the only reason for a pause is retried before another fix round starts.** See [#1038 — Retry the failed gate before starting another fix round](https://github.com/cbartens/bkit/issues/1038).
 - **A plan reviewer that stops early is resumed once, and its partial report is not recorded as complete.** See [#1054 — Plan review 2 can use all 100 turns before it writes its result](https://github.com/cbartens/bkit/issues/1054).
 - **Codex subagents start without a copy of the parent conversation.** Every `spawn_agent` call passes `fork_turns: "none"`. See [#1111 — Codex helpers start with a copy of the parent conversation](https://github.com/cbartens/bkit/issues/1111).
@@ -53,7 +56,6 @@ Format: `## [version] — YYYY-MM-DD`
 - The tracker guide is an ordinary template at `.bkit/templates/tracker/bkit-tracker-guide.md`; `.bkit/trackers.md` no longer embeds it. When upgrade lists it as changed, refresh your `How to organise work in the tracker` issue from it as part of template adoption, keeping the issue's key, URL and local edits. The guide issue stays open, unassigned and outside milestones.
 - The plan-cap advisory (`bkit-tasks-form-stale`) reads both `.github/ISSUE_TEMPLATE/bkit-task.yml` and the older `bkit-change.yml`, so it keeps firing until you re-copy the renamed form or delete the old one.
 - `bkit upgrade` replaces unedited copies of the retired guardrails, rules and ReadGuard hook drivers on Claude Code, OpenCode, Codex and Antigravity, and removes retired settings entries and OpenCode shell permission keys. An edited driver is kept, with a warning naming the line to merge. `docs/migrations.md` lists each case.
-- Set `BKIT_CURSOR_BIN`, `BKIT_OPENCODE_BIN` and `BKIT_ANTIGRAVITY_BIN` in the shell environment, not in `.bkit/.env`, because the launchers now ignore those keys there.
 - Re-copy these changed templates from `.bkit/templates/` where adopted, merging your customizations: `.cursor/Dockerfile`; `.husky/pre-push`; `scripts/ci/bkit-machine-lock.sh`, `scripts/ci/bkit-test-awake.mjs` and `scripts/ci/bkit-test-awake.test.mjs`; `.github/workflows/bkit-ci.yml`, `.github/renovate.json5`, `.github/dependabot.yml` and `.github/ISSUE_TEMPLATE/bkit-bug.yml`; `.serena/project.yml`, `scripts/serena/bkit-serena-mcp.sh` and `context/bkit-serena.md`, plus the new `scripts/serena/bkit-serena.{codex.toml,opencode.json,antigravity.json}` snippet for each host you use; `context/bkit-tavily.md`; `.graphifyignore` and `.vale.ini`; `scripts/launchd/bkit-launchd.env.example`; and the starters under `docs/`.
 
 ---
diff --git a/DETAILS.md b/DETAILS.md
index f6c3173f4..a4b36a100 100644
--- a/DETAILS.md
+++ b/DETAILS.md
@@ -345,9 +345,9 @@ config:
 flowchart LR
   %% Generated by bkit-graphify-rollup.py — do not edit
   subgraph gn_bkit_core_engine[".bkit/core/engine"]
-    n_bkit_core_engine_checks["checks<br/>327 symbols · 19 files"]
+    n_bkit_core_engine_checks["checks<br/>325 symbols · 19 files"]
     n_bkit_core_engine_cli["cli<br/>33 symbols · 1 files"]
-    n_bkit_core_engine_commands["commands<br/>2205 symbols · 60 files"]
+    n_bkit_core_engine_commands["commands<br/>2189 symbols · 60 files"]
     n_bkit_core_engine_install["install<br/>451 symbols · 22 files"]
     n_bkit_core_engine_ledgers["ledgers<br/>254 symbols · 6 files"]
     n_bkit_core_engine_render["render<br/>68 symbols · 4 files"]
@@ -356,10 +356,10 @@ flowchart LR
   end
   nscripts_harvest["scripts/harvest<br/>216 symbols · 2 files"]
   n_bkit_core_engine_commands -->|539| n_bkit_core_engine_ledgers
-  n_bkit_core_engine_commands -->|457| n_bkit_core_engine_shared
+  n_bkit_core_engine_commands -->|456| n_bkit_core_engine_shared
   n_bkit_core_engine_commands -->|244| n_bkit_core_engine_install
   n_bkit_core_engine_install -->|195| n_bkit_core_engine_shared
-  n_bkit_core_engine_checks -->|161| n_bkit_core_engine_shared
+  n_bkit_core_engine_checks -->|160| n_bkit_core_engine_shared
   n_bkit_core_engine_checks -->|96| n_bkit_core_engine_install
   n_bkit_core_engine_commands -->|89| n_bkit_core_engine_checks
   n_bkit_core_engine_install -->|66| n_bkit_core_engine_render
diff --git a/dist/checks/tips/catalogue.js b/dist/checks/tips/catalogue.js
index 408442025..34029334b 100644
--- a/dist/checks/tips/catalogue.js
+++ b/dist/checks/tips/catalogue.js
@@ -85,13 +85,7 @@ function serenaTipText(cwd) {
     };
 }
 function isUnsafeTipCodePoint(code) {
-    return (code < 0x20 ||
-        (code >= 0x7f && code <= 0x9f) ||
-        code === 0x061c ||
-        code === 0x200e ||
-        code === 0x200f ||
-        (code >= 0x2028 && code <= 0x202e) ||
-        (code >= 0x2066 && code <= 0x2069));
+    return code < 0x20 || (code >= 0x7f && code <= 0x9f) || code === 0x2028 || code === 0x2029;
 }
 function stripUnsafeTipChars(raw) {
     const noAnsi = stripVTControlCharacters(raw);
diff --git a/dist/checks/tips/detect.js b/dist/checks/tips/detect.js
index 86b3aa47e..f5f974bc1 100644
--- a/dist/checks/tips/detect.js
+++ b/dist/checks/tips/detect.js
@@ -16,30 +16,11 @@ function isRecord(value) {
     return typeof value === "object" && value !== null && !Array.isArray(value);
 }
 function hasLocalKind(abs, kind) {
-    const st = statPath(abs);
-    if (!st.ok || st.stats.isSymbolicLink())
+    const st = statPath(abs, true);
+    if (!st.ok)
         return false;
     return kind === "file" ? st.stats.isFile() : st.stats.isDirectory();
 }
-/**
- * Absolute path of regular file `rel` under `cwd` when every relative segment under `cwd`
- * is symlink-free (`fs.lstatSync`) and the leaf is a regular file, else `null`.
- */
-function resolveRepoRegularFile(cwd, rel) {
-    if (!rel || path.isAbsolute(rel))
-        return null;
-    const parts = rel.split(/[\\/]+/).filter(Boolean);
-    if (parts.length === 0 || parts.some((p) => p === "." || p === ".."))
-        return null;
-    let cur = cwd;
-    for (let i = 0; i < parts.length - 1; i++) {
-        cur = path.join(cur, parts[i]);
-        if (!hasLocalKind(cur, "dir"))
-            return null;
-    }
-    const leaf = path.join(cur, parts[parts.length - 1]);
-    return hasLocalKind(leaf, "file") ? leaf : null;
-}
 /** Parsed JSON object at absolute `filePath`, or `null` when absent, non-regular, unreadable or not an object. */
 function readJsonObjectAt(filePath) {
     const st = statPath(filePath, true);
@@ -50,20 +31,14 @@ function readJsonObjectAt(filePath) {
         return null;
     return isRecord(parsed.value) ? parsed.value : null;
 }
-/** Parsed JSON object at symlink-free repo-local `rel`, or `null` when absent, unsafe, unreadable or not an object. */
+/** Parsed JSON object at repo-local `rel`, or `null` when absent, unreadable or not an object. */
 function readJsonObject(cwd, rel) {
-    const abs = resolveRepoRegularFile(cwd, rel);
-    if (abs === null)
-        return null;
-    const parsed = readJsonFile(abs);
-    if (!parsed.ok)
-        return null;
-    return isRecord(parsed.value) ? parsed.value : null;
+    return readJsonObjectAt(path.join(cwd, rel));
 }
-/** Text of symlink-free repo-local `rel`, or `""` when absent, unsafe or unreadable. */
+/** Text of repo-local `rel`, or `""` when absent, not a file or unreadable. */
 function readText(cwd, rel) {
-    const abs = resolveRepoRegularFile(cwd, rel);
-    if (abs === null)
+    const abs = path.join(cwd, rel);
+    if (!hasLocalKind(abs, "file"))
         return "";
     const read = readTextFile(abs);
     return read.ok ? read.text : "";
@@ -516,10 +491,7 @@ export function listAntigravityGlobalMcpServers() {
         return [];
     return mcpEntriesFromMap(globalPath, readJsonObjectAt(globalPath)?.["mcpServers"]);
 }
-function isSafePluginDirName(name) {
-    return name.length > 0 && /^[A-Za-z0-9_-][A-Za-z0-9._-]*$/.test(name);
-}
-/** Active MCP server entries across symlink-checked, enabled `.agents/plugins/<name>/mcp_config.json` files. */
+/** Active MCP server entries across enabled `.agents/plugins/<name>/mcp_config.json` files. */
 function antigravityPluginMcpServers(cwd) {
     const agentsDir = path.join(cwd, ".agents");
     if (!hasLocalKind(agentsDir, "dir"))
@@ -532,8 +504,6 @@ function antigravityPluginMcpServers(cwd) {
         return [];
     const out = [];
     for (const pluginName of [...dir.names].sort()) {
-        if (!isSafePluginDirName(pluginName))
-            continue;
         const pluginDir = path.join(pluginsDir, pluginName);
         if (!hasLocalKind(pluginDir, "dir"))
             continue;
diff --git a/dist/commands/launch.js b/dist/commands/launch.js
index 01f184db2..3a9414c31 100644
--- a/dist/commands/launch.js
+++ b/dist/commands/launch.js
@@ -21,54 +21,8 @@ const BINARY_OVERRIDE_ENV = {
     opencode: "BKIT_OPENCODE_BIN",
     antigravity: "BKIT_ANTIGRAVITY_BIN",
 };
-const BLOCKED_DOTENV_KEYS = new Set([
-    ...Object.values(BINARY_OVERRIDE_ENV),
-    "NODE_OPTIONS",
-    "NODE_PATH",
-    "ELECTRON_RUN_AS_NODE",
-    "BASH_ENV",
-    "ENV",
-    "ZDOTDIR",
-    "SHELLOPTS",
-    "PS4",
-    "PROMPT_COMMAND",
-    "GIT_SSH_COMMAND",
-    "GIT_EXTERNAL_DIFF",
-    "GIT_EXEC_PATH",
-    "GIT_ASKPASS",
-    "SSH_ASKPASS",
-    "PYTHONSTARTUP",
-    "PYTHONPATH",
-    "PERL5OPT",
-    "PERL5LIB",
-    "PERLLIB",
-    "RUBYOPT",
-    "RUBYLIB",
-    "JAVA_TOOL_OPTIONS",
-    "_JAVA_OPTIONS",
-    "JDK_JAVA_OPTIONS",
-    "OPENSSL_CONF",
-    "GCONV_PATH",
-    "XDG_CONFIG_HOME",
-    "HTTP_PROXY",
-    "HTTPS_PROXY",
-    "ALL_PROXY",
-    "NODE_TLS_REJECT_UNAUTHORIZED",
-    "NODE_EXTRA_CA_CERTS",
-    "SSL_CERT_FILE",
-    "SSL_CERT_DIR",
-    "CURL_CA_BUNDLE",
-    "REQUESTS_CA_BUNDLE",
-]);
-const BLOCKED_DOTENV_PREFIXES = ["DYLD_", "LD_", "GIT_", "ELECTRON_", "NPM_CONFIG_"];
-function isBlockedDotenvKey(key) {
-    const upper = key.toUpperCase();
-    return (BLOCKED_DOTENV_KEYS.has(upper) ||
-        BLOCKED_DOTENV_PREFIXES.some((prefix) => upper.startsWith(prefix)));
-}
 /**
- * Load .bkit/.env from `repoRoot`, strip binary-override and runtime-hijack keys,
- * merge into `baseEnv`, and return merged env.
+ * Load .bkit/.env from `repoRoot`, merge every key into `baseEnv`, and return merged env.
  * baseEnv wins over file values for keys already set (process.env takes priority;
  * .bkit/.env only fills gaps).
  */
@@ -80,8 +34,6 @@ export function loadBkitEnv(repoRoot, baseEnv) {
     const fileVars = parseDotenv(content);
     const merged = { ...baseEnv };
     for (const [key, value] of fileVars) {
-        if (isBlockedDotenvKey(key))
-            continue;
         // process.env wins — only inject if key absent or empty in current env
         const existing = baseEnv[key];
         if (!existing || existing.trim() === "") {
@@ -149,13 +101,13 @@ const OPENCODE_SERVER_ADVICE = `  OpenCode 2.0 runs one shared background server
  * - Spawns detached so the terminal is not blocked by the GUI app.
  */
 export async function launchApp(app, cwd) {
-    const resolved = resolveBinaryPath(app, process.env);
+    const env = loadBkitEnv(cwd, process.env);
+    const resolved = resolveBinaryPath(app, env);
     if ("error" in resolved) {
         console.error(resolved.error);
         process.exit(1);
     }
     const { binPath } = resolved;
-    const env = loadBkitEnv(cwd, process.env);
     const appRunning = isAlreadyRunning(binPath);
     const serverRunning = app === "opencode" && isOpencodeServerRunning();
     if (appRunning) {
diff --git a/dist/commands/workflow/branches.js b/dist/commands/workflow/branches.js
index f5f86e76a..b38110cd0 100644
--- a/dist/commands/workflow/branches.js
+++ b/dist/commands/workflow/branches.js
@@ -2024,24 +2024,6 @@ function recordMerge(statusFile, before, after) {
         ref: after,
     });
 }
-function sentinelSafeParent(realTop, sentinelPath) {
-    const rel = path.relative(realTop, sentinelPath);
-    if (rel === "" || rel.startsWith("..") || path.isAbsolute(rel))
-        return false;
-    const parts = rel.split(path.sep);
-    let walk = realTop;
-    for (let i = 0; i < parts.length - 1; i++) {
-        if (parts[i].toLowerCase() === ".git")
-            return false;
-        walk = path.join(walk, parts[i]);
-        const st = fs.lstatSync(walk, { throwIfNoEntry: false });
-        if (st === undefined)
-            break;
-        if (st.isSymbolicLink() || !st.isDirectory())
-            return false;
-    }
-    return true;
-}
 function resolveSentinelPath(cwd, top, raw) {
     if (raw === "" || raw.includes("\0")) {
         throw new CommandError(EXIT.USAGE, "--sentinel needs a file path inside the repository");
@@ -2080,80 +2062,70 @@ function resolveSentinelPath(cwd, top, raw) {
     if (rel === "" || rel === ".." || rel.startsWith(`..${path.sep}`) || path.isAbsolute(rel)) {
         throw new CommandError(EXIT.USAGE, `--sentinel must resolve inside ${top}`);
     }
-    const parts = rel.split(path.sep);
-    let walk = realTop;
-    for (let i = 0; i < parts.length; i++) {
-        const part = parts[i];
-        if (part.toLowerCase() === ".git") {
-            throw new CommandError(EXIT.USAGE, `--sentinel ${raw} must not traverse a symlink or non-file target`);
-        }
-        walk = path.join(walk, part);
-        const st = fs.lstatSync(walk, { throwIfNoEntry: false });
-        if (st === undefined)
+    // The nearest existing ancestor, with a leaf link followed, must stay inside the repository.
+    let existing = candidate;
+    let real;
+    for (;;) {
+        try {
+            real = fs.realpathSync(existing);
             break;
-        const isLeaf = i === parts.length - 1;
-        if (st.isSymbolicLink() || (isLeaf ? !st.isFile() : !st.isDirectory())) {
-            throw new CommandError(EXIT.USAGE, `--sentinel ${raw} must not traverse a symlink or non-file target`);
+        }
+        catch {
+            let link = false;
+            try {
+                link = fs.lstatSync(existing).isSymbolicLink();
+            }
+            catch {
+                // A missing path or a file used as a folder: keep walking up.
+            }
+            if (link) {
+                throw new CommandError(EXIT.USAGE, `--sentinel ${raw} must not traverse a symlink or non-file target`);
+            }
+            const parent = path.dirname(existing);
+            if (parent === existing)
+                break;
+            existing = parent;
         }
     }
+    if (real === undefined) {
+        throw new CommandError(EXIT.USAGE, `--sentinel must resolve inside ${top}`);
+    }
+    const realRel = path.relative(realTop, real);
+    if (realRel === ".." || realRel.startsWith(`..${path.sep}`) || path.isAbsolute(realRel)) {
+        throw new CommandError(EXIT.USAGE, `--sentinel must resolve inside ${top}`);
+    }
+    const existingStat = fs.statSync(real);
+    if (existing === candidate ? !existingStat.isFile() : !existingStat.isDirectory()) {
+        throw new CommandError(EXIT.USAGE, `--sentinel ${raw} must not traverse a symlink or non-file target`);
+    }
     return candidate;
 }
-function clearSentinel(top, sentinelPath) {
+function clearSentinel(sentinelPath) {
     if (!sentinelPath)
         return;
-    const realTop = fs.realpathSync(top);
-    if (!sentinelSafeParent(realTop, sentinelPath))
-        return;
-    const st = fs.lstatSync(sentinelPath, { throwIfNoEntry: false });
-    if (st === undefined || st.isSymbolicLink() || !st.isFile())
-        return;
-    fs.unlinkSync(sentinelPath);
+    if (fs.lstatSync(sentinelPath, { throwIfNoEntry: false })?.isFile())
+        fs.unlinkSync(sentinelPath);
 }
-function writeSentinel(top, sentinelPath) {
-    if (!sentinelPath)
-        return false;
-    let realTop;
-    try {
-        realTop = fs.realpathSync(top);
-    }
-    catch {
-        return false;
-    }
-    if (!sentinelSafeParent(realTop, sentinelPath))
-        return false;
-    const existing = fs.lstatSync(sentinelPath, { throwIfNoEntry: false });
-    if (existing !== undefined && (existing.isSymbolicLink() || !existing.isFile())) {
-        return false;
-    }
-    const dir = path.dirname(sentinelPath);
+/** The error text of a failed write, or null once the marker file exists. */
+function writeSentinel(sentinelPath) {
     try {
-        fs.mkdirSync(dir, { recursive: true });
-        const realDir = fs.realpathSync(dir);
-        const relDir = path.relative(realTop, realDir);
-        if (relDir.startsWith("..") ||
-            path.isAbsolute(relDir) ||
-            !sentinelSafeParent(realTop, sentinelPath)) {
-            return false;
-        }
-        const fd = fs.openSync(sentinelPath, fs.constants.O_WRONLY |
-            fs.constants.O_CREAT |
-            fs.constants.O_NOFOLLOW |
-            fs.constants.O_NONBLOCK, 0o666);
-        try {
-            const st = fs.fstatSync(fd);
-            if (!st.isFile() || st.nlink !== 1)
-                return false;
-            fs.ftruncateSync(fd, 0);
-        }
-        finally {
-            fs.closeSync(fd);
-        }
-        return true;
+        fs.mkdirSync(path.dirname(sentinelPath), { recursive: true });
+        fs.writeFileSync(sentinelPath, "");
+        return null;
     }
-    catch {
-        return false;
+    catch (err) {
+        return err instanceof Error ? err.message : String(err);
     }
 }
+/** Writes the marker when one is wanted; logs one line naming the path and the error on a failed write. */
+function recordSentinel(ctx, sentinelPath) {
+    if (!sentinelPath)
+        return { wrote: false, error: null };
+    const error = writeSentinel(sentinelPath);
+    if (error !== null)
+        ctx.log(`could not write the --sentinel file ${sentinelPath}: ${error}`);
+    return { wrote: error === null, error };
+}
 function reconcileFeature(ctx, top, branch, observed, sentinel, sentinelPath) {
     if (branch === "" || isSharedBranch(branch)) {
         throw new CommandError(EXIT.USAGE, "feature reconciliation needs a checked-out feature branch");
@@ -2191,14 +2163,14 @@ function reconcileFeature(ctx, top, branch, observed, sentinel, sentinelPath) {
         git(top, ["rev-parse", "--verify", "--quiet", `${headFlag}^{commit}`]) === null) {
         throw new CommandError(EXIT.USAGE, `--head ${headFlag} does not name a commit`);
     }
-    clearSentinel(top, sentinelPath);
+    clearSentinel(sentinelPath);
     const checkEligible = (candidate) => {
         try {
             assertShipEligible(top, candidate);
         }
         catch (err) {
             if (err instanceof CommandError && err.code === EXIT_SHIP_INELIGIBLE) {
-                writeSentinel(top, sentinelPath);
+                recordSentinel(ctx, sentinelPath);
             }
             throw err;
         }
@@ -2251,14 +2223,15 @@ function reconcileFeature(ctx, top, branch, observed, sentinel, sentinelPath) {
             recordMerge(path.resolve(ctx.cwd, file), m.before, after);
         if (m.code !== EXIT.OK) {
             const resolvedTarget = git(top, ["rev-parse", "--verify", "--quiet", `${target}^{commit}`]) ?? target;
-            const wroteSentinel = writeSentinel(top, sentinelPath);
+            const sentinelWrite = recordSentinel(ctx, sentinelPath);
             ctx.emit({
                 branch,
                 head: after,
                 remoteHead: observed.remoteHead,
                 ...m,
                 target: resolvedTarget,
-                sentinel: wroteSentinel ? sentinel : null,
+                sentinel: sentinelWrite.wrote ? sentinel : null,
+                ...(sentinelWrite.error === null ? {} : { sentinelError: sentinelWrite.error }),
             });
         }
         return m.code;
@@ -2395,7 +2368,7 @@ function syncVerb(ctx) {
         const code = reconcileFeature(ctx, top, branch, observed, sentinel, sentinelPath);
         if (code !== EXIT.OK) {
             if (code === EXIT_REFUSED)
-                writeSentinel(top, sentinelPath);
+                recordSentinel(ctx, sentinelPath);
             return code;
         }
     }
@@ -2450,7 +2423,7 @@ function syncVerb(ctx) {
         return m.code;
     }
     if (merge) {
-        clearSentinel(top, sentinelPath);
+        clearSentinel(sentinelPath);
         const fid = str(ctx.flags.fid) || branch.replace(/^feat\//, "");
         const m = mergeDev(top, {
             branch,
@@ -2462,7 +2435,7 @@ function syncVerb(ctx) {
                 ? runGit(top, ["merge-base", "--is-ancestor", target, "HEAD"]).ok
                 : out.basePath === "A",
         }, ctx.log);
-        const wroteSentinel = m.code !== EXIT.OK && writeSentinel(top, sentinelPath);
+        const sentinelWrite = m.code !== EXIT.OK ? recordSentinel(ctx, sentinelPath) : { wrote: false, error: null };
         const newHead = git(top, ["rev-parse", "HEAD"]) ?? head;
         ctx.emit({
             ...out,
@@ -2476,7 +2449,8 @@ function syncVerb(ctx) {
             carried: m.carried,
             pending: m.pending,
             aborted: m.aborted,
-            sentinel: wroteSentinel ? sentinel : null,
+            sentinel: sentinelWrite.wrote ? sentinel : null,
+            ...(sentinelWrite.error === null ? {} : { sentinelError: sentinelWrite.error }),
         });
         const statusFile = str(ctx.flags.file);
         if (m.merged && statusFile !== undefined)
@@ -3187,6 +3161,7 @@ export const branchesCommand = {
                 pending: "--merge: the paths left conflicted for a hand resolution (empty otherwise)",
                 aborted: "--merge: a refused merge was aborted",
                 sentinel: "--merge / --reconcile-feature: the sentinel written on pending, refused, or failed-generate outcomes (null otherwise)",
+                sentinelError: "--merge / --reconcile-feature: the error text when the sentinel write failed (absent otherwise)",
             },
             exitCodes: {
                 [EXIT_DIFF_FAILED]: "--feature-state: commit ancestry or bookkeeping classification could not be read",
diff --git a/dist/commands/workflow/junit.js b/dist/commands/workflow/junit.js
index ba59756f9..97c482dbf 100644
--- a/dist/commands/workflow/junit.js
+++ b/dist/commands/workflow/junit.js
@@ -80,7 +80,6 @@ export function reportFailures(dir) {
     const dirStat = fs.lstatSync(dir, { throwIfNoEntry: false });
     if (!dirStat?.isDirectory())
         return null;
-    const realDir = fs.realpathSync(dir);
     const xml = fs.readdirSync(dir, { recursive: true }).filter((f) => {
         if (!f.endsWith(".xml"))
             return false;
@@ -95,20 +94,7 @@ export function reportFailures(dir) {
                 return false;
         }
         const full = path.join(dir, ...relSegments);
-        if (!fs.lstatSync(full, { throwIfNoEntry: false })?.isFile())
-            return false;
-        const expected = path.join(realDir, ...relSegments);
-        let realFull;
-        try {
-            realFull = fs.realpathSync(full);
-        }
-        catch (err) {
-            const code = err.code;
-            if (code === "ENOENT" || code === "ENOTDIR" || code === "ELOOP")
-                return false;
-            throw err;
-        }
-        return realFull === expected;
+        return fs.lstatSync(full, { throwIfNoEntry: false })?.isFile() === true;
     });
     if (xml.length === 0)
         return null;
@@ -171,12 +157,49 @@ export function checkoutRelPath(top, fullPath) {
     const posixRel = rel.split(path.sep).join("/");
     return posixRel.split("/").includes("..") ? null : posixRel;
 }
+/**
+ * The reason `targetPath` is not a safe write target for a file or folder of `kind`, or null:
+ * a file as an ancestor folder, a non-regular leaf (or a file where a folder belongs), or
+ * the checkout root.
+ */
+export function publishTargetProblem(top, targetPath, kind) {
+    const abs = path.resolve(targetPath);
+    const parsed = path.parse(abs);
+    const absSegments = abs.slice(parsed.root.length).split(path.sep).filter(Boolean);
+    let parentExists = true;
+    let walk = parsed.root;
+    for (const seg of absSegments.slice(0, -1)) {
+        walk = path.join(walk, seg);
+        const lst = fs.lstatSync(walk, { throwIfNoEntry: false });
+        if (lst === undefined) {
+            parentExists = false;
+            break;
+        }
+        if (lst.isDirectory())
+            continue;
+        if (lst.isSymbolicLink()) {
+            const targetStat = fs.statSync(walk, { throwIfNoEntry: false });
+            if (targetStat?.isDirectory())
+                continue;
+        }
+        return `refusing to traverse non-directory ancestor at ${targetPath}`;
+    }
+    const leafStat = parentExists ? fs.lstatSync(abs, { throwIfNoEntry: false }) : undefined;
+    if (leafStat !== undefined) {
+        if (kind === "file" ? !leafStat.isFile() : !leafStat.isDirectory()) {
+            return `refusing to overwrite symlink or non-${kind === "file" ? "regular file" : "directory"} at ${targetPath}`;
+        }
+    }
+    if (resolvePreservingLeaf(abs) === resolveSegments(top, false)) {
+        return `refusing to overwrite checkout root at ${targetPath}`;
+    }
+    return null;
+}
 export const fileHash = (file) => createHash("sha256").update(fs.readFileSync(file)).digest("hex");
 function listContainedXmlFiles(dir) {
     const dirStat = fs.lstatSync(dir, { throwIfNoEntry: false });
     if (!dirStat || !dirStat.isDirectory())
         return [];
-    const realDir = fs.realpathSync(dir);
     const results = [];
     const visit = (relSegments) => {
         const currentDir = path.join(dir, ...relSegments);
@@ -189,25 +212,13 @@ function listContainedXmlFiles(dir) {
             if (!st)
                 continue;
             if (st.isDirectory()) {
-                const subRel = path.relative(realDir, fs.realpathSync(full));
-                if (subRel !== "" &&
-                    subRel !== ".." &&
-                    !subRel.startsWith(`..${path.sep}`) &&
-                    !path.isAbsolute(subRel)) {
-                    visit(nextSegments);
-                }
+                visit(nextSegments);
             }
             else if (st.isFile() && name.endsWith(".xml")) {
-                const fileRel = path.relative(realDir, fs.realpathSync(full));
-                if (fileRel !== "" &&
-                    fileRel !== ".." &&
-                    !fileRel.startsWith(`..${path.sep}`) &&
-                    !path.isAbsolute(fileRel)) {
-                    results.push({
-                        fsRel: nextSegments.join(path.sep),
-                        rel: nextSegments.join("/"),
-                    });
-                }
+                results.push({
+                    fsRel: nextSegments.join(path.sep),
+                    rel: nextSegments.join("/"),
+                });
             }
         }
     };
diff --git a/dist/commands/workflow/steps.js b/dist/commands/workflow/steps.js
index 703aa1135..9e16b2023 100644
--- a/dist/commands/workflow/steps.js
+++ b/dist/commands/workflow/steps.js
@@ -32,7 +32,7 @@ import { readHolder, resolveMonth, workflowLockPath } from "./locks.js";
 import { EXIT_NO_STATUS, FILE_FLAG, GROUP_FLAG, STEP_FLAG, WORKFLOW_FLAG, extraField, nonNegativeInt, positiveInt, readRuns, readStatusRows, readRunsAt, statusFile, str, } from "./status.js";
 import { COMMENT_FILE_OUTPUT, POST_FLAG, TRACKER_OUTPUT, commentFileOf, postForVerb, } from "./tracker.js";
 import { ANY_SPAN, codeSpan, nextFence, parsePlanBlocks } from "./plan-blocks.js";
-import { PLAN_TASKS_STEP, RED_PROVEN, RED_STEP, isGitObjectSha, lockBaselines, managedActiveWorkflowRows, planCaps, plannedKeys, readTestFirst, redKey, resolveGate, runPlanPath, sameTestName, touchedTests, doneTasks, } from "./tests.js";
+import { PLAN_TASKS_STEP, isGitObjectSha, managedActiveWorkflowRows, planCaps, readTestFirst, resolveGate, runPlanPath, sameTestName, touchedTests, doneTasks, } from "./tests.js";
 import { addTakeoverTasks } from "./tasks.js";
 import { addAllButCopied } from "./worktrees.js";
 /** The recorded file blob an agent can inspect while restoring one locked test. */
@@ -668,10 +668,8 @@ function restoreIndex(snap) {
     fs.rmSync(lock, { force: true });
     return null;
 }
-/** The `--field` extras; `changedTests` is written by the planned-test lock alone. */
+/** The `--field` extras. */
 function fieldExtras(specs) {
-    if (specs.some((x) => x.startsWith("changedTests=")))
-        throw new CommandError(EXIT.USAGE, "--field cannot set changedTests; only the planned-test lock in `steps finish` writes it");
     return Object.fromEntries(specs.map(extraField));
 }
 /**
@@ -1212,45 +1210,7 @@ function bodyProblem(ctx, agent, artifact, declared, header, verdict) {
     }
     return undefined;
 }
-function verifyRowLoosened(cwd, row) {
-    if (typeof row.loosened === "string")
-        return row.loosened.trim();
-    const artifact = Array.isArray(row.artifacts) ? row.artifacts[0] : undefined;
-    if (typeof artifact !== "string" || isUrl(artifact))
-        return undefined;
-    const abs = path.resolve(cwd, artifact);
-    if (!fs.existsSync(abs))
-        return undefined;
-    const lines = fs.readFileSync(abs, "utf-8").split(/\r?\n/);
-    const end = lines.indexOf(VERDICT_END);
-    if (end === -1)
-        return undefined;
-    for (const line of lines.slice(0, end)) {
-        const m = /^Loosened:\s*(.*)$/.exec(line.trim());
-        if (m)
-            return m[1].trim();
-    }
-    return undefined;
-}
-const realpathNative = (target) => typeof fs.realpathSync.native === "function"
-    ? fs.realpathSync.native(target)
-    : fs.realpathSync(target);
-function canonicalPath(target) {
-    const abs = path.resolve(target);
-    if (fs.existsSync(abs))
-        return realpathNative(abs);
-    const tail = [];
-    let cur = abs;
-    while (!fs.existsSync(cur)) {
-        const parent = path.dirname(cur);
-        if (parent === cur)
-            return abs;
-        tail.unshift(path.basename(cur));
-        cur = parent;
-    }
-    return path.join(realpathNative(cur), ...tail);
-}
-function requireCanonicalPlanPath(opts) {
+function requirePlanFile(opts) {
     let stat;
     try {
         stat = fs.statSync(opts.planPath);
@@ -1261,98 +1221,6 @@ function requireCanonicalPlanPath(opts) {
     if (!stat.isFile()) {
         throw new CommandError(EXIT.USAGE, `--plan (${opts.planArg}) must be a file`);
     }
-    const canonPlan = canonicalPath(opts.planPath);
-    const canonTop = canonicalPath(opts.top);
-    if (canonPlan !== canonTop && !canonPlan.startsWith(`${canonTop}${path.sep}`)) {
-        throw new CommandError(EXIT.USAGE, `--plan (${opts.planArg}) must reside inside the repository`);
-    }
-    const canonStatus = canonicalPath(opts.statusAbs);
-    const rawLogsDir = canonicalPath(path.dirname(opts.statusAbs));
-    const canonLogsDir = canonicalPath(path.dirname(canonStatus));
-    if (canonPlan === rawLogsDir ||
-        canonPlan.startsWith(`${rawLogsDir}${path.sep}`) ||
-        canonPlan === canonLogsDir ||
-        canonPlan.startsWith(`${canonLogsDir}${path.sep}`)) {
-        throw new CommandError(EXIT.USAGE, `--plan (${opts.planArg}) cannot point inside the status log directory`);
-    }
-    if (opts.allArtifacts.some((a) => !isUrl(a) && canonicalPath(path.resolve(opts.cwd, a)) === canonPlan)) {
-        throw new CommandError(EXIT.USAGE, `--plan (${opts.planArg}) cannot point at a step artifact`);
-    }
-    const expectedPlan = runPlanPath(canonStatus);
-    if (fidOfStatusFile(canonStatus) !== undefined) {
-        if (!fs.existsSync(expectedPlan) || !fs.statSync(expectedPlan).isFile()) {
-            throw new CommandError(EXIT.USAGE, `run plan (${path.relative(opts.cwd, expectedPlan) || expectedPlan}) is missing`);
-        }
-        if (canonPlan !== canonicalPath(expectedPlan)) {
-            throw new CommandError(EXIT.USAGE, `--plan (${opts.planArg}) must match the run's plan (${path.relative(opts.cwd, expectedPlan) || expectedPlan})`);
-        }
-    }
-    else if (fs.existsSync(expectedPlan) && canonPlan !== canonicalPath(expectedPlan)) {
-        throw new CommandError(EXIT.USAGE, `--plan (${opts.planArg}) must match the run's plan (${path.relative(opts.cwd, expectedPlan) || expectedPlan})`);
-    }
-}
-function requireUnprovenOrLoosenedPlanTests(opts) {
-    const run = managedActiveWorkflowRows(opts.statusAbs, opts.workflow);
-    if (run === null)
-        return;
-    let lastRedIdx = -1;
-    for (let i = run.activeRows.length - 1; i >= 0; i--) {
-        const r = run.activeRows[i];
-        if (r.type === "step-done" &&
-            r.step === RED_STEP &&
-            r.group === opts.group &&
-            (r.status === undefined || r.status === "DONE")) {
-            lastRedIdx = i;
-            break;
-        }
-    }
-    if (lastRedIdx < 0)
-        return;
-    let awaitingVerify = false;
-    let hasLoosenedVerify = false;
-    for (const r of run.activeRows.slice(lastRedIdx + 1)) {
-        if (r.type !== "step-done" || r.uncommitted === true)
-            continue;
-        if (r.status !== undefined && r.status !== "DONE")
-            continue;
-        if (CODE_STEPS.has(String(r.step)) && r.group === opts.group) {
-            awaitingVerify = true;
-            hasLoosenedVerify = false;
-            continue;
-        }
-        if (awaitingVerify && r.step === "build-plan-verify" && r.group === opts.group) {
-            awaitingVerify = false;
-            const loosened = verifyRowLoosened(opts.cwd, r);
-            if (loosened !== undefined && loosened !== "" && loosened.toLowerCase() !== "none") {
-                hasLoosenedVerify = true;
-            }
-        }
-    }
-    if (hasLoosenedVerify)
-        return;
-    const openTests = readTestFirst(opts.planText ?? "", opts.group).flatMap((s) => s.kind === "test" && !opts.done.has(s.task)
-        ? s.tests.map((t) => ({ task: s.task, test: t.test, name: t.name }))
-        : []);
-    const baselines = lockBaselines(run.allRows, plannedKeys(opts.planText), {
-        top: opts.top,
-        statusFile: opts.statusAbs,
-        workflow: opts.workflow,
-        planText: opts.planText,
-        planFile: opts.planPath,
-    });
-    const lastRed = run.activeRows[lastRedIdx];
-    const allOpenProven = lastRed?.enforced === false
-        ? openTests.every((t) => {
-            const b = baselines.get(redKey(t.task, t.test, t.name));
-            return b !== undefined && b.state !== "missing";
-        })
-        : openTests.every((t) => {
-            const b = baselines.get(redKey(t.task, t.test, t.name));
-            return b !== undefined && RED_PROVEN.has(b.state);
-        });
-    if (allOpenProven) {
-        throw new CommandError(EXIT.USAGE, `bkit steps finish --step=${PLAN_TESTS_STEP} --group=${opts.group} is refused: group ${opts.group}'s planned tests are already proven red with no subsequent build-plan-verify Loosened restore`);
-    }
 }
 async function finish(ctx) {
     const f = ctx.flags;
@@ -1710,29 +1578,11 @@ async function finish(ctx) {
         if (group === undefined)
             throw new CommandError(EXIT.USAGE, `--group is required to finish ${PLAN_TESTS_STEP}`);
         const top = git(ctx.cwd, ["rev-parse", "--show-toplevel"]) ?? ctx.cwd;
-        const statusAbs = path.resolve(ctx.cwd, file);
         const planPath = path.resolve(ctx.cwd, planArg);
-        requireCanonicalPlanPath({
-            cwd: ctx.cwd,
-            top,
-            statusAbs,
-            planArg,
-            planPath,
-            allArtifacts,
-        });
+        requirePlanFile({ planArg, planPath });
         const planText = fs.existsSync(planPath) ? fs.readFileSync(planPath, "utf-8") : undefined;
         const planTasks = parsePlanBlocks(planText ?? "").tasks;
         const done = new Set(planTasks.filter((t) => t.done).map((t) => t.task));
-        requireUnprovenOrLoosenedPlanTests({
-            cwd: ctx.cwd,
-            top,
-            statusAbs,
-            workflow,
-            group,
-            planPath,
-            planText,
-            done,
-        });
         if (commit === "auto") {
             const source = sourceTouched(ctx.cwd, {
                 plan: planPath,
@@ -1751,7 +1601,7 @@ async function finish(ctx) {
             // Only a per-test lock binds here: an earlier group's test held by its whole file's blob
             // (no line carries its name, or the file was missing) cannot tell this group's own new
             // tests in that file from an edit to it.
-            const locked = touchedTests(top, path.resolve(ctx.cwd, file), workflow, planText, planPath)
+            const locked = touchedTests(top, path.resolve(ctx.cwd, file), workflow, planText)
                 .filter((c) => !c.wholeFile || inGroup.has(c.task))
                 .filter((c) => !mine.some((m) => m.test === c.test && sameTestName(m.name, c.name)));
             const tests = locked.map((c) => ({ test: c.test, name: c.name }));
@@ -1821,19 +1671,9 @@ async function finish(ctx) {
         const top = git(ctx.cwd, ["rev-parse", "--show-toplevel"]) ?? ctx.cwd;
         const statusAbs = path.resolve(ctx.cwd, file);
         const planArg = str(f.plan);
-        const planFile = planArg === undefined
-            ? runPlanPath(canonicalPath(statusAbs))
-            : path.resolve(ctx.cwd, planArg);
-        if (planArg !== undefined) {
-            requireCanonicalPlanPath({
-                cwd: ctx.cwd,
-                top,
-                statusAbs,
-                planArg,
-                planPath: planFile,
-                allArtifacts,
-            });
-        }
+        const planFile = planArg === undefined ? runPlanPath(statusAbs) : path.resolve(ctx.cwd, planArg);
+        if (planArg !== undefined)
+            requirePlanFile({ planArg, planPath: planFile });
         const plan = fs.existsSync(planFile) ? fs.readFileSync(planFile, "utf-8") : undefined;
         const execution = artifacts[0] ? readTextFile(path.resolve(ctx.cwd, artifacts[0])) : undefined;
         const completed = execution?.ok ? doneTasks(execution.text) : [];
@@ -1846,7 +1686,7 @@ async function finish(ctx) {
         };
         const changingTask = planBlocks.tasks.filter((t) => t.group === group && completed.includes(t.task)).at(-1)
             ?.task ?? null;
-        const changed = touchedTests(top, path.resolve(ctx.cwd, file), workflow, plan, planFile);
+        const changed = touchedTests(top, path.resolve(ctx.cwd, file), workflow, plan);
         const locked = [];
         for (const c of changed) {
             const at = locked.findIndex((existing) => path.posix.normalize(existing.test) === path.posix.normalize(c.test) &&
@@ -2150,9 +1990,7 @@ export const stepsCommand = {
                     throw new CommandError(EXIT_ARTIFACT, bad.join("; "));
                 const extras = fieldExtras(list(f.field));
                 if (workflow === "build" && step === "build-plan-verify") {
-                    const loosened = verifyRowLoosened(ctx.cwd, { ...extras, artifacts });
-                    if (managedActiveWorkflowRows(path.resolve(ctx.cwd, file), workflow) !== null ||
-                        (loosened !== undefined && loosened !== "" && loosened.toLowerCase() !== "none")) {
+                    if (managedActiveWorkflowRows(path.resolve(ctx.cwd, file), workflow) !== null) {
                         throw new CommandError(EXIT.USAGE, "build-plan-verify must be recorded via bkit steps finish, not bkit steps done");
                     }
                 }
diff --git a/dist/commands/workflow/tests-base.js b/dist/commands/workflow/tests-base.js
index 1eef4ea41..5301895e9 100644
--- a/dist/commands/workflow/tests-base.js
+++ b/dist/commands/workflow/tests-base.js
@@ -20,7 +20,7 @@ import { readBkitConfig } from "../../shared/settings.js";
 import { withCleanup } from "../ci/ci.js";
 import { dropLandTree } from "../land.js";
 import { classifyLockOutcome, CommandError, EXIT, git, mainCheckoutRoot, outboxRoot, runGh, runGit, } from "../lib.js";
-import { caseLabel, checkoutRelPath, failedTestsField, fileHash, parseJunit, readFailureReports, reportFailures, resolvePreservingLeaf, runTestFile, } from "./junit.js";
+import { caseLabel, checkoutRelPath, failedTestsField, fileHash, parseJunit, publishTargetProblem, readFailureReports, reportFailures, resolvePreservingLeaf, runTestFile, } from "./junit.js";
 import { resolveOwnerRepo } from "./repo.js";
 import { latestRuntimeRow } from "./runtime.js";
 import { changedBetween } from "./tests-changed.js";
@@ -735,101 +735,19 @@ function readRows(file) {
     }
     return rows;
 }
-function checkoutRelativeForOutContainment(top, absTarget) {
-    const resolvedTop = path.resolve(top);
-    const direct = path.relative(resolvedTop, absTarget);
-    if (direct === "" ||
-        (direct !== ".." && !direct.startsWith(`..${path.sep}`) && !path.isAbsolute(direct))) {
-        return direct.split(path.sep).join("/");
-    }
-    if (!fs.lstatSync(resolvedTop, { throwIfNoEntry: false }))
-        return null;
-    const realTop = fs.realpathSync(resolvedTop);
-    const parsed = path.parse(absTarget);
-    const rest = absTarget.slice(parsed.root.length).split(path.sep).filter(Boolean);
-    let prefix = parsed.root;
-    for (let i = 0; i < rest.length; i++) {
-        prefix = path.join(prefix, rest[i]);
-        if (!fs.lstatSync(prefix, { throwIfNoEntry: false }))
-            break;
-        let realPrefix;
-        try {
-            realPrefix = fs.realpathSync(prefix);
-        }
-        catch (err) {
-            const code = err.code;
-            if (code === "ENOENT" || code === "ENOTDIR" || code === "ELOOP")
-                return null;
-            throw err;
-        }
-        if (realPrefix === realTop) {
-            return rest.slice(i + 1).join("/");
-        }
-    }
-    return null;
-}
-function assertSafeWriteTarget(top, targetFull, kind, label) {
-    const abs = path.resolve(targetFull);
-    const parsed = path.parse(abs);
-    const absSegments = abs.slice(parsed.root.length).split(path.sep).filter(Boolean);
-    let parentExists = true;
-    let walk = parsed.root;
-    for (const seg of absSegments.slice(0, -1)) {
-        walk = path.join(walk, seg);
-        const lst = fs.lstatSync(walk, { throwIfNoEntry: false });
-        if (lst === undefined) {
-            parentExists = false;
-            break;
-        }
-        if (lst.isDirectory())
-            continue;
-        if (lst.isSymbolicLink()) {
-            const targetStat = fs.statSync(walk, { throwIfNoEntry: false });
-            if (targetStat?.isDirectory())
-                continue;
-        }
-        throw new CommandError(EXIT.USAGE, `refusing to traverse non-directory ancestor at ${label}`);
-    }
-    if (parentExists) {
-        const leafStat = fs.lstatSync(abs, { throwIfNoEntry: false });
-        if (leafStat !== undefined &&
-            (kind === "file" ? !leafStat.isFile() : !leafStat.isDirectory())) {
-            throw new CommandError(EXIT.USAGE, `refusing to overwrite symlink or non-${kind === "file" ? "regular file" : "directory"} at ${label}`);
-        }
-    }
-    const rel = checkoutRelativeForOutContainment(top, abs);
-    if (rel !== null) {
-        if (rel === "") {
-            throw new CommandError(EXIT.USAGE, `refusing to overwrite checkout root at ${label}`);
-        }
-        const realTop = fs.statSync(top, { throwIfNoEntry: false }) !== undefined
-            ? fs.realpathSync(top)
-            : resolvePreservingLeaf(top);
-        const parts = rel.split("/");
-        let cur = realTop;
-        for (const seg of parts.slice(0, -1)) {
-            cur = path.join(cur, seg);
-            const st = fs.lstatSync(cur, { throwIfNoEntry: false });
-            if (st === undefined)
-                break;
-            if (!st.isDirectory()) {
-                throw new CommandError(EXIT.USAGE, `refusing to traverse symlinked directory inside checkout for ${label}`);
-            }
-        }
-        const expected = path.join(realTop, ...parts);
-        if (resolvePreservingLeaf(abs) !== expected) {
-            throw new CommandError(EXIT.USAGE, `refusing to traverse symlinked ancestor inside checkout for ${label}`);
-        }
-    }
+function refuseUnsafeTarget(top, targetFull, kind, label) {
+    const problem = publishTargetProblem(top, targetFull, kind);
+    if (problem !== null)
+        throw new CommandError(EXIT.USAGE, problem.replace(targetFull, label));
 }
 function assertSafeOutTarget(top, outFull) {
-    assertSafeWriteTarget(top, outFull, "file", `--out ${outFull}`);
+    refuseUnsafeTarget(top, outFull, "file", `--out ${outFull}`);
 }
 function assertSafeBaseLogTargets(top, logDir, count) {
-    assertSafeWriteTarget(top, logDir, "dir", logDir);
+    refuseUnsafeTarget(top, logDir, "dir", logDir);
     for (let n = 0; n < count; n++) {
         const targetLog = path.join(logDir, `${n}.log`);
-        assertSafeWriteTarget(top, targetLog, "file", targetLog);
+        refuseUnsafeTarget(top, targetLog, "file", targetLog);
     }
 }
 function plainBaseFailures(dir, warn) {
@@ -984,8 +902,8 @@ export const testsBaseVerb = {
                 if (!fs.existsSync(path.join(tmp, f)))
                     return;
                 const targetLog = path.join(logDir, `${n}.log`);
-                assertSafeWriteTarget(top, logDir, "dir", logDir);
-                assertSafeWriteTarget(top, targetLog, "file", targetLog);
+                refuseUnsafeTarget(top, logDir, "dir", logDir);
+                refuseUnsafeTarget(top, targetLog, "file", targetLog);
                 const ran = runTestFile(tmp, f, targetLog);
                 result.files.set(f, ran.cases);
                 result.exits.set(f, ran.exitCode);
diff --git a/dist/commands/workflow/tests.js b/dist/commands/workflow/tests.js
index 494f29d15..39a8fa9a5 100644
--- a/dist/commands/workflow/tests.js
+++ b/dist/commands/workflow/tests.js
@@ -30,11 +30,10 @@ import { readPackageJson } from "../../shared/package-json.js";
 import { COULD_NOT_RUN_EXIT_CODES, scriptCommand } from "../../shared/package-manager.js";
 import { CONFIG_DEFAULTS, readBkitConfig, taskCaps } from "../../shared/settings.js";
 import { FILE_FLAG, GROUP_FLAG, WORKFLOW_FLAG, positiveInt, readStatusRows, readRuns, statusFile, str, } from "./status.js";
-import { CODE_SPAN, NO_MARKERS_REASON, derivedTestMatrix, fenceNeverClosed, isEngineAppendedGroupTitle, parsePlanBlocks, reuseInventory, spansOf, spanValue, supersessionInventory, } from "./plan-blocks.js";
-import { decisionFileHeader, decisionItems } from "./open-decision.js";
+import { CODE_SPAN, NO_MARKERS_REASON, derivedTestMatrix, fenceNeverClosed, isEngineAppendedGroupTitle, parsePlanBlocks, reuseInventory, spanValue, supersessionInventory, } from "./plan-blocks.js";
 import { PLAN_TESTS_STEP, writeStepRow } from "./steps.js";
 import { activeRunStart } from "./counters.js";
-import { FAILED_TESTS_CAP, REPORT_ENV, caseLabel, checkoutRelPath, failedTestsField, fileHash, inventoryJunitReports, reportFailures, resolvePreservingLeaf, runGateUnderLock, runTestFile, runToLog, } from "./junit.js";
+import { FAILED_TESTS_CAP, REPORT_ENV, caseLabel, checkoutRelPath, failedTestsField, fileHash, inventoryJunitReports, reportFailures, publishTargetProblem, resolvePreservingLeaf, runGateUnderLock, runTestFile, runToLog, } from "./junit.js";
 import { clampFile } from "./context.js";
 import { minPushPathspecs } from "../ci/ci.js";
 import { requiredPushGate, runWithReceipt } from "../ci/push-gate.js";
@@ -260,91 +259,6 @@ function withStatusAppendLock(top, statusFile, fn, displayArg = statusFile) {
         return fn();
     });
 }
-function checkoutRelativeForContainment(top, absTarget) {
-    const resolvedTop = path.resolve(top);
-    const direct = path.relative(resolvedTop, absTarget);
-    if (direct === "" ||
-        (direct !== ".." && !direct.startsWith(`..${path.sep}`) && !path.isAbsolute(direct))) {
-        return direct.split(path.sep).join("/");
-    }
-    if (!fs.lstatSync(resolvedTop, { throwIfNoEntry: false }))
-        return null;
-    const realTop = fs.realpathSync(resolvedTop);
-    const parsed = path.parse(absTarget);
-    const rest = absTarget.slice(parsed.root.length).split(path.sep).filter(Boolean);
-    let prefix = parsed.root;
-    for (let i = 0; i < rest.length; i++) {
-        prefix = path.join(prefix, rest[i]);
-        if (!fs.lstatSync(prefix, { throwIfNoEntry: false }))
-            break;
-        let realPrefix;
-        try {
-            realPrefix = fs.realpathSync(prefix);
-        }
-        catch (err) {
-            const code = err.code;
-            if (code === "ENOENT" || code === "ENOTDIR" || code === "ELOOP")
-                return null;
-            throw err;
-        }
-        if (realPrefix === realTop) {
-            return rest.slice(i + 1).join("/");
-        }
-    }
-    return null;
-}
-function publishTargetProblem(top, targetPath, kind) {
-    const abs = path.resolve(targetPath);
-    const parsed = path.parse(abs);
-    const absSegments = abs.slice(parsed.root.length).split(path.sep).filter(Boolean);
-    let parentExists = true;
-    let walk = parsed.root;
-    for (const seg of absSegments.slice(0, -1)) {
-        walk = path.join(walk, seg);
-        const lst = fs.lstatSync(walk, { throwIfNoEntry: false });
-        if (lst === undefined) {
-            parentExists = false;
-            break;
-        }
-        if (lst.isDirectory())
-            continue;
-        if (lst.isSymbolicLink()) {
-            const targetStat = fs.statSync(walk, { throwIfNoEntry: false });
-            if (targetStat?.isDirectory())
-                continue;
-        }
-        return `refusing to traverse non-directory ancestor at ${targetPath}`;
-    }
-    const leafStat = parentExists ? fs.lstatSync(abs, { throwIfNoEntry: false }) : undefined;
-    if (leafStat !== undefined) {
-        if (kind === "file" ? !leafStat.isFile() : !leafStat.isDirectory()) {
-            return `refusing to overwrite symlink or non-${kind === "file" ? "regular file" : "directory"} at ${targetPath}`;
-        }
-    }
-    const rel = checkoutRelativeForContainment(top, abs);
-    if (rel !== null) {
-        if (rel === "") {
-            return `refusing to overwrite checkout root at ${targetPath}`;
-        }
-        const realTop = fs.statSync(top, { throwIfNoEntry: false }) !== undefined
-            ? fs.realpathSync(top)
-            : resolvePreservingLeaf(top);
-        const parts = rel.split("/");
-        let cur = realTop;
-        for (const seg of parts.slice(0, -1)) {
-            cur = path.join(cur, seg);
-            const st = fs.lstatSync(cur, { throwIfNoEntry: false });
-            if (st !== undefined && !st.isDirectory()) {
-                return `refusing to traverse symlinked directory inside checkout for ${targetPath}`;
-            }
-        }
-        const expected = path.join(realTop, ...parts);
-        if (resolvePreservingLeaf(abs) !== expected) {
-            return `refusing to traverse symlinked ancestor inside checkout for ${targetPath}`;
-        }
-    }
-    return null;
-}
 function assertPublishTargetSafe(top, targetPath, kind) {
     const problem = publishTargetProblem(top, targetPath, kind);
     if (problem !== null)
@@ -566,269 +480,17 @@ export function runPlanPath(statusFile) {
     const logs = path.dirname(statusFile);
     return path.join(path.dirname(path.dirname(logs)), `${path.basename(logs)}-plan.md`);
 }
-const ACCEPTED_DECISION = /^Accept(?: \(assumed\))?(?:$|[ \t]+—)/;
-const ITEM_BODY_STOP = /^\s*(?:`{3,}|~{3,}|[A-Z]\)[ \t]+|(?:Options|Recommended|Default if unanswered|Decision|Fix task|Rejected|Deferred):[ \t]*)/;
-const TEST_FILE_SPAN = /(?:^|\/)(?:__tests__\/|test_)|(?:\.(?:test|spec)|_test)\.[^/\s]+$|\.bats$/i;
-function strippedTaskTitle(title, withSingleSpan = false) {
-    const pattern = withSingleSpan
-        ? new RegExp(String.raw `^\s*Task\s+\d+\s*\(?${CODE_SPAN}\)?\s*(?:[—–:-]\s*|\s+)(.+?)\s*$`, "i")
-        : /^\s*Task\s+\d+\s*(?:[—–:-]\s*|\s+)(.+?)\s*$/i;
-    const m = pattern.exec(title);
-    const candidate = (withSingleSpan ? m?.[2] : m?.[1])?.trim() ?? "";
-    return candidate === "" ? null : candidate;
-}
-function changedTestItemMatches(title, itemText, task, test, testName) {
-    if (test.trim() === "" || testName.trim() === "")
-        return false;
-    const proseLines = [];
-    for (const line of itemText.split(/\r?\n/)) {
-        if (ITEM_BODY_STOP.test(line))
-            break;
-        proseLines.push(line);
-    }
-    const proseText = proseLines.join("\n");
-    const taskMatch = /\bTask\s+(\d+)\b/i.exec(title) ?? /\bTask\s+(\d+)\b/i.exec(proseText);
-    if (taskMatch === null || Number(taskMatch[1]) !== task)
-        return false;
-    const normTest = path.posix.normalize(test);
-    const titleSpans = spansOf(title).filter((s) => s !== "");
-    if (titleSpans.length >= 2) {
-        const s0 = titleSpans[0];
-        const s1 = titleSpans[1];
-        return ((path.posix.normalize(s0) === normTest && sameTestName(s1, testName)) ||
-            (sameTestName(s0, testName) && path.posix.normalize(s1) === normTest));
-    }
-    const headPrefix = /^\*\*Q\d+ — .+?:\*\*[ \t]*/.exec(proseText);
-    const bodyProse = headPrefix === null ? proseText : proseText.slice(headPrefix[0].length);
-    const bodySpans = spansOf(bodyProse).filter((s) => s !== "");
-    if (titleSpans.length === 1) {
-        const only = titleSpans[0];
-        if (sameTestName(only, testName)) {
-            const otherSpans = bodySpans.filter((s) => !sameTestName(s, testName));
-            return (otherSpans.some((s) => path.posix.normalize(s) === normTest) &&
-                !otherSpans.some((s) => TEST_FILE_SPAN.test(s) && path.posix.normalize(s) !== normTest));
-        }
-        if (path.posix.normalize(only) === normTest) {
-            if (bodySpans.some((s) => TEST_FILE_SPAN.test(s) && path.posix.normalize(s) !== normTest))
-                return false;
-            const proseName = strippedTaskTitle(title, true);
-            return ((proseName !== null && sameTestName(proseName, testName)) ||
-                bodySpans.some((s) => path.posix.normalize(s) !== normTest && sameTestName(s, testName)));
-        }
-        return false;
-    }
-    if (bodySpans.length >= 2) {
-        const b0 = bodySpans[0];
-        const b1 = bodySpans[1];
-        if ((path.posix.normalize(b0) === normTest && sameTestName(b1, testName)) ||
-            (sameTestName(b0, testName) && path.posix.normalize(b1) === normTest)) {
-            const rest = bodySpans.slice(2);
-            return !rest.some((s) => TEST_FILE_SPAN.test(s) && path.posix.normalize(s) !== normTest);
-        }
-    }
-    const proseName = strippedTaskTitle(title);
-    if (proseName === null || !sameTestName(proseName, testName))
-        return false;
-    const otherSpans = bodySpans.filter((s) => !sameTestName(s, testName));
-    return (otherSpans.some((s) => path.posix.normalize(s) === normTest) &&
-        !otherSpans.some((s) => TEST_FILE_SPAN.test(s) && path.posix.normalize(s) !== normTest));
-}
-function decisionCommitAllowed(top, rel, statusRel) {
-    const lastSha = git(top, ["log", "-n", "1", "--format=%H", "HEAD", "--", rel]);
-    if (lastSha === null || !isGitObjectSha(lastSha))
-        return false;
-    const blame = git(top, ["blame", "--porcelain", "HEAD", "--", rel]);
-    if (blame === null)
-        return false;
-    const shas = new Set([
-        lastSha,
-        ...[...blame.matchAll(/^([0-9a-f]{40,64}) \d+ \d+/gm)].map((m) => m[1]),
-    ]);
-    if ([...shas].some((s) => /^0+$/.test(s)))
-        return false;
-    for (const sha of shas) {
-        const files = (git(top, ["show", "--name-only", "--format=", sha]) ?? "")
-            .split("\n")
-            .filter(Boolean);
-        if (!files.includes(statusRel))
-            continue;
-        const afterRes = runGit(top, ["show", `${sha}:${statusRel}`]);
-        if (!afterRes.ok)
-            return false;
-        const parentRes = runGit(top, ["rev-parse", "--verify", `${sha}^`]);
-        const beforeRes = parentRes.ok
-            ? runGit(top, ["show", `${parentRes.stdout}:${statusRel}`])
-            : null;
-        const beforeText = beforeRes !== null && beforeRes.ok ? beforeRes.stdout : "";
-        if (!afterRes.stdout.startsWith(beforeText))
-            return false;
-        const addedLines = afterRes.stdout
-            .slice(beforeText.length)
-            .split(/\r?\n/)
-            .filter((l) => l.trim() !== "");
-        if (addedLines.length === 0)
-            continue;
-        const addedRows = [];
-        for (const line of addedLines) {
-            const parsed = parseJson(line);
-            if (!parsed.ok || typeof parsed.value !== "object" || parsed.value === null)
-                return false;
-            addedRows.push(parsed.value);
-        }
-        const lastRow = addedRows.at(-1);
-        if (lastRow !== undefined &&
-            lastRow.type === "step-done" &&
-            CODE_STEPS.has(String(lastRow.step)))
-            return false;
-    }
-    return true;
-}
-function decisionApprovalRowIndex(rows, workflow, decisionFileName, questionNumber) {
-    const decisionStep = `${workflow}-decision`;
-    let firstCountsIdx = -1;
-    let stepIdx = -1;
-    let answerIdx = -1;
-    for (const [i, r] of rows.entries()) {
-        if (r.workflow !== undefined && r.workflow !== workflow)
-            continue;
-        if (r.type === "decision-counts" &&
-            typeof r.file === "string" &&
-            path.basename(r.file) === decisionFileName &&
-            firstCountsIdx < 0) {
-            firstCountsIdx = i;
-        }
-        else if (r.type === "decision-answer" &&
-            typeof r.file === "string" &&
-            path.basename(r.file) === decisionFileName &&
-            (r.q === undefined || Number(r.q) === questionNumber) &&
-            r.rejected !== true &&
-            answerIdx < 0) {
-            answerIdx = i;
-        }
-        else if (r.type === "step-done" &&
-            r.step === decisionStep &&
-            Array.isArray(r.artifacts) &&
-            r.artifacts.some((a) => typeof a === "string" && path.basename(a) === decisionFileName)) {
-            stepIdx = i;
-        }
-    }
-    if (stepIdx >= 0)
-        return stepIdx;
-    if (firstCountsIdx >= 0)
-        return firstCountsIdx;
-    return answerIdx;
-}
-function buildChangedTestApprovals(rows, approval) {
-    if (approval === undefined)
-        return () => false;
-    const statusAbs = path.resolve(approval.top, approval.statusFile);
-    const logDir = path.dirname(statusAbs);
-    const logDirRel = repoRel(approval.top, approval.top, logDir);
-    const statusRel = repoRel(approval.top, approval.top, statusAbs);
-    const startedCount = rows.filter((r) => r.type === "workflow-started" &&
-        (r.workflow === undefined || r.workflow === approval.workflow)).length;
-    const currentRun = startedCount > 0 ? startedCount : 1;
-    const decisionPattern = new RegExp(`^${escapeRegExp(approval.workflow)}-decision-([1-9][0-9]*)-([0-9]+)\\.md$`);
-    const headCache = new Map();
-    const readHead = (normRel) => {
-        if (!headCache.has(normRel)) {
-            const shown = runGit(approval.top, ["show", `HEAD:${normRel}`]);
-            headCache.set(normRel, shown.ok ? shown.stdout : null);
-        }
-        return headCache.get(normRel);
-    };
-    const read = (relPath) => {
-        const norm = path.posix.normalize(relPath.split(path.sep).join("/"));
-        if (norm === statusRel) {
-            return fs.existsSync(statusAbs) ? fs.readFileSync(statusAbs, "utf-8") : null;
-        }
-        return readHead(norm);
-    };
-    const decisionApprovedItems = [];
-    if (!logDirRel.startsWith("../") && !path.isAbsolute(logDirRel)) {
-        const treeSpec = logDirRel === "" ? "HEAD" : `HEAD:${logDirRel}`;
-        const tree = runGit(approval.top, ["ls-tree", "--name-only", treeSpec]);
-        if (tree.ok) {
-            const files = tree.stdout
-                .split(/\r?\n/)
-                .filter(Boolean)
-                .map((f) => {
-                const m = decisionPattern.exec(f);
-                return m === null ? null : { f, run: Number(m[1]), seq: Number(m[2]) };
-            })
-                .filter((x) => x !== null && x.run >= 1 && x.run <= currentRun)
-                .sort((a, b) => a.run - b.run || a.seq - b.seq);
-            for (const { f, run } of files) {
-                const rel = logDirRel === "" ? f : `${logDirRel}/${f}`;
-                if (!decisionCommitAllowed(approval.top, rel, statusRel))
-                    continue;
-                if (decisionFileHeader(read, rel).Question !== "CHANGED_TESTS")
-                    continue;
-                for (const item of decisionItems(read, rel)) {
-                    if (item.rejected || item.decision === null || !ACCEPTED_DECISION.test(item.decision))
-                        continue;
-                    const rowIndex = decisionApprovalRowIndex(rows, approval.workflow, f, item.n);
-                    if (rowIndex < 0)
-                        continue;
-                    decisionApprovedItems.push({
-                        run,
-                        rowIndex,
-                        title: item.title,
-                        text: item.text,
-                    });
-                }
-            }
-        }
-    }
-    const exceptionApproved = [];
-    const candidatePlanFile = approval.planFile ??
-        (fs.existsSync(runPlanPath(statusAbs)) ? runPlanPath(statusAbs) : undefined);
-    const planText = approval.planText ??
-        (candidatePlanFile !== undefined && fs.existsSync(candidatePlanFile)
-            ? fs.readFileSync(candidatePlanFile, "utf-8")
-            : undefined);
-    if (planText !== undefined &&
-        candidatePlanFile !== undefined &&
-        fs.existsSync(candidatePlanFile)) {
-        const planRel = repoRel(approval.top, approval.top, candidatePlanFile);
-        for (const s of readTestFirst(planText)) {
-            if (s.kind !== "test" || s.exception === undefined)
-                continue;
-            if (exceptionRefusal(approval.top, planRel, s.exception.lines, statusRel) !== null)
-                continue;
-            for (const t of s.exception.tests) {
-                exceptionApproved.push({ task: s.task, test: path.posix.normalize(t.test), name: t.name });
-            }
-        }
-    }
-    return (task, test, testName, rowRun, changedRowIndex) => {
-        const norm = path.posix.normalize(test);
-        if (exceptionApproved.some((e) => e.task === task && e.test === norm && sameTestName(e.name, testName)))
-            return true;
-        return decisionApprovedItems.some((it) => it.run >= rowRun &&
-            it.run <= currentRun &&
-            it.rowIndex > changedRowIndex &&
-            changedTestItemMatches(it.title, it.text, task, norm, testName));
-    };
-}
 /**
  * The lock's baseline per planned test, from the status rows in order: every `build-tests-red`
- * entry (a proven red is never replaced by an unproven result for the same lines) and every
- * approved `changedTests` record of a code step; the latest per key wins. `planned` (the
- * plan-named key set) limits the keys; null keeps them all.
+ * entry (a proven red is never replaced by an unproven result for the same lines); the latest
+ * per key wins. A code step's `changedTests` record is never approved, so it moves no baseline.
+ * `planned` (the plan-named key set) limits the keys; null keeps them all.
  */
-export function lockBaselines(rows, planned, approval) {
+export function lockBaselines(rows, planned) {
     const out = new Map();
     /** The newest blob any red recorded per test file (a later tests step's additions included). */
     const newestBlob = new Map();
-    let startedRuns = 0;
-    let approvedChange;
-    for (const [rowIndex, row] of rows.entries()) {
-        if (row.type === "workflow-started" &&
-            (approval === undefined || row.workflow === undefined || row.workflow === approval.workflow)) {
-            startedRuns += 1;
-            continue;
-        }
+    for (const row of rows) {
         if (row.type !== "step-done")
             continue;
         if (row.step === RED_STEP && typeof row.group === "number") {
@@ -868,39 +530,6 @@ export function lockBaselines(rows, planned, approval) {
                         });
             }
         }
-        if (CODE_STEPS.has(String(row.step)) && Array.isArray(row.changedTests)) {
-            const rowRun = startedRuns > 0 ? startedRuns : 1;
-            approvedChange ??= buildChangedTestApprovals(rows, approval);
-            for (const c of row.changedTests) {
-                if (typeof c.task !== "number" || typeof c.test !== "string" || c.test.trim() === "")
-                    continue;
-                if (typeof c.testName !== "string" || c.testName.trim() === "")
-                    continue;
-                if (typeof c.reason !== "string" || c.reason === "")
-                    continue;
-                if (!approvedChange(c.task, c.test, c.testName, rowRun, rowIndex))
-                    continue;
-                const key = redKey(c.task, c.test, c.testName);
-                if (planned !== null && !planned.has(key))
-                    continue;
-                const earlier = out.get(key);
-                out.set(key, {
-                    task: c.task,
-                    test: c.test,
-                    testName: c.testName,
-                    state: "red",
-                    blob: null,
-                    block: typeof c.block === "string" ? c.block : null,
-                    fromChange: true,
-                    text: typeof c.after === "string" ? c.after : null,
-                    origin: earlier?.origin ?? (typeof c.blob === "string" ? c.blob : null),
-                    reasons: [
-                        ...(earlier?.reasons ?? []),
-                        ...(typeof c.reason === "string" ? [c.reason] : []),
-                    ],
-                });
-            }
-        }
     }
     // A test no line names (block null) is locked by its whole file, against the file's newest red blob.
     for (const b of out.values()) {
@@ -913,7 +542,7 @@ export function lockBaselines(rows, planned, approval) {
     }
     return out;
 }
-/** The code and remediation steps of a build run whose approved `changedTests` records move baselines. */
+/** The code and remediation steps of a build run. */
 export const CODE_STEPS = new Set([
     "build-plan-tasks",
     "build-plan-gaps-remediate",
@@ -991,8 +620,6 @@ function requireOpenPlanTestsStep(file, workflow, group) {
         if (r.type !== "step-done")
             continue;
         if (r.step === PLAN_TESTS_STEP && r.group === group) {
-            if (r.uncommitted === true)
-                continue;
             open = r.status === undefined || r.status === "DONE";
         }
         else {
@@ -1023,7 +650,7 @@ export function plannedKeys(plan) {
  * line still names are checked: a name the plan dropped locks nothing. Each result carries the
  * test's task, its current block and the reasons already recorded, for `finish`.
  */
-export function touchedTests(top, file, workflow, plan, planFile) {
+export function touchedTests(top, file, workflow, plan) {
     const touched = [];
     const texts = new Map();
     const textOf = (test) => {
@@ -1038,13 +665,7 @@ export function touchedTests(top, file, workflow, plan, planFile) {
         : fs.existsSync(path.join(top, file))
             ? path.join(top, file)
             : path.resolve(file);
-    for (const t of lockBaselines(workflowRows(statusAbs, workflow), plannedKeys(plan), {
-        top,
-        statusFile: statusAbs,
-        workflow,
-        planText: plan,
-        planFile,
-    }).values()) {
+    for (const t of lockBaselines(workflowRows(statusAbs, workflow), plannedKeys(plan)).values()) {
         const now = blockHash(textOf(t.test), t.testName);
         const hit = (wholeFile) => touched.push({
             test: t.test,
@@ -2258,15 +1879,6 @@ function writeAuditReport(log, o) {
         out.push("", "## Unproven", "");
     for (const u of o.unproven)
         out.push(`- Task ${u.task} \`${u.test}\` "${u.name}" — ${u.detail}; the owner answers it at the end of the build`);
-    if (o.changed.length > 0)
-        out.push("", "## Changed by a code step", "");
-    for (const c of o.changed) {
-        out.push(`- Task ${c.task} \`${c.test}\` "${c.name}" — recorded code-step change: ${c.reason}`);
-        if (c.diff !== null) {
-            const fence = fenceFor(c.diff);
-            out.push("", `  ${fence}diff`, ...c.diff.split("\n").map((l) => `  ${l}`), `  ${fence}`, "");
-        }
-    }
     for (const t of o.outputs) {
         const fence = fenceFor(t.tail);
         out.push("", `## Runner output — \`${t.test}\``, "", fence, t.tail, fence);
@@ -3300,13 +2912,7 @@ export const testsCommand = {
                 // retry, a handover or a task added to the group runs only what is left, and an edit
                 // to another test of the same file costs no proof. A test whose lines could not be
                 // found, and rows from before per-test locking, stand while the whole file is unchanged.
-                const proven = lockBaselines(workflowRows(status, workflow), null, {
-                    top,
-                    statusFile: status,
-                    workflow,
-                    planText,
-                    planFile: plan === undefined ? undefined : path.resolve(ctx.cwd, plan),
-                });
+                const proven = lockBaselines(workflowRows(status, workflow), null);
                 const textOf = (test) => {
                     const abs = path.join(top, test);
                     return fs.existsSync(abs) ? fs.readFileSync(abs, "utf-8") : null;
@@ -3558,7 +3164,6 @@ export const testsCommand = {
                 gaps: "[{task, kind, detail, fixable, logLine}]: no-test-first | test-first-malformed | test-first-unread (task null: a plan-level format problem) | not-green | exception-refused (a task whose only test field is a TEST EXCEPTION not honoured) | delete-still-referenced (a DELETE line's file still exists, or its name is still found in the tree); fixable is null when the gap needs a diff read; logLine is the line the verifier appends",
                 alreadyLanded: "[{task, test, name, reason}]: tests the tests step accepted as passing before any task code (passed-accepted on the red row); no red is due for them",
                 unproven: "[{task, test, name, detail}]: tests with no proven red (no build-tests-red row, or a state other than red, red-not-loaded, updated or passed-accepted) and no honoured TEST EXCEPTION; never a gap — the owner answers them once, at the end of the build",
-                changed: "[{task, test, name, reason, diff, additive}]: retained changedTests records from earlier code steps, with each test's own-line diff and whether it only adds lines; advisory evidence",
                 takenOver: "[{task, from, test, name, state, diff, additive}]: planned tests a later task took over (a red entry with from); diff / additive compare the test's own lines at the earlier owner's red with the file now (null when a side cannot be read); never a gap, never unproven",
                 updated: "[{task, test, name, base, additive, diff}]: existing tests the tests step changed (updated on the red row); base is the group's start commit; additive = the test's own lines since base gained lines and lost none (null when a side cannot be read), diff = their unified line diff; the verifier judges each diff — it may add expectations, never remove or loosen one",
                 log: "where the report was written (as given)",
@@ -3594,28 +3199,6 @@ export const testsCommand = {
                         ? `\`${BKIT_TEST_FILE_SCRIPT}\` is not declared in package.json`
                         : undefined);
                 const statusPath = statusFile(ctx);
-                const planAbs = plan === undefined ? undefined : path.resolve(ctx.cwd, plan);
-                const approval = {
-                    top,
-                    statusFile: statusPath,
-                    workflow,
-                    planText,
-                    planFile: planAbs,
-                };
-                const changed = [
-                    ...lockBaselines(workflowRows(statusPath, workflow), plannedKeys(planText), approval).values(),
-                ]
-                    .filter((b) => b.fromChange && b.reasons.length > 0)
-                    .map((b) => ({
-                    task: b.task,
-                    test: b.test,
-                    name: b.testName,
-                    reason: b.reasons.join("; "),
-                    ...(() => {
-                        const d = baselineDiff(top, b.origin, b.test, b.testName);
-                        return { diff: d?.diff ?? null, additive: d?.additive ?? null };
-                    })(),
-                }));
                 const empty = {
                     verdict: null,
                     rows: [],
@@ -3625,7 +3208,6 @@ export const testsCommand = {
                     unproven: [],
                     updated: [],
                     takenOver: [],
-                    changed,
                     outputs: [],
                 };
                 if (reason !== undefined) {
@@ -3640,14 +3222,15 @@ export const testsCommand = {
                         unproven: [],
                         updated: [],
                         takenOver: [],
-                        changed,
                         log: logArg,
                     });
                     ctx.log(`test-first not enforced: ${reason}`);
                     return refusal === undefined ? EXIT.OK : EXIT.NO;
                 }
                 const reds = redEntries(statusPath, workflow);
-                const drifted = new Set(touchedTests(top, statusPath, workflow, planText, planAbs).map((c) => redKey(c.task, c.test, c.name)));
+                const touched = touchedTests(top, statusPath, workflow, planText);
+                const drifted = new Set(touched.map((c) => redKey(c.task, c.test, c.name)));
+                const audited = new Set();
                 const groupOf = (task) => parsed.tasks.find((b) => b.task === task)?.group;
                 const landed = [];
                 const unproven = [];
@@ -3728,13 +3311,14 @@ export const testsCommand = {
                                 unproven.push({ task: s.task, test: t.test, name: t.name, detail });
                         };
                         const key = redKey(s.task, t.test, t.name);
+                        audited.add(key);
                         const red = reds.get(key);
                         if (red === undefined)
                             noRed(`no tests step recorded a red for it (\`bkit tests red --group=${groupOf(s.task) ?? "N"}\`)`);
                         else if ((red.state === "passed-accepted" || RED_PROVEN.has(red.state)) &&
                             drifted.has(key)) {
                             row.red = "changed";
-                            noRed("the test's lines changed after its recorded red without an approved takeover, CHANGED_TESTS decision or TEST EXCEPTION");
+                            noRed("the test's lines changed after its recorded red without an approved takeover or TEST EXCEPTION");
                         }
                         else if (red.state === "passed-accepted") {
                             row.red = red.state;
@@ -3771,6 +3355,15 @@ export const testsCommand = {
                 gaps.push(...deleteGaps(top, repoRel(top, ctx.cwd, plan), parsed.tasks.filter((t) => group === undefined || t.group === group), parsed.tasks));
                 for (const e of parsed.errors)
                     gaps.push(gapOf(null, "test-first-unread", `\`${plan}:${e.line}\` ${e.message} — tests there were not audited; the plan's blocks need fixing`));
+                // A planned test of a group this audit skips still holds its recorded lines.
+                for (const c of touched)
+                    if (!audited.has(redKey(c.task, c.test, c.name)))
+                        unproven.push({
+                            task: c.task,
+                            test: c.test,
+                            name: c.name,
+                            detail: "the test's lines changed after its recorded red without an approved takeover or TEST EXCEPTION",
+                        });
                 const verdict = verdictOf(gaps);
                 writeAuditReport(log, {
                     enforced: true,
@@ -3783,7 +3376,6 @@ export const testsCommand = {
                     unproven,
                     updated,
                     takenOver,
-                    changed,
                     outputs,
                 });
                 ctx.emit({
@@ -3795,7 +3387,6 @@ export const testsCommand = {
                     unproven,
                     updated,
                     takenOver,
-                    changed,
                     log: logArg,
                 });
                 ctx.log(`test-first audit: ${gaps.length} gap(s), ${unproven.length} unproven — report in ${logArg}`);
diff --git a/docs/capabilities.md b/docs/capabilities.md
index 0d2dde27e..aeb03d5f1 100644
--- a/docs/capabilities.md
+++ b/docs/capabilities.md
@@ -124,9 +124,9 @@ config:
 flowchart LR
   %% Generated by bkit-graphify-rollup.py — do not edit
   subgraph gn_bkit_core_engine[".bkit/core/engine"]
-    n_bkit_core_engine_checks["checks<br/>327 symbols · 19 files"]
+    n_bkit_core_engine_checks["checks<br/>325 symbols · 19 files"]
     n_bkit_core_engine_cli["cli<br/>33 symbols · 1 files"]
-    n_bkit_core_engine_commands["commands<br/>2205 symbols · 60 files"]
+    n_bkit_core_engine_commands["commands<br/>2189 symbols · 60 files"]
     n_bkit_core_engine_install["install<br/>451 symbols · 22 files"]
     n_bkit_core_engine_ledgers["ledgers<br/>254 symbols · 6 files"]
     n_bkit_core_engine_render["render<br/>68 symbols · 4 files"]
@@ -135,10 +135,10 @@ flowchart LR
   end
   nscripts_harvest["scripts/harvest<br/>216 symbols · 2 files"]
   n_bkit_core_engine_commands -->|539| n_bkit_core_engine_ledgers
-  n_bkit_core_engine_commands -->|457| n_bkit_core_engine_shared
+  n_bkit_core_engine_commands -->|456| n_bkit_core_engine_shared
   n_bkit_core_engine_commands -->|244| n_bkit_core_engine_install
   n_bkit_core_engine_install -->|195| n_bkit_core_engine_shared
-  n_bkit_core_engine_checks -->|161| n_bkit_core_engine_shared
+  n_bkit_core_engine_checks -->|160| n_bkit_core_engine_shared
   n_bkit_core_engine_checks -->|96| n_bkit_core_engine_install
   n_bkit_core_engine_commands -->|89| n_bkit_core_engine_checks
   n_bkit_core_engine_install -->|66| n_bkit_core_engine_render
@@ -258,7 +258,7 @@ flowchart LR
       n_bkit_core_engine_checks_status_holes["status-holes<br/>46 symbols · 1 files"]
       subgraph gn_bkit_core_engine_checks_tips[".bkit/core/engine/checks/tips"]
         n_bkit_core_engine_checks_tips_catalogue["catalogue<br/>16 symbols · 1 files"]
-        n_bkit_core_engine_checks_tips_detect["detect<br/>56 symbols · 1 files"]
+        n_bkit_core_engine_checks_tips_detect["detect<br/>54 symbols · 1 files"]
         n_bkit_core_engine_checks_tips_index["index<br/>28 symbols · 1 files"]
       end
     end
@@ -284,7 +284,7 @@ flowchart LR
         n_bkit_core_engine_commands_workflow_fids["fids<br/>58 symbols · 1 files"]
         n_bkit_core_engine_commands_workflow_guard["guard<br/>12 symbols · 1 files"]
         n_bkit_core_engine_commands_workflow_issues["issues<br/>48 symbols · 1 files"]
-        n_bkit_core_engine_commands_workflow_junit["junit<br/>32 symbols · 1 files"]
+        n_bkit_core_engine_commands_workflow_junit["junit<br/>33 symbols · 1 files"]
         n_bkit_core_engine_commands_workflow_ledgers["ledgers<br/>137 symbols · 1 files"]
         n_bkit_core_engine_commands_workflow_locks["locks<br/>40 symbols · 1 files"]
         n_bkit_core_engine_commands_workflow_loops["loops<br/>7 symbols · 1 files"]
@@ -300,12 +300,12 @@ flowchart LR
         n_bkit_core_engine_commands_workflow_status["status<br/>40 symbols · 1 files"]
         n_bkit_core_engine_commands_workflow_step_base["step-base<br/>7 symbols · 1 files"]
         n_bkit_core_engine_commands_workflow_step_table["step-table<br/>15 symbols · 1 files"]
-        n_bkit_core_engine_commands_workflow_steps["steps<br/>102 symbols · 1 files"]
+        n_bkit_core_engine_commands_workflow_steps["steps<br/>98 symbols · 1 files"]
         n_bkit_core_engine_commands_workflow_summary["summary<br/>40 symbols · 1 files"]
         n_bkit_core_engine_commands_workflow_summary_findings["summary-findings<br/>7 symbols · 1 files"]
         n_bkit_core_engine_commands_workflow_tasks["tasks<br/>25 symbols · 1 files"]
-        n_bkit_core_engine_commands_workflow_tests["tests<br/>162 symbols · 1 files"]
-        n_bkit_core_engine_commands_workflow_tests_base["tests-base<br/>40 symbols · 1 files"]
+        n_bkit_core_engine_commands_workflow_tests["tests<br/>153 symbols · 1 files"]
+        n_bkit_core_engine_commands_workflow_tests_base["tests-base<br/>39 symbols · 1 files"]
         n_bkit_core_engine_commands_workflow_tests_changed["tests-changed<br/>12 symbols · 1 files"]
         n_bkit_core_engine_commands_workflow_tests_jump["tests-jump<br/>7 symbols · 1 files"]
         n_bkit_core_engine_commands_workflow_tracker["tracker<br/>90 symbols · 1 files"]
@@ -349,7 +349,7 @@ flowchart LR
     end
   end
   nscripts_harvest["scripts/harvest<br/>216 symbols · 2 files"]
-  n_bkit_core_engine_commands_workflow_branches -->|128| n_bkit_core_engine_commands_lib
+  n_bkit_core_engine_commands_workflow_branches -->|129| n_bkit_core_engine_commands_lib
   n_bkit_core_engine_commands_workflow_workflows -->|81| n_bkit_core_engine_commands_lib
   n_bkit_core_engine_commands_workflow_runs -->|76| n_bkit_core_engine_commands_lib
   n_bkit_core_engine_commands_workflow_ledgers -->|55| n_bkit_core_engine_commands_lib
@@ -358,10 +358,9 @@ flowchart LR
   n_bkit_core_engine_commands_workflow_ledgers -->|43| n_bkit_core_engine_ledgers_status
   n_bkit_core_engine_commands_workflow_issues -->|42| n_bkit_core_engine_commands_workflow_tracker
   n_bkit_core_engine_commands_ci_ci -->|39| n_bkit_core_engine_commands_lib
-  n_bkit_core_engine_commands_workflow_steps -->|38| n_bkit_core_engine_commands_lib
+  n_bkit_core_engine_commands_workflow_steps -->|36| n_bkit_core_engine_commands_lib
+  n_bkit_core_engine_commands_workflow_tests_base -->|34| n_bkit_core_engine_commands_workflow_junit
   n_bkit_core_engine_commands_workflow_workflows -->|34| n_bkit_core_engine_commands_workflow_ledgers
-  n_bkit_core_engine_commands_workflow_steps -->|33| n_bkit_core_engine_commands_workflow_tests
-  n_bkit_core_engine_commands_workflow_tests_base -->|33| n_bkit_core_engine_commands_workflow_junit
   n_bkit_core_engine_commands_workflow_workflows -->|33| n_bkit_core_engine_commands_workflow_run_facts
   n_bkit_core_engine_commands_workflow_workflows -->|33| n_bkit_core_engine_commands_workflow_tracker
   n_bkit_core_engine_commands_workflow_issues -->|32| n_bkit_core_engine_commands_lib
@@ -372,19 +371,20 @@ flowchart LR
   n_bkit_core_engine_commands_workflow_runs -->|28| n_bkit_core_engine_ledgers_status
   n_bkit_core_engine_commands_workflow_status -->|27| n_bkit_core_engine_commands_lib
   n_bkit_core_engine_commands_workflow_counters -->|26| n_bkit_core_engine_commands_workflow_status
-  n_bkit_core_engine_commands_workflow_tests -->|26| n_bkit_core_engine_commands_workflow_plan_blocks
   n_bkit_core_engine_commands_workflow_context -->|25| n_bkit_core_engine_commands_lib
   n_bkit_core_engine_commands_workflow_steps -->|25| n_bkit_core_engine_commands_workflow_status
   n_bkit_core_engine_commands_workflow_counters -->|24| n_bkit_core_engine_ledgers_status
-  n_bkit_core_engine_commands_workflow_tests -->|24| n_bkit_core_engine_commands_lib
+  n_bkit_core_engine_commands_workflow_tests -->|24| n_bkit_core_engine_commands_workflow_plan_blocks
   n_bkit_core_engine_commands_workflow_workflows -->|24| n_bkit_core_engine_ledgers_status
   n_bkit_core_engine_commands_workflow_workflows -->|24| n_bkit_core_engine_commands_workflow_locks
   n_bkit_core_engine_commands_workflow_worktrees -->|24| n_bkit_core_engine_commands_workflow_ledgers
+  n_bkit_core_engine_commands_workflow_tests -->|23| n_bkit_core_engine_commands_workflow_junit
   n_bkit_core_engine_commands_workflow_decisions -->|23| n_bkit_core_engine_commands_workflow_open_decision
   n_bkit_core_engine_checks_after_tools -->|22| n_bkit_core_engine_install_project_docs
+  n_bkit_core_engine_commands_workflow_steps -->|22| n_bkit_core_engine_commands_workflow_tests
   n_bkit_core_engine_tools_instructions -->|22| n_bkit_core_engine_tools_instructions_sources
-  n_bkit_core_engine_commands_workflow_tests -->|21| n_bkit_core_engine_commands_workflow_junit
   n_bkit_core_engine_checks_after_index -->|21| n_bkit_core_engine_checks_after_ci_yml
+  n_bkit_core_engine_commands_workflow_tests -->|21| n_bkit_core_engine_commands_lib
   n_bkit_core_engine_checks_tips_catalogue -->|20| n_bkit_core_engine_checks_tips_detect
   n_bkit_core_engine_commands_workflow_branches -->|20| n_bkit_core_engine_commands_workflow_ledgers
   n_bkit_core_engine_commands_workflow_branches -->|20| n_bkit_core_engine_commands_land
@@ -448,7 +448,6 @@ flowchart LR
   n_bkit_core_engine_install_modules_core -->|13| n_bkit_core_engine_shared_package_roots
   n_bkit_core_engine_install_modules_index -->|13| n_bkit_core_engine_install_modules_core
   n_bkit_core_engine_render_hosts -->|13| n_bkit_core_engine_render_models
-  n_bkit_core_engine_checks_tips_detect -->|12| n_bkit_core_engine_shared_json
   n_bkit_core_engine_commands_install_upgrade -->|12| n_bkit_core_engine_render_models
   n_bkit_core_engine_commands_setup_setup -->|12| n_bkit_core_engine_commands_lib
   n_bkit_core_engine_commands_workflow_repo -->|12| n_bkit_core_engine_commands_lib
@@ -457,6 +456,7 @@ flowchart LR
   n_bkit_core_engine_commands_workflow_workflows -->|12| n_bkit_core_engine_commands_workflow_branches
   n_bkit_core_engine_commands_workflow_workflows -->|12| n_bkit_core_engine_commands_land
   n_bkit_core_engine_commands_install_upgrade -->|11| n_bkit_core_engine_install_template_copies
+  n_bkit_core_engine_checks_tips_detect -->|11| n_bkit_core_engine_shared_json
   n_bkit_core_engine_commands_install_uninstall -->|11| n_bkit_core_engine_install_write
   n_bkit_core_engine_commands_workflow_decisions -->|11| n_bkit_core_engine_ledgers_status
   n_bkit_core_engine_commands_workflow_ledgers -->|11| n_bkit_core_engine_commands_workflow_status
@@ -551,7 +551,6 @@ flowchart LR
   n_bkit_core_engine_commands_workflow_steps -->|7| n_bkit_core_engine_commands_workflow_fids
   n_bkit_core_engine_commands_workflow_steps -->|7| n_bkit_core_engine_commands_workflow_locks
   n_bkit_core_engine_commands_workflow_summary -->|7| n_bkit_core_engine_commands_workflow_plans
-  n_bkit_core_engine_commands_workflow_tests -->|7| n_bkit_core_engine_shared_json
   n_bkit_core_engine_commands_workflow_tests -->|7| n_bkit_core_engine_shared_settings
   n_bkit_core_engine_commands_workflow_workflows -->|7| n_bkit_core_engine_commands_workflow_summary
   n_bkit_core_engine_commands_workflow_worktrees -->|7| n_bkit_core_engine_ledgers_telemetry
@@ -586,7 +585,7 @@ flowchart LR
   n_bkit_core_engine_commands_workflow_steps -->|6| n_bkit_core_engine_commands_workflow_step_table
   n_bkit_core_engine_commands_workflow_summary -->|6| n_bkit_core_engine_commands_workflow_summary_findings
   n_bkit_core_engine_commands_workflow_tests_base -->|6| n_bkit_core_engine_ledgers_status
-  n_bkit_core_engine_commands_workflow_tests -->|6| n_bkit_core_engine_commands_workflow_open_decision
+  n_bkit_core_engine_commands_workflow_tests -->|6| n_bkit_core_engine_shared_json
   n_bkit_core_engine_commands_workflow_tests -->|6| n_bkit_core_engine_commands_workflow_tests_jump
   n_bkit_core_engine_commands_workflow_tracker -->|6| n_bkit_core_engine_shared_settings
   n_bkit_core_engine_commands_workflow_workflows -->|6| n_bkit_core_engine_commands_workflow_prs
@@ -964,7 +963,6 @@ flowchart LR
   linkStyle 246 stroke:#59636e80,stroke-width:2px
   linkStyle 247 stroke:#59636e80,stroke-width:2px
   linkStyle 248 stroke:#59636e80,stroke-width:2px
-  linkStyle 249 stroke:#59636e80,stroke-width:2px
 ```
 
 <!-- graphify:end -->
diff --git a/docs/security.md b/docs/security.md
index a029030f3..80474f487 100644
--- a/docs/security.md
+++ b/docs/security.md
@@ -149,7 +149,7 @@ The outbox holds the progress source cache and the session folders, whose names
 
 `.bkit/.env` holds local agent-tooling secrets. It is gitignored and loaded through direnv. Repo Actions secrets are consumed only by the job steps that receive them. The table identifies the expected stores and readers. A configured reader does not prove a secret has been provisioned.
 
-The GUI launchers (`bkit cursor`, `bkit opencode` and `bkit antigravity` in `.bkit/core/engine/commands/launch.ts`) merge `.bkit/.env` into the child process with `process.env` taking precedence. They resolve `BKIT_*_BIN` from `process.env` alone and filter `.bkit/.env` through a denylist that blocks binary-override, execution, git-config, shell, runtime, proxy and TLS hijack variables.
+The GUI launchers (`bkit cursor`, `bkit opencode` and `bkit antigravity` in `.bkit/core/engine/commands/launch.ts`) merge `.bkit/.env` into the child process with `process.env` taking precedence. They pass every `.bkit/.env` key to the program and resolve `BKIT_*_BIN` from the merged environment, with a non-empty shell value winning.
 
 The pre-push gate unsets its fixed list of credential names plus every key named in `.bkit/.env` before tests write `tmp/pre-push.log`. See `.bkit/templates.md` § Git hooks — Husky.
 
diff --git a/docs/testing.md b/docs/testing.md
index 6e72413c1..e9009960f 100644
--- a/docs/testing.md
+++ b/docs/testing.md
@@ -511,7 +511,7 @@ Each tier lists the rule to follow, then a **Not:** line naming the failure the
 - **Judged by the report, never the exit code:** a misspelled path, a syntax error and an import of unwritten code all exit non-zero, just like a real failure. A red counts when the named test ran and failed, or when its file failed to load: no case carries the planned name, and the report holds no case, or only non-passing cases whose name contains the file's stem (the tests step writes no source, so an import of unwritten code is the expected shape of a red); a green only when it ran and passed.
 - **Test name:** use the name as the runner reports it, or its last segment (`clamp > keeps a value inside the range` → `keeps a value inside the range`).
 - **The red test stays:** every recorded planned test is immutable during code and fix steps, including added setup and formatting. `steps finish` refuses any change with exit 11. Its problem names the recorded red and how to inspect it, and directs the agent to restore the test while preserving source changes. Verify retains `test-loosened` review for existing-test updates before their baseline was recorded and for tests outside the recorded lock.
-- **A later task can take a test over:** its `TEST FIRST` names the same test, and the tests step rewrites it before recording the new baseline. After checking `bkit.workflows` changes, a refused code or fix step allocates the tests it changed together in one group, including an open owner's test. It reuses an eligible open later pure takeover task, packs new tasks within committed `HEAD` caps, and refuses an infeasible allocation without writing. Its reason identifies the refused step, group, latest owner and validated SHA baseline blob. Persisted `changedTests` records apply only when approved by an answered `CHANGED_TESTS` decision or a human-committed `TEST EXCEPTION`. The build records takeover tests before the next verify, with no owner pause.
+- **A later task can take a test over:** its `TEST FIRST` names the same test, and the tests step rewrites it before recording the new baseline. After checking `bkit.workflows` changes, a refused code or fix step allocates the tests it changed together in one group, including an open owner's test. It reuses an eligible open later pure takeover task, packs new tasks within committed `HEAD` caps, and refuses an infeasible allocation without writing. Its reason identifies the refused step, group, latest owner and validated SHA baseline blob. Persisted `changedTests` records are never approved: a test whose lines moved without a takeover task stays refused until its recorded lines are restored or a human-committed `TEST EXCEPTION` covers it. The build records takeover tests before the next verify, with no owner pause.
 
 ## Design assertions are a dimension, not a lane
 
diff --git a/scripts/gate/bkit-text-ceiling.json b/scripts/gate/bkit-text-ceiling.json
index 8b18484de..ad78c9e7b 100644
--- a/scripts/gate/bkit-text-ceiling.json
+++ b/scripts/gate/bkit-text-ceiling.json
@@ -1,6 +1,6 @@
 {
   "prompts": {
-    "ceiling": 79479,
+    "ceiling": 79385,
     "reason": "1151 Task 6-7: Fix now on a forbids-it item adds the named line; wording in six fix prompts and bkit-build.md"
   },
   "workflows": {
