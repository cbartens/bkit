diff --git a/.agents/plugins/bkit/hooks/bkit-guardrails.cjs b/.agents/plugins/bkit/hooks/bkit-guardrails.cjs
index 68a747732..927741949 100644
--- a/.agents/plugins/bkit/hooks/bkit-guardrails.cjs
+++ b/.agents/plugins/bkit/hooks/bkit-guardrails.cjs
@@ -4143,13 +4143,22 @@ const OWNER_STANDARD_FORM =
  * Whether the trimmed command `text` (parsed as `cmds`) is the standard owner answer for the
  * bkit CLI at `bkit`: the owner answer alone, or after one `cd`.
  */
-function isStandardOwnerAnswer(text, cmds, bkit) {
-  const m = OWNER_STANDARD_FORM.exec(text);
-  if (!m || m[1] !== bkit) return false;
+function isStandardOwnerAnswer(text, cmds, bkit, host) {
+  const m =
+    host === "codex"
+      ? /^(?:cd[ \t]+[^;&|<>`$()\n]+?[ \t]+&&[ \t]+)?npx[ \t]+bkit[ \t]+decisions[ \t]+apply[ \t]+--by=owner(?=[ \t]|$)/.exec(
+          text,
+        )
+      : OWNER_STANDARD_FORM.exec(text);
+  if (!m || (host !== "codex" && m[1] !== bkit)) return false;
   const answer = cmds[cmds.length - 1];
   const lead = cmds.slice(0, -1);
   if (lead.length > 1 || lead.some((x) => x.program !== "cd")) return false;
-  return Boolean(answer) && answer.words[0] === bkit && answer.prefix.length === 0;
+  return (
+    Boolean(answer) &&
+    answer.words[0] === (host === "codex" ? "npx" : bkit) &&
+    answer.prefix.length === 0
+  );
 }
 
 /** A word that holds no shell syntax, so it needs no quotes. */
@@ -4165,7 +4174,7 @@ function shellWord(word) {
  * The standard form of the owner answer in `cmds` for the bkit CLI at `bkit`: the path in double
  * quotes, `decisions apply --by=owner`, then the command's other flags in their order.
  */
-function ownerRetry(rule, cmds, bkit) {
+function ownerRetry(rule, cmds, bkit, host) {
   const c = cmds.find((x) => tierRuleHits(rule, x, null, [], null, undefined));
   const head = c ? ownerAnswerHead(rule, c) : -1;
   const rest = head < 0 ? [] : c.words.slice(head + 1 + rule.subwords.length);
@@ -4173,7 +4182,7 @@ function ownerRetry(rule, cmds, bkit) {
     (w, i) => w !== rule.flag && !w.startsWith(`${rule.flag}=`) && rest[i - 1] !== rule.flag,
   );
   return [
-    `"${bkit}" ${rule.subwords.join(" ")} ${rule.flag}=${rule.value}`,
+    `${host === "codex" ? "npx bkit" : `"${bkit}"`} ${rule.subwords.join(" ")} ${rule.flag}=${rule.value}`,
     ...flags.map(shellWord),
   ].join(" ");
 }
@@ -4258,11 +4267,11 @@ function classifyShell(c, host, ctx) {
       });
     }
     const bkit = ownerBkitPath(ctx);
-    if (!isStandardOwnerAnswer(String(c).trim(), cmds, bkit)) {
+    if (!isStandardOwnerAnswer(String(c).trim(), cmds, bkit, host)) {
       return hardVerdict({
         id: ownerApply.id,
         what: `${ownerApply.what} not in the standard form`,
-        fix: `Run the owner answer in the standard form, as a call of its own: ${ownerRetry(ownerApply, cmds, bkit)}`,
+        fix: `Run the owner answer in the standard form, as a call of its own: ${ownerRetry(ownerApply, cmds, bkit, host)}`,
       });
     }
   }
diff --git a/.bkit/core/.bkit/providers.md b/.bkit/core/.bkit/providers.md
index a871cae9a..633b37888 100644
--- a/.bkit/core/.bkit/providers.md
+++ b/.bkit/core/.bkit/providers.md
@@ -320,7 +320,7 @@ This section is an overview only. The per-host encoding is in § Hooks and § Pe

<!-- prettier-ignore -->
 | Guard | Trigger | Effect | Enforcement |
 | --- | --- | --- | --- |
 | Destructive commands | Shell | deny: force-push (`--force-with-lease` included), `rm -rf` / `rm -fr` on `/`, `~`, `$HOME` or `${HOME}` (bare, `/`, `/*`; the hooks also catch `-Rf`, `-r -f`, `//` and `/.`), `chmod -R 777 /` (the hooks: any world-writable mode, `0777`, `a+rwx`, `o+w`); hard deny (every time, on every host): skipping git hooks (`--no-verify`, `git commit -n`, a `HUSKY=0` prefix on the git command, or `core.hooksPath` set through `git -c`, `--config-env=` or `git config`), any force push (`--force-with-lease` included), `sudo` / `doas`, package publish, `gh repo delete`, `rm -rf` on `/` or `~`, a private key or a `.env` file or its values sent off the machine, the value of a secret-named variable (`$NAME` or `${NAME}` where NAME ends in `_TOKEN`, `_KEY`, `_SECRET`, `_PASSWORD` or `_PAT`) sent by `curl` / `wget` to a host off the network allowlist or to a host the guard cannot read (`localhost`, `*.localhost` and `127.x.x.x` are this machine and keep the network tier), edits that weaken the guard or the manager, and a `git reset --hard`, `git clean`, whole-tree or file `git checkout` / `git restore`, forced `git checkout` / `git switch` or forced branch delete (`-D`, `-d -f`, `--delete --force`) that would lose work for good (decided by a `git status` check in the tree the command acts on, which `git -C`, `--work-tree` and the `git worktree remove` path name; an unknown state or target counts as at risk), and a shell write (numbered-descriptor redirects such as `2> file` included) to a ledger file or to a live hook or permission file (`.claude/settings.json`, `.claude/hooks/*`, `.codex/hooks.json`, `.codex/rules/*`, `.agents/plugins/*/hooks.json`), checked before the production and refused-once tiers, so such a write chained after one of those commands is a hard deny too; production: a push or merge to `main`, a remote-only push (`git push origin`), `HEAD`, `@`, wildcard or empty refspecs, `--follow-tags`, release tags, `gh release create` / `gh release delete`; refused once: recoverable changes (main-checkout branch switch, `git stash push`, plain `git reset`, `git restore` and `git clean`, `git rebase -i`, `git filter-branch`, other pushes, `brew install`, `gh pr close`, `bkit tests jump`); allowed: a feature-worktree cleanup with nothing to lose, `git stash list` / `show`, a code-free `bkit` `[skip ci]` commit | `classifyShell` in the `bkit-guardrails` hook on all five hosts (a plugin on OpenCode), on the parsed command: wrappers (`env -u FOO`, `timeout 30`, `nice -n 5`, `doas`, `setsid`, `busybox`) do not hide the program, and words only inside quotes are not refused. Hard deny → refused every time on all five. Refused once → the first call is denied with the reason, and the identical retry (host, working directory and command) by the same agent runs on all five: Claude Code keys the hold on the session id plus the agent id, Codex and Cursor on the session because their payloads carry no agent id, and Antigravity and OpenCode give each subagent its own conversation or session; each retry goes into the owner-only log `<git-common-dir>/bkit-outbox/guard/retries.jsonl` and the active bkit-manage run's `inbox.jsonl`, never into a tracked file (`bkit guard retries` rolls them up into one count-only `friction` row per rule). Production → an ask, only in a direct chat on a host that can show a prompt (Claude Code and Cursor IDE: `ask`; on Cursor IDE only once Cursor loads `.cursor/hooks.json`, § Guardrails gaps above); the owner-answer ask (Owner answers row) is the other ask and fires for the standard form in a direct chat and a workflow, and in a bkit-manage run on Claude Code; production is a hard deny inside a `/bkit-*` workflow, in a bkit-manage run, and on Codex, OpenCode and Antigravity. A consumer's own ask and deny rules live in the host's permission files (`.claude/settings.local.json`, `.codex/rules/*.rules`, repo-root `opencode.json`, `.cursor/cli.json`, of which Grok Build reads only the `deny` rows and Cursor IDE nothing); `bkit upgrade` leaves them in place, and `bkit check` reports their ask rows as an advisory (bkit's own `--by=owner` rows in `.codex/rules/bkit.rules` and `.cursor/cli.json` are not reported). Install and upgrade also write the hard-deny rows that each host's rule syntax can state into that host's own deny list: `Bash(...)` globs in `.claude/settings.json`, `permission.bash` entries in `.opencode/opencode.json`, `prefix_rule` entries in `.codex/rules/bkit.rules` and `Shell(...)` entries in `.cursor/cli.json`, generated from `SHELL_DENY_TABLE` plus the always-denied `git stash drop` / `clear` row of `SHELL_TIER_TABLE`; the only ask rows they write are the owner-answer rows (Owner answers row); the hook covers the rest (§ Permissions / auto-approve, `Shell / destructive` row) |
-| Owner answers | Shell, in the standard form only: `"<BKIT>" decisions apply --by=owner <other flags>`, where `<BKIT>` is the path `resolveBkitBinary` returns for the main checkout and workflows print as `{BKIT}` (`<root>/node_modules/.bin/bkit` when it exists, else the first executable `bkit` on PATH), in double quotes, with `--by=owner` as the first flag and an optional `cd <dir> && ` prefix | Standard form: Claude Code: the hook asks on every call, in a direct chat, a workflow and a bkit-manage run. Cursor: the hook's verdict is `ask` in a direct chat and a workflow and a refusal in a bkit-manage run until a Cursor verification run passes, but Cursor runs no bkit hook today (`.cursor/hooks.json` names the unknown `sessionStop` event), so no prompt appears. Codex, OpenCode and Antigravity: allowed outside a bkit-manage run, a hard deny inside one (the owner answers from a terminal) unless the verification record below gives the host `host rule`. Every other spelling the guard reads as an owner answer is a hard deny on every host and in every mode: bare `bkit`, a relative or unquoted path, a program word the guard cannot read (`"$B"`, `"$(which bkit)"`), `pnpm`, `npx` or `node …/cli.js`, `--by owner`, a quoted or variable value, `--by=owner` after another flag, `cd …;`, a wrapper or a `VAR=` prefix. Its fix names the retry: the resolved path in double quotes, `decisions apply --by=owner`, then the original command's other flags in their order. An owner answer chained in one command with another guarded command (a production, refused-once, secret-read or fetch hit) is a hard deny on every host; the agent runs the owner answer as a call of its own | Claude Code: hook plus four generated `permissions.ask` rows, `Bash("/*/bkit" decisions apply --by=owner)` and `Bash("/*/bkit" decisions apply --by=owner *)`, each also after `cd * && `. No row starts with a bare `*`, so a command that only quotes the phrase (an `echo`, a commit message, a `gh` comment body) raises no prompt. OpenCode: hook plus the same four globs as `"ask"` in `permission.bash`, written before the deny globs so every deny glob wins under last-match order. Codex: hook plus two flag-first `prefix_rule` entries with `decision = "prompt"` in `.codex/rules/bkit.rules`, which name only the bare `bkit decisions apply --by=owner` and `--by owner` forms the guard refuses. A prefix rule cannot state the quoted path, so on Codex outside a bkit-manage run the standard form gets only Codex's own approval prompt and no bkit prompt rule. Cursor: hook only (no project-level ask rule is confirmed for `.cursor/cli.json`). Antigravity: hook only |
+| Owner answers | Shell, in the standard form only (on Codex, `npx bkit decisions apply --by=owner <other flags>` with the same optional `cd <dir> && ` prefix; on other hosts): `"<BKIT>" decisions apply --by=owner <other flags>`, where `<BKIT>` is the path `resolveBkitBinary` returns for the main checkout and workflows print as `{BKIT}` (`<root>/node_modules/.bin/bkit` when it exists, else the first executable `bkit` on PATH), in double quotes, with `--by=owner` as the first flag and an optional `cd <dir> && ` prefix | Standard form: Claude Code: the hook asks on every call, in a direct chat, a workflow and a bkit-manage run. Cursor: the hook's verdict is `ask` in a direct chat and a workflow and a refusal in a bkit-manage run until a Cursor verification run passes, but Cursor runs no bkit hook today (`.cursor/hooks.json` names the unknown `sessionStop` event), so no prompt appears. Codex, OpenCode and Antigravity: allowed outside a bkit-manage run, a hard deny inside one (the owner answers from a terminal) unless the verification record below gives the host `host rule`. Every other spelling the guard reads as an owner answer is a hard deny on every host and in every mode: bare `bkit`, a relative or unquoted path, a program word the guard cannot read (`"$B"`, `"$(which bkit)"`), `pnpm`, `npx` or `node …/cli.js`, `--by owner`, a quoted or variable value, `--by=owner` after another flag, `cd …;`, a wrapper or a `VAR=` prefix. Its fix names the retry: `npx bkit` on Codex, otherwise the resolved path in double quotes, `decisions apply --by=owner`, then the original command's other flags in their order. An owner answer chained in one command with another guarded command (a production, refused-once, secret-read or fetch hit) is a hard deny on every host; the agent runs the owner answer as a call of its own | Claude Code: hook plus four generated `permissions.ask` rows, `Bash("/*/bkit" decisions apply --by=owner)` and `Bash("/*/bkit" decisions apply --by=owner *)`, each also after `cd * && `. No row starts with a bare `*`, so a command that only quotes the phrase (an `echo`, a commit message, a `gh` comment body) raises no prompt. OpenCode: hook plus the same four globs as `"ask"` in `permission.bash`, written before the deny globs so every deny glob wins under last-match order. Codex: hook plus two flag-first `prefix_rule` entries with `decision = "prompt"` in `.codex/rules/bkit.rules`, naming `npx bkit decisions apply --by=owner` and `--by owner`. Codex uses `npx bkit` because its command shell has no `node_modules/.bin` on `PATH` and its prompt rule matches fixed words. The guard accepts only `--by=owner` first and keeps the managed-run refusal. Cursor: hook only (no project-level ask rule is confirmed for `.cursor/cli.json`). Antigravity: hook only |
 | Secret files | Read tool; shell reads on all five hosts | Read tool: deny a private-key file (Claude and OpenCode: `*.pem` / `*.p12` / `id_rsa`; Antigravity and Cursor: the key files of § Permissions / auto-approve, shell row), refuse `.env` / `.env.*` once. Read-tool `.env` exceptions: OpenCode 2.6.5's `read` tool reads it with no refusal; Grok Build reads it with no refusal (Cursor gaps above); on Antigravity CLI 1.6.1 the guardrails refusal and ReadGuard block each other's retry of `read_file .env`, and Antigravity's own `File access` prompt then appears. Shell read (`shellSecretRead` in `classifyShell`): refused once on Claude, Antigravity, Cursor (gaps above) and OpenCode, and the identical retry runs; on every host a command that prints or sends a private key's content is denied on every call (hard deny, `privateKeyContentRead`; `cat probe.pem` denied live on Codex 0.179.0); an `.env` read, and a command that names a key file through a program that does not read it (`git rm`, `git add`, `git commit -m`), are refused once on every host, Codex included, and the identical retry runs; `ls` / `stat` / `rm` / `mv` naming a key file pass | No `Bash(...)` or `permission.bash` globs on Claude or OpenCode (§ Permissions / auto-approve); parsed shell secret reads go through `bkit-guardrails` on all five hosts |
 | Network | `curl` / `wget`, fetch tool | refused once unless host in allowlist (§ Network allowlist); a call that carries a secret-named variable is a hard deny instead (Destructive commands row) | Refused once on every host (`fetch` in `classifyShell`) except Cursor (gaps above); the identical retry runs. OpenCode 2.6.5 also holds a `webfetch` to an allowlisted host once |
 | Shell-as-edit-channel | A known writer (`sed -i`, `tee`, `cp` / `mv`, `prettier --write`, … — § GateGuard), redirect into a source file; script runners stay silent; targets under the repo-root `tmp/` or in a system temp folder get nothing; any other path outside the repository keeps the advisory | Advisory: edit skips pre-edit gates | Claude, Codex and Antigravity; Antigravity holds the first call once with the advisory, and the identical retry runs. Not on Cursor (gaps above), and OpenCode 2.6.5 runs `sed -i` with no advisory |
diff --git a/.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts b/.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts
index cf18eebbc..01d744cf8 100644
--- a/.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts
+++ b/.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts
@@ -2053,7 +2053,7 @@ it(
           });
         }
         // the standard form keeps the host's verdict for this mode
-        const standard = standardOwnerApply(bkit);
+        const standard = standardOwnerApply(bkit).replace(`"${bkit}"`, ownerPrograms(bkit)[host]);
         expect({
           mode,
           host,
@@ -2078,6 +2078,16 @@ it(
   localLimit(240_000),
 );
 
+function ownerPrograms(bkit: string): Record<MatrixHost, string> {
+  return {
+    claude: `"${bkit}"`,
+    cursor: `"${bkit}"`,
+    codex: "npx bkit",
+    opencode: `"${bkit}"`,
+    antigravity: `"${bkit}"`,
+  };
+}
+
 it(
   "the managed-run verdict for decisions apply --by=owner on each host matches the verification record in providers.md",
   async () => {
@@ -2113,8 +2123,11 @@ it(
     const bkit = pinBkit(repo);
     for (const [, host] of OWNER_ASK_HOSTS) {
       for (const command of [
-        standardOwnerApply(bkit),
-        standardOwnerApply(bkit, "--file=d.md --answer=Q1=A"),
+        standardOwnerApply(bkit).replace(`"${bkit}"`, ownerPrograms(bkit)[host]),
+        standardOwnerApply(bkit, "--file=d.md --answer=Q1=A").replace(
+          `"${bkit}"`,
+          ownerPrograms(bkit)[host],
+        ),
       ]) {
         expect({ host, command, decision: await ownerApplyDecision(host, repo, command) }).toEqual({
           host,
@@ -2131,6 +2144,19 @@ it(
         });
       }
     }
+    const state = fs.mkdtempSync(path.join(os.tmpdir(), "bkit-gr-parity-codex-standard-"));
+    try {
+      const result = hostCall(
+        "codex",
+        repo,
+        state,
+      )("npx bkit decisions apply --by=owner --file=d.md --answer=Q1=A");
+      expect(result.decision).toBe("deny");
+      expect(result.raw).toContain("NEVER apply a decision as the owner from a bkit-manage run");
+      expect(result.raw).not.toContain("not in the standard form");
+    } finally {
+      fs.rmSync(state, { recursive: true, force: true });
+    }
   },
   localLimit(240_000),
 );
diff --git a/.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts b/.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts
index 25d13067e..8d87e34e8 100644
--- a/.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts
+++ b/.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts
@@ -1515,7 +1515,8 @@ it("decisions apply --by=owner asks on Claude and Cursor in chat, workflow and m
     for (const mode of ["chat", "workflow", "managed"] as GuardMode[]) {
       const expected = expectedOwnerApply(host, mode, hostRule);
       // the standard form keeps the host's and mode's verdict
-      for (const command of standard) {
+      for (const fixture of standard) {
+        const command = codexRetry(bkit, fixture, host);
         expect(verdictOf(command, host, mode)).toEqual({ host, mode, command, ...expected });
       }
       // the bare, `--by owner`, relative-path and cli.js forms are refused everywhere
@@ -1601,7 +1602,8 @@ it('"$B" decisions apply --by=owner gets the same verdict as bkit decisions appl
           tier: want?.tier,
           table: want?.table,
         });
-        expectRetryFix(verdict?.fix, retries[command] as string, `${host} ${mode} ${command}`);
+        const retry = retries[command] as string;
+        expectRetryFix(verdict?.fix, codexRetry(bkit, retry, host), `${host} ${mode} ${command}`);
       }
     }
   }
@@ -1686,7 +1688,12 @@ it("an owner answer chained with a refused-once, secret-read or fetch command is
   };
   for (const host of ALL_HOSTS) {
     const tiers = (["chat", "workflow", "managed"] as GuardMode[]).map(
-      (mode) => classifyShell(standardCall, host, guardedCtx(repo, mode))?.tier,
+      (mode) =>
+        classifyShell(
+          codexRetry(resolveBkitBinary(repo), standardCall, host),
+          host,
+          guardedCtx(repo, mode),
+        )?.tier,
     );
     expect({ host, tiers }).toEqual({ host, tiers: lone[host] });
   }
@@ -1724,6 +1731,86 @@ it("an owner answer chained with a production command in a direct chat is refuse
   });
 });
 
+function codexRetry(bkit: string, retry: string, host: string): string {
+  return host === "codex" ? retry.replace(`"${bkit}"`, "npx bkit") : retry;
+}
+
+const codexOwnerTiers = { chat: undefined, workflow: undefined, managed: "deny" };
+
+it("on Codex the npx bkit owner answer is the standard form and every other spelling is refused with the npx retry command", () => {
+  const { classifyShell } = loadParts(TIER_PARTS, ["classifyShell"]) as { classifyShell: Classify };
+  const repo = ownerAnswerRepo();
+  const bkit = resolveBkitBinary(repo);
+  const retry = "npx bkit decisions apply --by=owner --file=d.md";
+  for (const mode of ["chat", "workflow", "managed"] as GuardMode[]) {
+    for (const command of [retry, `cd "${repo}" && ${retry}`]) {
+      const verdict = classifyShell(command, "codex", guardedCtx(repo, mode));
+      expect(verdict?.tier).toBe(codexOwnerTiers[mode]);
+    }
+    for (const command of [
+      "bkit decisions apply --by=owner --file=d.md",
+      standardOwnerAnswer(bkit, "--file=d.md"),
+      "pnpm -s bkit decisions apply --file=d.md --by owner",
+    ]) {
+      const verdict = classifyShell(command, "codex", guardedCtx(repo, mode));
+      expect(verdict).toMatchObject({ tier: "deny", table: "hard" });
+      expectRetryFix(verdict?.fix, retry, command);
+    }
+  }
+  expect(classifyShell(retry, "codex", guardedCtx(repo, "managed"))?.fix).toContain(
+    "NEVER apply a decision as the owner",
+  );
+});
+
+it("managed sensitive-file owner answers ask on Claude and keep the Codex managed-run refusal", () => {
+  const { classifyShell } = loadParts(TIER_PARTS, ["classifyShell"]) as { classifyShell: Classify };
+  const repo = ownerAnswerRepo();
+  const bkit = resolveBkitBinary(repo);
+  for (const [file, answer, text] of [
+    [
+      "build-sensitive.md",
+      "Q1=B",
+      "**Q1 — Sensitive file .github/workflows/bkit-ci.yml:** Fix now?\nB) Fix now\n",
+    ],
+    [
+      "debug-sensitive.md",
+      "Q1=A",
+      "**Q1 — Sensitive file .github/workflows/bkit-ci.yml:** Approve?\nA) Approve\n",
+    ],
+  ]) {
+    fs.writeFileSync(path.join(repo, file), text);
+    const flags = `--file=${file} --answer=${answer}`;
+    expect(
+      classifyShell(standardOwnerAnswer(bkit, flags), "claude", guardedCtx(repo, "managed")),
+    ).toMatchObject({ tier: "ask", id: "decisions-apply-owner" });
+    const verdict = classifyShell(
+      `npx bkit decisions apply --by=owner ${flags}`,
+      "codex",
+      guardedCtx(repo, "managed"),
+    );
+    expect(verdict).toMatchObject({ tier: "deny", table: "hard", id: "decisions-apply-owner" });
+    expect(verdict?.fix).toBe(
+      "NEVER apply a decision as the owner from a bkit-manage run. Ask the owner to run it.",
+    );
+  }
+});
+
+it("on Claude, Cursor, OpenCode and Antigravity the plain and npx bkit owner answers are still refused with the full-path retry command", () => {
+  const { classifyShell } = loadParts(TIER_PARTS, ["classifyShell"]) as { classifyShell: Classify };
+  const repo = ownerAnswerRepo();
+  const retry = standardOwnerAnswer(resolveBkitBinary(repo), "--file=d.md");
+  for (const host of ["claude", "cursor", "opencode", "antigravity"]) {
+    for (const mode of ["chat", "workflow", "managed"] as GuardMode[]) {
+      for (const prefix of ["bkit", "npx bkit"]) {
+        const command = `${prefix} decisions apply --by=owner --file=d.md`;
+        const verdict = classifyShell(command, host, guardedCtx(repo, mode));
+        expect(verdict).toMatchObject({ tier: "deny", table: "hard" });
+        expectRetryFix(verdict?.fix, retry, `${host} ${mode} ${command}`);
+      }
+    }
+  }
+});
+
 it("every owner-answer command not in the standard form is refused on every host and mode with a retry command that names the real bkit path", () => {
   const { classifyShell } = loadParts(TIER_PARTS, ["classifyShell"]) as {
     classifyShell: Classify;
@@ -1773,10 +1860,26 @@ it("every owner-answer command not in the standard form is refused on every host
           tier: "deny",
           table: "hard",
         });
-        expectRetryFix(verdict?.fix, retry, `${host} ${mode} ${command}`);
+        const hostRetry = codexRetry(bkit, retry, host);
+        expectRetryFix(verdict?.fix, hostRetry, `${host} ${mode} ${command}`);
       }
     }
   }
+  for (const mode of ["chat", "workflow", "managed"] as GuardMode[]) {
+    const verdict = classifyShell(
+      "npx bkit decisions apply --by=owner --file=d.md --answer=Q1=A",
+      "codex",
+      guardedCtx(repo, mode),
+    );
+    expect(verdict?.tier).toBe(codexOwnerTiers[mode]);
+  }
+  expect(
+    classifyShell(
+      "npx bkit decisions apply --by=owner --file=d.md --answer=Q1=A",
+      "codex",
+      guardedCtx(repo, "managed"),
+    )?.fix,
+  ).toContain("NEVER apply a decision as the owner");
   // each retry the guard names is the standard form, so it asks on Claude in every mode
   for (const [, retry] of forms) {
     for (const mode of ["chat", "workflow", "managed"] as GuardMode[]) {
diff --git a/.bkit/core/engine/checks/after/host-permissions.test.ts b/.bkit/core/engine/checks/after/host-permissions.test.ts
index 069b5be41..e0efaea5d 100644
--- a/.bkit/core/engine/checks/after/host-permissions.test.ts
+++ b/.bkit/core/engine/checks/after/host-permissions.test.ts
@@ -388,12 +388,12 @@ function bkitOwnerCodexRules(): string {
     ].join("\n");
   return [
     rule(
-      '"bkit", "decisions", "apply", "--by=owner"',
-      "bkit decisions apply --by=owner --file=d.md",
+      '"npx", "bkit", "decisions", "apply", "--by=owner"',
+      "npx bkit decisions apply --by=owner --file=d.md",
     ),
     rule(
-      '"bkit", "decisions", "apply", "--by", "owner"',
-      "bkit decisions apply --by owner --file=d.md",
+      '"npx", "bkit", "decisions", "apply", "--by", "owner"',
+      "npx bkit decisions apply --by owner --file=d.md",
     ),
   ].join("\n");
 }
@@ -401,7 +401,10 @@ function bkitOwnerCodexRules(): string {
 describe("host-permissions — bkit's own --by=owner rows", () => {
   it("bkit's own --by=owner prompt rules in .codex/rules/bkit.rules raise no host-local-ask advisory", () => {
     fs.mkdirSync(path.join(tmpDir, ".codex", "rules"), { recursive: true });
-    fs.writeFileSync(path.join(tmpDir, ".codex", "rules", "bkit.rules"), bkitOwnerCodexRules());
+    const rules = bkitOwnerCodexRules()
+      .replaceAll('pattern = ["bkit"', 'pattern = ["npx", "bkit"')
+      .replaceAll('match = ["bkit decisions', 'match = ["npx bkit decisions');
+    fs.writeFileSync(path.join(tmpDir, ".codex", "rules", "bkit.rules"), rules);
 
     const findings = detectHostPermissionAsks(tmpDir);
 
diff --git a/.bkit/core/engine/checks/after/host-permissions.ts b/.bkit/core/engine/checks/after/host-permissions.ts
index f1c5acdd3..c4e108027 100644
--- a/.bkit/core/engine/checks/after/host-permissions.ts
+++ b/.bkit/core/engine/checks/after/host-permissions.ts
@@ -166,7 +166,7 @@ function codexPromptCalls(text: string): string[] {
 
 /** A Codex prompt rule `bkit install` writes for `--by=owner`, in either flag spelling. */
 const BKIT_OWNER_CODEX_RULE =
-  /\bpattern\s*=\s*\[\s*"bkit",\s*"decisions",\s*"apply",\s*(?:"--by=owner"|"--by",\s*"owner")\s*\]/;
+  /\bpattern\s*=\s*\[\s*"npx",\s*"bkit",\s*"decisions",\s*"apply",\s*(?:"--by=owner"|"--by",\s*"owner")\s*\]/;
 
 /**
  * A `--by=owner` `permissions.ask` row treated as bkit's own. It matches the four standard-form rows
diff --git a/.bkit/core/engine/install/modules/index.integration.test.ts b/.bkit/core/engine/install/modules/index.integration.test.ts
index 64e5a6fc3..a8a5d2f28 100644
--- a/.bkit/core/engine/install/modules/index.integration.test.ts
+++ b/.bkit/core/engine/install/modules/index.integration.test.ts
@@ -1013,13 +1013,13 @@ describe("permissions-parity", () => {
     return decision === "deny" || decision === "ask" ? decision : "allow";
   }
 
-  // Owner answers: every CLI form a prefix rule can state (Codex matches from the first word).
+  // Plain owner-answer forms are refused by the guard and do not match Codex prompt rules.
   const OWNER_APPLY_FLAG_FIRST = [
     "bkit decisions apply --by=owner",
     "bkit decisions apply --by=owner --file=d.md --answer=Q1=A",
     "bkit decisions apply --by owner --file=d.md --answer=Q1=A",
   ];
-  // Forms only the glob hosts (Claude, OpenCode) and the guard can match.
+  // Nonstandard owner-answer forms are refused by the guard on every host.
   const OWNER_APPLY_GLOB_ONLY = [
     "bkit decisions apply --file=d.md --by=owner --answer=Q1=A",
     "bkit decisions apply --file=d.md --by owner --answer=Q1=A",
@@ -1095,9 +1095,8 @@ describe("permissions-parity", () => {
     const codexRules = buildCodexRules();
     const { repo, bkit } = ownerAnswerRepo();
     try {
-      // the standard form: the installed Claude and OpenCode rows ask, the prompting hosts'
-      // guard asks too, and outside a managed run the hooks of hosts that cannot prompt leave
-      // the call to the host
+      // The quoted-path standard form asks on Claude and OpenCode. Codex refuses it because
+      // its standard form is npx bkit; Antigravity leaves it to the host outside a managed run.
       for (const cmd of [
         `"${bkit}" decisions apply --by=owner`,
         `"${bkit}" decisions apply --by=owner --file=d.md --answer=Q1=A`,
@@ -1110,9 +1109,9 @@ describe("permissions-parity", () => {
         }).toEqual({ cmd, claude: "ask", opencode: "ask" });
         expect({ cmd, hooks: ownerHookVerdicts(repo, cmd) }).toEqual({
           cmd,
-          hooks: { claude: "ask", cursor: "ask", codex: "allow", antigravity: "allow" },
+          hooks: { claude: "ask", cursor: "ask", codex: "deny", antigravity: "allow" },
         });
-        // Codex prompt rules name only the bare form, so the standard form gets no rule prompt
+        // Codex prompt rules name only npx bkit, so the quoted path gets no rule prompt.
         expect({ cmd, codex: evaluateCodexShellVerdict(codexRules, cmd) }).toEqual({
           cmd,
           codex: "allow",
@@ -1135,6 +1134,16 @@ describe("permissions-parity", () => {
       fs.rmSync(repo, { recursive: true, force: true });
     }
     for (const cmd of OWNER_APPLY_FLAG_FIRST) {
+      expect({ cmd, host: "codex", v: evaluateCodexShellVerdict(codexRules, cmd) }).toEqual({
+        cmd,
+        host: "codex",
+        v: "allow",
+      });
+    }
+    for (const cmd of [
+      "npx bkit decisions apply --by=owner --file=d.md --answer=Q1=A",
+      "npx bkit decisions apply --by owner --file=d.md --answer=Q1=A",
+    ]) {
       expect({ cmd, host: "codex", v: evaluateCodexShellVerdict(codexRules, cmd) }).toEqual({
         cmd,
         host: "codex",
diff --git a/.bkit/core/engine/install/shell-permissions.test.ts b/.bkit/core/engine/install/shell-permissions.test.ts
index 7f7bb84d3..bfa0e506d 100644
--- a/.bkit/core/engine/install/shell-permissions.test.ts
+++ b/.bkit/core/engine/install/shell-permissions.test.ts
@@ -507,8 +507,8 @@ describe("codex rules", () => {
 
     const promptRules = rules.filter((rule) => rule.decision === "prompt");
     expect(promptRules.map((rule) => rule.pattern)).toEqual([
-      ["bkit", "decisions", "apply", "--by=owner"],
-      ["bkit", "decisions", "apply", "--by", "owner"],
+      ["npx", "bkit", "decisions", "apply", "--by=owner"],
+      ["npx", "bkit", "decisions", "apply", "--by", "owner"],
     ]);
     for (const rule of rules.filter((r) => r.decision !== "prompt")) {
       expect(rule.decision, JSON.stringify(rule.pattern)).toBe("forbidden");
@@ -1072,8 +1072,8 @@ it("writes a prompt prefix rule for Codex and an ask glob for OpenCode for decis
   const prompts = codexPromptRules(text);
   expect(prompts.length).toBeGreaterThan(0);
   const patterns = prompts.map((rule) => rule.pattern);
-  expect(patterns).toContainEqual(["bkit", "decisions", "apply", "--by=owner"]);
-  expect(patterns).toContainEqual(["bkit", "decisions", "apply", "--by", "owner"]);
+  expect(patterns).toContainEqual(["npx", "bkit", "decisions", "apply", "--by=owner"]);
+  expect(patterns).toContainEqual(["npx", "bkit", "decisions", "apply", "--by", "owner"]);
   for (const rule of prompts) {
     const label = JSON.stringify(rule.pattern);
     expect(rule.justification, label).toEqual(expect.stringMatching(/\S/));
@@ -1090,9 +1090,9 @@ it("writes a prompt prefix rule for Codex and an ask glob for OpenCode for decis
   }
   // flag-first: a prefix rule matches from the first word
   for (const cmd of [
-    "bkit decisions apply --by=owner",
-    "bkit decisions apply --by=owner --file=d.md --answer=Q1=A",
-    "bkit decisions apply --by owner --file=d.md --answer=Q1=A",
+    "npx bkit decisions apply --by=owner",
+    "npx bkit decisions apply --by=owner --file=d.md --answer=Q1=A",
+    "npx bkit decisions apply --by owner --file=d.md --answer=Q1=A",
   ]) {
     expect(perms.evaluateCodexShellVerdict(text, cmd), `codex: ${cmd}`).toBe("ask");
   }
diff --git a/.bkit/core/engine/install/shell-permissions.ts b/.bkit/core/engine/install/shell-permissions.ts
index 60450ec2b..903e45f17 100644
--- a/.bkit/core/engine/install/shell-permissions.ts
+++ b/.bkit/core/engine/install/shell-permissions.ts
@@ -669,8 +669,20 @@ const CANONICAL_REPRESENTATIVES: readonly {
     cmd: "bkit decisions apply --by=owner",
     expect: "deny",
     surface: "allow",
+  },
+  {
+    cmd: "npx bkit decisions apply --by=owner",
+    expect: "deny",
+    surface: "allow",
+    hostSurface: { codex: "ask" },
+  },
+  {
+    cmd: "npx bkit decisions apply --by owner",
+    expect: "deny",
+    surface: "allow",
     hostSurface: { codex: "ask" },
   },
+  { cmd: "bkit decisions apply --by owner", expect: "deny", surface: "allow" },
   { cmd: "bkit decisions apply --file=d.md --by owner", expect: "deny", surface: "allow" },
   { cmd: "bkit decisions apply --by=worker", expect: "allow" },
   { cmd: "git reset --hard HEAD~1", expect: "deny", surface: "allow" },
@@ -917,15 +929,15 @@ function codexSpecsForTierRow(row: ShellTierRow): CodexRuleSpec[] {
 
 /**
  * The flag-first `prompt` rules of an ask row: Codex matches from the first word, so only the
- * bare program with the flag right after the subwords can be stated.
+ * npx bkit program with the flag right after the subwords can be stated.
  */
 function codexSpecsForAskRow(row: ShellTierRow): CodexRuleSpec[] {
   const programs = row.programs ?? [];
   const head: StarlarkValue = programs.length === 1 ? programs[0]! : programs;
   const words = row.subwords ?? [];
-  const prefix = [programs[0], ...words].join(" ");
+  const prefix = ["npx", programs[0], ...words].join(" ");
   return askFlagSpellings(row).map((flag) => ({
-    pattern: [head, ...words, ...flag.split(" ")],
+    pattern: ["npx", head, ...words, ...flag.split(" ")],
     decision: "prompt",
     justification: `${row.what} records an answer as the owner: only the owner approves it.`,
     match: [`${prefix} ${flag} --file=d.md --answer=Q1=A`],
@@ -1308,8 +1320,7 @@ export function verifyShellPermissionParity(opts?: {
       findings.push(`codex rule ${label}: decision is neither "forbidden" nor "prompt"`);
     }
     const effect: ShellEffect = rule.decision === "prompt" ? "ask" : "deny";
-    // a prompt rule names a bare spelling, which the guard refuses: only the standard form, a
-    // quoted path a prefix rule cannot state, gets the guard's ask
+    // Codex prompt rules name its npx standard form; the Cursor classifier used here refuses it.
     const hookEffect: ShellEffect = "deny";
     for (const sample of codexPatternSamples(rule.pattern)) {
       if (evaluateCodexShellVerdict(codexText, sample) !== effect) {
diff --git a/.bkit/core/hooks/guardrails-tiers.js b/.bkit/core/hooks/guardrails-tiers.js
index 3e3096858..e923a1af0 100644
--- a/.bkit/core/hooks/guardrails-tiers.js
+++ b/.bkit/core/hooks/guardrails-tiers.js
@@ -1346,13 +1346,22 @@ const OWNER_STANDARD_FORM =
  * Whether the trimmed command `text` (parsed as `cmds`) is the standard owner answer for the
  * bkit CLI at `bkit`: the owner answer alone, or after one `cd`.
  */
-function isStandardOwnerAnswer(text, cmds, bkit) {
-  const m = OWNER_STANDARD_FORM.exec(text);
-  if (!m || m[1] !== bkit) return false;
+function isStandardOwnerAnswer(text, cmds, bkit, host) {
+  const m =
+    host === "codex"
+      ? /^(?:cd[ \t]+[^;&|<>`$()\n]+?[ \t]+&&[ \t]+)?npx[ \t]+bkit[ \t]+decisions[ \t]+apply[ \t]+--by=owner(?=[ \t]|$)/.exec(
+          text,
+        )
+      : OWNER_STANDARD_FORM.exec(text);
+  if (!m || (host !== "codex" && m[1] !== bkit)) return false;
   const answer = cmds[cmds.length - 1];
   const lead = cmds.slice(0, -1);
   if (lead.length > 1 || lead.some((x) => x.program !== "cd")) return false;
-  return Boolean(answer) && answer.words[0] === bkit && answer.prefix.length === 0;
+  return (
+    Boolean(answer) &&
+    answer.words[0] === (host === "codex" ? "npx" : bkit) &&
+    answer.prefix.length === 0
+  );
 }
 
 /** A word that holds no shell syntax, so it needs no quotes. */
@@ -1368,7 +1377,7 @@ function shellWord(word) {
  * The standard form of the owner answer in `cmds` for the bkit CLI at `bkit`: the path in double
  * quotes, `decisions apply --by=owner`, then the command's other flags in their order.
  */
-function ownerRetry(rule, cmds, bkit) {
+function ownerRetry(rule, cmds, bkit, host) {
   const c = cmds.find((x) => tierRuleHits(rule, x, null, [], null, undefined));
   const head = c ? ownerAnswerHead(rule, c) : -1;
   const rest = head < 0 ? [] : c.words.slice(head + 1 + rule.subwords.length);
@@ -1376,7 +1385,7 @@ function ownerRetry(rule, cmds, bkit) {
     (w, i) => w !== rule.flag && !w.startsWith(`${rule.flag}=`) && rest[i - 1] !== rule.flag,
   );
   return [
-    `"${bkit}" ${rule.subwords.join(" ")} ${rule.flag}=${rule.value}`,
+    `${host === "codex" ? "npx bkit" : `"${bkit}"`} ${rule.subwords.join(" ")} ${rule.flag}=${rule.value}`,
     ...flags.map(shellWord),
   ].join(" ");
 }
@@ -1461,11 +1470,11 @@ function classifyShell(c, host, ctx) {
       });
     }
     const bkit = ownerBkitPath(ctx);
-    if (!isStandardOwnerAnswer(String(c).trim(), cmds, bkit)) {
+    if (!isStandardOwnerAnswer(String(c).trim(), cmds, bkit, host)) {
       return hardVerdict({
         id: ownerApply.id,
         what: `${ownerApply.what} not in the standard form`,
-        fix: `Run the owner answer in the standard form, as a call of its own: ${ownerRetry(ownerApply, cmds, bkit)}`,
+        fix: `Run the owner answer in the standard form, as a call of its own: ${ownerRetry(ownerApply, cmds, bkit, host)}`,
       });
     }
   }
diff --git a/.bkit/friction.jsonl b/.bkit/friction.jsonl
index ccba40ec8..0fc13ceab 100644
--- a/.bkit/friction.jsonl
+++ b/.bkit/friction.jsonl
@@ -327,3 +327,8 @@
 {"schema":3,"ts":1797842398565,"kind":"friction","key":"github-update-issue-closure-forbidden","repo":"cbartens/bkit","bkit":{"version":"6.3.0"},"by":{"workflow":"utility","step":"manual"},"category":"tool-failure","scope":"universal","severity":"LOW","source":"orchestrator","status":"OPEN","summary":"The GitHub integration could read an issue but lacked permission to close it","description":"After local landing the GitHub issue update returned 403 Resource not accessible by integration. A separate read confirmed the issue remained open. The authenticated CLI closed it and independent reads verified completed and Done.","remediation":"Read back failed writes before using the authorized tracker fallback. Verify both the issue state and board column."}
 {"schema":3,"ts":1797854587947,"kind":"friction","key":"build-merge-conflict-resolver-requires-ship-inputs","repo":"cbartens/bkit","bkit":{"version":"6.3.0"},"by":{"workflow":"build","step":"build-branch-sync"},"category":"tool-failure","scope":"bkit-repo","severity":"LOW","source":"orchestrator","status":"OPEN","summary":"The ship conflict resolver requires ship inputs during build branch sync","description":"The resolver could not perform a resolution-only merge without a ship report path, status path and authority to auto-commit. The build worker regenerated the conflicted outputs directly.","remediation":"Support a resolution-only mode that returns control before the merge commit."}
 {"schema":3,"ts":1797854720525,"kind":"friction","key":"tracker-comment/comment-lock","repo":"cbartens/bkit","bkit":{"version":"6.2.0"},"by":{"workflow":"plan","step":"comment-lock"},"category":"tool-failure","scope":"bkit-repo","severity":"MEDIUM","summary":"Workflow comment lock unavailable","description":"plan comment reporting encountered an exhausted lock problem; substantive workflow work continues.","source":"orchestrator","status":"OPEN","remediation":"Inspect tracker availability or local comment state; delivery may start a fresh comment.","references":["https://github.com/cbartens/bkit/issues/1013#issuecomment-7313936358"],"recurrenceCount":18,"lastConfirmed":1797854720525}
+{"schema":3,"ts":1797855293692,"kind":"friction","key":"tracker-comment/comment-lock","repo":"cbartens/bkit","bkit":{"version":"6.2.0"},"by":{"workflow":"plan","step":"comment-lock"},"category":"tool-failure","scope":"bkit-repo","severity":"MEDIUM","summary":"Workflow comment lock unavailable","description":"plan comment reporting encountered an exhausted lock problem; substantive workflow work continues.","source":"orchestrator","status":"OPEN","remediation":"Inspect tracker availability or local comment state; delivery may start a fresh comment.","references":["https://github.com/cbartens/bkit/issues/1013#issuecomment-7313936358"],"recurrenceCount":19,"lastConfirmed":1797855293692}
+{"schema":3,"ts":1797913226262,"kind":"friction","key":"steps-finish-generate/build-plan-tasks","repo":"cbartens/bkit","bkit":{"version":"6.2.0"},"by":{"workflow":"build","step":"build-plan-tasks"},"category":"agent-rework","scope":"bkit-repo","severity":"LOW","summary":"bkit:generate failed at a code step's finish","description":"`bkit steps finish` ran the repo's `bkit:generate` for build-plan-tasks and it exited 1; the step landed and the generated output may be stale.","source":"orchestrator","status":"OPEN","run":{"parentSha":"45399c5e80d5971b983db416428e01b385a36ffe"},"recurrenceCount":26,"lastConfirmed":1797913226262}
+{"schema":3,"ts":1797913226495,"kind":"friction","key":"steps-finish/build-plan-tasks","repo":"cbartens/bkit","bkit":{"version":"6.2.0"},"by":{"workflow":"build","step":"build-plan-tasks"},"category":"agent-rework","scope":"bkit-repo","severity":"LOW","summary":"a code step edited a planned test case","description":"`bkit steps finish` refused build-plan-tasks with exit 11: `.bkit/core/engine/install/project-docs.test.ts` \"keeps conflicting boundaries and anchor collisions for owner resolution\", `.bkit/core/engine/install/project-docs.test.ts` \"area migration dry run and completed rerun write nothing\" changed after the group's red; the step reruns.","source":"orchestrator","status":"OPEN","run":{"parentSha":"77dc390db816f8539a6fbfd028801057b45d2491"},"recurrenceCount":13,"lastConfirmed":1797913226495}
+{"schema":3,"ts":1797914390242,"kind":"friction","key":"tracker-comment/comment-lock","repo":"cbartens/bkit","bkit":{"version":"6.2.0"},"by":{"workflow":"plan","step":"comment-lock"},"category":"tool-failure","scope":"bkit-repo","severity":"MEDIUM","summary":"Workflow comment lock unavailable","description":"plan comment reporting encountered an exhausted lock problem; substantive workflow work continues.","source":"orchestrator","status":"OPEN","remediation":"Inspect tracker availability or local comment state; delivery may start a fresh comment.","references":["https://github.com/cbartens/bkit/issues/1013#issuecomment-7313936358"],"recurrenceCount":20,"lastConfirmed":1797914390242}
+{"schema":3,"ts":1797918206271,"kind":"friction","key":"tracker-comment/comment-lock","repo":"cbartens/bkit","bkit":{"version":"6.2.0"},"by":{"workflow":"plan","step":"comment-lock"},"category":"tool-failure","scope":"bkit-repo","severity":"MEDIUM","summary":"Workflow comment lock unavailable","description":"plan comment reporting encountered an exhausted lock problem; substantive workflow work continues.","source":"orchestrator","status":"OPEN","remediation":"Inspect tracker availability or local comment state; delivery may start a fresh comment.","references":["https://github.com/cbartens/bkit/issues/1013#issuecomment-7313936358"],"recurrenceCount":21,"lastConfirmed":1797918206271}
diff --git a/.bkit/providers.md b/.bkit/providers.md
index 0eaef2852..2e08c84fb 100644
--- a/.bkit/providers.md
+++ b/.bkit/providers.md
@@ -320,7 +320,7 @@ This section is an overview only. The per-host encoding is in § Hooks and § Pe

<!-- prettier-ignore -->
 | Guard | Trigger | Effect | Enforcement |
 | --- | --- | --- | --- |
 | Destructive commands | Shell | deny: force-push (`--force-with-lease` included), `rm -rf` / `rm -fr` on `/`, `~`, `$HOME` or `${HOME}` (bare, `/`, `/*`; the hooks also catch `-Rf`, `-r -f`, `//` and `/.`), `chmod -R 777 /` (the hooks: any world-writable mode, `0777`, `a+rwx`, `o+w`); hard deny (every time, on every host): skipping git hooks (`--no-verify`, `git commit -n`, a `HUSKY=0` prefix on the git command, or `core.hooksPath` set through `git -c`, `--config-env=` or `git config`), any force push (`--force-with-lease` included), `sudo` / `doas`, package publish, `gh repo delete`, `rm -rf` on `/` or `~`, a private key or a `.env` file or its values sent off the machine, the value of a secret-named variable (`$NAME` or `${NAME}` where NAME ends in `_TOKEN`, `_KEY`, `_SECRET`, `_PASSWORD` or `_PAT`) sent by `curl` / `wget` to a host off the network allowlist or to a host the guard cannot read (`localhost`, `*.localhost` and `127.x.x.x` are this machine and keep the network tier), edits that weaken the guard or the manager, and a `git reset --hard`, `git clean`, whole-tree or file `git checkout` / `git restore`, forced `git checkout` / `git switch` or forced branch delete (`-D`, `-d -f`, `--delete --force`) that would lose work for good (decided by a `git status` check in the tree the command acts on, which `git -C`, `--work-tree` and the `git worktree remove` path name; an unknown state or target counts as at risk), and a shell write (numbered-descriptor redirects such as `2> file` included) to a ledger file or to a live hook or permission file (`.claude/settings.json`, `.claude/hooks/*`, `.codex/hooks.json`, `.codex/rules/*`, `.agents/plugins/*/hooks.json`), checked before the production and refused-once tiers, so such a write chained after one of those commands is a hard deny too; production: a push or merge to `main`, a remote-only push (`git push origin`), `HEAD`, `@`, wildcard or empty refspecs, `--follow-tags`, release tags, `gh release create` / `gh release delete`; refused once: recoverable changes (main-checkout branch switch, `git stash push`, plain `git reset`, `git restore` and `git clean`, `git rebase -i`, `git filter-branch`, other pushes, `brew install`, `gh pr close`, `bkit tests jump`); allowed: a feature-worktree cleanup with nothing to lose, `git stash list` / `show`, a code-free `bkit` `[skip ci]` commit | `classifyShell` in the `bkit-guardrails` hook on all five hosts (a plugin on OpenCode), on the parsed command: wrappers (`env -u FOO`, `timeout 30`, `nice -n 5`, `doas`, `setsid`, `busybox`) do not hide the program, and words only inside quotes are not refused. Hard deny → refused every time on all five. Refused once → the first call is denied with the reason, and the identical retry (host, working directory and command) by the same agent runs on all five: Claude Code keys the hold on the session id plus the agent id, Codex and Cursor on the session because their payloads carry no agent id, and Antigravity and OpenCode give each subagent its own conversation or session; each retry goes into the owner-only log `<git-common-dir>/bkit-outbox/guard/retries.jsonl` and the active bkit-manage run's `inbox.jsonl`, never into a tracked file (`bkit guard retries` rolls them up into one count-only `friction` row per rule). Production → an ask, only in a direct chat on a host that can show a prompt (Claude Code and Cursor IDE: `ask`; on Cursor IDE only once Cursor loads `.cursor/hooks.json`, § Guardrails gaps above); the owner-answer ask (Owner answers row) is the other ask and fires for the standard form in a direct chat and a workflow, and in a bkit-manage run on Claude Code; production is a hard deny inside a `/bkit-*` workflow, in a bkit-manage run, and on Codex, OpenCode and Antigravity. A consumer's own ask and deny rules live in the host's permission files (`.claude/settings.local.json`, `.codex/rules/*.rules`, repo-root `opencode.json`, `.cursor/cli.json`, of which Grok Build reads only the `deny` rows and Cursor IDE nothing); `bkit upgrade` leaves them in place, and `bkit check` reports their ask rows as an advisory (bkit's own `--by=owner` rows in `.codex/rules/bkit.rules` and `.cursor/cli.json` are not reported). Install and upgrade also write the hard-deny rows that each host's rule syntax can state into that host's own deny list: `Bash(...)` globs in `.claude/settings.json`, `permission.bash` entries in `.opencode/opencode.json`, `prefix_rule` entries in `.codex/rules/bkit.rules` and `Shell(...)` entries in `.cursor/cli.json`, generated from `SHELL_DENY_TABLE` plus the always-denied `git stash drop` / `clear` row of `SHELL_TIER_TABLE`; the only ask rows they write are the owner-answer rows (Owner answers row); the hook covers the rest (§ Permissions / auto-approve, `Shell / destructive` row) |
-| Owner answers | Shell, in the standard form only: `"<BKIT>" decisions apply --by=owner <other flags>`, where `<BKIT>` is the path `resolveBkitBinary` returns for the main checkout and workflows print as `{BKIT}` (`<root>/node_modules/.bin/bkit` when it exists, else the first executable `bkit` on PATH), in double quotes, with `--by=owner` as the first flag and an optional `cd <dir> && ` prefix | Standard form: Claude Code: the hook asks on every call, in a direct chat, a workflow and a bkit-manage run. Cursor: the hook's verdict is `ask` in a direct chat and a workflow and a refusal in a bkit-manage run until a Cursor verification run passes, but Cursor runs no bkit hook today (`.cursor/hooks.json` names the unknown `sessionStop` event), so no prompt appears. Codex, OpenCode and Antigravity: allowed outside a bkit-manage run, a hard deny inside one (the owner answers from a terminal) unless the verification record below gives the host `host rule`. Every other spelling the guard reads as an owner answer is a hard deny on every host and in every mode: bare `bkit`, a relative or unquoted path, a program word the guard cannot read (`"$B"`, `"$(which bkit)"`), `pnpm`, `npx` or `node …/cli.js`, `--by owner`, a quoted or variable value, `--by=owner` after another flag, `cd …;`, a wrapper or a `VAR=` prefix. Its fix names the retry: the resolved path in double quotes, `decisions apply --by=owner`, then the original command's other flags in their order. An owner answer chained in one command with another guarded command (a production, refused-once, secret-read or fetch hit) is a hard deny on every host; the agent runs the owner answer as a call of its own | Claude Code: hook plus four generated `permissions.ask` rows, `Bash("/*/bkit" decisions apply --by=owner)` and `Bash("/*/bkit" decisions apply --by=owner *)`, each also after `cd * && `. No row starts with a bare `*`, so a command that only quotes the phrase (an `echo`, a commit message, a `gh` comment body) raises no prompt. OpenCode: hook plus the same four globs as `"ask"` in `permission.bash`, written before the deny globs so every deny glob wins under last-match order. Codex: hook plus two flag-first `prefix_rule` entries with `decision = "prompt"` in `.codex/rules/bkit.rules`, which name only the bare `bkit decisions apply --by=owner` and `--by owner` forms the guard refuses. A prefix rule cannot state the quoted path, so on Codex outside a bkit-manage run the standard form gets only Codex's own approval prompt and no bkit prompt rule. Cursor: hook only (no project-level ask rule is confirmed for `.cursor/cli.json`). Antigravity: hook only |
+| Owner answers | Shell, in the standard form only (on Codex, `npx bkit decisions apply --by=owner <other flags>` with the same optional `cd <dir> && ` prefix; on other hosts): `"<BKIT>" decisions apply --by=owner <other flags>`, where `<BKIT>` is the path `resolveBkitBinary` returns for the main checkout and workflows print as `{BKIT}` (`<root>/node_modules/.bin/bkit` when it exists, else the first executable `bkit` on PATH), in double quotes, with `--by=owner` as the first flag and an optional `cd <dir> && ` prefix | Standard form: Claude Code: the hook asks on every call, in a direct chat, a workflow and a bkit-manage run. Cursor: the hook's verdict is `ask` in a direct chat and a workflow and a refusal in a bkit-manage run until a Cursor verification run passes, but Cursor runs no bkit hook today (`.cursor/hooks.json` names the unknown `sessionStop` event), so no prompt appears. Codex, OpenCode and Antigravity: allowed outside a bkit-manage run, a hard deny inside one (the owner answers from a terminal) unless the verification record below gives the host `host rule`. Every other spelling the guard reads as an owner answer is a hard deny on every host and in every mode: bare `bkit`, a relative or unquoted path, a program word the guard cannot read (`"$B"`, `"$(which bkit)"`), `pnpm`, `npx` or `node …/cli.js`, `--by owner`, a quoted or variable value, `--by=owner` after another flag, `cd …;`, a wrapper or a `VAR=` prefix. Its fix names the retry: `npx bkit` on Codex, otherwise the resolved path in double quotes, `decisions apply --by=owner`, then the original command's other flags in their order. An owner answer chained in one command with another guarded command (a production, refused-once, secret-read or fetch hit) is a hard deny on every host; the agent runs the owner answer as a call of its own | Claude Code: hook plus four generated `permissions.ask` rows, `Bash("/*/bkit" decisions apply --by=owner)` and `Bash("/*/bkit" decisions apply --by=owner *)`, each also after `cd * && `. No row starts with a bare `*`, so a command that only quotes the phrase (an `echo`, a commit message, a `gh` comment body) raises no prompt. OpenCode: hook plus the same four globs as `"ask"` in `permission.bash`, written before the deny globs so every deny glob wins under last-match order. Codex: hook plus two flag-first `prefix_rule` entries with `decision = "prompt"` in `.codex/rules/bkit.rules`, naming `npx bkit decisions apply --by=owner` and `--by owner`. Codex uses `npx bkit` because its command shell has no `node_modules/.bin` on `PATH` and its prompt rule matches fixed words. The guard accepts only `--by=owner` first and keeps the managed-run refusal. Cursor: hook only (no project-level ask rule is confirmed for `.cursor/cli.json`). Antigravity: hook only |
 | Secret files | Read tool; shell reads on all five hosts | Read tool: deny a private-key file (Claude and OpenCode: `*.pem` / `*.p12` / `id_rsa`; Antigravity and Cursor: the key files of § Permissions / auto-approve, shell row), refuse `.env` / `.env.*` once. Read-tool `.env` exceptions: OpenCode 2.6.5's `read` tool reads it with no refusal; Grok Build reads it with no refusal (Cursor gaps above); on Antigravity CLI 1.6.1 the guardrails refusal and ReadGuard block each other's retry of `read_file .env`, and Antigravity's own `File access` prompt then appears. Shell read (`shellSecretRead` in `classifyShell`): refused once on Claude, Antigravity, Cursor (gaps above) and OpenCode, and the identical retry runs; on every host a command that prints or sends a private key's content is denied on every call (hard deny, `privateKeyContentRead`; `cat probe.pem` denied live on Codex 0.179.0); an `.env` read, and a command that names a key file through a program that does not read it (`git rm`, `git add`, `git commit -m`), are refused once on every host, Codex included, and the identical retry runs; `ls` / `stat` / `rm` / `mv` naming a key file pass | No `Bash(...)` or `permission.bash` globs on Claude or OpenCode (§ Permissions / auto-approve); parsed shell secret reads go through `bkit-guardrails` on all five hosts |
 | Network | `curl` / `wget`, fetch tool | refused once unless host in allowlist (§ Network allowlist); a call that carries a secret-named variable is a hard deny instead (Destructive commands row) | Refused once on every host (`fetch` in `classifyShell`) except Cursor (gaps above); the identical retry runs. OpenCode 2.6.5 also holds a `webfetch` to an allowlisted host once |
 | Shell-as-edit-channel | A known writer (`sed -i`, `tee`, `cp` / `mv`, `prettier --write`, … — § GateGuard), redirect into a source file; script runners stay silent; targets under the repo-root `tmp/` or in a system temp folder get nothing; any other path outside the repository keeps the advisory | Advisory: edit skips pre-edit gates | Claude, Codex and Antigravity; Antigravity holds the first call once with the advisory, and the identical retry runs. Not on Cursor (gaps above), and OpenCode 2.6.5 runs `sed -i` with no advisory |
diff --git a/.bkit/version b/.bkit/version
index e509c286d..6cfe165d7 100644
--- a/.bkit/version
+++ b/.bkit/version
@@ -208,19 +208,19 @@
     ".bkit/comparison.md": "b4592c68b02e3071c12f11f6079c6a9aa0122a0decf027c3d5f769c0197d8f5f",
     ".bkit/install.md": "a1869ab07bd9cd97c75174767fdcaa73304a2d859ab7865d65408ac925d1ddb2",
     ".bkit/jsonl.md": "08b002e29ee74d94dc07b8c295196c08ea14a43b4eae1bbed6d3bba49292b1fa",
-    ".bkit/providers.md": "2e39911a67a7595ed6917b352868c890983c80a0c9cd2b3ec29a0976a67c74de",
+    ".bkit/providers.md": "d87a8e0dc84595e887943be377d996c2723d097f5722861e05524a737284511f",
     ".bkit/prompts.md": "c14b333f45dbc028583a2100518075062f4d9200e3d1a8610ffdf19e4c572754",
     ".bkit/trackers.md": "dd9c40bb95431a45bd7a2fe13fdfe693f4c0b05e4cdc421bcf6bdacb0efd0112",
     ".bkit/workflows.md": "c9c97fdfeb14dc0576da1d36486eb9c3071e39d18889189a1b06d33876dbd6eb",
     ".bkit/README.md": "71e10895871c0d5f499660f9ba4e877f9b8530c5068485ee02c8563113079119",
     ".cursor/rules/bkit-rules.mdc": "2827aff70e507fe2c146d0803b4d8e0d2d38568e92389d08cbaef20cc549f33a",
     ".claude/hooks/bkit-gateguard.cjs": "a1200dc2f9c6ae8db56a9a1aa4517d59a41a0574bf8be6b89985b3aa252fe0ad",
-    ".claude/hooks/bkit-guardrails.cjs": "f7748dcccfd6b3fac1cc0a96077230f7797f0bfcbb6d1143a62fc5e395834774",
+    ".claude/hooks/bkit-guardrails.cjs": "ada281ae4cd4de63f762b77800a0450a50fb1198b9a64e505e501835f5120aa3",
     ".claude/hooks/bkit-preflight.sh": "94c34636ab580f0c06f771e4f1cf74b2b11c34ba45bd4cbb84a6176cdb542ff2",
     ".codex/hooks/bkit-gateguard.cjs": "6c0ecdd4ad8b803bf2f0d28b3037fa8ea029cd765b7ae82f943b8865413a1e10",
-    ".codex/hooks/bkit-guardrails.cjs": "53722444f70c823a610fec2bc6d428de04b977fcd7abe42a86d3b528fc2992d9",
+    ".codex/hooks/bkit-guardrails.cjs": "c529c4cc0a310aac060ae4ea87b0cc69ad2b16c075a369d98287f8f965985454",
     ".cursor/hooks/bkit-gateguard.cjs": "d3f5d19cee40c8e03666f8c902de6cfdcef14262c7d4d7bab82c2907453f9469",
-    ".cursor/hooks/bkit-guardrails.cjs": "3e79e9af7df9f6e347de0b09e29eb5ed6ddcf5b2e03b08b3b772bcfd92c1ac5c",
+    ".cursor/hooks/bkit-guardrails.cjs": "a1047b20fa7a6af3c23c726821ca2cd97c727c69e89da03b497201750bb16d9a",
     ".cursor/hooks/bkit-preflight.sh": "5e733a3e7b2433968b3af43fb8c942e3f16e10f1476a7fe3f60ab856d8190314",
     ".opencode/plugin/bkit-gateguard.js": "6c914c24a3a654d58b75ebbb03ff372692eddcf266294ba28becc007532384ea",
     ".bkit/LICENSE.md": "d17aa8e9fd138c3656be530cc487460a56a27294659b035db62f40bd1d118cfd",
@@ -260,8 +260,8 @@
     ".cursor/agents/bkit-build-plan-tasks.md": "91458a327dcfee4bc6ef5c1b5aedec7af0471c8708bc3ec0c35497c59eba9e30",
     ".opencode/agents/bkit-build-plan-tasks.md": "66f3a05c91f2798e2885105a8238c5aa33a28e6114fa4d41c0c959d0d1110ae1",
     ".codex/agents/bkit-build-plan-tasks.toml": "ff9df54095b115360f6c8c14da5a1f033955d9cabbae063ee80ec5f298c9520d",
-    ".opencode/plugin/bkit-guardrails.js": "3e1d86d11bff61c34d3be47cb37696719a27262ec8ada5139b1a5743753701c2",
-    ".codex/rules/bkit.rules": "b571626bab5ea63a25f86295fac70c8ec7a872ae13a25a9b6e1fc2a3c4e44526"
+    ".opencode/plugin/bkit-guardrails.js": "98b1fa861d63044c818c7b06a5307f6feb65446aa9ec5ea2d7d58a3c296e90a2",
+    ".codex/rules/bkit.rules": "9e5bbc98c3fdd7694a61194be08335e1e885882585cb7789f6e901ce8c9b5134"
   },
   "claudeAllowDerived": [
     "WebFetch(domain:12factor.net)",
diff --git a/.claude/hooks/bkit-guardrails.cjs b/.claude/hooks/bkit-guardrails.cjs
index 7543023db..2d86c2ab8 100644
--- a/.claude/hooks/bkit-guardrails.cjs
+++ b/.claude/hooks/bkit-guardrails.cjs
@@ -4144,13 +4144,22 @@ const OWNER_STANDARD_FORM =
  * Whether the trimmed command `text` (parsed as `cmds`) is the standard owner answer for the
  * bkit CLI at `bkit`: the owner answer alone, or after one `cd`.
  */
-function isStandardOwnerAnswer(text, cmds, bkit) {
-  const m = OWNER_STANDARD_FORM.exec(text);
-  if (!m || m[1] !== bkit) return false;
+function isStandardOwnerAnswer(text, cmds, bkit, host) {
+  const m =
+    host === "codex"
+      ? /^(?:cd[ \t]+[^;&|<>`$()\n]+?[ \t]+&&[ \t]+)?npx[ \t]+bkit[ \t]+decisions[ \t]+apply[ \t]+--by=owner(?=[ \t]|$)/.exec(
+          text,
+        )
+      : OWNER_STANDARD_FORM.exec(text);
+  if (!m || (host !== "codex" && m[1] !== bkit)) return false;
   const answer = cmds[cmds.length - 1];
   const lead = cmds.slice(0, -1);
   if (lead.length > 1 || lead.some((x) => x.program !== "cd")) return false;
-  return Boolean(answer) && answer.words[0] === bkit && answer.prefix.length === 0;
+  return (
+    Boolean(answer) &&
+    answer.words[0] === (host === "codex" ? "npx" : bkit) &&
+    answer.prefix.length === 0
+  );
 }
 
 /** A word that holds no shell syntax, so it needs no quotes. */
@@ -4166,7 +4175,7 @@ function shellWord(word) {
  * The standard form of the owner answer in `cmds` for the bkit CLI at `bkit`: the path in double
  * quotes, `decisions apply --by=owner`, then the command's other flags in their order.
  */
-function ownerRetry(rule, cmds, bkit) {
+function ownerRetry(rule, cmds, bkit, host) {
   const c = cmds.find((x) => tierRuleHits(rule, x, null, [], null, undefined));
   const head = c ? ownerAnswerHead(rule, c) : -1;
   const rest = head < 0 ? [] : c.words.slice(head + 1 + rule.subwords.length);
@@ -4174,7 +4183,7 @@ function ownerRetry(rule, cmds, bkit) {
     (w, i) => w !== rule.flag && !w.startsWith(`${rule.flag}=`) && rest[i - 1] !== rule.flag,
   );
   return [
-    `"${bkit}" ${rule.subwords.join(" ")} ${rule.flag}=${rule.value}`,
+    `${host === "codex" ? "npx bkit" : `"${bkit}"`} ${rule.subwords.join(" ")} ${rule.flag}=${rule.value}`,
     ...flags.map(shellWord),
   ].join(" ");
 }
@@ -4259,11 +4268,11 @@ function classifyShell(c, host, ctx) {
       });
     }
     const bkit = ownerBkitPath(ctx);
-    if (!isStandardOwnerAnswer(String(c).trim(), cmds, bkit)) {
+    if (!isStandardOwnerAnswer(String(c).trim(), cmds, bkit, host)) {
       return hardVerdict({
         id: ownerApply.id,
         what: `${ownerApply.what} not in the standard form`,
-        fix: `Run the owner answer in the standard form, as a call of its own: ${ownerRetry(ownerApply, cmds, bkit)}`,
+        fix: `Run the owner answer in the standard form, as a call of its own: ${ownerRetry(ownerApply, cmds, bkit, host)}`,
       });
     }
   }
diff --git a/.codex/hooks/bkit-guardrails.cjs b/.codex/hooks/bkit-guardrails.cjs
index 13acd90d8..1d61f4e60 100644
--- a/.codex/hooks/bkit-guardrails.cjs
+++ b/.codex/hooks/bkit-guardrails.cjs
@@ -4142,13 +4142,22 @@ const OWNER_STANDARD_FORM =
  * Whether the trimmed command `text` (parsed as `cmds`) is the standard owner answer for the
  * bkit CLI at `bkit`: the owner answer alone, or after one `cd`.
  */
-function isStandardOwnerAnswer(text, cmds, bkit) {
-  const m = OWNER_STANDARD_FORM.exec(text);
-  if (!m || m[1] !== bkit) return false;
+function isStandardOwnerAnswer(text, cmds, bkit, host) {
+  const m =
+    host === "codex"
+      ? /^(?:cd[ \t]+[^;&|<>`$()\n]+?[ \t]+&&[ \t]+)?npx[ \t]+bkit[ \t]+decisions[ \t]+apply[ \t]+--by=owner(?=[ \t]|$)/.exec(
+          text,
+        )
+      : OWNER_STANDARD_FORM.exec(text);
+  if (!m || (host !== "codex" && m[1] !== bkit)) return false;
   const answer = cmds[cmds.length - 1];
   const lead = cmds.slice(0, -1);
   if (lead.length > 1 || lead.some((x) => x.program !== "cd")) return false;
-  return Boolean(answer) && answer.words[0] === bkit && answer.prefix.length === 0;
+  return (
+    Boolean(answer) &&
+    answer.words[0] === (host === "codex" ? "npx" : bkit) &&
+    answer.prefix.length === 0
+  );
 }
 
 /** A word that holds no shell syntax, so it needs no quotes. */
@@ -4164,7 +4173,7 @@ function shellWord(word) {
  * The standard form of the owner answer in `cmds` for the bkit CLI at `bkit`: the path in double
  * quotes, `decisions apply --by=owner`, then the command's other flags in their order.
  */
-function ownerRetry(rule, cmds, bkit) {
+function ownerRetry(rule, cmds, bkit, host) {
   const c = cmds.find((x) => tierRuleHits(rule, x, null, [], null, undefined));
   const head = c ? ownerAnswerHead(rule, c) : -1;
   const rest = head < 0 ? [] : c.words.slice(head + 1 + rule.subwords.length);
@@ -4172,7 +4181,7 @@ function ownerRetry(rule, cmds, bkit) {
     (w, i) => w !== rule.flag && !w.startsWith(`${rule.flag}=`) && rest[i - 1] !== rule.flag,
   );
   return [
-    `"${bkit}" ${rule.subwords.join(" ")} ${rule.flag}=${rule.value}`,
+    `${host === "codex" ? "npx bkit" : `"${bkit}"`} ${rule.subwords.join(" ")} ${rule.flag}=${rule.value}`,
     ...flags.map(shellWord),
   ].join(" ");
 }
@@ -4257,11 +4266,11 @@ function classifyShell(c, host, ctx) {
       });
     }
     const bkit = ownerBkitPath(ctx);
-    if (!isStandardOwnerAnswer(String(c).trim(), cmds, bkit)) {
+    if (!isStandardOwnerAnswer(String(c).trim(), cmds, bkit, host)) {
       return hardVerdict({
         id: ownerApply.id,
         what: `${ownerApply.what} not in the standard form`,
-        fix: `Run the owner answer in the standard form, as a call of its own: ${ownerRetry(ownerApply, cmds, bkit)}`,
+        fix: `Run the owner answer in the standard form, as a call of its own: ${ownerRetry(ownerApply, cmds, bkit, host)}`,
       });
     }
   }
diff --git a/.codex/rules/bkit.rules b/.codex/rules/bkit.rules
index ba610cc01..c9623fef3 100644
--- a/.codex/rules/bkit.rules
+++ b/.codex/rules/bkit.rules
@@ -116,17 +116,17 @@ prefix_rule(
 )
 
 prefix_rule(
-    pattern = ["bkit", "decisions", "apply", "--by=owner"],
+    pattern = ["npx", "bkit", "decisions", "apply", "--by=owner"],
     decision = "prompt",
     justification = "bkit decisions apply --by=owner records an answer as the owner: only the owner approves it.",
-    match = ["bkit decisions apply --by=owner --file=d.md --answer=Q1=A"],
-    not_match = ["bkit decisions apply --by=worker --file=d.md --answer=Q1=A"],
+    match = ["npx bkit decisions apply --by=owner --file=d.md --answer=Q1=A"],
+    not_match = ["npx bkit decisions apply --by=worker --file=d.md --answer=Q1=A"],
 )
 
 prefix_rule(
-    pattern = ["bkit", "decisions", "apply", "--by", "owner"],
+    pattern = ["npx", "bkit", "decisions", "apply", "--by", "owner"],
     decision = "prompt",
     justification = "bkit decisions apply --by=owner records an answer as the owner: only the owner approves it.",
-    match = ["bkit decisions apply --by owner --file=d.md --answer=Q1=A"],
-    not_match = ["bkit decisions apply --by=worker --file=d.md --answer=Q1=A"],
+    match = ["npx bkit decisions apply --by owner --file=d.md --answer=Q1=A"],
+    not_match = ["npx bkit decisions apply --by=worker --file=d.md --answer=Q1=A"],
 )
diff --git a/.cursor/hooks/bkit-guardrails.cjs b/.cursor/hooks/bkit-guardrails.cjs
index 3d1bc5eac..dec18b1e7 100644
--- a/.cursor/hooks/bkit-guardrails.cjs
+++ b/.cursor/hooks/bkit-guardrails.cjs
@@ -4132,13 +4132,22 @@ const OWNER_STANDARD_FORM =
  * Whether the trimmed command `text` (parsed as `cmds`) is the standard owner answer for the
  * bkit CLI at `bkit`: the owner answer alone, or after one `cd`.
  */
-function isStandardOwnerAnswer(text, cmds, bkit) {
-  const m = OWNER_STANDARD_FORM.exec(text);
-  if (!m || m[1] !== bkit) return false;
+function isStandardOwnerAnswer(text, cmds, bkit, host) {
+  const m =
+    host === "codex"
+      ? /^(?:cd[ \t]+[^;&|<>`$()\n]+?[ \t]+&&[ \t]+)?npx[ \t]+bkit[ \t]+decisions[ \t]+apply[ \t]+--by=owner(?=[ \t]|$)/.exec(
+          text,
+        )
+      : OWNER_STANDARD_FORM.exec(text);
+  if (!m || (host !== "codex" && m[1] !== bkit)) return false;
   const answer = cmds[cmds.length - 1];
   const lead = cmds.slice(0, -1);
   if (lead.length > 1 || lead.some((x) => x.program !== "cd")) return false;
-  return Boolean(answer) && answer.words[0] === bkit && answer.prefix.length === 0;
+  return (
+    Boolean(answer) &&
+    answer.words[0] === (host === "codex" ? "npx" : bkit) &&
+    answer.prefix.length === 0
+  );
 }
 
 /** A word that holds no shell syntax, so it needs no quotes. */
@@ -4154,7 +4163,7 @@ function shellWord(word) {
  * The standard form of the owner answer in `cmds` for the bkit CLI at `bkit`: the path in double
  * quotes, `decisions apply --by=owner`, then the command's other flags in their order.
  */
-function ownerRetry(rule, cmds, bkit) {
+function ownerRetry(rule, cmds, bkit, host) {
   const c = cmds.find((x) => tierRuleHits(rule, x, null, [], null, undefined));
   const head = c ? ownerAnswerHead(rule, c) : -1;
   const rest = head < 0 ? [] : c.words.slice(head + 1 + rule.subwords.length);
@@ -4162,7 +4171,7 @@ function ownerRetry(rule, cmds, bkit) {
     (w, i) => w !== rule.flag && !w.startsWith(`${rule.flag}=`) && rest[i - 1] !== rule.flag,
   );
   return [
-    `"${bkit}" ${rule.subwords.join(" ")} ${rule.flag}=${rule.value}`,
+    `${host === "codex" ? "npx bkit" : `"${bkit}"`} ${rule.subwords.join(" ")} ${rule.flag}=${rule.value}`,
     ...flags.map(shellWord),
   ].join(" ");
 }
@@ -4247,11 +4256,11 @@ function classifyShell(c, host, ctx) {
       });
     }
     const bkit = ownerBkitPath(ctx);
-    if (!isStandardOwnerAnswer(String(c).trim(), cmds, bkit)) {
+    if (!isStandardOwnerAnswer(String(c).trim(), cmds, bkit, host)) {
       return hardVerdict({
         id: ownerApply.id,
         what: `${ownerApply.what} not in the standard form`,
-        fix: `Run the owner answer in the standard form, as a call of its own: ${ownerRetry(ownerApply, cmds, bkit)}`,
+        fix: `Run the owner answer in the standard form, as a call of its own: ${ownerRetry(ownerApply, cmds, bkit, host)}`,
       });
     }
   }
diff --git a/.opencode/plugin/bkit-guardrails.js b/.opencode/plugin/bkit-guardrails.js
index 4234955ca..9223ca370 100644
--- a/.opencode/plugin/bkit-guardrails.js
+++ b/.opencode/plugin/bkit-guardrails.js
@@ -4137,13 +4137,22 @@ const OWNER_STANDARD_FORM =
  * Whether the trimmed command `text` (parsed as `cmds`) is the standard owner answer for the
  * bkit CLI at `bkit`: the owner answer alone, or after one `cd`.
  */
-function isStandardOwnerAnswer(text, cmds, bkit) {
-  const m = OWNER_STANDARD_FORM.exec(text);
-  if (!m || m[1] !== bkit) return false;
+function isStandardOwnerAnswer(text, cmds, bkit, host) {
+  const m =
+    host === "codex"
+      ? /^(?:cd[ \t]+[^;&|<>`$()\n]+?[ \t]+&&[ \t]+)?npx[ \t]+bkit[ \t]+decisions[ \t]+apply[ \t]+--by=owner(?=[ \t]|$)/.exec(
+          text,
+        )
+      : OWNER_STANDARD_FORM.exec(text);
+  if (!m || (host !== "codex" && m[1] !== bkit)) return false;
   const answer = cmds[cmds.length - 1];
   const lead = cmds.slice(0, -1);
   if (lead.length > 1 || lead.some((x) => x.program !== "cd")) return false;
-  return Boolean(answer) && answer.words[0] === bkit && answer.prefix.length === 0;
+  return (
+    Boolean(answer) &&
+    answer.words[0] === (host === "codex" ? "npx" : bkit) &&
+    answer.prefix.length === 0
+  );
 }
 
 /** A word that holds no shell syntax, so it needs no quotes. */
@@ -4159,7 +4168,7 @@ function shellWord(word) {
  * The standard form of the owner answer in `cmds` for the bkit CLI at `bkit`: the path in double
  * quotes, `decisions apply --by=owner`, then the command's other flags in their order.
  */
-function ownerRetry(rule, cmds, bkit) {
+function ownerRetry(rule, cmds, bkit, host) {
   const c = cmds.find((x) => tierRuleHits(rule, x, null, [], null, undefined));
   const head = c ? ownerAnswerHead(rule, c) : -1;
   const rest = head < 0 ? [] : c.words.slice(head + 1 + rule.subwords.length);
@@ -4167,7 +4176,7 @@ function ownerRetry(rule, cmds, bkit) {
     (w, i) => w !== rule.flag && !w.startsWith(`${rule.flag}=`) && rest[i - 1] !== rule.flag,
   );
   return [
-    `"${bkit}" ${rule.subwords.join(" ")} ${rule.flag}=${rule.value}`,
+    `${host === "codex" ? "npx bkit" : `"${bkit}"`} ${rule.subwords.join(" ")} ${rule.flag}=${rule.value}`,
     ...flags.map(shellWord),
   ].join(" ");
 }
@@ -4252,11 +4261,11 @@ function classifyShell(c, host, ctx) {
       });
     }
     const bkit = ownerBkitPath(ctx);
-    if (!isStandardOwnerAnswer(String(c).trim(), cmds, bkit)) {
+    if (!isStandardOwnerAnswer(String(c).trim(), cmds, bkit, host)) {
       return hardVerdict({
         id: ownerApply.id,
         what: `${ownerApply.what} not in the standard form`,
-        fix: `Run the owner answer in the standard form, as a call of its own: ${ownerRetry(ownerApply, cmds, bkit)}`,
+        fix: `Run the owner answer in the standard form, as a call of its own: ${ownerRetry(ownerApply, cmds, bkit, host)}`,
       });
     }
   }
diff --git a/dist/checks/after/host-permissions.js b/dist/checks/after/host-permissions.js
index 957e1e42e..bf29839a6 100644
--- a/dist/checks/after/host-permissions.js
+++ b/dist/checks/after/host-permissions.js
@@ -163,7 +163,7 @@ function codexPromptCalls(text) {
     return out;
 }
 /** A Codex prompt rule `bkit install` writes for `--by=owner`, in either flag spelling. */
-const BKIT_OWNER_CODEX_RULE = /\bpattern\s*=\s*\[\s*"bkit",\s*"decisions",\s*"apply",\s*(?:"--by=owner"|"--by",\s*"owner")\s*\]/;
+const BKIT_OWNER_CODEX_RULE = /\bpattern\s*=\s*\[\s*"npx",\s*"bkit",\s*"decisions",\s*"apply",\s*(?:"--by=owner"|"--by",\s*"owner")\s*\]/;
 /**
  * A `--by=owner` `permissions.ask` row treated as bkit's own. It matches the four standard-form rows
  * `bkit install` writes: a quoted absolute-path glob ending in `/bkit`, then
diff --git a/dist/install/shell-permissions.js b/dist/install/shell-permissions.js
index 94db94313..9246386ed 100644
--- a/dist/install/shell-permissions.js
+++ b/dist/install/shell-permissions.js
@@ -479,8 +479,20 @@ const CANONICAL_REPRESENTATIVES = [
         cmd: "bkit decisions apply --by=owner",
         expect: "deny",
         surface: "allow",
+    },
+    {
+        cmd: "npx bkit decisions apply --by=owner",
+        expect: "deny",
+        surface: "allow",
+        hostSurface: { codex: "ask" },
+    },
+    {
+        cmd: "npx bkit decisions apply --by owner",
+        expect: "deny",
+        surface: "allow",
         hostSurface: { codex: "ask" },
     },
+    { cmd: "bkit decisions apply --by owner", expect: "deny", surface: "allow" },
     { cmd: "bkit decisions apply --file=d.md --by owner", expect: "deny", surface: "allow" },
     { cmd: "bkit decisions apply --by=worker", expect: "allow" },
     { cmd: "git reset --hard HEAD~1", expect: "deny", surface: "allow" },
@@ -682,15 +694,15 @@ function codexSpecsForTierRow(row) {
 }
 /**
  * The flag-first `prompt` rules of an ask row: Codex matches from the first word, so only the
- * bare program with the flag right after the subwords can be stated.
+ * npx bkit program with the flag right after the subwords can be stated.
  */
 function codexSpecsForAskRow(row) {
     const programs = row.programs ?? [];
     const head = programs.length === 1 ? programs[0] : programs;
     const words = row.subwords ?? [];
-    const prefix = [programs[0], ...words].join(" ");
+    const prefix = ["npx", programs[0], ...words].join(" ");
     return askFlagSpellings(row).map((flag) => ({
-        pattern: [head, ...words, ...flag.split(" ")],
+        pattern: ["npx", head, ...words, ...flag.split(" ")],
         decision: "prompt",
         justification: `${row.what} records an answer as the owner: only the owner approves it.`,
         match: [`${prefix} ${flag} --file=d.md --answer=Q1=A`],
@@ -1034,8 +1046,7 @@ export function verifyShellPermissionParity(opts) {
             findings.push(`codex rule ${label}: decision is neither "forbidden" nor "prompt"`);
         }
         const effect = rule.decision === "prompt" ? "ask" : "deny";
-        // a prompt rule names a bare spelling, which the guard refuses: only the standard form, a
-        // quoted path a prefix rule cannot state, gets the guard's ask
+        // Codex prompt rules name its npx standard form; the Cursor classifier used here refuses it.
         const hookEffect = "deny";
         for (const sample of codexPatternSamples(rule.pattern)) {
             if (evaluateCodexShellVerdict(codexText, sample) !== effect) {
