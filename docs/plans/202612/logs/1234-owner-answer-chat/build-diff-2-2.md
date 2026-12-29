diff --git a/.bkit/core/.bkit/providers.md b/.bkit/core/.bkit/providers.md
index 760588181..77b879634 100644
--- a/.bkit/core/.bkit/providers.md
+++ b/.bkit/core/.bkit/providers.md
@@ -314,8 +314,8 @@ Per-action gates on all five hosts, subagents included, enforced by each host's
 <!-- prettier-ignore -->
 | Guard | Trigger | Effect | Enforcement |
 | --- | --- | --- | --- |
-| Destructive commands | Shell | deny: force-push (`--force-with-lease` included), `rm -rf` / `rm -fr` on `/`, `~`, `$HOME` or `${HOME}` (bare, `/`, `/*`; the hooks also catch `-Rf`, `-r -f`, `//` and `/.`), `chmod -R 777 /` (the hooks: any world-writable mode, `0777`, `a+rwx`, `o+w`); hard deny (every time, on every host): skipping git hooks (`--no-verify`, `git commit -n`, a `HUSKY=0` prefix on the git command, or `core.hooksPath` set through `git -c`, `--config-env=` or `git config`), any force push (`--force-with-lease` included), `sudo` / `doas`, package publish, `gh repo delete`, `rm -rf` on `/` or `~`, a private key or a `.env` file or its values sent off the machine, the value of a secret-named variable (`$NAME` or `${NAME}` where NAME ends in `_TOKEN`, `_KEY`, `_SECRET`, `_PASSWORD` or `_PAT`) sent by `curl` / `wget` to a host off the network allowlist or to a host the guard cannot read (`localhost`, `*.localhost` and `127.x.x.x` are this machine and keep the network tier), edits that weaken the guard or the manager, and a `git reset --hard`, `git clean`, whole-tree or file `git checkout` / `git restore`, forced `git checkout` / `git switch` or forced branch delete (`-D`, `-d -f`, `--delete --force`) that would lose work for good (decided by a `git status` check in the tree the command acts on, which `git -C`, `--work-tree` and the `git worktree remove` path name; an unknown state or target counts as at risk), and a shell write (numbered-descriptor redirects such as `2> file` included) to a ledger file or to a live hook or permission file (`.claude/settings.json`, `.claude/hooks/*`, `.codex/hooks.json`, `.codex/rules/*`, `.agents/plugins/*/hooks.json`), checked before the production and refused-once tiers, so such a write chained after one of those commands is a hard deny too; production: a push or merge to `main`, a remote-only push (`git push origin`), `HEAD`, `@`, wildcard or empty refspecs, `--follow-tags`, release tags, `gh release create` / `gh release delete`; refused once: recoverable changes (main-checkout branch switch, `git stash push`, plain `git reset`, `git restore` and `git clean`, `git rebase -i`, `git filter-branch`, other pushes, `brew install`, `gh pr close`, `bkit tests jump`); allowed: a feature-worktree cleanup with nothing to lose, `git stash list` / `show`, a code-free `bkit` `[skip ci]` commit | `classifyShell` in the `bkit-guardrails` hook on all five hosts (a plugin on OpenCode), on the parsed command: wrappers (`env -u FOO`, `timeout 30`, `nice -n 5`, `doas`, `setsid`, `busybox`) do not hide the program, and words only inside quotes are not refused. Hard deny → refused every time on all five. Refused once → the first call is denied with the reason, and the identical retry (host, working directory and command) by the same agent runs on all five: Claude Code keys the hold on the session id plus the agent id, Codex and Cursor on the session because their payloads carry no agent id, and Antigravity and OpenCode give each subagent its own conversation or session; each retry goes into the owner-only log `<git-common-dir>/bkit-outbox/guard/retries.jsonl` and the active bkit-manage run's `inbox.jsonl`, never into a tracked file (`bkit guard retries` rolls them up into one count-only `friction` row per rule). Production → the one ask, only in a direct chat on a host that can show a prompt (Claude Code and Cursor: `ask`); a hard deny inside a `/bkit-*` workflow, in a bkit-manage run, and on Codex, OpenCode and Antigravity. A consumer's own ask and deny rules live in the host's permission files (`.claude/settings.local.json`, `.codex/rules/*.rules`, repo-root `opencode.json`, `.cursor/cli.json`); `bkit upgrade` leaves them in place, and `bkit check` reports their ask rows as an advisory. Install and upgrade also write the hard-deny rows that each host's rule syntax can state into that host's own deny list: `Bash(...)` globs in `.claude/settings.json`, `permission.bash` entries in `.opencode/opencode.json`, `prefix_rule` entries in `.codex/rules/bkit.rules` and `Shell(...)` entries in `.cursor/cli.json`, generated from `SHELL_DENY_TABLE` plus the always-denied `git stash drop` / `clear` row of `SHELL_TIER_TABLE`; the only ask rows they write are the owner-answer rows (Owner answers row); the hook covers the rest (§ Permissions / auto-approve, `Shell / destructive` row) |
-| Owner answers | Shell: `bkit decisions apply --by=owner` (or `--by owner`), with the program written as `bkit`, a path, `cli.js` or a shell variable the guard cannot read (`"$B"`, `"$(which bkit)"`) | Claude Code and Cursor: the hook asks on every call, in a direct chat, a workflow and a bkit-manage run. Codex, OpenCode and Antigravity: allowed outside a bkit-manage run, a hard deny inside one (the owner answers from a terminal) unless the verification record below gives the host `host rule` | Claude Code: hook plus eight generated `permissions.ask` rows (`Bash(*decisions apply --by=owner)` and the other shapes), which also match a path or `"$B"` program word. OpenCode: hook plus the same eight globs as `"ask"` in `permission.bash`, written after the deny globs. Codex: hook plus two flag-first `prefix_rule` entries with `decision = "prompt"` in `.codex/rules/bkit.rules`; a prefix rule matches from the first word, so a path or `"$B"` call, or a flag after other flags, gets no Codex prompt. Cursor: hook only (no project-level ask rule is confirmed for `.cursor/cli.json`). Antigravity: hook only |
+| Destructive commands | Shell | deny: force-push (`--force-with-lease` included), `rm -rf` / `rm -fr` on `/`, `~`, `$HOME` or `${HOME}` (bare, `/`, `/*`; the hooks also catch `-Rf`, `-r -f`, `//` and `/.`), `chmod -R 777 /` (the hooks: any world-writable mode, `0777`, `a+rwx`, `o+w`); hard deny (every time, on every host): skipping git hooks (`--no-verify`, `git commit -n`, a `HUSKY=0` prefix on the git command, or `core.hooksPath` set through `git -c`, `--config-env=` or `git config`), any force push (`--force-with-lease` included), `sudo` / `doas`, package publish, `gh repo delete`, `rm -rf` on `/` or `~`, a private key or a `.env` file or its values sent off the machine, the value of a secret-named variable (`$NAME` or `${NAME}` where NAME ends in `_TOKEN`, `_KEY`, `_SECRET`, `_PASSWORD` or `_PAT`) sent by `curl` / `wget` to a host off the network allowlist or to a host the guard cannot read (`localhost`, `*.localhost` and `127.x.x.x` are this machine and keep the network tier), edits that weaken the guard or the manager, and a `git reset --hard`, `git clean`, whole-tree or file `git checkout` / `git restore`, forced `git checkout` / `git switch` or forced branch delete (`-D`, `-d -f`, `--delete --force`) that would lose work for good (decided by a `git status` check in the tree the command acts on, which `git -C`, `--work-tree` and the `git worktree remove` path name; an unknown state or target counts as at risk), and a shell write (numbered-descriptor redirects such as `2> file` included) to a ledger file or to a live hook or permission file (`.claude/settings.json`, `.claude/hooks/*`, `.codex/hooks.json`, `.codex/rules/*`, `.agents/plugins/*/hooks.json`), checked before the production and refused-once tiers, so such a write chained after one of those commands is a hard deny too; production: a push or merge to `main`, a remote-only push (`git push origin`), `HEAD`, `@`, wildcard or empty refspecs, `--follow-tags`, release tags, `gh release create` / `gh release delete`; refused once: recoverable changes (main-checkout branch switch, `git stash push`, plain `git reset`, `git restore` and `git clean`, `git rebase -i`, `git filter-branch`, other pushes, `brew install`, `gh pr close`, `bkit tests jump`); allowed: a feature-worktree cleanup with nothing to lose, `git stash list` / `show`, a code-free `bkit` `[skip ci]` commit | `classifyShell` in the `bkit-guardrails` hook on all five hosts (a plugin on OpenCode), on the parsed command: wrappers (`env -u FOO`, `timeout 30`, `nice -n 5`, `doas`, `setsid`, `busybox`) do not hide the program, and words only inside quotes are not refused. Hard deny → refused every time on all five. Refused once → the first call is denied with the reason, and the identical retry (host, working directory and command) by the same agent runs on all five: Claude Code keys the hold on the session id plus the agent id, Codex and Cursor on the session because their payloads carry no agent id, and Antigravity and OpenCode give each subagent its own conversation or session; each retry goes into the owner-only log `<git-common-dir>/bkit-outbox/guard/retries.jsonl` and the active bkit-manage run's `inbox.jsonl`, never into a tracked file (`bkit guard retries` rolls them up into one count-only `friction` row per rule). Production → the one ask, only in a direct chat on a host that can show a prompt (Claude Code and Cursor: `ask`); a hard deny inside a `/bkit-*` workflow, in a bkit-manage run, and on Codex, OpenCode and Antigravity. A consumer's own ask and deny rules live in the host's permission files (`.claude/settings.local.json`, `.codex/rules/*.rules`, repo-root `opencode.json`, `.cursor/cli.json`); `bkit upgrade` leaves them in place, and `bkit check` reports their ask rows as an advisory (bkit's own `--by=owner` rows in `.codex/rules/bkit.rules` and `.cursor/cli.json` are not reported). Install and upgrade also write the hard-deny rows that each host's rule syntax can state into that host's own deny list: `Bash(...)` globs in `.claude/settings.json`, `permission.bash` entries in `.opencode/opencode.json`, `prefix_rule` entries in `.codex/rules/bkit.rules` and `Shell(...)` entries in `.cursor/cli.json`, generated from `SHELL_DENY_TABLE` plus the always-denied `git stash drop` / `clear` row of `SHELL_TIER_TABLE`; the only ask rows they write are the owner-answer rows (Owner answers row); the hook covers the rest (§ Permissions / auto-approve, `Shell / destructive` row) |
+| Owner answers | Shell: `bkit decisions apply --by=owner` (or `--by owner`), with the program written as `bkit`, a path, `cli.js` or a shell variable the guard cannot read (`"$B"`, `"$(which bkit)"`) | Claude Code and Cursor: the hook asks on every call, in a direct chat, a workflow and a bkit-manage run. Codex, OpenCode and Antigravity: allowed outside a bkit-manage run, a hard deny inside one (the owner answers from a terminal) unless the verification record below gives the host `host rule` | Claude Code: hook plus eight generated `permissions.ask` rows (`Bash(*decisions apply --by=owner)` and the other shapes), which also match a path or `"$B"` program word. OpenCode: hook plus the same eight globs as `"ask"` in `permission.bash`, written before the deny globs so every deny glob wins under last-match order. Codex: hook plus two flag-first `prefix_rule` entries with `decision = "prompt"` in `.codex/rules/bkit.rules`; a prefix rule matches from the first word, so a path or `"$B"` call, or a flag after other flags, gets no Codex prompt. Cursor: hook only (no project-level ask rule is confirmed for `.cursor/cli.json`). Antigravity: hook only |
 | Secret files | Read tool; shell reads on all five hosts | Read tool: deny a private-key file (Claude and OpenCode: `*.pem` / `*.p12` / `id_rsa`; Antigravity and Cursor: the key files of § Permissions / auto-approve, shell row), refuse `.env` / `.env.*` once. Shell read (`shellSecretRead` in `classifyShell`): refused once on Claude, Antigravity, Cursor and OpenCode, and the identical retry runs; on every host a command that prints or sends a private key's content is denied on every call (hard deny, `privateKeyContentRead`; not verified on a real Codex host); an `.env` read, and a command that names a key file through a program that does not read it (`git rm`, `git add`, `git commit -m`), are refused once on every host, Codex included, and the identical retry runs; `ls` / `stat` / `rm` / `mv` naming a key file pass | No `Bash(...)` or `permission.bash` globs on Claude or OpenCode (§ Permissions / auto-approve); parsed shell secret reads go through `bkit-guardrails` on all five hosts |
 | Network | `curl` / `wget`, fetch tool | refused once unless host in allowlist (§ Network allowlist); a call that carries a secret-named variable is a hard deny instead (Destructive commands row) | Refused once on every host (`fetch` in `classifyShell`); the identical retry runs |
 | Shell-as-edit-channel | A known writer (`sed -i`, `tee`, `cp` / `mv`, `prettier --write`, … — § GateGuard), redirect into a source file; script runners stay silent; targets under the repo-root `tmp/` or in a system temp folder get nothing; any other path outside the repository keeps the advisory | Advisory: edit skips pre-edit gates | All five; OpenCode and Antigravity hold the first call once with the advisory, and the identical retry runs |
