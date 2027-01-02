diff --git a/.agents/plugins/bkit/skills/manage/SKILL.md b/.agents/plugins/bkit/skills/manage/SKILL.md
index 690d035c4..94aff516c 100644
--- a/.agents/plugins/bkit/skills/manage/SKILL.md
+++ b/.agents/plugins/bkit/skills/manage/SKILL.md
@@ -87,7 +87,7 @@ description: "Manage — Run one parent issue or milestone to completion, only w
 
 **Models:** Manager `gemini-4-neon-high`, worker `gemini-4-neon-medium`, landing reviewer `gemini-4-neon-xhigh`.
 
-**Owner answers:** Run `bkit decisions apply --by=owner {other flags}` straight away after the owner replies in this chat. Then read what was saved with `bkit decisions answers --file={FILE}` and echo one chat line showing the owner's words beside the recorded option and any fix task (for example `Q156 B.1 → Fix now, task 10`).
+**Owner answers:** Run `[cd <dir> && ]"{BKIT}" decisions apply --by=owner {other flags}` straight away after the owner replies in this chat. `{BKIT}` = the path in the `Owner command:` that bkit prints. Then read what was saved with `bkit decisions answers --file={FILE}` and echo one chat line showing the owner's words beside the recorded option and any fix task (for example `Q156 B.1 → Fix now, task 10`).
 
 **Prompts:** An open approval prompt in this chat can hold you, worker reports included, until the owner answers it. Alert the owner before you run a command that opens one.
 
@@ -138,7 +138,6 @@ description: "Manage — Run one parent issue or milestone to completion, only w
      - Take the scope, the next question number, changed prompt lines and every setting the owner has not given in this chat from the run summary.
    - **If** the status comment names a branch or commit that this checkout lacks → ask the owner to push it from the other computer, hold that issue and carry on with the rest.
 5. Create `{RUN_DIR}/active` listing the bound child FIDs, which activates Group 2 authority and the managed Failure Path hand-off. Update it on scope changes.
-   - Write your host (`claude`, `codex`, `cursor`, `opencode` or `antigravity`) as one line into `host` beside `active`, so a pause prints that host's owner command.
 6. Run `bkit status`. **If** the host is not installed → point briefs to `.bkit/core/workflows/bkit-{WORKFLOW}.md`, and ask in § Opening round to install it on `dev`.
 7. Check that the `Landing` route works in this repo. **If** it does not → say why. NEVER switch from `local` to `pr` without the owner's yes.
 8. **If** the repo vendors a local bkit archive → for each worktree missing its latest commit on `dev` (`git merge-base --is-ancestor {COMMIT} {BRANCH}`):
diff --git a/.agents/skills/manage/SKILL.md b/.agents/skills/manage/SKILL.md
index 1f488dd4b..06ecb3c34 100644
--- a/.agents/skills/manage/SKILL.md
+++ b/.agents/skills/manage/SKILL.md
@@ -90,7 +90,7 @@ description: "Manage — Run one parent issue or milestone to completion, only w
 
 **Models:** Manager `gpt-6.3-astra` at `high`, worker `gpt-6.3-astra` at `medium`, landing reviewer a fresh worker.
 
-**Owner answers:** Run `npx bkit decisions apply --by=owner {other flags}` straight away after the owner replies in this chat. Then read what was saved with `npx bkit decisions answers --file={FILE}` and echo one chat line showing the owner's words beside the recorded option and any fix task (for example `Q156 B.1 → Fix now, task 10`).
+**Owner answers:** Run `[cd <dir> && ]"{BKIT}" decisions apply --by=owner {other flags}` straight away after the owner replies in this chat. `{BKIT}` = the path in the `Owner command:` that bkit prints. Then read what was saved with `npx bkit decisions answers --file={FILE}` and echo one chat line showing the owner's words beside the recorded option and any fix task (for example `Q156 B.1 → Fix now, task 10`).
 
 **Prompts:** An open approval prompt in this chat can hold you, worker reports included, until the owner answers it. Alert the owner before you run a command that opens one.
 
@@ -142,7 +142,6 @@ description: "Manage — Run one parent issue or milestone to completion, only w
      - Take the scope, the next question number, changed prompt lines and every setting the owner has not given in this chat from the run summary.
    - **If** the status comment names a branch or commit that this checkout lacks → ask the owner to push it from the other computer, hold that issue and carry on with the rest.
 5. Create `{RUN_DIR}/active` listing the bound child FIDs, which activates Group 2 authority and the managed Failure Path hand-off. Update it on scope changes.
-   - Write your host (`claude`, `codex`, `cursor`, `opencode` or `antigravity`) as one line into `host` beside `active`, so a pause prints that host's owner command.
 6. Run `bkit status`. **If** the host is not installed → point briefs to `.bkit/core/workflows/bkit-{WORKFLOW}.md`, and ask in § Opening round to install it on `dev`.
 7. Check that the `Landing` route works in this repo. **If** it does not → say why. NEVER switch from `local` to `pr` without the owner's yes.
 8. **If** the repo vendors a local bkit archive → for each worktree missing its latest commit on `dev` (`git merge-base --is-ancestor {COMMIT} {BRANCH}`):
diff --git a/.bkit/core/.bkit/jsonl.md b/.bkit/core/.bkit/jsonl.md
index 256a089c2..91aed451f 100644
--- a/.bkit/core/.bkit/jsonl.md
+++ b/.bkit/core/.bkit/jsonl.md
@@ -98,7 +98,7 @@ Each `kind` goes to one file. Its writers:
 | `deferral` | `docs/deferrals.jsonl` | `@bkit-design-generate`, `@bkit-design-update`, `@bkit-plan-generate`, `@bkit-plan-update`, `@bkit-debug-abort-handover`, `@bkit-ship-deferred-sweep` (adjudication only), `@bkit-utility-update-deferrals` (close / triage / locator), build orchestrator (`LOW` challenge finding → `low-severity`, out-of-goal challenge finding → `out-of-goal`, through `bkit challenge merge`), ship orchestrator (assumed accept nobody confirmed → `needs-decision`, through `bkit decisions pending --defer`), utility orchestrator (a direct chat outside any workflow, the owner deciding in it) |
 | `failure` | `docs/failures.jsonl` | any agent on a discovered bug; `@bkit-debug-abort-handover`; `@bkit-audit-generate` (`MEDIUM`+ findings; rerun closes rows it no longer finds); `@bkit-utility-update-failures` (close / triage / locator) |
 | `knowledge` | `docs/knowledge.jsonl` | any agent on a discovered gotcha; `@bkit-build-plan-tests`, `@bkit-build-plan-tasks`, `@bkit-build-plan-gaps-remediate`, `@bkit-debug-failure-remediate` (after verified fix), `@bkit-utility-update-knowledge` (supersede / correct) |