diff --git a/.bkit/core/engine/checks/after/host-permissions.test.ts b/.bkit/core/engine/checks/after/host-permissions.test.ts
index 3ed96cec0..cab5628eb 100644
--- a/.bkit/core/engine/checks/after/host-permissions.test.ts
+++ b/.bkit/core/engine/checks/after/host-permissions.test.ts
@@ -371,3 +371,84 @@ describe("host-permissions", () => {
     }
   });
 });
+
+/** bkit's own `--by=owner` Codex prompt rules, in the shape `.codex/rules/bkit.rules` carries them. */
+function bkitOwnerCodexRules(): string {
+  const rule = (pattern: string, match: string): string =>
+    [
+      "prefix_rule(",
+      `    pattern = [${pattern}],`,
+      '    decision = "prompt",',
+      '    justification = "bkit decisions apply --by=owner records an answer as the owner: only the owner approves it.",',
+      `    match = ["${match}"],`,
+      '    not_match = ["bkit decisions apply --by=worker --file=d.md --answer=Q1=A"],',
+      ")",
+      "",
+    ].join("\n");
+  return [
+    rule(
+      '"bkit", "decisions", "apply", "--by=owner"',
+      "bkit decisions apply --by=owner --file=d.md",
+    ),
+    rule(
+      '"bkit", "decisions", "apply", "--by", "owner"',
+      "bkit decisions apply --by owner --file=d.md",
+    ),
+  ].join("\n");
+}
+
+describe("host-permissions — bkit's own --by=owner rows", () => {
+  it("bkit's own --by=owner prompt rules in .codex/rules/bkit.rules raise no host-local-ask advisory", () => {
+    fs.mkdirSync(path.join(tmpDir, ".codex", "rules"), { recursive: true });
+    fs.writeFileSync(path.join(tmpDir, ".codex", "rules", "bkit.rules"), bkitOwnerCodexRules());
+
+    const findings = detectHostPermissionAsks(tmpDir);
+
+    expect(findings.map((f) => f.id)).not.toContain("host-local-ask-codex-rules-bkit-rules");
+    expect(findings).toEqual([]);
+  });
+
+  it("another prompt rule beside bkit's own --by=owner rows is still reported, and only it is counted", () => {
+    fs.mkdirSync(path.join(tmpDir, ".codex", "rules"), { recursive: true });
+    fs.writeFileSync(
+      path.join(tmpDir, ".codex", "rules", "bkit.rules"),
+      `${bkitOwnerCodexRules()}\nprefix_rule(pattern=["fly", "deploy"], decision="prompt")\n`,
+    );
+
+    const findings = detectHostPermissionAsks(tmpDir);
+
+    expect(findings).toHaveLength(1);
+    const [finding] = findings;
+    expect(finding?.id).toBe("host-local-ask-codex-rules-bkit-rules");
+    expect(finding?.detect).toContain(".codex/rules/bkit.rules holds 1 ask rule:");
+    expect(finding?.detect).toContain("fly");
+    expect(finding?.detect).not.toContain("--by");
+  });
+
+  it("bkit's own --by=owner ask rows in .cursor/cli.json raise no host-local-ask advisory", () => {
+    fs.mkdirSync(path.join(tmpDir, ".cursor"), { recursive: true });
+    fs.writeFileSync(
+      path.join(tmpDir, ".cursor", "cli.json"),
+      JSON.stringify({
+        permissions: {
+          deny: ["Shell(sudo)"],
+          ask: [
+            "Bash(*decisions apply --by=owner)",
+            "Bash(*decisions apply --by=owner *)",
+            "Bash(*decisions apply * --by=owner)",
+            "Bash(*decisions apply * --by=owner *)",
+            "Bash(*decisions apply --by owner)",
+            "Bash(*decisions apply --by owner *)",
+            "Bash(*decisions apply * --by owner)",
+            "Bash(*decisions apply * --by owner *)",
+          ],
+        },
+      }),
+    );
+
+    const findings = detectHostPermissionAsks(tmpDir);
+
+    expect(findings.map((f) => f.id)).not.toContain("host-local-ask-cursor-cli-json");
+    expect(findings).toEqual([]);
+  });
+});
diff --git a/.bkit/core/engine/checks/after/host-permissions.ts b/.bkit/core/engine/checks/after/host-permissions.ts
index c69b3513b..4e3ce0837 100644
--- a/.bkit/core/engine/checks/after/host-permissions.ts
+++ b/.bkit/core/engine/checks/after/host-permissions.ts
@@ -164,6 +164,13 @@ function codexPromptCalls(text: string): string[] {
   return out;
 }
 
+/** A Codex prompt rule `bkit install` writes for `--by=owner`, in either flag spelling. */
+const BKIT_OWNER_CODEX_RULE =
+  /\bpattern\s*=\s*\[\s*"bkit",\s*"decisions",\s*"apply",\s*(?:"--by=owner"|"--by",\s*"owner")\s*\]/;
+
+/** A `permissions.ask` row `bkit install` writes for `--by=owner`, in either flag spelling. */
+const BKIT_OWNER_ASK_ROW = /^Bash\(\*decisions apply (?:\* )?--by[= ]owner(?: \*)?\)$/;
+
 /** Repo-relative `.codex/rules/*.rules` files, sorted. */
 function codexRuleFiles(cwd: string): string[] {
   const dir = path.join(cwd, LOCAL_CODEX_RULES);
@@ -185,7 +192,7 @@ function localJsonAsks(cwd: string, file: string): string[] {
 /**
  * The ask rows in each repo-local host file, keyed by repo-relative path in a fixed order:
  * `.claude/settings.local.json`, every `.codex/rules/*.rules`, `opencode.json`, `.cursor/cli.json`.
- * A file without ask rows is left out. Reads only.
+ * bkit's own `--by=owner` rows (Codex rules, Cursor) are left out, and a file without other ask rows is left out. Reads only.
  */
 function readLocalAsks(cwd: string): Map<string, string[]> {
   const byFile = new Map<string, string[]>();
@@ -195,10 +202,18 @@ function readLocalAsks(cwd: string): Map<string, string[]> {
   add(LOCAL_CLAUDE, localJsonAsks(cwd, LOCAL_CLAUDE));
   for (const file of codexRuleFiles(cwd)) {
     const text = readText(path.join(cwd, file));
-    add(file, text === null ? [] : codexPromptCalls(text));
+    add(
+      file,
+      text === null
+        ? []
+        : codexPromptCalls(text).filter((call) => !BKIT_OWNER_CODEX_RULE.test(call)),
+    );
   }
   add(LOCAL_OPENCODE, localJsonAsks(cwd, LOCAL_OPENCODE));
-  add(LOCAL_CURSOR, localJsonAsks(cwd, LOCAL_CURSOR));
+  add(
+    LOCAL_CURSOR,
+    localJsonAsks(cwd, LOCAL_CURSOR).filter((row) => !BKIT_OWNER_ASK_ROW.test(row)),
+  );
   return byFile;
 }
 
diff --git a/.bkit/core/engine/install/shell-permissions.test.ts b/.bkit/core/engine/install/shell-permissions.test.ts
index 7ba2c4cbc..eaac56767 100644
--- a/.bkit/core/engine/install/shell-permissions.test.ts
+++ b/.bkit/core/engine/install/shell-permissions.test.ts
@@ -868,11 +868,20 @@ it("the generated permissions carry only the --by=owner ask rows and OpenCode ba
   expect(
     effects.filter(([, effect]) => effect !== "ask").every(([, effect]) => effect === "deny"),
   ).toBe(true);
-  // the ask globs come after the deny globs
-  const keys = Object.keys(opencodeBash);
-  const lastDeny = keys.map((k) => opencodeBash[k]).lastIndexOf("deny");
-  const firstAsk = keys.map((k) => opencodeBash[k]).indexOf("ask");
-  expect(firstAsk).toBeGreaterThan(lastDeny);
+  // OpenCode takes the last matching glob, so every ask glob comes before the first deny glob
+  const effectOrder = Object.values(opencodeBash);
+  const lastAsk = effectOrder.lastIndexOf("ask");
+  const firstDeny = effectOrder.indexOf("deny");
+  expect(firstDeny).toBeGreaterThanOrEqual(0);
+  expect(lastAsk).toBeLessThan(firstDeny);
+  expect(evaluateOpencodeBash(opencodeBash, "bkit decisions apply --by=owner")).toBe("ask");
+  expect(evaluateOpencodeBash(opencodeBash, "sudo bkit decisions apply --by=owner")).toBe("deny");
+  // bkit's own Claude ask rows keep the shape `bkit check` leaves out of the repo's ask rules
+  for (const row of rowsOf(claude.ask)) {
+    expect(row, `own ask row ${row}`).toMatch(
+      /^Bash\(\*decisions apply (?:\* )?--by[= ]owner(?: \*)?\)$/,
+    );
+  }
   expect(perms.verifyShellPermissionParity()).toEqual([]);
 });
 
@@ -953,3 +962,17 @@ it("writes a prompt prefix rule for Codex and an ask glob for OpenCode for decis
   }
   expect(evaluateOpencodeBash(opencodeBash, "git push --force origin dev")).toBe("deny");
 });