-| `decision` | `docs/decisions.jsonl` | `@bkit-debug-failure-remediate` (forced arch), `@bkit-plan-generate`, `@bkit-plan-update` (decision changed by review), `@bkit-utility-update-decisions` (supersede / correct), build orchestrator (Decision Pause accept), design orchestrator (owner's answer to an open question after close), plan orchestrator (open question answered after close), ship orchestrator (assumed accept confirmed by the owner, through `bkit decisions apply --by=owner`), utility orchestrator (a direct chat outside any workflow, the owner deciding in it: it first issues `bkit status invocation --standalone=utility --name={name}` and appends with `--invocation`, so `by.step` is `utility:{name}`, never `manual`); orchestrators ONLY after explicit human approval |
+| `decision` | `docs/decisions.jsonl` | `@bkit-debug-failure-remediate` (forced arch), `@bkit-plan-generate`, `@bkit-plan-update` (decision changed by review), `@bkit-utility-update-decisions` (supersede / correct), build orchestrator (Decision Pause accept), design orchestrator (owner's answer to an open question after close), plan orchestrator (open question answered after close), ship orchestrator (assumed accept confirmed by the owner, through `decisions apply --by=owner`), utility orchestrator (a direct chat outside any workflow, the owner deciding in it: it first issues `bkit status invocation --standalone=utility --name={name}` and appends with `--invocation`, so `by.step` is `utility:{name}`, never `manual`); orchestrators ONLY after explicit human approval |
 | `feature` | `.bkit/issues.jsonl` | design / plan / build / debug orchestrators at their phase close; ship Step 6 into the worktree ledger (rides the PR); `ABANDONED` only by a human, or an agent on explicit human instruction |
 
 **Writers are exhaustive:** Only the agents listed as writers for a kind may write that kind, with no exceptions. For the five `bkit ledgers append` kinds, this column is `KIND_WRITERS` in `.bkit/core/engine/ledgers/telemetry.ts`, the check that `append` runs. `telemetry.test.ts` fails when either side changes alone.
diff --git a/.bkit/core/.bkit/providers.md b/.bkit/core/.bkit/providers.md
index e68d21b93..1a0435943 100644
--- a/.bkit/core/.bkit/providers.md
+++ b/.bkit/core/.bkit/providers.md
@@ -715,7 +715,7 @@ Unattended multi-issue managed runs depend as much on each host's execution sett
 <!-- prettier-ignore -->
 | Host | Ideal smooth-run settings | Worker and messaging behaviour | Status |
 | --- | --- | --- | --- |
-| **Claude Desktop** | Enable **Allow bypass permissions mode** once in Settings > Code, then switch the manager chat's `+` menu → **Permission mode** to **Bypass permissions** (`bypassPermissions`). Keep `~/.claude/settings.json` `defaultMode` unset or `acceptEdits` so casual chats stay conservative. `Auto` drops `Bash(*)` and runs a background safety classifier that may still refuse `bkit decisions apply --by=owner`, so `Bypass permissions` is recommended; on Claude Desktop 19.39161.1 `Auto` runs `set_remote_control` with no prompt. `Accept edits` removes the classifier but still prompts on `set_remote_control` and `archive_session`, even with `mcp__ccd_session_mgmt__*` in `permissions.allow`. | Spawned workers (`start_session`) inherit the manager's mode (`bypassPermissions` or `acceptEdits`), and `SendMessage` delivers without mismatch drops. bkit's `permissions.deny` and `PreToolUse` hooks (`bkit-guardrails.cjs`, `bkit-gateguard.cjs`, `bkit-readguard.cjs`) remain enforced in `Bypass permissions`, while manager tools (`start_session`, `set_remote_control`, `archive_session`) and `bkit decisions apply --by=owner` run with zero clicks. `start_session` still requires a user-typed turn, so keep idle `Spare workers`. `archive_session` fails while the worker is mid-turn, and `PushNotification` is held back while the app window is active. | Live-verified |
+| **Claude Desktop** | Enable **Allow bypass permissions mode** once in Settings > Code, then switch the manager chat's `+` menu → **Permission mode** to **Bypass permissions** (`bypassPermissions`). Keep `~/.claude/settings.json` `defaultMode` unset or `acceptEdits` so casual chats stay conservative. `Auto` drops `Bash(*)` and runs a background safety classifier that may still refuse `decisions apply --by=owner`, so `Bypass permissions` is recommended; on Claude Desktop 19.39161.1 `Auto` runs `set_remote_control` with no prompt. `Accept edits` removes the classifier but still prompts on `set_remote_control` and `archive_session`, even with `mcp__ccd_session_mgmt__*` in `permissions.allow`. | Spawned workers (`start_session`) inherit the manager's mode (`bypassPermissions` or `acceptEdits`), and `SendMessage` delivers without mismatch drops. bkit's `permissions.deny` and `PreToolUse` hooks (`bkit-guardrails.cjs`, `bkit-gateguard.cjs`, `bkit-readguard.cjs`) remain enforced in `Bypass permissions`, while manager tools (`start_session`, `set_remote_control`, `archive_session`) and `decisions apply --by=owner` run with zero clicks. `start_session` still requires a user-typed turn, so keep idle `Spare workers`. `archive_session` fails while the worker is mid-turn, and `PushNotification` is held back while the app window is active. | Live-verified |
 | **Codex Desktop / CLI** | In the Codex Desktop approval picker, choose the item for the `[permissions.bkit]` profile once `~/.codex/config.toml` or `.codex/config.toml` removes legacy `sandbox_mode` / `[sandbox_workspace_write]` (which mount `.git` read-only and silently override `default_permissions`) and sets `default_permissions = "bkit"` with `[permissions.bkit]` (§ Codex sandbox profile for worktrees) and `approval_policy = "on-request"`. `Custom (config.toml)` ignores `default_permissions` and starts read-only; CLI 0.179.0 rejects `on-failure`, and `never` refuses `codex_app` `create_thread` ("MCP tool call requires approval, but approval policy is never"). Alternatively, choose **`Full access`** for immediate zero-friction runs without editing `config.toml` (unrestricted filesystem and network, relying on bkit's hooks and rules once `.codex/` is trusted). **`Approve for me`** runs automatic review (Guardian, `approvals_reviewer = "auto_review"`) and drops the `[permissions.bkit]` profile (seen with CLI 0.179.0 `--approve-for-me`), so `.git` is read-only and network is off; Guardian occasionally declines sidebar-chat creation, out-of-sandbox writes, or a tracker comment it classes as publication; **`Ask for approval`** stalls unattended runs. Also trust the `.codex/` layer so hooks and `.codex/rules/bkit.rules` load, and set `default_tools_approval_mode = "approve"` per enabled MCP server in `.codex/config.toml`. | Include explicit sidebar-chat creation and messaging authorisation in the manager's opening prompt so automatic approval review does not block new worker or reviewer chats. Pass `fork_turns: "none"` on every `spawn_agent` call so subagents keep their pinned model and effort. Hooks cannot prompt (`permissionDecision: "ask"` is ignored), so refused-once commands run on identical retry and production commands stay hard-denied. Keep `.worktrees/{FID}` rather than Codex Desktop Worktree mode (`~/.codex/worktrees/<id>`). | Live-verified |
 | **Antigravity Desktop** | Run under the **Turbo** preset (`userSettings.permissionPreset` `AGENT_PERMISSION_PRESET_TURBO`, `autoExecutionPolicy` `CASCADE_COMMANDS_AUTO_EXECUTION_EAGER`; terminal sandbox off). **Auto** (`AGENT_PERMISSION_PRESET_AUTO`) also runs with no prompt and keeps the sandbox on; **Request Review** (`AGENT_PERMISSION_PRESET_DEFAULT`) prompts when a command leaves the sandbox. The composer's Local Permissions pill sets the preset per chat. On the CLI, `agy --mode auto` runs with no prompt, and `plan` / `accept-edits` prompt on the first shell command. Enable **Run-in-background**, **Internet Access** and **Non-Workspace File Access**, and grant MCP server tools in user-level UI Permission Grants. | Start the manager with `/swarm` on `gemini-4-neon-high`; `swarm` workers run no bkit hook and add their own helpers only with `swarm(action="add")` (§ Antigravity). In the manager chat, use `invoke_subagent` (`TypeName: "self"`, `Model: "inherit"`) for same-model helpers and `swarm(action="add", model="<model>-<effort>")` for cross-effort or independent judges (never `Model: "pro"`). App/IDE has no auto-compaction window setting, so act on bkit's once-per-chat `/compact` advice. | Live-verified (production stays hard-denied) |
 | **OpenCode** | Run with `opencode --auto`, which executes autonomously while keeping `permission.bash` `"deny"` rules and `bkit-guardrails.js` `execute.before` throws enforced, and approves every `"ask"` row (§ Hooks). `--auto` covers only the chat open in the terminal and its child sessions. Listed MCP servers auto-approve via `"<server>_*": "allow"` in `.opencode/opencode.json`. | Single-workflow execution and guardrails are verified under `--auto`. On 2.6.5 a manager starts and prompts a worker through `tools.opencode.session.create` / `session.prompt` with no prompt, and the worker's guardrails hold. A worker created this way is a separate session, not a child, so the manager's `--auto` does not cover it: its permission request waits unseen in the worker, never reaches the manager's screen, and the manager can answer it itself through `opencode api`. A full managed run is not live-tested. | Single-run and manager-to-worker probe verified; full managed run unverified |
@@ -729,7 +729,7 @@ Unattended multi-issue managed runs depend as much on each host's execution sett
 - **Workflow defaults and authority:** Keep non-grill workflow ask points at `ask: false`, settle fact- and goal-decided open questions by `Decision order`, and apply `.bkit/workflows.md` § Managed-run ask-point authority so routine pauses resolve without interrupting the owner.
 - **Local environment hygiene:** Run from the main checkout on `dev`, keep feature worktrees under `.worktrees/{FID}`, respect the machine load limit (`bkit.testing.maxLoadPerCore`) and shared test or database locks, and maintain at least 40 GB of free disk space before creating new worktrees.
 
-**Live owner-answer checks (packed tarball scratch install, `bkit decisions apply --by=owner` against a missing decision file):**
+**Live owner-answer checks (packed tarball scratch install, `decisions apply --by=owner` against a missing decision file):**
 
 <!-- prettier-ignore -->
 | Host and setting | Result |
diff --git a/.bkit/core/.bkit/workflows.md b/.bkit/core/.bkit/workflows.md
index c1b7775c4..7b5c8ef52 100644
--- a/.bkit/core/.bkit/workflows.md
+++ b/.bkit/core/.bkit/workflows.md
@@ -1091,7 +1091,6 @@ bkit ships no manager prompt yet, so a managed run exists only where the owner r
 - **If** no active managed run covers the session → apply the base rules unchanged.
 - **Else** → look up the point in the table below and apply its group (`1` existing workflow rule, `2` manager answers by `Decision order`, `3` manager checks run-start `manage-permission`, `4` owner only).
 - Any unclassified point fails closed to Group `4`.
-- At run start the manager writes its host (`claude`, `codex`, `cursor`, `opencode` or `antigravity`) as one line into `<git-common>/bkit-outbox/manage/{N}/host`, beside `active`. The `Who may answer` block prints that host's owner command form, or both forms labelled by host when the file is missing or names another host.
 - The manager records a Group `2` answer with `bkit decisions apply --by=manager`; an owner-only answer exits 7 with nothing written. A bound pause shows the `Who may answer` block in `show`; `handoverShow` holds the same block without the command lines and their absolute paths, and a handover quotes only that. The engine treats any marker that lists the FID as live, so removing a finished run's marker is the manager's job.
 - Group `4` overrides Group `2` and Group `3` whenever an action intersects both, such as a `Fix code not gates` opt-out that edits a sensitive file.
 - Host-level execution modes, stray ask rules, worker mode inheritance and environment settings that keep managed runs smooth on every host live in `.bkit/providers.md` § Smooth managed runs.
diff --git a/.bkit/core/engine/commands/workflow/decisions.test.ts b/.bkit/core/engine/commands/workflow/decisions.test.ts
index a753a5997..d048a1d5b 100644
--- a/.bkit/core/engine/commands/workflow/decisions.test.ts
+++ b/.bkit/core/engine/commands/workflow/decisions.test.ts
@@ -2739,6 +2739,41 @@ describe("bkit decisions apply --by=owner and pending", () => {
     expect(msg).not.toContain("no --by");
   });
 
+  it("the --answer needs --by=owner hint says --by=owner goes first", async () => {
+    const goesFirst = (r: Awaited<ReturnType<typeof run>>) => {
+      const msg = `${r.err}${JSON.stringify(r.json)}`;
+      expect(r.code).toBe(2);
+      expect(msg).toContain("--by=owner");
+      expect(msg).toContain("goes first");
+      expect(msg).toContain("decisions apply");
+      return msg;
+    };
+
+    const plain = checkout();
+    const bare = attemptedPause(plain.logs, ["Task 3 [src/a.ts:10]"], 1);
+    seedStatus(plain.logs);
+    const noBy = goesFirst(await lone(plain.root, bare, "--answer=Q1=B"));
+    expect(noBy).toContain("--answer needs --by=owner");
+    expect(noBy).not.toContain("no --by");
+    const noAnswer = goesFirst(await owner(plain.root, bare));
+    expect(noAnswer).toContain("--by=owner needs --answer=");
+
+    const settled = checkout();
+    const { out } = await composeCounted(settled.root, settled.logs, ITEMS);
+    process.env.BKIT_RUNTIME = "LOCAL";
+    expect(
+      (
+        await run(
+          ["decisions", "apply", "--by=worker", `--file=${out}`, "--point=build.verify"],
+          settled.root,
+        )
+      ).code,
+    ).toBe(0);
+    const recorded = goesFirst(await lone(settled.root, out, "--answer=Q2=B", "--fix-task=Q2=31"));
+    expect(recorded).toContain("--answer needs --by=owner");
+    expect(recorded).toContain("no --by");
+  });
+
   it("refuses an --answer that is not Q{n} and an option letter", async () => {
     const { root, logs } = checkout();
     const out = attemptedPause(logs, ["Task 3 [src/a.ts:10]", "Task 4 [src/b.ts:2]"], 1);
@@ -10896,11 +10931,6 @@ describe("bkit decisions answers for a manager answer", () => {
 });
 
 describe("bkit decisions counts in a bound managed run", () => {
-  /** The first line of `show` that contains `needle`, with the line before it. */
-  const around = (show: string[], needle: string) => {
-    const i = show.findIndex((l) => l.includes(needle));
-    return i < 0 ? "" : `${show[i - 1] ?? ""}\n${show[i]}`;
-  };
   const counted = async (root: string, logs: string) => {
     const out = attemptedPause(logs, ["Task 3 [src/a.ts:10]"], 1, false);
     seedStatus(logs);
@@ -10909,7 +10939,6 @@ describe("bkit decisions counts in a bound managed run", () => {
     return { out, show: (r.json.show as string[]) ?? [] };
   };
   const OTHER_FORM = /"[^"\n]*bkit" decisions apply --by=owner/;
-  const CODEX_FORM = "npx bkit decisions apply --by=owner";
 
   it("counts shows who may answer each option in a bound managed run", async () => {
     const { root, logs } = checkout();
@@ -11036,7 +11065,7 @@ describe("bkit decisions counts in a bound managed run", () => {
   });
 
   it.each([{ host: undefined }, { host: "mystery-host" }])(
-    "counts shows the manager command and both owner command forms with the absolute decision file path",
+    "counts shows the manager command and one owner command with the absolute decision file path",
     async ({ host }) => {
       const { root, logs } = checkout();
       fs.mkdirSync(path.join(root, "node_modules/.bin"), { recursive: true });
@@ -11053,14 +11082,10 @@ describe("bkit decisions counts in a bound managed run", () => {
       expect(manager).toBeDefined();
       expect(manager).toContain(out);
       expect(manager).toContain("node_modules/.bin/bkit");
-      const codex = show.find((l) => l.includes(CODEX_FORM));
-      const other = show.find((l) => OTHER_FORM.test(l));
-      expect(codex).toBeDefined();
-      expect(other).toBeDefined();
-      expect(codex).toContain(out);
-      expect(other).toContain(out);
-      expect(around(show, CODEX_FORM)).toMatch(/codex/i);
-      expect(around(show, other as string)).toMatch(/claude/i);
+      const owner = show.filter((l) => l.includes("decisions apply --by=owner"));
+      expect(owner).toHaveLength(1);
+      expect(owner[0]).toMatch(OTHER_FORM);
+      expect(owner[0]).toContain(out);
       expect(text).not.toContain("--by=headless");
       expect(Array.isArray(handover)).toBe(true);
       const handoverText = handover.join("\n");
@@ -11088,21 +11113,28 @@ describe("bkit decisions counts in a bound managed run", () => {
     expect(text).toMatch(/Only the owner may answer [^\n]*Accept/);
   });
 
-  it.each([
-    { host: "codex", codex: true, other: false },
-    { host: "claude", codex: false, other: true },
-  ])(
-    "counts shows only the owner command form for the host the run's host file names",
-    async ({ host, codex, other }) => {
+  it("counts shows one owner command in the standard form on every host", async () => {
+    for (const host of ["codex", "claude", "mystery-host", undefined]) {
       const { root, logs } = checkout();
+      const pinned = path.join(root, "node_modules/.bin/bkit");
+      fs.mkdirSync(path.dirname(pinned), { recursive: true });
+      fs.writeFileSync(pinned, "#!/bin/sh\n");
       bindManagedRun(root, "7-x", host);
-      const { show } = await counted(root, logs);
-      const text = show.join("\n");
-      expect(text).toContain("--by=manager");
-      expect(text.includes(CODEX_FORM)).toBe(codex);
-      expect(show.some((l) => OTHER_FORM.test(l))).toBe(other);
-    },
-  );
+      const out = orchestratorPause(logs, ["Task 3 [src/a.ts:10]"], 1, false);
+      seedStatus(logs);
+      const r = await run(["decisions", "counts", `--decision=${out}`], root);
+      expect(r.code, r.err).toBe(0);
+      const show = r.json.show as string[];
+      const bkit = path.join(fs.realpathSync(root), "node_modules/.bin/bkit");
+      const owner = show.filter((l) => l.includes("decisions apply --by=owner"));
+      expect(owner, `host ${host}`).toEqual([
+        `"${bkit}" decisions apply --by=owner --file="${out}" --answer=Q{n}={letter}`,
+      ]);
+      expect(show[show.indexOf(owner[0]!) - 1], `host ${host}`).toBe("Owner command:");
+      expect(show.join("\n"), `host ${host}`).not.toContain("npx");
+      expect((r.json.handoverShow as string[]).join("\n")).not.toContain("decisions apply");
+    }
+  });
 
   it("check shows the same who-may-answer lines on resume", async () => {
     const { root, logs } = checkout();
diff --git a/.bkit/core/engine/commands/workflow/decisions.ts b/.bkit/core/engine/commands/workflow/decisions.ts
index 24d1b2ff1..bf6442960 100644
--- a/.bkit/core/engine/commands/workflow/decisions.ts
+++ b/.bkit/core/engine/commands/workflow/decisions.ts
@@ -340,9 +340,6 @@ function debugLoopQuestion(ctx: RunContext, loop: FixLoop): number {
   return EXIT.OK;
 }
 
-/** Hosts a run's `host` file may name; `codex` takes the `npx` owner command form, the other four the quoted bkit path. */
-const OWNER_FORM_HOSTS = ["claude", "codex", "cursor", "opencode", "antigravity"];
-
 const gitBlobSha = (buf: Buffer): string =>
   createHash("sha1").update(`blob ${buf.length}\0`).update(buf).digest("hex");
 
@@ -617,14 +614,12 @@ export function mustBlockProblem(top: string): string | null {
 
 /**
  * The `Who may answer:` lines of a pause in a managed run that lists the file's FID: per unanswered
- * question the options each side may answer, then the manager command and the owner command in the
- * form the run's `host` file names, or both forms labelled by host when it names none.
+ * question the options each side may answer, then the manager command and the owner command.
  */
 function whoMayAnswerParts(file: string): { questions: string[]; commands: string[] } {
   const none = { questions: [], commands: [] };
   const dir = path.dirname(file);
-  const run = managedRunFor(dir, path.basename(dir));
-  if (run === null) return none;
+  if (managedRunFor(dir, path.basename(dir)) === null) return none;
   const items = pauseOf(file).items.filter((i) => i.decision === null);
   if (items.length === 0) return none;
   const top = git(dir, ["rev-parse", "--show-toplevel"]) ?? dir;
@@ -673,29 +668,14 @@ function whoMayAnswerParts(file: string): { questions: string[]; commands: strin
   }
   const questions = lines;
   const bkit = resolveBkitBinary(mainCheckoutRoot(dir) ?? top);
-  let host = "";
-  try {
-    host = (fs.readFileSync(path.join(run, "host"), "utf-8").split(/\r?\n/)[0] ?? "").trim();
-  } catch {
-    host = "";
-  }
-  const known = OWNER_FORM_HOSTS.includes(host);
-  const codexForm = `npx bkit decisions apply --by=owner --file="${file}" --answer=Q{n}={letter}`;
-  const otherForm = `"${bkit}" decisions apply --by=owner --file="${file}" --answer=Q{n}={letter}`;
   const commands = [
     "",
     "Manager command:",
     `"${bkit}" decisions apply --by=manager --file="${file}" --answer=Q{n}={letter} --step={1-${LAST_DECISION_STEP}} --reason="{why}" --runner-up="{option}: {why it lost}" --overturns={none, or the decision key or link}`,
     `With step 1-${DECISION_STEP.facts}, answer one question and add --ruled-out={letter}={step} for every other option.`,
+    "Owner command:",
+    `"${bkit}" decisions apply --by=owner --file="${file}" --answer=Q{n}={letter}`,
   ];
-  if (known) commands.push("Owner command:", host === "codex" ? codexForm : otherForm);
-  else
-    commands.push(
-      "Owner command, Codex:",
-      codexForm,
-      "Owner command, Claude, Cursor, OpenCode and Antigravity:",
-      otherForm,
-    );
   return { questions, commands };
 }
 
@@ -2377,8 +2357,8 @@ export const decisionsCommand: CommandSpec = {
             throw new CommandError(
               EXIT.USAGE,
               settled
-                ? "--answer needs --by=owner. A Fix now is already recorded: pass --fix-task=Q{n}={N} alone, with no --by and no --answer, so the recorded answer keeps who gave it"
-                : "--answer needs --by=owner",
+                ? "--answer needs --by=owner: --by=owner goes first, right after decisions apply. A Fix now is already recorded: pass --fix-task=Q{n}={N} alone, with no --by and no --answer, so the recorded answer keeps who gave it"
+                : "--answer needs --by=owner: --by=owner goes first, right after decisions apply",
             );
           }
           if (!loneFixTask)
@@ -2753,7 +2733,7 @@ export const decisionsCommand: CommandSpec = {
         )
           throw new CommandError(
             EXIT.USAGE,
-            "--by=owner needs --answer=Q{n}={letter}, or --q, --reason-file and one of --confirm / --reject",
+            "--by=owner needs --answer=Q{n}={letter}, or --q, --reason-file and one of --confirm / --reject. --by=owner goes first, right after decisions apply",
           );
         const reasonPath = path.resolve(ctx.cwd, reasonFile);
         if (!fs.existsSync(reasonPath))
diff --git a/.bkit/core/engine/commands/workflow/plans.test.ts b/.bkit/core/engine/commands/workflow/plans.test.ts
index 278c578d2..02b284e75 100644
--- a/.bkit/core/engine/commands/workflow/plans.test.ts
+++ b/.bkit/core/engine/commands/workflow/plans.test.ts
@@ -294,6 +294,16 @@ describe("plan review summary and unreviewed listing", () => {
     "",
   ].join("\n");
 
+  const REVIEW_LINE = "**Record your review:** run `bkit plans unreviewed` for the ready command";
+
+  /** A pinned bkit in `root` that prints the words it was run with. */
+  function pinBkit(root: string): string {
+    const bin = path.join(root, "node_modules", ".bin", "bkit");
+    fs.mkdirSync(path.dirname(bin), { recursive: true });
+    fs.writeFileSync(bin, '#!/bin/sh\nprintf \'%s\\n\' "$0" "$@"\n', { mode: 0o755 });
+    return bin;
+  }
+
   function writePlanReviewLog(
     root: string,
     month: string,
@@ -362,13 +372,11 @@ describe("plan review summary and unreviewed listing", () => {
     expect(summary.comment).toContain("oldFlag");
     expect(summary.comment).toContain("build.plan");
     expect(summary.comment).not.toContain("touches `plans.ts` directly");
-    expect(summary.comment).toContain(
-      `bkit decisions apply --by=owner --file="${decisionFile}" --answer=Q1=A`,
-    );
+    expect(summary.comment).toContain(REVIEW_LINE);
     expect(summary.comment.split("\n").length).toBeLessThanOrEqual(20);
 
     const reviewedSummary = extractPlanSummary(planText, { decisionFile, reviewed: true });
-    expect(reviewedSummary.comment).not.toContain("bkit decisions apply --by=owner");
+    expect(reviewedSummary.comment).not.toContain("Record your review");
   });
 
   it("extractPlanSummary prints not in this plan for missing sections and notes when no risky assumptions are marked", () => {
@@ -414,6 +422,7 @@ describe("plan review summary and unreviewed listing", () => {
     expect(git("add", "README.md").status).toBe(0);
     expect(git("commit", "-q", "-m", "init").status).toBe(0);
     expect(git("worktree", "add", "-q", "-b", "feat/104", wt).status).toBe(0);
+    const bkit = pinBkit(repo);
 
     // 1. Unreviewed plan in main checkout with hand-ticked [x] boxes and headless assumed row
     fs.mkdirSync(path.join(repo, "docs", "plans", "202612"), { recursive: true });
@@ -489,14 +498,17 @@ describe("plan review summary and unreviewed listing", () => {
     const pending = pendingPlanReviews(repo);
     expect(pending.map((p) => p.fid).sort()).toEqual(["101-unreviewed", "104-wt-unreviewed"]);
     for (const item of pending) {
-      expect(item.command).toContain("bkit decisions apply --by=owner");
+      expect(item.command.startsWith(`"${bkit}" decisions apply --by=owner `), item.command).toBe(
+        true,
+      );
       expect(item.command).toContain("--answer=Q1=A");
     }
   });
 
-  it("bkit plans unreviewed prints count and per-plan owner-runnable review commands", async () => {
-    const dir = fs.realpathSync(fs.mkdtempSync(path.join(os.tmpdir(), "bkit-plans-unrev-")));
+  it("plans unreviewed prints the owner-answer command with the quoted absolute bkit path and --by=owner first", async () => {
+    const dir = fs.realpathSync(fs.mkdtempSync(path.join(os.tmpdir(), "bkit plans unrev-")));
     dirs.push(dir);
+    const bkit = pinBkit(dir);
     writePlanReviewLog(
       dir,
       "202612",
@@ -526,8 +538,23 @@ describe("plan review summary and unreviewed listing", () => {
     expect(json.count).toBe(1);
     expect(json.plans).toHaveLength(1);
     expect(json.plans[0].fid).toBe("201-pending");
-    expect(json.plans[0].command).toContain("bkit decisions apply --by=owner");
-    expect(json.plans[0].command).toContain("--answer=Q1=A");
+    const command = json.plans[0].command as string;
+    expect(command.startsWith(`"${bkit}" decisions apply --by=owner `), command).toBe(true);
+
+    const ran = spawnSync("/bin/sh", ["-c", command], {
+      cwd: dir,
+      encoding: "utf-8",
+      env: { PATH: "/usr/bin:/bin" },
+    });
+    expect(ran.status, ran.stderr).toBe(0);
+    expect(ran.stdout.trimEnd().split("\n")).toEqual([
+      bkit,
+      "decisions",
+      "apply",
+      "--by=owner",
+      "--file=docs/plans/202612/logs/201-pending/build-decision-1-1.md",
+      "--answer=Q1=A",
+    ]);
   });
 
   it("pendingPlanReviews tolerates malformed status.jsonl lines without throwing", () => {
@@ -574,6 +601,7 @@ describe("plan review summary and unreviewed listing", () => {
     git(["add", "README.md"]);
     git(["commit", "-q", "-m", "init"]);
     git(["worktree", "add", "-q", "-b", "feat/sec-wt", wt]);
+    const bkit = pinBkit(repo);
 
     writePlanReviewLog(
       repo,
@@ -617,13 +645,13 @@ describe("plan review summary and unreviewed listing", () => {
     });
     expect(parsed.status).toBe(0);
     const argv = parsed.stdout.trimEnd().split("\n");
-    expect(argv.slice(0, 4)).toEqual(["bkit", "decisions", "apply", "--by=owner"]);
+    expect(argv.slice(0, 4)).toEqual([bkit, "decisions", "apply", "--by=owner"]);
     expect(argv[5]).toBe("--answer=Q1=A");
     expect(argv[4]).toContain('wt-$(echo PWN)-"q"');
     expect(argv[4]).not.toContain("wt-PWN-");
   });
 
-  it("extractPlanSummary safely quotes shell metacharacters and markdown backticks in decisionFile", () => {
+  it("plans summary points the review line to plans unreviewed", () => {
     const decisionFile = 'docs/plans/202612/logs/909-x/a-$(echo PWN)-`echo BT`-"q".md';
     const summary = extractPlanSummary("## Narrative\n\nShort summary.\n", {
       decisionFile,
@@ -633,25 +661,9 @@ describe("plan review summary and unreviewed listing", () => {
     const recordLine = summary.comment
       .split("\n")
       .find((line) => line.startsWith("**Record your review:**"));
-    expect(recordLine).toBeDefined();
-
-    const fenceMatch = /^\*\*Record your review:\*\* (`{2,})(.+)\1$/.exec(recordLine!);
-    expect(fenceMatch).not.toBeNull();
-    const cmd = fenceMatch![2]!.trim();
-
-    const parsed = spawnSync("sh", ["-c", `set -- ${cmd}; printf '%s\\n' "$@"`], {
-      encoding: "utf-8",
-    });
-    expect(parsed.status).toBe(0);
-    const argv = parsed.stdout.trimEnd().split("\n");
-    expect(argv).toEqual([
-      "bkit",
-      "decisions",
-      "apply",
-      "--by=owner",
-      `--file=${decisionFile}`,
-      "--answer=Q1=A",
-    ]);
+    expect(recordLine).toBe(REVIEW_LINE);
+    expect(summary.comment).not.toContain("decisions apply");
+    expect(summary.comment).not.toContain(decisionFile);
   });
 
   it("extractPlanSummary ignores headings and check-this-first tags inside fenced code blocks, HTML comments, and inline code spans, and skips nested subheadings", () => {
@@ -697,7 +709,7 @@ describe("plan review summary and unreviewed listing", () => {
     expect(summary.checkFirst).toEqual(["First real assumption", "Second real assumption"]);
   });
 
-  it("bkit plans summary normalizes an absolute --decision-file path to repo-relative in the summary comment", async () => {
+  it("bkit plans summary accepts an absolute in-repo --decision-file path and keeps paths out of the comment", async () => {
     const dir = fs.realpathSync(fs.mkdtempSync(path.join(os.tmpdir(), "bkit-plans-abs-")));
     dirs.push(dir);
     const planRel = "docs/plans/202612/909-abs-plan.md";
@@ -731,11 +743,12 @@ describe("plan review summary and unreviewed listing", () => {
     expect(code).toBe(0);
     const json = JSON.parse(out.join("")) as { comment: string; reviewed: boolean };
     expect(json.reviewed).toBe(false);
-    expect(json.comment).toContain(`--file="${relDecision}"`);
+    expect(json.comment).toContain(REVIEW_LINE);
+    expect(json.comment).not.toContain(relDecision);
     expect(json.comment).not.toContain(dir);
   });
 
-  it("plans summary normalizes external worktree, symlinked uncreated logDir, and subdirectory-relative --decision-file paths to repo-relative", async () => {
+  it("plans summary accepts external worktree, symlinked uncreated logDir, and subdirectory-relative --decision-file paths", async () => {
     const base = fs.realpathSync(fs.mkdtempSync(path.join(os.tmpdir(), "bkit-plans-norm-")));
     dirs.push(base);
     const repo = path.join(base, "repo");
@@ -781,7 +794,7 @@ describe("plan review summary and unreviewed listing", () => {
       `--status=${path.join(wt, "docs/plans/202612/logs/909-ext/status.jsonl")}`,
       `--decision-file=${wtAbsDecision}`,
     ]);
-    expect(extRes.comment).toContain(`--file="${wtRelDecision}"`);
+    expect(extRes.comment).toContain(REVIEW_LINE);
     expect(extRes.comment).not.toContain(wt);
     expect(extRes.comment).not.toContain(base);
 
@@ -793,7 +806,7 @@ describe("plan review summary and unreviewed listing", () => {
       "--status=docs/plans/202612/logs/909-uncreated/status.jsonl",
       `--decision-file=${uncreatedSymAbs}`,
     ]);
-    expect(symRes.comment).toContain(`--file="${uncreatedRel}"`);
+    expect(symRes.comment).toContain(REVIEW_LINE);
     expect(symRes.comment).not.toContain(symRepo);
     expect(symRes.comment).not.toContain(base);
 
@@ -807,8 +820,8 @@ describe("plan review summary and unreviewed listing", () => {
       "--status=../docs/plans/202612/logs/909-sub/status.jsonl",
       `--decision-file=../${subRelDecision}`,
     ]);
-    expect(subRes.comment).toContain(`--file="${subRelDecision}"`);
-    expect(subRes.comment).not.toContain(`../${subRelDecision}`);
+    expect(subRes.comment).toContain(REVIEW_LINE);
+    expect(subRes.comment).not.toContain(subRelDecision);
   });
 
   it("pendingPlanReviews prefers a worktree's newer unreviewed PLAN_REVIEW pause over an older pause in the main checkout", () => {
@@ -893,7 +906,7 @@ describe("plan review summary and unreviewed listing", () => {
     expect(pending[0]!.command).toContain(path.join(wt, newerRel));
   });
 
-  it("bkit plans summary rejects out-of-repo or traversal --decision-file paths and normalizes uncreated-parent symlinked paths", async () => {
+  it("bkit plans summary rejects out-of-repo or traversal --decision-file paths and accepts uncreated-parent symlinked paths", async () => {
     const base = fs.realpathSync(fs.mkdtempSync(path.join(os.tmpdir(), "bkit-plans-oob-")));
     dirs.push(base);
     const repo = path.join(base, "repo");
@@ -955,7 +968,7 @@ describe("plan review summary and unreviewed listing", () => {
     expect(travRes.code).toBe(EXIT.USAGE);
     expect(travRes.stdout).not.toContain(traversalRel);
 
-    // 3. Uncreated-parent symlinked path inside repoRoot normalizes to repo-relative POSIX path.
+    // 3. Uncreated-parent symlinked path inside repoRoot is accepted.
     const uncreatedRel = "docs/plans/202612/logs/909-uncreated-parent/nested/build-decision-1-1.md";
     const uncreatedSymAbs = path.join(symRepo, uncreatedRel);
     const symRes = await runSummary(repo, [
@@ -965,7 +978,7 @@ describe("plan review summary and unreviewed listing", () => {
     ]);
     expect(symRes.code, symRes.stderr).toBe(EXIT.OK);
     const parsed = JSON.parse(symRes.stdout) as { comment: string };
-    expect(parsed.comment).toContain(`--file="${uncreatedRel}"`);
+    expect(parsed.comment).toContain(REVIEW_LINE);
     expect(parsed.comment).not.toContain(symRepo);
     expect(parsed.comment).not.toContain(base);
   });
diff --git a/.bkit/core/engine/commands/workflow/plans.ts b/.bkit/core/engine/commands/workflow/plans.ts
index 07c119fc1..8b8fa5b71 100644
--- a/.bkit/core/engine/commands/workflow/plans.ts
+++ b/.bkit/core/engine/commands/workflow/plans.ts
@@ -15,6 +15,7 @@ import {
   CommandError,
   EXIT,
   git,
+  mainCheckoutRoot,
   parseWorktreeHolding,
   repoRoot,
   runGit,
@@ -42,6 +43,7 @@ import {
   readContainedText,
   type ReadText,
 } from "./open-decision.js";
+import { resolveBkitBinary } from "./repo.js";
 import { parseStatusLines } from "../../ledgers/status.js";
 import { readTextFile } from "../../shared/json.js";
 import {
@@ -415,7 +417,7 @@ function hasControlChar(value: string): boolean {
   return false;
 }
 
-function formatReviewCommand(target: string): string {
+function formatReviewCommand(bkit: string, target: string): string {
   if (hasControlChar(target)) {
     throw new CommandError(
       EXIT.USAGE,
@@ -425,23 +427,13 @@ function formatReviewCommand(target: string): string {
   const quoted = SAFE_SHELL_PATH.test(target)
     ? `"${target}"`
     : `'${target.replace(/'/g, "'\\''")}'`;
-  return `bkit decisions apply --by=owner --file=${quoted} --answer=Q1=A`;
-}
-
-function markdownCodeSpan(code: string): string {
-  let maxRun = 0;
-  for (const m of code.matchAll(/`+/g)) {
-    if (m[0].length > maxRun) maxRun = m[0].length;
-  }
-  const fence = "`".repeat(maxRun + 1);
-  const pad = code.startsWith("`") || code.endsWith("`") ? " " : "";
-  return `${fence}${pad}${code}${pad}${fence}`;
+  return `"${bkit}" decisions apply --by=owner --file=${quoted} --answer=Q1=A`;
 }
 
 /**
  * Extracts a concise (~15-line) plan summary comment from `planText`, scanning the full text
  * for up to two `[check this first]` points, filling missing sections with `"not in this plan"`,
- * and appending the one-line owner review command when unreviewed.
+ * and appending a one-line pointer to `bkit plans unreviewed` when unreviewed.
  */
 export function extractPlanSummary(
   planText: string,
@@ -478,9 +470,7 @@ export function extractPlanSummary(
       : ["- None marked (no risky assumptions tagged `[check this first]` in this plan)."]),
   ];
   if (!opts.reviewed && opts.decisionFile) {
-    lines.push(
-      `**Record your review:** ${markdownCodeSpan(formatReviewCommand(opts.decisionFile))}`,
-    );
+    lines.push("**Record your review:** run `bkit plans unreviewed` for the ready command");
   }
   return { comment: lines.join("\n"), checkFirst, sensitiveChanges, sensitiveConfirmed };
 }
@@ -559,6 +549,7 @@ export function pendingPlanReviews(
     }
   }
   const primary = roots[0]!;
+  const bkit = resolveBkitBinary(mainCheckoutRoot(primary) ?? primary);
   const reviewedKeys = new Set<string>();
   const pendingByKey = new Map<string, PendingPlanReview>();
 
@@ -662,7 +653,7 @@ export function pendingPlanReviews(
           statusFile: statusRel,
           decisionFile: latestRel,
           worktree: isWorktree ? tree : null,
-          command: formatReviewCommand(commandTarget),
+          command: formatReviewCommand(bkit, commandTarget),
         });
       }
     }
@@ -1159,7 +1150,6 @@ export const plansCommand: CommandSpec = {
           ctx.flags.decisionFile !== undefined ? String(ctx.flags.decisionFile) : undefined;
         const logDir = path.dirname(statusAbs);
         const decisionSet = new Set<string>();
-        let decisionForSummary = decisionFlag;
         if (decisionFlag !== undefined) {
           const decisionAbs = path.resolve(ctx.cwd, decisionFlag);
           decisionSet.add(path.relative(checkoutRoot, decisionAbs));
@@ -1184,7 +1174,6 @@ export const plansCommand: CommandSpec = {
               "--decision-file must resolve inside the repository root",
             );
           }
-          decisionForSummary = rel;
         }
         if (fs.existsSync(logDir)) {
           for (const f of fs.readdirSync(logDir)) {
@@ -1210,7 +1199,7 @@ export const plansCommand: CommandSpec = {
         const { comment, checkFirst, sensitiveChanges, sensitiveConfirmed } = extractPlanSummary(
           planText,
           {
-            decisionFile: decisionForSummary,
+            decisionFile: decisionFlag,
             reviewed,
           },
         );
diff --git a/.bkit/core/engine/commands/workflow/workflows.integration.test.ts b/.bkit/core/engine/commands/workflow/workflows.integration.test.ts
index ae9236c69..29f3275db 100644
--- a/.bkit/core/engine/commands/workflow/workflows.integration.test.ts
+++ b/.bkit/core/engine/commands/workflow/workflows.integration.test.ts
@@ -661,7 +661,7 @@ function planReviewPauseMarkdown(): string {
 }
 
 describe("plan review reminders real-CLI integration", () => {
-  it("bkit plans summary on a converted plan with missing sections emits not in this plan and review command", () => {
+  it("the posted plan summary comment holds no owner-answer command and no decision file path", () => {
     const { cwd, home } = gitRepo("bkit-plans-summary-");
     const fid = "909-converted";
     const month = "202612";
@@ -708,7 +708,12 @@ describe("plan review reminders real-CLI integration", () => {
     expect(res.json?.reviewed).toBe(false);
     expect(res.json?.checkFirst).toEqual(["Assumes converted plans omit review sections."]);
     expect(res.json?.comment).toContain("not in this plan");
-    expect(res.json?.comment).toContain(`bkit decisions apply --by=owner --file="${decisionFile}"`);
+    expect(res.json?.comment).toContain(
+      "**Record your review:** run `bkit plans unreviewed` for the ready command",
+    );
+    expect(res.json?.comment).not.toContain("decisions apply");
+    expect(res.json?.comment).not.toContain(decisionFile);
+    expect(res.json?.comment).not.toContain(cwd);
   });
 
   it("headless PLAN_REVIEW pause appears in decisions pending and tips and clears after owner apply", () => {
@@ -975,7 +980,8 @@ describe("plan review reminders real-CLI integration", () => {
     });
     expect(parsed.status).toBe(0);
     const argv = parsed.stdout.trimEnd().split("\n");
-    expect(argv[0]).toBe("bkit");
+    expect(path.isAbsolute(argv[0]!), argv[0]).toBe(true);
+    expect(path.basename(argv[0]!)).toBe("bkit");
 
     const confirmed = runCliJson(cwd, home, argv.slice(1));
     expect(confirmed.code, confirmed.stderr).toBe(0);
diff --git a/.bkit/core/engine/ledgers/telemetry.ts b/.bkit/core/engine/ledgers/telemetry.ts
index c9dfb392f..4954198e8 100644
--- a/.bkit/core/engine/ledgers/telemetry.ts
+++ b/.bkit/core/engine/ledgers/telemetry.ts
@@ -477,7 +477,7 @@ export const KIND_WRITERS: Record<AppendKind, KindWriters> = {
     ]),
     // Build: Decision Pause accept; plan: an open question answered after close; design: an
     // open question answered by the owner at close (the human decides, the orchestrator
-    // records); ship: an assumed accept the owner confirms (`bkit decisions apply --by=owner`);
+    // records); ship: an assumed accept the owner confirms (`decisions apply --by=owner`);
     // utility: a direct chat outside any workflow, the owner deciding in it (appended with a
     // `--standalone=utility` invocation, `by.step` `utility:{name}`).
     // All ONLY after explicit human approval.
diff --git a/.bkit/jsonl.md b/.bkit/jsonl.md
index aed58340e..4f4f76932 100644
--- a/.bkit/jsonl.md
+++ b/.bkit/jsonl.md
@@ -98,7 +98,7 @@ Each `kind` goes to one file. Its writers:
 | `deferral` | `docs/deferrals.jsonl` | `@bkit-design-generate`, `@bkit-design-update`, `@bkit-plan-generate`, `@bkit-plan-update`, `@bkit-debug-abort-handover`, `@bkit-ship-deferred-sweep` (adjudication only), `@bkit-utility-update-deferrals` (close / triage / locator), build orchestrator (`LOW` challenge finding → `low-severity`, out-of-goal challenge finding → `out-of-goal`, through `bkit challenge merge`), ship orchestrator (assumed accept nobody confirmed → `needs-decision`, through `bkit decisions pending --defer`), utility orchestrator (a direct chat outside any workflow, the owner deciding in it) |
 | `failure` | `docs/failures.jsonl` | any agent on a discovered bug; `@bkit-debug-abort-handover`; `@bkit-audit-generate` (`MEDIUM`+ findings; rerun closes rows it no longer finds); `@bkit-utility-update-failures` (close / triage / locator) |
 | `knowledge` | `docs/knowledge.jsonl` | any agent on a discovered gotcha; `@bkit-build-plan-tests`, `@bkit-build-plan-tasks`, `@bkit-build-plan-gaps-remediate`, `@bkit-debug-failure-remediate` (after verified fix), `@bkit-utility-update-knowledge` (supersede / correct) |
-| `decision` | `docs/decisions.jsonl` | `@bkit-debug-failure-remediate` (forced arch), `@bkit-plan-generate`, `@bkit-plan-update` (decision changed by review), `@bkit-utility-update-decisions` (supersede / correct), build orchestrator (Decision Pause accept), design orchestrator (owner's answer to an open question after close), plan orchestrator (open question answered after close), ship orchestrator (assumed accept confirmed by the owner, through `bkit decisions apply --by=owner`), utility orchestrator (a direct chat outside any workflow, the owner deciding in it: it first issues `bkit status invocation --standalone=utility --name={name}` and appends with `--invocation`, so `by.step` is `utility:{name}`, never `manual`); orchestrators ONLY after explicit human approval |
+| `decision` | `docs/decisions.jsonl` | `@bkit-debug-failure-remediate` (forced arch), `@bkit-plan-generate`, `@bkit-plan-update` (decision changed by review), `@bkit-utility-update-decisions` (supersede / correct), build orchestrator (Decision Pause accept), design orchestrator (owner's answer to an open question after close), plan orchestrator (open question answered after close), ship orchestrator (assumed accept confirmed by the owner, through `decisions apply --by=owner`), utility orchestrator (a direct chat outside any workflow, the owner deciding in it: it first issues `bkit status invocation --standalone=utility --name={name}` and appends with `--invocation`, so `by.step` is `utility:{name}`, never `manual`); orchestrators ONLY after explicit human approval |
 | `feature` | `.bkit/issues.jsonl` | design / plan / build / debug orchestrators at their phase close; ship Step 6 into the worktree ledger (rides the PR); `ABANDONED` only by a human, or an agent on explicit human instruction |
 
 **Writers are exhaustive:** Only the agents listed as writers for a kind may write that kind, with no exceptions. For the five `bkit ledgers append` kinds, this column is `KIND_WRITERS` in `.bkit/core/engine/ledgers/telemetry.ts`, the check that `append` runs. `telemetry.test.ts` fails when either side changes alone.
diff --git a/.bkit/providers.md b/.bkit/providers.md
index 959988a2f..59237a2c7 100644
--- a/.bkit/providers.md
+++ b/.bkit/providers.md
@@ -715,7 +715,7 @@ Unattended multi-issue managed runs depend as much on each host's execution sett
 <!-- prettier-ignore -->
 | Host | Ideal smooth-run settings | Worker and messaging behaviour | Status |
 | --- | --- | --- | --- |
-| **Claude Desktop** | Enable **Allow bypass permissions mode** once in Settings > Code, then switch the manager chat's `+` menu → **Permission mode** to **Bypass permissions** (`bypassPermissions`). Keep `~/.claude/settings.json` `defaultMode` unset or `acceptEdits` so casual chats stay conservative. `Auto` drops `Bash(*)` and runs a background safety classifier that may still refuse `bkit decisions apply --by=owner`, so `Bypass permissions` is recommended; on Claude Desktop 19.39161.1 `Auto` runs `set_remote_control` with no prompt. `Accept edits` removes the classifier but still prompts on `set_remote_control` and `archive_session`, even with `mcp__ccd_session_mgmt__*` in `permissions.allow`. | Spawned workers (`start_session`) inherit the manager's mode (`bypassPermissions` or `acceptEdits`), and `SendMessage` delivers without mismatch drops. bkit's `permissions.deny` and `PreToolUse` hooks (`bkit-guardrails.cjs`, `bkit-gateguard.cjs`, `bkit-readguard.cjs`) remain enforced in `Bypass permissions`, while manager tools (`start_session`, `set_remote_control`, `archive_session`) and `bkit decisions apply --by=owner` run with zero clicks. `start_session` still requires a user-typed turn, so keep idle `Spare workers`. `archive_session` fails while the worker is mid-turn, and `PushNotification` is held back while the app window is active. | Live-verified |
+| **Claude Desktop** | Enable **Allow bypass permissions mode** once in Settings > Code, then switch the manager chat's `+` menu → **Permission mode** to **Bypass permissions** (`bypassPermissions`). Keep `~/.claude/settings.json` `defaultMode` unset or `acceptEdits` so casual chats stay conservative. `Auto` drops `Bash(*)` and runs a background safety classifier that may still refuse `decisions apply --by=owner`, so `Bypass permissions` is recommended; on Claude Desktop 19.39161.1 `Auto` runs `set_remote_control` with no prompt. `Accept edits` removes the classifier but still prompts on `set_remote_control` and `archive_session`, even with `mcp__ccd_session_mgmt__*` in `permissions.allow`. | Spawned workers (`start_session`) inherit the manager's mode (`bypassPermissions` or `acceptEdits`), and `SendMessage` delivers without mismatch drops. bkit's `permissions.deny` and `PreToolUse` hooks (`bkit-guardrails.cjs`, `bkit-gateguard.cjs`, `bkit-readguard.cjs`) remain enforced in `Bypass permissions`, while manager tools (`start_session`, `set_remote_control`, `archive_session`) and `decisions apply --by=owner` run with zero clicks. `start_session` still requires a user-typed turn, so keep idle `Spare workers`. `archive_session` fails while the worker is mid-turn, and `PushNotification` is held back while the app window is active. | Live-verified |
 | **Codex Desktop / CLI** | In the Codex Desktop approval picker, choose the item for the `[permissions.bkit]` profile once `~/.codex/config.toml` or `.codex/config.toml` removes legacy `sandbox_mode` / `[sandbox_workspace_write]` (which mount `.git` read-only and silently override `default_permissions`) and sets `default_permissions = "bkit"` with `[permissions.bkit]` (§ Codex sandbox profile for worktrees) and `approval_policy = "on-request"`. `Custom (config.toml)` ignores `default_permissions` and starts read-only; CLI 0.179.0 rejects `on-failure`, and `never` refuses `codex_app` `create_thread` ("MCP tool call requires approval, but approval policy is never"). Alternatively, choose **`Full access`** for immediate zero-friction runs without editing `config.toml` (unrestricted filesystem and network, relying on bkit's hooks and rules once `.codex/` is trusted). **`Approve for me`** runs automatic review (Guardian, `approvals_reviewer = "auto_review"`) and drops the `[permissions.bkit]` profile (seen with CLI 0.179.0 `--approve-for-me`), so `.git` is read-only and network is off; Guardian occasionally declines sidebar-chat creation, out-of-sandbox writes, or a tracker comment it classes as publication; **`Ask for approval`** stalls unattended runs. Also trust the `.codex/` layer so hooks and `.codex/rules/bkit.rules` load, and set `default_tools_approval_mode = "approve"` per enabled MCP server in `.codex/config.toml`. | Include explicit sidebar-chat creation and messaging authorisation in the manager's opening prompt so automatic approval review does not block new worker or reviewer chats. Pass `fork_turns: "none"` on every `spawn_agent` call so subagents keep their pinned model and effort. Hooks cannot prompt (`permissionDecision: "ask"` is ignored), so refused-once commands run on identical retry and production commands stay hard-denied. Keep `.worktrees/{FID}` rather than Codex Desktop Worktree mode (`~/.codex/worktrees/<id>`). | Live-verified |
 | **Antigravity Desktop** | Run under the **Turbo** preset (`userSettings.permissionPreset` `AGENT_PERMISSION_PRESET_TURBO`, `autoExecutionPolicy` `CASCADE_COMMANDS_AUTO_EXECUTION_EAGER`; terminal sandbox off). **Auto** (`AGENT_PERMISSION_PRESET_AUTO`) also runs with no prompt and keeps the sandbox on; **Request Review** (`AGENT_PERMISSION_PRESET_DEFAULT`) prompts when a command leaves the sandbox. The composer's Local Permissions pill sets the preset per chat. On the CLI, `agy --mode auto` runs with no prompt, and `plan` / `accept-edits` prompt on the first shell command. Enable **Run-in-background**, **Internet Access** and **Non-Workspace File Access**, and grant MCP server tools in user-level UI Permission Grants. | Start the manager with `/swarm` on `gemini-4-neon-high`; `swarm` workers run no bkit hook and add their own helpers only with `swarm(action="add")` (§ Antigravity). In the manager chat, use `invoke_subagent` (`TypeName: "self"`, `Model: "inherit"`) for same-model helpers and `swarm(action="add", model="<model>-<effort>")` for cross-effort or independent judges (never `Model: "pro"`). App/IDE has no auto-compaction window setting, so act on bkit's once-per-chat `/compact` advice. | Live-verified (production stays hard-denied) |
 | **OpenCode** | Run with `opencode --auto`, which executes autonomously while keeping `permission.bash` `"deny"` rules and `bkit-guardrails.js` `execute.before` throws enforced, and approves every `"ask"` row (§ Hooks). `--auto` covers only the chat open in the terminal and its child sessions. Listed MCP servers auto-approve via `"<server>_*": "allow"` in `.opencode/opencode.json`. | Single-workflow execution and guardrails are verified under `--auto`. On 2.6.5 a manager starts and prompts a worker through `tools.opencode.session.create` / `session.prompt` with no prompt, and the worker's guardrails hold. A worker created this way is a separate session, not a child, so the manager's `--auto` does not cover it: its permission request waits unseen in the worker, never reaches the manager's screen, and the manager can answer it itself through `opencode api`. A full managed run is not live-tested. | Single-run and manager-to-worker probe verified; full managed run unverified |
@@ -729,7 +729,7 @@ Unattended multi-issue managed runs depend as much on each host's execution sett
 - **Workflow defaults and authority:** Keep non-grill workflow ask points at `ask: false`, settle fact- and goal-decided open questions by `Decision order`, and apply `.bkit/workflows.md` § Managed-run ask-point authority so routine pauses resolve without interrupting the owner.
 - **Local environment hygiene:** Run from the main checkout on `dev`, keep feature worktrees under `.worktrees/{FID}`, respect the machine load limit (`bkit.testing.maxLoadPerCore`) and shared test or database locks, and maintain at least 40 GB of free disk space before creating new worktrees.
 
-**Live owner-answer checks (packed tarball scratch install, `bkit decisions apply --by=owner` against a missing decision file):**
+**Live owner-answer checks (packed tarball scratch install, `decisions apply --by=owner` against a missing decision file):**
 
 <!-- prettier-ignore -->
 | Host and setting | Result |
diff --git a/.bkit/version b/.bkit/version
index e1343b4d7..bbdc5ca6d 100644
--- a/.bkit/version
+++ b/.bkit/version
@@ -207,11 +207,11 @@
     ".bkit/cloud.md": "32a7a94613eeb15c09d4f71e00aa20c52837b23dfc57a04fea0536760377ff97",
     ".bkit/comparison.md": "1a108d1dde2ecaea73e9d83728dadc4d6b49270f26898c984cfdc291d4c8bca6",
     ".bkit/install.md": "4bd4bdbc9b99a18903e41cb77ba82af693983029c9ed9251a0b840db74b54ce4",
-    ".bkit/jsonl.md": "67ef003e8a3e525b3a4183c2f2e0bc8484c3bbdf2e1310dba2e4bdda2b7206fd",
-    ".bkit/providers.md": "33d5626d54cbce6f0597f2ed44049876960fe90fce48a8369714bbc7d8a78573",
+    ".bkit/jsonl.md": "36f4fc87e32e4778bf6ba3d3d6e78aa9c730ac0ff143335c1d280fa5eef6315f",
+    ".bkit/providers.md": "51c2efd87d37f3a7b5ab42c992ac3afc97e0a4cd4539b96ecb48da122b3c1704",
     ".bkit/prompts.md": "89aac58ab10524df8b557b4c9692106b9fac8ef24b51ade6a33ed5bf9d8849be",
     ".bkit/trackers.md": "f501a3a345e46aeefda36b5938843d2ac1bb765cb8f1ded3c77e30ae964f5d4d",
-    ".bkit/workflows.md": "1358902a80f4292fae7006ad6e1e93d0bac78bba0a640b73ebbc17403a9bcd66",
+    ".bkit/workflows.md": "561de0bf03a085894040ae2f3628f49413f02c877865041df4d5168d2804596e",
     ".bkit/README.md": "dd9ae748c358bb9385196cbae48f4d50c4d51db6906a6a655085510246dea167",
     ".cursor/rules/bkit-rules.mdc": "4d65dded7acc2a34ee7bcbe866ed02f316a5d14f1326656d92d8f1f2a9aad549",
     ".claude/hooks/bkit-gateguard.cjs": "03bc2bc6bcf1485aca95b65b0cccaefe2809581802fa1a51b975b1ebc834299b",
diff --git a/.bkit/workflows.md b/.bkit/workflows.md
index 68b7fbbae..0effb61ba 100644
--- a/.bkit/workflows.md
+++ b/.bkit/workflows.md
@@ -1091,7 +1091,6 @@ bkit ships no manager prompt yet, so a managed run exists only where the owner r
 - **If** no active managed run covers the session → apply the base rules unchanged.
 - **Else** → look up the point in the table below and apply its group (`1` existing workflow rule, `2` manager answers by `Decision order`, `3` manager checks run-start `manage-permission`, `4` owner only).
 - Any unclassified point fails closed to Group `4`.
-- At run start the manager writes its host (`claude`, `codex`, `cursor`, `opencode` or `antigravity`) as one line into `<git-common>/bkit-outbox/manage/{N}/host`, beside `active`. The `Who may answer` block prints that host's owner command form, or both forms labelled by host when the file is missing or names another host.
 - The manager records a Group `2` answer with `bkit decisions apply --by=manager`; an owner-only answer exits 7 with nothing written. A bound pause shows the `Who may answer` block in `show`; `handoverShow` holds the same block without the command lines and their absolute paths, and a handover quotes only that. The engine treats any marker that lists the FID as live, so removing a finished run's marker is the manager's job.
 - Group `4` overrides Group `2` and Group `3` whenever an action intersects both, such as a `Fix code not gates` opt-out that edits a sensitive file.
 - Host-level execution modes, stray ask rules, worker mode inheritance and environment settings that keep managed runs smooth on every host live in `.bkit/providers.md` § Smooth managed runs.
diff --git a/.claude/commands/manage.md b/.claude/commands/manage.md
index af352570d..166408194 100644
--- a/.claude/commands/manage.md
+++ b/.claude/commands/manage.md
@@ -87,7 +87,7 @@ description: "Manage — Run one parent issue or milestone to completion, only w
 
 **Models:** Manager `claude-opus-5-6` at `high`, worker `claude-opus-5-6` at `medium`, landing reviewer a fresh worker.
 
-**Owner answers:** Run `bkit decisions apply --by=owner {other flags}` straight away after the owner replies in this chat. Then read what was saved with `bkit decisions answers --file={FILE}` and echo one chat line showing the owner's words beside the recorded option and any fix task (for example `Q156 B.1 → Fix now, task 10`).
+**Owner answers:** Run `[cd <dir> && ]"{BKIT}" decisions apply --by=owner {other flags}` straight away after the owner replies in this chat. `{BKIT}` = the path in the `Owner command:` that bkit prints. Then read what was saved with `bkit decisions answers --file={FILE}` and echo one chat line showing the owner's words beside the recorded option and any fix task (for example `Q156 B.1 → Fix now, task 10`).
 
 **Prompts:** An open approval prompt in this chat can hold you, worker reports included, until the owner answers it. Alert the owner before you run a command that opens one.
 
@@ -152,7 +152,6 @@ description: "Manage — Run one parent issue or milestone to completion, only w
      - Take the scope, the next question number, changed prompt lines and every setting the owner has not given in this chat from the run summary.
    - **If** the status comment names a branch or commit that this checkout lacks → ask the owner to push it from the other computer, hold that issue and carry on with the rest.
 5. Create `{RUN_DIR}/active` listing the bound child FIDs, which activates Group 2 authority and the managed Failure Path hand-off. Update it on scope changes.
-   - Write your host (`claude`, `codex`, `cursor`, `opencode` or `antigravity`) as one line into `host` beside `active`, so a pause prints that host's owner command.
 6. Run `bkit status`. **If** the host is not installed → point briefs to `.bkit/core/workflows/bkit-{WORKFLOW}.md`, and ask in § Opening round to install it on `dev`.
 7. Check that the `Landing` route works in this repo. **If** it does not → say why. NEVER switch from `local` to `pr` without the owner's yes.
 8. **If** the repo vendors a local bkit archive → for each worktree missing its latest commit on `dev` (`git merge-base --is-ancestor {COMMIT} {BRANCH}`):
diff --git a/.cursor/commands/manage.md b/.cursor/commands/manage.md
index 34e07b970..7157b0209 100644
--- a/.cursor/commands/manage.md
+++ b/.cursor/commands/manage.md
@@ -83,7 +83,7 @@ Manage — Run one parent issue or milestone to completion, only when the owner
 
 **Models:** Manager `grok-4.7` at `high`, worker `grok-4.7` at `medium`, landing reviewer a fresh worker.
 
-**Owner answers:** Run `bkit decisions apply --by=owner {other flags}` straight away after the owner replies in this chat. Then read what was saved with `bkit decisions answers --file={FILE}` and echo one chat line showing the owner's words beside the recorded option and any fix task (for example `Q156 B.1 → Fix now, task 10`).
+**Owner answers:** Run `[cd <dir> && ]"{BKIT}" decisions apply --by=owner {other flags}` straight away after the owner replies in this chat. `{BKIT}` = the path in the `Owner command:` that bkit prints. Then read what was saved with `bkit decisions answers --file={FILE}` and echo one chat line showing the owner's words beside the recorded option and any fix task (for example `Q156 B.1 → Fix now, task 10`).
 
 **Prompts:** An open approval prompt in this chat can hold you, worker reports included, until the owner answers it. Alert the owner before you run a command that opens one.
 
@@ -130,7 +130,6 @@ Manage — Run one parent issue or milestone to completion, only when the owner
      - Take the scope, the next question number, changed prompt lines and every setting the owner has not given in this chat from the run summary.
    - **If** the status comment names a branch or commit that this checkout lacks → ask the owner to push it from the other computer, hold that issue and carry on with the rest.
 5. Create `{RUN_DIR}/active` listing the bound child FIDs, which activates Group 2 authority and the managed Failure Path hand-off. Update it on scope changes.
-   - Write your host (`claude`, `codex`, `cursor`, `opencode` or `antigravity`) as one line into `host` beside `active`, so a pause prints that host's owner command.
 6. Run `bkit status`. **If** the host is not installed → point briefs to `.bkit/core/workflows/bkit-{WORKFLOW}.md`, and ask in § Opening round to install it on `dev`.
 7. Check that the `Landing` route works in this repo. **If** it does not → say why. NEVER switch from `local` to `pr` without the owner's yes.
 8. **If** the repo vendors a local bkit archive → for each worktree missing its latest commit on `dev` (`git merge-base --is-ancestor {COMMIT} {BRANCH}`):
diff --git a/.opencode/commands/manage.md b/.opencode/commands/manage.md
index a04135005..f6d3164f5 100644
--- a/.opencode/commands/manage.md
+++ b/.opencode/commands/manage.md
@@ -87,7 +87,7 @@ $ARGUMENTS
 
 **Models:** Manager, worker and landing reviewer on the installed provider's `Manager` cell (`.bkit/prompts.md` § Orchestrators), manager at `high`, worker at `medium`. The landing reviewer is a fresh worker.
 
-**Owner answers:** Run `bkit decisions apply --by=owner {other flags}` straight away after the owner replies in this chat. Then read what was saved with `bkit decisions answers --file={FILE}` and echo one chat line showing the owner's words beside the recorded option and any fix task (for example `Q156 B.1 → Fix now, task 10`).
+**Owner answers:** Run `[cd <dir> && ]"{BKIT}" decisions apply --by=owner {other flags}` straight away after the owner replies in this chat. `{BKIT}` = the path in the `Owner command:` that bkit prints. Then read what was saved with `bkit decisions answers --file={FILE}` and echo one chat line showing the owner's words beside the recorded option and any fix task (for example `Q156 B.1 → Fix now, task 10`).
 
 **Prompts:** An open approval prompt in this chat can hold you, worker reports included, until the owner answers it. Alert the owner before you run a command that opens one.
 
@@ -126,7 +126,6 @@ $ARGUMENTS
      - Take the scope, the next question number, changed prompt lines and every setting the owner has not given in this chat from the run summary.
    - **If** the status comment names a branch or commit that this checkout lacks → ask the owner to push it from the other computer, hold that issue and carry on with the rest.
 5. Create `{RUN_DIR}/active` listing the bound child FIDs, which activates Group 2 authority and the managed Failure Path hand-off. Update it on scope changes.
-   - Write your host (`claude`, `codex`, `cursor`, `opencode` or `antigravity`) as one line into `host` beside `active`, so a pause prints that host's owner command.
 6. Run `bkit status`. **If** the host is not installed → point briefs to `.bkit/core/workflows/bkit-{WORKFLOW}.md`, and ask in § Opening round to install it on `dev`.
 7. Check that the `Landing` route works in this repo. **If** it does not → say why. NEVER switch from `local` to `pr` without the owner's yes.
 8. **If** the repo vendors a local bkit archive → for each worktree missing its latest commit on `dev` (`git merge-base --is-ancestor {COMMIT} {BRANCH}`):
diff --git a/DETAILS.md b/DETAILS.md
index 16631a314..eb3693525 100644
--- a/DETAILS.md
+++ b/DETAILS.md
@@ -351,7 +351,7 @@ flowchart LR
   subgraph gn_bkit_core_engine[".bkit/core/engine"]
     n_bkit_core_engine_checks["checks<br/>384 symbols · 19 files"]
     n_bkit_core_engine_cli["cli<br/>33 symbols · 1 files"]
-    n_bkit_core_engine_commands["commands<br/>3188 symbols · 69 files"]
+    n_bkit_core_engine_commands["commands<br/>3186 symbols · 69 files"]
     n_bkit_core_engine_install["install<br/>550 symbols · 22 files"]
     n_bkit_core_engine_ledgers["ledgers<br/>309 symbols · 6 files"]
     n_bkit_core_engine_render["render<br/>89 symbols · 4 files"]
diff --git a/dist/commands/workflow/decisions.js b/dist/commands/workflow/decisions.js
index a67096e1b..557215eb4 100644
--- a/dist/commands/workflow/decisions.js
+++ b/dist/commands/workflow/decisions.js
@@ -206,8 +206,6 @@ function debugLoopQuestion(ctx, loop) {
     });
     return EXIT.OK;
 }
-/** Hosts a run's `host` file may name; `codex` takes the `npx` owner command form, the other four the quoted bkit path. */
-const OWNER_FORM_HOSTS = ["claude", "codex", "cursor", "opencode", "antigravity"];
 const gitBlobSha = (buf) => createHash("sha1").update(`blob ${buf.length}\0`).update(buf).digest("hex");
 const sha256Hex = (buf) => createHash("sha256").update(buf).digest("hex");
 /**
@@ -447,14 +445,12 @@ export function mustBlockProblem(top) {
 }
 /**
  * The `Who may answer:` lines of a pause in a managed run that lists the file's FID: per unanswered
- * question the options each side may answer, then the manager command and the owner command in the
- * form the run's `host` file names, or both forms labelled by host when it names none.
+ * question the options each side may answer, then the manager command and the owner command.
  */
 function whoMayAnswerParts(file) {
     const none = { questions: [], commands: [] };
     const dir = path.dirname(file);
-    const run = managedRunFor(dir, path.basename(dir));
-    if (run === null)
+    if (managedRunFor(dir, path.basename(dir)) === null)
         return none;
     const items = pauseOf(file).items.filter((i) => i.decision === null);
     if (items.length === 0)
@@ -505,26 +501,14 @@ function whoMayAnswerParts(file) {
     }
     const questions = lines;
     const bkit = resolveBkitBinary(mainCheckoutRoot(dir) ?? top);
-    let host = "";
-    try {
-        host = (fs.readFileSync(path.join(run, "host"), "utf-8").split(/\r?\n/)[0] ?? "").trim();
-    }
-    catch {
-        host = "";
-    }
-    const known = OWNER_FORM_HOSTS.includes(host);
-    const codexForm = `npx bkit decisions apply --by=owner --file="${file}" --answer=Q{n}={letter}`;
-    const otherForm = `"${bkit}" decisions apply --by=owner --file="${file}" --answer=Q{n}={letter}`;
     const commands = [
         "",
         "Manager command:",
         `"${bkit}" decisions apply --by=manager --file="${file}" --answer=Q{n}={letter} --step={1-${LAST_DECISION_STEP}} --reason="{why}" --runner-up="{option}: {why it lost}" --overturns={none, or the decision key or link}`,
         `With step 1-${DECISION_STEP.facts}, answer one question and add --ruled-out={letter}={step} for every other option.`,
+        "Owner command:",
+        `"${bkit}" decisions apply --by=owner --file="${file}" --answer=Q{n}={letter}`,
     ];
-    if (known)
-        commands.push("Owner command:", host === "codex" ? codexForm : otherForm);
-    else
-        commands.push("Owner command, Codex:", codexForm, "Owner command, Claude, Cursor, OpenCode and Antigravity:", otherForm);
     return { questions, commands };
 }
 function pauseDisplay(file) {
@@ -1930,8 +1914,8 @@ export const decisionsCommand = {
                                 return (it !== undefined && it.by !== null && it.decision?.startsWith("Fix now") === true);
                             });
                         throw new CommandError(EXIT.USAGE, settled
-                            ? "--answer needs --by=owner. A Fix now is already recorded: pass --fix-task=Q{n}={N} alone, with no --by and no --answer, so the recorded answer keeps who gave it"
-                            : "--answer needs --by=owner");
+                            ? "--answer needs --by=owner: --by=owner goes first, right after decisions apply. A Fix now is already recorded: pass --fix-task=Q{n}={N} alone, with no --by and no --answer, so the recorded answer keeps who gave it"
+                            : "--answer needs --by=owner: --by=owner goes first, right after decisions apply");
                     }
                     if (!loneFixTask)
                         throw new CommandError(EXIT.USAGE, "--by must be owner, manager or worker; leave it off only for a lone --fix-task");
@@ -2206,7 +2190,7 @@ export const decisionsCommand = {
                 if (n === undefined ||
                     reasonFile === undefined ||
                     [ctx.flags.confirm === true, ctx.flags.reject === true].filter(Boolean).length !== 1)
-                    throw new CommandError(EXIT.USAGE, "--by=owner needs --answer=Q{n}={letter}, or --q, --reason-file and one of --confirm / --reject");
+                    throw new CommandError(EXIT.USAGE, "--by=owner needs --answer=Q{n}={letter}, or --q, --reason-file and one of --confirm / --reject. --by=owner goes first, right after decisions apply");
                 const reasonPath = path.resolve(ctx.cwd, reasonFile);
                 if (!fs.existsSync(reasonPath))
                     throw new CommandError(EXIT.USAGE, `--reason-file ${reasonFile} does not exist`);
diff --git a/dist/commands/workflow/plans.js b/dist/commands/workflow/plans.js
index a50d25f61..9ada9c090 100644
--- a/dist/commands/workflow/plans.js
+++ b/dist/commands/workflow/plans.js
@@ -9,7 +9,7 @@
 // write itself stays an MCP call in the workflow; this prepares its body.
 import * as fs from "node:fs";
 import * as path from "node:path";
-import { CommandError, EXIT, git, parseWorktreeHolding, repoRoot, runGit, sessionCheckout, } from "../lib.js";
+import { CommandError, EXIT, git, mainCheckoutRoot, parseWorktreeHolding, repoRoot, runGit, sessionCheckout, } from "../lib.js";
 import { fidShipped } from "../../checks/before/repo.js";
 import { withCleanup } from "../ci/ci.js";
 import { extractSensitiveChanges, isBreakingChangesConfirmed, normalizeSensitiveLines, } from "./plan-blocks.js";
@@ -17,6 +17,7 @@ import { FID_PATTERNS } from "./fids.js";
 import { gitRaw, nulList } from "./ledgers.js";
 import { EXIT_SPLIT_BUCKET, resolveMonth, workflowLockFresh, workflowLockLive } from "./locks.js";
 import { approvedPlanReviewSensitiveChanges, checkoutOf, decisionHeader, hasOwnerPlanReview, isPlanReviewHeader, readContainedText, } from "./open-decision.js";
+import { resolveBkitBinary } from "./repo.js";
 import { parseStatusLines } from "../../ledgers/status.js";
 import { readTextFile } from "../../shared/json.js";
 import { COMMENT_FILE_OUTPUT, GENERATED_MARKER, commentFileOf, issueClosed, stampMarker, trackerTarget, } from "./tracker.js";
@@ -310,29 +311,19 @@ function hasControlChar(value) {
     }
     return false;
 }
-function formatReviewCommand(target) {
+function formatReviewCommand(bkit, target) {
     if (hasControlChar(target)) {
         throw new CommandError(EXIT.USAGE, "decision file path must not contain control characters or newlines");
     }
     const quoted = SAFE_SHELL_PATH.test(target)
         ? `"${target}"`
         : `'${target.replace(/'/g, "'\\''")}'`;
-    return `bkit decisions apply --by=owner --file=${quoted} --answer=Q1=A`;
-}
-function markdownCodeSpan(code) {
-    let maxRun = 0;
-    for (const m of code.matchAll(/`+/g)) {
-        if (m[0].length > maxRun)
-            maxRun = m[0].length;
-    }
-    const fence = "`".repeat(maxRun + 1);
-    const pad = code.startsWith("`") || code.endsWith("`") ? " " : "";
-    return `${fence}${pad}${code}${pad}${fence}`;
+    return `"${bkit}" decisions apply --by=owner --file=${quoted} --answer=Q1=A`;
 }
 /**
  * Extracts a concise (~15-line) plan summary comment from `planText`, scanning the full text
  * for up to two `[check this first]` points, filling missing sections with `"not in this plan"`,
- * and appending the one-line owner review command when unreviewed.
+ * and appending a one-line pointer to `bkit plans unreviewed` when unreviewed.
  */
 export function extractPlanSummary(planText, opts = {}) {
     const parsed = parseMarkdownLines(planText);
@@ -367,7 +358,7 @@ export function extractPlanSummary(planText, opts = {}) {
             : ["- None marked (no risky assumptions tagged `[check this first]` in this plan)."]),
     ];
     if (!opts.reviewed && opts.decisionFile) {
-        lines.push(`**Record your review:** ${markdownCodeSpan(formatReviewCommand(opts.decisionFile))}`);
+        lines.push("**Record your review:** run `bkit plans unreviewed` for the ready command");
     }
     return { comment: lines.join("\n"), checkFirst, sensitiveChanges, sensitiveConfirmed };
 }
@@ -444,6 +435,7 @@ export function pendingPlanReviews(root, extraRoots = []) {
         }
     }
     const primary = roots[0];
+    const bkit = resolveBkitBinary(mainCheckoutRoot(primary) ?? primary);
     const reviewedKeys = new Set();
     const pendingByKey = new Map();
     for (const tree of roots) {
@@ -555,7 +547,7 @@ export function pendingPlanReviews(root, extraRoots = []) {
                     statusFile: statusRel,
                     decisionFile: latestRel,
                     worktree: isWorktree ? tree : null,
-                    command: formatReviewCommand(commandTarget),
+                    command: formatReviewCommand(bkit, commandTarget),
                 });
             }
         }
@@ -977,7 +969,6 @@ export const plansCommand = {
                 const decisionFlag = ctx.flags.decisionFile !== undefined ? String(ctx.flags.decisionFile) : undefined;
                 const logDir = path.dirname(statusAbs);
                 const decisionSet = new Set();
-                let decisionForSummary = decisionFlag;
                 if (decisionFlag !== undefined) {
                     const decisionAbs = path.resolve(ctx.cwd, decisionFlag);
                     decisionSet.add(path.relative(checkoutRoot, decisionAbs));
@@ -994,7 +985,6 @@ export const plansCommand = {
                     if (rel === "" || rel.startsWith("..") || path.isAbsolute(rel)) {
                         throw new CommandError(EXIT.USAGE, "--decision-file must resolve inside the repository root");
                     }
-                    decisionForSummary = rel;
                 }
                 if (fs.existsSync(logDir)) {
                     for (const f of fs.readdirSync(logDir)) {
@@ -1019,7 +1009,7 @@ export const plansCommand = {
                     });
                 }
                 const { comment, checkFirst, sensitiveChanges, sensitiveConfirmed } = extractPlanSummary(planText, {
-                    decisionFile: decisionForSummary,
+                    decisionFile: decisionFlag,
                     reviewed,
                 });
                 ctx.emit({
diff --git a/dist/ledgers/telemetry.js b/dist/ledgers/telemetry.js
index 23e1527d3..864752e21 100644
--- a/dist/ledgers/telemetry.js
+++ b/dist/ledgers/telemetry.js
@@ -259,7 +259,7 @@ export const KIND_WRITERS = {
         ]),
         // Build: Decision Pause accept; plan: an open question answered after close; design: an
         // open question answered by the owner at close (the human decides, the orchestrator
-        // records); ship: an assumed accept the owner confirms (`bkit decisions apply --by=owner`);
+        // records); ship: an assumed accept the owner confirms (`decisions apply --by=owner`);
         // utility: a direct chat outside any workflow, the owner deciding in it (appended with a
         // `--standalone=utility` invocation, `by.step` `utility:{name}`).
         // All ONLY after explicit human approval.
diff --git a/docs/capabilities.md b/docs/capabilities.md
index d738b901b..5c51e8658 100644
--- a/docs/capabilities.md
+++ b/docs/capabilities.md
@@ -128,7 +128,7 @@ flowchart LR
   subgraph gn_bkit_core_engine[".bkit/core/engine"]
     n_bkit_core_engine_checks["checks<br/>384 symbols · 19 files"]
     n_bkit_core_engine_cli["cli<br/>33 symbols · 1 files"]
-    n_bkit_core_engine_commands["commands<br/>3188 symbols · 69 files"]
+    n_bkit_core_engine_commands["commands<br/>3186 symbols · 69 files"]
     n_bkit_core_engine_install["install<br/>550 symbols · 22 files"]
     n_bkit_core_engine_ledgers["ledgers<br/>309 symbols · 6 files"]
     n_bkit_core_engine_render["render<br/>89 symbols · 4 files"]
@@ -296,7 +296,7 @@ flowchart LR
         n_bkit_core_engine_commands_workflow_completeness["completeness<br/>5 symbols · 1 files"]
         n_bkit_core_engine_commands_workflow_context["context<br/>148 symbols · 1 files"]
         n_bkit_core_engine_commands_workflow_counters["counters<br/>69 symbols · 1 files"]
-        n_bkit_core_engine_commands_workflow_decisions["decisions<br/>79 symbols · 1 files"]
+        n_bkit_core_engine_commands_workflow_decisions["decisions<br/>78 symbols · 1 files"]
         n_bkit_core_engine_commands_workflow_disk["disk<br/>56 symbols · 1 files"]
         n_bkit_core_engine_commands_workflow_fids["fids<br/>63 symbols · 1 files"]
         n_bkit_core_engine_commands_workflow_guard["guard<br/>12 symbols · 1 files"]
@@ -309,7 +309,7 @@ flowchart LR
         n_bkit_core_engine_commands_workflow_loops["loops<br/>8 symbols · 1 files"]
         n_bkit_core_engine_commands_workflow_open_decision["open-decision<br/>128 symbols · 1 files"]
         n_bkit_core_engine_commands_workflow_plan_blocks["plan-blocks<br/>69 symbols · 1 files"]
-        n_bkit_core_engine_commands_workflow_plans["plans<br/>56 symbols · 1 files"]
+        n_bkit_core_engine_commands_workflow_plans["plans<br/>55 symbols · 1 files"]
         n_bkit_core_engine_commands_workflow_prs["prs<br/>65 symbols · 1 files"]
         n_bkit_core_engine_commands_workflow_repo["repo<br/>12 symbols · 1 files"]
         n_bkit_core_engine_commands_workflow_review["review<br/>28 symbols · 1 files"]
@@ -408,9 +408,9 @@ flowchart LR
   n_bkit_core_engine_checks_tips_catalogue -->|32| n_bkit_core_engine_checks_tips_detect
   n_bkit_core_engine_commands_workflow_issues -->|32| n_bkit_core_engine_commands_lib
   n_bkit_core_engine_commands_workflow_context -->|31| n_bkit_core_engine_commands_lib
+  n_bkit_core_engine_commands_workflow_plans -->|31| n_bkit_core_engine_commands_lib
   n_bkit_core_engine_commands_workflow_runs -->|30| n_bkit_core_engine_ledgers_status
   n_bkit_core_engine_commands_workflow_workflows -->|30| n_bkit_core_engine_commands_workflow_locks
-  n_bkit_core_engine_commands_workflow_plans -->|29| n_bkit_core_engine_commands_lib
   n_bkit_core_engine_commands_workflow_steps -->|29| n_bkit_core_engine_commands_workflow_status
   n_bkit_core_engine_commands_workflow_tests -->|29| n_bkit_core_engine_commands_workflow_junit
   n_bkit_core_engine_commands_workflow_open_decision -->|27| n_bkit_core_engine_commands_workflow_plan_blocks