+
+describe("shell-permissions — OpenCode --by=owner ask globs against deny globs", () => {
+  it("the rendered OpenCode config denies sudo bkit decisions apply --by=owner", async () => {
+    const perms = await loadShellPerms();
+    const opencodeBash = perms.buildOpencodeShellPermissions();
+
+    expect(evaluateOpencodeBash(opencodeBash, "sudo bkit decisions apply --by=owner")).toBe("deny");
+    expect(
+      evaluateOpencodeBash(opencodeBash, "sudo bkit decisions apply --by owner --file=d.md"),
+    ).toBe("deny");
+    expect(evaluateOpencodeBash(opencodeBash, "bkit decisions apply --by=owner")).toBe("ask");
+    expect(perms.verifyShellPermissionParity()).toEqual([]);
+  });
+});
diff --git a/.bkit/core/engine/install/shell-permissions.ts b/.bkit/core/engine/install/shell-permissions.ts
index 096ecc83f..37e277846 100644
--- a/.bkit/core/engine/install/shell-permissions.ts
+++ b/.bkit/core/engine/install/shell-permissions.ts
@@ -448,18 +448,19 @@ const OPENCODE_BASE_BASH_KEYS = new Set(["*"]);
 
 /**
  * Generate the OpenCode `permission.bash` map in deterministic last-match-wins order:
- * the caller's base keys (when supplied), then the hard-deny globs, then the ask-tier globs.
+ * the caller's base keys (when supplied), then the ask-tier globs, then the hard-deny globs.
  */
 export function buildOpencodeShellPermissions(
   base?: Record<string, ShellEffect>,
 ): Record<string, ShellEffect> {
   const out: Record<string, ShellEffect> = base ? { ...base } : {};
-  for (const row of opencodeRowEntries()) {
-    for (const glob of row.entries) out[glob] = "deny";
-  }
+  // OpenCode resolves a command by the last matching glob, so the ask globs come first and every deny glob wins over them.
   for (const row of opencodeAskRowEntries()) {
     for (const glob of row.entries) out[glob] = "ask";
   }
+  for (const row of opencodeRowEntries()) {
+    for (const glob of row.entries) out[glob] = "deny";
+  }
   return out;
 }
 
diff --git a/.bkit/friction.jsonl b/.bkit/friction.jsonl
index ebe424b55..333cda633 100644
--- a/.bkit/friction.jsonl
+++ b/.bkit/friction.jsonl
@@ -205,3 +205,7 @@
 {"schema":3,"ts":1797593208562,"kind":"friction","key":"steps-finish/build-plan-tasks","repo":"cbartens/bkit","bkit":{"version":"6.2.0"},"by":{"workflow":"build","step":"build-plan-tasks"},"category":"agent-rework","scope":"bkit-repo","severity":"LOW","summary":"a code step edited a planned test case","description":"`bkit steps finish` refused build-plan-tasks with exit 11: `.bkit/core/engine/install/project-docs.test.ts` \"keeps conflicting boundaries and anchor collisions for owner resolution\", `.bkit/core/engine/install/project-docs.test.ts` \"area migration dry run and completed rerun write nothing\" changed after the group's red; the step reruns.","source":"orchestrator","status":"OPEN","run":{"parentSha":"77dc390db816f8539a6fbfd028801057b45d2491"},"recurrenceCount":9,"lastConfirmed":1797593208562}
 {"schema":3,"ts":1797593366178,"kind":"friction","key":"steps-finish-generate/build-plan-tasks","repo":"cbartens/bkit","bkit":{"version":"6.2.0"},"by":{"workflow":"build","step":"build-plan-tasks"},"category":"agent-rework","scope":"bkit-repo","severity":"LOW","summary":"bkit:generate failed at a code step's finish","description":"`bkit steps finish` ran the repo's `bkit:generate` for build-plan-tasks and it exited 1; the step landed and the generated output may be stale.","source":"orchestrator","status":"OPEN","run":{"parentSha":"45399c5e80d5971b983db416428e01b385a36ffe"},"recurrenceCount":22,"lastConfirmed":1797593366178}
 {"schema":3,"ts":1797640423869,"kind":"friction","key":"owner-pause/build.decision","repo":"cbartens/bkit","bkit":{"version":"6.2.0"},"by":{"workflow":"build","step":"owner-pause"},"category":"human-confirm","scope":"bkit-repo","severity":"LOW","summary":"build paused for the owner at build.decision","description":"The build workflow stopped and asked the owner (`owner-pause` at build.decision).","source":"orchestrator","status":"OPEN","run":{"parentSha":"1f40a58cce0ee871dd4265ed0c615173053f6a19"},"recurrenceCount":26,"lastConfirmed":1797640423869}
+{"schema":3,"ts":1797723388072,"kind":"friction","key":"steps-finish-generate/build-plan-tasks","repo":"cbartens/bkit","bkit":{"version":"6.2.0"},"by":{"workflow":"build","step":"build-plan-tasks"},"category":"agent-rework","scope":"bkit-repo","severity":"LOW","summary":"bkit:generate failed at a code step's finish","description":"`bkit steps finish` ran the repo's `bkit:generate` for build-plan-tasks and it exited 1; the step landed and the generated output may be stale.","source":"orchestrator","status":"OPEN","run":{"parentSha":"45399c5e80d5971b983db416428e01b385a36ffe"},"recurrenceCount":23,"lastConfirmed":1797723388072}
+{"schema":3,"ts":1797723388419,"kind":"friction","key":"steps-finish/build-plan-tasks","repo":"cbartens/bkit","bkit":{"version":"6.2.0"},"by":{"workflow":"build","step":"build-plan-tasks"},"category":"agent-rework","scope":"bkit-repo","severity":"LOW","summary":"a code step edited a planned test case","description":"`bkit steps finish` refused build-plan-tasks with exit 11: `.bkit/core/engine/install/project-docs.test.ts` \"keeps conflicting boundaries and anchor collisions for owner resolution\", `.bkit/core/engine/install/project-docs.test.ts` \"area migration dry run and completed rerun write nothing\" changed after the group's red; the step reruns.","source":"orchestrator","status":"OPEN","run":{"parentSha":"77dc390db816f8539a6fbfd028801057b45d2491"},"recurrenceCount":10,"lastConfirmed":1797723388419}
+{"schema":3,"ts":1797725349300,"kind":"friction","key":"steps-finish-generate/build-plan-tasks","repo":"cbartens/bkit","bkit":{"version":"6.2.0"},"by":{"workflow":"build","step":"build-plan-tasks"},"category":"agent-rework","scope":"bkit-repo","severity":"LOW","summary":"bkit:generate failed at a code step's finish","description":"`bkit steps finish` ran the repo's `bkit:generate` for build-plan-tasks and it exited 1; the step landed and the generated output may be stale.","source":"orchestrator","status":"OPEN","run":{"parentSha":"45399c5e80d5971b983db416428e01b385a36ffe"},"recurrenceCount":24,"lastConfirmed":1797725349300}
+{"schema":3,"ts":1797729582167,"kind":"friction","key":"steps-finish-generate/build-plan-gaps-remediate","repo":"cbartens/bkit","bkit":{"version":"6.2.0"},"by":{"workflow":"build","step":"build-plan-gaps-remediate"},"category":"agent-rework","scope":"bkit-repo","severity":"LOW","summary":"bkit:generate failed at a code step's finish","description":"`bkit steps finish` ran the repo's `bkit:generate` for build-plan-gaps-remediate and it exited 1; the step landed and the generated output may be stale.","source":"orchestrator","status":"OPEN","run":{"parentSha":"2b536da6d7290befc349a0d87a54cbf207bed7b0"},"recurrenceCount":13,"lastConfirmed":1797729582167}
diff --git a/.bkit/instructions.md b/.bkit/instructions.md
index 15c1f98f6..0e6116ccb 100644
--- a/.bkit/instructions.md
+++ b/.bkit/instructions.md
@@ -10419,6 +10419,14 @@ WebSearch
   "webfetch": "allow",
   "bash": {
     "*": "allow",
+    "*decisions apply --by=owner": "ask",
+    "*decisions apply --by=owner *": "ask",
+    "*decisions apply * --by=owner": "ask",
+    "*decisions apply * --by=owner *": "ask",
+    "*decisions apply --by owner": "ask",
+    "*decisions apply --by owner *": "ask",
+    "*decisions apply * --by owner": "ask",
+    "*decisions apply * --by owner *": "ask",
     "git push --force*": "deny",
     "git push *--force*": "deny",
     "git push --force-with-lease*": "deny",
@@ -10512,15 +10520,7 @@ WebSearch
     "git -* stash drop*": "deny",
     "git stash clear": "deny",
     "git stash clear *": "deny",
-    "git -* stash clear*": "deny",
-    "*decisions apply --by=owner": "ask",
-    "*decisions apply --by=owner *": "ask",
-    "*decisions apply * --by=owner": "ask",
-    "*decisions apply * --by=owner *": "ask",
-    "*decisions apply --by owner": "ask",
-    "*decisions apply --by owner *": "ask",
-    "*decisions apply * --by owner": "ask",
-    "*decisions apply * --by owner *": "ask"
+    "git -* stash clear*": "deny"
   }
 }
 ```
diff --git a/.bkit/providers.md b/.bkit/providers.md
index 1ab2f713a..8cdb9d887 100644
--- a/.bkit/providers.md
+++ b/.bkit/providers.md
@@ -314,8 +314,8 @@ Per-action gates on all five hosts, subagents included, enforced by each host's
 <!-- prettier-ignore -->
 | Guard | Trigger | Effect | Enforcement |
 | --- | --- | --- | --- |
-| Destructive commands | Shell | deny: force-push (`--force-with-lease` included), `rm -rf` / `rm -fr` on `/`, `~`, `$HOME` or `${HOME}` (bare, `/`, `/*`; the hooks also catch `-Rf`, `-r -f`, `//` and `/.`), `chmod -R 777 /` (the hooks: any world-writable mode, `0777`, `a+rwx`, `o+w`); hard deny (every time, on every host): skipping git hooks (`--no-verify`, `git commit -n`, a `HUSKY=0` prefix on the git command, or `core.hooksPath` set through `git -c`, `--config-env=` or `git config`), any force push (`--force-with-lease` included), `sudo` / `doas`, package publish, `gh repo delete`, `rm -rf` on `/` or `~`, a private key or a `.env` file or its values sent off the machine, the value of a secret-named variable (`$NAME` or `${NAME}` where NAME ends in `_TOKEN`, `_KEY`, `_SECRET`, `_PASSWORD` or `_PAT`) sent by `curl` / `wget` to a host off the network allowlist or to a host the guard cannot read (`localhost`, `*.localhost` and `127.x.x.x` are this machine and keep the network tier), edits that weaken the guard or the manager, and a `git reset --hard`, `git clean`, whole-tree or file `git checkout` / `git restore`, forced `git checkout` / `git switch` or forced branch delete (`-D`, `-d -f`, `--delete --force`) that would lose work for good (decided by a `git status` check in the tree the command acts on, which `git -C`, `--work-tree` and the `git worktree remove` path name; an unknown state or target counts as at risk), and a shell write (numbered-descriptor redirects such as `2> file` included) to a ledger file or to a live hook or permission file (`.claude/settings.json`, `.claude/hooks/*`, `.codex/hooks.json`, `.codex/rules/*`, `.agents/plugins/*/hooks.json`), checked before the production and refused-once tiers, so such a write chained after one of those commands is a hard deny too; production: a push or merge to `main`, a remote-only push (`git push origin`), `HEAD`, `@`, wildcard or empty refspecs, `--follow-tags`, release tags, `gh release create` / `gh release delete`; refused once: recoverable changes (main-checkout branch switch, `git stash push`, plain `git reset`, `git restore` and `git clean`, `git rebase -i`, `git filter-branch`, other pushes, `brew install`, `gh pr close`, `bkit tests jump`); allowed: a feature-worktree cleanup with nothing to lose, `git stash list` / `show`, a code-free `bkit` `[skip ci]` commit | `classifyShell` in the `bkit-guardrails` hook on all five hosts (a plugin on OpenCode), on the parsed command: wrappers (`env -u FOO`, `timeout 30`, `nice -n 5`, `doas`, `setsid`, `busybox`) do not hide the program, and words only inside quotes are not refused. Hard deny → refused every time on all five. Refused once → the first call is denied with the reason, and the identical retry (host, working directory and command) by the same agent runs on all five: Claude Code keys the hold on the session id plus the agent id, Codex and Cursor on the session because their payloads carry no agent id, and Antigravity and OpenCode give each subagent its own conversation or session; each retry goes into the owner-only log `<git-common-dir>/bkit-outbox/guard/retries.jsonl` and the active bkit-manage run's `inbox.jsonl`, never into a tracked file (`bkit guard retries` rolls them up into one count-only `friction` row per rule). Production → the one ask, only in a direct chat on a host that can show a prompt (Claude Code and Cursor: `ask`); a hard deny inside a `/bkit-*` workflow, in a bkit-manage run, and on Codex, OpenCode and Antigravity. A consumer's own ask and deny rules live in the host's permission files (`.claude/settings.local.json`, `.codex/rules/*.rules`, repo-root `opencode.json`, `.cursor/cli.json`); `bkit upgrade` leaves them in place, and `bkit check` reports their ask rows as an advisory. Install and upgrade also write the hard-deny rows that each host's rule syntax can state into that host's own deny list: `Bash(...)` globs in `.claude/settings.json`, `permission.bash` entries in `.opencode/opencode.json`, `prefix_rule` entries in `.codex/rules/bkit.rules` and `Shell(...)` entries in `.cursor/cli.json`, generated from `SHELL_DENY_TABLE` plus the always-denied `git stash drop` / `clear` row of `SHELL_TIER_TABLE`; the only ask rows they write are the owner-answer rows (Owner answers row); the hook covers the rest (§ Permissions / auto-approve, `Shell / destructive` row) |
-| Owner answers | Shell: `bkit decisions apply --by=owner` (or `--by owner`), with the program written as `bkit`, a path, `cli.js` or a shell variable the guard cannot read (`"$B"`, `"$(which bkit)"`) | Claude Code and Cursor: the hook asks on every call, in a direct chat, a workflow and a bkit-manage run. Codex, OpenCode and Antigravity: allowed outside a bkit-manage run, a hard deny inside one (the owner answers from a terminal) unless the verification record below gives the host `host rule` | Claude Code: hook plus eight generated `permissions.ask` rows (`Bash(*decisions apply --by=owner)` and the other shapes), which also match a path or `"$B"` program word. OpenCode: hook plus the same eight globs as `"ask"` in `permission.bash`, written after the deny globs. Codex: hook plus two flag-first `prefix_rule` entries with `decision = "prompt"` in `.codex/rules/bkit.rules`; a prefix rule matches from the first word, so a path or `"$B"` call, or a flag after other flags, gets no Codex prompt. Cursor: hook only (no project-level ask rule is confirmed for `.cursor/cli.json`). Antigravity: hook only |
+| Destructive commands | Shell | deny: force-push (`--force-with-lease` included), `rm -rf` / `rm -fr` on `/`, `~`, `$HOME` or `${HOME}` (bare, `/`, `/*`; the hooks also catch `-Rf`, `-r -f`, `//` and `/.`), `chmod -R 777 /` (the hooks: any world-writable mode, `0777`, `a+rwx`, `o+w`); hard deny (every time, on every host): skipping git hooks (`--no-verify`, `git commit -n`, a `HUSKY=0` prefix on the git command, or `core.hooksPath` set through `git -c`, `--config-env=` or `git config`), any force push (`--force-with-lease` included), `sudo` / `doas`, package publish, `gh repo delete`, `rm -rf` on `/` or `~`, a private key or a `.env` file or its values sent off the machine, the value of a secret-named variable (`$NAME` or `${NAME}` where NAME ends in `_TOKEN`, `_KEY`, `_SECRET`, `_PASSWORD` or `_PAT`) sent by `curl` / `wget` to a host off the network allowlist or to a host the guard cannot read (`localhost`, `*.localhost` and `127.x.x.x` are this machine and keep the network tier), edits that weaken the guard or the manager, and a `git reset --hard`, `git clean`, whole-tree or file `git checkout` / `git restore`, forced `git checkout` / `git switch` or forced branch delete (`-D`, `-d -f`, `--delete --force`) that would lose work for good (decided by a `git status` check in the tree the command acts on, which `git -C`, `--work-tree` and the `git worktree remove` path name; an unknown state or target counts as at risk), and a shell write (numbered-descriptor redirects such as `2> file` included) to a ledger file or to a live hook or permission file (`.claude/settings.json`, `.claude/hooks/*`, `.codex/hooks.json`, `.codex/rules/*`, `.agents/plugins/*/hooks.json`), checked before the production and refused-once tiers, so such a write chained after one of those commands is a hard deny too; production: a push or merge to `main`, a remote-only push (`git push origin`), `HEAD`, `@`, wildcard or empty refspecs, `--follow-tags`, release tags, `gh release create` / `gh release delete`; refused once: recoverable changes (main-checkout branch switch, `git stash push`, plain `git reset`, `git restore` and `git clean`, `git rebase -i`, `git filter-branch`, other pushes, `brew install`, `gh pr close`, `bkit tests jump`); allowed: a feature-worktree cleanup with nothing to lose, `git stash list` / `show`, a code-free `bkit` `[skip ci]` commit | `classifyShell` in the `bkit-guardrails` hook on all five hosts (a plugin on OpenCode), on the parsed command: wrappers (`env -u FOO`, `timeout 30`, `nice -n 5`, `doas`, `setsid`, `busybox`) do not hide the program, and words only inside quotes are not refused. Hard deny → refused every time on all five. Refused once → the first call is denied with the reason, and the identical retry (host, working directory and command) by the same agent runs on all five: Claude Code keys the hold on the session id plus the agent id, Codex and Cursor on the session because their payloads carry no agent id, and Antigravity and OpenCode give each subagent its own conversation or session; each retry goes into the owner-only log `<git-common-dir>/bkit-outbox/guard/retries.jsonl` and the active bkit-manage run's `inbox.jsonl`, never into a tracked file (`bkit guard retries` rolls them up into one count-only `friction` row per rule). Production → the one ask, only in a direct chat on a host that can show a prompt (Claude Code and Cursor: `ask`); a hard deny inside a `/bkit-*` workflow, in a bkit-manage run, and on Codex, OpenCode and Antigravity. A consumer's own ask and deny rules live in the host's permission files (`.claude/settings.local.json`, `.codex/rules/*.rules`, repo-root `opencode.json`, `.cursor/cli.json`); `bkit upgrade` leaves them in place, and `bkit check` reports their ask rows as an advisory (bkit's own `--by=owner` rows in `.codex/rules/bkit.rules` and `.cursor/cli.json` are not reported). Install and upgrade also write the hard-deny rows that each host's rule syntax can state into that host's own deny list: `Bash(...)` globs in `.claude/settings.json`, `permission.bash` entries in `.opencode/opencode.json`, `prefix_rule` entries in `.codex/rules/bkit.rules` and `Shell(...)` entries in `.cursor/cli.json`, generated from `SHELL_DENY_TABLE` plus the always-denied `git stash drop` / `clear` row of `SHELL_TIER_TABLE`; the only ask rows they write are the owner-answer rows (Owner answers row); the hook covers the rest (§ Permissions / auto-approve, `Shell / destructive` row) |
+| Owner answers | Shell: `bkit decisions apply --by=owner` (or `--by owner`), with the program written as `bkit`, a path, `cli.js` or a shell variable the guard cannot read (`"$B"`, `"$(which bkit)"`) | Claude Code and Cursor: the hook asks on every call, in a direct chat, a workflow and a bkit-manage run. Codex, OpenCode and Antigravity: allowed outside a bkit-manage run, a hard deny inside one (the owner answers from a terminal) unless the verification record below gives the host `host rule` | Claude Code: hook plus eight generated `permissions.ask` rows (`Bash(*decisions apply --by=owner)` and the other shapes), which also match a path or `"$B"` program word. OpenCode: hook plus the same eight globs as `"ask"` in `permission.bash`, written before the deny globs so every deny glob wins under last-match order. Codex: hook plus two flag-first `prefix_rule` entries with `decision = "prompt"` in `.codex/rules/bkit.rules`; a prefix rule matches from the first word, so a path or `"$B"` call, or a flag after other flags, gets no Codex prompt. Cursor: hook only (no project-level ask rule is confirmed for `.cursor/cli.json`). Antigravity: hook only |
 | Secret files | Read tool; shell reads on all five hosts | Read tool: deny a private-key file (Claude and OpenCode: `*.pem` / `*.p12` / `id_rsa`; Antigravity and Cursor: the key files of § Permissions / auto-approve, shell row), refuse `.env` / `.env.*` once. Shell read (`shellSecretRead` in `classifyShell`): refused once on Claude, Antigravity, Cursor and OpenCode, and the identical retry runs; on every host a command that prints or sends a private key's content is denied on every call (hard deny, `privateKeyContentRead`; not verified on a real Codex host); an `.env` read, and a command that names a key file through a program that does not read it (`git rm`, `git add`, `git commit -m`), are refused once on every host, Codex included, and the identical retry runs; `ls` / `stat` / `rm` / `mv` naming a key file pass | No `Bash(...)` or `permission.bash` globs on Claude or OpenCode (§ Permissions / auto-approve); parsed shell secret reads go through `bkit-guardrails` on all five hosts |
 | Network | `curl` / `wget`, fetch tool | refused once unless host in allowlist (§ Network allowlist); a call that carries a secret-named variable is a hard deny instead (Destructive commands row) | Refused once on every host (`fetch` in `classifyShell`); the identical retry runs |
 | Shell-as-edit-channel | A known writer (`sed -i`, `tee`, `cp` / `mv`, `prettier --write`, … — § GateGuard), redirect into a source file; script runners stay silent; targets under the repo-root `tmp/` or in a system temp folder get nothing; any other path outside the repository keeps the advisory | Advisory: edit skips pre-edit gates | All five; OpenCode and Antigravity hold the first call once with the advisory, and the identical retry runs |
diff --git a/.bkit/version b/.bkit/version
index 3420e3eb5..4263f43b6 100644
--- a/.bkit/version
+++ b/.bkit/version
@@ -10,7 +10,7 @@
     ".gitignore": "2c4a19452facc24a18bc4da932121b0b82dfe7b0cbb5dd46c64283f68e8ebfea",
     ".mcp.json": "65b29f1bb28dd6296d1dc8ea34aca4826d9ca072d7cef9d2971a7045280505d9",
     ".bkit/.env.example": "a08d37924bd91bf8b9dc573b413d8e3c789c160a7c42523368159ff36ae7c9d2",
-    ".opencode/opencode.json": "6830c625b949a695eec86dbe0a8eadc15d6d812fe3e37f09cba134488a65e701",
+    ".opencode/opencode.json": "fa919e8eec1c665f7a1df67be083c44514045de252d3edb224d6a435ed3f49e8",
     ".claude/commands/bkit-auto.md": "809134d6e1f81267311ee98f70ce0806694754ff29bebd201c231503abdd5926",
     ".claude/commands/bkit-build.md": "788f166f2355b42c2c9f699cb1a57cfc8a44e789532fa9c1056627f2ca8febfa",
     ".claude/commands/bkit-debug.md": "b1accbf98c781e972bc589e7a471424ffa593c628bdbe2cbeeaf1f1abbbc9c88",
@@ -208,7 +208,7 @@
     ".bkit/comparison.md": "b4592c68b02e3071c12f11f6079c6a9aa0122a0decf027c3d5f769c0197d8f5f",
     ".bkit/install.md": "40e27ea41e0847f0e3f8e4725e76f7b15a0d83c51ce3911846c85b12b306000e",
     ".bkit/jsonl.md": "8237330748c04c0b5398c4adb64970cd5e61f62dacd2b934561ba8ea61e43520",
-    ".bkit/providers.md": "67a6184a373b59bc2a215ff4b9bdac5daa7f3926e1ef602c70b7ce3d5c5650b9",
+    ".bkit/providers.md": "34ed81e3a41167ea3312c82b0ab573ca07dcdfe33148b203bd6a391824d49e2a",
     ".bkit/prompts.md": "108c15cf657baa4f62959b9e2353233146f9981d78cc08b2675f043f86f1e024",
     ".bkit/trackers.md": "92e42a80742345388d0b9510e4520f44562eba1e77e715c45eacb5bfab1684a2",
     ".bkit/workflows.md": "045c8c846150b4c814fa36c058c0757332d0275c50b8008732a43e5274c8e231",
diff --git a/.opencode/opencode.json b/.opencode/opencode.json
index 9633b43f5..90037fba1 100644
--- a/.opencode/opencode.json
+++ b/.opencode/opencode.json
@@ -16,6 +16,14 @@
     "webfetch": "allow",
     "bash": {
       "*": "allow",
+      "*decisions apply --by=owner": "ask",
+      "*decisions apply --by=owner *": "ask",
+      "*decisions apply * --by=owner": "ask",
+      "*decisions apply * --by=owner *": "ask",
+      "*decisions apply --by owner": "ask",
+      "*decisions apply --by owner *": "ask",
+      "*decisions apply * --by owner": "ask",
+      "*decisions apply * --by owner *": "ask",
       "git push --force*": "deny",
       "git push *--force*": "deny",
       "git push --force-with-lease*": "deny",
@@ -110,14 +118,6 @@
       "git stash clear": "deny",
       "git stash clear *": "deny",
       "git -* stash clear*": "deny",
-      "*decisions apply --by=owner": "ask",
-      "*decisions apply --by=owner *": "ask",
-      "*decisions apply * --by=owner": "ask",
-      "*decisions apply * --by=owner *": "ask",
-      "*decisions apply --by owner": "ask",
-      "*decisions apply --by owner *": "ask",
-      "*decisions apply * --by owner": "ask",
-      "*decisions apply * --by owner *": "ask",
       "pnpm bkit:text:ceiling raise*": "deny"
     },
     "github_*": "allow",
diff --git a/DETAILS.md b/DETAILS.md
index 7a8097355..e7ee80aa5 100644
--- a/DETAILS.md
+++ b/DETAILS.md
@@ -350,7 +350,7 @@ flowchart LR
     n_bkit_core_engine_checks["checks<br/>364 symbols · 19 files"]
     n_bkit_core_engine_cli["cli<br/>33 symbols · 1 files"]
     n_bkit_core_engine_commands["commands<br/>2757 symbols · 65 files"]
-    n_bkit_core_engine_install["install<br/>522 symbols · 22 files"]
+    n_bkit_core_engine_install["install<br/>530 symbols · 22 files"]
     n_bkit_core_engine_ledgers["ledgers<br/>298 symbols · 6 files"]
     n_bkit_core_engine_render["render<br/>73 symbols · 4 files"]
     n_bkit_core_engine_shared["shared<br/>315 symbols · 14 files<br/>1 open finding"]
diff --git a/dist/checks/after/host-permissions.js b/dist/checks/after/host-permissions.js
index 280b01be8..1cd5bc74e 100644
--- a/dist/checks/after/host-permissions.js
+++ b/dist/checks/after/host-permissions.js
@@ -162,6 +162,10 @@ function codexPromptCalls(text) {
     }
     return out;
 }
+/** A Codex prompt rule `bkit install` writes for `--by=owner`, in either flag spelling. */
+const BKIT_OWNER_CODEX_RULE = /\bpattern\s*=\s*\[\s*"bkit",\s*"decisions",\s*"apply",\s*(?:"--by=owner"|"--by",\s*"owner")\s*\]/;
+/** A `permissions.ask` row `bkit install` writes for `--by=owner`, in either flag spelling. */
+const BKIT_OWNER_ASK_ROW = /^Bash\(\*decisions apply (?:\* )?--by[= ]owner(?: \*)?\)$/;
 /** Repo-relative `.codex/rules/*.rules` files, sorted. */
 function codexRuleFiles(cwd) {
     const dir = path.join(cwd, LOCAL_CODEX_RULES);
@@ -182,7 +186,7 @@ function localJsonAsks(cwd, file) {
 /**
  * The ask rows in each repo-local host file, keyed by repo-relative path in a fixed order:
  * `.claude/settings.local.json`, every `.codex/rules/*.rules`, `opencode.json`, `.cursor/cli.json`.
- * A file without ask rows is left out. Reads only.
+ * bkit's own `--by=owner` rows (Codex rules, Cursor) are left out, and a file without other ask rows is left out. Reads only.
  */
 function readLocalAsks(cwd) {
     const byFile = new Map();
@@ -193,10 +197,12 @@ function readLocalAsks(cwd) {
     add(LOCAL_CLAUDE, localJsonAsks(cwd, LOCAL_CLAUDE));
     for (const file of codexRuleFiles(cwd)) {
         const text = readText(path.join(cwd, file));
-        add(file, text === null ? [] : codexPromptCalls(text));
+        add(file, text === null
+            ? []
+            : codexPromptCalls(text).filter((call) => !BKIT_OWNER_CODEX_RULE.test(call)));
     }
     add(LOCAL_OPENCODE, localJsonAsks(cwd, LOCAL_OPENCODE));
-    add(LOCAL_CURSOR, localJsonAsks(cwd, LOCAL_CURSOR));
+    add(LOCAL_CURSOR, localJsonAsks(cwd, LOCAL_CURSOR).filter((row) => !BKIT_OWNER_ASK_ROW.test(row)));
     return byFile;
 }
 function askFinding(id, where, entries, local) {
diff --git a/dist/install/shell-permissions.js b/dist/install/shell-permissions.js
index 3d4112be8..2992d0f58 100644
--- a/dist/install/shell-permissions.js
+++ b/dist/install/shell-permissions.js
@@ -280,18 +280,19 @@ function appendOpencodeDenyEntries(out, rule) {
 const OPENCODE_BASE_BASH_KEYS = new Set(["*"]);
 /**
  * Generate the OpenCode `permission.bash` map in deterministic last-match-wins order:
- * the caller's base keys (when supplied), then the hard-deny globs, then the ask-tier globs.
+ * the caller's base keys (when supplied), then the ask-tier globs, then the hard-deny globs.
  */
 export function buildOpencodeShellPermissions(base) {
     const out = base ? { ...base } : {};
-    for (const row of opencodeRowEntries()) {
-        for (const glob of row.entries)
-            out[glob] = "deny";
-    }
+    // OpenCode resolves a command by the last matching glob, so the ask globs come first and every deny glob wins over them.
     for (const row of opencodeAskRowEntries()) {
         for (const glob of row.entries)
             out[glob] = "ask";
     }
+    for (const row of opencodeRowEntries()) {
+        for (const glob of row.entries)
+            out[glob] = "deny";
+    }
     return out;
 }
 function opencodeAskRowEntries() {
diff --git a/docs/capabilities.md b/docs/capabilities.md
index 1279b4959..4de2e02da 100644
--- a/docs/capabilities.md
+++ b/docs/capabilities.md
@@ -128,7 +128,7 @@ flowchart LR
     n_bkit_core_engine_checks["checks<br/>364 symbols · 19 files"]
     n_bkit_core_engine_cli["cli<br/>33 symbols · 1 files"]
     n_bkit_core_engine_commands["commands<br/>2757 symbols · 65 files"]
-    n_bkit_core_engine_install["install<br/>522 symbols · 22 files"]
+    n_bkit_core_engine_install["install<br/>530 symbols · 22 files"]
     n_bkit_core_engine_ledgers["ledgers<br/>298 symbols · 6 files"]
     n_bkit_core_engine_render["render<br/>73 symbols · 4 files"]
     n_bkit_core_engine_shared["shared<br/>315 symbols · 14 files<br/>1 open finding"]
@@ -334,7 +334,7 @@ flowchart LR
       end
       n_bkit_core_engine_install_network_allowlist["network-allowlist<br/>6 symbols · 1 files"]
       n_bkit_core_engine_install_project_docs["project-docs<br/>68 symbols · 1 files"]
-      n_bkit_core_engine_install_shell_permissions["shell-permissions<br/>75 symbols · 1 files"]
+      n_bkit_core_engine_install_shell_permissions["shell-permissions<br/>83 symbols · 1 files"]
       n_bkit_core_engine_install_template_copies["template-copies<br/>18 symbols · 1 files"]
     end
     subgraph gn_bkit_core_engine_ledgers[".bkit/core/engine/ledgers"]
