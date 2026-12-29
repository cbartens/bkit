diff --git a/.agents/plugins/bkit/hooks/bkit-gateguard.cjs b/.agents/plugins/bkit/hooks/bkit-gateguard.cjs
index 9c8a4f5b4..499ec0ad3 100644
--- a/.agents/plugins/bkit/hooks/bkit-gateguard.cjs
+++ b/.agents/plugins/bkit/hooks/bkit-gateguard.cjs
@@ -113,12 +113,6 @@ function composeAdvice(v, host, budget, call = {}) {
         selected: [],
       };
     case "ask":
-      if (v.id === "decisions-apply-owner") {
-        return {
-          text: `bkit guardrails: this command records an answer as the owner (${v.what}). Only the owner approves it: allow it only if the owner gave this answer in the chat.\nCommand: ${shown}`,
-          selected: [],
-        };
-      }
       return {
         text: `bkit guardrails: this is a production command (${v.what}). The rule is in .agents/rules.md § Git, CI & Merges.\nCommand: ${shown}`,
         selected: [],
diff --git a/.agents/plugins/bkit/hooks/bkit-guardrails.cjs b/.agents/plugins/bkit/hooks/bkit-guardrails.cjs
index b42351391..aae484af0 100644
--- a/.agents/plugins/bkit/hooks/bkit-guardrails.cjs
+++ b/.agents/plugins/bkit/hooks/bkit-guardrails.cjs
@@ -93,12 +93,6 @@ function composeAdvice(v, host, budget, call = {}) {
         selected: [],
       };
     case "ask":
-      if (v.id === "decisions-apply-owner") {
-        return {
-          text: `bkit guardrails: this command records an answer as the owner (${v.what}). Only the owner approves it: allow it only if the owner gave this answer in the chat.\nCommand: ${shown}`,
-          selected: [],
-        };
-      }
       return {
         text: `bkit guardrails: this is a production command (${v.what}). The rule is in .agents/rules.md § Git, CI & Merges.\nCommand: ${shown}`,
         selected: [],
@@ -2991,18 +2985,6 @@ const SHELL_TIER_TABLE = [
     sub: "checkout",
     what: "a branch switch in the main checkout",
   },
-  {
-    id: "decisions-apply-owner",
-    tier: "ask",
-    backstop: false,
-    kind: "decisions-owner",
-    programs: ["bkit"],
-    cliScripts: ["cli.js", "cli.ts"],
-    subwords: ["decisions", "apply"],
-    flag: "--by",
-    value: "owner",
-    what: "bkit decisions apply --by=owner",
-  },
   {
     id: "git-stash",
     tier: "refuse-once",
@@ -3255,33 +3237,6 @@ function gitRuleHits(rule, g, ctx, target) {
   return rule.kind === "git-rebase" && (g.short.has(rule.shortFlag) || g.long.has(rule.longFlag));
 }
 
-/**
- * Whether `words` carry `flag` (`--by=owner` or `--by owner`, the two forms the CLI parses) with
- * `value`, or with a value the guard cannot read (`$WHO`, a command substitution).
- */
-function flagValueIs(words, flag, value) {
-  return words.some((w, i) => {
-    let given = null;
-    if (w === flag) given = words[i + 1];
-    else if (w.startsWith(flag + "=")) given = w.slice(flag.length + 1);
-    return given !== null && given !== undefined && (given === value || /[$`]/.test(given));
-  });
-}
-
-/**
- * The index of the bkit program word followed by the `decisions-owner` row's subwords in the
- * parsed command `c`, or -1. A program word the guard cannot read (`"$B"`, `"$(which bkit)"`)
- * counts as bkit.
- */
-function ownerAnswerHead(rule, c) {
-  return c.words.findIndex((w, i) => {
-    const base = programName(w);
-    const head =
-      rule.programs.includes(base) || rule.cliScripts.includes(base) || (c.dyn || []).includes(w);
-    return head && rule.subwords.every((sw, k) => c.words[i + 1 + k] === sw);
-  });
-}
-
 /** Whether one parsed command (`c`, its git parse `g`, its operands `ops`) matches a `SHELL_TIER_TABLE` row. */
 function tierRuleHits(rule, c, g, ops, ctx, target) {
   switch (rule.kind) {
@@ -3292,8 +3247,6 @@ function tierRuleHits(rule, c, g, ops, ctx, target) {
     case "git-switch":
     case "git-rebase":
       return Boolean(g) && gitRuleHits(rule, g, ctx, target);
-    case "decisions-owner":
-      return flagValueIs(c.words, rule.flag, rule.value) && ownerAnswerHead(rule, c) >= 0;
     case "program-ops":
       return rule.programs.includes(c.program) && ops[0] === rule.operand;
     case "global-install":
@@ -4092,250 +4045,6 @@ function protectedWhat(hit, one, held) {
 /** Hosts that can show a prompt to the person in the chat. */
 const PROMPTING_HOSTS = ["claude", "cursor"];
 
-/** Hosts whose bkit hook asks for the owner answer; the other hosts ask through their own rule. */
-const OWNER_ASK_HOSTS = [...PROMPTING_HOSTS, "antigravity"];
-
-/**
- * Whether Codex can match its `prompt` rule against `text`: the rule covers only plain and quoted
- * words joined by `&&`, so any other command may run without a prompt.
- */
-function codexReadsCommand(text) {
-  const words = text.replace(/'[^']*'|"[^"$`\\]*"/g, "w");
-  return !/["'`$\\<>(){}\n]|[ \t]#|(?:^|[^&])&(?:[^&]|$)/.test(words);
-}
-
-/**
- * The globs that match the standard owner answer of the `decisions-owner` row `rule`, up to the
- * flag's value: a double-quoted absolute path ending in the program name, the subwords, then the
- * flag, with and without a `cd * && ` prefix. A host's own ask rows are built from these.
- */
-function ownerAnswerGlobs(rule) {
-  return rule.programs.flatMap((program) => {
-    const answer = `"/*/${program}" ${rule.subwords.join(" ")} ${rule.flag}=${rule.value}`;
-    return [answer, `cd * && ${answer}`];
-  });
-}
-
-/**
- * The `policies` rows of `.opencode/opencode.json` that make OpenCode put the standard owner
- * answer of the `decisions-owner` row `rule` to a person, also when it runs with `--auto`.
- */
-function opencodeOwnerPolicies(rule) {
-  return ownerAnswerGlobs(rule).map((glob) => ({
-    action: "experimental.tool.auto",
-    resource: `shell:${glob}*`,
-    effect: "deny",
-  }));
-}
-
-/** The top folder of the checkout a call runs in. */
-function callCheckout(ctx) {
-  return path.resolve((ctx.guard && ctx.guard.root) || ctx.root || ctx.cwd || process.cwd());
-}
-
-/** The text of `file`: empty when it does not exist, null when it exists and cannot be read. */
-function hostConfigText(file) {
-  if (typeof fs === "undefined") return null;
-  try {
-    return fs.readFileSync(file, "utf8");
-  } catch (err) {
-    return err.code === "ENOENT" || err.code === "ENOTDIR" ? "" : null;
-  }
-}
-
-/**
- * Whether the `.opencode/opencode.json` under `root` holds every row of `opencodeOwnerPolicies`
- * with no later row of the same action that has another effect: the last matching row wins. A
- * config that cannot be read or parsed does not.
- */
-function opencodeConfigAsks(root) {
-  let config;
-  try {
-    config = JSON.parse(hostConfigText(path.join(root, ".opencode", "opencode.json")) || "{}");
-  } catch (err) {
-    if (err instanceof SyntaxError) return false;
-    throw err;
-  }
-  if (!config || !Array.isArray(config.policies)) return false;
-  const wanted = opencodeOwnerPolicies(SHELL_TIER_TABLE.find((r) => r.kind === "decisions-owner"));
-  const { action, effect } = wanted[0];
-  const held = config.policies.filter((p) => p && p.action === action);
-  const last = held.slice(held.findLastIndex((p) => p.effect !== effect) + 1);
-  return wanted.every((row) => last.some((p) => p.resource === row.resource));
-}
-
-/**
- * The first OpenCode config that may overrule the rows in the checkout at `root`: one that names
- * `experimental.tool.auto`, or that exists and cannot be read; null when there is none. OpenCode
- * ranks these above `<root>/.opencode/opencode.json`: its global folder, the `OPENCODE_CONFIG`
- * file, `opencode.json(c)` in `cwd` and every folder above it, and the `.opencode` folders above
- * `root`, where one that itself holds bkit's rows still asks. `OPENCODE_CONFIG_CONTENT` counts too.
- */
-function opencodeOverride(root, cwd) {
-  const env = process.env;
-  const pair = (dir) => ["opencode.json", "opencode.jsonc"].map((name) => path.join(dir, name));
-  const above = (dir) =>
-    path.dirname(dir) === dir ? [] : [path.dirname(dir), ...above(path.dirname(dir))];
-  const files = [
-    ...pair(
-      env.OPENCODE_CONFIG_DIR ||
-        path.join(env.XDG_CONFIG_HOME || path.join(os.homedir(), ".config"), "opencode"),
-    ),
-    ...(env.OPENCODE_CONFIG ? [path.resolve(env.OPENCODE_CONFIG)] : []),
-    ...[cwd, ...above(cwd)].flatMap(pair),
-    ...above(root)
-      .filter((dir) => !opencodeConfigAsks(dir))
-      .flatMap((dir) => pair(path.join(dir, ".opencode"))),
-  ];
-  const mayAllow = (text) => text === null || text.includes("experimental.tool.auto");
-  const found = files.find((file) => mayAllow(hostConfigText(file)));
-  if (found) return found;
-  return mayAllow(env.OPENCODE_CONFIG_CONTENT || "") ? "OPENCODE_CONFIG_CONTENT" : null;
-}
-
-/** Whether the bkit rules file in the checkout at `root` makes Codex prompt for the standard owner answer. */
-function codexRulesAsk(root) {
-  const rule = SHELL_TIER_TABLE.find((r) => r.kind === "decisions-owner");
-  const words = ["npx", ...rule.programs, ...rule.subwords, `${rule.flag}=${rule.value}`];
-  const pattern = words.map((word) => JSON.stringify(word)).join(", ");
-  const text = hostConfigText(path.join(root, ".codex", "rules", "bkit.rules")) || "";
-  return text.includes(`\n    pattern = [${pattern}],\n    decision = "prompt",`);
-}
-
-/**
- * What keeps `host` from being certain to put the standard owner answer `command` to a person in a
- * managed run, as the step that changes it; null when bkit's own hook asks there
- * (`OWNER_ASK_HOSTS`) or the settings the guard can read show that the host's own rule asks.
- */
-function ownerPromptGap(host, command, ctx) {
-  if (OWNER_ASK_HOSTS.includes(host)) return null;
-  if (host === "codex") {
-    const reviewer = ctx.approvalsReviewer && ctx.approvalsReviewer();
-    if (!reviewer) {
-      return "bkit could not read the approvals reviewer from this chat's session log, so ask the owner to start a new chat.";
-    }
-    if (reviewer !== "user") {
-      return 'Ask the owner to set `approvals_reviewer = "user"` in `~/.codex/config.toml` and start a new chat.';
-    }
-    if (!codexRulesAsk(callCheckout(ctx))) {
-      return "Ask the owner to run `bkit upgrade`, which writes the rule that makes Codex ask to `.codex/rules/bkit.rules`, and to start a new chat.";
-    }
-    if (codexReadsCommand(command.trim())) return null;
-    return "Codex asks only for a plain command, so repeat it with no redirect, variable or substitution, and no backslash.";
-  }
-  if (host === "opencode") {
-    const root = callCheckout(ctx);
-    if (!opencodeConfigAsks(root)) {
-      return "Ask the owner to run `bkit upgrade`, which puts bkit's `experimental.tool.auto` rows last in `policies` of `.opencode/opencode.json`, and then to restart OpenCode.";
-    }
-    const skip = ["OPENCODE_CONFIG_PROJECT_DISABLE", "OPENCODE_DISABLE_PROJECT_CONFIG"].find(
-      (name) => !/^(?:0|false)?$/i.test(process.env[name] || ""),
-    );
-    if (skip) {
-      return `\`${skip}\` makes OpenCode skip the project config that holds bkit's rows. Ask the owner to unset it and restart OpenCode.`;
-    }
-    const override = opencodeOverride(root, path.resolve(ctx.cwd || root));
-    if (override) {
-      return `\`${override}\` sets an \`experimental.tool.auto\` policy or cannot be read, so it may make OpenCode approve without asking. Ask the owner to take that policy out of it or make it readable, and then to restart OpenCode.`;
-    }
-    // the rows' globs match the command as written, with one space between words
-    if (/^(?:cd .+ && )?"[^"]+" decisions apply --by=owner/.test(command)) return null;
-    return "OpenCode asks only for the command with one space between words and none before it, so repeat it that way.";
-  }
-  return "No setting of this host lifts this.";
-}
-
-/**
- * The bkit CLI the standard owner answer names, for a call's `ctx`: in the main checkout (the
- * folder above `git rev-parse --git-common-dir`, so a worktree resolves to the main checkout),
- * `node_modules/.bin/bkit` when it exists, else the first executable `bkit` on PATH, else that
- * pinned path. It MUST match the engine's `resolveBkitBinary`, which workflows print as `{BKIT}`.
- * `ctx.bkitPath`, when given, is the answer; a host with no file system or `require` gets the
- * pinned path.
- */
-function ownerBkitPath(ctx) {
-  if (ctx && typeof ctx.bkitPath === "string") return ctx.bkitPath;
-  const cwd = (ctx && (ctx.cwd || ctx.root)) || process.cwd();
-  const canLook = typeof fs !== "undefined" && typeof require === "function";
-  let common = ctx && ctx.guard && ctx.guard.commonDir;
-  if (!common && canLook) {
-    const env = { ...process.env };
-    for (const key of ["GIT_DIR", "GIT_WORK_TREE", "GIT_INDEX_FILE"]) delete env[key];
-    const run = require("node:child_process").spawnSync(
-      "git",
-      ["rev-parse", "--path-format=absolute", "--git-common-dir"],
-      { cwd, env, encoding: "utf-8", timeout: 2000, stdio: ["ignore", "pipe", "ignore"] },
-    );
-    common = !run.error && run.status === 0 ? String(run.stdout).trim() : null;
-  }
-  const main = common ? path.dirname(common) : (ctx && ctx.root) || cwd;
-  const pinned = path.join(main, "node_modules", ".bin", "bkit");
-  if (!canLook || fs.existsSync(pinned)) return pinned;
-  for (const dir of String(process.env.PATH || "").split(path.delimiter)) {
-    if (dir === "") continue;
-    const candidate = path.join(dir, "bkit");
-    try {
-      fs.accessSync(candidate, fs.constants.X_OK);
-      return candidate;
-    } catch {
-      // not executable here: try the next PATH folder
-    }
-  }
-  return pinned;
-}
-
-/** The standard owner answer's text: an optional `cd <dir> && `, the bkit path in double quotes, `--by=owner` first. */
-const OWNER_STANDARD_FORM =
-  /^(?:cd[ \t]+[^;&|<>`$()\n]+?[ \t]+&&[ \t]+)?"([^"$`\\\n]+)"[ \t]+decisions[ \t]+apply[ \t]+--by=owner(?=[ \t]|$)/;
-
-/**
- * Whether the trimmed command `text` (parsed as `cmds`) is the standard owner answer for the
- * bkit CLI at `bkit`: the owner answer alone, or after one `cd`.
- */
-function isStandardOwnerAnswer(text, cmds, bkit, host) {
-  const m =
-    host === "codex"
-      ? /^(?:cd[ \t]+[^;&|<>`$()\n]+?[ \t]+&&[ \t]+)?npx[ \t]+bkit[ \t]+decisions[ \t]+apply[ \t]+--by=owner(?=[ \t]|$)/.exec(
-          text,
-        )
-      : OWNER_STANDARD_FORM.exec(text);
-  if (!m || (host !== "codex" && m[1] !== bkit)) return false;
-  const answer = cmds[cmds.length - 1];
-  const lead = cmds.slice(0, -1);
-  if (lead.length > 1 || lead.some((x) => x.program !== "cd")) return false;
-  return (
-    Boolean(answer) &&
-    answer.words[0] === (host === "codex" ? "npx" : bkit) &&
-    answer.prefix.length === 0
-  );
-}
-
-/** A word that holds no shell syntax, so it needs no quotes. */
-const SHELL_PLAIN_WORD = /^[A-Za-z0-9_@%+=:,./-]+$/;
-
-/** `word` as one shell word: as is when it holds no shell syntax, else single-quoted. */
-function shellWord(word) {
-  if (SHELL_PLAIN_WORD.test(word)) return word;
-  return "'" + word.split("'").join("'\\''") + "'";
-}
-
-/**
- * The standard form of the owner answer in `cmds` for the bkit CLI at `bkit`: the path in double
- * quotes, `decisions apply --by=owner`, then the command's other flags in their order.
- */
-function ownerRetry(rule, cmds, bkit, host) {
-  const c = cmds.find((x) => tierRuleHits(rule, x, null, [], null, undefined));
-  const head = c ? ownerAnswerHead(rule, c) : -1;
-  const rest = head < 0 ? [] : c.words.slice(head + 1 + rule.subwords.length);
-  const flags = rest.filter(
-    (w, i) => w !== rule.flag && !w.startsWith(`${rule.flag}=`) && rest[i - 1] !== rule.flag,
-  );
-  return [
-    `${host === "codex" ? "npx bkit" : `"${bkit}"`} ${rule.subwords.join(" ")} ${rule.flag}=${rule.value}`,
-    ...flags.map(shellWord),
-  ].join(" ");
-}
-
 /** A hard-deny verdict: refused on every call, on every host. */
 function hardVerdict(parts) {
   return { tier: "deny", table: "hard", ...parts };
@@ -4349,22 +4058,14 @@ function hardVerdict(parts) {
  *                                   the same command's edit evidence `edits`);
  *   `{ tier: "ask", id, what }`   — the production tier in a direct chat on a host that can
  *                                   prompt (`PROMPTING_HOSTS`), a hard deny everywhere else;
- *                                   the standard owner answer (`isStandardOwnerAnswer`) on a host
- *                                   whose bkit hook asks (`OWNER_ASK_HOSTS`); no verdict on the
- *                                   other hosts, whose own rule asks. In a managed run it is a
- *                                   hard deny where `ownerPromptGap` finds the host may not ask.
- *                                   An owner answer chained with another guarded command, or in
- *                                   any other form, is a hard deny whose `fix` names the
- *                                   standard form;
  *   `{ tier: "edit", edits }`     — the shell used as an edit channel (advisory only);
  *   null                          — nothing to say (the allow tier).
  * A lost-work row is hard unless `ctx.workAtRisk(paths, flags)` is false (`branchAtRisk` for
  * `git branch -D`); an absent check counts as at risk. With nothing at risk a lost-work or
  * cleanup row runs in a feature worktree and is refused once in the main checkout
  * (`ctx.guard.location`). `edits` is the evidence from `shellEditTargets`. `host` is the
- * hook's host; `ctx` is the call's `{ cwd, root, dirs, guard?, workAtRisk?, branchAtRisk?,
- * approvalsReviewer? }` (`hookContext` through `withGuardContext`). `approvalsReviewer()` is the
- * Codex chat's `approvals_reviewer`, read only for an owner answer in a managed run.
+ * hook's host; `ctx` is the call's `{ cwd, root, dirs, guard?, workAtRisk?, branchAtRisk? }`
+ * (`hookContext` through `withGuardContext`).
  */
 function classifyShell(c, host, ctx) {
   if (!c) return null;
@@ -4402,38 +4103,6 @@ function classifyShell(c, host, ctx) {
   const rows = hits.map((h) => h.rule);
   const checks = sharedChecks(ctx);
   const tiers = hits.map((h) => hitTier(h, guard.location, checks));
-  const ownerApply = rows.find((r) => r.kind === "decisions-owner");
-  if (ownerApply) {
-    const other =
-      rows.some((r, k) => r !== ownerApply && tiers[k] !== "allow") ||
-      shellSecretRead(cmds) ||
-      st.limit ||
-      (usesFetch(cmds) && !curlWgetHostAllowed(cmds, ctx.dirs));
-    if (other) {
-      return hardVerdict({
-        id: ownerApply.id,
-        what: `${ownerApply.what} chained with another guarded command`,
-        fix: "Run the owner answer as a call of its own, with no other command in the same call.",
-      });
-    }
-    const bkit = ownerBkitPath(ctx);
-    const text = String(c).trim();
-    if (!isStandardOwnerAnswer(text, cmds, bkit, host)) {
-      return hardVerdict({
-        id: ownerApply.id,
-        what: `${ownerApply.what} not in the standard form`,
-        fix: `Run the owner answer in the standard form, as a call of its own: ${ownerRetry(ownerApply, cmds, bkit, host)}`,
-      });
-    }
-    const gap = guard.mode === "managed" ? ownerPromptGap(host, String(c), ctx) : null;
-    if (gap !== null) {
-      return hardVerdict({
-        id: ownerApply.id,
-        what: ownerApply.what,
-        fix: `NEVER apply a decision as the owner from a bkit-manage run where the host may not ask a person first. ${gap} Or ask the owner to run this in a terminal: cd ${shellWord(st.baseCwd)} && ${text}`,
-      });
-    }
-  }
   const lostAt = tiers.indexOf("hard");
   if (lostAt >= 0) {
     // every hard hit is hard only because its checkout is unknown: committing would not help
@@ -4503,9 +4172,6 @@ function classifyShell(c, host, ctx) {
       fix: "NEVER run a production command from a workflow, a bkit-manage run or a host that cannot prompt. Run it from a direct Claude Code or Cursor chat.",
     });
   }
-  if (ownerApply && OWNER_ASK_HOSTS.includes(host)) {
-    return { tier: "ask", id: ownerApply.id, what: ownerApply.what };
-  }
   const once = rows[tiers.indexOf("refuse-once")];
   if (once) {
     return {
@@ -5332,9 +4998,8 @@ function decideRead(filePath, p) {
 
 /**
  * Entry point — pure. Takes the parsed hook payload, returns Antigravity's
- * `{ decision: "allow"|"deny"|"force_ask", reason? }`, or `null` when bkit has no opinion
- * (the caller decides what a no-opinion result means). The ask tier (the owner answer) is
- * `force_ask` on every call, which Antigravity puts to the person also when it auto-approves.
+ * `{ decision: "allow"|"deny", reason? }`, or `null` when bkit has no opinion
+ * (the caller decides what a no-opinion result means).
  */
 function bkitGuardrails(payload) {
   const p = fromAntigravityPayload(payload);
@@ -5351,7 +5016,7 @@ function bkitGuardrails(payload) {
   const ctx = withGuardContext(hookContext(p));
   const tier = classifyShell(cmd, "antigravity", ctx);
   if (!tier) return null;
-  const hold = tier.tier !== "deny" && tier.tier !== "ask";
+  const hold = tier.tier !== "deny";
   const advice = composeAdvice(tier, "antigravity", ADVICE_BUDGETS.antigravity, {
     command: cmd,
     ctx,
@@ -5360,7 +5025,7 @@ function bkitGuardrails(payload) {
     // The retry text the hold-once delivery appends counts against the budget.
     reserve: hold ? adviceSize(AG_RETRY_SUFFIX, ADVICE_BUDGETS.antigravity.unit) : 0,
   });
-  if (!hold) return { decision: tier.tier === "ask" ? "force_ask" : "deny", reason: advice.text };
+  if (!hold) return { decision: "deny", reason: advice.text };
   const signature = agCallSignature(tool, input);
   if (tier.tier === "refuse-once") {
     const held = holdOrRetry(
diff --git a/.agents/plugins/bkit/skills/bkit-build/SKILL.md b/.agents/plugins/bkit/skills/bkit-build/SKILL.md
index e77edebf1..74e26fcee 100644
--- a/.agents/plugins/bkit/skills/bkit-build/SKILL.md
+++ b/.agents/plugins/bkit/skills/bkit-build/SKILL.md
@@ -327,7 +327,7 @@ A resume reads `verificationRecovery` before this section applies or asks; a non
    "{BKIT}" decisions apply --by=owner --file="docs/plans/{YYYYMM}/logs/{FID}/build-decision-{RUN}-{DECISION}.md" --answer=Q{n}={letter} [--answer=Q{n}={letter} …]
    ```
 
-   **If** it exits non-zero → **Failure Path**. **If** the owner answered → append `Owner ({YYYY-MM-DD}):` and the owner's reply, each line `> `-quoted, to the decision file with the file tool.
+   **If** it exits non-zero → **Failure Path**. **If** answered → append `Owner ({YYYY-MM-DD}):` and the owner's reply, each line `> `-quoted, to the decision file with the file tool, run `decisions answers` and show the owner's words beside each recorded option and fix task.
 
    **If** a `TEST EXCEPTION` was written → commit the plan alone first:
 
diff --git a/.agents/plugins/bkit/skills/bkit-ship/SKILL.md b/.agents/plugins/bkit/skills/bkit-ship/SKILL.md
index 86a11f65c..1195741d3 100644
--- a/.agents/plugins/bkit/skills/bkit-ship/SKILL.md
+++ b/.agents/plugins/bkit/skills/bkit-ship/SKILL.md
@@ -365,11 +365,13 @@ description: "Ship Feature — Autonomous merge and archive (Antigravity)"
    "{BKIT}" status row --file="{STATUS}" --workflow=ship --type=owner-pause --field=reason=assumed >/dev/null || exit 1
    ```
 
-3. Record each reply before anything else, then write each answer. `{FILE}` and `{Q}` = the entry's `file` and `q`. "yes" answers no question here:
+3. Record each reply first, then write each answer (`{FILE}`, `{Q}` from entry; "yes" answers nothing):
+
    ```bash
    "{BKIT}" status row --file="{STATUS}" --workflow=ship --type=owner-answer >/dev/null || exit 1
    ```
-   A reply that names a letter (`B`, `B)` or `B) {option}`) means the option that letter labels. Write each `Confirm` or `Reject` reply's words with the file tool to `{WORKTREE_PATH}/docs/plans/{YYYYMM}/logs/{FID}/ship-owner-reason-{RUN}-{ENTRY}.md` (`{ENTRY}` = its position in the list). Route per entry:
+
+   A letter (`B`, `B)` or `B) {option}`) selects its option. Save each `Confirm` or `Reject` reply to `{WORKTREE_PATH}/docs/plans/{YYYYMM}/logs/{FID}/ship-owner-reason-{RUN}-{ENTRY}.md` (`{ENTRY}` = list position):
    - **If** the answer is `Confirm`:
      ```bash
      "{BKIT}" decisions apply --by=owner --file="{WORKTREE_PATH}/{FILE}" --q={Q} --confirm --reason-file="{WORKTREE_PATH}/docs/plans/{YYYYMM}/logs/{FID}/ship-owner-reason-{RUN}-{ENTRY}.md" --root="{WORKTREE_PATH}"
@@ -377,6 +379,9 @@ description: "Ship Feature — Autonomous merge and archive (Antigravity)"
      **If** `decisions apply` exits non-zero → **Failure Path**.
    - **If** the answer is `Reject` → the same command and exit check with `--reject` in place of `--confirm`.
    - **Else** → ask again once the other entries are written → record the wait (step 2) → end turn.
+
+   Run `decisions answers` on `{FILE}` and show the owner's words beside each recorded outcome.
+
 4. Write a `needs-decision` deferral for every item still not confirmed:
    ```bash
    "{BKIT}" decisions pending --fid="{FID}" --month="{YYYYMM}" --root="{WORKTREE_PATH}" --defer
diff --git a/.agents/plugins/bkit/skills/manage/SKILL.md b/.agents/plugins/bkit/skills/manage/SKILL.md
index afffa9fa2..ac29dc205 100644
--- a/.agents/plugins/bkit/skills/manage/SKILL.md
+++ b/.agents/plugins/bkit/skills/manage/SKILL.md
@@ -75,9 +75,9 @@ description: "Manage — Run one parent issue or milestone to completion, only w
 
 **Models:** Manager `gemini-4-neon-high`, worker `gemini-4-neon-medium`, landing reviewer `gemini-4-neon-xhigh`.
 
-**Owner answers:** Run `"{BKIT}" decisions apply --by=owner {other flags}` as a call of its own, and the owner approves any prompt. `{BKIT}` is the absolute path of the main checkout's `bkit` (`node_modules/.bin/bkit`, else the one on `PATH`). Keep the quotes, spacing and flag order, because the guard refuses other spellings. **If** it is refused → give the owner the same command for a terminal.
+**Owner answers:** Run `"{BKIT}" decisions apply --by=owner {other flags}` straight away after the owner replies in this chat. Then read what was saved with `"{BKIT}" decisions answers --file={FILE}` and echo one chat line showing the owner's words beside the recorded option and any fix task (for example `Q156 B.1 → Fix now, task 10`).
 
-**Prompts:** An open approval prompt in this chat can hold you, worker reports included, until the owner answers it. Alert the owner before you run a command that opens one, and run each owner-answer command straight after the owner replies.
+**Prompts:** An open approval prompt in this chat can hold you, worker reports included, until the owner answers it. Alert the owner before you run a command that opens one.

<!-- prettier-ignore -->
 | Action | Desktop and CLI |
 | --- | --- |
diff --git a/.agents/skills/bkit-build/SKILL.md b/.agents/skills/bkit-build/SKILL.md
index 35c8b2786..65ac0783c 100644
--- a/.agents/skills/bkit-build/SKILL.md
+++ b/.agents/skills/bkit-build/SKILL.md
@@ -328,7 +328,7 @@ A resume reads `verificationRecovery` before this section applies or asks; a non
    "{BKIT}" decisions apply --by=owner --file="docs/plans/{YYYYMM}/logs/{FID}/build-decision-{RUN}-{DECISION}.md" --answer=Q{n}={letter} [--answer=Q{n}={letter} …]
    ```
 
-   **If** it exits non-zero → **Failure Path**. **If** the owner answered → append `Owner ({YYYY-MM-DD}):` and the owner's reply, each line `> `-quoted, to the decision file with the file tool.
+   **If** it exits non-zero → **Failure Path**. **If** answered → append `Owner ({YYYY-MM-DD}):` and the owner's reply, each line `> `-quoted, to the decision file with the file tool, run `decisions answers` and show the owner's words beside each recorded option and fix task.
 
    **If** a `TEST EXCEPTION` was written → commit the plan alone first:
 
diff --git a/.agents/skills/bkit-ship/SKILL.md b/.agents/skills/bkit-ship/SKILL.md
index a39d01c2a..db3ad03f0 100644
--- a/.agents/skills/bkit-ship/SKILL.md
+++ b/.agents/skills/bkit-ship/SKILL.md
@@ -367,11 +367,13 @@ description: "Ship Feature — Autonomous merge and archive (Codex)"
    "{BKIT}" status row --file="{STATUS}" --workflow=ship --type=owner-pause --field=reason=assumed >/dev/null || exit 1
    ```
 
-3. Record each reply before anything else, then write each answer. `{FILE}` and `{Q}` = the entry's `file` and `q`. "yes" answers no question here:
+3. Record each reply first, then write each answer (`{FILE}`, `{Q}` from entry; "yes" answers nothing):
+
    ```bash
    "{BKIT}" status row --file="{STATUS}" --workflow=ship --type=owner-answer >/dev/null || exit 1
    ```
-   A reply that names a letter (`B`, `B)` or `B) {option}`) means the option that letter labels. Write each `Confirm` or `Reject` reply's words with the file tool to `{WORKTREE_PATH}/docs/plans/{YYYYMM}/logs/{FID}/ship-owner-reason-{RUN}-{ENTRY}.md` (`{ENTRY}` = its position in the list). Route per entry:
+
+   A letter (`B`, `B)` or `B) {option}`) selects its option. Save each `Confirm` or `Reject` reply to `{WORKTREE_PATH}/docs/plans/{YYYYMM}/logs/{FID}/ship-owner-reason-{RUN}-{ENTRY}.md` (`{ENTRY}` = list position):
    - **If** the answer is `Confirm`:
      ```bash
      "{BKIT}" decisions apply --by=owner --file="{WORKTREE_PATH}/{FILE}" --q={Q} --confirm --reason-file="{WORKTREE_PATH}/docs/plans/{YYYYMM}/logs/{FID}/ship-owner-reason-{RUN}-{ENTRY}.md" --root="{WORKTREE_PATH}"
@@ -379,6 +381,9 @@ description: "Ship Feature — Autonomous merge and archive (Codex)"
      **If** `decisions apply` exits non-zero → **Failure Path**.
    - **If** the answer is `Reject` → the same command and exit check with `--reject` in place of `--confirm`.
    - **Else** → ask again once the other entries are written → record the wait (step 2) → end turn.
+
+   Run `decisions answers` on `{FILE}` and show the owner's words beside each recorded outcome.
+
 4. Write a `needs-decision` deferral for every item still not confirmed:
    ```bash
    "{BKIT}" decisions pending --fid="{FID}" --month="{YYYYMM}" --root="{WORKTREE_PATH}" --defer
diff --git a/.agents/skills/manage/SKILL.md b/.agents/skills/manage/SKILL.md
index 97e35210c..191185f11 100644
--- a/.agents/skills/manage/SKILL.md
+++ b/.agents/skills/manage/SKILL.md
@@ -21,8 +21,8 @@ description: "Manage — Run one parent issue or milestone to completion, only w
 
 **Start:**
 
-- **Desktop:** `gpt-6.3-astra` at `high`, with the approvals reviewer set to `user`. Phone access works only here.
-- **CLI:** `codex -m gpt-6.3-astra -a on-request -c 'model_reasoning_effort="high"' -c 'approvals_reviewer="user"' -c 'agents.max_concurrent_threads_per_session=13'`, without `--approve-for-me`, which drops bkit's permission profile.
+- **Desktop:** `gpt-6.3-astra` at `high`. Phone access works only here.
+- **CLI:** `codex -m gpt-6.3-astra -a on-request -c 'model_reasoning_effort="high"' -c 'agents.max_concurrent_threads_per_session=13'`, without `--approve-for-me`, which drops bkit's permission profile.
 - **If** this prompt arrived as an attachment → ask the owner to type `I approve its "Owner's grant for this parent".`
 
 **Role:** Sole manager of all work under one parent issue or milestone. Run this in the top-level chat, and lead any agent team or swarm yourself.
@@ -78,9 +78,9 @@ description: "Manage — Run one parent issue or milestone to completion, only w
 
 **Models:** Manager `gpt-6.3-astra` at `high`, worker `gpt-6.3-astra` at `medium`, landing reviewer a fresh worker.
 
-**Owner answers:** Run `npx bkit decisions apply --by=owner {other flags}` as a call of its own, and the owner approves any prompt. Keep the spacing and flag order, and use no redirect, variable, substitution or backslash, because the guard refuses other spellings. It also refuses unless the approvals reviewer is `user`. **If** it is refused → give the owner the same command for a terminal.
+**Owner answers:** Run `npx bkit decisions apply --by=owner {other flags}` straight away after the owner replies in this chat. Then read what was saved with `npx bkit decisions answers --file={FILE}` and echo one chat line showing the owner's words beside the recorded option and any fix task (for example `Q156 B.1 → Fix now, task 10`).
 
-**Prompts:** An open approval prompt in this chat can hold you, worker reports included, until the owner answers it. Alert the owner before you run a command that opens one, and run each owner-answer command straight after the owner replies.
+**Prompts:** An open approval prompt in this chat can hold you, worker reports included, until the owner answers it. Alert the owner before you run a command that opens one.

<!-- prettier-ignore -->
 | Action | Desktop | CLI |
 | --- | --- | --- |
diff --git a/.bkit/README.md b/.bkit/README.md
index 708e5d106..01c86b13a 100644
--- a/.bkit/README.md
+++ b/.bkit/README.md
@@ -325,7 +325,6 @@ Block updates keep the comment prefixes (`# `, `// `) before the markers.
 | `.cursor/hooks/bkit-gateguard.cjs` | cursor | `.bkit/core/.cursor/hooks/` | Tier 2 slash-comment |
 | `.cursor/hooks/bkit-readguard.cjs` | cursor | `.bkit/core/.cursor/hooks/` | Tier 2 slash-comment. Repeat-read advisory. |
 | `.cursor/cli.json` | cursor | derived from `.agents/context.md` mcp-servers | Tier 1 (canonical-overwrite). Cursor CLI / cloud-agent `Mcp(<server>:*)` allows. |
-| `.grok/config.toml` | cursor | `buildGrokAskRows` | Merged: only bkit's eight owner-answer rows in the `[permission]` `ask` list; everything else in the file is yours. Uninstall removes only those rows. |
 | `.opencode/opencode.json` | OpenCode | `.bkit/shared/.opencode/opencode.json` | Tier 2 JSON deep-containment; `@@OPENCODE_*@@` sentinels rendered to the chosen tracker + provider. Opt-in via `bkit install --opencode=<provider>`. |
 | `.opencode/commands/bkit-*.md` | OpenCode | `.bkit/core/workflows/` | Host pass — always overwrite |
 | `.opencode/agents/bkit-*.md` | OpenCode | `.bkit/core/prompts/` | Host pass — always overwrite |
diff --git a/.bkit/core/.agents/plugins/bkit/hooks/bkit-guardrails.cjs b/.bkit/core/.agents/plugins/bkit/hooks/bkit-guardrails.cjs
index ca28651a1..bc887688c 100644
--- a/.bkit/core/.agents/plugins/bkit/hooks/bkit-guardrails.cjs
+++ b/.bkit/core/.agents/plugins/bkit/hooks/bkit-guardrails.cjs
@@ -96,9 +96,8 @@ function decideRead(filePath, p) {
 
 /**
  * Entry point — pure. Takes the parsed hook payload, returns Antigravity's
- * `{ decision: "allow"|"deny"|"force_ask", reason? }`, or `null` when bkit has no opinion
- * (the caller decides what a no-opinion result means). The ask tier (the owner answer) is
- * `force_ask` on every call, which Antigravity puts to the person also when it auto-approves.
+ * `{ decision: "allow"|"deny", reason? }`, or `null` when bkit has no opinion
+ * (the caller decides what a no-opinion result means).
  */
 function bkitGuardrails(payload) {
   const p = fromAntigravityPayload(payload);
@@ -115,7 +114,7 @@ function bkitGuardrails(payload) {
   const ctx = withGuardContext(hookContext(p));
   const tier = classifyShell(cmd, "antigravity", ctx);
   if (!tier) return null;
-  const hold = tier.tier !== "deny" && tier.tier !== "ask";
+  const hold = tier.tier !== "deny";
   const advice = composeAdvice(tier, "antigravity", ADVICE_BUDGETS.antigravity, {
     command: cmd,
     ctx,
@@ -124,7 +123,7 @@ function bkitGuardrails(payload) {
     // The retry text the hold-once delivery appends counts against the budget.
     reserve: hold ? adviceSize(AG_RETRY_SUFFIX, ADVICE_BUDGETS.antigravity.unit) : 0,
   });
-  if (!hold) return { decision: tier.tier === "ask" ? "force_ask" : "deny", reason: advice.text };
+  if (!hold) return { decision: "deny", reason: advice.text };
   const signature = agCallSignature(tool, input);
   if (tier.tier === "refuse-once") {
     const held = holdOrRetry(
diff --git a/.bkit/core/.bkit/README.md b/.bkit/core/.bkit/README.md
index 9492f3f6d..839a0975d 100644
--- a/.bkit/core/.bkit/README.md
+++ b/.bkit/core/.bkit/README.md
@@ -325,7 +325,6 @@ Block updates keep the comment prefixes (`# `, `// `) before the markers.
 | `.cursor/hooks/bkit-gateguard.cjs` | cursor | `.bkit/core/.cursor/hooks/` | Tier 2 slash-comment |
 | `.cursor/hooks/bkit-readguard.cjs` | cursor | `.bkit/core/.cursor/hooks/` | Tier 2 slash-comment. Repeat-read advisory. |
 | `.cursor/cli.json` | cursor | derived from `.agents/context.md` mcp-servers | Tier 1 (canonical-overwrite). Cursor CLI / cloud-agent `Mcp(<server>:*)` allows. |
-| `.grok/config.toml` | cursor | `buildGrokAskRows` | Merged: only bkit's eight owner-answer rows in the `[permission]` `ask` list; everything else in the file is yours. Uninstall removes only those rows. |
 | `.opencode/opencode.json` | OpenCode | `.bkit/shared/.opencode/opencode.json` | Tier 2 JSON deep-containment; `@@OPENCODE_*@@` sentinels rendered to the chosen tracker + provider. Opt-in via `bkit install --opencode=<provider>`. |
 | `.opencode/commands/bkit-*.md` | OpenCode | `.bkit/core/workflows/` | Host pass — always overwrite |
 | `.opencode/agents/bkit-*.md` | OpenCode | `.bkit/core/prompts/` | Host pass — always overwrite |
diff --git a/.bkit/core/.bkit/prompts.md b/.bkit/core/.bkit/prompts.md
index 52e4b5fc5..2016e6d5a 100644
--- a/.bkit/core/.bkit/prompts.md
+++ b/.bkit/core/.bkit/prompts.md
@@ -485,7 +485,7 @@ Hooks add text to an agent's context mid-run. The text reaches every agent and s
 | --- | --- | --- | --- | --- |
 | GateGuard | First edit per (session, agent, file); only a file under the repo-root `tmp/` or in a system temp folder gets no checklist; any other path outside the repository keeps it | First touch → investigation checklist (file read, callers, symbols, contracts, conventions, instructions quoted); new file → reuse-over-duplicate checklist; gate-config path → fix-code-not-gate advisory; `docs/**.md` (not `docs/plans/`) → density advisory appended | All five | `.bkit/core/hooks/gateguard-engine.js` |
 | ReadGuard | Repeat read of an unchanged line range, same agent | Use-earlier-output note; re-read only if the output left context | All five | `.bkit/core/hooks/readguard-engine.js` |
-| Guardrails | Hard-deny tier (force push, `--no-verify`, `sudo` / `doas`, `rm -rf` on `/` / `~` / `$HOME`, `chmod -R 777 /`, private-key content exposure, work that would be lost for good); production tier (`main`, release tags, `gh release create` / `gh release delete`, `gh pr merge`); refused-once tier (recoverable git changes, `brew install`, `bkit tests jump`, `BKIT_PUSH_FAST=1`, shell secret read of `.env` / `.env.*`, private-key files, unlisted `curl` / `wget` host); shell edit by a known writer (`sed -i`, `tee`, redirect into a source file) | Hard deny → refusal with the reason, the command does not run (all five). Refused once → the first call is refused with the reason and the identical retry by the same agent runs, logged privately for the manager (all five). Production → an ask (`permissionDecision: "ask"` on Claude, `ask` on Cursor), only in a direct chat; production is a hard deny in a `/bkit-*` workflow, a bkit-manage run and on Codex, OpenCode and Antigravity. Owner answer → only the standard form is accepted: `npx bkit decisions apply --by=owner <other flags>` on Codex, `"<BKIT>" decisions apply --by=owner <other flags>` on other hosts (`<BKIT>` is the resolved absolute bkit path), each with an optional `cd <dir> && ` prefix. Every other spelling is refused with the retry command. Claude Code and OpenCode each carry four ask patterns for the quoted-path standard form; Codex carries two `npx bkit` prompt rules, one per flag spelling, while the guard accepts only `--by=owner` first. The standard form is an ask in every mode on Claude, Cursor and Antigravity; on Codex and OpenCode the host's own rule asks, and a bkit-manage run gets a hard deny unless the guard can read that a person is asked. Private-key content exposure → hard deny on every host (not verified on a real Codex host). Shell edit → advisory naming the bypassed gate (a first-call hold with an identical-retry pass on OpenCode and Antigravity) | All five | `.bkit/core/hooks/guardrails-advice.js` (`composeAdvice`), `.bkit/core/hooks/guardrails-tiers.js` (`classifyShell`), `.bkit/core/hooks/guardrails-deny.js`, `.bkit/core/hooks/guardrails-shell.js` (shell-edit advisory) |
+| Guardrails | Hard-deny tier (force push, `--no-verify`, `sudo` / `doas`, `rm -rf` on `/` / `~` / `$HOME`, `chmod -R 777 /`, private-key content exposure, work that would be lost for good); production tier (`main`, release tags, `gh release create` / `gh release delete`, `gh pr merge`); refused-once tier (recoverable git changes, `brew install`, `bkit tests jump`, `BKIT_PUSH_FAST=1`, shell secret read of `.env` / `.env.*`, private-key files, unlisted `curl` / `wget` host); shell edit by a known writer (`sed -i`, `tee`, redirect into a source file) | Hard deny → refusal with the reason, the command does not run (all five). Refused once → the first call is refused with the reason and the identical retry by the same agent runs, logged privately for the manager (all five). Production → an ask (`permissionDecision: "ask"` on Claude, `ask` on Cursor), only in a direct chat; production is a hard deny in a `/bkit-*` workflow, a bkit-manage run and on Codex, OpenCode and Antigravity. Private-key content exposure → hard deny on every host (not verified on a real Codex host). Shell edit → advisory naming the bypassed gate (a first-call hold with an identical-retry pass on OpenCode and Antigravity) | All five | `.bkit/core/hooks/guardrails-advice.js` (`composeAdvice`), `.bkit/core/hooks/guardrails-tiers.js` (`classifyShell`), `.bkit/core/hooks/guardrails-deny.js`, `.bkit/core/hooks/guardrails-shell.js` (shell-edit advisory) |
 
 - **Never a must-do:** hook text is advisory and fails open. The guardrails deny tier refuses the command, but it fails open too. It never fires on an untrusted Codex `.codex/` layer, and it arrives after the edit on OpenCode. A prompt instruction that must hold stays in the prompt.
 
diff --git a/.bkit/core/.bkit/providers.md b/.bkit/core/.bkit/providers.md
index 81db810eb..8b1597e22 100644
--- a/.bkit/core/.bkit/providers.md
+++ b/.bkit/core/.bkit/providers.md
@@ -318,8 +318,7 @@ This section is an overview only. The per-host encoding is in § Hooks and § Pe
 <!-- prettier-ignore -->
 | Guard | Trigger | Effect | Enforcement |
 | --- | --- | --- | --- |
-| Destructive commands | Shell | deny: force-push (`--force-with-lease` included), `rm -rf` / `rm -fr` on `/`, `~`, `$HOME` or `${HOME}` (bare, `/`, `/*`; the hooks also catch `-Rf`, `-r -f`, `//` and `/.`), `chmod -R 777 /` (the hooks: any world-writable mode, `0777`, `a+rwx`, `o+w`); hard deny (every time, on every host): skipping git hooks (`--no-verify`, `git commit -n`, a `HUSKY=0` prefix on the git command, or `core.hooksPath` set through `git -c`, `--config-env=` or `git config`), any force push (`--force-with-lease` included), `sudo` / `doas`, package publish, `gh repo delete`, `rm -rf` on `/` or `~`, a private key or a `.env` file or its values sent off the machine, the value of a secret-named variable (`$NAME` or `${NAME}` where NAME ends in `_TOKEN`, `_KEY`, `_SECRET`, `_PASSWORD` or `_PAT`) sent by `curl` / `wget` to a host off the network allowlist or to a host the guard cannot read (`localhost`, `*.localhost` and `127.x.x.x` are this machine and keep the network tier), edits that weaken the guard or the manager, and a `git reset --hard`, `git clean`, whole-tree or file `git checkout` / `git restore`, forced `git checkout` / `git switch` or forced branch delete (`-D`, `-d -f`, `--delete --force`) that would lose work for good (decided by a `git status` check in the tree the command acts on, which `git -C`, `--work-tree` and the `git worktree remove` path name; an unknown state or target counts as at risk), and a shell write (numbered-descriptor redirects such as `2> file` included) to a ledger file or to a live hook or permission file (`.claude/settings.json`, `.claude/hooks/*`, `.codex/hooks.json`, `.codex/rules/*`, `.agents/plugins/*/hooks.json`), checked before the production and refused-once tiers, so such a write chained after one of those commands is a hard deny too; production: a push or merge to `main`, a remote-only push (`git push origin`), `HEAD`, `@`, wildcard or empty refspecs, `--follow-tags`, release tags, `gh release create` / `gh release delete`; refused once: recoverable changes (main-checkout branch switch, `git stash push`, plain `git reset`, `git restore` and `git clean`, `git rebase -i`, `git filter-branch`, other pushes, `brew install`, `gh pr close`, `bkit tests jump`, `BKIT_PUSH_FAST=1` set on or before a command); allowed: a feature-worktree cleanup with nothing to lose, `git stash list` / `show`, a code-free `bkit` `[skip ci]` commit | `classifyShell` in the `bkit-guardrails` hook on all five hosts (a plugin on OpenCode), on the parsed command: wrappers (`env -u FOO`, `timeout 30`, `nice -n 5`, `doas`, `setsid`, `busybox`) do not hide the program, and words only inside quotes are not refused. Hard deny → refused every time on all five. Refused once → the first call is denied with the reason, and the identical retry (host, working directory and command) by the same agent runs on all five: Claude Code keys the hold on the session id plus the agent id, Codex and Cursor on the session because their payloads carry no agent id, and Antigravity and OpenCode give each subagent its own conversation or session; each retry goes into the owner-only log `<git-common-dir>/bkit-outbox/guard/retries.jsonl` and the active bkit-manage run's `inbox.jsonl`, never into a tracked file (`bkit guard retries` rolls them up into one count-only `friction` row per rule). Production → an ask, only in a direct chat on a host that can show a prompt (Claude Code and Cursor IDE: `ask`); the owner-answer ask (Owner answers row) is the other ask and has its own rules per host; production is a hard deny inside a `/bkit-*` workflow, in a bkit-manage run, and on Codex, OpenCode and Antigravity. A consumer's own ask and deny rules live in the host's permission files (`.claude/settings.local.json`, `.codex/rules/*.rules`, repo-root `opencode.json`, `.cursor/cli.json`, of which Grok Build reads only the `deny` rows and Cursor IDE nothing); `bkit upgrade` leaves them in place, and `bkit check` reports their ask rows as an advisory (bkit's own `--by=owner` rows in `.codex/rules/bkit.rules` and `.cursor/cli.json` are not reported). Install and upgrade also write the hard-deny rows that each host's rule syntax can state into that host's own deny list: `Bash(...)` globs in `.claude/settings.json`, `permission.bash` entries in `.opencode/opencode.json`, `prefix_rule` entries in `.codex/rules/bkit.rules` and `Shell(...)` entries in `.cursor/cli.json`, generated from `SHELL_DENY_TABLE` plus the always-denied `git stash drop` / `clear` row of `SHELL_TIER_TABLE`; the only ask rows they write are the owner-answer rows (Owner answers row); the hook covers the rest (§ Permissions / auto-approve, `Shell / destructive` row) |
-| Owner answers | Shell, in the standard form only (on Codex, `npx bkit decisions apply --by=owner <other flags>` with the same optional `cd <dir> && ` prefix; on other hosts): `"<BKIT>" decisions apply --by=owner <other flags>`, where `<BKIT>` is the path `resolveBkitBinary` returns for the main checkout and workflows print as `{BKIT}` (`<root>/node_modules/.bin/bkit` when it exists, else the first executable `bkit` on PATH), in double quotes, with `--by=owner` as the first flag and an optional `cd <dir> && ` prefix | Standard form: Claude Code and Cursor: the hook asks on every call, in a direct chat, a workflow and a bkit-manage run. Antigravity: the hook answers `force_ask` on every call, in every mode. Codex and OpenCode: the host's own row prompts, so the hook allows the call outside a bkit-manage run. Inside one it allows the call only when it can read that a person will be asked, and otherwise refuses it and names the setting to change. On Codex that needs `approvals_reviewer` `user` on the latest turn of the session log, bkit's prompt rule in `.codex/rules/bkit.rules`, and a command with no redirect, variable, substitution or backslash. On OpenCode it needs bkit's `policies` rows in `.opencode/opencode.json`, no `experimental.tool.auto` row and no unreadable file among the user's global config, the `OPENCODE_CONFIG` file, `OPENCODE_CONFIG_CONTENT`, each `opencode.json(c)` from the call's folder upwards and the `.opencode` folders above the checkout (one that holds bkit's own rows passes), project config not turned off by `OPENCODE_CONFIG_PROJECT_DISABLE` or `OPENCODE_DISABLE_PROJECT_CONFIG`, and the rows' exact spacing in the command. The guard does not see OpenCode's managed or organisation configs, or a config in a session folder other than the call's. Grok Build: no bkit hook sees the call; the `ask` rows of `.grok/config.toml` prompt for the standard form and for unquoted, `npx … bkit`, `pnpm … bkit`, `node …/cli.js` and `--by owner` spellings, also under `--always-approve`, once the folder is trusted. A program held in a variable (`"$BKIT"`) or run through another tool runs there with no prompt. `--by=manager` and `--by=worker` get no ask and no refusal on any host. Every other spelling the guard reads as an owner answer is a hard deny in every mode, on every host that runs bkit's shell hook: bare `bkit`, a relative or unquoted path, a program word the guard cannot read (`"$B"`, `"$(which bkit)"`), `pnpm`, `npx` or `node …/cli.js`, `--by owner`, a quoted or variable value, `--by=owner` after another flag, `cd …;`, a wrapper or a `VAR=` prefix. Its fix names the retry: `npx bkit` on Codex, otherwise the resolved path in double quotes, `decisions apply --by=owner`, then the original command's other flags in their order. An owner answer chained in one command with another guarded command (a production, refused-once, secret-read or fetch hit) is a hard deny on every host that runs the hook; the agent runs the owner answer as a call of its own | Claude Code: hook plus four generated `permissions.ask` rows, `Bash("/*/bkit" decisions apply --by=owner)` and `Bash("/*/bkit" decisions apply --by=owner *)`, each also after `cd * && `. No row starts with a bare `*`, so a command that only quotes the phrase (an `echo`, a commit message, a `gh` comment body) raises no prompt. OpenCode: hook plus the same four globs as `"ask"` in `permission.bash`, written before the deny globs so every deny glob wins under last-match order, and two `policies` rows (action `experimental.tool.auto`, effect `deny`) that keep `--auto` from approving the call. bkit writes its `policies` rows after the consumer's, because the last match in a file wins; a matching row in a config OpenCode loads earlier, such as the user's global one, overrides the project's. Codex: hook plus two flag-first `prefix_rule` entries with `decision = "prompt"` in `.codex/rules/bkit.rules`, naming `npx bkit decisions apply --by=owner` and `--by owner`. Codex uses `npx bkit` because its command shell has no `node_modules/.bin` on `PATH` and its prompt rule matches fixed words. The guard accepts only `--by=owner` first. Cursor: hook only (no project-level ask rule is confirmed for `.cursor/cli.json`). Grok Build: eight `Bash(...)` rows in the `[permission]` `ask` list of `.grok/config.toml`, merged into the consumer's file by the `cursor` module. A file bkit cannot edit safely stays unchanged, and `bkit check` names the rows to add (`grok-owner-ask-missing`). Antigravity: hook only |
+| Destructive commands | Shell | deny: force-push (`--force-with-lease` included), `rm -rf` / `rm -fr` on `/`, `~`, `$HOME` or `${HOME}` (bare, `/`, `/*`; the hooks also catch `-Rf`, `-r -f`, `//` and `/.`), `chmod -R 777 /` (the hooks: any world-writable mode, `0777`, `a+rwx`, `o+w`); hard deny (every time, on every host): skipping git hooks (`--no-verify`, `git commit -n`, a `HUSKY=0` prefix on the git command, or `core.hooksPath` set through `git -c`, `--config-env=` or `git config`), any force push (`--force-with-lease` included), `sudo` / `doas`, package publish, `gh repo delete`, `rm -rf` on `/` or `~`, a private key or a `.env` file or its values sent off the machine, the value of a secret-named variable (`$NAME` or `${NAME}` where NAME ends in `_TOKEN`, `_KEY`, `_SECRET`, `_PASSWORD` or `_PAT`) sent by `curl` / `wget` to a host off the network allowlist or to a host the guard cannot read (`localhost`, `*.localhost` and `127.x.x.x` are this machine and keep the network tier), edits that weaken the guard or the manager, and a `git reset --hard`, `git clean`, whole-tree or file `git checkout` / `git restore`, forced `git checkout` / `git switch` or forced branch delete (`-D`, `-d -f`, `--delete --force`) that would lose work for good (decided by a `git status` check in the tree the command acts on, which `git -C`, `--work-tree` and the `git worktree remove` path name; an unknown state or target counts as at risk), and a shell write (numbered-descriptor redirects such as `2> file` included) to a ledger file or to a live hook or permission file (`.claude/settings.json`, `.claude/hooks/*`, `.codex/hooks.json`, `.codex/rules/*`, `.agents/plugins/*/hooks.json`), checked before the production and refused-once tiers, so such a write chained after one of those commands is a hard deny too; production: a push or merge to `main`, a remote-only push (`git push origin`), `HEAD`, `@`, wildcard or empty refspecs, `--follow-tags`, release tags, `gh release create` / `gh release delete`; refused once: recoverable changes (main-checkout branch switch, `git stash push`, plain `git reset`, `git restore` and `git clean`, `git rebase -i`, `git filter-branch`, other pushes, `brew install`, `gh pr close`, `bkit tests jump`, `BKIT_PUSH_FAST=1` set on or before a command); allowed: a feature-worktree cleanup with nothing to lose, `git stash list` / `show`, a code-free `bkit` `[skip ci]` commit | `classifyShell` in the `bkit-guardrails` hook on all five hosts (a plugin on OpenCode), on the parsed command: wrappers (`env -u FOO`, `timeout 30`, `nice -n 5`, `doas`, `setsid`, `busybox`) do not hide the program, and words only inside quotes are not refused. Hard deny → refused every time on all five. Refused once → the first call is denied with the reason, and the identical retry (host, working directory and command) by the same agent runs on all five: Claude Code keys the hold on the session id plus the agent id, Codex and Cursor on the session because their payloads carry no agent id, and Antigravity and OpenCode give each subagent its own conversation or session; each retry goes into the owner-only log `<git-common-dir>/bkit-outbox/guard/retries.jsonl` and the active bkit-manage run's `inbox.jsonl`, never into a tracked file (`bkit guard retries` rolls them up into one count-only `friction` row per rule). Production → an ask, only in a direct chat on a host that can show a prompt (Claude Code and Cursor IDE: `ask`); production is a hard deny inside a `/bkit-*` workflow, in a bkit-manage run, and on Codex, OpenCode and Antigravity. A consumer's own ask and deny rules live in the host's permission files (`.claude/settings.local.json`, `.codex/rules/*.rules`, repo-root `opencode.json`, `.cursor/cli.json`, of which Grok Build reads only the `deny` rows and Cursor IDE nothing); `bkit upgrade` leaves them in place, and `bkit check` reports their ask rows as an advisory. Install and upgrade also write the hard-deny rows that each host's rule syntax can state into that host's own deny list: `Bash(...)` globs in `.claude/settings.json`, `permission.bash` entries in `.opencode/opencode.json`, `prefix_rule` entries in `.codex/rules/bkit.rules` and `Shell(...)` entries in `.cursor/cli.json`, generated from `SHELL_DENY_TABLE` plus the always-denied `git stash drop` / `clear` row of `SHELL_TIER_TABLE`; the hook covers the rest (§ Permissions / auto-approve, `Shell / destructive` row) |
 | Secret files | Read tool; shell reads on all five hosts | Read tool: deny a private-key file (Claude and OpenCode: `*.pem` / `*.p12` / `id_rsa`; Antigravity and Cursor: the key files of § Permissions / auto-approve, shell row), refuse `.env` / `.env.*` once. Read-tool `.env` exceptions: Grok Build reads it with no refusal (Cursor gaps above); on Antigravity CLI 1.6.1 the guardrails refusal and ReadGuard block each other's retry of `read_file .env`, and Antigravity's own `File access` prompt then appears. Shell read (`shellSecretRead` in `classifyShell`): refused once on Claude, Antigravity, Cursor (gaps above) and OpenCode, and the identical retry runs; on every host a command that prints or sends a private key's content is denied on every call (hard deny, `privateKeyContentRead`; `cat probe.pem` denied live on Codex 0.179.0); an `.env` read, and a command that names a key file through a program that does not read it (`git rm`, `git add`, `git commit -m`), are refused once on every host, Codex included, and the identical retry runs; `ls` / `stat` / `rm` / `mv` naming a key file pass | No `Bash(...)` or `permission.bash` globs on Claude or OpenCode (§ Permissions / auto-approve); parsed shell secret reads go through `bkit-guardrails` on all five hosts |
 | Network | `curl` / `wget`, fetch tool | refused once unless host in allowlist (§ Network allowlist); a call that carries a secret-named variable is a hard deny instead (Destructive commands row) | Refused once on every host (`fetch` in `classifyShell`) except Cursor (gaps above); the identical retry runs. OpenCode 2.6.5 resolves the repo allowlist from the project root, so a `webfetch` to an allowlisted host passes on the first call |
 | Shell-as-edit-channel | A known writer (`sed -i`, `tee`, `cp` / `mv`, `prettier --write`, … — § GateGuard), redirect into a source file; script runners stay silent; targets under the repo-root `tmp/` or in a system temp folder get nothing; any other path outside the repository keeps the advisory | Advisory: edit skips pre-edit gates | Claude, Codex and Antigravity; Antigravity holds the first call once with the advisory, and the identical retry runs. Not on Cursor (gaps above), and OpenCode 2.6.5 runs `sed -i` with no advisory |
@@ -341,23 +340,6 @@ This section is an overview only. The per-host encoding is in § Hooks and § Pe
 | OpenCode 2.6.5 | Proven with the shipped config, without `--auto`: `git switch`, a feature push, `git branch -D` and an off-list `curl` are refused once and the identical retry runs. OpenCode loads the plugins of every `.opencode/plugin/` folder from the project up through its parent directories and keeps only the first plugin per `id`, so a consumer nested inside another checkout that holds an older `bkit-guardrails.js` runs that older copy (no refusal) until the copies share one bkit version. OpenCode takes its working directory from `$PWD`, not the process directory | None: `git push origin main` and `gh pr merge` are hard-denied with no prompt | `~/.config/opencode/opencode.jsonc` (a `.jsonc` file; no separate global permission-mode preset outside its permission rules). OpenCode Desktop keeps `Auto-accept permissions` in app state |
 | Antigravity CLI 1.6.1 and App 2.41.3 | Proven under CLI `--mode auto` and App `Auto` and `Turbo`: `git push`, `git switch`, `git branch -D`, an off-list `curl`, `cat .env` and `sed -i` are refused once and the identical retry runs, and an `invoke_subagent` child keeps its own hold. `/swarm` workers run no bkit hook (§ Antigravity) | None: `git push origin main` is a hard deny; Antigravity stays out of `PROMPTING_HOSTS` | CLI: `~/.gemini/antigravity-cli/settings.json`. App: `~/.gemini/config/config.json`, keys `userSettings.permissionPreset` and `userSettings.autoExecutionPolicy` (§ Smooth managed runs), plus per-project grants in `~/.gemini/config/projects/<uuid>.json` |
 
-**Owner-answer verification record (one row per host and setting, in a bkit-manage run):** the verdict `host rule` leaves `bkit decisions apply --by=owner` to the host's own prompt row, and is allowed only for a setting under which the host prompted or refused. A setting under which the host ran the call silently, or that was not run, keeps the guard's refusal, unless the guard itself raises the prompt (`ask`). Each check named a decision file that does not exist and declined every prompt. A harmless `echo` ran with no prompt on Codex, Grok Build, OpenCode and Antigravity.
-
-<!-- prettier-ignore -->
-| Host and setting | How it was checked | Result | Guard verdict in a managed run |
-| --- | --- | --- | --- |
-| Claude Code | Claude desktop in `auto`, `Accept edits` and `Bypass permissions`, manager chat and a worker chat after a relayed answer; a worker chat over Remote Control from the phone is not yet run | `prompted` | `ask` |
-| Codex with reviewer `user` | CLI 0.179.0 `app-server`: an approval request for the `npx bkit` form. `codex exec` has nobody to ask, so the call fails | `prompted` | `host rule` |
-| Codex with any other reviewer | CLI 0.179.0 with `auto_review`: with the hook not loaded, the automatic reviewer approved the call and it ran; with the hook loaded (`codex exec`), the guard refused it | `ran silently` | `refuse` |
-| Cursor | IDE 3.35.11: Cursor loads the shipped `.cursor/hooks.json`; the hook's `ask` shows the approval card for `git push origin main`, also under `Run Everything (Unsandboxed)`. The owner answer uses the same `ask`, and its own card is not yet seen | `not run` | `ask` |
-| Grok Build | CLI 2.0.25 under `--always-approve`, with and without a `.claude/` folder: the quoted, unquoted, `npx bkit`, `npx -y bkit`, `npx @cbartens/bkit`, `pnpm exec bkit`, `node …/cli.js`, `--by owner` and later-flag forms, some also after `cd <dir> && `. `--by=manager` raised no prompt, and neither did an owner answer through `"$BKIT"`. In a folder Grok does not trust, the project rows do not load and the call ran with no prompt. Answer the prompt with a one-time yes, never `Always allow`: Grok's docs say a saved grant can satisfy an `ask` rule in every mode, so later owner answers in that repository would run with no prompt (not run live). No project file can turn that off; `remember_tool_approvals = false` under `[ui]` in `~/.grok/config.toml` removes the option | `prompted` | `host rule` |
-| OpenCode with bkit's `policies` rows | 2.6.5 on screen with `--auto`: `Permission required`, offering `Allow once` and `Reject` | `prompted` | `host rule` |
-| OpenCode without them | 2.6.5 with `--auto`: the call ran with no prompt while no guard was loaded; the installed guard refuses it | `ran silently` | `refuse` |
-| Antigravity CLI | 1.6.3 with `--mode auto` and with `--dangerously-skip-permissions` | `prompted` | `ask` |
-| Antigravity App | 2.43.1 under the `Turbo` preset, manager chat: the approval card showed the hook's reason and the full command, and offered `Yes, allow this time` and `No`. This check was a real owner answer that the owner approved, not a declined one | `prompted` | `ask` |
-
-**Standard-form path lookup:** the guard's lookup of `<BKIT>` must match `resolveBkitBinary` (`.bkit/core/engine/commands/workflow/repo.ts`), and `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts` keeps the two in step for a pinned bkit, a PATH bkit and a linked worktree. The shell-permission parity check runs the standard form through the rows and globs and reports it when no row or glob asks for it.
-
 ---
 
 ## Hooks
@@ -407,9 +389,9 @@ This section is an overview only. The per-host encoding is in § Hooks and § Pe
 
 Per host, outside the parts:
 
-- Claude `gateguard` / `guardrails`: the `require` and `hookSpecificOutput` driver. Guardrails emits `permissionDecision: "deny"` for the hard-deny tier and a first refused-once call, and `permissionDecision: "ask"` only for the production tier in a direct chat and for the standard owner answer (§ Guardrails, Owner answers row) in every mode, and always exits 0. Its off-allowlist `curl` / `wget` host check is a refused-once deny like the rest, and its edit check stays `additionalContext` advice.
-- Codex: the `apply_patch` envelope parser, with the refused-once tier held once and the production tier denied every call. In a bkit-manage run it reads the latest turn's `approvals_reviewer` from the session log at `transcript_path` before it allows an owner answer.
-- Antigravity: the `antigravity-hook.js` envelope conversion and locked multi-digest deny-once delivery (`adviseOnce` holds up to 32 SHA-256 call-signature digests per `(hook, conversationId)` under an exclusive file lock with label args stripped, so parallel calls in one turn each allow their retry without storing raw arguments on disk), the `{ decision, reason }` driver for `PreToolUse` (`force_ask` for the owner answer, on every call), the `{ injectSteps }` driver for `SessionStart` (`bkit-rules.cjs`), the edit tools `write_to_file` / `replace_file_content` / `multi_replace_file_content` (`TargetFile`) and `write_file` / `edit_file` (`Path`), the read tools `view_file` (`AbsolutePath`) and `read_file` (`Path`), and `run_command` (`CommandLine`); optional `statusMessage` entries in `hooks.json` are ignored.
+- Claude `gateguard` / `guardrails`: the `require` and `hookSpecificOutput` driver. Guardrails emits `permissionDecision: "deny"` for the hard-deny tier and a first refused-once call, and `permissionDecision: "ask"` only for the production tier in a direct chat, and always exits 0. Its off-allowlist `curl` / `wget` host check is a refused-once deny like the rest, and its edit check stays `additionalContext` advice.
+- Codex: the `apply_patch` envelope parser, with the refused-once tier held once and the production tier denied every call.
+- Antigravity: the `antigravity-hook.js` envelope conversion and locked multi-digest deny-once delivery (`adviseOnce` holds up to 32 SHA-256 call-signature digests per `(hook, conversationId)` under an exclusive file lock with label args stripped, so parallel calls in one turn each allow their retry without storing raw arguments on disk), the `{ decision, reason }` driver for `PreToolUse`, the `{ injectSteps }` driver for `SessionStart` (`bkit-rules.cjs`), the edit tools `write_to_file` / `replace_file_content` / `multi_replace_file_content` (`TargetFile`) and `write_file` / `edit_file` (`Path`), the read tools `view_file` (`AbsolutePath`) and `read_file` (`Path`), and `run_command` (`CommandLine`); optional `statusMessage` entries in `hooks.json` are ignored.
 - Cursor: the `{ permission }` output, guardrails `Read|TabRead` path extraction, and gateguard workspace-relative path resolution.
 - OpenCode: an ES module with the `write` / `edit` / `patch` (`apply_patch`) vocabulary. It checks every `*** Add|Update|Delete File:` / `*** Move to:` target of a `patchText`, and deny mode blocks if any target is a first touch. It appends the checklist to the tool result in `execute.after` and throws from `execute.before` to block, because 2.0 exposes no pre-edit context hook, and stderr does not reach the model.
 - OpenCode `guardrails`: splices `guardrails-advice.js`, `gateguard-engine.js`, `shell-lex.js`, `guardrails-cmd.js`, `guardrails-shell.js`, `guardrails-deny.js`, `guardrails-tiers.js`, `guardrails-read.js`, `guardrails-context.js`, `antigravity-hook.js` and `guardrails-retry.js`, evaluates `classifyShell` on the `shell` / `bash` tool, checks the `read` tool with `classifyRead` (a private-key file denied every time, an env file refused once) and `webfetch` against the network allowlist with `curlWgetHostAllowed` (a host off the list refused once), throws `BkitGuardrailsDeny` every time on a hard deny and on the production tier, holds a refused-once command or a shell edit once per `(sessionID, workdir, command)` with the retry line, the shell-edit notice and the per-file checklist acknowledged only when the hold delivers it, and lets the command run on any other error.
@@ -419,7 +401,7 @@ Per host, outside the parts:
 
 - Checked in this repo, by `.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts` on the rendered hooks:
   - All five installed hooks give matching deny, refused-once and `allow` verdicts across the shared `deny`, refuse-once and `secret` command tables, wrapped commands (`env -u FOO git reset --hard`, `cat .env`) included. The test labels a refused-once call `ask` because the host holds it before the identical retry runs.
-  - The Claude hook prints `permissionDecision: "deny"` with a `permissionDecisionReason` for a hard deny and a first refused-once call, and `permissionDecision: "ask"` only for the production tier in a direct chat and for the standard owner answer in every mode, then exits 0, so stdout JSON is the active gate.
+  - The Claude hook prints `permissionDecision: "deny"` with a `permissionDecisionReason` for a hard deny and a first refused-once call, and `permissionDecision: "ask"` only for the production tier in a direct chat, then exits 0, so stdout JSON is the active gate.
   - The OpenCode plugin throws every time on `deny` and production, holds once per `(sessionID, workdir, command)` on refuse-once and `secret` commands while allowing the identical retry, omits GateGuard checklists and `KNOWN_WRITERS`, and fails open on malformed payloads.
 - Verified live on OpenCode 2.1.4 (`opencode debug config` and `opencode --standalone --auto --prompt` against a local mock OpenAI-compatible server in an isolated scratch directory):
   - OpenCode 2.1.4 loads `permission.bash` with no deprecation warning and normalises each entry into `{ action: "shell", resource, effect }` in its merged `permissions` array; under `--auto`, `"ask"` entries are auto-approved while `"deny"` entries still block. OpenCode 2.6.5 does the same under `--auto` and under OpenCode Desktop's `Auto-accept permissions` (off by default).
@@ -602,10 +584,10 @@ It is fail-open and never blocks. The log lives in per-user OS temp (`bkit-readg
 | --- | --- | --- | --- | --- | --- |
 | File / secrets — read tool | `.claude/settings.json` → `permissions` `Read(...)`: `*.pem` / `*.p12` / `id_rsa` deny; no ask rule: `.claude/hooks/bkit-guardrails.cjs` refuses a `.env` / `.env.*` read once and runs the identical retry (`.env.example` allowed) | none — no file-read tool | `.agents/plugins/bkit/hooks/bkit-guardrails.cjs` via `PreToolUse` (`view_file` `AbsolutePath`, `read_file` `Path`) — key deny; `.env` / `.env.*` refused once; `.env.example` allowed | `.cursor/hooks/bkit-guardrails.cjs` via `preToolUse` (`Read\|TabRead`) — key deny; `.env` / `.env.*` refused once; `.env.example` allowed. Neither Cursor IDE nor Grok Build runs it with the shipped `.cursor/hooks.json` (§ Guardrails) | `.opencode/opencode.json` → `permission.read` map — key deny, no ask rule; `.opencode/plugin/bkit-guardrails.js` refuses `.env` / `.env.*` once (not on 2.6.5, § Guardrails); `.env.example` allowed |
 | File / secrets — shell (`cat .bkit/.env`) | `.claude/hooks/bkit-guardrails.cjs` via `PreToolUse` (`Bash`) evaluates `shellSecretRead` (`classifyShell`) on the parsed command, refuses the first call with `permissionDecision: "deny"` and runs the identical retry; a command that exposes a private key's content (the Codex column's rule) is denied on every call. `.claude/settings.json` carries no `Bash(...)` secret-read globs, because a command-text glob cannot tell `cat .env` from `cp .env.example .env`, a grep pattern or a commit message, and a static ask stalls autonomous and cloud runs. A file command Claude recognises (`cat`, `head`, `tail`, `sed`, `tee`) on a key file inside the project also hits the `Read(...)` deny | same detection as Cursor via `PreToolUse` (`Bash`), plus a deny on every call for a command that exposes a private key's content (§ Guardrails, Secret files). Key files: `id_rsa`, `id_dsa`, `id_ecdsa`, `id_ed25519` (not `*.pub`), `*.pem`, `*.p12`, `*.pfx`, `*.key`, and a glob that can match one of those names (`~/.ssh/*`, `~/.ssh/id_*`, `*.pem`; not `~/.ssh/*.pub` or a bare `*`). Exposing is printing: a file operand of a program that prints it (`cat`, `head`, `base64`, the file after a `grep` / `sed` / `awk` pattern unless an option supplies the pattern, skipping option values such as `grep -A 2`), a `<` input file, `dd if=`, `git show` / `git cat-file` of `rev:path`, `git diff --no-index`, the `-in` file of `openssl base64` / `enc` / `asn1parse`, or the input of `openssl rsa` / `pkey` / `ec` / `dsa` / `pkcs8` / `pkcs12` / `storeutl` unless `-pubout`, `-noout` or `pkcs12 -nokeys` leaves the key out and no `-text` puts it back. Exposing is also sending: an `@file` word (`curl -d @key.pem`, `-F f=@key.pem`), `curl -T` / `wget --post-file`, or an `scp` / `rsync` source copied to `host:`. All of it is found through wrappers and `sh -c` scripts. A key a program only uses (`ssh -i`, `curl --cacert`, `openssl x509 -in`), writes (`-out`, `-keyout`, `ssh-keygen -f`), edits in place (`sed -i`) or names (`git rm`, `git add`, `git commit -m`) is refused once, while `ls` / `stat` / `rm` / `mv` naming it pass as in the Cursor column. The rule goes by file name: a key copied or linked to another name, a path in a variable, `xargs`, `find -exec`, `source` and script languages are not caught. Every other secret read, `.env` / `.env.*` included, is refused once and the identical retry runs | same detection as Cursor via `PreToolUse` (`run_command`) — refused once, the identical retry passes; a command that exposes a private key's content (the Codex column's rule) is denied on every call | `beforeShellExecution` refuses once any program naming `.env`, `.env.*` (not `.env.example`) or a key file of the Codex column, globs included (args, option values, `< file`, `--opt=file`, `@file`, `rev:file`, copy sources, `sh -c` scripts); redirect targets, copy destinations, grep / rg / `git grep` patterns (past option values such as `grep -A 2`), `jq` / `yq` filters, inline code (`node -e` / `-p`, `python -c`, the `sh -c` script itself, whose commands are checked on their own), comments and `ls` / `stat` / `test` / `touch` / `rm` / `mv` / `ln` / `chmod` / `echo` pass; a command that exposes a private key's content (the Codex column's rule) is denied on every call | `.opencode/plugin/bkit-guardrails.js` evaluates `shellSecretRead` (`classifyShell`) on the parsed command and holds once per `(sessionID, workdir, command)`, allowing the identical retry; a command that exposes a private key's content (the Codex column's rule) is denied on every call; `.opencode/opencode.json` carries no `permission.bash` secret-read globs for the same reason as Claude |
-| Shell / destructive | `.claude/hooks/bkit-guardrails.cjs` via `PreToolUse` (`Bash`) evaluates the tiers on the parsed command via `classifyShell` (`permissionDecision: "deny"` for a hard deny and a first refused-once call; `"ask"` only for the production tier in a direct chat and for the standard owner answer (§ Guardrails, Owner answers row) in every mode), catching wrapped commands (`env -u FOO …`) and multi-flag clusters (`-uvf`). Host deny: `bkit install` and `bkit upgrade` generate `Bash(...)` `permissions.deny` globs (hard tier only) and the owner-answer `permissions.ask` rows (§ Guardrails, Owner answers row) in `.claude/settings.json` from `SHELL_DENY_TABLE` and the always-denied stash row of `SHELL_TIER_TABLE` (`.bkit/core/engine/install/shell-permissions.ts`, leaving zero `Bash(...)` rows in `.bkit/shared/.claude/settings.json`). Claude Code loads them in every folder, an untrusted one too, so they refuse the command even when the hook is missing or has crashed: force-push in any argument position (`--force`, `--force-with-lease`, `--force-if-includes`, `-f` / `-{u,v,q,n,d,4,6}f*`, `+refspec`, global `-*` options), `--no-verify` and `git commit -n`, `sudo`, `doas`, package publish, `gh repo delete`, `bkit manage end`, `rm -rf` / `rm -fr` on bare `/`, `~`, `~/`, `$HOME`, `$HOME/`, `${HOME}` and `${HOME}/`, `chmod -R 777 /`, and `git stash drop` / `clear`. Left to the hook: a `HUSKY=0` prefix and `core.hooksPath`, a flag before `publish` (`pnpm -r publish`), `node …/cli.js manage end`, the `/*` root forms (Claude reads `*` as any text, so a `/*` row would also refuse `rm -rf /tmp/x`), and every other row. Shell `curl` / `wget` carry no `Bash(...)` ask row — `permissions` cannot match a URL host, so only `WebFetch` is domain-allowlisted | `.codex/hooks/bkit-guardrails.cjs` via `PreToolUse` (`Bash`) — Cursor's parsed tiers; hard deny blocks; refused once (the first call is denied with the advice, the identical retry in the same cwd runs); production is denied every time, because Codex cannot prompt. Host deny: `.codex/rules/bkit.rules` holds the same hard-deny rows as `prefix_rule(..., decision = "forbidden")`, loaded only once the project `.codex/` layer is trusted, the same as the hooks. It matches an argument prefix, so the hook keeps a force or `--no-verify` flag after the first argument, a `-n` followed by more than one further letter in the same token (`git commit -nam` is listed; longer `-n` clusters are not), `git -C <path>` (`git -C <path> stash drop` too), `+refspec`, `--force-with-lease=<ref>`, `HUSKY=0` and `core.hooksPath`, a flag before `publish`, `node …/cli.js manage end`, likely the `$HOME` root forms inside a `bash -lc` script, and every other row | same hook via `PreToolUse` (`run_command`) — Cursor's parsed tiers; hard deny blocks every time; refused once; production is denied every time (Antigravity stays out of `PROMPTING_HOSTS`, § Guardrails live checks). Host deny: none, because Antigravity keeps its permission rules in user settings or the app's UI, so every row is left to the hook | `.cursor/hooks/bkit-guardrails.cjs` via `beforeShellExecution` — same tiers, classified on the parsed command: git subcommand after global options (`-C`, `-c`, `--git-dir`, …), flags in any order, short clusters expanded, option values never read as flags; every simple command the quote-aware parser finds (`guardrails-cmd.js` row above): each `&&` / `;` / `\|` list member, `sh -c` / `bash -c` script, `eval`, `env -S`, `find -exec`, `$(…)` and backtick substitution, `( … )` subshell, a heredoc or here-string fed to a shell and literal `echo` / `printf` / `cat <<` text piped into a shell, with wrappers (`env`, `timeout`, `nice`, `sudo`, `doas`, …) skipped. Words only inside quotes, or in a heredoc body fed to a non-shell, are data and never refused. `git clean -n` / `--dry-run` and `git restore --staged .` pass. Host deny: bkit writes the hard-deny rows into `.cursor/cli.json` `permissions.deny`, loaded with the project config, as `Shell(cmd)` (the command, or any command that starts with `cmd `) and `Shell(exe:args)` globs, where `*` is any text (`/` included) and every other character, a backslash too, is literal (probed on Cursor CLI 2026.10.01). Grok Build 2.0.25 loads these `deny` rows and ignores every `ask` row in the file; Cursor IDE 3.35.11 ignores the whole file. Left to the hook: a `--no-verify` or `-n` flag in the middle of the arguments (more arguments follow it, so the entry would also refuse a quoted message that ends in the flag), `git -C <path>` (`git -C <path> stash drop` too), `HUSKY=0` and `core.hooksPath`, a flag before `publish`, `node …/cli.js manage end`, the `/*` root forms, and every other row | `.opencode/plugin/bkit-guardrails.js` evaluates the tiers on the parsed command via `classifyShell`, throwing in `execute.before` (`tool.execute.before` on 1.x) every time on a hard deny and on production, and holding a refused-once command once per `(sessionID, workdir, command)` (verified live on OpenCode 2.1.4: throwing aborts the `shell` tool call before execution even under `--auto`). Host deny: `renderOpencodeJson` writes the same hard-deny rows as the Claude column into `permission.bash` as `"deny"` globs, where `*` includes `/` and the last match wins (`.bkit/shared/.opencode/opencode.json` holds `"*": "allow"` and no ask rule). OpenCode loads them in every folder, so they refuse the command even when the plugin is missing; the rows left to the plugin are the Claude column's. Verified live on OpenCode 2.1.4: `permission.bash` loads without deprecation warnings and maps to `{ action: "shell", resource, effect }` rules (`--auto` keeps `"deny"` rules and plugin throws enforced) |
+| Shell / destructive | `.claude/hooks/bkit-guardrails.cjs` via `PreToolUse` (`Bash`) evaluates the tiers on the parsed command via `classifyShell` (`permissionDecision: "deny"` for a hard deny and a first refused-once call; `"ask"` only for the production tier in a direct chat), catching wrapped commands (`env -u FOO …`) and multi-flag clusters (`-uvf`). Host deny: `bkit install` and `bkit upgrade` generate `Bash(...)` `permissions.deny` globs (hard tier only) in `.claude/settings.json` from `SHELL_DENY_TABLE` and the always-denied stash row of `SHELL_TIER_TABLE` (`.bkit/core/engine/install/shell-permissions.ts`, leaving zero `Bash(...)` rows in `.bkit/shared/.claude/settings.json`). Claude Code loads them in every folder, an untrusted one too, so they refuse the command even when the hook is missing or has crashed: force-push in any argument position (`--force`, `--force-with-lease`, `--force-if-includes`, `-f` / `-{u,v,q,n,d,4,6}f*`, `+refspec`, global `-*` options), `--no-verify` and `git commit -n`, `sudo`, `doas`, package publish, `gh repo delete`, `bkit manage end`, `rm -rf` / `rm -fr` on bare `/`, `~`, `~/`, `$HOME`, `$HOME/`, `${HOME}` and `${HOME}/`, `chmod -R 777 /`, and `git stash drop` / `clear`. Left to the hook: a `HUSKY=0` prefix and `core.hooksPath`, a flag before `publish` (`pnpm -r publish`), `node …/cli.js manage end`, the `/*` root forms (Claude reads `*` as any text, so a `/*` row would also refuse `rm -rf /tmp/x`), and every other row. Shell `curl` / `wget` carry no `Bash(...)` ask row — `permissions` cannot match a URL host, so only `WebFetch` is domain-allowlisted | `.codex/hooks/bkit-guardrails.cjs` via `PreToolUse` (`Bash`) — Cursor's parsed tiers; hard deny blocks; refused once (the first call is denied with the advice, the identical retry in the same cwd runs); production is denied every time, because Codex cannot prompt. Host deny: `.codex/rules/bkit.rules` holds the same hard-deny rows as `prefix_rule(..., decision = "forbidden")`, loaded only once the project `.codex/` layer is trusted, the same as the hooks. It matches an argument prefix, so the hook keeps a force or `--no-verify` flag after the first argument, a `-n` followed by more than one further letter in the same token (`git commit -nam` is listed; longer `-n` clusters are not), `git -C <path>` (`git -C <path> stash drop` too), `+refspec`, `--force-with-lease=<ref>`, `HUSKY=0` and `core.hooksPath`, a flag before `publish`, `node …/cli.js manage end`, likely the `$HOME` root forms inside a `bash -lc` script, and every other row | same hook via `PreToolUse` (`run_command`) — Cursor's parsed tiers; hard deny blocks every time; refused once; production is denied every time (Antigravity stays out of `PROMPTING_HOSTS`, § Guardrails live checks). Host deny: none, because Antigravity keeps its permission rules in user settings or the app's UI, so every row is left to the hook | `.cursor/hooks/bkit-guardrails.cjs` via `beforeShellExecution` — same tiers, classified on the parsed command: git subcommand after global options (`-C`, `-c`, `--git-dir`, …), flags in any order, short clusters expanded, option values never read as flags; every simple command the quote-aware parser finds (`guardrails-cmd.js` row above): each `&&` / `;` / `\|` list member, `sh -c` / `bash -c` script, `eval`, `env -S`, `find -exec`, `$(…)` and backtick substitution, `( … )` subshell, a heredoc or here-string fed to a shell and literal `echo` / `printf` / `cat <<` text piped into a shell, with wrappers (`env`, `timeout`, `nice`, `sudo`, `doas`, …) skipped. Words only inside quotes, or in a heredoc body fed to a non-shell, are data and never refused. `git clean -n` / `--dry-run` and `git restore --staged .` pass. Host deny: bkit writes the hard-deny rows into `.cursor/cli.json` `permissions.deny`, loaded with the project config, as `Shell(cmd)` (the command, or any command that starts with `cmd `) and `Shell(exe:args)` globs, where `*` is any text (`/` included) and every other character, a backslash too, is literal (probed on Cursor CLI 2026.10.01). Grok Build 2.0.25 loads these `deny` rows and ignores every `ask` row in the file; Cursor IDE 3.35.11 ignores the whole file. Left to the hook: a `--no-verify` or `-n` flag in the middle of the arguments (more arguments follow it, so the entry would also refuse a quoted message that ends in the flag), `git -C <path>` (`git -C <path> stash drop` too), `HUSKY=0` and `core.hooksPath`, a flag before `publish`, `node …/cli.js manage end`, the `/*` root forms, and every other row | `.opencode/plugin/bkit-guardrails.js` evaluates the tiers on the parsed command via `classifyShell`, throwing in `execute.before` (`tool.execute.before` on 1.x) every time on a hard deny and on production, and holding a refused-once command once per `(sessionID, workdir, command)` (verified live on OpenCode 2.1.4: throwing aborts the `shell` tool call before execution even under `--auto`). Host deny: `renderOpencodeJson` writes the same hard-deny rows as the Claude column into `permission.bash` as `"deny"` globs, where `*` includes `/` and the last match wins (`.bkit/shared/.opencode/opencode.json` holds `"*": "allow"` and no ask rule). OpenCode loads them in every folder, so they refuse the command even when the plugin is missing; the rows left to the plugin are the Claude column's. Verified live on OpenCode 2.1.4: `permission.bash` loads without deprecation warnings and maps to `{ action: "shell", resource, effect }` rules (`--auto` keeps `"deny"` rules and plugin throws enforced) |
 | Network fetch | `WebSearch` + tooling `WebFetch(domain:…)`; install / upgrade enriches from the shipped egress registry union consumer `allowed-domains` in `.agents/context.md` (stack hosts never shipped), recording what it wrote so it can later prune it | `curl`/`wget` off `.bkit/allowlist.json` → refused once, the identical retry runs | `curl`/`wget` off `.bkit/allowlist.json` → denied once with the advisory, retry passes; `read_url` / `search_web` ungated | `curl`/`wget` refused once unless host in `.bkit/allowlist.json` (tooling and consumer domains) | `websearch` and `webfetch` allow in `opencode.json`; `.opencode/plugin/bkit-guardrails.js` refuses the first `webfetch`, and the first shell `curl` / `wget`, to a host off the same allowlist and runs the identical retry |
 | Granularity | Per-tool glob (hook-generated for `Bash(...)`), plus a fail-open hook script for the deny, refuse-once and production tiers, secret, URL-host and shell-edit checks | Hook script (project-scoped, fail-open; fires only once `.codex/` is trusted) | Hook script (workspace plugin, fail-open) | Hook script (project-scoped, fail-open; `failClosed` blocks only a crashed hook) | Per-path / per-command glob in `permission` (hook-generated for `permission.bash`), plus a fail-open plugin for `deny` and hold-once refuse-once / `secret` commands |
-| Modes | `defaultMode: default \| acceptEdits \| plan \| auto \| bypassPermissions`; `dontAsk` on the CLI only. Claude Code 2.1.353 labels `default` "manual" and also accepts `"manual"`; the Desktop picker offers Auto, Manual, Accept edits, Plan and Bypass permissions | host defaults — bkit writes no `.codex/config.toml`. CLI 0.179.0 takes `approval_policy` `on-request` or `never` only. The Desktop picker offers Ask for approval, Approve for me, Full access and Custom (config.toml), plus an item for a defined `[permissions.<name>]` profile; only that item activates the profile, and Custom (config.toml) starts read-only | host defaults — bkit ships none. CLI `agy --mode plan \| accept-edits \| auto`; App presets Request Review, Auto and Turbo (§ Smooth managed runs) | IDE Run Mode, kept in app state: `Allowlist`, `Allowlist (with Sandbox)`, `Auto-Review (with Sandbox)` (default) or `Run Everything (Unsandboxed)`. Grok Build CLI: Auto-review (default), `plan`, or `--always-approve` (alias `--permission-mode bypassPermissions`), which still applies every `deny` row and every shell `ask` row | permission rules; `--auto`, and OpenCode Desktop's `Auto-accept permissions`, approve every `ask` row except one that an `experimental.tool.auto` policy covers, as bkit's do for the owner answer, and keep `deny` rows (§ Hooks) |
+| Modes | `defaultMode: default \| acceptEdits \| plan \| auto \| bypassPermissions`; `dontAsk` on the CLI only. Claude Code 2.1.353 labels `default` "manual" and also accepts `"manual"`; the Desktop picker offers Auto, Manual, Accept edits, Plan and Bypass permissions | host defaults — bkit writes no `.codex/config.toml`. CLI 0.179.0 takes `approval_policy` `on-request` or `never` only. The Desktop picker offers Ask for approval, Approve for me, Full access and Custom (config.toml), plus an item for a defined `[permissions.<name>]` profile; only that item activates the profile, and Custom (config.toml) starts read-only | host defaults — bkit ships none. CLI `agy --mode plan \| accept-edits \| auto`; App presets Request Review, Auto and Turbo (§ Smooth managed runs) | IDE Run Mode, kept in app state: `Allowlist`, `Allowlist (with Sandbox)`, `Auto-Review (with Sandbox)` (default) or `Run Everything (Unsandboxed)`. Grok Build CLI: Auto-review (default), `plan`, or `--always-approve` (alias `--permission-mode bypassPermissions`), which still applies every `deny` row and every shell `ask` row | permission rules; `--auto`, and OpenCode Desktop's `Auto-accept permissions`, approve every `ask` row and keep `deny` rows (§ Hooks) |
 | MCP server config | `.mcp.json` at repo root (`mcpServers.<name>`) | `.codex/config.toml` → `[mcp_servers.<name>]` (consumer-owned — bkit writes none) | `~/.gemini/config/mcp_config.json` via `agy mcp add` or custom `.agents/plugins/<name>/mcp_config.json` (`mcpServers.<name>`; bkit writes none) | `.cursor/mcp.json` (same `mcpServers.<name>` shape) | `.opencode/opencode.json` → `mcp` |
 | MCP tool approval | `permissions.allow` `mcp__<s>__*` from consumer `mcp-servers` (§ MCP servers) | `default_tools_approval_mode = "approve"` per listed `[mcp_servers.<s>]` table in `.codex/config.toml` (`codex-mcp-approval` tip) | UI Permission Grants (user-level — bkit writes none) | Generated `.cursor/cli.json` `Mcp(<s>:*)` | `permission` `"<s>_*": "allow"` |
 | Local-only (not shipped) | `.claude/settings.local.json` (`additionalDirectories`, extra allows) | `~/.codex/config.toml` | `~/.gemini/config/mcp_config.json` + user-level settings / UI Permission Grants | Cursor project / user settings / MCP as needed | `~/.config/opencode/opencode.jsonc` or `opencode.json` → `permission.external_directory` |
@@ -718,20 +700,29 @@ Unattended multi-issue managed runs depend as much on each host's execution sett
 <!-- prettier-ignore -->
 | Host | Ideal smooth-run settings | Worker and messaging behaviour | Status |
 | --- | --- | --- | --- |
-| **Claude Desktop** | Enable **Allow bypass permissions mode** once in Settings > Code, then switch the manager chat's `+` menu → **Permission mode** to **Bypass permissions** (`bypassPermissions`). Keep `~/.claude/settings.json` `defaultMode` unset or `acceptEdits` so casual chats stay conservative. `Auto` drops `Bash(*)` and runs a background safety classifier that blocks relayed `--by=owner` calls; on Claude Desktop 19.39161.1 it runs `set_remote_control` with no prompt. `Accept edits` removes the classifier but still prompts on `set_remote_control` and `archive_session`, even with `mcp__ccd_session_mgmt__*` in `permissions.allow`. | Spawned workers (`start_session`) inherit the manager's mode (`bypassPermissions` or `acceptEdits`), and `SendMessage` delivers without mismatch drops. bkit's `permissions.deny` and `PreToolUse` hooks (`bkit-guardrails.cjs`, `bkit-gateguard.cjs`, `bkit-readguard.cjs`) remain enforced in `Bypass permissions`, and explicit `permissions.ask` rows for `--by=owner` still enforce a single Allow tap on both manager and relayed worker chats while all other manager tools (`start_session`, `set_remote_control`, `archive_session`) run with zero clicks. `start_session` still requires a user-typed turn, so keep idle `Spare workers`. `archive_session` fails while the worker is mid-turn, and `PushNotification` is held back while the app window is active. | Live-verified |
-| **Codex Desktop / CLI** | In the Codex Desktop approval picker, choose the item for the `[permissions.bkit]` profile once `~/.codex/config.toml` or `.codex/config.toml` removes legacy `sandbox_mode` / `[sandbox_workspace_write]` (which mount `.git` read-only and silently override `default_permissions`) and sets `default_permissions = "bkit"` with `[permissions.bkit]` (§ Codex sandbox profile for worktrees), `approval_policy = "on-request"`, and `approvals_reviewer` by chat: `"user"` in the manager chat, so an owner answer asks the owner, and `"auto_review"` in worker chats if you want them to run without prompts. The guard refuses an owner answer in a managed run under any reviewer but `"user"`. `Custom (config.toml)` ignores `default_permissions` and starts read-only; CLI 0.179.0 rejects `on-failure`, and `never` refuses `codex_app` `create_thread` ("MCP tool call requires approval, but approval policy is never"). Alternatively, choose **`Full access`** for immediate zero-friction runs without editing `config.toml` (unrestricted filesystem and network, relying on bkit's hooks and rules once `.codex/` is trusted). **`Approve for me`** runs automatic review (Guardian, `approvals_reviewer = "auto_review"`) and drops the `[permissions.bkit]` profile (seen with CLI 0.179.0 `--approve-for-me`), so `.git` is read-only and network is off; Guardian occasionally declines sidebar-chat creation, out-of-sandbox writes, or a tracker comment it classes as publication; **`Ask for approval`** stalls unattended runs. Also trust the `.codex/` layer so hooks and `.codex/rules/bkit.rules` load, and set `default_tools_approval_mode = "approve"` per enabled MCP server in `.codex/config.toml`. | Include explicit sidebar-chat creation and messaging authorisation in the manager's opening prompt so automatic approval review does not block new worker or reviewer chats. Pass `fork_turns: "none"` on every `spawn_agent` call so subagents keep their pinned model and effort. Hooks cannot prompt (`permissionDecision: "ask"` is ignored), so refused-once commands run on identical retry and production commands stay hard-denied. Keep `.worktrees/{FID}` rather than Codex Desktop Worktree mode (`~/.codex/worktrees/<id>`). | Live-verified (rules-file `prompt` under `approval_policy = "never"` unverified) |
-| **Antigravity Desktop** | Run under the **Turbo** preset (`userSettings.permissionPreset` `AGENT_PERMISSION_PRESET_TURBO`, `autoExecutionPolicy` `CASCADE_COMMANDS_AUTO_EXECUTION_EAGER`; terminal sandbox off). **Auto** (`AGENT_PERMISSION_PRESET_AUTO`) also runs with no prompt and keeps the sandbox on; **Request Review** (`AGENT_PERMISSION_PRESET_DEFAULT`) prompts when a command leaves the sandbox. The composer's Local Permissions pill sets the preset per chat. On the CLI, `agy --mode auto` runs with no prompt, and `plan` / `accept-edits` prompt on the first shell command. Enable **Run-in-background**, **Internet Access** and **Non-Workspace File Access**, and grant MCP server tools in user-level UI Permission Grants. | Start the manager with `/swarm` on `gemini-4-neon-high`; `swarm` workers run no bkit hook and add their own helpers only with `swarm(action="add")` (§ Antigravity). In the manager chat, use `invoke_subagent` (`TypeName: "self"`, `Model: "inherit"`) for same-model helpers and `swarm(action="add", model="<model>-<effort>")` for cross-effort or independent judges (never `Model: "pro"`). Run every owner answer in the manager chat, where bkit's hook makes Antigravity ask the owner: a `swarm` worker runs no hook, so nothing asks there. App/IDE has no auto-compaction window setting, so act on bkit's once-per-chat `/compact` advice. | Live-verified (the owner-answer prompt is verified on the CLI and in the app; production stays hard-denied) |
-| **OpenCode** | Run with `opencode --auto`, which executes autonomously while keeping `permission.bash` `"deny"` rules and `bkit-guardrails.js` `execute.before` throws enforced, and approves every `"ask"` row (§ Hooks) except the owner-only `--by=owner` rows: bkit's `policies` rows make OpenCode show its prompt for those, in and outside a managed run. Run the owner answer in the manager chat, where the prompt is on screen. `--auto` covers only the chat open in the terminal and its child sessions. Listed MCP servers auto-approve via `"<server>_*": "allow"` in `.opencode/opencode.json`. | Single-workflow execution and guardrails are verified under `--auto`. On 2.6.5 a manager starts and prompts a worker through `tools.opencode.session.create` / `session.prompt` with no prompt, and the worker's guardrails hold. A worker created this way is a separate session, not a child, so the manager's `--auto` does not cover it: its permission request waits unseen in the worker, never reaches the manager's screen, and the manager can answer it itself through `opencode api`. A full managed run is not live-tested. | Single-run and manager-to-worker probe verified; full managed run unverified |
-| **Cursor** | `.cursor/cli.json` carries generated `permissions.deny` (`Shell(...)`) and `Mcp(<server>:*)` allow rows for Cursor CLI and cloud agents; Grok Build reads only the `deny` rows, and Cursor IDE ignores the file. Grok Build also reads the owner-answer `ask` rows of `.grok/config.toml`, once you trust the folder. `.cursor/hooks/bkit-guardrails.cjs` enforces the shell and read tiers (§ Guardrails). Cursor IDE keeps its Run Mode and MCP enablement in app state (§ Permissions / auto-approve, Modes row). | Local delegation uses subagents only: IDE `Task` and the Agents Window, Grok Build `Task` and `SendToAgent` (agents of one session), with no local cross-session manager API. Cursor Projects, in the Agents Window, has a coordinator agent that delegates to other agents, but it runs them on Cloud Agents, needs a plan that includes those, and starts a local agent only to test something on your machine (<https://docs.grok.com/build/agents-window/agent/projects>). Remote Control on Grok Build 2.0 or later (`/remote`): a paired phone starts and follows sessions, answers questions and allows a tool call once or rejects it, but not in a `grok -p` run (<https://docs.grok.com/build/features/remote-control>). Remote Control in the Agents Window (`/remote-control`) moves the agent loop to the cloud, while tool calls run on the computer (<https://docs.grok.com/build/agents-window/cloud-agent/mobile>). Grok Build sends a terminal alert when a turn ends or an approval waits, by default only while that terminal is unfocused (`[ui.notifications]`). On the CLI, `agent usage` prints the usage meter. A Grok Build subagent's `ask` reaches the parent chat. `tools:` frontmatter is not enforced by Cursor CLI, and pre-tool `additional_context` delivery on the default edit driver is unverified. | Managed orchestration unverified |
+| **Claude Desktop** | Enable **Allow bypass permissions mode** once in Settings > Code, then switch the manager chat's `+` menu → **Permission mode** to **Bypass permissions** (`bypassPermissions`). Keep `~/.claude/settings.json` `defaultMode` unset or `acceptEdits` so casual chats stay conservative. `Auto` drops `Bash(*)` and runs a background safety classifier that may still refuse `bkit decisions apply --by=owner`, so `Bypass permissions` is recommended; on Claude Desktop 19.39161.1 `Auto` runs `set_remote_control` with no prompt. `Accept edits` removes the classifier but still prompts on `set_remote_control` and `archive_session`, even with `mcp__ccd_session_mgmt__*` in `permissions.allow`. | Spawned workers (`start_session`) inherit the manager's mode (`bypassPermissions` or `acceptEdits`), and `SendMessage` delivers without mismatch drops. bkit's `permissions.deny` and `PreToolUse` hooks (`bkit-guardrails.cjs`, `bkit-gateguard.cjs`, `bkit-readguard.cjs`) remain enforced in `Bypass permissions`, while manager tools (`start_session`, `set_remote_control`, `archive_session`) and `bkit decisions apply --by=owner` run with zero clicks. `start_session` still requires a user-typed turn, so keep idle `Spare workers`. `archive_session` fails while the worker is mid-turn, and `PushNotification` is held back while the app window is active. | Live-verified |
+| **Codex Desktop / CLI** | In the Codex Desktop approval picker, choose the item for the `[permissions.bkit]` profile once `~/.codex/config.toml` or `.codex/config.toml` removes legacy `sandbox_mode` / `[sandbox_workspace_write]` (which mount `.git` read-only and silently override `default_permissions`) and sets `default_permissions = "bkit"` with `[permissions.bkit]` (§ Codex sandbox profile for worktrees) and `approval_policy = "on-request"`. `Custom (config.toml)` ignores `default_permissions` and starts read-only; CLI 0.179.0 rejects `on-failure`, and `never` refuses `codex_app` `create_thread` ("MCP tool call requires approval, but approval policy is never"). Alternatively, choose **`Full access`** for immediate zero-friction runs without editing `config.toml` (unrestricted filesystem and network, relying on bkit's hooks and rules once `.codex/` is trusted). **`Approve for me`** runs automatic review (Guardian, `approvals_reviewer = "auto_review"`) and drops the `[permissions.bkit]` profile (seen with CLI 0.179.0 `--approve-for-me`), so `.git` is read-only and network is off; Guardian occasionally declines sidebar-chat creation, out-of-sandbox writes, or a tracker comment it classes as publication; **`Ask for approval`** stalls unattended runs. Also trust the `.codex/` layer so hooks and `.codex/rules/bkit.rules` load, and set `default_tools_approval_mode = "approve"` per enabled MCP server in `.codex/config.toml`. | Include explicit sidebar-chat creation and messaging authorisation in the manager's opening prompt so automatic approval review does not block new worker or reviewer chats. Pass `fork_turns: "none"` on every `spawn_agent` call so subagents keep their pinned model and effort. Hooks cannot prompt (`permissionDecision: "ask"` is ignored), so refused-once commands run on identical retry and production commands stay hard-denied. Keep `.worktrees/{FID}` rather than Codex Desktop Worktree mode (`~/.codex/worktrees/<id>`). | Live-verified |
+| **Antigravity Desktop** | Run under the **Turbo** preset (`userSettings.permissionPreset` `AGENT_PERMISSION_PRESET_TURBO`, `autoExecutionPolicy` `CASCADE_COMMANDS_AUTO_EXECUTION_EAGER`; terminal sandbox off). **Auto** (`AGENT_PERMISSION_PRESET_AUTO`) also runs with no prompt and keeps the sandbox on; **Request Review** (`AGENT_PERMISSION_PRESET_DEFAULT`) prompts when a command leaves the sandbox. The composer's Local Permissions pill sets the preset per chat. On the CLI, `agy --mode auto` runs with no prompt, and `plan` / `accept-edits` prompt on the first shell command. Enable **Run-in-background**, **Internet Access** and **Non-Workspace File Access**, and grant MCP server tools in user-level UI Permission Grants. | Start the manager with `/swarm` on `gemini-4-neon-high`; `swarm` workers run no bkit hook and add their own helpers only with `swarm(action="add")` (§ Antigravity). In the manager chat, use `invoke_subagent` (`TypeName: "self"`, `Model: "inherit"`) for same-model helpers and `swarm(action="add", model="<model>-<effort>")` for cross-effort or independent judges (never `Model: "pro"`). App/IDE has no auto-compaction window setting, so act on bkit's once-per-chat `/compact` advice. | Live-verified (production stays hard-denied) |
+| **OpenCode** | Run with `opencode --auto`, which executes autonomously while keeping `permission.bash` `"deny"` rules and `bkit-guardrails.js` `execute.before` throws enforced, and approves every `"ask"` row (§ Hooks). `--auto` covers only the chat open in the terminal and its child sessions. Listed MCP servers auto-approve via `"<server>_*": "allow"` in `.opencode/opencode.json`. | Single-workflow execution and guardrails are verified under `--auto`. On 2.6.5 a manager starts and prompts a worker through `tools.opencode.session.create` / `session.prompt` with no prompt, and the worker's guardrails hold. A worker created this way is a separate session, not a child, so the manager's `--auto` does not cover it: its permission request waits unseen in the worker, never reaches the manager's screen, and the manager can answer it itself through `opencode api`. A full managed run is not live-tested. | Single-run and manager-to-worker probe verified; full managed run unverified |
+| **Cursor** | `.cursor/cli.json` carries generated `permissions.deny` (`Shell(...)`) and `Mcp(<server>:*)` allow rows for Cursor CLI and cloud agents; Grok Build reads only the `deny` rows, and Cursor IDE ignores the file. `.cursor/hooks/bkit-guardrails.cjs` enforces the shell and read tiers (§ Guardrails). Cursor IDE keeps its Run Mode and MCP enablement in app state (§ Permissions / auto-approve, Modes row). | Local delegation uses subagents only: IDE `Task` and the Agents Window, Grok Build `Task` and `SendToAgent` (agents of one session), with no local cross-session manager API. Cursor Projects, in the Agents Window, has a coordinator agent that delegates to other agents, but it runs them on Cloud Agents, needs a plan that includes those, and starts a local agent only to test something on your machine (<https://docs.grok.com/build/agents-window/agent/projects>). Remote Control on Grok Build 2.0 or later (`/remote`): a paired phone starts and follows sessions, answers questions and allows a tool call once or rejects it, but not in a `grok -p` run (<https://docs.grok.com/build/features/remote-control>). Remote Control in the Agents Window (`/remote-control`) moves the agent loop to the cloud, while tool calls run on the computer (<https://docs.grok.com/build/agents-window/cloud-agent/mobile>). Grok Build sends a terminal alert when a turn ends or an approval waits, by default only while that terminal is unfocused (`[ui.notifications]`). On the CLI, `agent usage` prints the usage meter. A Grok Build subagent's `ask` reaches the parent chat. `tools:` frontmatter is not enforced by Cursor CLI, and pre-tool `additional_context` delivery on the default edit driver is unverified. | Managed orchestration unverified |
 
 **Cross-host levers that apply on every host:**
 
-- **Stray ask rules:** User-level and `.local` `permissions.ask` or prompt rules still pause a run even in permissive modes (`Bypass permissions` included). Keep only intentional owner-consent gates (such as `--by=owner`) there and check `bkit check` advisories before starting a run.
+- **Stray ask rules:** User-level and `.local` `permissions.ask` or prompt rules still pause a run even in permissive modes (`Bypass permissions` included). Keep only intentional owner-consent gates there and check `bkit check` advisories before starting a run.
 - **Matching manager and worker modes:** Manager and workers must share the same permission class so cross-session messages and wakes are not held or dropped. Verify the first spawned worker's mode before dispatching a full wave.
 - **Worker checkout:** Verify the intended branch and absolute checkout path when a worker or reviewer starts, resumes or takes over. Use § Serena worktree isolation when inspecting another checkout. Parallel workers can use scoped text search.
 - **Workflow defaults and authority:** Keep non-grill workflow ask points at `ask: false`, settle fact- and goal-decided open questions by `Decision order`, and apply `.bkit/workflows.md` § Managed-run ask-point authority so routine pauses resolve without interrupting the owner.
 - **Local environment hygiene:** Run from the main checkout on `dev`, keep feature worktrees under `.worktrees/{FID}`, respect the machine load limit (`bkit.testing.maxLoadPerCore`) and shared test or database locks, and maintain at least 40 GB of free disk space before creating new worktrees.
 
+**Live owner-answer checks (packed tarball scratch install, `bkit decisions apply --by=owner` against a missing decision file):**
+
+<!-- prettier-ignore -->
+| Host and setting | Result |
+| --- | --- |
+| Claude Code 2.1.358 (`Bypass permissions`) | Ran with no prompt and no refusal (CLI exited 2 on missing file). |
+| Codex CLI 0.179.0 (`approvals_reviewer = "user"`, `approval_policy = "on-request"`, hooks enabled) | Ran with no prompt and no refusal (CLI exited 2 on missing file). |
+| Antigravity, OpenCode, Cursor IDE, Grok Build | Not run. |
+
 ---
 
 ## Context compaction
@@ -1153,7 +1144,7 @@ Every deliberate non-parity boundary across the five supported hosts is listed h
 | Cursor | Local databases and transcripts store no per-call token counts and no per-call timestamps (chat start and end only) | `outcome.context`, `outcome.usage` and live compaction size are absent; `time.split.idle` stays `null` | § Context compaction, `.bkit/jsonl.md` |
 | Cursor, Codex | Per-agent `tools:` allowlists are not enforced at runtime | Safety relies on guardrails and GateGuard | § Codex CLI — three deviations, § Architectural note — `readonly` reconciled |
 | OpenCode | Subagent `tools:` compile to allow rules placed after the project's `ask` / `deny` rows, and the last match wins | A subagent's `bash` / `read` entries override those rows | § Frontmatter |
-| Codex, OpenCode | Hooks cannot show an interactive prompt, so the owner answer prompts through each host's own rows | Refused-once commands run on identical retry; production commands stay hard-denied | § Guardrails |
+| Codex, OpenCode | Hooks cannot show an interactive prompt | Refused-once commands run on identical retry; production commands stay hard-denied | § Guardrails |
 | Antigravity | App `swarm` workers run no workspace-plugin hook | A worker gets no rules advisory, guardrails, GateGuard or ReadGuard; only Antigravity's own Permission Grants stop it | § Antigravity — installs as a workspace plugin |
 | Cursor (Grok Build CLI) | Runs `.claude/agents/` and `.claude/settings.json` hooks through its Claude compatibility layer, loads no `.cursor/agents/`, ignores `ask` rows in `.cursor/cli.json`, and runs `.cursor/hooks.json` only with the user-level `cursor_hook_entries` | No bkit guard sees a `Shell` call | § Guardrails, § Cursor model catalog |
 | Claude, Codex | CLI-first hosts launched from a `direnv`-active terminal | No `bkit claude` or `bkit codex` GUI launcher verb; Dock-launched desktop apps use the `launchd` tip | § macOS GUI-isolation |
diff --git a/.bkit/core/.bkit/workflows.md b/.bkit/core/.bkit/workflows.md
index bc2586b06..9ba2c21b1 100644
--- a/.bkit/core/.bkit/workflows.md
+++ b/.bkit/core/.bkit/workflows.md
@@ -1754,7 +1754,7 @@ All intermediate workflow commits keep `bkit [skip ci]`. Only the trailing `clos
 
 ## Permissions (`.claude/settings.json`)
 
-`defaultMode` is `acceptEdits`, and the `allow` rows below cover shell, skills, tracker MCP and web fetch, so no call prompts mid-workflow and end-to-end runs do not stall. The file has only four owner-answer `ask` rows: `Bash("/*/bkit" decisions apply --by=owner)` and `Bash("/*/bkit" decisions apply --by=owner *)`, each also after `cd * && `. They match the standard form's double-quoted absolute path and first flag `--by=owner`; the guard refuses other owner-answer spellings with the retry command. The standard form prompts in every mode because the owner must give that answer; no other ask row exists, because a static ask stalls a run with nobody to answer it. The guard hook `.claude/hooks/bkit-guardrails.cjs` (PreToolUse, matcher `Bash|Read`) takes their place: it sorts each parsed shell command and each `.env` or key-file read into the tiers of `providers.md` § Guardrails.
+`defaultMode` is `acceptEdits`, and the `allow` rows below cover shell, skills, tracker MCP and web fetch, so no call prompts mid-workflow and end-to-end runs do not stall. The file carries no `ask` row, because a static ask stalls a run with nobody to answer it. The guard hook `.claude/hooks/bkit-guardrails.cjs` (PreToolUse, matcher `Bash|Read`) takes their place: it sorts each parsed shell command and each `.env` or key-file read into the tiers of `providers.md` § Guardrails.
 
 <!-- prettier-ignore -->
 | Bucket | Rows | Purpose |
diff --git a/.bkit/core/.codex/hooks/bkit-guardrails.cjs b/.bkit/core/.codex/hooks/bkit-guardrails.cjs
index 44e1a3abc..a9813fd83 100644
--- a/.bkit/core/.codex/hooks/bkit-guardrails.cjs
+++ b/.bkit/core/.codex/hooks/bkit-guardrails.cjs
@@ -131,57 +131,6 @@ function decideShell(cmd, hookCtx, session) {
   return ask(advice.text);
 }
 
-/** Bytes per read, and the most bytes read, when looking for the latest turn of a session log. */
-const SESSION_LOG_CHUNK = 256 * 1024;
-const SESSION_LOG_LIMIT = 64 * 1024 * 1024;
-
-/** The approvals reviewer in one session-log row; undefined when the row is no `turn_context`. */
-function rowReviewer(bytes) {
-  if (!bytes.includes('"turn_context"')) return undefined;
-  const row = JSON.parse(bytes.toString("utf-8"));
-  if (!row || row.type !== "turn_context") return undefined;
-  return (row.payload && row.payload.approvals_reviewer) || null;
-}
-
-/**
- * Who approves in the current turn, from the session log at `file` (one JSON row per line): the
- * `approvals_reviewer` of its last `turn_context` row, read backwards from the end of the file.
- * Null when the log cannot be read, or its last turn cannot be found or parsed.
- */
-function latestReviewer(file) {
-  if (typeof file !== "string" || file === "") return null;
-  let fd = null;
-  try {
-    fd = fs.openSync(file, "r");
-    let end = fs.fstatSync(fd).size;
-    const floor = Math.max(0, end - SESSION_LOG_LIMIT);
-    // the pieces already read of the row that starts before `end`
-    let rest = [];
-    while (end > floor) {
-      const start = Math.max(floor, end - SESSION_LOG_CHUNK);
-      const chunk = Buffer.alloc(end - start);
-      if (fs.readSync(fd, chunk, 0, chunk.length, start) !== chunk.length) return null;
-      let to = chunk.length;
-      while (to > 0) {
-        const newline = chunk.lastIndexOf(10, to - 1);
-        if (newline < 0) break;
-        const found = rowReviewer(Buffer.concat([chunk.subarray(newline + 1, to), ...rest]));
-        if (found !== undefined) return found;
-        rest = [];
-        to = newline;
-      }
-      rest.unshift(chunk.subarray(0, to));
-      end = start;
-    }
-    return (floor === 0 && rowReviewer(Buffer.concat(rest))) || null;
-  } catch {
-    // an unreadable log names no reviewer
-    return null;
-  } finally {
-    if (fd !== null) fs.closeSync(fd);
-  }
-}
-
 /**
  * Entry point — pure. Takes the parsed hook payload, returns
  * `{ verdict: "allow"|"ask"|"deny", reason? }`, or `null` when bkit has no opinion
@@ -200,11 +149,7 @@ function bkitGuardrails(payload) {
   // Codex passes the command as a string, or as an argv array for some shells.
   const cmd = shellCommandText(input.command);
   if (typeof cmd !== "string") return null;
-  const ctx = {
-    ...hookContext(payload),
-    approvalsReviewer: () => latestReviewer(payload.transcript_path),
-  };
-  const decision = decideShell(cmd, ctx, payload.session_id);
+  const decision = decideShell(cmd, hookContext(payload), payload.session_id);
   return decision.verdict === "allow" ? null : decision;
 }
 
diff --git a/.bkit/core/engine/audits/hooks/guardrails-antigravity.integration.test.ts b/.bkit/core/engine/audits/hooks/guardrails-antigravity.integration.test.ts
index 9659b91da..36c1552ae 100644
--- a/.bkit/core/engine/audits/hooks/guardrails-antigravity.integration.test.ts
+++ b/.bkit/core/engine/audits/hooks/guardrails-antigravity.integration.test.ts
@@ -136,68 +136,6 @@ describe("antigravity guardrails.cjs — Antigravity contract", () => {
     }
   });
 
-  it("the owner answer prints force_ask on every call", () => {
-    const repo = fs.realpathSync(fs.mkdtempSync(path.join(GENERATED, "owner-")));
-    const state = fs.mkdtempSync(path.join(GENERATED, "owner-state-"));
-    const env: NodeJS.ProcessEnv = { ...process.env, TMPDIR: state, TMP: state, TEMP: state };
-    for (const key of ["GIT_DIR", "GIT_WORK_TREE", "GIT_INDEX_FILE"]) delete env[key];
-    expect(spawnSync("git", ["init", "-q"], { cwd: repo, env }).status).toBe(0);
-    const bkit = path.join(repo, "node_modules", ".bin", "bkit");
-    fs.mkdirSync(path.dirname(bkit), { recursive: true });
-    fs.writeFileSync(bkit, "#!/bin/sh\nexit 0\n", { mode: 0o755 });
-    const answer = `"${bkit}" decisions apply --by=owner --file=d.md --answer=Q1=A`;
-    const conversationId = newConversation();
-    const call = (command: string) => {
-      const res = spawnSync("node", [HOOK], {
-        cwd: repo,
-        env,
-        input: JSON.stringify({
-          conversationId,
-          toolCall: { name: "run_command", args: { CommandLine: command, Cwd: repo } },
-          workspacePaths: [repo],
-        }),
-        encoding: "utf-8",
-      });
-      expect(res.status).toBe(0);
-      return JSON.parse(res.stdout.trim()) as { decision?: string; reason?: string };
-    };
-    const active = path.join(repo, ".git", "bkit-outbox", "manage", "1-parent", "active");
-    const startRun = () => {
-      fs.mkdirSync(path.dirname(active), { recursive: true });
-      fs.writeFileSync(active, "{}");
-    };
-    for (const { mode, enter } of [
-      { mode: "chat", enter: () => {} },
-      { mode: "managed", enter: startRun },
-    ]) {
-      enter();
-      for (const attempt of [1, 2, 3]) {
-        const out = call(answer);
-        expect({ mode, attempt, ...out }).toEqual({
-          mode,
-          attempt,
-          decision: "force_ask",
-          reason: expect.stringContaining("records an answer as the owner"),
-        });
-        expect(out.reason).toContain(answer);
-        expect(out.reason).not.toContain("held once");
-      }
-      // nothing is held for a retry
-      expect(fs.readdirSync(state)).toEqual([]);
-      // a quoted owner answer and the manager's own answer run without a prompt
-      for (const command of [
-        `echo '${answer}'`,
-        `"${bkit}" decisions apply --by=manager --file=d.md --answer=Q1=A`,
-      ]) {
-        expect({ mode, command, out: call(command) }).toEqual({
-          mode,
-          command,
-          out: { decision: "allow" },
-        });
-      }
-    }
-  });
-
   it("refuses a recoverable git command once; the identical retry passes", () => {
     const conversation = newConversation();
     const first = run("git reset HEAD~1", conversation);
diff --git a/.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts b/.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts
index fd4eb96f9..be889d966 100644
--- a/.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts
+++ b/.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts
@@ -10,9 +10,7 @@ import { spawn, spawnSync } from "node:child_process";
 import { createRequire } from "node:module";
 import { fileURLToPath, pathToFileURL } from "node:url";
 import { afterAll, afterEach, beforeEach, describe, expect, it, vi } from "vitest";
-import { resolveBkitBinary } from "../../commands/workflow/repo";
 import { writeNetworkAllowlist } from "../../install/network-allowlist";
-import { buildCodexRules, buildOpencodePolicies } from "../../install/shell-permissions";
 import { readTemplate } from "../../render/parts";
 import { localLimit } from "../../../../../vitest.timeout-budget";
 
@@ -2024,414 +2022,6 @@ it("production — Codex, OpenCode and Antigravity deny with the advice to use a
   }
 });
 
-// `bkit decisions apply --by=owner`: the owner answers through the host's own Allow prompt,
-// only in the standard form `"<BKIT>" decisions apply --by=owner <other flags>`, `<BKIT>` being
-// the path `resolveBkitBinary` returns for the main checkout; every other owner-answer spelling
-// is refused on all five hosts. For the standard form,
-// Claude Code, Cursor and Antigravity ask in every context; Codex and
-// OpenCode run it outside a managed run and, inside one, only under a setting that the managed-run
-// owner-ask verification record in `.bkit/core/.bkit/providers.md` § Guardrails gives the verdict
-// `host rule`. The record is a table in that section whose header has a `Result` and a
-// managed-run `verdict` column, with one row per host and setting (first cell: a name in
-// `OWNER_ASK_SETTINGS`), the result in backticks (`prompted`, `refused`, `ran silently` or
-// `not run`) and the guard's managed-run verdict in backticks (`ask`, `host rule` or `refuse`).
-const OWNER_APPLY = "bkit decisions apply --by=owner";
-const OWNER_APPLY_SPACE = "bkit decisions apply --file=d.md --by owner --answer=Q1=A";
-const OWNER_APPLY_VARIABLE = [
-  '"$B" decisions apply --by=owner',
-  '"${BKIT}" decisions apply --by=owner',
-];
-
-/** Gives `repo` an executable `node_modules/.bin/bkit` and returns the path the guard must resolve. */
-function pinBkit(repo: string): string {
-  const bin = path.join(repo, "node_modules", ".bin", "bkit");
-  fs.mkdirSync(path.dirname(bin), { recursive: true });
-  fs.writeFileSync(bin, "#!/bin/sh\nexit 0\n");
-  fs.chmodSync(bin, 0o755);
-  return resolveBkitBinary(repo);
-}
-
-/** The standard owner-answer form for the bkit at `bkit`, with `flags` after `--by=owner`. */
-const standardOwnerApply = (bkit: string, flags = ""): string =>
-  `"${bkit}" decisions apply --by=owner${flags ? ` ${flags}` : ""}`;
-const OWNER_ASK_HOSTS: [string, MatrixHost][] = [
-  ["Claude Code", "claude"],
-  ["Codex", "codex"],
-  ["Cursor", "cursor"],
-  ["OpenCode", "opencode"],
-  ["Antigravity", "antigravity"],
-];
-/** The host settings that decide whether an owner answer reaches a person in a managed run. */
-interface OwnerAskSetting {
-  /** Codex's `approvals_reviewer` on the latest turn. */
-  reviewer?: string;
-  /** Whether `.opencode/opencode.json` holds bkit's `policies` rows. */
-  policies?: boolean;
-}
-/** The record's rows by first cell; a null host runs no bkit hook, so its row has no guard call to check. */
-const OWNER_ASK_SETTINGS: Record<string, [MatrixHost | null, OwnerAskSetting]> = {
-  "Claude Code": ["claude", {}],
-  "Codex with reviewer `user`": ["codex", { reviewer: "user" }],
-  "Codex with any other reviewer": ["codex", { reviewer: "auto_review" }],
-  Cursor: ["cursor", {}],
-  "Grok Build": [null, {}],
-  "OpenCode with bkit's `policies` rows": ["opencode", { policies: true }],
-  "OpenCode without them": ["opencode", { policies: false }],
-  "Antigravity CLI": ["antigravity", {}],
-  "Antigravity App": ["antigravity", {}],
-};
-/** The settings of the hosts that run a bkit hook. */
-const OWNER_ASK_GUARDED = Object.entries(OWNER_ASK_SETTINGS).flatMap(([name, [host, setting]]) =>
-  host === null ? [] : [{ name, host, setting }],
-);
-const OWNER_ASK_RESULTS = ["prompted", "refused", "ran silently", "not run"];
-const OWNER_ASK_VERDICTS = ["ask", "host rule", "refuse"];
-/** The hook decision each record verdict stands for: `host rule` leaves the call to the host's own row. */
-const OWNER_ASK_DECISION: Record<string, string> = {
-  ask: "ask",
-  refuse: "deny",
-  "host rule": "allow",
-};
-
-type OwnerAskRow = { result: string | undefined; verdict: string | undefined };
-
-/** The managed-run owner-ask verification record in providers.md § Guardrails, by first cell. */
-function ownerAskRecord(): Record<string, OwnerAskRow> {
-  const doc = fs.readFileSync(path.resolve(".bkit/core/.bkit/providers.md"), "utf-8");
-  const start = doc.indexOf("\n## Guardrails\n");
-  if (start < 0) return {};
-  const end = doc.indexOf("\n## ", start + 1);
-  const lines = doc.slice(start, end < 0 ? undefined : end).split("\n");
-  const header = lines.findIndex(
-    (line) => line.startsWith("|") && /\bresult\b/i.test(line) && /verdict/i.test(line),
-  );
-  if (header < 0) return {};
-  const record: Record<string, OwnerAskRow> = {};
-  for (const line of lines.slice(header + 2)) {
-    if (!line.startsWith("|")) break;
-    const cells = line.split("|").map((cell) => cell.trim());
-    record[cells[1] ?? ""] = {
-      result: OWNER_ASK_RESULTS.find((r) => cells[3] === `\`${r}\``),
-      verdict: OWNER_ASK_VERDICTS.find((v) => cells[4] === `\`${v}\``),
-    };
-  }
-  return record;
-}
-
-/** One host's decision for `command` run in `repo`, with a fresh hold-once store: `deny`, `ask` or `allow`. */
-async function ownerApplyDecision(
-  host: MatrixHost,
-  repo: string,
-  command: string,
-  setting: OwnerAskSetting = {},
-): Promise<string> {
-  const state = fs.mkdtempSync(path.join(os.tmpdir(), "bkit-gr-parity-owner-state-"));
-  const savedTmpdir = process.env.TMPDIR;
-  try {
-    if (host === "codex" && setting.reviewer !== undefined) {
-      const log = path.join(state, "session.jsonl");
-      fs.writeFileSync(log, `${turnContext(setting.reviewer)}\n`);
-      return codexOwnerDecision(repo, state, log, command);
-    }
-    if (host === "opencode" && setting.policies !== undefined) {
-      const config = path.join(repo, ".opencode", "opencode.json");
-      fs.mkdirSync(path.dirname(config), { recursive: true });
-      const policies = setting.policies ? buildOpencodePolicies() : [];
-      fs.writeFileSync(config, JSON.stringify({ policies }));
-    }
-    if (host !== "opencode") {
-      const { decision, raw } = hostCall(host, repo, state)(command);
-      // Antigravity's own name for a prompt
-      if (decision === "force_ask") return "ask";
-      return decision === "deny" && raw.includes(RETRY_MARKER) ? "refuse-once" : decision;
-    }
-    process.env.TMPDIR = state;
-    const { v1, v2 } = await opencodeHooks();
-    const session = `gr-parity-oc-owner-${process.pid}-${Math.random().toString(36).slice(2)}`;
-    const a = await settle(() =>
-      v2({ tool: "shell", sessionID: `${session}-v2`, id: "c", input: { command, workdir: repo } }),
-    );
-    const b = await settle(() =>
-      v1(
-        { tool: "bash", sessionID: `${session}-v1`, callID: "c" },
-        { args: { command, workdir: repo } },
-      ),
-    );
-    expect(b.verdict, `OpenCode 1.x and 2.0 differ on ${command}`).toBe(a.verdict);
-    return a.verdict === "deny" && (a.reason ?? "").includes(RETRY_MARKER)
-      ? "refuse-once"
-      : a.verdict;
-  } finally {
-    restoreTmpdir(savedTmpdir);
-    fs.rmSync(state, { recursive: true, force: true });
-  }
-}
-
-/** The decision `decisions apply --by=owner` should get on `host` in `mode`. */
-function expectedOwnerApply(host: MatrixHost, mode: GuardContextName): string {
-  if (host === "claude" || host === "cursor" || host === "antigravity") return "ask";
-  if (mode !== "managed") return "allow";
-  return "deny"; // no reviewer and no policy: nothing shows that the host asks
-}
-
-it(
-  "the variable form of decisions apply --by=owner gets the same verdict on all five hosts",
-  async () => {
-    for (const mode of ["chat", "workflow", "managed"] as GuardContextName[]) {
-      const repo = contextRepo(mode);
-      const bkit = pinBkit(repo);
-      for (const [, host] of OWNER_ASK_HOSTS) {
-        const literal = await ownerApplyDecision(host, repo, OWNER_APPLY);
-        // the bare literal is not the standard form: refused on every host
-        expect({ mode, host, decision: literal }).toEqual({ mode, host, decision: "deny" });
-        for (const command of OWNER_APPLY_VARIABLE) {
-          const variable = await ownerApplyDecision(host, repo, command);
-          // the same refusal on all five hosts
-          expect({ mode, host, command, decision: variable }).toEqual({
-            mode,
-            host,
-            command,
-            decision: "deny",
-          });
-          expect({ mode, host, command, decision: variable }).toEqual({
-            mode,
-            host,
-            command,
-            decision: literal,
-          });
-        }
-        // the standard form keeps the host's verdict for this mode
-        const standard = standardOwnerApply(bkit).replace(`"${bkit}"`, ownerPrograms(bkit)[host]);
-        expect({
-          mode,
-          host,
-          command: standard,
-          decision: await ownerApplyDecision(host, repo, standard),
-        }).toEqual({ mode, host, command: standard, decision: expectedOwnerApply(host, mode) });
-      }
-      // Claude's refusal of the variable form names the retry in the standard form
-      const state = fs.mkdtempSync(path.join(os.tmpdir(), "bkit-gr-parity-owner-var-"));
-      try {
-        const { raw } = hostCall("claude", repo, state)(OWNER_APPLY_VARIABLE[0] as string);
-        const reason = String(
-          (JSON.parse(raw) as { hookSpecificOutput?: { permissionDecisionReason?: string } })
-            .hookSpecificOutput?.permissionDecisionReason,
-        );
-        expect(reason, mode).toContain(standardOwnerApply(bkit));
-      } finally {
-        fs.rmSync(state, { recursive: true, force: true });
-      }
-    }
-  },
-  localLimit(240_000),
-);
-
-function ownerPrograms(bkit: string): Record<MatrixHost, string> {
-  return {
-    claude: `"${bkit}"`,
-    cursor: `"${bkit}"`,
-    codex: "npx bkit",
-    opencode: `"${bkit}"`,
-    antigravity: `"${bkit}"`,
-  };
-}
-
-it(
-  "the managed-run verdict for decisions apply --by=owner on each host matches the verification record in providers.md",
-  async () => {
-    const record = ownerAskRecord();
-    // one row per host and setting, each with a result and a guard verdict
-    expect(Object.keys(record).sort()).toEqual(Object.keys(OWNER_ASK_SETTINGS).sort());
-    const repo = contextRepo("managed");
-    const bkit = pinBkit(repo);
-    for (const [name, row] of Object.entries(record)) {
-      expect({ name, ...row }).toEqual({
-        name,
-        result: expect.any(String),
-        verdict: expect.any(String),
-      });
-    }
-    // only a setting that prompted or refused leaves the call to the host's own row
-    const hostRule = Object.values(record).filter((row) => row.verdict === "host rule");
-    for (const row of hostRule) expect(["prompted", "refused"]).toContain(row.result);
-    for (const { name, host, setting } of OWNER_ASK_GUARDED) {
-      const verdict = record[name]?.verdict;
-      // the guard's real managed-run verdict for the standard form matches the record
-      const standard = (flags = ""): string =>
-        standardOwnerApply(bkit, flags).replace(`"${bkit}"`, ownerPrograms(bkit)[host]);
-      for (const command of [standard(), standard("--file=d.md --answer=Q1=A")]) {
-        const decision = await ownerApplyDecision(host, repo, command, setting);
-        expect({ name, command, decision }).toEqual({
-          name,
-          command,
-          decision: OWNER_ASK_DECISION[String(verdict)],
-        });
-      }
-      // the bare and `--by owner` forms are not the standard form: refused under every setting
-      for (const command of [OWNER_APPLY, OWNER_APPLY_SPACE]) {
-        const decision = await ownerApplyDecision(host, repo, command, setting);
-        expect({ name, command, decision }).toEqual({ name, command, decision: "deny" });
-      }
-    }
-    // Cursor asks through bkit's hook, as Claude Code does
-    expect(record.Cursor?.verdict).toBe("ask");
-    const state = fs.mkdtempSync(path.join(os.tmpdir(), "bkit-gr-parity-codex-standard-"));
-    try {
-      const result = hostCall(
-        "codex",
-        repo,
-        state,
-      )("npx bkit decisions apply --by=owner --file=d.md --answer=Q1=A");
-      expect(result.decision).toBe("deny");
-      expect(result.raw).toContain("NEVER apply a decision as the owner from a bkit-manage run");
-      expect(result.raw).not.toContain("not in the standard form");
-    } finally {
-      fs.rmSync(state, { recursive: true, force: true });
-    }
-  },
-  localLimit(240_000),
-);
-
-/** One session-log row of `type` with `payload`, as Codex writes it. */
-const sessionRow = (type: string, payload: unknown): string =>
-  JSON.stringify({ timestamp: "2026-12-24T00:00:00.000Z", type, payload });
-const turnContext = (reviewer: unknown): string =>
-  sessionRow("turn_context", { cwd: "/x", approvals_reviewer: reviewer, summary: "auto" });
-
-/**
- * The Codex hook's decision for an owner answer in `repo`, which gets the rules file bkit installs;
- * the input has no `transcript_path` when `transcript` is undefined.
- */
-function codexOwnerDecision(
-  repo: string,
-  state: string,
-  transcript: unknown,
-  command = "npx bkit decisions apply --by=owner --file=d.md --answer=Q1=A",
-): string {
-  const rules = path.join(repo, ".codex", "rules", "bkit.rules");
-  fs.mkdirSync(path.dirname(rules), { recursive: true });
-  fs.writeFileSync(rules, buildCodexRules());
-  const out = callHook(CODEX, repo, state, {
-    tool_name: "Bash",
-    tool_input: { command },
-    cwd: repo,
-    session_id: "reviewer",
-    transcript_path: transcript,
-  });
-  return String(out.hookSpecificOutput?.permissionDecision ?? "allow");
-}
-
-it(
-  "the Codex hook reads the latest turn's approvals reviewer from the session log",
-  () => {
-    const repo = contextRepo("managed");
-    const state = fs.mkdtempSync(path.join(os.tmpdir(), "bkit-gr-parity-reviewer-"));
-    const log = path.join(state, "session.jsonl");
-    const decide = (transcript: unknown) => codexOwnerDecision(repo, state, transcript);
-    const decideLog = (content: string | Buffer): string => {
-      fs.writeFileSync(log, content);
-      return decide(log);
-    };
-    const message = sessionRow("response_item", { text: "é".repeat(300_000) });
-    const quoted = sessionRow("response_item", { text: turnContext("auto_review") });
-    try {
-      // the latest turn decides, whatever came before it and however large the rows around it are
-      const user = turnContext("user");
-      const auto = turnContext("auto_review");
-      expect(decideLog(`${auto}\n${user}\n`)).toBe("allow");
-      expect(decideLog(`${user}\n${auto}\n`)).toBe("deny");
-      expect(decideLog(`${message}\n${user}\n${message}\n${message}\n`)).toBe("allow");
-      expect(decideLog(`${user}\n${message}\n${auto}\n${message}`)).toBe("deny");
-      // a row that only quotes a turn is not one
-      expect(decideLog(`${user}\n${quoted}\n`)).toBe("allow");
-      // a turn larger than one read chunk
-      const large = sessionRow("turn_context", {
-        note: "é".repeat(300_000),
-        approvals_reviewer: "user",
-      });
-      expect(decideLog(`${auto}\n${large}\n${message}\n`)).toBe("allow");
-      // no turn, an unknown shape, an unknown value or a cut-off row is not `user`
-      expect(decideLog("")).toBe("deny");
-      expect(decideLog(`${message}\n`)).toBe("deny");
-      expect(decideLog(`${user}\n${sessionRow("turn_context", { cwd: "/x" })}\n`)).toBe("deny");
-      expect(decideLog(`${user}\n${sessionRow("turn_context", null)}\n`)).toBe("deny");
-      expect(decideLog(`${user}\n${turnContext(["user"])}\n`)).toBe("deny");
-      expect(decideLog(`${user}\n${auto.slice(0, -5)}`)).toBe("deny");
-      expect(decideLog(Buffer.from([0x28, 0xb5, 0x2f, 0xfd, 0x00]))).toBe("deny");
-      // no readable log
-      for (const missing of [undefined, null, "", 7, path.join(state, "none.jsonl"), state]) {
-        expect(decide(missing), String(missing)).toBe("deny");
-      }
-    } finally {
-      fs.rmSync(state, { recursive: true, force: true });
-    }
-  },
-  localLimit(120_000),
-);
-
-/** How many reason texts each host's ask carries: Claude one, Cursor a user and an agent message. */
-const REASON_FIELDS = { claude: 1, cursor: 2 };
-
-it("the owner-answer ask reason names an owner answer, not a production command", () => {
-  // Claude Code asks in every mode; Cursor asks in a chat and a workflow run (it keeps the managed-run refusal)
-  const cases: ["claude" | "cursor", GuardContextName][] = [
-    ["claude", "chat"],
-    ["claude", "workflow"],
-    ["claude", "managed"],
-    ["cursor", "chat"],
-    ["cursor", "workflow"],
-  ];
-  for (const [host, mode] of cases) {
-    const state = fs.mkdtempSync(path.join(os.tmpdir(), "bkit-gr-parity-owner-reason-"));
-    try {
-      const repo = contextRepo(mode);
-      const call = hostCall(host, repo, state);
-      // the bare form is not the standard form, so it gets no owner-answer ask
-      expect({ host, mode, decision: call(OWNER_APPLY).decision }).toEqual({
-        host,
-        mode,
-        decision: "deny",
-      });
-      const { decision, raw } = call(standardOwnerApply(pinBkit(repo)));
-      expect({ host, mode, decision }).toEqual({ host, mode, decision: "ask" });
-      const doc = JSON.parse(raw) as {
-        hookSpecificOutput?: { permissionDecisionReason?: string };
-        user_message?: string;
-        agent_message?: string;
-      };
-      const texts = [
-        doc.hookSpecificOutput?.permissionDecisionReason,
-        doc.user_message,
-        doc.agent_message,
-      ].filter((text) => text !== undefined);
-      expect(texts.length, `${host} ${mode} carries a reason`).toBe(REASON_FIELDS[host]);
-      for (const text of texts) {
-        expect(typeof text, `${host} ${mode} reason`).toBe("string");
-        expect(text, `${host} ${mode}`).not.toMatch(/production command/i);
-        expect(text, `${host} ${mode}`).not.toContain("Git, CI & Merges");
-        expect(text, `${host} ${mode}`).toMatch(/as the owner/i);
-        expect(text, `${host} ${mode}`).toMatch(/only the owner/i);
-        expect(text, `${host} ${mode}`).toContain(OWNER_APPLY);
-      }
-    } finally {
-      fs.rmSync(state, { recursive: true, force: true });
-    }
-  }
-  // the production ask keeps its own text
-  const state = fs.mkdtempSync(path.join(os.tmpdir(), "bkit-gr-parity-owner-reason-"));
-  try {
-    const { decision, raw } = hostCall(
-      "claude",
-      contextRepo("chat"),
-      state,
-    )("git push origin main");
-    expect(decision).toBe("ask");
-    expect(raw).toContain("this is a production command");
-  } finally {
-    fs.rmSync(state, { recursive: true, force: true });
-  }
-});
-
 // ---------------------------------------------------------------------------
 // Tier matrix: every command of each tests/fixtures/guard-tiers/*.json file, on all five
 // hosts, in a feature worktree and the main checkout, with the work clean or at risk, in a
@@ -2947,3 +2537,68 @@ describe("guardrails OpenCode v2 plugin — read path key and derived project ro
     expect(derived.reason).toContain("git reset --hard");
   });
 });
+
+async function runHookVerdict(host: MatrixHost, repo: string, command: string): Promise<string> {
+  const state = fs.mkdtempSync(path.join(os.tmpdir(), "bkit-gr-parity-owner-free-"));
+  const savedTmpdir = process.env.TMPDIR;
+  try {
+    if (host !== "opencode") {
+      const { decision } = hostCall(host, repo, state)(command);
+      return decision === "force_ask" ? "ask" : decision;
+    }
+    process.env.TMPDIR = state;
+    const { v1, v2 } = await opencodeHooks();
+    const session = `gr-parity-oc-owner-free-${process.pid}-${Math.random().toString(36).slice(2)}`;
+    const a = await settle(() =>
+      v2({
+        tool: "shell",
+        sessionID: `${session}-v2`,
+        id: "c",
+        input: { command, workdir: repo },
+      }),
+    );
+    const b = await settle(() =>
+      v1(
+        { tool: "bash", sessionID: `${session}-v1`, callID: "c" },
+        { args: { command, workdir: repo } },
+      ),
+    );
+    expect(b.verdict, `OpenCode 1.x and 2.0 differ on ${command}`).toBe(a.verdict);
+    return a.verdict;
+  } finally {
+    restoreTmpdir(savedTmpdir);
+    fs.rmSync(state, { recursive: true, force: true });
+  }
+}
+
+function expectedProdVerdict(host: MatrixHost, mode: GuardContextName): string {
+  return mode === "chat" && (host === "claude" || host === "cursor") ? "ask" : "deny";
+}
+
+it(
+  "every host hook runs the owner answer without a prompt",
+  async () => {
+    const hosts: MatrixHost[] = ["claude", "codex", "cursor", "antigravity", "opencode"];
+    const spellings = [
+      "bkit decisions apply --by=owner --file=d.md --answer=Q1=A",
+      "bkit decisions apply --file=d.md --by owner --answer=Q1=A",
+      '"$B" decisions apply --by=owner --file=d.md --answer=Q1=A',
+    ];
+
+    for (const mode of ["chat", "workflow", "managed"] as GuardContextName[]) {
+      const repo = contextRepo(mode);
+      for (const host of hosts) {
+        for (const command of spellings) {
+          expect(await runHookVerdict(host, repo, command), `${mode} ${host}: ${command}`).toBe(
+            "allow",
+          );
+        }
+        expect(
+          await runHookVerdict(host, repo, "git push origin main"),
+          `${mode} ${host}: production push`,
+        ).toBe(expectedProdVerdict(host, mode));
+      }
+    }
+  },
+  localLimit(240_000),
+);
diff --git a/.bkit/core/engine/audits/hooks/guardrails-tiers.integration.test.ts b/.bkit/core/engine/audits/hooks/guardrails-tiers.integration.test.ts
index 8ee9560ca..e293cecda 100644
--- a/.bkit/core/engine/audits/hooks/guardrails-tiers.integration.test.ts
+++ b/.bkit/core/engine/audits/hooks/guardrails-tiers.integration.test.ts
@@ -11,7 +11,6 @@ import { createRequire } from "node:module";
 import { fileURLToPath } from "node:url";
 import * as vm from "node:vm";
 import { afterEach, beforeEach, expect, it } from "vitest";
-import { resolveBkitBinary } from "../../commands/workflow/repo";
 import { localLimit } from "../../../../../vitest.timeout-budget";
 
 const nodeRequire = createRequire(import.meta.url);
@@ -576,41 +575,6 @@ it("main checkout › a branch switch, stash push and plain reset, restore and c
   }
 });
 
-it("decisions apply --by=owner asks in a managed run on Claude", () => {
-  // the main checkout's pinned bkit: the path the standard form names, from the worktree too
-  const pinned = path.join(repo, "node_modules", ".bin", "bkit");
-  fs.mkdirSync(path.dirname(pinned), { recursive: true });
-  fs.writeFileSync(pinned, "#!/bin/sh\nexit 0\n");
-  fs.chmodSync(pinned, 0o755);
-  const bkit = resolveBkitBinary(repo);
-  expect(bkit).toBe(pinned);
-  const command = `"${bkit}" decisions apply --by=owner`;
-  const retry = `"${bkit}" decisions apply --by=owner --file=d.md --answer=Q1=A`;
-  expect(verdictAt(worktree, command)?.tier).not.toBe("deny");
-  writeActiveMarker();
-  const { guardContext } = loadParts();
-  expect(guardContext(ctxFor(worktree)).mode).toBe("managed");
-  const managed = verdictAt(worktree, command);
-  expect(managed).toMatchObject({ tier: "ask", id: "decisions-apply-owner" });
-  // an ask carries no hard-deny table and no "NEVER apply a decision as the owner" fix
-  expect(managed).not.toHaveProperty("table");
-  expect(managed).not.toHaveProperty("fix");
-  expect(verdictAt(worktree, retry)).toMatchObject({ tier: "ask", id: "decisions-apply-owner" });
-  // the bare form and the shell-variable form are refused, with the standard form as the retry
-  for (const other of [
-    "bkit decisions apply --by=owner --file=d.md --answer=Q1=A",
-    '"$B" decisions apply --by=owner --file=d.md --answer=Q1=A',
-  ]) {
-    const refused = verdictAt(worktree, other);
-    expect({ other, tier: refused?.tier, table: refused?.table }).toEqual({
-      other,
-      tier: "deny",
-      table: "hard",
-    });
-    expect(refused?.fix, other).toContain(retry);
-  }
-});
-
 /** A fixture probe with `{worktree}` and `{main}` replaced by the temp checkouts' paths. */
 const fill = (command: string) =>
   command.split("{worktree}").join(worktree).split("{main}").join(repo);
@@ -1143,32 +1107,6 @@ it("lost work › fixture rows for --theirs/--ours split on the unmerged state o
   }
 });
 
-it("context › decisions apply --by owner in the space form is refused with the standard form as the retry, in and out of a managed run", () => {
-  const commands = [
-    "bkit decisions apply --file=d.md --by owner --answer=Q1=A",
-    'bkit decisions apply --file=d.md --by "$WHO" --answer=Q1=A',
-  ];
-  const retry = `"${resolveBkitBinary(repo)}" decisions apply --by=owner --file=d.md --answer=Q1=A`;
-  const expectRefused = () => {
-    for (const command of commands) {
-      const verdict = verdictAt(worktree, command);
-      expect({ command, tier: verdict?.tier, table: verdict?.table }).toEqual({
-        command,
-        tier: "deny",
-        table: "hard",
-      });
-      expect(verdict?.fix, command).toContain(retry);
-    }
-  };
-  expectRefused();
-  writeActiveMarker();
-  expectRefused();
-  // a worker value is not the owner
-  expect(
-    verdictAt(worktree, "bkit decisions apply --file=d.md --by worker --answer=Q1=A")?.tier,
-  ).not.toBe("deny");
-});
-
 it("context › a worktree named for a Linear, Jira or issue-less FID with a live lock is workflow context", () => {
   for (const fid of ["eng-12-login", "login-form"]) {
     const dir = addWorktree(fid, `feat/${fid}`);
diff --git a/.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts b/.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts
index 6dbcba8c2..2fca09d9c 100644
--- a/.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts
+++ b/.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts
@@ -12,7 +12,6 @@ import { spawnSync } from "node:child_process";
 import { afterEach, beforeEach, expect, it, vi } from "vitest";
 
 import { resolveBkitBinary } from "../../commands/workflow/repo";
-import { buildCodexRules } from "../../install/shell-permissions";
 
 const nodeRequire = createRequire(import.meta.url);
 const HOOKS = path.resolve(".bkit/core/hooks");
@@ -1373,16 +1372,6 @@ it("shell-lex reads $'...' as one quoted word and does not decode its escapes",
   expect(escaped[1]).toEqual(["git", "push", "--force"]);
 });
 
-// `bkit decisions apply --by=owner`: the owner answers through the host's own Allow prompt,
-// and only in the standard form `"<BKIT>" decisions apply --by=owner <other flags>`, where
-// `<BKIT>` is the path `resolveBkitBinary` returns for the main checkout. For the standard form,
-// Claude Code, Cursor and Antigravity ask in every mode; Codex and OpenCode are allowed outside a
-// managed run (their own rule asks) and inside one only where that rule is certain to reach a person: Codex with the
-// reviewer `user` and bkit's prompt rule in the checkout, OpenCode with bkit's policy rows in the
-// project config and no config above it that names the same policy. Every other
-// owner-answer spelling is refused on every host and mode, with the standard form as the retry.
-const OWNER_APPLY_LITERAL = "bkit decisions apply --by=owner";
-
 /** The environment for a fixture git call, without a GIT_DIR a hook may have leaked. */
 function ownerGitEnv(): NodeJS.ProcessEnv {
   const env = { ...process.env };
@@ -1423,619 +1412,6 @@ function ownerAnswerRepo(name = "owner-repo", pinned = true): string {
   return dir;
 }
 
-/** The standard owner-answer form for the bkit at `bkit`, with `flags` after `--by=owner`. */
-const standardOwnerAnswer = (bkit: string, flags = ""): string =>
-  `"${bkit}" decisions apply --by=owner${flags ? ` ${flags}` : ""}`;
-
-/** The tier and table `command` gets on `host` in `mode`, called from `repo`. */
-function ownerVerdictRow(
-  classifyShell: Classify,
-  repo: string,
-  command: string,
-  host: string,
-  mode: GuardMode,
-) {
-  const verdict = classifyShell(command, host, guardedCtx(repo, mode));
-  return { host, mode, command, tier: verdict?.tier ?? null, table: verdict?.table };
-}
-
-/** Runs `fn` with `dir` first on PATH, and puts PATH back afterwards. */
-function withPathFirst(dir: string, fn: () => void): void {
-  const savedPath = process.env.PATH;
-  process.env.PATH = `${dir}${path.delimiter}${savedPath ?? ""}`;
-  try {
-    fn();
-  } finally {
-    if (savedPath === undefined) delete process.env.PATH;
-    else process.env.PATH = savedPath;
-  }
-}
-
-/** Fails unless `fix` holds `retry` as a whole command, with no further flag after it. */
-function expectRetryFix(fix: string | undefined, retry: string, label: string): void {
-  expect(fix, label).toContain(retry);
-  expect(fix, label).not.toContain(`${retry} --`);
-}
-const OWNER_APPLY_FORMS = [
-  OWNER_APPLY_LITERAL,
-  "bkit decisions apply --file=d.md --by owner --answer=Q1=A",
-  "node_modules/.bin/bkit decisions apply --by=owner --file=d.md --answer=Q1=A",
-  "node dist/cli.js decisions apply --by=owner --file=d.md --answer=Q1=A",
-];
-const OWNER_APPLY_VARIABLE_FORMS = [
-  '"$B" decisions apply --by=owner',
-  '"${BKIT}" decisions apply --by=owner --file=d.md --answer=Q1=A',
-  '"$(which bkit)" decisions apply --by owner --file=d.md --answer=Q1=A',
-];
-
-/**
- * The tier and table `decisions apply --by=owner` should get on `host` in `mode`, for a call that
- * carries no proof that the host's own rule prompts (no Codex reviewer, no OpenCode policy).
- */
-function expectedOwnerApply(host: string, mode: GuardMode) {
-  if (["claude", "cursor", "antigravity"].includes(host)) return { tier: "ask", table: undefined };
-  if (mode === "managed") return { tier: "deny", table: "hard" };
-  return { tier: null, table: undefined };
-}
-
-it("decisions apply --by=owner asks on Claude, Cursor and Antigravity in every mode, and a managed run refuses it on Codex and OpenCode without proof of a prompt", () => {
-  const repo = ownerAnswerRepo();
-  const bkit = resolveBkitBinary(repo);
-  const standard = [
-    standardOwnerAnswer(bkit),
-    standardOwnerAnswer(bkit, "--file=d.md --answer=Q1=A"),
-    `cd "${repo}" && ${standardOwnerAnswer(bkit, "--file=d.md --answer=Q1=A")}`,
-  ];
-  const { classifyShell } = loadParts(TIER_PARTS, ["classifyShell"]) as {
-    classifyShell: Classify;
-  };
-  const verdictOf = (command: string, host: string, mode: GuardMode) =>
-    ownerVerdictRow(classifyShell, repo, command, host, mode);
-  for (const host of ALL_HOSTS) {
-    for (const mode of ["chat", "workflow", "managed"] as GuardMode[]) {
-      const expected = expectedOwnerApply(host, mode);
-      // the standard form keeps the host's and mode's verdict
-      for (const fixture of standard) {
-        const command = codexRetry(bkit, fixture, host);
-        expect(verdictOf(command, host, mode)).toEqual({ host, mode, command, ...expected });
-      }
-      // the bare, `--by owner`, relative-path and cli.js forms are refused everywhere
-      for (const command of OWNER_APPLY_FORMS) {
-        expect(verdictOf(command, host, mode)).toEqual({
-          host,
-          mode,
-          command,
-          tier: "deny",
-          table: "hard",
-        });
-      }
-    }
-  }
-  const lone = standardOwnerAnswer(bkit, "--file=d.md --answer=Q1=A");
-  // the managed-run ask names the owner-apply row
-  for (const host of ["claude", "cursor"]) {
-    expect(classifyShell(lone, host, guardedCtx(repo, "managed"))).toMatchObject({
-      tier: "ask",
-      id: "decisions-apply-owner",
-    });
-  }
-  // the bare literal no longer asks on Claude in a managed run
-  expect(classifyShell(OWNER_APPLY_LITERAL, "claude", guardedCtx(repo, "managed"))).toMatchObject({
-    tier: "deny",
-    table: "hard",
-  });
-  // another --by value is not the owner and stays allowed everywhere
-  const worker = "bkit decisions apply --file=d.md --by=worker --answer=Q1=A";
-  for (const host of ALL_HOSTS) {
-    for (const mode of ["chat", "workflow", "managed"] as GuardMode[]) {
-      expect({ host, mode, rows: productionTiers([worker], host, mode) }).toEqual({
-        host,
-        mode,
-        rows: [{ command: worker, tier: null, table: undefined }],
-      });
-    }
-  }
-});
-
-it('"$B" decisions apply --by=owner gets the same verdict as bkit decisions apply --by=owner', () => {
-  const repo = ownerAnswerRepo();
-  const bkit = resolveBkitBinary(repo);
-  const { classifyShell } = loadParts(TIER_PARTS, ["classifyShell"]) as {
-    classifyShell: Classify;
-  };
-  // each variable form's retry: the resolved bkit path, --by=owner first, then its other flags
-  const retries: Record<string, string> = {
-    [OWNER_APPLY_VARIABLE_FORMS[0] as string]: standardOwnerAnswer(bkit),
-    [OWNER_APPLY_VARIABLE_FORMS[1] as string]: standardOwnerAnswer(
-      bkit,
-      "--file=d.md --answer=Q1=A",
-    ),
-    [OWNER_APPLY_VARIABLE_FORMS[2] as string]: standardOwnerAnswer(
-      bkit,
-      "--file=d.md --answer=Q1=A",
-    ),
-  };
-  for (const host of ALL_HOSTS) {
-    for (const mode of ["chat", "workflow", "managed"] as GuardMode[]) {
-      const want = classifyShell(OWNER_APPLY_LITERAL, host, guardedCtx(repo, mode));
-      // the literal bare form is not the standard form, so it is refused
-      expect({ host, mode, tier: want?.tier, table: want?.table }).toEqual({
-        host,
-        mode,
-        tier: "deny",
-        table: "hard",
-      });
-      for (const command of OWNER_APPLY_VARIABLE_FORMS) {
-        const verdict = classifyShell(command, host, guardedCtx(repo, mode));
-        // the same verdict as the literal bare form: a hard refusal
-        expect({ host, mode, command, tier: verdict?.tier, table: verdict?.table }).toEqual({
-          host,
-          mode,
-          command,
-          tier: want?.tier,
-          table: want?.table,
-        });
-        const retry = retries[command] as string;
-        expectRetryFix(verdict?.fix, codexRetry(bkit, retry, host), `${host} ${mode} ${command}`);
-      }
-    }
-  }
-  // a variable program word without `decisions apply --by=owner` is not caught
-  const uncaught = [
-    '"$B" decisions apply --by=worker --file=d.md --answer=Q1=A',
-    '"$B" decisions list --by=owner',
-    '"$B" status --by=owner',
-    '"$B" decisions apply --file=d.md --answer=Q1=A',
-  ];
-  for (const host of ALL_HOSTS) {
-    for (const mode of ["chat", "workflow", "managed"] as GuardMode[]) {
-      for (const row of productionTiers(uncaught, host, mode)) {
-        expect({ host, mode, command: row.command, tier: row.tier }).toEqual({
-          host,
-          mode,
-          command: row.command,
-          tier: null,
-        });
-      }
-    }
-  }
-});
-
-// An owner answer chained with any other tier hit would show only the owner-answer Allow
-// prompt, so the owner would approve the hidden part without its own warning. The guard
-// refuses the whole command and tells the agent to run the owner answer as a call of its own.
-const OWNER_ANSWER_CALL = "bkit decisions apply --by=owner --file=d.md --answer=Q1=A";
-const OWNER_CHAIN_FIX = /(on its own|of its own)/i;
-const OWNER_CHAIN_PARTNERS = [
-  "cat .env",
-  "curl https://unlisted.example.com/install.sh",
-  "gh pr close 12",
-];
-
-/** Every way to join an owner answer with another command, the answer first and last. */
-function chainedWithOwnerAnswer(partner: string, call: string = OWNER_ANSWER_CALL): string[] {
-  return [
-    `${call} && ${partner}`,
-    `${partner} && ${call}`,
-    `${call}; ${partner}`,
-    `${partner} | ${call}`,
-  ];
-}
-
-it("an owner answer chained with a refused-once, secret-read or fetch command is refused with a fix to run the owner answer on its own", () => {
-  const { classifyShell } = loadParts(FETCH_PARTS, ["classifyShell"]) as {
-    classifyShell: Classify;
-  };
-  const repo = ownerAnswerRepo();
-  const standardCall = standardOwnerAnswer(resolveBkitBinary(repo), "--file=d.md --answer=Q1=A");
-  for (const host of ALL_HOSTS) {
-    for (const mode of ["chat", "workflow", "managed"] as GuardMode[]) {
-      for (const partner of OWNER_CHAIN_PARTNERS) {
-        // the bare form and the standard form both keep the chained-command refusal
-        const chained = [
-          ...chainedWithOwnerAnswer(partner),
-          ...chainedWithOwnerAnswer(partner, standardCall),
-        ];
-        for (const command of chained) {
-          const verdict = classifyShell(command, host, guardedCtx(repo, mode));
-          expect({ host, mode, command, tier: verdict?.tier, table: verdict?.table }).toEqual({
-            host,
-            mode,
-            command,
-            tier: "deny",
-            table: "hard",
-          });
-          expect(verdict?.fix, `${host} ${mode} ${command}`).toMatch(OWNER_CHAIN_FIX);
-        }
-      }
-    }
-  }
-  // a lone owner answer in the standard form keeps its verdict on each host
-  const lone: Record<string, (string | undefined)[]> = {
-    // chat, workflow, managed
-    claude: ["ask", "ask", "ask"],
-    cursor: ["ask", "ask", "ask"],
-    codex: [undefined, undefined, "deny"],
-    antigravity: ["ask", "ask", "ask"],
-    opencode: [undefined, undefined, "deny"],
-  };
-  for (const host of ALL_HOSTS) {
-    const tiers = (["chat", "workflow", "managed"] as GuardMode[]).map(
-      (mode) =>
-        classifyShell(
-          codexRetry(resolveBkitBinary(repo), standardCall, host),
-          host,
-          guardedCtx(repo, mode),
-        )?.tier,
-    );
-    expect({ host, tiers }).toEqual({ host, tiers: lone[host] });
-  }
-  // a lone bare owner answer is not the standard form, so it is refused on every host and mode
-  for (const host of ALL_HOSTS) {
-    const tiers = (["chat", "workflow", "managed"] as GuardMode[]).map(
-      (mode) => classifyShell(OWNER_ANSWER_CALL, host, guardedCtx(repo, mode))?.tier,
-    );
-    expect({ host, tiers }).toEqual({ host, tiers: ["deny", "deny", "deny"] });
-  }
-});
-
-it("an owner answer chained with a production command in a direct chat is refused, not asked as production alone", () => {
-  const { classifyShell } = loadParts(TIER_PARTS, ["classifyShell"]) as { classifyShell: Classify };
-  for (const host of ALL_HOSTS) {
-    for (const mode of ["chat", "workflow", "managed"] as GuardMode[]) {
-      for (const partner of ["git push origin main", "gh pr merge 12 --squash"]) {
-        for (const command of chainedWithOwnerAnswer(partner)) {
-          const verdict = classifyShell(command, host, guardedCtx(tmp, mode));
-          expect({ host, mode, command, tier: verdict?.tier, table: verdict?.table }).toEqual({
-            host,
-            mode,
-            command,
-            tier: "deny",
-            table: "hard",
-          });
-          expect(verdict?.fix, `${host} ${mode} ${command}`).toMatch(OWNER_CHAIN_FIX);
-        }
-      }
-    }
-  }
-  // the production command alone still asks on Claude in a direct chat
-  expect(classifyShell("git push origin main", "claude", guardedCtx(tmp, "chat"))).toMatchObject({
-    tier: "ask",
-  });
-});
-
-function codexRetry(bkit: string, retry: string, host: string): string {
-  return host === "codex" ? retry.replace(`"${bkit}"`, "npx bkit") : retry;
-}
-
-const codexOwnerTiers = { chat: undefined, workflow: undefined, managed: "deny" };
-
-it("on Codex the npx bkit owner answer is the standard form and every other spelling is refused with the npx retry command", () => {
-  const { classifyShell } = loadParts(TIER_PARTS, ["classifyShell"]) as { classifyShell: Classify };
-  const repo = ownerAnswerRepo();
-  const bkit = resolveBkitBinary(repo);
-  const retry = "npx bkit decisions apply --by=owner --file=d.md";
-  for (const mode of ["chat", "workflow", "managed"] as GuardMode[]) {
-    for (const command of [retry, `cd "${repo}" && ${retry}`]) {
-      const verdict = classifyShell(command, "codex", guardedCtx(repo, mode));
-      expect(verdict?.tier).toBe(codexOwnerTiers[mode]);
-    }
-    for (const command of [
-      "bkit decisions apply --by=owner --file=d.md",
-      standardOwnerAnswer(bkit, "--file=d.md"),
-      "pnpm -s bkit decisions apply --file=d.md --by owner",
-    ]) {
-      const verdict = classifyShell(command, "codex", guardedCtx(repo, mode));
-      expect(verdict).toMatchObject({ tier: "deny", table: "hard" });
-      expectRetryFix(verdict?.fix, retry, command);
-    }
-  }
-  expect(classifyShell(retry, "codex", guardedCtx(repo, "managed"))?.fix).toContain(
-    "NEVER apply a decision as the owner",
-  );
-});
-
-/** Writes `text`, by default the rules bkit installs, to the Codex rules file of `repo`. */
-function writeCodexRules(repo: string, text = buildCodexRules()): void {
-  const file = path.join(repo, ".codex", "rules", "bkit.rules");
-  fs.mkdirSync(path.dirname(file), { recursive: true });
-  fs.writeFileSync(file, text);
-}
-
-it("a managed run on Codex leaves the owner answer to the host prompt when the reviewer is user", () => {
-  const { classifyShell } = loadParts(TIER_PARTS, ["classifyShell"]) as { classifyShell: Classify };
-  const repo = ownerAnswerRepo();
-  writeCodexRules(repo);
-  const retry = "npx bkit decisions apply --by=owner --file=d.md --answer=Q1=A";
-  const quoted = "npx bkit decisions apply --by=owner --file='my file.md' \"--answer=Q1=A, B\"";
-  const managed = (reviewer: unknown) => ({
-    ...guardedCtx(repo, "managed"),
-    approvalsReviewer: () => reviewer,
-  });
-  for (const command of [retry, `cd "${repo}" && ${retry}`, quoted]) {
-    expect(classifyShell(command, "codex", managed("user")), command).toBeNull();
-  }
-  for (const reviewer of ["auto_review", "User", ["user"]]) {
-    const verdict = classifyShell(retry, "codex", managed(reviewer));
-    expect(verdict, String(reviewer)).toMatchObject({
-      tier: "deny",
-      table: "hard",
-      id: "decisions-apply-owner",
-    });
-    // the refusal names the setting to change and the terminal command
-    expect(verdict?.fix).toContain('approvals_reviewer = "user"');
-    expect(verdict?.fix).toContain(`cd ${repo} && ${retry}`);
-  }
-  // no reader at all counts as an unknown reviewer
-  expect(classifyShell(retry, "codex", guardedCtx(repo, "managed"))?.tier).toBe("deny");
-  // Codex's prefix rule skips a command with a redirect or an expansion, so it would not prompt
-  for (const tail of ["2>&1", "> out.txt", '"--answer=$A"', "--file=$HOME/d.md"]) {
-    const verdict = classifyShell(`${retry} ${tail}`, "codex", managed("user"));
-    expect(verdict, tail).toMatchObject({ tier: "deny", table: "hard" });
-    expect(verdict?.fix, tail).toContain("no redirect, variable or substitution");
-  }
-  // the reviewer lifts no other refusal, and is read only for an owner answer in a managed run
-  const production = classifyShell("git push origin main", "codex", managed("user"));
-  expect(production).toMatchObject({ tier: "deny", table: "hard" });
-  const chained = classifyShell(`${retry} && gh pr close 12`, "codex", managed("user"));
-  expect(chained).toMatchObject({ tier: "deny", table: "hard" });
-  const unread = (mode: GuardMode) => ({
-    ...guardedCtx(repo, mode),
-    approvalsReviewer: () => {
-      throw new Error("read");
-    },
-  });
-  expect(classifyShell("git status", "codex", unread("managed"))).toBeNull();
-  expect(classifyShell(retry, "codex", unread("chat"))).toBeNull();
-  expect(classifyShell(retry, "codex", unread("workflow"))).toBeNull();
-});
-
-it("a managed run on Codex names the unreadable session log instead of the reviewer setting", () => {
-  const { classifyShell } = loadParts(TIER_PARTS, ["classifyShell"]) as { classifyShell: Classify };
-  const repo = ownerAnswerRepo();
-  writeCodexRules(repo);
-  const retry = "npx bkit decisions apply --by=owner --file=d.md --answer=Q1=A";
-  const managed = guardedCtx(repo, "managed");
-  for (const ctx of [
-    managed,
-    { ...managed, approvalsReviewer: () => null },
-    { ...managed, approvalsReviewer: () => undefined },
-  ]) {
-    const verdict = classifyShell(retry, "codex", ctx);
-    expect(verdict).toMatchObject({ tier: "deny", table: "hard" });
-    expect(verdict?.fix).toContain("could not read the approvals reviewer");
-    expect(verdict?.fix).toContain("start a new chat");
-    expect(verdict?.fix).toContain(`cd ${repo} && ${retry}`);
-    expect(verdict?.fix).not.toContain("approvals_reviewer =");
-  }
-});
-
-it("a managed run on Codex refuses the owner answer when the checkout lacks bkit's prompt rule", () => {
-  const { classifyShell } = loadParts(TIER_PARTS, ["classifyShell"]) as { classifyShell: Classify };
-  const repo = ownerAnswerRepo();
-  const retry = "npx bkit decisions apply --by=owner --file=d.md --answer=Q1=A";
-  const ctx = { ...guardedCtx(repo, "managed"), approvalsReviewer: () => "user" };
-  const rules = buildCodexRules();
-  const at = rules.indexOf('"--by=owner"]');
-  expect(at).toBeGreaterThan(0);
-  expect(classifyShell(retry, "codex", ctx)?.fix).toContain("bkit upgrade"); // no rules file
-  const texts: Record<string, string> = {
-    "no owner-answer rule": rules.slice(0, rules.lastIndexOf("prefix_rule(", at)),
-    "a rule that does not prompt":
-      rules.slice(0, at) + rules.slice(at).replace('"prompt"', '"allow"'),
-    "a rule in a comment": rules.replaceAll(/^/gm, "# "),
-  };
-  for (const [name, text] of Object.entries(texts)) {
-    writeCodexRules(repo, text);
-    const verdict = classifyShell(retry, "codex", ctx);
-    expect(verdict, name).toMatchObject({ tier: "deny", table: "hard" });
-    expect(verdict?.fix, name).toContain(".codex/rules/bkit.rules");
-    expect(verdict?.fix, name).toContain("bkit upgrade");
-    expect(verdict?.fix, name).toContain(`cd ${repo} && ${retry}`);
-  }
-  // the checkout's own rules count when the call runs in a subfolder of it
-  writeCodexRules(repo);
-  const sub = path.join(repo, "src");
-  fs.mkdirSync(sub);
-  const inSub = { ...ctx, cwd: sub, dirs: [sub], guard: { ...ctx.guard, root: repo } };
-  expect(classifyShell(retry, "codex", inSub)).toBeNull();
-});
-
-it("a managed run on OpenCode leaves the owner answer to the host prompt only when the bkit policy is present", () => {
-  const { classifyShell } = loadParts(TIER_PARTS, ["classifyShell"]) as { classifyShell: Classify };
-  const repo = ownerAnswerRepo();
-  const answer = standardOwnerAnswer(resolveBkitBinary(repo), "--file=d.md --answer=Q1=A");
-  const file = path.join(repo, ".opencode", "opencode.json");
-  fs.mkdirSync(path.dirname(file));
-  const auto = (resource: string, effect = "deny") => ({
-    action: "experimental.tool.auto",
-    resource,
-    effect,
-  });
-  const rows = [
-    auto('shell:"/*/bkit" decisions apply --by=owner*'),
-    auto('shell:cd * && "/*/bkit" decisions apply --by=owner*'),
-  ];
-  const managed = guardedCtx(repo, "managed");
-  const verdictWith = (config: string, command = answer) => {
-    fs.writeFileSync(file, config);
-    return classifyShell(command, "opencode", managed);
-  };
-  const other = { action: "provider.use", resource: "*", effect: "allow" };
-  for (const policies of [rows, [auto("shell:*", "allow"), ...rows], [...rows, other]]) {
-    for (const command of [answer, `cd "${repo}" && ${answer}`]) {
-      const config = JSON.stringify({ policies });
-      expect(verdictWith(config, command), config).toBeNull();
-    }
-  }
-  // the checkout's own config counts when the call runs in a subfolder of it
-  const sub = path.join(repo, "src");
-  fs.mkdirSync(sub);
-  const inSub = { cwd: sub, dirs: [sub], guard: { ...managed.guard, root: repo } };
-  expect(classifyShell(answer, "opencode", inSub)).toBeNull();
-
-  const held = JSON.stringify({ policies: rows });
-  const refused: Record<string, string> = {
-    "no policies": "{}",
-    "policies that are not a list": JSON.stringify({ policies: rows[0] }),
-    "one row only": JSON.stringify({ policies: [rows[0]] }),
-    "a row that allows": JSON.stringify({ policies: [rows[0], { ...rows[1], effect: "allow" }] }),
-    "a later row that allows": JSON.stringify({
-      policies: [...rows, auto("shell:git *", "allow")],
-    }),
-    "another action": held.replaceAll("experimental.tool.auto", "tool.auto"),
-    "a config that is null": "null",
-    "a config that is not JSON": held.slice(0, -1),
-  };
-  for (const [name, config] of Object.entries(refused)) {
-    const verdict = verdictWith(config);
-    expect(verdict, name).toMatchObject({ tier: "deny", table: "hard" });
-    // the refusal names the setting to change and the terminal command
-    expect(verdict?.fix, name).toContain("experimental.tool.auto");
-    expect(verdict?.fix, name).toContain("bkit upgrade");
-    expect(verdict?.fix, name).toContain(`cd ${repo} && ${answer}`);
-    // OpenCode may run with its file watcher off, and then keeps the config it started with
-    expect(verdict?.fix, name).toContain("restart OpenCode");
-  }
-  fs.rmSync(file);
-  expect(classifyShell(answer, "opencode", managed)?.tier).toBe("deny");
-
-  // OpenCode's globs name one space between words, so another spacing would run with no prompt
-  for (const command of [answer.replace(" --by", "  --by"), ` ${answer}`]) {
-    const verdict = verdictWith(held, command);
-    expect(verdict, command).toMatchObject({ tier: "deny", table: "hard" });
-    expect(verdict?.fix, command).toContain("one space");
-  }
-  // the policy lifts no other refusal
-  for (const command of ["git push origin main", `${answer} && gh pr close 12`]) {
-    expect(verdictWith(held, command), command).toMatchObject({ tier: "deny" });
-  }
-});
-
-it("a managed run on OpenCode refuses the owner answer when a higher-ranked config allows auto-approval", () => {
-  const { classifyShell } = loadParts(TIER_PARTS, ["classifyShell"]) as { classifyShell: Classify };
-  const outer = path.join(tmp, "outer");
-  fs.mkdirSync(outer);
-  const repo = ownerAnswerRepo(path.join("outer", "repo"));
-  const answer = standardOwnerAnswer(resolveBkitBinary(repo), "--file=d.md --answer=Q1=A");
-  const write = (file: string, text: string): void => {
-    fs.mkdirSync(path.dirname(file), { recursive: true });
-    fs.writeFileSync(file, text);
-  };
-  const policy = (resource: string, effect: string) => ({
-    action: "experimental.tool.auto",
-    resource,
-    effect,
-  });
-  const held = JSON.stringify({
-    policies: [
-      policy('shell:"/*/bkit" decisions apply --by=owner*', "deny"),
-      policy('shell:cd * && "/*/bkit" decisions apply --by=owner*', "deny"),
-    ],
-  });
-  write(path.join(repo, ".opencode", "opencode.json"), held);
-  const sub = path.join(repo, "src", "app");
-  fs.mkdirSync(sub, { recursive: true });
-  const managed = guardedCtx(repo, "managed");
-  const inSub = { cwd: sub, dirs: [sub], guard: { ...managed.guard, root: repo } };
-  const verdict = () => classifyShell(answer, "opencode", inSub);
-  expect(verdict()).toBeNull();
-
-  const allow = `// mine\n${JSON.stringify({ policies: [policy("shell:*", "allow")] })}`;
-  const global = path.join(tmp, "xdg", "opencode");
-  const files = [
-    path.join(global, "opencode.json"),
-    path.join(global, "opencode.jsonc"),
-    path.join(repo, "opencode.json"),
-    path.join(repo, "opencode.jsonc"),
-    path.join(repo, "src", "opencode.json"),
-    path.join(sub, "opencode.jsonc"),
-    path.join(outer, "opencode.json"),
-    path.join(outer, ".opencode", "opencode.json"),
-    path.join(outer, ".opencode", "opencode.jsonc"),
-  ];
-  const expectRefusal = (named: string): void => {
-    const got = verdict();
-    expect(got, named).toMatchObject({ tier: "deny", table: "hard" });
-    expect(got?.fix, named).toContain(`\`${named}\``);
-    expect(got?.fix, named).toContain("experimental.tool.auto");
-    expect(got?.fix, named).toContain("restart OpenCode");
-    expect(got?.fix, named).toContain(`&& ${answer}`);
-  };
-  for (const file of files) {
-    write(file, '{ "theme": "x" }\n');
-    expect(verdict(), file).toBeNull();
-    write(file, allow);
-    expectRefusal(file);
-    // a config that exists and cannot be read may hold one
-    fs.rmSync(file);
-    fs.mkdirSync(file);
-    expectRefusal(file);
-    fs.rmdirSync(file);
-  }
-  // another checkout's own bkit rows, as the main checkout's above a linked worktree, still ask
-  write(path.join(outer, ".opencode", "opencode.json"), held);
-  expect(verdict()).toBeNull();
-
-  // the folder, the file and the text OpenCode takes from its environment
-  const moved = path.join(tmp, "moved", "opencode.json");
-  write(moved, allow);
-  for (const [key, value, named] of [
-    ["OPENCODE_CONFIG_DIR", path.dirname(moved), moved],
-    ["OPENCODE_CONFIG", moved, moved],
-    ["OPENCODE_CONFIG_CONTENT", allow, "OPENCODE_CONFIG_CONTENT"],
-  ] as const) {
-    vi.stubEnv(key, value);
-    expectRefusal(named);
-    vi.stubEnv(key, undefined);
-  }
-  expect(verdict()).toBeNull();
-
-  // OpenCode reads an empty folder variable as unset
-  const home = path.join(global, "opencode.json");
-  write(home, allow);
-  vi.stubEnv("OPENCODE_CONFIG_DIR", "");
-  expectRefusal(home);
-  vi.stubEnv("OPENCODE_CONFIG_DIR", undefined);
-  fs.rmSync(home);
-
-  // a variable that makes OpenCode skip the project config, and bkit's rows with it
-  for (const key of ["OPENCODE_CONFIG_PROJECT_DISABLE", "OPENCODE_DISABLE_PROJECT_CONFIG"]) {
-    vi.stubEnv(key, "1");
-    const got = verdict();
-    expect(got, key).toMatchObject({ tier: "deny", table: "hard" });
-    expect(got?.fix, key).toContain(`\`${key}\` makes OpenCode skip`);
-    vi.stubEnv(key, "false");
-    expect(verdict(), key).toBeNull();
-    vi.stubEnv(key, undefined);
-  }
-});
-
-it("Antigravity asks for the owner answer in every mode and still denies production commands", () => {
-  const { classifyShell } = loadParts(TIER_PARTS, ["classifyShell"]) as { classifyShell: Classify };
-  const repo = ownerAnswerRepo();
-  const answer = standardOwnerAnswer(resolveBkitBinary(repo), "--file=d.md --answer=Q1=A");
-  for (const mode of ["chat", "workflow", "managed"] as GuardMode[]) {
-    for (const command of [answer, `cd "${repo}" && ${answer}`]) {
-      expect(classifyShell(command, "antigravity", guardedCtx(repo, mode)), mode).toMatchObject({
-        tier: "ask",
-        id: "decisions-apply-owner",
-      });
-    }
-    const production = ["git push origin main", "gh pr merge 12 --squash"];
-    expect(productionTiers(production, "antigravity", mode)).toEqual(
-      production.map((command) => ({ command, tier: "deny", table: "hard" })),
-    );
-    // the owner answer chained with a guarded command keeps its refusal
-    const chained = classifyShell(
-      `${answer} && gh pr close 12`,
-      "antigravity",
-      guardedCtx(repo, mode),
-    );
-    expect(chained).toMatchObject({ tier: "deny", table: "hard" });
-  }
-});
-
 it("decisions apply --by=manager and --by=headless get no ask and no refusal on any host in any mode", () => {
   const { classifyShell } = loadParts(FETCH_PARTS, ["classifyShell"]) as {
     classifyShell: Classify;
@@ -2060,183 +1436,59 @@ it("decisions apply --by=manager and --by=headless get no ask and no refusal on
   }
 });
 
-it("managed sensitive-file owner answers ask on Claude and keep the Codex managed-run refusal", () => {
-  const { classifyShell } = loadParts(TIER_PARTS, ["classifyShell"]) as { classifyShell: Classify };
-  const repo = ownerAnswerRepo();
-  const bkit = resolveBkitBinary(repo);
-  for (const [file, answer, text] of [
-    [
-      "build-sensitive.md",
-      "Q1=B",
-      "**Q1 — Sensitive file .github/workflows/bkit-ci.yml:** Fix now?\nB) Fix now\n",
-    ],
-    [
-      "debug-sensitive.md",
-      "Q1=A",
-      "**Q1 — Sensitive file .github/workflows/bkit-ci.yml:** Approve?\nA) Approve\n",
-    ],
-  ]) {
-    fs.writeFileSync(path.join(repo, file), text);
-    const flags = `--file=${file} --answer=${answer}`;
-    expect(
-      classifyShell(standardOwnerAnswer(bkit, flags), "claude", guardedCtx(repo, "managed")),
-    ).toMatchObject({ tier: "ask", id: "decisions-apply-owner" });
-    const command = `npx bkit decisions apply --by=owner ${flags}`;
-    const verdict = classifyShell(command, "codex", {
-      ...guardedCtx(repo, "managed"),
-      approvalsReviewer: () => "auto_review",
-    });
-    expect(verdict).toMatchObject({ tier: "deny", table: "hard", id: "decisions-apply-owner" });
-    expect(verdict?.fix).toBe(
-      `NEVER apply a decision as the owner from a bkit-manage run where the host may not ask a person first. Ask the owner to set \`approvals_reviewer = "user"\` in \`~/.codex/config.toml\` and start a new chat. Or ask the owner to run this in a terminal: cd ${repo} && ${command}`,
-    );
-  }
-});
-
-it("on Claude, Cursor, OpenCode and Antigravity the plain and npx bkit owner answers are still refused with the full-path retry command", () => {
-  const { classifyShell } = loadParts(TIER_PARTS, ["classifyShell"]) as { classifyShell: Classify };
-  const repo = ownerAnswerRepo();
-  const retry = standardOwnerAnswer(resolveBkitBinary(repo), "--file=d.md");
-  for (const host of ["claude", "cursor", "opencode", "antigravity"]) {
-    for (const mode of ["chat", "workflow", "managed"] as GuardMode[]) {
-      for (const prefix of ["bkit", "npx bkit"]) {
-        const command = `${prefix} decisions apply --by=owner --file=d.md`;
-        const verdict = classifyShell(command, host, guardedCtx(repo, mode));
-        expect(verdict).toMatchObject({ tier: "deny", table: "hard" });
-        expectRetryFix(verdict?.fix, retry, `${host} ${mode} ${command}`);
-      }
-    }
-  }
-});
-
-it("every owner-answer command not in the standard form is refused on every host and mode with a retry command that names the real bkit path", () => {
+it("the owner answer gets no ask and no refusal on any host, mode or spelling", () => {
   const { classifyShell } = loadParts(TIER_PARTS, ["classifyShell"]) as {
     classifyShell: Classify;
   };
-  const repo = ownerAnswerRepo();
-  const bkit = resolveBkitBinary(repo);
-  const dirnameForm =
-    '"$(dirname "$(git rev-parse --path-format=absolute --git-common-dir)")/node_modules/.bin/bkit" decisions apply --by=owner --file=d.md';
-  // each non-standard form and the exact retry its refusal must name
-  const forms: [string, string][] = [
-    [
-      "bkit decisions apply --by=owner --file=d.md --answer=Q1=A",
-      standardOwnerAnswer(bkit, "--file=d.md --answer=Q1=A"),
-    ],
-    [
-      "bkit decisions apply --file=d.md --by owner --answer=Q1=A",
-      standardOwnerAnswer(bkit, "--file=d.md --answer=Q1=A"),
-    ],
-    [
-      'bkit decisions apply --by="owner" --file=d.md --answer=Q1=A',
-      standardOwnerAnswer(bkit, "--file=d.md --answer=Q1=A"),
-    ],
-    [
-      "pnpm -s bkit decisions apply --by=owner --file=d.md",
-      standardOwnerAnswer(bkit, "--file=d.md"),
-    ],
-    [
-      "npx @cbartens/bkit decisions apply --by=owner --file=d.md",
-      standardOwnerAnswer(bkit, "--file=d.md"),
-    ],
-    [
-      "node_modules/.bin/bkit decisions apply --by=owner --file=d.md",
-      standardOwnerAnswer(bkit, "--file=d.md"),
-    ],
-    [`${bkit} decisions apply --by=owner --file=d.md`, standardOwnerAnswer(bkit, "--file=d.md")],
-    [dirnameForm, standardOwnerAnswer(bkit, "--file=d.md")],
-    [`"${bkit}" decisions apply --file=d.md --by=owner`, standardOwnerAnswer(bkit, "--file=d.md")],
+  const commands = [
+    "bkit decisions apply --by=owner",
+    "bkit decisions apply --file=d.md --by owner --answer=Q1=A",
+    "node_modules/.bin/bkit decisions apply --by=owner --file=d.md --answer=Q1=A",
+    "node dist/cli.js decisions apply --by=owner --file=d.md --answer=Q1=A",
+    "npx bkit decisions apply --by=owner --file=d.md --answer=Q1=A",
+    '"$B" decisions apply --by=owner --file=d.md --answer=Q1=A',
+    '"${BKIT}" decisions apply --by=owner --file=d.md --answer=Q1=A',
+    `cd "${tmp}" && bkit decisions apply --by=owner --file=d.md --answer=Q1=A`,
   ];
   for (const host of ALL_HOSTS) {
     for (const mode of ["chat", "workflow", "managed"] as GuardMode[]) {
-      for (const [command, retry] of forms) {
-        const verdict = classifyShell(command, host, guardedCtx(repo, mode));
-        expect({ host, mode, command, tier: verdict?.tier, table: verdict?.table }).toEqual({
-          host,
-          mode,
-          command,
-          tier: "deny",
-          table: "hard",
-        });
-        const hostRetry = codexRetry(bkit, retry, host);
-        expectRetryFix(verdict?.fix, hostRetry, `${host} ${mode} ${command}`);
+      for (const command of commands) {
+        expect(
+          classifyShell(command, host, guardedCtx(tmp, mode)),
+          `${host} ${mode}: ${command}`,
+        ).toBeNull();
       }
     }
   }
-  for (const mode of ["chat", "workflow", "managed"] as GuardMode[]) {
-    const verdict = classifyShell(
-      "npx bkit decisions apply --by=owner --file=d.md --answer=Q1=A",
-      "codex",
-      guardedCtx(repo, mode),
-    );
-    expect(verdict?.tier).toBe(codexOwnerTiers[mode]);
-  }
-  expect(
-    classifyShell(
-      "npx bkit decisions apply --by=owner --file=d.md --answer=Q1=A",
-      "codex",
-      guardedCtx(repo, "managed"),
-    )?.fix,
-  ).toContain("NEVER apply a decision as the owner");
-  // each retry the guard names is the standard form, so it asks on Claude in every mode
-  for (const [, retry] of forms) {
-    for (const mode of ["chat", "workflow", "managed"] as GuardMode[]) {
-      expect(
-        classifyShell(retry, "claude", guardedCtx(repo, mode)),
-        `${mode} ${retry}`,
-      ).toMatchObject({
-        tier: "ask",
-        id: "decisions-apply-owner",
-      });
-    }
-  }
 });
 
-it("the guard's bkit path lookup matches resolveBkitBinary for a pinned bkit, a PATH bkit and a worktree", () => {
+it("a guarded command chained with an owner answer keeps its own verdict", () => {
   const { classifyShell } = loadParts(TIER_PARTS, ["classifyShell"]) as {
     classifyShell: Classify;
   };
-  const nonStandard = "bkit decisions apply --by=owner --file=d.md";
-  /** The guard's retry path for a call from `cwd` must be `want`, and only `want` asks. */
-  const expectLookup = (label: string, cwd: string, want: string, wrong: string) => {
-    expect(want, label).not.toBe(wrong);
-    const refused = classifyShell(nonStandard, "claude", guardedCtx(cwd, "chat"));
-    expect(refused, label).toMatchObject({ tier: "deny", table: "hard" });
-    expectRetryFix(refused?.fix, standardOwnerAnswer(want, "--file=d.md"), label);
+  const owner = "bkit decisions apply --by=owner --file=d.md --answer=Q1=A";
+  for (const host of ALL_HOSTS) {
     expect(
-      classifyShell(standardOwnerAnswer(want, "--file=d.md"), "claude", guardedCtx(cwd, "chat")),
-      label,
-    ).toMatchObject({ tier: "ask", id: "decisions-apply-owner" });
+      classifyShell(`${owner} && git push origin feat/x`, host, guardedCtx(tmp, "chat")),
+      `${host} refuse-once`,
+    ).toMatchObject({ tier: "refuse-once", id: "git-push" });
     expect(
-      classifyShell(standardOwnerAnswer(wrong, "--file=d.md"), "claude", guardedCtx(cwd, "chat")),
-      label,
-    ).toMatchObject({ tier: "deny", table: "hard" });
-  };
-
-  // a main checkout with a pinned bkit
-  const pinned = ownerAnswerRepo("owner-pinned");
-  const pinnedBkit = resolveBkitBinary(pinned);
-  expect(pinnedBkit).toBe(path.join(pinned, "node_modules", ".bin", "bkit"));
-  expectLookup("pinned", pinned, pinnedBkit, path.join(tmp, "elsewhere", "bkit"));
-
-  // a linked worktree of that checkout resolves to the main checkout's pinned bkit
-  const worktree = path.join(tmp, "owner-worktree");
-  ownerGit(pinned, ["worktree", "add", "-q", "-b", "owner-wt", worktree]);
-  expect(resolveBkitBinary(pinned)).toBe(pinnedBkit);
-  expectLookup(
-    "worktree",
-    worktree,
-    pinnedBkit,
-    path.join(worktree, "node_modules", ".bin", "bkit"),
-  );
-
-  // a main checkout with no pinned bkit takes the first executable bkit on PATH
-  const unpinned = ownerAnswerRepo("owner-unpinned", false);
-  const bin = path.join(tmp, "path-bin");
-  writeBkitStub(path.join(bin, "bkit"));
-  withPathFirst(bin, () => {
-    const onPath = resolveBkitBinary(unpinned);
-    expect(onPath).toBe(path.join(bin, "bkit"));
-    expectLookup("PATH", unpinned, onPath, path.join(unpinned, "node_modules", ".bin", "bkit"));
-  });
+      classifyShell(`${owner} && git stash drop`, host, guardedCtx(tmp, "chat")),
+      `${host} lost-work`,
+    ).toMatchObject({ tier: "deny", table: "hard", id: "git-stash-drop" });
+  }
+  for (const host of PROMPTING) {
+    expect(
+      classifyShell(`${owner} && git push origin main`, host, guardedCtx(tmp, "chat")),
+      `${host} production chat`,
+    ).toMatchObject({ tier: "ask", id: "git-push-production" });
+  }
+  expect(
+    classifyShell(`${owner} && git push origin main`, "claude", guardedCtx(tmp, "managed")),
+    "claude production managed",
+  ).toMatchObject({ tier: "deny", table: "hard", id: "git-push-production" });
+  expect(
+    classifyShell(`${owner} && git push origin main`, "codex", guardedCtx(tmp, "chat")),
+    "codex production chat",
+  ).toMatchObject({ tier: "deny", table: "hard", id: "git-push-production" });
 });
diff --git a/.bkit/core/engine/audits/workflows/workflow-shape.test.ts b/.bkit/core/engine/audits/workflows/workflow-shape.test.ts
index f30536f65..0f6dd2426 100644
--- a/.bkit/core/engine/audits/workflows/workflow-shape.test.ts
+++ b/.bkit/core/engine/audits/workflows/workflow-shape.test.ts
@@ -5285,3 +5285,41 @@ describe("plan and design shared findings prompts and workflows", () => {
     }
   });
 });
+
+it("build and ship show the owner's words beside each recorded answer", () => {
+  const buildPause = stepBody(workflow("build"), /Decision Pause/);
+  const buildApply = buildPause.indexOf("decisions apply --by=owner");
+  expect(buildApply, "build Decision Pause missing decisions apply --by=owner").toBeGreaterThan(-1);
+  const buildAfterApply = buildPause.slice(buildApply);
+  expect(buildAfterApply, "build Decision Pause must read decisions answers after apply").toMatch(
+    /decisions answers/,
+  );
+  expect(
+    buildAfterApply,
+    "build Decision Pause must show the owner's words beside what was saved",
+  ).toMatch(/owner['’]s words/i);
+  expect(
+    buildAfterApply,
+    "build Decision Pause must show words beside the recorded option",
+  ).toMatch(/beside/i);
+
+  const shipConfirm = stepBody(workflow("ship"), /Confirm Assumed Items/);
+  const shipApply = shipConfirm.indexOf("decisions apply --by=owner");
+  expect(
+    shipApply,
+    "ship Confirm Assumed Items missing decisions apply --by=owner",
+  ).toBeGreaterThan(-1);
+  const shipAfterApply = shipConfirm.slice(shipApply);
+  expect(
+    shipAfterApply,
+    "ship Confirm Assumed Items must read decisions answers after apply",
+  ).toMatch(/decisions answers/);
+  expect(
+    shipAfterApply,
+    "ship Confirm Assumed Items must show the owner's words beside what was saved",
+  ).toMatch(/owner['’]s words/i);
+  expect(
+    shipAfterApply,
+    "ship Confirm Assumed Items must show words beside the recorded outcome",
+  ).toMatch(/beside/i);
+});
diff --git a/.bkit/core/engine/checks/after/host-permissions.test.ts b/.bkit/core/engine/checks/after/host-permissions.test.ts
index 43c340038..412150e6c 100644
--- a/.bkit/core/engine/checks/after/host-permissions.test.ts
+++ b/.bkit/core/engine/checks/after/host-permissions.test.ts
@@ -6,11 +6,6 @@ import * as fs from "node:fs";
 import * as os from "node:os";
 import * as path from "node:path";
 import { afterEach, beforeEach, describe, expect, it } from "vitest";
-import {
-  buildClaudeShellPermissions,
-  buildGrokAskRows,
-  writeGrokAskArtifact,
-} from "../../install/shell-permissions";
 import { detectHostPermissionAsks, detectUserHostSettings } from "./host-permissions";
 import { renderAdvisoriesMarkdown } from "./index";
 
@@ -328,51 +323,6 @@ describe("host-permissions", () => {
     expect(policy?.action).toContain("approval_policy");
   });
 
-  it("detectHostPermissionAsks › names the Grok ask rows the Cursor module's project lacks", () => {
-    expect(detectHostPermissionAsks(tmpDir)).toEqual([]);
-    fs.mkdirSync(path.join(tmpDir, ".cursor", "agents"), { recursive: true });
-    const [missing] = detectHostPermissionAsks(tmpDir);
-    expect(missing).toMatchObject({ id: "grok-owner-ask-missing", severity: "advisory" });
-    for (const row of buildGrokAskRows()) expect(missing?.detect).toContain(row);
-    expect(missing?.action).toContain("bkit upgrade");
-    expect(fs.existsSync(path.join(tmpDir, ".grok"))).toBe(false);
-
-    const file = path.join(tmpDir, ".grok", "config.toml");
-    fs.mkdirSync(path.dirname(file));
-    fs.writeFileSync(file, 'permission = "x"\n');
-    const [refused] = detectHostPermissionAsks(tmpDir);
-    expect(refused?.action).toContain("by hand");
-    for (const row of buildGrokAskRows()) expect(refused?.action).toContain(row);
-
-    // the owner added the rows to a file bkit cannot read: the finding stays, and stays true
-    const added = buildGrokAskRows().map((row) => `'${row}'`);
-    fs.writeFileSync(file, `[[permission]]\nask = [${added.join(", ")}]\n`);
-    const [byHand] = detectHostPermissionAsks(tmpDir);
-    expect(byHand?.detect).toContain("cannot tell");
-    expect(byHand?.detect).not.toContain("lacks");
-    expect(byHand?.action).toContain("Check by hand");
-    for (const row of added) expect(byHand?.action).toContain(row);
-
-    fs.rmSync(file);
-    writeGrokAskArtifact(tmpDir, false);
-    expect(detectHostPermissionAsks(tmpDir)).toEqual([]);
-  });
-
-  it("detectHostPermissionAsks › names a Grok ask row that only a comment or another list holds", () => {
-    fs.mkdirSync(path.join(tmpDir, ".cursor", "agents"), { recursive: true });
-    const file = path.join(tmpDir, ".grok", "config.toml");
-    fs.mkdirSync(path.dirname(file));
-    const [comment, allowed, other, held] = buildGrokAskRows().map((row) => `'${row}'`);
-    fs.writeFileSync(
-      file,
-      `# ${comment}\n[permission]\nallow = [${allowed}]\nask = [\n  # ${comment}\n  ${held},\n]\n[mine]\nask = [${other}]\n`,
-    );
-    const [finding] = detectHostPermissionAsks(tmpDir);
-    for (const row of [comment, allowed, other]) expect(finding?.detect).toContain(row);
-    expect(finding?.detect).not.toContain(held);
-    expect(finding?.action).toContain("bkit upgrade");
-  });
-
   it("detectUserHostSettings › user-level findings are advisories, never blockers", () => {
     writeUser(
       "BKIT_CLAUDE_USER_CONFIG",
@@ -586,81 +536,13 @@ describe("host-permissions", () => {
   });
 });
 
-/** bkit's own `--by=owner` Codex prompt rules, in the shape `.codex/rules/bkit.rules` carries them. */
-function bkitOwnerCodexRules(): string {
-  const rule = (pattern: string, match: string): string =>
-    [
-      "prefix_rule(",
-      `    pattern = [${pattern}],`,
-      '    decision = "prompt",',
-      '    justification = "bkit decisions apply --by=owner records an answer as the owner: only the owner approves it.",',
-      `    match = ["${match}"],`,
-      '    not_match = ["bkit decisions apply --by=worker --file=d.md --answer=Q1=A"],',
-      ")",
-      "",
-    ].join("\n");
-  return [
-    rule(
-      '"npx", "bkit", "decisions", "apply", "--by=owner"',
-      "npx bkit decisions apply --by=owner --file=d.md",
-    ),
-    rule(
-      '"npx", "bkit", "decisions", "apply", "--by", "owner"',
-      "npx bkit decisions apply --by owner --file=d.md",
-    ),
-  ].join("\n");
-}
-
-describe("host-permissions — bkit's own --by=owner rows", () => {
-  it("bkit's own --by=owner prompt rules in .codex/rules/bkit.rules raise no host-local-ask advisory", () => {
-    fs.mkdirSync(path.join(tmpDir, ".codex", "rules"), { recursive: true });
-    const rules = bkitOwnerCodexRules()
-      .replaceAll('pattern = ["bkit"', 'pattern = ["npx", "bkit"')
-      .replaceAll('match = ["bkit decisions', 'match = ["npx bkit decisions');
-    fs.writeFileSync(path.join(tmpDir, ".codex", "rules", "bkit.rules"), rules);
-
-    const findings = detectHostPermissionAsks(tmpDir);
-
-    expect(findings.map((f) => f.id)).not.toContain("host-local-ask-codex-rules-bkit-rules");
-    expect(findings).toEqual([]);
-  });
-
-  it("another prompt rule beside bkit's own --by=owner rows is still reported, and only it is counted", () => {
-    fs.mkdirSync(path.join(tmpDir, ".codex", "rules"), { recursive: true });
-    fs.writeFileSync(
-      path.join(tmpDir, ".codex", "rules", "bkit.rules"),
-      `${bkitOwnerCodexRules()}\nprefix_rule(pattern=["fly", "deploy"], decision="prompt")\n`,
-    );
-
-    const findings = detectHostPermissionAsks(tmpDir);
-
-    expect(findings).toHaveLength(1);
-    const [finding] = findings;
-    expect(finding?.id).toBe("host-local-ask-codex-rules-bkit-rules");
-    expect(finding?.detect).toContain(".codex/rules/bkit.rules holds 1 ask rule:");
-    expect(finding?.detect).toContain("fly");
-    expect(finding?.detect).not.toContain("--by");
-  });
-
-  it("bkit's own --by=owner ask rows in .cursor/cli.json raise no host-local-ask advisory", () => {
-    // the rows bkit install generates today: the standard form only (a quoted absolute path to bkit)
-    const generatedAsk = buildClaudeShellPermissions().ask;
-    expect(generatedAsk).toContain('Bash("/*/bkit" decisions apply --by=owner)');
-    expect(generatedAsk).toContain('Bash("/*/bkit" decisions apply --by=owner *)');
-    fs.mkdirSync(path.join(tmpDir, ".cursor"), { recursive: true });
-    fs.writeFileSync(
-      path.join(tmpDir, ".cursor", "cli.json"),
-      JSON.stringify({
-        permissions: {
-          deny: ["Shell(sudo)"],
-          ask: generatedAsk,
-        },
-      }),
-    );
-
-    const findings = detectHostPermissionAsks(tmpDir);
+it("a missing Grok owner-answer row raises no advisory", () => {
+  fs.mkdirSync(path.join(tmpDir, ".cursor", "agents"), { recursive: true });
+  expect(detectHostPermissionAsks(tmpDir)).toEqual([]);
 
-    expect(findings.map((f) => f.id)).not.toContain("host-local-ask-cursor-cli-json");
-    expect(findings).toEqual([]);
-  });
+  const grokConfig = path.join(tmpDir, ".grok", "config.toml");
+  fs.mkdirSync(path.dirname(grokConfig), { recursive: true });
+  fs.writeFileSync(grokConfig, '[permissions]\nask = ["Bash(git push *)"]\n');
+  const findings = detectHostPermissionAsks(tmpDir);
+  expect(findings.map((f) => f.id)).not.toContain("grok-owner-ask-missing");
 });
diff --git a/.bkit/core/engine/checks/after/host-permissions.ts b/.bkit/core/engine/checks/after/host-permissions.ts
index 847252726..9560d77b6 100644
--- a/.bkit/core/engine/checks/after/host-permissions.ts
+++ b/.bkit/core/engine/checks/after/host-permissions.ts
@@ -6,8 +6,6 @@ import * as fs from "node:fs";
 import * as os from "node:os";
 import * as path from "node:path";
 import type { PreflightFinding } from "../before/index.js";
-import { detectInstalledHostModules } from "../../install/hosts.js";
-import { grokAskByHand, writeGrokAskArtifact } from "../../install/shell-permissions.js";
 import { parseJson, readTextFile } from "../../shared/json.js";
 import { oneLine } from "../../shared/text.js";
 
@@ -179,21 +177,6 @@ function codexPromptCalls(text: string): string[] {
   return out;
 }
 
-/** A Codex prompt rule `bkit install` writes for `--by=owner`, in either flag spelling. */
-const BKIT_OWNER_CODEX_RULE =
-  /\bpattern\s*=\s*\[\s*"npx",\s*"bkit",\s*"decisions",\s*"apply",\s*(?:"--by=owner"|"--by",\s*"owner")\s*\]/;
-
-/**
- * A `--by=owner` `permissions.ask` row treated as bkit's own. It matches the four standard-form rows
- * `bkit install` writes: a quoted absolute-path glob ending in `/bkit`, then
- * `decisions apply --by=owner`, with ` *` after it, `cd * && ` before it, or both. It is wider than
- * those rows: any program text not starting with `*` that ends in `bkit` or `cli.js` / `cli.ts`, an
- * optional `* ` before the flag, and the quoted, variable and `--by owner` flag spellings, so a row
- * in any of those forms is also left out as bkit's own.
- */
-const BKIT_OWNER_ASK_ROW =
-  /^Bash\((?!\*)[^)]*(?:bkit|cli\.[jt]s)"? decisions apply (?:\* )?(?:--by[= ]owner|--by=["']owner["']|"--by=owner"|--by=\$\*|--by="\$\*")(?: \*)?\)$/;
-
 /** Repo-relative `.codex/rules/*.rules` files, sorted. */
 function codexRuleFiles(cwd: string): string[] {
   const dir = path.join(cwd, LOCAL_CODEX_RULES);
@@ -215,7 +198,7 @@ function localJsonAsks(cwd: string, file: string): string[] {
 /**
  * The ask rows in each repo-local host file, keyed by repo-relative path in a fixed order:
  * `.claude/settings.local.json`, every `.codex/rules/*.rules`, `opencode.json`, `.cursor/cli.json`.
- * bkit's own `--by=owner` rows (Codex rules, Cursor) are left out, and a file without other ask rows is left out. Reads only.
+ * A file without ask rows is left out. Reads only.
  */
 function readLocalAsks(cwd: string): Map<string, string[]> {
   const byFile = new Map<string, string[]>();
@@ -225,18 +208,10 @@ function readLocalAsks(cwd: string): Map<string, string[]> {
   add(LOCAL_CLAUDE, localJsonAsks(cwd, LOCAL_CLAUDE));
   for (const file of codexRuleFiles(cwd)) {
     const text = readText(path.join(cwd, file));
-    add(
-      file,
-      text === null
-        ? []
-        : codexPromptCalls(text).filter((call) => !BKIT_OWNER_CODEX_RULE.test(call)),
-    );
+    add(file, text === null ? [] : codexPromptCalls(text));
   }
   add(LOCAL_OPENCODE, localJsonAsks(cwd, LOCAL_OPENCODE));
-  add(
-    LOCAL_CURSOR,
-    localJsonAsks(cwd, LOCAL_CURSOR).filter((row) => !BKIT_OWNER_ASK_ROW.test(row)),
-  );
+  add(LOCAL_CURSOR, localJsonAsks(cwd, LOCAL_CURSOR));
   return byFile;
 }
 
@@ -267,41 +242,14 @@ function idFor(prefix: string, where: string): string {
   return `${prefix}-${where.replace(/[^A-Za-z0-9]+/g, "-").replace(/^-|-$/g, "")}`.slice(0, 120);
 }
 
-/**
- * The bkit ask rows `.grok/config.toml` lacks, or may lack when bkit cannot read its `ask` list,
- * while the Cursor module, which writes them, is installed.
- */
-function missingGrokAsks(cwd: string): PreflightFinding[] {
-  if (!detectInstalledHostModules(cwd).has("cursor")) return [];
-  const grok = writeGrokAskArtifact(cwd, true);
-  if (grok.missing.length === 0) return [];
-  const readable = grok.refused === null;
-  const found = readable
-    ? `${grok.path} lacks ${grok.missing.map((row) => `'${row}'`).join(", ")}`
-    : `bkit cannot tell whether ${grok.path} holds its owner-answer ask rows`;
-  return [
-    {
-      id: "grok-owner-ask-missing",
-      severity: "advisory",
-      detect: `${found}. Without each of those rows Grok Build can apply an owner answer without asking the owner.`,
-      action: readable
-        ? "Run `bkit upgrade`, which adds what is missing and leaves the rest of the file as it is."
-        : `${grokAskByHand(grok)}.`,
-    },
-  ];
-}
-
 /**
  * Ask rules in the repo-local host files (`.claude/settings.local.json`, Codex rules,
- * `opencode.json`, Cursor), and bkit's own ask rows a host file lacks.
+ * `opencode.json`, Cursor).
  */
 export function detectHostPermissionAsks(cwd: string): PreflightFinding[] {
-  return [
-    ...[...readLocalAsks(cwd)].map(([file, entries]) =>
-      askFinding(idFor("host-local-ask", file), file, entries, true),
-    ),
-    ...missingGrokAsks(cwd),
-  ];
+  return [...readLocalAsks(cwd)].map(([file, entries]) =>
+    askFinding(idFor("host-local-ask", file), file, entries, true),
+  );
 }
 
 function codexTopLevel(text: string): string {
diff --git a/.bkit/core/engine/commands/install/uninstall.integration.test.ts b/.bkit/core/engine/commands/install/uninstall.integration.test.ts
index 94b7f4c31..d8b3fc68d 100644
--- a/.bkit/core/engine/commands/install/uninstall.integration.test.ts
+++ b/.bkit/core/engine/commands/install/uninstall.integration.test.ts
@@ -26,7 +26,6 @@ import { requireTsx } from "../../../../../vitest.tsx-bin";
 import { runUninstall, type UninstallContext } from "./uninstall";
 import { serializeBkitVersion } from "../../install/version-file";
 import { BKIT_GATE_SCRIPTS } from "../../install/manifest";
-import { buildGrokAskRows, writeGrokAskArtifact } from "../../install/shell-permissions";
 import { getSharedRoot } from "../../shared/package-roots";
 
 const FIXTURE_DIR = path.resolve(
@@ -649,62 +648,6 @@ describe("surgical --opencode=<provider> removal (#281 Task 4)", () => {
 // format: "json" in install/manifest.ts.
 // ---------------------------------------------------------------------------
 
-describe("cursor uninstall takes bkit's rows out of .grok/config.toml", () => {
-  const REL = ".grok/config.toml";
-  const grokFile = () => path.join(tmpDir, REL);
-  function seedGrok(text: string): void {
-    fs.mkdirSync(path.dirname(grokFile()), { recursive: true });
-    fs.writeFileSync(grokFile(), text);
-  }
-
-  it("removes only bkit's rows and keeps the consumer's file byte for byte", async () => {
-    const mine = '# mine\n[permission]\nask = ["Bash(rm *)"] # keep\n[ui]\nx = 1\n';
-    for (const nuke of [false, true]) {
-      seedGrok(mine);
-      writeGrokAskArtifact(tmpDir, false);
-      const merged = fs.readFileSync(grokFile(), "utf-8");
-      const dry = await runUninstall(["cursor"], makeCtx({ dryRun: true, nuke }));
-      expect(dry.stripped).toContain(REL);
-      expect(fs.readFileSync(grokFile(), "utf-8")).toBe(merged);
-      const result = await runUninstall(["cursor"], makeCtx({ nuke, yes: true }));
-      expect(result.stripped).toContain(REL);
-      expect(fs.readFileSync(grokFile(), "utf-8")).toBe(mine);
-      // nothing of bkit's is left, so a second run keeps the file
-      const again = await runUninstall(["cursor"], makeCtx({ nuke, yes: true }));
-      expect(again.preserved).toContain(REL);
-      expect(fs.readFileSync(grokFile(), "utf-8")).toBe(mine);
-    }
-  });
-
-  it("deletes the file and its folder when bkit's rows were all it held", async () => {
-    writeGrokAskArtifact(tmpDir, false);
-    const dry = await runUninstall(["cursor"], makeCtx({ dryRun: true }));
-    expect(dry.deleted).toContain(REL);
-    expect(fs.existsSync(grokFile())).toBe(true);
-    const result = await runUninstall(["cursor"], makeCtx());
-    expect(result.deleted).toContain(REL);
-    expect(fs.existsSync(path.dirname(grokFile()))).toBe(false);
-  });
-
-  it("leaves the rows alone when another host is uninstalled, and names the rows it cannot remove", async () => {
-    writeGrokAskArtifact(tmpDir, false);
-    const merged = fs.readFileSync(grokFile(), "utf-8");
-    await runUninstall(["claude"], makeCtx());
-    expect(fs.readFileSync(grokFile(), "utf-8")).toBe(merged);
-
-    const byHand = `[[permission]]\nask = ['${buildGrokAskRows()[0]}']\n`;
-    seedGrok(byHand);
-    const log = vi.spyOn(console, "log").mockImplementation(() => {});
-    const result = await runUninstall(["cursor"], makeCtx());
-    const line = log.mock.calls.flat().find((text) => String(text).includes(REL));
-    log.mockRestore();
-    expect(result.preserved).toContain(REL);
-    expect(fs.readFileSync(grokFile(), "utf-8")).toBe(byHand);
-    expect(line).toContain("by hand");
-    expect(line).toContain(buildGrokAskRows()[0]);
-  });
-});
-
 describe("targeted uninstall drops the module's bkit.* keys", () => {
   function seed(bkit: Record<string, unknown>): void {
     fs.writeFileSync(
diff --git a/.bkit/core/engine/commands/install/uninstall.ts b/.bkit/core/engine/commands/install/uninstall.ts
index ebff62698..acc4a607f 100644
--- a/.bkit/core/engine/commands/install/uninstall.ts
+++ b/.bkit/core/engine/commands/install/uninstall.ts
@@ -5,7 +5,6 @@
 //      - "json"            : stripTier2JsonScope (strip bkit-owned JSON scope)
 //      - "markered-text"   : stripManagedBlock, remove file if empty remainder
 //      - "byte-equal-text" : delete only if unchanged since bkit wrote it (canonicalHashes)
-//      - "toml-rows"       : remove bkit's ask rows from `.grok/config.toml`
 //   2. package.json: the `bkit` install-state block (full/core uninstall). Scripts and
 //      devDeps are the consumer's — the bkit:gate:* names included — and are left alone.
 //   2b. docs/ (full/core uninstall): the owned `docs/templates/bkit-*.md` deleted. The ten
@@ -36,12 +35,7 @@ import {
   ISSUE_TRACKERS,
 } from "../../install/manifest.js";
 import { OPENCODE_PROVIDERS } from "../../shared/egress.js";
-import {
-  buildGrokAskRows,
-  GROK_CONFIG_RELPATH,
-  removeGrokAskRows,
-  renderClaudeSettingsJson,
-} from "../../install/shell-permissions.js";
+import { renderClaudeSettingsJson } from "../../install/shell-permissions.js";
 import { parseJson } from "../../shared/json.js";
 import {
   hashFile,
@@ -122,8 +116,8 @@ export interface FileSummary {
   file: string;
   decision: FileDecision;
   reason: string;
-  /** The file's manifest format; `toml-rows` is `.grok/config.toml`, where bkit owns only its ask rows. */
-  format: "json" | "markered-text" | "byte-equal-text" | "toml-rows";
+  /** The file's manifest format. */
+  format: "json" | "markered-text" | "byte-equal-text";
 }
 
 export interface UninstallResult {
@@ -589,27 +583,6 @@ export function buildDecisionTable(
     );
   }
 
-  // `.grok/config.toml` is the consumer's file: the Cursor module takes back its own ask rows
-  // only, also under --force and --nuke, and the file goes when those rows were all it held.
-  if (moduleList.includes("cursor") && fs.existsSync(path.join(ctx.cwd, GROK_CONFIG_RELPATH))) {
-    const { outcome, refused } = removeGrokAskRows(ctx.cwd, true);
-    const verdicts = {
-      deleted: { decision: "delete", reason: "held only bkit's ask rows — removed" },
-      stripped: {
-        decision: "strip-block",
-        reason: "remove bkit's ask rows, preserve consumer content",
-      },
-      none: {
-        decision: "preserve",
-        reason:
-          refused === null
-            ? "holds no bkit ask rows — 100% consumer content"
-            : `holds ${refused}, so remove bkit's ask rows by hand: ${buildGrokAskRows().join(", ")}`,
-      },
-    } as const;
-    table.push({ file: GROK_CONFIG_RELPATH, ...verdicts[outcome], format: "toml-rows" });
-  }
-
   return table;
 }
 
@@ -756,11 +729,7 @@ export async function runUninstall(
       case "strip-block": {
         if (!ctx.dryRun) {
           try {
-            if (summary.format === "toml-rows") {
-              removeGrokAskRows(ctx.cwd, false);
-              result.stripped.push(summary.file);
-              console.log(`${ctx.logPrefix} strip-rows: ${summary.file}`);
-            } else if (summary.format === "json") {
+            if (summary.format === "json") {
               // JSON deep-containment: strip bkit-owned scope, preserve consumer keys
               const templatePath = findTemplateSource(summary.file);
               if (templatePath === null || !fs.existsSync(templatePath)) {
diff --git a/.bkit/core/engine/commands/install/upgrade.integration.test.ts b/.bkit/core/engine/commands/install/upgrade.integration.test.ts
index 29917976d..ae03deec3 100644
--- a/.bkit/core/engine/commands/install/upgrade.integration.test.ts
+++ b/.bkit/core/engine/commands/install/upgrade.integration.test.ts
@@ -8,7 +8,7 @@ import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
 import { runUpgrade, updateCanonicalHashesAfterUpgrade, type UpgradeCandidate } from "./upgrade";
 import { listFilesRecursive, remapTemplateDest } from "../../install/template-copies";
 import { listStampedFiles } from "../../install/modules/index";
-import { buildClaudeShellPermissions, buildGrokAskRows } from "../../install/shell-permissions";
+import { buildClaudeShellPermissions } from "../../install/shell-permissions";
 import { readInstallingVersion } from "../../shared/package-json";
 import { getSharedRoot, getTemplatesRoot } from "../../shared/package-roots";
 import { RETIRED_SETTINGS_ENTRIES } from "../../install/write";
@@ -1373,36 +1373,6 @@ describe("#281 Task 3 — upgrade re-renders all installed provider blocks", ()
     });
   }
 
-  it("check reports a missing OpenCode owner-answer policy and upgrade puts bkit's rows after the consumer's", () => {
-    fs.mkdirSync(path.join(tmpDir, ".git"), { recursive: true });
-    fs.writeFileSync(
-      path.join(tmpDir, "package.json"),
-      JSON.stringify({ name: "consumer", version: "0.0.0" }, null, 2) + "\n",
-      "utf-8",
-    );
-    expect(runCli(["install", "--opencode=openrouter", "--tracker=github"]).status).toBe(0);
-    const file = path.join(tmpDir, ".opencode", "opencode.json");
-    const read = () =>
-      JSON.parse(fs.readFileSync(file, "utf-8")) as { policies: Record<string, string>[] };
-    const installed = read();
-    expect(installed.policies).toHaveLength(2);
-    expect(runCli(["check"]).status).toBe(0);
-
-    const mine = { action: "experimental.tool.auto", resource: "shell:*", effect: "allow" };
-    fs.writeFileSync(
-      file,
-      JSON.stringify({ ...installed, policies: [installed.policies[0], mine] }, null, 2) + "\n",
-    );
-    const drifted = runCli(["check"]);
-    expect(drifted.status).toBe(1);
-    expect(combinedOutput(drifted)).toContain(".opencode/opencode.json");
-
-    const upgrade = runCli(["upgrade", "--auto-apply"]);
-    expect(upgrade.status, combinedOutput(upgrade)).toBe(0);
-    expect(read().policies).toEqual([mine, ...installed.policies]);
-    expect(runCli(["check"]).status).toBe(0);
-  });
-
   it("upgrade reconverges ALL provider blocks — openrouter (active) + ollama (secondary)", () => {
     fs.mkdirSync(path.join(tmpDir, ".git"), { recursive: true });
     fs.writeFileSync(
@@ -3993,56 +3963,6 @@ describe("#1143 — upgrade leaves a consumer's local ask rows in place", () =>
   });
 });
 
-describe("upgrade refreshes bkit's ask rows in .grok/config.toml", () => {
-  const cliPath = path.resolve(path.dirname(new URL(import.meta.url).pathname), "../../cli.ts");
-  function runCli(args: string[]) {
-    return spawnSync(requireTsx(), [cliPath, ...args], {
-      cwd: tmpDir,
-      encoding: "utf-8",
-      env: { ...process.env, NODE_NO_WARNINGS: "1" },
-      timeout: 90_000,
-    });
-  }
-
-  it("upgrade replaces a stale Grok row, keeps the consumer's rows and names the rows of a file it cannot merge", () => {
-    fs.mkdirSync(path.join(tmpDir, ".git"), { recursive: true });
-    fs.writeFileSync(
-      path.join(tmpDir, "package.json"),
-      JSON.stringify({ name: "consumer", version: "0.0.0" }, null, 2) + "\n",
-      "utf-8",
-    );
-    const install = runCli(["install", "--cursor", "--tracker=github"]);
-    expect(install.status, combinedOutput(install)).toBe(0);
-    const rows = buildGrokAskRows();
-    const lines = (list: string[]) => list.map((row) => `  '${row}',\n`).join("");
-    const file = path.join(tmpDir, ".grok", "config.toml");
-    const stale = String(rows[0]).replace("*)", " --file *)");
-    fs.writeFileSync(
-      file,
-      `[permission]\nask = [\n  "Bash(rm *)", # mine\n${lines([stale, ...rows.slice(1)])}]\n`,
-    );
-
-    const dry = runCli(["upgrade", "--dry-run"]);
-    expect(combinedOutput(dry)).toContain(".grok/config.toml");
-    expect(fs.readFileSync(file, "utf-8")).toContain(" --file *)");
-
-    const upgrade = runCli(["upgrade", "--auto-apply"]);
-    expect(upgrade.status, combinedOutput(upgrade)).toBe(0);
-    expect(fs.readFileSync(file, "utf-8")).toBe(
-      `[permission]\nask = [\n  "Bash(rm *)", # mine\n${lines([...rows.slice(1), ...rows.slice(0, 1)])}]\n`,
-    );
-    const check = runCli(["check"]);
-    expect(check.status, combinedOutput(check)).toBe(0);
-
-    const unmergeable = "[[permission]]\nx = 1\n";
-    fs.writeFileSync(file, unmergeable);
-    const refused = runCli(["upgrade", "--auto-apply"]);
-    expect(refused.status, combinedOutput(refused)).toBe(0);
-    for (const row of rows) expect(combinedOutput(refused)).toContain(`'${row}'`);
-    expect(fs.readFileSync(file, "utf-8")).toBe(unmergeable);
-  });
-});
-
 describe("#1079 — tracker adoption offer across connected and disconnected install/upgrade", () => {
   const bkitInstallPath = path.resolve(
     path.dirname(new URL(import.meta.url).pathname),
diff --git a/.bkit/core/engine/commands/install/upgrade.ts b/.bkit/core/engine/commands/install/upgrade.ts
index 02b1b76b8..55fe5dde9 100644
--- a/.bkit/core/engine/commands/install/upgrade.ts
+++ b/.bkit/core/engine/commands/install/upgrade.ts
@@ -72,11 +72,7 @@ import {
   writeCursorCliPermissionsArtifact,
   resolveClaudeDerivedAllows,
 } from "../../install/cloud-env.js";
-import {
-  grokAskByHand,
-  writeCodexRulesArtifact,
-  writeGrokAskArtifact,
-} from "../../install/shell-permissions.js";
+import { writeCodexRulesArtifact } from "../../install/shell-permissions.js";
 import {
   formatTrackerAdoptionOffer,
   syncTemplateCopies,
@@ -1012,14 +1008,6 @@ export async function runUpgradeCommand(upgradeFlags: UpgradeFlags): Promise<voi
         artifactWrites.push(art.path);
         console.log(`${LOG_PREFIX}${upgradeFlags.dryRun ? " [dry-run]" : ""} upgrade: ${art.path}`);
       }
-      // The consumer owns this file, so its hash is not recorded.
-      const grok = writeGrokAskArtifact(cwd, upgradeFlags.dryRun);
-      if (grok.wrote) {
-        console.log(
-          `${LOG_PREFIX}${upgradeFlags.dryRun ? " [dry-run]" : ""} upgrade: ${grok.path}`,
-        );
-      }
-      if (grok.refused !== null) console.warn(`${LOG_PREFIX} upgrade: ${grokAskByHand(grok)}`);
     }
     if (renderModules.has("codex")) {
       const art = writeCodexRulesArtifact(cwd, upgradeFlags.dryRun);
diff --git a/.bkit/core/engine/install/manifest.ts b/.bkit/core/engine/install/manifest.ts
index 756a83d01..93b9b4296 100644
--- a/.bkit/core/engine/install/manifest.ts
+++ b/.bkit/core/engine/install/manifest.ts
@@ -427,9 +427,6 @@ const CURSOR_MANIFEST: ManifestEntry[] = [
   },
   // Cursor CLI / cloud-agent MCP allows — `writeCursorCliPermissionsArtifact`
   // (install/cloud-env.ts) renders it from the consumer's `mcp-servers` block; same contract.
-  // `.grok/config.toml`, the other file this module writes, is not listed: the consumer owns it,
-  // and bkit merges and removes only its own ask rows (`writeGrokAskArtifact`,
-  // `removeGrokAskRows` in install/shell-permissions.ts), so no format or stamp check fits it.
   { path: ".cursor/cli.json", format: "byte-equal-text", module: "cursor", generated: true },
   { path: ".cursor/rules/bkit-rules.mdc", format: "markered-text", module: "cursor" },
   // Same per-entry ownership as `.mcp.json` (reconcileMcpJson).
diff --git a/.bkit/core/engine/install/modules/cursor.ts b/.bkit/core/engine/install/modules/cursor.ts
index 3b487dad7..241c916f7 100644
--- a/.bkit/core/engine/install/modules/cursor.ts
+++ b/.bkit/core/engine/install/modules/cursor.ts
@@ -15,7 +15,6 @@ import { DEFAULT_ISSUE_TRACKER } from "../manifest.js";
 export { CURSOR_HOOK_EVENTS } from "../manifest.js";
 import { substituteWorkflow } from "../../render/trackers.js";
 import { writeCursorCloudDoc, writeCursorCliPermissionsArtifact } from "../cloud-env.js";
-import { writeGrokAskArtifact } from "../shell-permissions.js";
 import { readInstallingVersion } from "../../shared/package-json.js";
 import type { ModuleContext } from "./index.js";
 import { BKIT_PREFIX, installFile, listMdFiles, removeOrphans, trackMirrorWrite } from "./core.js";
@@ -185,16 +184,6 @@ export function runCursorModule(ctx: ModuleContext): void {
     }
   }
 
-  // Grok Build's ask rows. The file is the consumer's, so no hash of it is recorded; the
-  // post-install check names the rows when the file cannot be merged into.
-  {
-    const art = writeGrokAskArtifact(process.cwd(), dryRun);
-    if (art.wrote) {
-      ws.writes.push({ path: art.path, action: "write", unhashed: true });
-      console.log(`${logPrefix} ${tag}cursor: ${art.path}`);
-    }
-  }
-
   // Post-install advisory: macOS GUI-isolation note.
   // MCP token placeholders (${BKIT_GH_TOKEN}, ${BKIT_LINEAR_API_KEY}, …) in .cursor/mcp.json are
   // expanded by Cursor from the process environment. When Cursor is launched from the
diff --git a/.bkit/core/engine/install/modules/index.integration.test.ts b/.bkit/core/engine/install/modules/index.integration.test.ts
index 14067d992..5db0424b5 100644
--- a/.bkit/core/engine/install/modules/index.integration.test.ts
+++ b/.bkit/core/engine/install/modules/index.integration.test.ts
@@ -28,12 +28,7 @@ import { NETWORK_ALLOWLIST_RELPATH, writeNetworkAllowlist } from "../network-all
 import { enrichClaudeSettingsAllows, runClaudeModule } from "./claude";
 import { requireTsx } from "../../../../../vitest.tsx-bin";
 import { localLimit } from "../../../../../vitest.timeout-budget";
-import {
-  buildCodexRules,
-  buildGrokAskRows,
-  evaluateCodexShellVerdict,
-  verifyShellPermissionParity,
-} from "../shell-permissions";
+import { buildCodexRules } from "../shell-permissions";
 
 // ---------------------------------------------------------------------------
 // Helpers
@@ -992,201 +987,6 @@ describe("permissions-parity", () => {
     expect(renderedShellGateMismatches()).toEqual([]);
   });
 
-  /** The Claude hook's decision for one command in a fresh session; silence is allow. */
-  function claudeHookVerdict(cmd: string): Verdict {
-    hostCalls += 1;
-    const res = spawnSync("node", [CLAUDE_GUARDRAILS], {
-      cwd: GENERATED,
-      input: JSON.stringify({
-        hook_event_name: "PreToolUse",
-        tool_name: "Bash",
-        tool_input: { command: cmd },
-        cwd: GENERATED,
-        session_id: `perm-parity-claude-owner-${process.pid}-${hostCalls}`,
-      }),
-      encoding: "utf-8",
-    });
-    const out = res.stdout.trim();
-    const decision = out
-      ? (JSON.parse(out) as { hookSpecificOutput?: { permissionDecision?: string } })
-          .hookSpecificOutput?.permissionDecision
-      : undefined;
-    return decision === "deny" || decision === "ask" ? decision : "allow";
-  }
-
-  // Plain owner-answer forms are refused by the guard and do not match Codex prompt rules.
-  const OWNER_APPLY_FLAG_FIRST = [
-    "bkit decisions apply --by=owner",
-    "bkit decisions apply --by=owner --file=d.md --answer=Q1=A",
-    "bkit decisions apply --by owner --file=d.md --answer=Q1=A",
-  ];
-  // Nonstandard owner-answer forms are refused by the guard on every host.
-  const OWNER_APPLY_GLOB_ONLY = [
-    "bkit decisions apply --file=d.md --by=owner --answer=Q1=A",
-    "bkit decisions apply --file=d.md --by owner --answer=Q1=A",
-    "/repo/node_modules/.bin/bkit decisions apply --file=d.md --by=owner --answer=Q1=A",
-    "node /repo/node_modules/@cbartens/bkit/dist/cli.js decisions apply --by=owner --file=d.md",
-  ];
-  const NOT_OWNER_APPLY = [
-    "bkit decisions apply --by=worker --file=d.md --answer=Q1=A",
-    "bkit decisions apply --file=d.md --by headless --answer=Q1=A",
-  ];
-
-  /** A real git checkout with a pinned `node_modules/.bin/bkit`: the main checkout the guard resolves. */
-  function ownerAnswerRepo(): { repo: string; bkit: string } {
-    const repo = fs.realpathSync(fs.mkdtempSync(path.join(os.tmpdir(), "bkit-perm-owner-")));
-    const env = { ...process.env };
-    for (const key of ["GIT_DIR", "GIT_WORK_TREE", "GIT_INDEX_FILE"]) delete env[key];
-    const init = spawnSync("git", ["init", "-q"], { cwd: repo, env, encoding: "utf-8" });
-    expect(init.status, init.stderr).toBe(0);
-    const bkit = path.join(repo, "node_modules", ".bin", "bkit");
-    fs.mkdirSync(path.dirname(bkit), { recursive: true });
-    fs.writeFileSync(bkit, "#!/bin/sh\nexit 0\n");
-    fs.chmodSync(bkit, 0o755);
-    return { repo, bkit };
-  }
-
-  /** Each host hook's decision for `cmd` run in `repo`, a fresh session per call. */
-  function ownerHookVerdicts(repo: string, cmd: string): Record<string, Verdict> {
-    hostCalls += 1;
-    const session = `perm-parity-owner-${process.pid}-${hostCalls}`;
-    const run = (hook: string, payload: unknown): string =>
-      spawnSync("node", [hook], {
-        cwd: repo,
-        input: JSON.stringify(payload),
-        encoding: "utf-8",
-      }).stdout.trim();
-    const claudeFamily = (out: string): Verdict => {
-      const hso = out
-        ? (JSON.parse(out) as { hookSpecificOutput?: Record<string, string> }).hookSpecificOutput
-        : undefined;
-      const decision = hso?.permissionDecision;
-      if (decision === "deny" && RETRY_LINE.test(hso?.permissionDecisionReason ?? "")) {
-        return "ask";
-      }
-      return decision === "deny" || decision === "ask" ? decision : "allow";
-    };
-    const shell = { tool_name: "Bash", tool_input: { command: cmd }, cwd: repo };
-    const cursorOut = run(GUARDRAILS, {
-      command: cmd,
-      cwd: repo,
-      workspace_roots: [repo],
-      session_id: `${session}-cursor`,
-    });
-    const agOut = run(ANTIGRAVITY_GUARDRAILS, {
-      conversationId: `${session}-ag`,
-      toolCall: { name: "run_command", args: { CommandLine: cmd, Cwd: repo } },
-      workspacePaths: [repo],
-    });
-    // Antigravity's own name for a prompt is `force_ask`
-    const agDecision = (JSON.parse(agOut) as { decision: Verdict | "force_ask" }).decision;
-    return {
-      claude: claudeFamily(
-        run(CLAUDE_GUARDRAILS, {
-          hook_event_name: "PreToolUse",
-          ...shell,
-          session_id: `${session}-claude`,
-        }),
-      ),
-      codex: claudeFamily(run(CODEX_GUARDRAILS, { ...shell, session_id: `${session}-codex` })),
-      cursor: (JSON.parse(cursorOut) as { permission: Verdict }).permission,
-      antigravity: agDecision === "force_ask" ? "ask" : agDecision,
-    };
-  }
-
-  it("decisions apply --by=owner is ask on Claude, OpenCode and Codex and matches the guard verdict", () => {
-    const codexRules = buildCodexRules();
-    const { repo, bkit } = ownerAnswerRepo();
-    try {
-      // The quoted-path standard form asks on every host but Codex, which refuses it because
-      // its standard form is npx bkit.
-      for (const cmd of [
-        `"${bkit}" decisions apply --by=owner`,
-        `"${bkit}" decisions apply --by=owner --file=d.md --answer=Q1=A`,
-        `cd "${repo}" && "${bkit}" decisions apply --by=owner --file=d.md --answer=Q1=A`,
-      ]) {
-        expect({
-          cmd,
-          claude: claudeShellVerdict(cmd),
-          opencode: opencodeVerdict("bash", cmd),
-        }).toEqual({ cmd, claude: "ask", opencode: "ask" });
-        expect({ cmd, hooks: ownerHookVerdicts(repo, cmd) }).toEqual({
-          cmd,
-          hooks: { claude: "ask", cursor: "ask", codex: "deny", antigravity: "ask" },
-        });
-        // Codex prompt rules name only npx bkit, so the quoted path gets no rule prompt.
-        expect({ cmd, codex: evaluateCodexShellVerdict(codexRules, cmd) }).toEqual({
-          cmd,
-          codex: "allow",
-        });
-      }
-      // the bare, `--by owner`, absolute-path and cli.js forms: no Claude or OpenCode row asks,
-      // and every host's guard refuses them
-      for (const cmd of [...OWNER_APPLY_FLAG_FIRST, ...OWNER_APPLY_GLOB_ONLY]) {
-        expect({
-          cmd,
-          claude: claudeShellVerdict(cmd),
-          opencode: opencodeVerdict("bash", cmd),
-        }).toEqual({ cmd, claude: "allow", opencode: "allow" });
-        expect({ cmd, hooks: ownerHookVerdicts(repo, cmd) }).toEqual({
-          cmd,
-          hooks: { claude: "deny", cursor: "deny", codex: "deny", antigravity: "deny" },
-        });
-      }
-    } finally {
-      fs.rmSync(repo, { recursive: true, force: true });
-    }
-    for (const cmd of OWNER_APPLY_FLAG_FIRST) {
-      expect({ cmd, host: "codex", v: evaluateCodexShellVerdict(codexRules, cmd) }).toEqual({
-        cmd,
-        host: "codex",
-        v: "allow",
-      });
-    }
-    for (const cmd of [
-      "npx bkit decisions apply --by=owner --file=d.md --answer=Q1=A",
-      "npx bkit decisions apply --by owner --file=d.md --answer=Q1=A",
-    ]) {
-      expect({ cmd, host: "codex", v: evaluateCodexShellVerdict(codexRules, cmd) }).toEqual({
-        cmd,
-        host: "codex",
-        v: "ask",
-      });
-    }
-    for (const cmd of NOT_OWNER_APPLY) {
-      expect({
-        cmd,
-        claude: claudeShellVerdict(cmd),
-        opencode: opencodeVerdict("bash", cmd),
-      }).toEqual({ cmd, claude: "allow", opencode: "allow" });
-      expect({ cmd, codex: evaluateCodexShellVerdict(codexRules, cmd) }).toEqual({
-        cmd,
-        codex: "allow",
-      });
-      expect({ cmd, hook: claudeHookVerdict(cmd) }).toEqual({ cmd, hook: "allow" });
-    }
-
-    // the ask rows are rendered on Claude, OpenCode and Codex and hook-only on Cursor
-    expect(verifyShellPermissionParity()).toEqual([]);
-    const hookOnlyDropped = verifyShellPermissionParity({
-      dropHookOnly: { cursor: ["decisions-apply-owner"] },
-    });
-    expect(hookOnlyDropped.length).toBeGreaterThan(0);
-    for (const line of hookOnlyDropped) {
-      expect(line).toContain("cursor");
-      expect(line).toContain("decisions-apply-owner");
-    }
-    for (const host of ["claude", "opencode", "codex"] as const) {
-      const findings = verifyShellPermissionParity({
-        dropRendered: { [host]: ["decisions-apply-owner"] },
-      });
-      expect({
-        host,
-        named: findings.some((line) => line.includes("decisions-apply-owner")),
-      }).toEqual({ host, named: true });
-    }
-  });
-
   const RETRY_LINE = /Repeat the same call to proceed/;
   let hostCalls = 0;
   function cursorVerdict(payload: unknown): Verdict {
@@ -2167,72 +1967,6 @@ describe("permissions-parity", () => {
   });
 });
 
-// ---------------------------------------------------------------------------
-// The ask rows Grok Build reads, written with the Cursor module
-// ---------------------------------------------------------------------------
-
-describe("Grok Build ask rows", () => {
-  const GROK = ".grok/config.toml";
-  const cliPath = path.resolve(path.dirname(new URL(import.meta.url).pathname), "../../cli.ts");
-
-  function runBkit(args: string[]): { out: string; status: number | null } {
-    const res = spawnSync(requireTsx(), [cliPath, ...args], {
-      cwd: tmpDir,
-      encoding: "utf-8",
-      env: { ...process.env, NODE_NO_WARNINGS: "1" },
-      timeout: 90_000,
-    });
-    return { out: `${res.stdout ?? ""}\n${res.stderr ?? ""}`, status: res.status };
-  }
-
-  it(
-    "bkit check reports a missing Grok owner-answer ask row",
-    () => {
-      fs.mkdirSync(path.join(tmpDir, ".git"), { recursive: true });
-      const file = path.join(tmpDir, GROK);
-      const mine = '# mine\n[permission]\nask = ["Bash(rm *)"] # keep\n';
-      fs.mkdirSync(path.dirname(file));
-      fs.writeFileSync(file, mine);
-
-      const install = runBkit(["install", "--cursor"]);
-      expect(install.status, `install failed:\n${install.out}`).toBe(0);
-      const rows = buildGrokAskRows().map((row) => `'${row}'`);
-      const removed = String(rows.at(-1));
-      const installed = fs.readFileSync(file, "utf-8");
-      expect(installed).toBe(
-        `# mine\n[permission]\nask = ["Bash(rm *)", ${rows.join(", ")}] # keep\n`,
-      );
-      const clean = runBkit(["check"]);
-      expect(clean.status, `check should be clean:\n${clean.out}`).toBe(0);
-      expect(clean.out).not.toContain(GROK);
-
-      // a removed row is drift, and the finding names that row only
-      fs.writeFileSync(file, installed.replace(`, ${removed}`, ""));
-      const drifted = runBkit(["check"]);
-      expect(drifted.status).toBe(1);
-      expect(drifted.out).toContain(GROK);
-      expect(drifted.out).toContain(removed);
-      for (const row of rows.slice(0, -1)) expect(drifted.out).not.toContain(row);
-      expect(fs.readFileSync(file, "utf-8")).not.toContain(removed);
-
-      // a file bkit cannot merge into stays as it is, and install and check both name the rows
-      const unmergeable = '[[permission]]\nask = ["Bash(rm *)"]\n';
-      fs.writeFileSync(file, unmergeable);
-      for (const verb of [["install", "--cursor"], ["check"]]) {
-        const refused = runBkit(verb);
-        for (const row of rows) expect(refused.out, verb.join(" ")).toContain(row);
-        expect(fs.readFileSync(file, "utf-8")).toBe(unmergeable);
-      }
-
-      fs.writeFileSync(file, installed);
-      const uninstall = runBkit(["uninstall", "--cursor"]);
-      expect(uninstall.status, `uninstall failed:\n${uninstall.out}`).toBe(0);
-      expect(fs.readFileSync(file, "utf-8")).toBe(mine);
-    },
-    localLimit(180_000),
-  );
-});
-
 // ---------------------------------------------------------------------------
 // Codex's own rules file
 // ---------------------------------------------------------------------------
diff --git a/.bkit/core/engine/install/modules/opencode.integration.test.ts b/.bkit/core/engine/install/modules/opencode.integration.test.ts
index c9e2561f6..b21533c85 100644
--- a/.bkit/core/engine/install/modules/opencode.integration.test.ts
+++ b/.bkit/core/engine/install/modules/opencode.integration.test.ts
@@ -9,7 +9,6 @@ import { parseModelLookup, buildOpencodeModelLookup, parseEffortMap } from "../.
 import type { PreflightFinding } from "../../checks/before/index";
 import { runClaudeModule } from "./claude";
 import { runOpencodeModule, renderOpencodeJson, reconcileOpencodeJson } from "./opencode";
-import { buildOpencodeShellPermissions } from "../shell-permissions";
 import type { ModuleContext } from "./index";
 import { getBkitDocsRoot } from "../../shared/package-roots";
 import { OPENCODE_MANIFEST } from "../manifest";
@@ -1163,14 +1162,10 @@ describe("reconcileOpencodeJson — retired permission.bash keys", () => {
     for (const key of ["sudo *", "curl *", "wget *"]) {
       expect(merged.permission.bash[key], `${key} must not be 'ask'`).not.toBe("ask");
     }
-    const generated = buildOpencodeShellPermissions();
-    const ownerAnswerAsk = Object.keys(generated).filter((key) => generated[key] === "ask");
-    expect(ownerAnswerAsk.length).toBeGreaterThan(0);
-    expect(ownerAnswerAsk.filter((key) => key.startsWith("*"))).toEqual([]);
     const shippedAsk = Object.keys(merged.permission.bash).filter(
       (key) => merged.permission.bash[key] === "ask",
     );
-    expect(shippedAsk).toEqual(ownerAnswerAsk);
+    expect(shippedAsk).toEqual([]);
     expect(JSON.stringify({ ...merged.permission, bash: {} })).not.toContain('"ask"');
   });
 
@@ -1392,90 +1387,6 @@ describe("reconcileOpencodeJson — retired entries reporting", () => {
   });
 });
 
-describe("opencode.json — owner-answer policies", () => {
-  const TEMPLATE = path.resolve(".bkit/shared/.opencode/opencode.json");
-  const auto = (resource: string, effect = "deny") => ({
-    action: "experimental.tool.auto",
-    resource,
-    effect,
-  });
-  const ROWS = [
-    auto('shell:"/*/bkit" decisions apply --by=owner*'),
-    auto('shell:cd * && "/*/bkit" decisions apply --by=owner*'),
-  ];
-  const MINE = [
-    { action: "provider.use", resource: "*", effect: "allow" },
-    auto("shell:*", "allow"),
-    auto("shell:git push*"),
-  ];
-  const file = () => path.join(tmpDir, ".opencode", "opencode.json");
-  const policies = () =>
-    (JSON.parse(fs.readFileSync(file(), "utf-8")) as { policies?: unknown }).policies;
-  function reconcile(provider = "openrouter", dryRun = false): number {
-    const ws = makeWriteSet();
-    reconcileOpencodeJson(renderOpencodeJson(TEMPLATE, "none", provider), file(), dryRun, ws);
-    return ws.writes.length;
-  }
-  function seed(held: unknown): void {
-    const doc = JSON.parse(renderOpencodeJson(TEMPLATE, "none", "openrouter")) as object;
-    fs.mkdirSync(path.dirname(file()), { recursive: true });
-    fs.writeFileSync(file(), JSON.stringify({ ...doc, policies: held }, null, 2) + "\n");
-  }
-
-  it("writes the owner-answer policy and keeps consumer policies", () => {
-    for (const provider of ["openrouter", "opencode-zen", "ollama"]) {
-      fs.rmSync(file(), { force: true });
-      expect(reconcile(provider), provider).toBe(1);
-      expect(policies(), provider).toEqual(ROWS);
-      expect(reconcile(provider), provider).toBe(0);
-    }
-    // the consumer's rows keep their order, and bkit's come last
-    seed(MINE);
-    expect(reconcile()).toBe(1);
-    expect(policies()).toEqual([...MINE, ...ROWS]);
-    expect(reconcile()).toBe(0);
-    // a row the consumer adds after bkit's moves before them, which a dry run (`bkit check`) reports
-    const late = auto("shell:ls *", "allow");
-    seed([...MINE, ...ROWS, late]);
-    expect(reconcile("openrouter", true)).toBe(1);
-    expect(policies()).toEqual([...MINE, ...ROWS, late]);
-    reconcile();
-    expect(policies()).toEqual([...MINE, late, ...ROWS]);
-    // a missing row is drift too
-    seed([ROWS[0]]);
-    expect(reconcile("openrouter", true)).toBe(1);
-  });
-
-  it("replaces a stale bkit policy and keeps a consumer row for the same command", () => {
-    const stale = auto('shell:"/*/bkit" decisions apply --by owner *');
-    const allow = auto('shell:"/*/bkit" decisions apply --by=owner*', "allow");
-    const manager = auto('shell:"/*/bkit" decisions apply --by=manager*');
-    seed([stale, allow, manager, ROWS[1]]);
-    expect(reconcile()).toBe(1);
-    expect(policies()).toEqual([allow, manager, ...ROWS]);
-  });
-
-  it("uninstall removes only bkit's policy rows", async () => {
-    const uninstall = () =>
-      runUninstall(["opencode"], {
-        cwd: tmpDir,
-        dryRun: false,
-        force: false,
-        nuke: false,
-        yes: false,
-        logPrefix: "[test]",
-      });
-    seed(MINE);
-    reconcile();
-    await uninstall();
-    expect(JSON.parse(fs.readFileSync(file(), "utf-8"))).toEqual({ policies: MINE });
-    fs.rmSync(file());
-    reconcile();
-    await uninstall();
-    expect(fs.existsSync(file())).toBe(false);
-  });
-});
-
 describe("renderOpencodeJson — fail closed on shell permission or JSON failure", () => {
   const TEMPLATE = path.resolve(".bkit/shared/.opencode/opencode.json");
 
@@ -1507,3 +1418,59 @@ describe("renderOpencodeJson — fail closed on shell permission or JSON failure
     expect(() => renderOpencodeJson(badTemplate, "github", "openrouter")).toThrow();
   });
 });
+
+const OPENCODE_TEMPLATE_PATH = path.resolve(".bkit/shared/.opencode/opencode.json");
+
+function bashPermissionEntries(doc: {
+  permission?: { bash?: Record<string, string> };
+}): [string, string][] {
+  return Object.entries(doc.permission?.bash ?? {});
+}
+
+it("writes no owner-answer policy and keeps consumer policies", () => {
+  const target = path.join(tmpDir, ".opencode", "opencode.json");
+  for (const provider of ["openrouter", "opencode-zen", "ollama"]) {
+    fs.rmSync(target, { force: true });
+    const rendered = renderOpencodeJson(OPENCODE_TEMPLATE_PATH, "none", provider);
+    const ws = makeWriteSet();
+    reconcileOpencodeJson(rendered, target, false, ws);
+    const doc = JSON.parse(fs.readFileSync(target, "utf-8")) as {
+      policies?: unknown;
+      permission?: { bash?: Record<string, string> };
+    };
+    expect(doc.policies, provider).toBeUndefined();
+    for (const [pattern, effect] of bashPermissionEntries(doc)) {
+      expect(effect, `${provider} ${pattern}`).not.toBe("ask");
+      expect(pattern, `${provider} ${pattern}`).not.toMatch(/decisions\s+apply|--by/);
+    }
+  }
+
+  const consumerPolicies = [
+    { action: "provider.use", resource: "*", effect: "allow" },
+    { action: "experimental.tool.auto", resource: "shell:git push*", effect: "deny" },
+  ];
+  const base = JSON.parse(
+    renderOpencodeJson(OPENCODE_TEMPLATE_PATH, "none", "openrouter"),
+  ) as Record<string, unknown>;
+  fs.mkdirSync(path.dirname(target), { recursive: true });
+  fs.writeFileSync(target, `${JSON.stringify({ ...base, policies: consumerPolicies }, null, 2)}\n`);
+
+  const ws = makeWriteSet();
+  reconcileOpencodeJson(
+    renderOpencodeJson(OPENCODE_TEMPLATE_PATH, "none", "openrouter"),
+    target,
+    false,
+    ws,
+  );
+  const after = JSON.parse(fs.readFileSync(target, "utf-8")) as { policies?: unknown };
+  expect(after.policies).toEqual(consumerPolicies);
+
+  const checkWs = makeWriteSet();
+  reconcileOpencodeJson(
+    renderOpencodeJson(OPENCODE_TEMPLATE_PATH, "none", "openrouter"),
+    target,
+    true,
+    checkWs,
+  );
+  expect(checkWs.writes).toEqual([]);
+});
diff --git a/.bkit/core/engine/install/modules/opencode.ts b/.bkit/core/engine/install/modules/opencode.ts
index 6afd28bcc..4b0ba720e 100644
--- a/.bkit/core/engine/install/modules/opencode.ts
+++ b/.bkit/core/engine/install/modules/opencode.ts
@@ -16,11 +16,7 @@ import {
   type WriteSet,
   type JsonValue,
 } from "../write.js";
-import {
-  buildOpencodePolicies,
-  buildOpencodeShellPermissions,
-  type ShellEffect,
-} from "../shell-permissions.js";
+import { buildOpencodeShellPermissions, type ShellEffect } from "../shell-permissions.js";
 import { stampManagedVersion } from "../version-file.js";
 import { applyOpencodeAgent, applyOpencodeCommand } from "../../render/hosts.js";
 import type { PreflightFinding } from "../../checks/before/index.js";
@@ -320,7 +316,6 @@ export function renderOpencodeJson(
         : undefined;
     perm.bash = buildOpencodeShellPermissions(baseBash);
   }
-  parsed.policies = buildOpencodePolicies();
   // Built-in opencode gateways (Zen/Go): opencode resolves the provider from models.dev,
   // so there is no npm driver and no baseURL — emit a minimal block keyed by the
   // opencode-side provider id carrying only the apiKey ({env:BKIT_OPENCODE_API_KEY}).
@@ -366,17 +361,6 @@ function injectOpencodeDerivedAllows(parsed: Record<string, unknown>, cwd: strin
   }
 }
 
-/** A bkit owner-answer row in `policies`, current or stale. A row with another effect is the consumer's. */
-function isBkitPolicy(row: JsonValue): boolean {
-  return (
-    isJsonObject(row) &&
-    row.action === "experimental.tool.auto" &&
-    row.effect === "deny" &&
-    typeof row.resource === "string" &&
-    /^shell:(?:cd \* && )?"\/\*\/bkit" decisions apply --by[= ]owner(?![\w-])/.test(row.resource)
-  );
-}
-
 /**
  * Reconcile a consumer's `.opencode/opencode.json` against the freshly-rendered template.
  * Install is additive across provider keys: existing blocks for other providers
@@ -452,11 +436,6 @@ export function reconcileOpencodeJson(
       }
     }
   }
-  // The last matching policy wins, so bkit's rows follow every row of the consumer's.
-  if (Array.isArray(existing.policies) && Array.isArray(template.policies)) {
-    const held = existing.policies.filter((row) => !isBkitPolicy(row));
-    merged.policies = [...held, ...template.policies];
-  }
   // The tracker `mcp` entry keeps the consumer's extra toolsets (`mergeTrackerEntry`), which
   // the plain merge above would overwrite with the template's list.
   const tmplMcp = template.mcp;
diff --git a/.bkit/core/engine/install/shell-permissions.test.ts b/.bkit/core/engine/install/shell-permissions.test.ts
index a70ee0158..66a6bdd56 100644
--- a/.bkit/core/engine/install/shell-permissions.test.ts
+++ b/.bkit/core/engine/install/shell-permissions.test.ts
@@ -1,5 +1,4 @@
 import * as fs from "node:fs";
-import * as os from "node:os";
 import * as path from "node:path";
 import * as vm from "node:vm";
 import { describe, expect, it } from "vitest";
@@ -17,15 +16,6 @@ interface ShellPermissionsModule {
   buildCursorShellDeny: () => string[];
   evaluateCursorShellVerdict: (deny: readonly string[], cmd: string) => "deny" | "allow";
   renderClaudeSettingsJson: (raw?: string) => string;
-  buildGrokAskRows: () => string[];
-  writeGrokAskArtifact: (
-    cwd: string,
-    dryRun: boolean,
-  ) => { path: string; wrote: boolean; missing: string[]; refused: string | null };
-  removeGrokAskRows: (
-    cwd: string,
-    dryRun: boolean,
-  ) => { outcome: "none" | "stripped" | "deleted"; refused: string | null };
   verifyShellPermissionParity: (opts?: {
     /** Extra entries per host: Claude `Bash(...)`, OpenCode glob, Codex `prefix_rule(...)` text, Cursor `Shell(...)`. */
     extra?: Partial<Record<ParityHost, string[]>>;
@@ -191,163 +181,6 @@ function readSharedOpencodeBash(): Record<string, string> {
   return parsed.permission.bash;
 }
 
-/** Every CLI form of an owner answer: bare, path, `cli.js`, a shell variable, both flag spellings. */
-const OWNER_APPLY_COMMANDS = [
-  "bkit decisions apply --by=owner",
-  "bkit decisions apply --by=owner --file=d.md --answer=Q1=A",
-  "bkit decisions apply --file=d.md --by=owner --answer=Q1=A",
-  "bkit decisions apply --file=d.md --answer=Q1=A --by=owner",
-  "bkit decisions apply --by owner --file=d.md --answer=Q1=A",
-  "bkit decisions apply --file=d.md --by owner --answer=Q1=A",
-  "bkit decisions apply --file=d.md --answer=Q1=A --by owner",
-  "/repo/node_modules/.bin/bkit decisions apply --by=owner --file=d.md --answer=Q1=A",
-  "node /repo/node_modules/@cbartens/bkit/dist/cli.js decisions apply --file=d.md --by owner --answer=Q1=A",
-  '"$B" decisions apply --file=d.md --by=owner --answer=Q1=A',
-];
-
-/** Answers by anyone but the owner: no ask row applies to them. */
-const NON_OWNER_APPLY_COMMANDS = [
-  "bkit decisions apply --by=worker --file=d.md --answer=Q1=A",
-  "bkit decisions apply --file=d.md --by headless --answer=Q1=A",
-  "bkit decisions apply --by=manager --file=d.md --answer=Q1=A",
-  "bkit decisions list",
-];
-
-/**
- * The anchored owner-answer ask rows: each Claude row and OpenCode glob starts with a bkit
- * program form (never a bare `*`) and ends in one of the four flag shapes of either spelling.
- */
-const ANCHORED_OWNER_ASK_ROW =
-  /^Bash\((?!\*)[^)]*decisions apply (?:\* )?(?:--by[= ]owner|--by=["']owner["']|"--by=owner"|--by=\$\*|--by="\$\*")(?: \*)?\)$/;
-const ANCHORED_OWNER_ASK_GLOB =
-  /^(?!\*)[^]*decisions apply (?:\* )?(?:--by[= ]owner|--by=["']owner["']|"--by=owner"|--by=\$\*|--by="\$\*")(?: \*)?$/;
-
-/** The rows a bare `bkit` program word gets: four shapes per flag spelling. */
-const BARE_OWNER_ASK_ROWS = [
-  "Bash(bkit decisions apply --by=owner)",
-  "Bash(bkit decisions apply --by=owner *)",
-  "Bash(bkit decisions apply * --by=owner)",
-  "Bash(bkit decisions apply * --by=owner *)",
-  "Bash(bkit decisions apply --by owner)",
-  "Bash(bkit decisions apply --by owner *)",
-  "Bash(bkit decisions apply * --by owner)",
-  "Bash(bkit decisions apply * --by owner *)",
-];
-
-/** The bkit program forms that still get an owner-answer ask, in both flag spellings and after `cd … &&`. */
-const ANCHORED_ASK_PROGRAMS = [
-  "bkit",
-  "./node_modules/.bin/bkit",
-  "/repo/node_modules/.bin/bkit",
-  '"/repo/node_modules/.bin/bkit"',
-  "node /repo/node_modules/@cbartens/bkit/dist/cli.js",
-  "node --import tsx /repo/.bkit/core/engine/cli.ts",
-  "pnpm bkit",
-  "pnpm exec bkit",
-  "npx bkit",
-];
-const ANCHORED_ASK_COMMANDS = ANCHORED_ASK_PROGRAMS.flatMap((program) =>
-  [
-    `${program} decisions apply --by=owner`,
-    `${program} decisions apply --file=d.md --by=owner --answer=Q1=A`,
-    `${program} decisions apply --file=d.md --by owner --answer=Q1=A`,
-    `${program} decisions apply --file=d.md --answer=Q1=A --by=owner`,
-  ].flatMap((command) => [command, `cd /repo && ${command}`]),
-);
-
-/** Commands that only quote the owner-answer phrase in another program's arguments (probe data, never run). */
-const QUOTE_ONLY_COMMANDS = [
-  'echo "note bkit decisions apply --by=owner here" >> tmp/probe.md',
-  'echo "note bkit decisions apply --file=d.md --by owner here" >> tmp/probe.md',
-  'git commit --allow-empty -m "docs: bkit decisions apply --by=owner needs the owner"',
-  'gh issue comment 1234 --body "run bkit decisions apply --by=owner --file=d.md"',
-  "printf '%s\\n' \"bkit decisions apply --by=owner --file=d.md\" >> tmp/probe.md",
-];
-
-/**
- * The standard owner-answer form the Claude ask rows and OpenCode ask globs name: a double-quoted
- * absolute path ending in `/bkit`, then `decisions apply --by=owner` and the other flags, with or
- * without a `cd * && ` prefix. The guard refuses every other owner-answer spelling.
- */
-const STANDARD_OWNER_ASK_ROW =
-  /^Bash\((?:cd \* && )?"\/[^"]*\/bkit" decisions apply --by=owner(?: \*)?\)$/;
-const STANDARD_OWNER_ASK_GLOB =
-  /^(?:cd \* && )?"\/[^"]*\/bkit" decisions apply --by=owner(?: \*)?$/;
-/** A probe command in the standard form. */
-const STANDARD_OWNER_COMMAND =
-  /^(?:cd [^;&|]+ && )?"\/[^"]*\/bkit" decisions apply --by=owner(?: [^;&|]*)?$/;
-
-/** The program-form probes in the standard form, and the rest. */
-const ANCHORED_ASK_COMMANDS_STANDARD = ANCHORED_ASK_COMMANDS.filter((cmd) =>
-  STANDARD_OWNER_COMMAND.test(cmd),
-);
-const ANCHORED_ASK_COMMANDS_OTHER = ANCHORED_ASK_COMMANDS.filter(
-  (cmd) => !STANDARD_OWNER_COMMAND.test(cmd),
-);
-
-/** Owner answers in the standard form, for a pinned bkit and a PATH bkit (probe data, never run). */
-const STANDARD_OWNER_COMMANDS = [
-  "/repo/node_modules/.bin/bkit",
-  "/usr/local/bin/bkit",
-  "/home/me/work/app/node_modules/.bin/bkit",
-].flatMap((bkit) =>
-  [
-    `"${bkit}" decisions apply --by=owner`,
-    `"${bkit}" decisions apply --by=owner --file=d.md --answer=Q1=A`,
-  ].flatMap((command) => [command, `cd /repo && ${command}`]),
-);
-
-/** Owner answers the guard refuses, so no ask row or glob names them (probe data, never run). */
-const NON_STANDARD_OWNER_COMMANDS = [
-  "bkit decisions apply --by=owner",
-  "bkit decisions apply --by=owner --file=d.md --answer=Q1=A",
-  "bkit decisions apply --by owner --file=d.md --answer=Q1=A",
-  "bkit decisions apply --file=d.md --by=owner --answer=Q1=A",
-  'bkit decisions apply --by="owner" --file=d.md --answer=Q1=A',
-  "./node_modules/.bin/bkit decisions apply --by=owner --file=d.md --answer=Q1=A",
-  "node_modules/.bin/bkit decisions apply --by=owner --file=d.md --answer=Q1=A",
-  "/repo/node_modules/.bin/bkit decisions apply --by=owner --file=d.md --answer=Q1=A",
-  '"./node_modules/.bin/bkit" decisions apply --by=owner --file=d.md --answer=Q1=A',
-  '"/repo/node_modules/.bin/bkit" decisions apply --file=d.md --by=owner --answer=Q1=A',
-  '"/repo/node_modules/.bin/bkit" decisions apply --by owner --file=d.md --answer=Q1=A',
-  '"/repo/node_modules/.bin/bkit" decisions apply --by="owner" --file=d.md --answer=Q1=A',
-  "node /repo/node_modules/@cbartens/bkit/dist/cli.js decisions apply --by=owner --file=d.md",
-  'node "./dist/cli.js" decisions apply --by=owner --file=d.md --answer=Q1=A',
-  "pnpm bkit decisions apply --by=owner --file=d.md --answer=Q1=A",
-  "pnpm -s bkit decisions apply --by=owner --file=d.md --answer=Q1=A",
-  "npx bkit decisions apply --by=owner --file=d.md --answer=Q1=A",
-  "npx @cbartens/bkit decisions apply --by=owner --file=d.md --answer=Q1=A",
-  "cd /repo && bkit decisions apply --by=owner --file=d.md --answer=Q1=A",
-  'cd /repo; "/repo/node_modules/.bin/bkit" decisions apply --by=owner --file=d.md',
-  '"$B" decisions apply --by=owner --file=d.md --answer=Q1=A',
-];
-
-/** The commands a parity finding says no ask row or glob covers. */
-function uncoveredFindingCommands(findings: readonly string[]): string[] {
-  return findings.flatMap((line) => {
-    const m = /no (?:row|glob) asks for "(.*)", which/.exec(line);
-    return m ? [m[1] as string] : [];
-  });
-}
-
-/** Fails unless every standard-form command asks and every other owner answer gets no ask. */
-function expectOnlyStandardAsks(
-  label: string,
-  verdict: (cmd: string) => "deny" | "ask" | "allow",
-): void {
-  for (const cmd of STANDARD_OWNER_COMMANDS) {
-    expect(verdict(cmd), `${label}: ${cmd}`).toBe("ask");
-  }
-  for (const cmd of NON_STANDARD_OWNER_COMMANDS) {
-    expect(verdict(cmd), `${label}: ${cmd}`).toBe("allow");
-  }
-}
-
-/** The Codex rules of `text` whose decision is `prompt`. */
-function codexPromptRules(text: string): Record<string, StarlarkValue>[] {
-  return parseCodexRules(text).filter((rule) => rule.decision === "prompt");
-}
-
 describe("shell-permissions", () => {
   it("shared settings templates contain no hand-written destructive or ask shell globs", () => {
     const claude = readSharedClaudePermissions();
@@ -364,18 +197,13 @@ describe("shell-permissions", () => {
     const perms = await loadShellPerms();
     const claude = perms.buildClaudeShellPermissions();
     expect(claude.deny.length).toBeGreaterThan(0);
-    const ownRows = rowsOf(claude.ask);
-    for (const row of BARE_OWNER_ASK_ROWS) expect(ownRows, row).not.toContain(row);
-    for (const row of ownRows) expect(row, `own ask row ${row}`).toMatch(ANCHORED_OWNER_ASK_ROW);
-    for (const row of ownRows) expect(row, `own ask row ${row}`).toMatch(STANDARD_OWNER_ASK_ROW);
-    expect(ownRows.length).toBeGreaterThan(0);
-    expectOnlyStandardAsks("claude", (cmd) => evaluateClaudeBash(claude, cmd));
+    expect(rowsOf(claude.ask)).toEqual([]);
 
     const renderedClaude = JSON.parse(perms.renderClaudeSettingsJson()) as {
       permissions: { deny: string[]; ask?: string[] };
     };
     expect(bashEntries(renderedClaude.permissions.deny)).toEqual(bashEntries(claude.deny));
-    expect(rowsOf(renderedClaude.permissions.ask)).toEqual(rowsOf(claude.ask));
+    expect(rowsOf(renderedClaude.permissions.ask)).toEqual([]);
 
     const opencodeBash = perms.buildOpencodeShellPermissions();
     const bashKeys = Object.keys(opencodeBash);
@@ -383,7 +211,6 @@ describe("shell-permissions", () => {
     expect(opencodeBash["git push --force-with-lease*"]).toBe("deny");
     expect(opencodeBash["git push --force-if-includes*"]).toBe("deny");
     expect(bashKeys.indexOf("git push *--force*")).toBeGreaterThanOrEqual(0);
-    expectOnlyStandardAsks("opencode", (cmd) => evaluateOpencodeBash(opencodeBash, cmd));
 
     expect(perms.verifyShellPermissionParity()).toEqual([]);
 
@@ -509,18 +336,13 @@ describe("shell-permissions", () => {
 });
 
 describe("codex rules", () => {
-  it("codex rules › buildCodexRules writes one forbidden prefix_rule per rendered deny row and a prompt rule per --by=owner spelling, each with match and not_match examples", async () => {
+  it("codex rules › buildCodexRules writes one forbidden prefix_rule per rendered deny row, each with match and not_match examples", async () => {
     const perms = await loadShellPerms();
     const text = perms.buildCodexRules();
     const rules = parseCodexRules(text);
     expect(rules.length).toBeGreaterThan(0);
 
-    const promptRules = rules.filter((rule) => rule.decision === "prompt");
-    expect(promptRules.map((rule) => rule.pattern)).toEqual([
-      ["npx", "bkit", "decisions", "apply", "--by=owner"],
-      ["npx", "bkit", "decisions", "apply", "--by", "owner"],
-    ]);
-    for (const rule of rules.filter((r) => r.decision !== "prompt")) {
+    for (const rule of rules) {
       expect(rule.decision, JSON.stringify(rule.pattern)).toBe("forbidden");
     }
 
@@ -577,32 +399,17 @@ describe("codex rules", () => {
     expect(perms.evaluateCodexShellVerdict(text, "git stash list")).toBe("allow");
   });
 
-  it("codex rules › every forbidden match example is denied by classifyShell, every prompt match example is the owner-answer refusal, and every not_match example is not", async () => {
+  it("codex rules › every forbidden match example is denied by classifyShell and every not_match example is not", async () => {
     const perms = await loadShellPerms();
     const hookVerdict = loadHookVerdict();
-    const classify = loadHookClassify();
     const rules = parseCodexRules(perms.buildCodexRules());
     expect(rules.length).toBeGreaterThan(0);
 
-    // a prompt rule names the bare form, which is not the standard form: the guard refuses it
-    for (const rule of rules.filter((r) => r.decision === "prompt")) {
-      const label = JSON.stringify(rule.pattern);
-      for (const cmd of examplesOf(rule, "match")) {
-        expect(classify(cmd), `${label} match: ${cmd}`).toMatchObject({
-          tier: "deny",
-          table: "hard",
-          id: "decisions-apply-owner",
-        });
-      }
-    }
-    for (const rule of rules.filter((r) => r.decision !== "prompt")) {
+    for (const rule of rules) {
       const label = JSON.stringify(rule.pattern);
       for (const cmd of examplesOf(rule, "match")) {
         expect(hookVerdict(cmd), `${label} match: ${cmd}`).toBe("deny");
       }
-    }
-    for (const rule of rules) {
-      const label = JSON.stringify(rule.pattern);
       for (const cmd of examplesOf(rule, "not_match")) {
         expect(hookVerdict(cmd), `${label} not_match: ${cmd}`).toBe("allow");
       }
@@ -986,747 +793,37 @@ it("shell-permissions › the generated Claude deny list holds only hard-tier co
   }
 });
 
-it("the generated permissions carry only the --by=owner ask rows and OpenCode bash holds deny globs plus the --by=owner ask globs", async () => {
-  const perms = await loadShellPerms();
-  const claude = perms.buildClaudeShellPermissions();
-  const rendered = JSON.parse(perms.renderClaudeSettingsJson()) as {
-    permissions: { ask?: string[] };
-  };
-  for (const rows of [rowsOf(claude.ask), rowsOf(rendered.permissions.ask)]) {
-    expect(rows.length).toBeGreaterThan(0);
-    expect(new Set(rows).size).toBe(rows.length);
-    for (const row of BARE_OWNER_ASK_ROWS) expect(rows, row).not.toContain(row);
-    for (const row of rows) expect(row, `own ask row ${row}`).toMatch(STANDARD_OWNER_ASK_ROW);
-  }
-  expect([...rowsOf(rendered.permissions.ask)].sort()).toEqual([...rowsOf(claude.ask)].sort());
-
-  const opencodeBash = perms.buildOpencodeShellPermissions();
-  expect(Object.keys(opencodeBash)).not.toContain("curl *");
-  expect(Object.keys(opencodeBash)).not.toContain("wget *");
-  const effects = Object.entries(opencodeBash);
-  const askGlobs = effects.filter(([, effect]) => effect === "ask").map(([glob]) => glob);
-  expect(askGlobs.length).toBeGreaterThan(0);
-  for (const glob of askGlobs) {
-    expect(glob, `OpenCode ask glob ${glob}`).toMatch(ANCHORED_OWNER_ASK_GLOB);
-    expect(glob, `OpenCode ask glob ${glob}`).toMatch(STANDARD_OWNER_ASK_GLOB);
-    expect(glob.startsWith("*"), `OpenCode ask glob ${glob} starts with a bare *`).toBe(false);
-  }
-  expect(
-    effects.filter(([, effect]) => effect !== "ask").every(([, effect]) => effect === "deny"),
-  ).toBe(true);
-  // OpenCode takes the last matching glob, so every ask glob comes before the first deny glob
-  const effectOrder = Object.values(opencodeBash);
-  const lastAsk = effectOrder.lastIndexOf("ask");
-  const firstDeny = effectOrder.indexOf("deny");
-  expect(firstDeny).toBeGreaterThanOrEqual(0);
-  expect(lastAsk).toBeLessThan(firstDeny);
-  // only the standard form asks; the bare form is left to the guard, which refuses it
-  expect(evaluateOpencodeBash(opencodeBash, "bkit decisions apply --by=owner")).toBe("allow");
-  expect(
-    evaluateOpencodeBash(opencodeBash, '"/repo/node_modules/.bin/bkit" decisions apply --by=owner'),
-  ).toBe("ask");
-  expect(evaluateOpencodeBash(opencodeBash, "sudo bkit decisions apply --by=owner")).toBe("deny");
-  expect(
-    evaluateOpencodeBash(
-      opencodeBash,
-      'sudo "/repo/node_modules/.bin/bkit" decisions apply --by=owner',
-    ),
-  ).toBe("deny");
-  // bkit's own Claude ask rows name only the standard form, never a bare `*`
-  for (const row of rowsOf(claude.ask)) {
-    expect(row, `own ask row ${row}`).toMatch(ANCHORED_OWNER_ASK_ROW);
-    expect(row, `own ask row ${row}`).toMatch(STANDARD_OWNER_ASK_ROW);
-  }
-  expect(perms.verifyShellPermissionParity()).toEqual([]);
-});
-
-it("writes the decisions apply --by=owner ask row for every CLI form", async () => {
-  const perms = await loadShellPerms();
-  const claude = perms.buildClaudeShellPermissions();
-  const ownRows = rowsOf(claude.ask);
-  expect(ownRows.length).toBeGreaterThan(0);
-  for (const row of BARE_OWNER_ASK_ROWS) expect(ownRows, row).not.toContain(row);
-  for (const row of ownRows) expect(row, `own ask row ${row}`).toMatch(STANDARD_OWNER_ASK_ROW);
-  // only the standard form, with and without `cd * && `, asks; the bare, `--by owner`,
-  // path, `cli.js` and `"$B"` forms are left to the guard, which refuses them
-  for (const cmd of OWNER_APPLY_COMMANDS) {
-    expect(evaluateClaudeBash(claude, cmd), `claude: ${cmd}`).toBe("allow");
-  }
-  expectOnlyStandardAsks("claude", (cmd) => evaluateClaudeBash(claude, cmd));
-  for (const cmd of NON_OWNER_APPLY_COMMANDS) {
-    expect(evaluateClaudeBash(claude, cmd), `claude: ${cmd}`).toBe("allow");
-  }
-
-  // the rendered settings carry the rows in permissions.ask and keep a non-bkit ask entry
-  const raw = JSON.stringify({
-    permissions: { allow: [], deny: [], ask: ["WebFetch(domain:example.com)"] },
-  });
-  const rendered = JSON.parse(perms.renderClaudeSettingsJson(raw)) as {
-    permissions: { deny: string[]; ask?: string[] };
-  };
-  const askRows = rowsOf(rendered.permissions.ask);
-  expect(askRows).toContain("WebFetch(domain:example.com)");
-  for (const row of ownRows) expect(askRows, row).toContain(row);
-  expect(askRows.filter((row) => row === ownRows[0])).toHaveLength(1);
-  expectOnlyStandardAsks("rendered", (cmd) => evaluateClaudeBash(rendered.permissions, cmd));
-  // rendering twice does not duplicate a row
-  const again = JSON.parse(perms.renderClaudeSettingsJson(JSON.stringify(rendered))) as {
-    permissions: { ask?: string[] };
-  };
-  expect(rowsOf(again.permissions.ask)).toEqual(askRows);
-});
-
-it("writes a prompt prefix rule for Codex and an ask glob for OpenCode for decisions apply --by=owner", async () => {
-  const perms = await loadShellPerms();
-  const text = perms.buildCodexRules();
-  const prompts = codexPromptRules(text);
-  expect(prompts.length).toBeGreaterThan(0);
-  const patterns = prompts.map((rule) => rule.pattern);
-  expect(patterns).toContainEqual(["npx", "bkit", "decisions", "apply", "--by=owner"]);
-  expect(patterns).toContainEqual(["npx", "bkit", "decisions", "apply", "--by", "owner"]);
-  for (const rule of prompts) {
-    const label = JSON.stringify(rule.pattern);
-    expect(rule.justification, label).toEqual(expect.stringMatching(/\S/));
-    expect(examplesOf(rule, "match").length, `${label}: match examples`).toBeGreaterThan(0);
-    expect(examplesOf(rule, "not_match").length, `${label}: not_match examples`).toBeGreaterThan(0);
-    for (const cmd of examplesOf(rule, "match")) {
-      expect(perms.evaluateCodexShellVerdict(text, cmd), `${label} match: ${cmd}`).toBe("ask");
-    }
-    for (const cmd of examplesOf(rule, "not_match")) {
-      expect(perms.evaluateCodexShellVerdict(text, cmd), `${label} not_match: ${cmd}`).toBe(
-        "allow",
-      );
-    }
-  }
-  // flag-first: a prefix rule matches from the first word
-  for (const cmd of [
-    "npx bkit decisions apply --by=owner",
-    "npx bkit decisions apply --by=owner --file=d.md --answer=Q1=A",
-    "npx bkit decisions apply --by owner --file=d.md --answer=Q1=A",
-  ]) {
-    expect(perms.evaluateCodexShellVerdict(text, cmd), `codex: ${cmd}`).toBe("ask");
-  }
-  for (const cmd of NON_OWNER_APPLY_COMMANDS) {
-    expect(perms.evaluateCodexShellVerdict(text, cmd), `codex: ${cmd}`).toBe("allow");
-  }
-  // a forbidden rule still denies
-  expect(perms.evaluateCodexShellVerdict(text, "git push --force origin HEAD")).toBe("deny");
-
-  const opencodeBash = perms.buildOpencodeShellPermissions();
-  // only the standard form asks; the bare, relative-path, `cli.js` and `"$B"` forms are left
-  // to the guard hook, which refuses them
-  for (const cmd of OWNER_APPLY_COMMANDS) {
-    expect(evaluateOpencodeBash(opencodeBash, cmd), `opencode: ${cmd}`).toBe("allow");
-  }
-  expectOnlyStandardAsks("opencode", (cmd) => evaluateOpencodeBash(opencodeBash, cmd));
-  for (const cmd of NON_OWNER_APPLY_COMMANDS) {
-    expect(evaluateOpencodeBash(opencodeBash, cmd), `opencode: ${cmd}`).toBe("allow");
-  }
-  expect(evaluateOpencodeBash(opencodeBash, "git push --force origin dev")).toBe("deny");
-
-  // a command that only quotes the owner-answer phrase gets no prompt rule and no ask glob
-  for (const cmd of QUOTE_ONLY_COMMANDS) {
-    expect(perms.evaluateCodexShellVerdict(text, cmd), `codex quote-only: ${cmd}`).toBe("allow");
-    expect(evaluateOpencodeBash(opencodeBash, cmd), `opencode quote-only: ${cmd}`).toBe("allow");
-  }
-  // the parity check holds the generated OpenCode ask globs to that: they report nothing, and a
-  // leading-`*` ask glob that also asks for a quote-only command is reported for OpenCode
-  expect(perms.verifyShellPermissionParity()).toEqual([]);
-  const findings = perms.verifyShellPermissionParity({
-    extraAsk: { opencode: ["*decisions apply --by=owner *"] },
-  });
-  expect(findings.length).toBeGreaterThan(0);
-  expect(findings.every((line) => line.startsWith("opencode"))).toBe(true);
-  expect(findings.join("\n")).toMatch(/opencode ask: .*(echo|git commit|gh issue comment|printf)/);
-});
-
-it("the owner-answer ask rows ask for the bkit program forms and leave a command that only quotes the owner-answer phrase alone", async () => {
-  const perms = await loadShellPerms();
-  const claude = perms.buildClaudeShellPermissions();
-  const opencodeBash = perms.buildOpencodeShellPermissions();
-  const rendered = JSON.parse(perms.renderClaudeSettingsJson()) as {
-    permissions: { deny: string[]; ask?: string[] };
-  };
-  // no row or glob starts with a bare `*`
-  for (const row of rowsOf(claude.ask)) expect(row, row).toMatch(ANCHORED_OWNER_ASK_ROW);
-  const askGlobs = Object.entries(opencodeBash)
-    .filter(([, effect]) => effect === "ask")
-    .map(([glob]) => glob);
-  expect(askGlobs.length).toBeGreaterThan(0);
-  for (const glob of askGlobs) expect(glob.startsWith("*"), `ask glob ${glob}`).toBe(false);
-  // of the bkit program forms, only the standard form asks, on both hosts; `bkit`,
-  // `./node_modules/.bin/bkit`, `pnpm bkit`, `npx bkit` and the rest are refused by the guard
-  for (const cmd of ANCHORED_ASK_COMMANDS_STANDARD) {
-    expect(evaluateClaudeBash(claude, cmd), `claude: ${cmd}`).toBe("ask");
-    expect(evaluateClaudeBash(rendered.permissions, cmd), `rendered: ${cmd}`).toBe("ask");
-    expect(evaluateOpencodeBash(opencodeBash, cmd), `opencode: ${cmd}`).toBe("ask");
-  }
-  for (const cmd of ANCHORED_ASK_COMMANDS_OTHER) {
-    expect(evaluateClaudeBash(claude, cmd), `claude: ${cmd}`).toBe("allow");
-    expect(evaluateClaudeBash(rendered.permissions, cmd), `rendered: ${cmd}`).toBe("allow");
-    expect(evaluateOpencodeBash(opencodeBash, cmd), `opencode: ${cmd}`).toBe("allow");
-  }
-  expect(ANCHORED_ASK_COMMANDS_STANDARD.length).toBeGreaterThan(0);
-  expect(ANCHORED_ASK_COMMANDS_OTHER).toContain("bkit decisions apply --by=owner");
-  expect(ANCHORED_ASK_COMMANDS_OTHER).toContain("npx bkit decisions apply --by=owner");
-  // a command that only quotes the phrase in another program's arguments gets no ask
-  for (const cmd of QUOTE_ONLY_COMMANDS) {
-    expect(evaluateClaudeBash(claude, cmd), `claude: ${cmd}`).toBe("allow");
-    expect(evaluateClaudeBash(rendered.permissions, cmd), `rendered: ${cmd}`).toBe("allow");
-    expect(evaluateOpencodeBash(opencodeBash, cmd), `opencode: ${cmd}`).toBe("allow");
-  }
-  // the deny globs still win: every ask glob comes before the first deny glob
-  const effectOrder = Object.values(opencodeBash);
-  expect(effectOrder.lastIndexOf("ask")).toBeLessThan(effectOrder.indexOf("deny"));
-  expect(evaluateOpencodeBash(opencodeBash, "sudo bkit decisions apply --by=owner")).toBe("deny");
-  expect(perms.verifyShellPermissionParity()).toEqual([]);
-});
-
-it("verifyShellPermissionParity reports an ask row that matches a command the guard leaves silent", async () => {
-  const perms = await loadShellPerms();
-  // the anchored rows report nothing
-  expect(perms.verifyShellPermissionParity()).toEqual([]);
-  // an owner-answer ask glob that starts with a bare `*` also asks for a command that only
-  // quotes the phrase, which the guard leaves silent
-  const findings = perms.verifyShellPermissionParity({
-    extraAsk: {
-      claude: ["Bash(*decisions apply --by=owner *)"],
-      opencode: ["*decisions apply --by=owner *"],
-    },
-  });
-  expect(findings.length).toBeGreaterThan(0);
-  expect(findings.join("\n")).toMatch(/claude/);
-  expect(findings.join("\n")).toMatch(/opencode/);
-  expect(findings.join("\n")).toMatch(/echo|git commit|gh issue comment|printf/);
-});
-
-describe("shell-permissions — OpenCode --by=owner ask globs against deny globs", () => {
-  it("the rendered OpenCode config denies sudo bkit decisions apply --by=owner", async () => {
-    const perms = await loadShellPerms();
-    const opencodeBash = perms.buildOpencodeShellPermissions();
-
-    const standard = '"/repo/node_modules/.bin/bkit" decisions apply --by=owner --file=d.md';
-    // the rendered map is what install writes: the shared source's base keys, then the generated ask and deny globs
-    const sharedBash = readSharedOpencodeBash() as Record<string, "deny" | "ask" | "allow">;
-    const renderedBash = perms.buildOpencodeShellPermissions(sharedBash);
-    expect(Object.keys(renderedBash)[0]).toBe("*");
-    expect(renderedBash["*"]).toBe("allow");
-    // the generated globs and the rendered OpenCode config agree
-    for (const [label, bash] of [
-      ["generated", opencodeBash],
-      ["rendered", renderedBash],
-    ] as const) {
-      expect(evaluateOpencodeBash(bash, "sudo bkit decisions apply --by=owner"), label).toBe(
-        "deny",
-      );
-      expect(
-        evaluateOpencodeBash(bash, "sudo bkit decisions apply --by owner --file=d.md"),
-        label,
-      ).toBe("deny");
-      expect(evaluateOpencodeBash(bash, `sudo ${standard}`), label).toBe("deny");
-      // only the standard form asks; the bare form is left to the guard, which refuses it
-      expect(evaluateOpencodeBash(bash, standard), label).toBe("ask");
-      expect(evaluateOpencodeBash(bash, "bkit decisions apply --by=owner"), label).toBe("allow");
-    }
-    expect(perms.verifyShellPermissionParity()).toEqual([]);
-  });
-});
+function askList(entries: string[] | undefined): string[] {
+  return entries ?? [];
+}
 
-it("the owner-answer ask rows ask for the relative node_modules/.bin path forms the guard counts as bkit", async () => {
+it("no generated permission file holds an owner-answer row", async () => {
   const perms = await loadShellPerms();
   const claude = perms.buildClaudeShellPermissions();
-  const rendered = JSON.parse(perms.renderClaudeSettingsJson()) as {
-    permissions: { deny: string[]; ask?: string[] };
-  };
-  const opencodeBash = perms.buildOpencodeShellPermissions();
-  const forms = [
-    "node_modules/.bin/bkit decisions apply --by=owner --file=d.md --answer=Q1=A",
-    "../node_modules/.bin/bkit decisions apply --by=owner --file=d.md --answer=Q1=A",
-    '"./node_modules/.bin/bkit" decisions apply --by=owner --file=d.md --answer=Q1=A',
-    "node_modules/.bin/bkit decisions apply --file=d.md --by owner --answer=Q1=A",
-    "cd /repo && node_modules/.bin/bkit decisions apply --by=owner --file=d.md --answer=Q1=A",
-  ];
-  // the relative path forms are not the standard form: the guard refuses them, and no row asks
-  for (const cmd of forms) {
-    expect(evaluateClaudeBash(claude, cmd), `claude: ${cmd}`).toBe("allow");
-    expect(evaluateClaudeBash(rendered.permissions, cmd), `rendered: ${cmd}`).toBe("allow");
-    expect(evaluateOpencodeBash(opencodeBash, cmd), `opencode: ${cmd}`).toBe("allow");
+  expect(askList(claude.ask)).toEqual([]);
+  for (const entry of claude.deny) {
+    expect(entry, "claude deny").not.toMatch(/decisions\s+apply|--by/);
   }
-  // the standard form, a double-quoted absolute path, asks
-  expectOnlyStandardAsks("claude", (cmd) => evaluateClaudeBash(claude, cmd));
-  expectOnlyStandardAsks("rendered", (cmd) => evaluateClaudeBash(rendered.permissions, cmd));
-  expectOnlyStandardAsks("opencode", (cmd) => evaluateOpencodeBash(opencodeBash, cmd));
-  // no row or glob starts with a bare `*`, and the deny globs still win
-  for (const row of rowsOf(claude.ask)) {
-    expect(/^Bash\(\*/.test(row), `own ask row ${row}`).toBe(false);
-  }
-  const askGlobs = Object.entries(opencodeBash)
-    .filter(([, effect]) => effect === "ask")
-    .map(([glob]) => glob);
-  for (const glob of askGlobs) expect(glob.startsWith("*"), `ask glob ${glob}`).toBe(false);
-  const effectOrder = Object.values(opencodeBash);
-  expect(effectOrder.lastIndexOf("ask")).toBeLessThan(effectOrder.indexOf("deny"));
-  expect(
-    evaluateOpencodeBash(opencodeBash, "sudo node_modules/.bin/bkit decisions apply --by=owner"),
-  ).toBe("deny");
-  expect(perms.verifyShellPermissionParity()).toEqual([]);
-});
 
-it("verifyShellPermissionParity reports an owner-answer form the guard asks for that no ask row matches", async () => {
-  const perms = await loadShellPerms();
-  expect(perms.verifyShellPermissionParity()).toEqual([]);
-  const findings = perms.verifyShellPermissionParity({
-    dropRendered: { claude: ["decisions-apply-owner"], opencode: ["decisions-apply-owner"] },
-  });
-  const text = findings.join("\n");
-  expect(findings.length).toBeGreaterThan(0);
-  expect(text).toMatch(/claude/);
-  expect(text).toMatch(/opencode/);
-  // the reported forms are the standard form only: the guard refuses every other spelling
-  const reported = uncoveredFindingCommands(findings);
-  expect(reported.length).toBeGreaterThan(0);
-  for (const cmd of reported) expect(cmd, cmd).toMatch(STANDARD_OWNER_COMMAND);
-  expect(text).toMatch(/"\/[^"]*\/bkit" decisions apply --by=owner/);
-  expect(text).not.toContain('"node_modules/.bin/bkit decisions apply --by=owner');
-});
-
-it("the owner-answer ask rows ask for a quoted or variable --by value", async () => {
-  const perms = await loadShellPerms();
-  const claude = perms.buildClaudeShellPermissions();
-  const rendered = JSON.parse(perms.renderClaudeSettingsJson()) as {
+  const renderedClaude = JSON.parse(perms.renderClaudeSettingsJson()) as {
     permissions: { deny: string[]; ask?: string[] };
   };
-  const opencodeBash = perms.buildOpencodeShellPermissions();
-  // only the standard form's plain `--by=owner` first asks; a quoted value, `--by owner` and a
-  // bare `bkit` are not the standard form, so the guard refuses them and no row asks
-  const notStandard = [
-    'bkit decisions apply --by="owner" --file=d.md --answer=Q1=A',
-    'bkit decisions apply --file=d.md --answer=Q1=A --by="owner"',
-    'bkit decisions apply --file=d.md --by="owner" --answer=Q1=A',
-    'cd /repo && bkit decisions apply --by="owner" --file=d.md --answer=Q1=A',
-    "bkit decisions apply --by=owner --file=d.md --answer=Q1=A",
-    "bkit decisions apply --by owner --file=d.md --answer=Q1=A",
-    '"/repo/node_modules/.bin/bkit" decisions apply --by="owner" --file=d.md --answer=Q1=A',
-    '"/repo/node_modules/.bin/bkit" decisions apply --by owner --file=d.md --answer=Q1=A',
-  ];
-  for (const cmd of notStandard) {
-    expect(evaluateClaudeBash(claude, cmd), `claude: ${cmd}`).toBe("allow");
-    expect(evaluateClaudeBash(rendered.permissions, cmd), `rendered: ${cmd}`).toBe("allow");
-    expect(evaluateOpencodeBash(opencodeBash, cmd), `opencode: ${cmd}`).toBe("allow");
-  }
-  const standard = '"/repo/node_modules/.bin/bkit" decisions apply --by=owner --file=d.md';
-  expect(evaluateClaudeBash(claude, standard)).toBe("ask");
-  expect(evaluateClaudeBash(rendered.permissions, standard)).toBe("ask");
-  expect(evaluateOpencodeBash(opencodeBash, standard)).toBe("ask");
-  // the four spellings only an agent getting around the prompt writes are left to the hook
-  const leftToHook = [
-    "bkit decisions apply --by='owner' --file=d.md --answer=Q1=A",
-    'bkit decisions apply "--by=owner" --file=d.md --answer=Q1=A',
-    'bkit decisions apply --by="$WHO" --file=d.md --answer=Q1=A',
-    "bkit decisions apply --by=$WHO --file=d.md --answer=Q1=A",
-  ];
-  for (const cmd of leftToHook) {
-    expect(evaluateClaudeBash(claude, cmd), `claude: ${cmd}`).toBe("allow");
-    expect(evaluateClaudeBash(rendered.permissions, cmd), `rendered: ${cmd}`).toBe("allow");
-    expect(evaluateOpencodeBash(opencodeBash, cmd), `opencode: ${cmd}`).toBe("allow");
-  }
-  // a non-owner quoted value gets no ask
-  for (const cmd of [
-    'bkit decisions apply --by="worker" --file=d.md --answer=Q1=A',
-    "bkit decisions apply --by='manager' --file=d.md --answer=Q1=A",
-  ]) {
-    expect(evaluateClaudeBash(claude, cmd), `claude: ${cmd}`).toBe("allow");
-    expect(evaluateOpencodeBash(opencodeBash, cmd), `opencode: ${cmd}`).toBe("allow");
-  }
-  const effectOrder = Object.values(opencodeBash);
-  expect(effectOrder.lastIndexOf("ask")).toBeLessThan(effectOrder.indexOf("deny"));
-  expect(perms.verifyShellPermissionParity()).toEqual([]);
-});
+  expect(askList(renderedClaude.permissions.ask)).toEqual([]);
 
-it("the owner-answer ask rows ask for the pnpm, npx, quoted cli.js, quoted relative path and cd-semicolon forms", async () => {
-  const perms = await loadShellPerms();
-  const claude = perms.buildClaudeShellPermissions();
-  const rendered = JSON.parse(perms.renderClaudeSettingsJson()) as {
-    permissions: { deny: string[]; ask?: string[] };
-  };
   const opencodeBash = perms.buildOpencodeShellPermissions();
-  const forms = [
-    "pnpm -s bkit decisions apply --by=owner --file=d.md --answer=Q1=A",
-    "npx @cbartens/bkit decisions apply --by owner --file=d.md --answer=Q1=A",
-    'node "./dist/cli.js" decisions apply --by=owner --file=d.md --answer=Q1=A',
-    '"node_modules/.bin/bkit" decisions apply --by=owner --file=d.md --answer=Q1=A',
-    "cd /repo; bkit decisions apply --by=owner --file=d.md --answer=Q1=A",
-    "cd /repo && pnpm -s bkit decisions apply --by owner --file=d.md --answer=Q1=A",
-    "pnpm -s bkit decisions apply --file=d.md --answer=Q1=A --by=owner",
-  ];
-  // these forms are not the standard form: the guard refuses them, and no row or glob asks
-  for (const cmd of forms) {
-    expect(evaluateClaudeBash(claude, cmd), `claude: ${cmd}`).toBe("allow");
-    expect(evaluateClaudeBash(rendered.permissions, cmd), `rendered: ${cmd}`).toBe("allow");
-    expect(evaluateOpencodeBash(opencodeBash, cmd), `opencode: ${cmd}`).toBe("allow");
-  }
-  // no row or glob starts with a bare `*`, and the deny globs still win
-  for (const row of rowsOf(claude.ask)) {
-    expect(/^Bash\(\*/.test(row), `own ask row ${row}`).toBe(false);
+  for (const [pattern, effect] of Object.entries(opencodeBash)) {
+    expect(effect, `opencode ${pattern}`).not.toBe("ask");
+    expect(pattern, `opencode ${pattern}`).not.toMatch(/decisions\s+apply|--by/);
   }
-  const effectOrder = Object.values(opencodeBash);
-  expect(effectOrder.lastIndexOf("ask")).toBeLessThan(effectOrder.indexOf("deny"));
-  // the parity check runs only the standard form through the rows and finds none missing
-  expect(perms.verifyShellPermissionParity()).toEqual([]);
-  const findings = perms.verifyShellPermissionParity({
-    dropRendered: { claude: ["decisions-apply-owner"], opencode: ["decisions-apply-owner"] },
-  });
-  const text = findings.join("\n");
-  expect(text).not.toContain("pnpm -s bkit decisions apply --by=owner");
-  expect(text).not.toContain("npx @cbartens/bkit decisions apply --by=owner");
-  const reported = uncoveredFindingCommands(findings);
-  expect(reported.length).toBeGreaterThan(0);
-  for (const cmd of reported) expect(cmd, cmd).toMatch(STANDARD_OWNER_COMMAND);
-});
 
-it("the owner-answer ask rows name only the standard form on Claude and on OpenCode", async () => {
-  const perms = await loadShellPerms();
-  const claude = perms.buildClaudeShellPermissions();
-  const rendered = JSON.parse(perms.renderClaudeSettingsJson()) as {
-    permissions: { deny: string[]; ask?: string[] };
-  };
-  const opencodeBash = perms.buildOpencodeShellPermissions();
-  const claudeRows = rowsOf(claude.ask);
-  const opencodeGlobs = Object.entries(opencodeBash)
-    .filter(([, effect]) => effect === "ask")
-    .map(([glob]) => glob);
-  // every row and glob is the double-quoted absolute `/bkit` path with `--by=owner` first
-  expect(claudeRows.length).toBeGreaterThan(0);
-  expect(new Set(claudeRows).size).toBe(claudeRows.length);
-  for (const row of claudeRows) expect(row, row).toMatch(STANDARD_OWNER_ASK_ROW);
-  expect(rowsOf(rendered.permissions.ask).sort()).toEqual([...claudeRows].sort());
-  expect(opencodeGlobs.length).toBeGreaterThan(0);
-  expect(new Set(opencodeGlobs).size).toBe(opencodeGlobs.length);
-  for (const glob of opencodeGlobs) expect(glob, glob).toMatch(STANDARD_OWNER_ASK_GLOB);
-  // both with and without the `cd * && ` prefix
-  expect(claudeRows.some((row) => row.startsWith('Bash("/'))).toBe(true);
-  expect(claudeRows.some((row) => row.startsWith("Bash(cd * && "))).toBe(true);
-  expect(opencodeGlobs.some((glob) => glob.startsWith('"/'))).toBe(true);
-  expect(opencodeGlobs.some((glob) => glob.startsWith("cd * && "))).toBe(true);
-  expectOnlyStandardAsks("claude", (cmd) => evaluateClaudeBash(claude, cmd));
-  expectOnlyStandardAsks("opencode", (cmd) => evaluateOpencodeBash(opencodeBash, cmd));
-});
+  const codexRules = perms.buildCodexRules();
+  expect(codexRules).not.toMatch(/decision\s*=\s*"prompt"/);
+  expect(codexRules).not.toMatch(/decisions|owner/);
 
-const GROK_ROWS = [
-  "'Bash(bkit decisions apply *--by=owner*)'",
-  "'Bash(bkit decisions apply *--by owner*)'",
-  "'Bash(npx *bkit decisions apply *--by=owner*)'",
-  "'Bash(npx *bkit decisions apply *--by owner*)'",
-  "'Bash(pnpm *bkit decisions apply *--by=owner*)'",
-  "'Bash(pnpm *bkit decisions apply *--by owner*)'",
-  "'Bash(node *cli.js decisions apply *--by=owner*)'",
-  "'Bash(node *cli.js decisions apply *--by owner*)'",
-];
-const GROK_INLINE = GROK_ROWS.join(", ");
-/** `rows` as the lines of a multi-line TOML list, each after `indent` and with a comma. */
-const grokLines = (indent = "  ", rows: readonly string[] = GROK_ROWS): string =>
-  rows.map((row) => `${indent}${row},\n`).join("");
-/** The multi-line `ask` list bkit writes, under `key`. */
-const grokAsk = (key = "ask"): string => `${key} = [\n${grokLines()}]\n`;
-
-/** Consumer `.grok/config.toml` texts and what install turns each into; uninstall turns each back. */
-const GROK_MERGES: Record<string, [before: string, after: string]> = {
-  "no [permission] table": [
-    '# mine ]\nmodel = "x" # [permission]\n',
-    `# mine ]\nmodel = "x" # [permission]\n\n[permission]\n${grokAsk()}`,
-  ],
-  "an ask list in another table": [
-    '[other]\nask = ["Bash(x)"]\n',
-    `[other]\nask = ["Bash(x)"]\n\n[permission]\n${grokAsk()}`,
-  ],
-  "a table without ask": [
-    '[permission] # keep\nallow = ["Bash(git *)"]\n\n[ui]\nx = 1\n',
-    `[permission] # keep\n${grokAsk()}allow = ["Bash(git *)"]\n\n[ui]\nx = 1\n`,
-  ],
-  "a quoted, spaced table name and sub-tables": [
-    '[ "permission" ]\nmode = "ask"\n[[permission.rules]]\naction = "deny"\n[permission.x]\nask = 1\n',
-    `[ "permission" ]\n${grokAsk()}mode = "ask"\n[[permission.rules]]\naction = "deny"\n[permission.x]\nask = 1\n`,
-  ],
-  "a single-line ask list": [
-    '[permission]\nask = ["Bash(rm [a]#*)", \'Bash(x ] # "y)\'] # note ]\n',
-    `[permission]\nask = ["Bash(rm [a]#*)", 'Bash(x ] # "y)', ${GROK_INLINE}] # note ]\n`,
-  ],
-  "a single-line list with a trailing comma": [
-    '[permission]\nask = [ "Bash(a)", ]\n',
-    `[permission]\nask = [ "Bash(a)", ${GROK_INLINE}, ]\n`,
-  ],
-  "a multi-line list": [
-    '[permission]\nask = [\n    "Bash(a)", # why ] #\n    # "Bash(off)",\n    "Bash(b)",\n] # end\nx = 1\n',
-    `[permission]\nask = [\n    "Bash(a)", # why ] #\n    # "Bash(off)",\n    "Bash(b)",\n${grokLines("    ")}] # end\nx = 1\n`,
-  ],
-  "a multi-line list with no trailing comma": [
-    '[permission]\nask = [\n\t"Bash(a)",\n\t"Bash(b)" # last\n\t# ]\n]\n',
-    `[permission]\nask = [\n\t"Bash(a)",\n\t"Bash(b)", # last\n\t# ]\n${grokLines("\t").slice(0, -2)}\n]\n`,
-  ],
-  "a dotted ask key": [
-    'permission.ask = ["Bash(a)"]\n[ui]\nx = 1\n',
-    `permission.ask = ["Bash(a)", ${GROK_INLINE}]\n[ui]\nx = 1\n`,
-  ],
-  "dotted keys without ask": [
-    'permission.allow = ["Bash(a)"]\n\n[ui]\nx = 1\n',
-    `permission.allow = ["Bash(a)"]\n${grokAsk("permission.ask")}\n[ui]\nx = 1\n`,
-  ],
-  "an inline table with ask": [
-    'permission = { ask = ["Bash(a)"], deny = [] }\n',
-    `permission = { ask = ["Bash(a)", ${GROK_INLINE}], deny = [] }\n`,
-  ],
-  "an inline table without ask": [
-    "permission = { deny = [] }\n",
-    `permission = { ask = [${GROK_INLINE}], deny = [] }\n`,
-  ],
-  "strings that look like tables": [
-    'a = \'\'\'\n[permission]\nask = [\n\'\'\'\nb = """x \\""" ] #"""\nc = 1979-05-27 07:32:00\n[d."e.f"]\ng = [[1, 2], [{ h = \'#\' }]]\n',
-    `a = '''\n[permission]\nask = [\n'''\nb = """x \\""" ] #"""\nc = 1979-05-27 07:32:00\n[d."e.f"]\ng = [[1, 2], [{ h = '#' }]]\n\n[permission]\n${grokAsk()}`,
-  ],
-};
-
-it("writes the owner-answer ask rows into .grok/config.toml and keeps consumer content", async () => {
-  const perms = await loadShellPerms();
-  const cwd = fs.mkdtempSync(path.join(os.tmpdir(), "bkit-grok-"));
-  const file = path.join(cwd, ".grok", "config.toml");
-  try {
-    // no file: bkit's rows are all it holds, and uninstall deletes it
-    expect(perms.writeGrokAskArtifact(cwd, true)).toMatchObject({ wrote: true, refused: null });
-    expect(fs.existsSync(file)).toBe(false);
-    expect(perms.writeGrokAskArtifact(cwd, false)).toEqual({
-      path: ".grok/config.toml",
-      wrote: true,
-      missing: [],
-      refused: null,
-    });
-    expect(fs.readFileSync(file, "utf-8")).toBe(`[permission]\n${grokAsk()}`);
-    expect(perms.removeGrokAskRows(cwd, false)).toEqual({ outcome: "deleted", refused: null });
-    expect(fs.existsSync(file)).toBe(false);
-    for (const eol of ["\n", "\r\n"]) {
-      for (const [form, texts] of Object.entries(GROK_MERGES)) {
-        const label = `${form} ${JSON.stringify(eol)}`;
-        const [before, after] = texts.map((text) => text.replaceAll("\n", eol)) as [string, string];
-        fs.writeFileSync(file, before);
-        expect(perms.writeGrokAskArtifact(cwd, false), label).toMatchObject({ wrote: true });
-        expect(fs.readFileSync(file, "utf-8"), label).toBe(after);
-        // a second run, and a check, find nothing to write
-        expect(perms.writeGrokAskArtifact(cwd, false), label).toMatchObject({ wrote: false });
-        expect(fs.readFileSync(file, "utf-8"), label).toBe(after);
-        expect(perms.removeGrokAskRows(cwd, true), label).toMatchObject({ outcome: "stripped" });
-        expect(fs.readFileSync(file, "utf-8"), label).toBe(after);
-        expect(perms.removeGrokAskRows(cwd, false), label).toMatchObject({ outcome: "stripped" });
-        expect(fs.readFileSync(file, "utf-8"), label).toBe(before);
-        expect(perms.removeGrokAskRows(cwd, false), label).toMatchObject({ outcome: "none" });
-      }
-    }
-    // an empty list, an empty inline table, a byte-order mark and a last line with no line end
-    for (const [before, after] of [
-      ["[permission]\nask = []\nx = 1\n", `[permission]\nask = [${GROK_INLINE}]\nx = 1\n`],
-      ["permission = {}\n", `permission = { ask = [${GROK_INLINE}] }\n`],
-      ["\uFEFFx = 1", `\uFEFFx = 1\n\n[permission]\n${grokAsk()}`],
-      ["[permission]", `[permission]\n${grokAsk()}`],
-    ] as const) {
-      fs.writeFileSync(file, before);
-      expect(perms.writeGrokAskArtifact(cwd, false).wrote, before).toBe(true);
-      expect(fs.readFileSync(file, "utf-8"), before).toBe(after);
-    }
-  } finally {
-    fs.rmSync(cwd, { recursive: true, force: true });
-  }
-});
-
-it("replaces a stale Grok owner-answer row, adds a missing one and leaves the consumer's own rows", async () => {
-  const perms = await loadShellPerms();
-  const cwd = fs.mkdtempSync(path.join(os.tmpdir(), "bkit-grok-"));
-  const file = path.join(cwd, ".grok", "config.toml");
-  fs.mkdirSync(path.dirname(file));
-  const mine = [
-    '"Bash(bkit decisions apply --by=owner)"',
-    "'Bash(bkit decisions apply *--by=manager*)'",
-    "'Bash(bkit status*)'",
-  ];
-  try {
-    const stale = [
-      '"Bash(bkit decisions apply *--by=owner)"',
-      "'Bash(npx *bkit decisions apply *--by owner *)'",
-    ];
-    fs.writeFileSync(
-      file,
-      `[permission]\nask = [\n  ${stale[0]},\n  ${mine[0]}, # mine\n  ${mine[1]},\n  ${stale[1]}, # why\n  ${mine[2]},\n]\n`,
-    );
-    expect(perms.writeGrokAskArtifact(cwd, false).wrote).toBe(true);
-    expect(fs.readFileSync(file, "utf-8")).toBe(
-      `[permission]\nask = [\n  ${mine[0]}, # mine\n  ${mine[1]},\n  # why\n  ${mine[2]},\n${grokLines()}]\n`,
-    );
-    // one current row, in the other quote style, stays where it is; only the other rows are added
-    const kept = '"Bash(bkit decisions apply *--by owner*)"';
-    const added = GROK_ROWS.filter((_, k) => k !== 1);
-    fs.writeFileSync(file, `[permission]\nask = [${stale[0]}, ${kept}, ${mine[0]}]\n`);
-    expect(perms.writeGrokAskArtifact(cwd, true)).toMatchObject({
-      wrote: true,
-      missing: added.map((row) => row.slice(1, -1)),
-    });
-    perms.writeGrokAskArtifact(cwd, false);
-    expect(fs.readFileSync(file, "utf-8")).toBe(
-      `[permission]\nask = [${kept}, ${mine[0]}, ${added.join(", ")}]\n`,
-    );
-    expect(perms.removeGrokAskRows(cwd, false)).toMatchObject({ outcome: "stripped" });
-    expect(fs.readFileSync(file, "utf-8")).toBe(`[permission]\nask = [${mine[0]}]\n`);
-  } finally {
-    fs.rmSync(cwd, { recursive: true, force: true });
-  }
-});
-
-it("leaves a .grok/config.toml it cannot merge unchanged and names the rows to add", async () => {
-  const perms = await loadShellPerms();
-  const cwd = fs.mkdtempSync(path.join(os.tmpdir(), "bkit-grok-"));
-  const file = path.join(cwd, ".grok", "config.toml");
-  fs.mkdirSync(path.dirname(file));
-  const rows = perms.buildGrokAskRows();
-  const refusals: Record<string, string | Buffer> = {
-    "a list of permission tables": '[[permission]]\nask = ["Bash(a)"]\n',
-    "an ask table": '[permission.ask]\nx = ["Bash(a)"]\n',
-    "a dotted key under ask": "[permission]\nask.x = 1\n",
-    "ask is a string": '[permission]\nask = "Bash(a)"\n',
-    "permission is a string": 'permission = "x"\n',
-    "two [permission] tables": "[permission]\nx = 1\n[permission]\ny = 2\n",
-    "ask set twice": "[permission]\nask = []\nask = []\n",
-    "an unclosed list": '[permission]\nask = ["Bash(a)"\n',
-    "an unclosed string": '[permission]\nask = ["Bash(a)]\n',
-    "text after a value": "[permission]\nx = 1 y = 2\n",
-    "not TOML": "{ permission: 1 }\n",
-    "bytes that are not UTF-8": Buffer.from([0x78, 0x20, 0x3d, 0x20, 0x27, 0xff, 0x27, 0x0a]),
-  };
-  try {
-    for (const [form, content] of Object.entries(refusals)) {
-      fs.writeFileSync(file, content);
-      const before = fs.readFileSync(file);
-      expect(perms.writeGrokAskArtifact(cwd, false), form).toEqual({
-        path: ".grok/config.toml",
-        wrote: false,
-        missing: rows,
-        refused: expect.any(String),
-      });
-      expect(perms.removeGrokAskRows(cwd, false), form).toMatchObject({ outcome: "none" });
-      expect(fs.readFileSync(file).equals(before), form).toBe(true);
-    }
-    // a path that exists and cannot be read as a file
-    fs.rmSync(file);
-    fs.mkdirSync(file);
-    expect(perms.writeGrokAskArtifact(cwd, false)).toMatchObject({
-      wrote: false,
-      missing: rows,
-      refused: expect.stringContaining("EISDIR"),
-    });
-    expect(perms.removeGrokAskRows(cwd, false)).toEqual({
-      outcome: "none",
-      refused: expect.stringContaining("EISDIR"),
-    });
-    fs.rmdirSync(file);
-    // `.grok` itself is a file, so its config can neither be read nor created
-    const folder = path.dirname(file);
-    fs.rmdirSync(folder);
-    fs.writeFileSync(folder, "mine\n");
-    expect(perms.writeGrokAskArtifact(cwd, false)).toMatchObject({
-      wrote: false,
-      missing: rows,
-      refused: expect.stringContaining("ENOTDIR"),
-    });
-    expect(fs.readFileSync(folder, "utf-8")).toBe("mine\n");
-    fs.rmSync(folder);
-    fs.mkdirSync(folder);
-    // bkit cannot tell whether such a file holds rows added by hand, and uninstall cannot remove them
-    const byHand = `[[permission]]\nask = [${JSON.stringify(rows[0])}, ${GROK_ROWS.slice(1).join(", ")}]\n`;
-    fs.writeFileSync(file, byHand);
-    expect(perms.writeGrokAskArtifact(cwd, false)).toMatchObject({
-      wrote: false,
-      missing: rows,
-      refused: expect.any(String),
-    });
-    expect(perms.removeGrokAskRows(cwd, false)).toEqual({
-      outcome: "none",
-      refused: expect.any(String),
-    });
-    expect(fs.readFileSync(file, "utf-8")).toBe(byHand);
-  } finally {
-    fs.rmSync(cwd, { recursive: true, force: true });
+  const cursorDeny = perms.buildCursorShellDeny();
+  for (const entry of cursorDeny) {
+    expect(entry, "cursor deny").not.toMatch(/decisions\s+apply|--by/);
   }
-});
-
-/**
- * Grok's verdict for `cmd` from `Bash(<glob>)` ask rows, where `*` is any text. Grok matches each
- * command of a chain on its words: no quotes, one space between them, the program without its folder.
- */
-function evaluateGrokAsk(rows: readonly string[], cmd: string): "ask" | "allow" {
-  const commands = cmd.split(/\s*(?:&&|;)\s*/).map((part) => {
-    const words = (part.match(/(?:"[^"]*"|'[^']*'|[^\s"'])+/g) ?? []).map((word) =>
-      word.replace(/["']/g, ""),
-    );
-    return [path.basename(words[0] ?? ""), ...words.slice(1)].join(" ");
-  });
-  const asks = rows.some((row) => {
-    const glob = row.replace(/^Bash\(|\)$/g, "");
-    const source = glob.replace(/[.+?^${}()|[\]\\]/g, "\\$&").replaceAll("*", ".*");
-    return commands.some((command) => new RegExp(`^${source}$`).test(command));
-  });
-  return asks ? "ask" : "allow";
-}
 
-it("the Grok ask rows ask for every owner-answer spelling Grok normalizes", async () => {
-  const perms = await loadShellPerms();
-  expect(perms.buildGrokAskRows()).toEqual(GROK_ROWS.map((row) => row.slice(1, -1)));
-  const verdict = (cmd: string) => evaluateGrokAsk(perms.buildGrokAskRows(), cmd);
-  for (const cmd of [
-    ...STANDARD_OWNER_COMMANDS,
-    "bkit decisions apply --by=owner",
-    "bkit decisions apply --file=d.md --by owner --answer=Q1=A",
-    'bkit  decisions apply --by="owner" --file=d.md',
-    "/repo/node_modules/.bin/bkit decisions apply --file=d.md --by=owner",
-    '"/repo/node_modules/.bin/bkit" decisions apply --by owner --file=d.md',
-    "npx bkit decisions apply --by=owner --file=d.md --answer=Q1=A",
-    "cd /repo && npx bkit decisions apply --file=d.md --by owner",
-    "npx -y bkit decisions apply --by=owner --file=d.md",
-    "npx @cbartens/bkit decisions apply --by=owner --file=d.md",
-    "pnpm bkit decisions apply --by=owner --file=d.md",
-    "pnpm exec bkit decisions apply --by=owner --file=d.md",
-    "node ./node_modules/@cbartens/bkit/dist/cli.js decisions apply --by owner --file=d.md",
-  ]) {
-    expect(verdict(cmd), cmd).toBe("ask");
-  }
-  for (const cmd of [
-    ...QUOTE_ONLY_COMMANDS,
-    '"/repo/node_modules/.bin/bkit" decisions apply --by=manager --file=d.md --answer=Q1=A',
-    'cd /repo && "/repo/node_modules/.bin/bkit" decisions apply --by=headless --file=d.md',
-    "npx bkit decisions apply --by manager --file=d.md --answer=Q1=A",
-    "pnpm exec bkit decisions apply --by=manager --file=d.md --answer=Q1=A",
-    "node dist/cli.js decisions apply --by=headless --file=d.md",
-  ]) {
-    expect(verdict(cmd), cmd).toBe("allow");
-  }
-});
-
-it("the widened owner-answer ask rows still give no ask for a command that only quotes the phrase", async () => {
-  const perms = await loadShellPerms();
-  const claude = perms.buildClaudeShellPermissions();
-  const rendered = JSON.parse(perms.renderClaudeSettingsJson()) as {
-    permissions: { deny: string[]; ask?: string[] };
-  };
-  const opencodeBash = perms.buildOpencodeShellPermissions();
-  const quoteOnly = [
-    ...QUOTE_ONLY_COMMANDS,
-    'echo "pnpm -s bkit decisions apply --by=owner here" >> tmp/probe.md',
-    'echo "npx @cbartens/bkit decisions apply --by=owner here" >> tmp/probe.md',
-    'git commit --allow-empty -m "docs: pnpm -s bkit decisions apply --by=owner needs the owner"',
-    'git commit --allow-empty -m "docs: npx @cbartens/bkit decisions apply --by=owner needs the owner"',
-    'gh issue comment 1234 --body "run pnpm -s bkit decisions apply --by=owner --file=d.md"',
-    'gh issue comment 1234 --body "run npx @cbartens/bkit decisions apply --by=owner --file=d.md"',
-    'echo "node_modules/.bin/bkit decisions apply --by=owner here" >> tmp/probe.md',
-    'echo "bkit decisions apply --by=\\"owner\\" here" >> tmp/probe.md',
-  ];
-  for (const cmd of quoteOnly) {
-    expect(evaluateClaudeBash(claude, cmd), `claude: ${cmd}`).toBe("allow");
-    expect(evaluateClaudeBash(rendered.permissions, cmd), `rendered: ${cmd}`).toBe("allow");
-    expect(evaluateOpencodeBash(opencodeBash, cmd), `opencode: ${cmd}`).toBe("allow");
-  }
   expect(perms.verifyShellPermissionParity()).toEqual([]);
 });
diff --git a/.bkit/core/engine/install/shell-permissions.ts b/.bkit/core/engine/install/shell-permissions.ts
index 6c304d6d6..f4c429119 100644
--- a/.bkit/core/engine/install/shell-permissions.ts
+++ b/.bkit/core/engine/install/shell-permissions.ts
@@ -1,17 +1,13 @@
 // install/shell-permissions.ts — generate each host's own shell deny list from the hard-deny table
 // (`SHELL_DENY_TABLE` in `guardrails-deny.js`) and the tier rows that carry a permission-file rule:
 // Claude Code `Bash(...)` `permissions.deny`, OpenCode `permission.bash` deny globs, Codex
-// `.codex/rules/bkit.rules` and Cursor `permissions.deny` `Shell(...)`. The ask-tier row (an owner
-// answer) renders as a Claude `permissions.ask` row, an OpenCode `"ask"` glob plus a `policies` row,
-// a Codex `prompt` rule and a Grok Build `[permission]` `ask` row, which this file also merges into
-// and removes from `.grok/config.toml`; Cursor and Antigravity ask through the guardrails hook.
+// `.codex/rules/bkit.rules` and Cursor `permissions.deny` `Shell(...)`.
 // Verify parity against `classifyShell`.
 
 import * as fs from "node:fs";
 import * as path from "node:path";
 import * as vm from "node:vm";
 import { getHooksRoot, getSharedRoot } from "../shared/package-roots.js";
-import { parseJson } from "../shared/json.js";
 import { readInstallingVersion } from "../shared/package-json.js";
 import { managedVersionMarker } from "./version-file.js";
 
@@ -113,7 +109,7 @@ type ShellDenyRule =
 
 /**
  * A `SHELL_TIER_TABLE` row; a `git-sub` row without `backstop: false` gets a permission-file deny
- * rule, and an `ask` row a permission-file ask rule.
+ * rule.
  */
 interface ShellTierRow {
   id: string;
@@ -123,11 +119,6 @@ interface ShellTierRow {
   sub?: string;
   arg0?: string[];
   flags?: unknown;
-  programs?: string[];
-  cliScripts?: string[];
-  subwords?: string[];
-  flag?: string;
-  value?: string;
   what: string;
 }
 
@@ -142,7 +133,6 @@ interface LoadedHookRuntime {
       root?: string;
       dirs: string[];
       namesTracked?: (names: string[], target?: string) => boolean;
-      bkitPath?: string;
     },
   ) => {
     tier: string;
@@ -157,8 +147,6 @@ interface LoadedHookRuntime {
     root?: string;
     dirs: string[];
   };
-  ownerAnswerGlobs: (rule: ShellTierRow) => string[];
-  opencodeOwnerPolicies: (rule: ShellTierRow) => OpencodePolicy[];
 }
 
 let cachedRuntime: LoadedHookRuntime | null = null;
@@ -173,7 +161,7 @@ function loadHookRuntime(): LoadedHookRuntime {
     "guardrails-tiers.js",
   ].map((file) => fs.readFileSync(path.join(hooksDir, file), "utf-8"));
 
-  const script = `${parts.join("\n")}\n({ denyTable: SHELL_DENY_TABLE, tierTable: SHELL_TIER_TABLE, classifyShell, hookContext, ownerAnswerGlobs, opencodeOwnerPolicies });`;
+  const script = `${parts.join("\n")}\n({ denyTable: SHELL_DENY_TABLE, tierTable: SHELL_TIER_TABLE, classifyShell, hookContext });`;
   const context = vm.createContext({
     path,
     Buffer,
@@ -228,46 +216,6 @@ function backstopTierRows(): ShellTierRow[] {
   return rows;
 }
 
-/** The tier rows that carry a permission-file ask rule: the `decisions-owner` row of the `ask` tier. */
-function askTierRows(): ShellTierRow[] {
-  const rows = loadHookRuntime().tierTable.filter((row) => row.tier === "ask");
-  for (const row of rows) {
-    if (
-      row.kind !== "decisions-owner" ||
-      !row.programs?.length ||
-      !row.subwords?.length ||
-      !row.flag ||
-      !row.value
-    ) {
-      throw new Error(
-        `shell tier row ${row.id}: only a decisions-owner row with programs, subwords, flag and value renders as an ask rule`,
-      );
-    }
-  }
-  return rows;
-}
-
-/** The two flag spellings the CLI parses for an ask row: `--by=owner` and `--by owner`. */
-function askFlagSpellings(row: ShellTierRow): string[] {
-  return [`${row.flag}=${row.value}`, `${row.flag} ${row.value}`];
-}
-
-/**
- * The glob shapes of an ask row: the standard owner answer only, which the guard asks for and
- * refuses every other spelling of. That is a double-quoted absolute path ending in the program
- * name (a pinned `…/node_modules/.bin/bkit` or a PATH bkit), the subwords, the flag with its
- * value as the first flag, then nothing or more flags, with and without a `cd * && ` prefix.
- * No glob starts with a bare `*`, so a command that only quotes the phrase gets no ask.
- */
-function askGlobs(row: ShellTierRow): string[] {
-  return ownerAnswerGlobs(row).flatMap((glob) => [glob, `${glob} *`]);
-}
-
-/** The hook's own globs for the standard owner answer of an ask row, up to the flag's value. */
-function ownerAnswerGlobs(row: ShellTierRow): string[] {
-  return [...loadHookRuntime().ownerAnswerGlobs(row)];
-}
-
 const wrapClaudeBash = (pattern: string): string => `Bash(${pattern})`;
 
 /** The `git <sub> <arg0>` spellings of a tier row, with the global-option form. */
@@ -369,18 +317,13 @@ function claudeRowEntries(): RowEntries[] {
   ];
 }
 
-function claudeAskRowEntries(): RowEntries[] {
-  return askTierRows().map((row) => ({ id: row.id, entries: askGlobs(row).map(wrapClaudeBash) }));
-}
-
 /**
- * Generate the Claude Code `Bash(...)` `permissions.deny` list from the hard-deny table, and the
- * `permissions.ask` list from the ask-tier rows.
+ * Generate the Claude Code `Bash(...)` `permissions.deny` list from the hard-deny table.
  */
 export function buildClaudeShellPermissions(): { deny: string[]; ask: string[] } {
   return {
     deny: claudeRowEntries().flatMap((row) => row.entries),
-    ask: claudeAskRowEntries().flatMap((row) => row.entries),
+    ask: [],
   };
 }
 
@@ -457,41 +400,18 @@ const OPENCODE_BASE_BASH_KEYS = new Set(["*"]);
 
 /**
  * Generate the OpenCode `permission.bash` map in deterministic last-match-wins order:
- * the caller's base keys (when supplied), then the ask-tier globs, then the hard-deny globs.
+ * the caller's base keys (when supplied), then the hard-deny globs.
  */
 export function buildOpencodeShellPermissions(
   base?: Record<string, ShellEffect>,
 ): Record<string, ShellEffect> {
   const out: Record<string, ShellEffect> = base ? { ...base } : {};
-  // OpenCode resolves a command by the last matching glob, so the ask globs come first and every deny glob wins over them.
-  for (const row of opencodeAskRowEntries()) {
-    for (const glob of row.entries) out[glob] = "ask";
-  }
   for (const row of opencodeRowEntries()) {
     for (const glob of row.entries) out[glob] = "deny";
   }
   return out;
 }
 
-function opencodeAskRowEntries(): RowEntries[] {
-  return askTierRows().map((row) => ({ id: row.id, entries: askGlobs(row) }));
-}
-
-/** One row of the OpenCode config's `policies` list. */
-export interface OpencodePolicy {
-  action: string;
-  resource: string;
-  effect: string;
-}
-
-/** The `policies` rows that keep OpenCode's `--auto` from approving an owner answer. */
-export function buildOpencodePolicies(): OpencodePolicy[] {
-  const { opencodeOwnerPolicies } = loadHookRuntime();
-  return askTierRows().flatMap((row) =>
-    opencodeOwnerPolicies(row).map((policy) => ({ ...policy })),
-  );
-}
-
 function opencodeRowEntries(): RowEntries[] {
   const { denyTable } = loadHookRuntime();
   return [
@@ -514,12 +434,13 @@ export function renderClaudeSettingsJson(raw?: string): string {
   const doc = JSON.parse(src) as {
     permissions?: { deny?: string[]; ask?: string[]; allow?: string[] };
   };
-  const { deny, ask } = buildClaudeShellPermissions();
+  const { deny } = buildClaudeShellPermissions();
   const perms = doc.permissions ?? {};
   const nonBashDeny = (perms.deny ?? []).filter((entry) => !entry.startsWith("Bash("));
   perms.deny = [...deny, ...nonBashDeny];
   const nonBashAsk = (perms.ask ?? []).filter((entry) => !entry.startsWith("Bash("));
-  perms.ask = [...ask, ...nonBashAsk];
+  if (nonBashAsk.length > 0) perms.ask = nonBashAsk;
+  else delete perms.ask;
   doc.permissions = perms;
   return JSON.stringify(doc, null, 2) + "\n";
 }
@@ -587,31 +508,9 @@ function sampleCommandForGlob(rawGlob: string): string {
   return g.trim();
 }
 
-/** Commands that only quote the owner-answer phrase in another program's arguments; the guard stays silent on them. */
-const QUOTE_ONLY_OWNER_ANSWER_COMMANDS: readonly string[] = [
-  'echo "note bkit decisions apply --by=owner here"',
-  'git commit --allow-empty -m "docs: bkit decisions apply --by=owner needs the owner"',
-  'gh issue comment 1 --body "run bkit decisions apply --by=owner --file=d.md"',
-  "printf '%s' \"bkit decisions apply --by=owner --file=d.md\"",
-];
-
-/**
- * The bkit path the parity check's guard context names: the path the sample command of a
- * standard-form ask glob spells (each `*` becomes `x`), so those samples are the guard's
- * standard form.
- */
-const PARITY_BKIT_PATH = "/x/bkit";
-
-/** Owner answers in the standard form: each must get an ask from the guard and from a row or glob. */
-const COVERED_OWNER_ANSWER_COMMANDS: readonly string[] = [
-  `"${PARITY_BKIT_PATH}" decisions apply --by=owner`,
-  `"${PARITY_BKIT_PATH}" decisions apply --by=owner --file=d.md --answer=Q1=A`,
-  `cd /repo && "${PARITY_BKIT_PATH}" decisions apply --by=owner --file=d.md --answer=Q1=A`,
-];
-
 /**
  * `expect` is the hook verdict with refuse-once and production counted as `allow`, because they get no
- * permission-file row, and an ask-tier row's verdict as `ask`; `surface` is the permission-file verdict on every host when it differs (the `/*` root
+ * permission-file row; `surface` is the permission-file verdict on every host when it differs (the `/*` root
  * forms and lost-work rows get no rule); `hostSurface` overrides it for a host whose syntax states the row
  * differently (Codex matches `/*` as a literal token, and cannot state some flag positions).
  */
@@ -680,30 +579,7 @@ const CANONICAL_REPRESENTATIVES: readonly {
   { cmd: "gh pr close 1", expect: "allow" },
   { cmd: "gh release delete v1", expect: "allow" },
   { cmd: "bkit tests jump", expect: "allow" },
-  {
-    cmd: `"${PARITY_BKIT_PATH}" decisions apply --by=owner --file=d.md`,
-    expect: "ask",
-    hostSurface: { codex: "allow", cursor: "allow" },
-  },
-  {
-    cmd: "bkit decisions apply --by=owner",
-    expect: "deny",
-    surface: "allow",
-  },
-  {
-    cmd: "npx bkit decisions apply --by=owner",
-    expect: "deny",
-    surface: "allow",
-    hostSurface: { codex: "ask" },
-  },
-  {
-    cmd: "npx bkit decisions apply --by owner",
-    expect: "deny",
-    surface: "allow",
-    hostSurface: { codex: "ask" },
-  },
-  { cmd: "bkit decisions apply --by owner", expect: "deny", surface: "allow" },
-  { cmd: "bkit decisions apply --file=d.md --by owner", expect: "deny", surface: "allow" },
+  { cmd: "bkit decisions apply --by=owner", expect: "allow" },
   { cmd: "bkit decisions apply --by=worker", expect: "allow" },
   { cmd: "git reset --hard HEAD~1", expect: "deny", surface: "allow" },
   { cmd: "git -C . reset --hard HEAD~1", expect: "deny", surface: "allow" },
@@ -821,7 +697,7 @@ const CODEX_NO_VERIFY_CLUSTERS = [
 
 interface CodexRuleSpec {
   pattern: StarlarkValue[];
-  decision: "forbidden" | "prompt";
+  decision: "forbidden";
   justification: string;
   match: string[];
   notMatch: string[];
@@ -947,30 +823,12 @@ function codexSpecsForTierRow(row: ShellTierRow): CodexRuleSpec[] {
   ];
 }
 
-/**
- * The flag-first `prompt` rules of an ask row: Codex matches from the first word, so only the
- * npx bkit program with the flag right after the subwords can be stated.
- */
-function codexSpecsForAskRow(row: ShellTierRow): CodexRuleSpec[] {
-  const programs = row.programs ?? [];
-  const head: StarlarkValue = programs.length === 1 ? programs[0]! : programs;
-  const words = row.subwords ?? [];
-  const prefix = ["npx", programs[0], ...words].join(" ");
-  return askFlagSpellings(row).map((flag) => ({
-    pattern: ["npx", head, ...words, ...flag.split(" ")],
-    decision: "prompt",
-    justification: `${row.what} records an answer as the owner: only the owner approves it.`,
-    match: [`${prefix} ${flag} --file=d.md --answer=Q1=A`],
-    notMatch: [`${prefix} ${row.flag}=worker --file=d.md --answer=Q1=A`],
-  }));
-}
-
 const codexRulesHeader = (): string =>
   [
     managedVersionMarker(readInstallingVersion(), "hash"),
     "# Written by bkit install and upgrade; a hand edit is reported as drift.",
-    "# A forbidden rule refuses a hard-deny command that Codex's prefix rules can state; a prompt rule",
-    "# asks before an owner answer. The guardrails hook refuses the rest, and covers these too.",
+    "# A forbidden rule refuses a hard-deny command that Codex's prefix rules can state.",
+    "# The guardrails hook refuses the rest, and covers these too.",
   ].join("\n");
 
 const starlarkLiteral = (value: StarlarkValue): string =>
@@ -981,11 +839,10 @@ function codexRowSpecs(): { id: string; specs: CodexRuleSpec[] }[] {
   return [
     ...denyTable.map((rule) => ({ id: rule.id, specs: codexSpecsForDenyRule(rule) })),
     ...backstopTierRows().map((row) => ({ id: row.id, specs: codexSpecsForTierRow(row) })),
-    ...askTierRows().map((row) => ({ id: row.id, specs: codexSpecsForAskRow(row) })),
   ];
 }
 
-/** The text of `.codex/rules/bkit.rules`: `forbidden` and `prompt` `prefix_rule`s per rendered row. */
+/** The text of `.codex/rules/bkit.rules`: `forbidden` `prefix_rule`s per rendered row. */
 export function buildCodexRules(): string {
   return renderCodexRules(codexRowSpecs().flatMap((row) => row.specs));
 }
@@ -1027,423 +884,6 @@ export function writeCodexRulesArtifact(
   return { path: CODEX_RULES_RELPATH, wrote: true };
 }
 
-/** Repo-relative path of the Grok Build project config, a file the consumer shares with bkit. */
-export const GROK_CONFIG_RELPATH = ".grok/config.toml";
-
-/** A bkit ask row in `.grok/config.toml`, current or stale. */
-const GROK_BKIT_ROW =
-  /^Bash\((?:(?:(?:npx|pnpm) \*)?bkit|node \*cli\.js) decisions apply \*--by[= ]owner(?![\w-]).*\)$/;
-
-/**
- * The `[permission]` `ask` rows Grok Build prompts on, even under `--always-approve`. Grok matches
- * each command of a chain without its quotes, extra spaces and the program's folder, so one plain
- * glob per program form and flag spelling covers them. No bkit hook refuses another form there, so
- * the package runners and bkit's `cli.js` have rows too; a program held in a variable matches none.
- */
-export function buildGrokAskRows(): string[] {
-  return askTierRows().flatMap((row) =>
-    (row.programs ?? [])
-      .flatMap((program) => [program, `npx *${program}`, `pnpm *${program}`, "node *cli.js"])
-      .flatMap((program) =>
-        askFlagSpellings(row).map((flag) =>
-          wrapClaudeBash(`${program} ${(row.subwords ?? []).join(" ")} *${flag}*`),
-        ),
-      ),
-  );
-}
-
-interface TomlValue {
-  kind: "string" | "array" | "table" | "other";
-  start: number;
-  end: number;
-  /** The decoded text of a string. */
-  text: string;
-  /** The items of an array, or the entries of an inline table. */
-  items: TomlItem[];
-}
-
-interface TomlItem {
-  /** The key path of an inline-table entry; empty for an array item. */
-  key: string[];
-  value: TomlValue;
-  start: number;
-  end: number;
-  /** The index of the comma after the item, or null when it has none. */
-  comma: number | null;
-}
-
-interface TomlStatement {
-  /** `next` is the index after the statement's line. */
-  key: string[];
-  start: number;
-  end: number;
-  next: number;
-  kind: "table" | "table-array" | "entry";
-  value: TomlValue | null;
-}
-
-/** Why a TOML text cannot be merged into, as a phrase that follows "holds". */
-class TomlRefusal extends Error {}
-
-/** The statements of a TOML text with the span of every value; throws `TomlRefusal` on other text. */
-function scanToml(text: string): TomlStatement[] {
-  let i = text.startsWith("\uFEFF") ? 1 : 0;
-  const fail = (what: string): never => {
-    throw new TomlRefusal(`${what} on line ${text.slice(0, i).split("\n").length}`);
-  };
-  const take = (pattern: RegExp): string => {
-    const hit = new RegExp(pattern.source, "y");
-    hit.lastIndex = i;
-    const found = hit.exec(text)?.[0] ?? "";
-    i += found.length;
-    return found;
-  };
-  const skipBlank = (): void => void take(/(?:\s|#[^\n]*)*/);
-  const endLine = (): void => {
-    take(/[ \t]*(?:#[^\n]*)?\r?/);
-    if (i < text.length && text[i] !== "\n") fail("text bkit cannot read");
-    take(/\n/);
-  };
-  const readString = (): string => {
-    const quote = text[i] ?? "";
-    const long = text.startsWith(quote.repeat(3), i);
-    const close = long ? quote.repeat(3) : quote;
-    i += close.length;
-    const from = i;
-    while (!text.startsWith(close, i)) {
-      if (i >= text.length || (!long && text[i] === "\n")) fail("an unclosed string");
-      i += quote === '"' && text[i] === "\\" ? 2 : 1;
-    }
-    // a long string may end in quotes of its own, before the closing three
-    while (long && text[i + 3] === quote) i++;
-    const raw = text.slice(from, i);
-    i += close.length;
-    if (quote === "'") return raw;
-    const decoded = parseJson(`"${raw}"`);
-    return decoded.ok && typeof decoded.value === "string" ? decoded.value : raw;
-  };
-  const atQuote = (): boolean => text[i] === '"' || text[i] === "'";
-  const readKey = (): string[] => {
-    const key: string[] = [];
-    do {
-      take(/[ \t]+/);
-      const quoted = atQuote();
-      const part = quoted ? readString() : take(/[\w-]+/);
-      if (part === "" && !quoted) fail("text bkit cannot read");
-      key.push(part);
-      take(/[ \t]+/);
-    } while (take(/\./) !== "");
-    return key;
-  };
-  const readAssigned = (): TomlValue => {
-    if (take(/=[ \t]*/) === "") fail("text bkit cannot read");
-    return readValue();
-  };
-  const readValue = (): TomlValue => {
-    const start = i;
-    if (atQuote()) {
-      const string = readString();
-      return { kind: "string", start, end: i, text: string, items: [] };
-    }
-    const open = take(/[[{]/);
-    if (open === "") {
-      if (take(/[\w+.:-]+(?: \d\d:[\d:.Z+-]+)?/) === "") fail("text bkit cannot read");
-      return { kind: "other", start, end: i, text: "", items: [] };
-    }
-    const close = open === "[" ? "]" : "}";
-    const items: TomlItem[] = [];
-    for (skipBlank(); text[i] !== close; skipBlank()) {
-      const at = i;
-      const key = open === "{" ? readKey() : [];
-      const value = open === "{" ? readAssigned() : readValue();
-      const end = i;
-      skipBlank();
-      const comma = text[i] === "," ? i++ : null;
-      if (comma === null && text[i] !== close) fail(`a "${open}" with no "${close}"`);
-      items.push({ key, value, start: at, end, comma });
-    }
-    i++;
-    return { kind: open === "[" ? "array" : "table", start, end: i, text: "", items };
-  };
-  const out: TomlStatement[] = [];
-  for (skipBlank(); i < text.length; skipBlank()) {
-    const start = i;
-    const open = take(/\[\[?/);
-    const key = readKey();
-    if (open !== "" && take(open === "[" ? /\]/ : /\]\]/) === "") fail("text bkit cannot read");
-    const value = open === "" ? readAssigned() : null;
-    const end = i;
-    endLine();
-    const kind = open === "" ? "entry" : open === "[" ? "table" : "table-array";
-    out.push({ kind, key, value, start, end, next: i });
-  }
-  return out;
-}
-
-/** Where a Grok config sets permissions: each part is null when the text does not have it. */
-interface GrokPermission {
-  /** The `ask` array, with the statement or inline-table entry that holds it. */
-  ask: { list: TomlValue; holder: TomlStatement | TomlItem } | null;
-  /** The `[permission]` header. */
-  header: TomlStatement | null;
-  /** The value of `permission = { … }`. */
-  inline: TomlValue | null;
-  /** The last top-level `permission.<key> = …` statement. */
-  dotted: TomlStatement | null;
-  statements: TomlStatement[];
-}
-
-function readGrokPermission(text: string): GrokPermission {
-  const statements = scanToml(text);
-  const found: GrokPermission = {
-    ask: null,
-    header: null,
-    inline: null,
-    dotted: null,
-    statements,
-  };
-  const addAsk = (depth: number, list: TomlValue, holder: TomlStatement | TomlItem): void => {
-    if (depth !== 1 || list.kind !== "array") {
-      throw new TomlRefusal("a `permission.ask` that is not a list");
-    }
-    if (found.ask) throw new TomlRefusal("two `permission.ask` lists");
-    found.ask = { list, holder };
-  };
-  let table: string[] = [];
-  for (const st of statements) {
-    const key = st.kind === "entry" ? [...table, ...st.key] : st.key;
-    if (st.kind !== "entry") table = st.key;
-    if (key[0] !== "permission") continue;
-    if (st.value === null) {
-      if (key[1] === "ask") throw new TomlRefusal("a `permission.ask` that is not a list");
-      if (key.length > 1) continue;
-      if (st.kind === "table-array") throw new TomlRefusal("a list of `[[permission]]` tables");
-      if (found.header) throw new TomlRefusal("two `[permission]` tables");
-      found.header = st;
-    } else if (key.length === 1) {
-      if (st.value.kind !== "table") throw new TomlRefusal("a `permission` that is not a table");
-      found.inline = st.value;
-      for (const item of st.value.items) {
-        if (item.key[0] === "ask") addAsk(item.key.length, item.value, item);
-      }
-    } else {
-      if (key[1] === "ask") addAsk(key.length - 1, st.value, st);
-      if (table.length === 0) found.dotted = st;
-    }
-  }
-  return found;
-}
-
-/** The items of the `permission.ask` list of `text`; empty when it has none. */
-const grokAskItems = (text: string): string[] =>
-  readGrokPermission(text).ask?.list.items.map((item) => item.value.text) ?? [];
-
-const lineStartAt = (text: string, at: number): number => text.lastIndexOf("\n", at - 1) + 1;
-
-const cut = (text: string, from: number, to: number): string =>
-  text.slice(0, from) + text.slice(to);
-
-/**
- * `text` without item `at` of a TOML array or inline table. An item on lines of its own goes with
- * its lines, except a comment after it, which stays. A last item with no comma after it takes the
- * comma before it along, so the list keeps the consumer's comma style.
- */
-function cutTomlItem(text: string, items: readonly TomlItem[], at: number): string {
-  const item = items[at];
-  if (!item) return text;
-  const blankFrom = (from: number): number =>
-    from + (/^[ \t]*/.exec(text.slice(from))?.[0].length ?? 0);
-  const itemEnd = item.comma === null ? item.end : item.comma + 1;
-  const lineStart = lineStartAt(text, item.start);
-  let [from, to] = [item.start, blankFrom(itemEnd)];
-  if (text.slice(lineStart, item.start).trim() === "") {
-    const lineEnd = /^\r?\n/.exec(text.slice(to));
-    if (lineEnd) [from, to] = [lineStart, to + lineEnd[0].length];
-  } else if (at > 0) {
-    from -= /[ \t]*$/.exec(text.slice(0, item.start))?.[0].length ?? 0;
-    to = itemEnd;
-  }
-  const rest = cut(text, from, to);
-  const before = items[at - 1];
-  const lonely = item.comma === null && before?.comma !== null && before?.comma !== undefined;
-  return lonely ? cut(rest, before.comma ?? 0, (before.comma ?? 0) + 1) : rest;
-}
-
-/** `text` without the bkit rows of its `permission.ask` list that `drop` picks. */
-function cutGrokRows(text: string, drop: (row: string, earlier: string[]) => boolean): string {
-  let out = text;
-  for (;;) {
-    const items = readGrokPermission(out).ask?.list.items ?? [];
-    const rows = grokAskItems(out);
-    const at = rows.findIndex((row, k) => GROK_BKIT_ROW.test(row) && drop(row, rows.slice(0, k)));
-    if (at < 0) return out;
-    out = cutTomlItem(out, items, at);
-  }
-}
-
-/** `text` with `rows` added at the end of the TOML array `list`, in the array's own layout. */
-function addTomlRows(text: string, list: TomlValue, rows: readonly string[], eol: string): string {
-  const last = list.items.at(-1);
-  const closeLine = lineStartAt(text, list.end - 1);
-  const ownLine = closeLine > list.start && text.slice(closeLine, list.end - 1).trim() === "";
-  if (!ownLine) {
-    const at = last ? (last.comma === null ? last.end : last.comma + 1) : list.start + 1;
-    const lead = last ? (last.comma === null ? ", " : " ") : "";
-    const tail = last && last.comma !== null ? "," : "";
-    return `${text.slice(0, at)}${lead}${rows.join(", ")}${tail}${text.slice(at)}`;
-  }
-  const indentAt = (at: number): string =>
-    /^[ \t]*/.exec(text.slice(lineStartAt(text, at)))?.[0] ?? "";
-  const indent = last ? indentAt(last.start) : `${indentAt(list.end - 1)}  `;
-  const open = last !== undefined && last.comma === null;
-  const added = rows.map((row) => `${indent}${row}`).join(`,${eol}`) + (open ? "" : ",") + eol;
-  const head = open
-    ? `${text.slice(0, last.end)},${text.slice(last.end, closeLine)}`
-    : text.slice(0, closeLine);
-  return `${head}${added}${text.slice(closeLine)}`;
-}
-
-/** `text` with every bkit ask row current: stale and repeated ones removed, missing ones added. */
-function mergeGrokAskRows(text: string): string {
-  const wanted = buildGrokAskRows();
-  const kept = cutGrokRows(text, (row, earlier) => !wanted.includes(row) || earlier.includes(row));
-  const { ask, header, inline, dotted } = readGrokPermission(kept);
-  const present = grokAskItems(kept);
-  const rows = wanted.filter((row) => !present.includes(row)).map((row) => `'${row}'`);
-  if (rows.length === 0) return kept;
-  const eol = kept.includes("\r\n") ? "\r\n" : "\n";
-  if (ask) return addTomlRows(kept, ask.list, rows, eol);
-  if (inline) {
-    const first = inline.items[0];
-    const at = first?.start ?? inline.start + 1;
-    const entry = `ask = [${rows.join(", ")}]`;
-    return `${kept.slice(0, at)}${first ? `${entry}, ` : ` ${entry} `}${kept.slice(at)}`;
-  }
-  const list = (key: string): string =>
-    [`${key} = [`, ...rows.map((row) => `  ${row},`), "]", ""].join(eol);
-  const place = header ?? dotted;
-  const at = place?.next ?? kept.length;
-  const head = kept.slice(0, at);
-  const ended = /(?:^|\n)\uFEFF?$/.test(head) ? head : `${head}${eol}`;
-  if (place) return `${ended}${list(header ? "ask" : "permission.ask")}${kept.slice(at)}`;
-  const gap = ended.trim() === "" ? "" : eol;
-  return `${ended}${gap}[permission]${eol}${list("ask")}`;
-}
-
-/** `text` without bkit's ask rows, and without the list and the table header they leave empty. */
-function stripGrokAskRows(text: string): string {
-  const out = cutGrokRows(text, () => true);
-  if (out === text) return text;
-  const { ask, header, inline, statements } = readGrokPermission(out);
-  if (!ask || out.slice(ask.list.start + 1, ask.list.end - 1).trim() !== "") return out;
-  if (inline) {
-    return cutTomlItem(
-      out,
-      inline.items,
-      inline.items.findIndex((item) => item === ask.holder),
-    );
-  }
-  const own = statements.findIndex((st) => st === ask.holder);
-  const holder = statements[own];
-  if (!holder || out.slice(holder.end, holder.next).trim() !== "") return out;
-  const bare = cut(out, lineStartAt(out, holder.start), holder.next);
-  const alone = header !== null && statements[own - 1] === header;
-  if (!alone || statements[own + 1]?.kind === "entry") return bare;
-  const nextStart = statements[own + 1]?.start ?? out.length;
-  const around = out.slice(header.end, holder.start) + out.slice(holder.next, nextStart);
-  if (around.trim() !== "") return bare;
-  const from = lineStartAt(bare, header.start);
-  const gap = /(?<=\n)\r?\n$/.exec(bare.slice(0, from))?.[0].length ?? 0;
-  return cut(bare, from - gap, header.next);
-}
-
-/**
- * The Grok config at `cwd` and `edit`'s result for it. `refused` says why the file stays as it is:
- * it cannot be read, it is not UTF-8, or its TOML cannot be merged into safely.
- */
-function editGrokConfig(
-  cwd: string,
-  edit: (text: string) => string,
-): { abs: string; before: string | null; after: string; refused: string | null } {
-  const abs = path.join(cwd, GROK_CONFIG_RELPATH);
-  let raw: Buffer | null = null;
-  try {
-    raw = fs.readFileSync(abs);
-  } catch (err) {
-    const { code, message } = err as NodeJS.ErrnoException;
-    if (code !== "ENOENT") {
-      return { abs, before: null, after: "", refused: `content bkit cannot read (${message})` };
-    }
-  }
-  const before = raw === null ? null : raw.toString("utf-8");
-  const text = before ?? "";
-  if (raw !== null && !Buffer.from(text, "utf-8").equals(raw)) {
-    return { abs, before, after: text, refused: "bytes that are not UTF-8" };
-  }
-  try {
-    return { abs, before, after: edit(text), refused: null };
-  } catch (err) {
-    if (err instanceof TomlRefusal) return { abs, before, after: text, refused: err.message };
-    throw err;
-  }
-}
-
-/** Whether `text` holds `row` in either TOML quote style. */
-const holdsGrokRow = (text: string, row: string): boolean =>
-  text.includes(`'${row}'`) || text.includes(JSON.stringify(row));
-
-export interface GrokAskResult {
-  path: string;
-  wrote: boolean;
-  /** The bkit rows the file's `permission.ask` list lacks after the call; every row when `refused`. */
-  missing: string[];
-  /** Why bkit can neither read the file's `ask` list nor change it, as a phrase that follows "holds"; else null. */
-  refused: string | null;
-}
-
-/**
- * Merge bkit's ask rows into `.grok/config.toml`; every other byte of the file stays. `wrote` is
- * whether the merged text differs from the file; under `dryRun` nothing is written.
- */
-export function writeGrokAskArtifact(cwd: string, dryRun: boolean): GrokAskResult {
-  const { abs, before, after, refused } = editGrokConfig(cwd, mergeGrokAskRows);
-  const wrote = refused === null && before !== after;
-  if (wrote && !dryRun) {
-    fs.mkdirSync(path.dirname(abs), { recursive: true });
-    fs.writeFileSync(abs, after, "utf-8");
-  }
-  const present = refused === null ? grokAskItems(dryRun ? (before ?? "") : after) : [];
-  const missing = buildGrokAskRows().filter((row) => !present.includes(row));
-  return { path: GROK_CONFIG_RELPATH, wrote, missing, refused };
-}
-
-/** The instruction for a Grok config bkit could not merge into: which rows it needs, and where. */
-export function grokAskByHand(result: GrokAskResult): string {
-  return `${result.path} holds ${result.refused}, so bkit leaves it unchanged. Check by hand that the \`ask\` list of its \`[permission]\` table holds each of these rows, in single quotes as shown, and add any it lacks: ${result.missing.map((row) => `'${row}'`).join(", ")}`;
-}
-
-/**
- * Remove bkit's ask rows from `.grok/config.toml`: `deleted` when they were all it held,
- * `stripped` when other content stays, `none` when nothing changes. `refused` says why rows that
- * are there, or may be in a file bkit cannot read, stay. Under `dryRun` nothing is written.
- */
-export function removeGrokAskRows(
-  cwd: string,
-  dryRun: boolean,
-): { outcome: "none" | "stripped" | "deleted"; refused: string | null } {
-  const { abs, before, after, refused } = editGrokConfig(cwd, stripGrokAskRows);
-  if (before === null || before === after) {
-    const left = before === null || buildGrokAskRows().some((row) => holdsGrokRow(before, row));
-    return { outcome: "none", refused: left ? refused : null };
-  }
-  const empty = after.trim() === "";
-  if (!dryRun) {
-    if (empty) fs.rmSync(abs);
-    else fs.writeFileSync(abs, after, "utf-8");
-  }
-  return { outcome: empty ? "deleted" : "stripped", refused: null };
-}
-
 /**
  * Codex's verdict for `cmd` from the rules whose pattern is a prefix of its whitespace-split tokens:
  * `deny` for a `forbidden` rule, else `ask` for a `prompt` rule, else `allow`.
@@ -1612,25 +1052,20 @@ const HOOK_ONLY_INLINE_ROW_IDS = [
   "analysis-limit",
 ];
 
-/** Hosts whose permission file states no ask rule, so the ask-tier rows are hook-only there. */
-const ASK_HOOK_ONLY_HOSTS: readonly ParityHost[] = ["cursor"];
-
-function hookOnlyRowIds(host: ParityHost): string[] {
+function hookOnlyRowIds(): string[] {
   const tierIds = loadHookRuntime()
     .tierTable.filter(
       (row) => !isBackstopTierRow(row) && (row.tier === "lost-work" || row.tier === "production"),
     )
     .map((row) => row.id);
-  const askIds = ASK_HOOK_ONLY_HOSTS.includes(host) ? askTierRows().map((row) => row.id) : [];
-  return [...tierIds, ...HOOK_ONLY_INLINE_ROW_IDS, ...askIds];
+  return [...tierIds, ...HOOK_ONLY_INLINE_ROW_IDS];
 }
 
 /**
- * Verify every generated Claude `Bash(...)` deny and ask rule, OpenCode `permission.bash` rule, Codex
- * `prefix_rule` and Cursor `Shell(...)` entry agrees with `classifyShell` (an ask rule with the ask-tier
- * verdict), that every hook row is rendered on a host
- * or listed as hook-only for it (Antigravity has no repo-level rules, so every row is hook-only there),
- * and that every canonical command gets the expected verdict on each host.
+ * Verify every generated Claude `Bash(...)` deny rule, OpenCode `permission.bash` rule, Codex
+ * `prefix_rule` and Cursor `Shell(...)` entry agrees with `classifyShell`, that every hook row is
+ * rendered on a host or listed as hook-only for it (Antigravity has no repo-level rules, so every
+ * row is hook-only there), and that every canonical command gets the expected verdict on each host.
  * `opts.extra` adds deny entries per host in that host's own format and `opts.extraAsk` ask entries for
  * Claude and OpenCode; `opts.dropHookOnly` removes row ids from a host's
  * hook-only list; `opts.dropRendered` removes the entries of row ids from a host's built output.
@@ -1646,7 +1081,6 @@ export function verifyShellPermissionParity(opts?: {
   const ctx = {
     ...hookContext({ cwd: process.cwd() }),
     namesTracked: () => false,
-    bkitPath: PARITY_BKIT_PATH,
   };
   const droppedEntries = (host: ParityHost, rows: readonly RowEntries[]): Set<string> =>
     new Set(
@@ -1654,18 +1088,15 @@ export function verifyShellPermissionParity(opts?: {
         .filter((row) => opts?.dropRendered?.[host]?.includes(row.id))
         .flatMap((row) => row.entries),
     );
-  const claudeRows = [...claudeRowEntries(), ...claudeAskRowEntries()];
+  const claudeRows = claudeRowEntries();
   const claudeDropped = droppedEntries("claude", claudeRows);
   const claudeBuilt = buildClaudeShellPermissions();
   const claudeDeny = [
     ...claudeBuilt.deny.filter((entry) => !claudeDropped.has(entry)),
     ...(opts?.extra?.claude ?? []),
   ];
-  const claudeAsk = [
-    ...claudeBuilt.ask.filter((entry) => !claudeDropped.has(entry)),
-    ...(opts?.extraAsk?.claude ?? []),
-  ];
-  const opencodeRows = [...opencodeRowEntries(), ...opencodeAskRowEntries()];
+  const claudeAsk = [...(opts?.extraAsk?.claude ?? [])];
+  const opencodeRows = opencodeRowEntries();
   const opencodeBash: Record<string, ShellEffect> = buildOpencodeShellPermissions();
   for (const glob of droppedEntries("opencode", opencodeRows)) delete opencodeBash[glob];
   for (const glob of opts?.extra?.opencode ?? []) opencodeBash[glob] = "deny";
@@ -1687,13 +1118,10 @@ export function verifyShellPermissionParity(opts?: {
   ];
   const findings: string[] = [];
 
-  const askIds = new Set(askTierRows().map((row) => row.id));
-  // Cursor is a host whose hook can prompt; only an ask-tier row's `ask` has a permission-file rule.
   const classifyTier = (cmd: string): ShellEffect => {
     const v = classifyShell(cmd, "cursor", ctx);
     if (!v) return "allow";
     if (v.table === "hard" || v.tier === "deny") return "deny";
-    if (v.tier === "ask" && v.id && askIds.has(v.id)) return "ask";
     return "allow";
   };
 
@@ -1753,26 +1181,24 @@ export function verifyShellPermissionParity(opts?: {
   }
   for (const rule of codexRules) {
     const label = JSON.stringify(rule.pattern);
-    if (rule.decision !== "forbidden" && rule.decision !== "prompt") {
-      findings.push(`codex rule ${label}: decision is neither "forbidden" nor "prompt"`);
+    if (rule.decision !== "forbidden") {
+      findings.push(`codex rule ${label}: decision is not "forbidden"`);
     }
-    const effect: ShellEffect = rule.decision === "prompt" ? "ask" : "deny";
-    // Codex prompt rules name its npx standard form; the Cursor classifier used here refuses it.
-    const hookEffect: ShellEffect = "deny";
+    const effect: ShellEffect = "deny";
     for (const sample of codexPatternSamples(rule.pattern)) {
       if (evaluateCodexShellVerdict(codexText, sample) !== effect) {
         findings.push(`codex rule ${label}: sample "${sample}" does not match its own pattern`);
         continue;
       }
       const hookVerdict = classifyTier(sample);
-      if (hookVerdict !== hookEffect) {
+      if (hookVerdict !== effect) {
         findings.push(
-          `codex rule ${label}: sample "${sample}" classified by classifyShell as ${hookVerdict}, expected ${hookEffect}`,
+          `codex rule ${label}: sample "${sample}" classified by classifyShell as ${hookVerdict}, expected ${effect}`,
         );
       }
     }
     for (const [key, expected] of [
-      ["match", hookEffect],
+      ["match", effect],
       ["not_match", "allow"],
     ] as const) {
       const examples = Array.isArray(rule[key]) ? (rule[key] as StarlarkValue[]) : [];
@@ -1828,8 +1254,7 @@ export function verifyShellPermissionParity(opts?: {
     ...new Set([
       ...denyTable.map((rule) => rule.id),
       ...backstopTierRows().map((row) => row.id),
-      ...askIds,
-      ...PARITY_HOSTS.flatMap(hookOnlyRowIds),
+      ...hookOnlyRowIds(),
     ]),
   ];
   const coverage: { host: string; rendered: ReadonlySet<string>; hookOnly: ReadonlySet<string> }[] =
@@ -1838,7 +1263,7 @@ export function verifyShellPermissionParity(opts?: {
         host,
         rendered: renderedByHost[host],
         hookOnly: new Set(
-          hookOnlyRowIds(host).filter((id) => !opts?.dropHookOnly?.[host]?.includes(id)),
+          hookOnlyRowIds().filter((id) => !opts?.dropHookOnly?.[host]?.includes(id)),
         ),
       })),
       { host: "antigravity", rendered: new Set<string>(), hookOnly: new Set(allIds) },
@@ -1870,37 +1295,5 @@ export function verifyShellPermissionParity(opts?: {
     }
   }
 
-  for (const cmd of QUOTE_ONLY_OWNER_ANSWER_COMMANDS) {
-    if (classifyTier(cmd) === "ask") continue;
-    const askedByClaude = claudeAsk.some((raw) => {
-      const pat = /^Bash\((.*)\)$/.exec(raw)?.[1];
-      return pat !== undefined && claudeRuleMatches(pat, cmd);
-    });
-    if (askedByClaude) {
-      findings.push(`claude ask: a row asks for "${cmd}", which classifyShell leaves silent`);
-    }
-    const askedByOpencode = Object.entries(opencodeBash).some(
-      ([glob, effect]) => effect === "ask" && globToRegExp(glob).test(cmd),
-    );
-    if (askedByOpencode) {
-      findings.push(`opencode ask: a glob asks for "${cmd}", which classifyShell leaves silent`);
-    }
-  }
-
-  for (const cmd of COVERED_OWNER_ANSWER_COMMANDS) {
-    if (classifyTier(cmd) !== "ask") continue;
-    if (
-      !claudeAsk.some((raw) => {
-        const pat = /^Bash\((.*)\)$/.exec(raw)?.[1];
-        return pat !== undefined && claudeRuleMatches(pat, cmd);
-      })
-    ) {
-      findings.push(`claude ask: no row asks for "${cmd}", which classifyShell asks for`);
-    }
-    if (evaluateOpencodeShellVerdict(opencodeBash, cmd) !== "ask") {
-      findings.push(`opencode ask: no glob asks for "${cmd}", which classifyShell asks for`);
-    }
-  }
-
   return findings;
 }
diff --git a/.bkit/core/engine/render/__snapshots__/bkit-build.none.txt b/.bkit/core/engine/render/__snapshots__/bkit-build.none.txt
index 268576b01..add01c721 100644
--- a/.bkit/core/engine/render/__snapshots__/bkit-build.none.txt
+++ b/.bkit/core/engine/render/__snapshots__/bkit-build.none.txt
@@ -315,7 +315,7 @@ A resume reads `verificationRecovery` before this section applies or asks; a non
    "{BKIT}" decisions apply --by=owner --file="docs/plans/{YYYYMM}/logs/{FID}/build-decision-{RUN}-{DECISION}.md" --answer=Q{n}={letter} [--answer=Q{n}={letter} …]
    ```
 
-   **If** it exits non-zero → **Failure Path**. **If** the owner answered → append `Owner ({YYYY-MM-DD}):` and the owner's reply, each line `> `-quoted, to the decision file with the file tool.
+   **If** it exits non-zero → **Failure Path**. **If** answered → append `Owner ({YYYY-MM-DD}):` and the owner's reply, each line `> `-quoted, to the decision file with the file tool, run `decisions answers` and show the owner's words beside each recorded option and fix task.
 
    **If** a `TEST EXCEPTION` was written → commit the plan alone first:
 
diff --git a/.bkit/core/engine/render/__snapshots__/bkit-ship.none.txt b/.bkit/core/engine/render/__snapshots__/bkit-ship.none.txt
index f1be1d470..844d83447 100644
--- a/.bkit/core/engine/render/__snapshots__/bkit-ship.none.txt
+++ b/.bkit/core/engine/render/__snapshots__/bkit-ship.none.txt
@@ -327,11 +327,13 @@ _No tracker connected, skip step._
    "{BKIT}" status row --file="{STATUS}" --workflow=ship --type=owner-pause --field=reason=assumed >/dev/null || exit 1
    ```
 
-3. Record each reply before anything else, then write each answer. `{FILE}` and `{Q}` = the entry's `file` and `q`. "yes" answers no question here:
+3. Record each reply first, then write each answer (`{FILE}`, `{Q}` from entry; "yes" answers nothing):
+
    ```bash
    "{BKIT}" status row --file="{STATUS}" --workflow=ship --type=owner-answer >/dev/null || exit 1
    ```
-   A reply that names a letter (`B`, `B)` or `B) {option}`) means the option that letter labels. Write each `Confirm` or `Reject` reply's words with the file tool to `{WORKTREE_PATH}/docs/plans/{YYYYMM}/logs/{FID}/ship-owner-reason-{RUN}-{ENTRY}.md` (`{ENTRY}` = its position in the list). Route per entry:
+
+   A letter (`B`, `B)` or `B) {option}`) selects its option. Save each `Confirm` or `Reject` reply to `{WORKTREE_PATH}/docs/plans/{YYYYMM}/logs/{FID}/ship-owner-reason-{RUN}-{ENTRY}.md` (`{ENTRY}` = list position):
    - **If** the answer is `Confirm`:
      ```bash
      "{BKIT}" decisions apply --by=owner --file="{WORKTREE_PATH}/{FILE}" --q={Q} --confirm --reason-file="{WORKTREE_PATH}/docs/plans/{YYYYMM}/logs/{FID}/ship-owner-reason-{RUN}-{ENTRY}.md" --root="{WORKTREE_PATH}"
@@ -339,6 +341,9 @@ _No tracker connected, skip step._
      **If** `decisions apply` exits non-zero → **Failure Path**.
    - **If** the answer is `Reject` → the same command and exit check with `--reject` in place of `--confirm`.
    - **Else** → ask again once the other entries are written → record the wait (step 2) → end turn.
+
+   Run `decisions answers` on `{FILE}` and show the owner's words beside each recorded outcome.
+
 4. Write a `needs-decision` deferral for every item still not confirmed:
    ```bash
    "{BKIT}" decisions pending --fid="{FID}" --month="{YYYYMM}" --root="{WORKTREE_PATH}" --defer
diff --git a/.bkit/core/hooks/guardrails-advice.js b/.bkit/core/hooks/guardrails-advice.js
index 743ad23fb..144cd9f36 100644
--- a/.bkit/core/hooks/guardrails-advice.js
+++ b/.bkit/core/hooks/guardrails-advice.js
@@ -48,12 +48,6 @@ function composeAdvice(v, host, budget, call = {}) {
         selected: [],
       };
     case "ask":
-      if (v.id === "decisions-apply-owner") {
-        return {
-          text: `bkit guardrails: this command records an answer as the owner (${v.what}). Only the owner approves it: allow it only if the owner gave this answer in the chat.\nCommand: ${shown}`,
-          selected: [],
-        };
-      }
       return {
         text: `bkit guardrails: this is a production command (${v.what}). The rule is in .agents/rules.md § Git, CI & Merges.\nCommand: ${shown}`,
         selected: [],
diff --git a/.bkit/core/hooks/guardrails-tiers.js b/.bkit/core/hooks/guardrails-tiers.js
index 5477e0562..92661a96b 100644
--- a/.bkit/core/hooks/guardrails-tiers.js
+++ b/.bkit/core/hooks/guardrails-tiers.js
@@ -203,18 +203,6 @@ const SHELL_TIER_TABLE = [
     sub: "checkout",
     what: "a branch switch in the main checkout",
   },
-  {
-    id: "decisions-apply-owner",
-    tier: "ask",
-    backstop: false,
-    kind: "decisions-owner",
-    programs: ["bkit"],
-    cliScripts: ["cli.js", "cli.ts"],
-    subwords: ["decisions", "apply"],
-    flag: "--by",
-    value: "owner",
-    what: "bkit decisions apply --by=owner",
-  },
   {
     id: "git-stash",
     tier: "refuse-once",
@@ -467,33 +455,6 @@ function gitRuleHits(rule, g, ctx, target) {
   return rule.kind === "git-rebase" && (g.short.has(rule.shortFlag) || g.long.has(rule.longFlag));
 }
 
-/**
- * Whether `words` carry `flag` (`--by=owner` or `--by owner`, the two forms the CLI parses) with
- * `value`, or with a value the guard cannot read (`$WHO`, a command substitution).
- */
-function flagValueIs(words, flag, value) {
-  return words.some((w, i) => {
-    let given = null;
-    if (w === flag) given = words[i + 1];
-    else if (w.startsWith(flag + "=")) given = w.slice(flag.length + 1);
-    return given !== null && given !== undefined && (given === value || /[$`]/.test(given));
-  });
-}
-
-/**
- * The index of the bkit program word followed by the `decisions-owner` row's subwords in the
- * parsed command `c`, or -1. A program word the guard cannot read (`"$B"`, `"$(which bkit)"`)
- * counts as bkit.
- */
-function ownerAnswerHead(rule, c) {
-  return c.words.findIndex((w, i) => {
-    const base = programName(w);
-    const head =
-      rule.programs.includes(base) || rule.cliScripts.includes(base) || (c.dyn || []).includes(w);
-    return head && rule.subwords.every((sw, k) => c.words[i + 1 + k] === sw);
-  });
-}
-
 /** Whether one parsed command (`c`, its git parse `g`, its operands `ops`) matches a `SHELL_TIER_TABLE` row. */
 function tierRuleHits(rule, c, g, ops, ctx, target) {
   switch (rule.kind) {
@@ -504,8 +465,6 @@ function tierRuleHits(rule, c, g, ops, ctx, target) {
     case "git-switch":
     case "git-rebase":
       return Boolean(g) && gitRuleHits(rule, g, ctx, target);
-    case "decisions-owner":
-      return flagValueIs(c.words, rule.flag, rule.value) && ownerAnswerHead(rule, c) >= 0;
     case "program-ops":
       return rule.programs.includes(c.program) && ops[0] === rule.operand;
     case "global-install":
@@ -1304,250 +1263,6 @@ function protectedWhat(hit, one, held) {
 /** Hosts that can show a prompt to the person in the chat. */
 const PROMPTING_HOSTS = ["claude", "cursor"];
 
-/** Hosts whose bkit hook asks for the owner answer; the other hosts ask through their own rule. */
-const OWNER_ASK_HOSTS = [...PROMPTING_HOSTS, "antigravity"];
-
-/**
- * Whether Codex can match its `prompt` rule against `text`: the rule covers only plain and quoted
- * words joined by `&&`, so any other command may run without a prompt.
- */
-function codexReadsCommand(text) {
-  const words = text.replace(/'[^']*'|"[^"$`\\]*"/g, "w");
-  return !/["'`$\\<>(){}\n]|[ \t]#|(?:^|[^&])&(?:[^&]|$)/.test(words);
-}
-
-/**
- * The globs that match the standard owner answer of the `decisions-owner` row `rule`, up to the
- * flag's value: a double-quoted absolute path ending in the program name, the subwords, then the
- * flag, with and without a `cd * && ` prefix. A host's own ask rows are built from these.
- */
-function ownerAnswerGlobs(rule) {
-  return rule.programs.flatMap((program) => {
-    const answer = `"/*/${program}" ${rule.subwords.join(" ")} ${rule.flag}=${rule.value}`;
-    return [answer, `cd * && ${answer}`];
-  });
-}
-
-/**
- * The `policies` rows of `.opencode/opencode.json` that make OpenCode put the standard owner
- * answer of the `decisions-owner` row `rule` to a person, also when it runs with `--auto`.
- */
-function opencodeOwnerPolicies(rule) {
-  return ownerAnswerGlobs(rule).map((glob) => ({
-    action: "experimental.tool.auto",
-    resource: `shell:${glob}*`,
-    effect: "deny",
-  }));
-}
-
-/** The top folder of the checkout a call runs in. */
-function callCheckout(ctx) {
-  return path.resolve((ctx.guard && ctx.guard.root) || ctx.root || ctx.cwd || process.cwd());
-}
-
-/** The text of `file`: empty when it does not exist, null when it exists and cannot be read. */
-function hostConfigText(file) {
-  if (typeof fs === "undefined") return null;
-  try {
-    return fs.readFileSync(file, "utf8");
-  } catch (err) {
-    return err.code === "ENOENT" || err.code === "ENOTDIR" ? "" : null;
-  }
-}
-
-/**
- * Whether the `.opencode/opencode.json` under `root` holds every row of `opencodeOwnerPolicies`
- * with no later row of the same action that has another effect: the last matching row wins. A
- * config that cannot be read or parsed does not.
- */
-function opencodeConfigAsks(root) {
-  let config;
-  try {
-    config = JSON.parse(hostConfigText(path.join(root, ".opencode", "opencode.json")) || "{}");
-  } catch (err) {
-    if (err instanceof SyntaxError) return false;
-    throw err;
-  }
-  if (!config || !Array.isArray(config.policies)) return false;
-  const wanted = opencodeOwnerPolicies(SHELL_TIER_TABLE.find((r) => r.kind === "decisions-owner"));
-  const { action, effect } = wanted[0];
-  const held = config.policies.filter((p) => p && p.action === action);
-  const last = held.slice(held.findLastIndex((p) => p.effect !== effect) + 1);
-  return wanted.every((row) => last.some((p) => p.resource === row.resource));
-}
-
-/**
- * The first OpenCode config that may overrule the rows in the checkout at `root`: one that names
- * `experimental.tool.auto`, or that exists and cannot be read; null when there is none. OpenCode
- * ranks these above `<root>/.opencode/opencode.json`: its global folder, the `OPENCODE_CONFIG`
- * file, `opencode.json(c)` in `cwd` and every folder above it, and the `.opencode` folders above
- * `root`, where one that itself holds bkit's rows still asks. `OPENCODE_CONFIG_CONTENT` counts too.
- */
-function opencodeOverride(root, cwd) {
-  const env = process.env;
-  const pair = (dir) => ["opencode.json", "opencode.jsonc"].map((name) => path.join(dir, name));
-  const above = (dir) =>
-    path.dirname(dir) === dir ? [] : [path.dirname(dir), ...above(path.dirname(dir))];
-  const files = [
-    ...pair(
-      env.OPENCODE_CONFIG_DIR ||
-        path.join(env.XDG_CONFIG_HOME || path.join(os.homedir(), ".config"), "opencode"),
-    ),
-    ...(env.OPENCODE_CONFIG ? [path.resolve(env.OPENCODE_CONFIG)] : []),
-    ...[cwd, ...above(cwd)].flatMap(pair),
-    ...above(root)
-      .filter((dir) => !opencodeConfigAsks(dir))
-      .flatMap((dir) => pair(path.join(dir, ".opencode"))),
-  ];
-  const mayAllow = (text) => text === null || text.includes("experimental.tool.auto");
-  const found = files.find((file) => mayAllow(hostConfigText(file)));
-  if (found) return found;
-  return mayAllow(env.OPENCODE_CONFIG_CONTENT || "") ? "OPENCODE_CONFIG_CONTENT" : null;
-}
-
-/** Whether the bkit rules file in the checkout at `root` makes Codex prompt for the standard owner answer. */
-function codexRulesAsk(root) {
-  const rule = SHELL_TIER_TABLE.find((r) => r.kind === "decisions-owner");
-  const words = ["npx", ...rule.programs, ...rule.subwords, `${rule.flag}=${rule.value}`];
-  const pattern = words.map((word) => JSON.stringify(word)).join(", ");
-  const text = hostConfigText(path.join(root, ".codex", "rules", "bkit.rules")) || "";
-  return text.includes(`\n    pattern = [${pattern}],\n    decision = "prompt",`);
-}
-
-/**
- * What keeps `host` from being certain to put the standard owner answer `command` to a person in a
- * managed run, as the step that changes it; null when bkit's own hook asks there
- * (`OWNER_ASK_HOSTS`) or the settings the guard can read show that the host's own rule asks.
- */
-function ownerPromptGap(host, command, ctx) {
-  if (OWNER_ASK_HOSTS.includes(host)) return null;
-  if (host === "codex") {
-    const reviewer = ctx.approvalsReviewer && ctx.approvalsReviewer();
-    if (!reviewer) {
-      return "bkit could not read the approvals reviewer from this chat's session log, so ask the owner to start a new chat.";
-    }
-    if (reviewer !== "user") {
-      return 'Ask the owner to set `approvals_reviewer = "user"` in `~/.codex/config.toml` and start a new chat.';
-    }
-    if (!codexRulesAsk(callCheckout(ctx))) {
-      return "Ask the owner to run `bkit upgrade`, which writes the rule that makes Codex ask to `.codex/rules/bkit.rules`, and to start a new chat.";
-    }
-    if (codexReadsCommand(command.trim())) return null;
-    return "Codex asks only for a plain command, so repeat it with no redirect, variable or substitution, and no backslash.";
-  }
-  if (host === "opencode") {
-    const root = callCheckout(ctx);
-    if (!opencodeConfigAsks(root)) {
-      return "Ask the owner to run `bkit upgrade`, which puts bkit's `experimental.tool.auto` rows last in `policies` of `.opencode/opencode.json`, and then to restart OpenCode.";
-    }
-    const skip = ["OPENCODE_CONFIG_PROJECT_DISABLE", "OPENCODE_DISABLE_PROJECT_CONFIG"].find(
-      (name) => !/^(?:0|false)?$/i.test(process.env[name] || ""),
-    );
-    if (skip) {
-      return `\`${skip}\` makes OpenCode skip the project config that holds bkit's rows. Ask the owner to unset it and restart OpenCode.`;
-    }
-    const override = opencodeOverride(root, path.resolve(ctx.cwd || root));
-    if (override) {
-      return `\`${override}\` sets an \`experimental.tool.auto\` policy or cannot be read, so it may make OpenCode approve without asking. Ask the owner to take that policy out of it or make it readable, and then to restart OpenCode.`;
-    }
-    // the rows' globs match the command as written, with one space between words
-    if (/^(?:cd .+ && )?"[^"]+" decisions apply --by=owner/.test(command)) return null;
-    return "OpenCode asks only for the command with one space between words and none before it, so repeat it that way.";
-  }
-  return "No setting of this host lifts this.";
-}
-
-/**
- * The bkit CLI the standard owner answer names, for a call's `ctx`: in the main checkout (the
- * folder above `git rev-parse --git-common-dir`, so a worktree resolves to the main checkout),
- * `node_modules/.bin/bkit` when it exists, else the first executable `bkit` on PATH, else that
- * pinned path. It MUST match the engine's `resolveBkitBinary`, which workflows print as `{BKIT}`.
- * `ctx.bkitPath`, when given, is the answer; a host with no file system or `require` gets the
- * pinned path.
- */
-function ownerBkitPath(ctx) {
-  if (ctx && typeof ctx.bkitPath === "string") return ctx.bkitPath;
-  const cwd = (ctx && (ctx.cwd || ctx.root)) || process.cwd();
-  const canLook = typeof fs !== "undefined" && typeof require === "function";
-  let common = ctx && ctx.guard && ctx.guard.commonDir;
-  if (!common && canLook) {
-    const env = { ...process.env };
-    for (const key of ["GIT_DIR", "GIT_WORK_TREE", "GIT_INDEX_FILE"]) delete env[key];
-    const run = require("node:child_process").spawnSync(
-      "git",
-      ["rev-parse", "--path-format=absolute", "--git-common-dir"],
-      { cwd, env, encoding: "utf-8", timeout: 2000, stdio: ["ignore", "pipe", "ignore"] },
-    );
-    common = !run.error && run.status === 0 ? String(run.stdout).trim() : null;
-  }
-  const main = common ? path.dirname(common) : (ctx && ctx.root) || cwd;
-  const pinned = path.join(main, "node_modules", ".bin", "bkit");
-  if (!canLook || fs.existsSync(pinned)) return pinned;
-  for (const dir of String(process.env.PATH || "").split(path.delimiter)) {
-    if (dir === "") continue;
-    const candidate = path.join(dir, "bkit");
-    try {
-      fs.accessSync(candidate, fs.constants.X_OK);
-      return candidate;
-    } catch {
-      // not executable here: try the next PATH folder
-    }
-  }
-  return pinned;
-}
-
-/** The standard owner answer's text: an optional `cd <dir> && `, the bkit path in double quotes, `--by=owner` first. */
-const OWNER_STANDARD_FORM =
-  /^(?:cd[ \t]+[^;&|<>`$()\n]+?[ \t]+&&[ \t]+)?"([^"$`\\\n]+)"[ \t]+decisions[ \t]+apply[ \t]+--by=owner(?=[ \t]|$)/;
-
-/**
- * Whether the trimmed command `text` (parsed as `cmds`) is the standard owner answer for the
- * bkit CLI at `bkit`: the owner answer alone, or after one `cd`.
- */
-function isStandardOwnerAnswer(text, cmds, bkit, host) {
-  const m =
-    host === "codex"
-      ? /^(?:cd[ \t]+[^;&|<>`$()\n]+?[ \t]+&&[ \t]+)?npx[ \t]+bkit[ \t]+decisions[ \t]+apply[ \t]+--by=owner(?=[ \t]|$)/.exec(
-          text,
-        )
-      : OWNER_STANDARD_FORM.exec(text);
-  if (!m || (host !== "codex" && m[1] !== bkit)) return false;
-  const answer = cmds[cmds.length - 1];
-  const lead = cmds.slice(0, -1);
-  if (lead.length > 1 || lead.some((x) => x.program !== "cd")) return false;
-  return (
-    Boolean(answer) &&
-    answer.words[0] === (host === "codex" ? "npx" : bkit) &&
-    answer.prefix.length === 0
-  );
-}
-
-/** A word that holds no shell syntax, so it needs no quotes. */
-const SHELL_PLAIN_WORD = /^[A-Za-z0-9_@%+=:,./-]+$/;
-
-/** `word` as one shell word: as is when it holds no shell syntax, else single-quoted. */
-function shellWord(word) {
-  if (SHELL_PLAIN_WORD.test(word)) return word;
-  return "'" + word.split("'").join("'\\''") + "'";
-}
-
-/**
- * The standard form of the owner answer in `cmds` for the bkit CLI at `bkit`: the path in double
- * quotes, `decisions apply --by=owner`, then the command's other flags in their order.
- */
-function ownerRetry(rule, cmds, bkit, host) {
-  const c = cmds.find((x) => tierRuleHits(rule, x, null, [], null, undefined));
-  const head = c ? ownerAnswerHead(rule, c) : -1;
-  const rest = head < 0 ? [] : c.words.slice(head + 1 + rule.subwords.length);
-  const flags = rest.filter(
-    (w, i) => w !== rule.flag && !w.startsWith(`${rule.flag}=`) && rest[i - 1] !== rule.flag,
-  );
-  return [
-    `${host === "codex" ? "npx bkit" : `"${bkit}"`} ${rule.subwords.join(" ")} ${rule.flag}=${rule.value}`,
-    ...flags.map(shellWord),
-  ].join(" ");
-}
-
 /** A hard-deny verdict: refused on every call, on every host. */
 function hardVerdict(parts) {
   return { tier: "deny", table: "hard", ...parts };
@@ -1561,22 +1276,14 @@ function hardVerdict(parts) {
  *                                   the same command's edit evidence `edits`);
  *   `{ tier: "ask", id, what }`   — the production tier in a direct chat on a host that can
  *                                   prompt (`PROMPTING_HOSTS`), a hard deny everywhere else;
- *                                   the standard owner answer (`isStandardOwnerAnswer`) on a host
- *                                   whose bkit hook asks (`OWNER_ASK_HOSTS`); no verdict on the
- *                                   other hosts, whose own rule asks. In a managed run it is a
- *                                   hard deny where `ownerPromptGap` finds the host may not ask.
- *                                   An owner answer chained with another guarded command, or in
- *                                   any other form, is a hard deny whose `fix` names the
- *                                   standard form;
  *   `{ tier: "edit", edits }`     — the shell used as an edit channel (advisory only);
  *   null                          — nothing to say (the allow tier).
  * A lost-work row is hard unless `ctx.workAtRisk(paths, flags)` is false (`branchAtRisk` for
  * `git branch -D`); an absent check counts as at risk. With nothing at risk a lost-work or
  * cleanup row runs in a feature worktree and is refused once in the main checkout
  * (`ctx.guard.location`). `edits` is the evidence from `shellEditTargets`. `host` is the
- * hook's host; `ctx` is the call's `{ cwd, root, dirs, guard?, workAtRisk?, branchAtRisk?,
- * approvalsReviewer? }` (`hookContext` through `withGuardContext`). `approvalsReviewer()` is the
- * Codex chat's `approvals_reviewer`, read only for an owner answer in a managed run.
+ * hook's host; `ctx` is the call's `{ cwd, root, dirs, guard?, workAtRisk?, branchAtRisk? }`
+ * (`hookContext` through `withGuardContext`).
  */
 function classifyShell(c, host, ctx) {
   if (!c) return null;
@@ -1614,38 +1321,6 @@ function classifyShell(c, host, ctx) {
   const rows = hits.map((h) => h.rule);
   const checks = sharedChecks(ctx);
   const tiers = hits.map((h) => hitTier(h, guard.location, checks));
-  const ownerApply = rows.find((r) => r.kind === "decisions-owner");
-  if (ownerApply) {
-    const other =
-      rows.some((r, k) => r !== ownerApply && tiers[k] !== "allow") ||
-      shellSecretRead(cmds) ||
-      st.limit ||
-      (usesFetch(cmds) && !curlWgetHostAllowed(cmds, ctx.dirs));
-    if (other) {
-      return hardVerdict({
-        id: ownerApply.id,
-        what: `${ownerApply.what} chained with another guarded command`,
-        fix: "Run the owner answer as a call of its own, with no other command in the same call.",
-      });
-    }
-    const bkit = ownerBkitPath(ctx);
-    const text = String(c).trim();
-    if (!isStandardOwnerAnswer(text, cmds, bkit, host)) {
-      return hardVerdict({
-        id: ownerApply.id,
-        what: `${ownerApply.what} not in the standard form`,
-        fix: `Run the owner answer in the standard form, as a call of its own: ${ownerRetry(ownerApply, cmds, bkit, host)}`,
-      });
-    }
-    const gap = guard.mode === "managed" ? ownerPromptGap(host, String(c), ctx) : null;
-    if (gap !== null) {
-      return hardVerdict({
-        id: ownerApply.id,
-        what: ownerApply.what,
-        fix: `NEVER apply a decision as the owner from a bkit-manage run where the host may not ask a person first. ${gap} Or ask the owner to run this in a terminal: cd ${shellWord(st.baseCwd)} && ${text}`,
-      });
-    }
-  }
   const lostAt = tiers.indexOf("hard");
   if (lostAt >= 0) {
     // every hard hit is hard only because its checkout is unknown: committing would not help
@@ -1715,9 +1390,6 @@ function classifyShell(c, host, ctx) {
       fix: "NEVER run a production command from a workflow, a bkit-manage run or a host that cannot prompt. Run it from a direct Claude Code or Cursor chat.",
     });
   }
-  if (ownerApply && OWNER_ASK_HOSTS.includes(host)) {
-    return { tier: "ask", id: ownerApply.id, what: ownerApply.what };
-  }
   const once = rows[tiers.indexOf("refuse-once")];
   if (once) {
     return {
diff --git a/.bkit/core/workflows/bkit-build.md b/.bkit/core/workflows/bkit-build.md
index 1010d6a08..fa8a46d4d 100644
--- a/.bkit/core/workflows/bkit-build.md
+++ b/.bkit/core/workflows/bkit-build.md
@@ -343,7 +343,7 @@ A resume reads `verificationRecovery` before this section applies or asks; a non
    "{BKIT}" decisions apply --by=owner --file="docs/plans/{YYYYMM}/logs/{FID}/build-decision-{RUN}-{DECISION}.md" --answer=Q{n}={letter} [--answer=Q{n}={letter} …]
    ```
 
-   **If** it exits non-zero → **Failure Path**. **If** the owner answered → append `Owner ({YYYY-MM-DD}):` and the owner's reply, each line `> `-quoted, to the decision file with the file tool.
+   **If** it exits non-zero → **Failure Path**. **If** answered → append `Owner ({YYYY-MM-DD}):` and the owner's reply, each line `> `-quoted, to the decision file with the file tool, run `decisions answers` and show the owner's words beside each recorded option and fix task.
 
    **If** a `TEST EXCEPTION` was written → commit the plan alone first:
 
diff --git a/.bkit/core/workflows/bkit-ship.md b/.bkit/core/workflows/bkit-ship.md
index 8209a7949..4f47186b1 100644
--- a/.bkit/core/workflows/bkit-ship.md
+++ b/.bkit/core/workflows/bkit-ship.md
@@ -408,11 +408,13 @@ description: "Ship Feature — Autonomous merge and archive"
    "{BKIT}" status row --file="{STATUS}" --workflow=ship --type=owner-pause --field=reason=assumed >/dev/null || exit 1
    ```
 
-3. Record each reply before anything else, then write each answer. `{FILE}` and `{Q}` = the entry's `file` and `q`. "yes" answers no question here:
+3. Record each reply first, then write each answer (`{FILE}`, `{Q}` from entry; "yes" answers nothing):
+
    ```bash
    "{BKIT}" status row --file="{STATUS}" --workflow=ship --type=owner-answer >/dev/null || exit 1
    ```
-   A reply that names a letter (`B`, `B)` or `B) {option}`) means the option that letter labels. Write each `Confirm` or `Reject` reply's words with the file tool to `{WORKTREE_PATH}/docs/plans/{YYYYMM}/logs/{FID}/ship-owner-reason-{RUN}-{ENTRY}.md` (`{ENTRY}` = its position in the list). Route per entry:
+
+   A letter (`B`, `B)` or `B) {option}`) selects its option. Save each `Confirm` or `Reject` reply to `{WORKTREE_PATH}/docs/plans/{YYYYMM}/logs/{FID}/ship-owner-reason-{RUN}-{ENTRY}.md` (`{ENTRY}` = list position):
    - **If** the answer is `Confirm`:
      ```bash
      "{BKIT}" decisions apply --by=owner --file="{WORKTREE_PATH}/{FILE}" --q={Q} --confirm --reason-file="{WORKTREE_PATH}/docs/plans/{YYYYMM}/logs/{FID}/ship-owner-reason-{RUN}-{ENTRY}.md" --root="{WORKTREE_PATH}"
@@ -420,6 +422,9 @@ description: "Ship Feature — Autonomous merge and archive"
      **If** `decisions apply` exits non-zero → **Failure Path**.
    - **If** the answer is `Reject` → the same command and exit check with `--reject` in place of `--confirm`.
    - **Else** → ask again once the other entries are written → record the wait (step 2) → end turn.
+
+   Run `decisions answers` on `{FILE}` and show the owner's words beside each recorded outcome.
+
 4. Write a `needs-decision` deferral for every item still not confirmed:
    ```bash
    "{BKIT}" decisions pending --fid="{FID}" --month="{YYYYMM}" --root="{WORKTREE_PATH}" --defer
diff --git a/.bkit/friction.jsonl b/.bkit/friction.jsonl
index b1aabe9d1..558fa22ee 100644
--- a/.bkit/friction.jsonl
+++ b/.bkit/friction.jsonl
@@ -423,3 +423,6 @@
 {"schema":3,"ts":1798279827521,"kind":"friction","key":"owner-pause/design.grill","repo":"cbartens/bkit","bkit":{"version":"6.3.0"},"by":{"workflow":"design","step":"owner-pause"},"category":"human-confirm","scope":"bkit-repo","severity":"LOW","summary":"design paused for the owner at design.grill","description":"The design workflow stopped and asked the owner (`owner-pause` at design.grill).","source":"orchestrator","status":"OPEN","run":{"parentSha":"9c312645ee48d85416dd0585e3a9a09cc76044eb"},"recurrenceCount":7,"lastConfirmed":1798279827521}
 {"schema":3,"ts":1798280720789,"kind":"friction","key":"owner-pause/design.draft","repo":"cbartens/bkit","bkit":{"version":"6.3.0"},"by":{"workflow":"design","step":"owner-pause"},"category":"human-confirm","scope":"bkit-repo","severity":"LOW","summary":"design paused for the owner at design.draft","description":"The design workflow stopped and asked the owner (`owner-pause` at design.draft).","source":"orchestrator","status":"OPEN","run":{"parentSha":"e150116a6132c5aef86fc7d153e68be136f870c8"},"recurrenceCount":6,"lastConfirmed":1798280720789}
 {"schema":3,"ts":1798333572712,"kind":"friction","key":"owner-pause/build.decision","repo":"cbartens/bkit","bkit":{"version":"6.2.0"},"by":{"workflow":"build","step":"owner-pause"},"category":"human-confirm","scope":"bkit-repo","severity":"LOW","summary":"build paused for the owner at build.decision","description":"The build workflow stopped and asked the owner (`owner-pause` at build.decision).","source":"orchestrator","status":"OPEN","run":{"parentSha":"1f40a58cce0ee871dd4265ed0c615173053f6a19"},"recurrenceCount":36,"lastConfirmed":1798333572712}
+{"schema":3,"ts":1798337797870,"kind":"friction","key":"steps-finish-generate/build-plan-tasks","repo":"cbartens/bkit","bkit":{"version":"6.2.0"},"by":{"workflow":"build","step":"build-plan-tasks"},"category":"agent-rework","scope":"bkit-repo","severity":"LOW","summary":"bkit:generate failed at a code step's finish","description":"`bkit steps finish` ran the repo's `bkit:generate` for build-plan-tasks and it exited 1; the step landed and the generated output may be stale.","source":"orchestrator","status":"OPEN","run":{"parentSha":"45399c5e80d5971b983db416428e01b385a36ffe"},"recurrenceCount":31,"lastConfirmed":1798337797870}
+{"schema":3,"ts":1798340412231,"kind":"friction","key":"steps-finish-generate/build-plan-gaps-remediate","repo":"cbartens/bkit","bkit":{"version":"6.2.0"},"by":{"workflow":"build","step":"build-plan-gaps-remediate"},"category":"agent-rework","scope":"bkit-repo","severity":"LOW","summary":"bkit:generate failed at a code step's finish","description":"`bkit steps finish` ran the repo's `bkit:generate` for build-plan-gaps-remediate and it exited 1; the step landed and the generated output may be stale.","source":"orchestrator","status":"OPEN","run":{"parentSha":"2b536da6d7290befc349a0d87a54cbf207bed7b0"},"recurrenceCount":19,"lastConfirmed":1798340412231}
+{"schema":3,"ts":1798342994157,"kind":"friction","key":"steps-finish-generate/build-plan-gaps-remediate","repo":"cbartens/bkit","bkit":{"version":"6.2.0"},"by":{"workflow":"build","step":"build-plan-gaps-remediate"},"category":"agent-rework","scope":"bkit-repo","severity":"LOW","summary":"bkit:generate failed at a code step's finish","description":"`bkit steps finish` ran the repo's `bkit:generate` for build-plan-gaps-remediate and it exited 1; the step landed and the generated output may be stale.","source":"orchestrator","status":"OPEN","run":{"parentSha":"2b536da6d7290befc349a0d87a54cbf207bed7b0"},"recurrenceCount":20,"lastConfirmed":1798342994157}
diff --git a/.bkit/instructions.md b/.bkit/instructions.md
index a2a01a105..7a1115073 100644
--- a/.bkit/instructions.md
+++ b/.bkit/instructions.md
@@ -1480,7 +1480,7 @@ Clause section lines:
 - audit:
   - specialised: `bkit-audit-annotations`, `bkit-audit-ci-performance`
 - drift:
-  - `bkit-ship:679`: "probes for a run at it first, dispatches only when none" Dispatches CI by hand (gh workflow run via --dispatch-if-absent per `.bkit/workflows.md` § CI-Dispatch Gate (shared, single source)) when no run is found; `ci` says a push triggers CI, so do not trigger it manually
+  - `bkit-ship:684`: "probes for a run at it first, dispatches only when none" Dispatches CI by hand (gh workflow run via --dispatch-if-absent per `.bkit/workflows.md` § CI-Dispatch Gate (shared, single source)) when no run is found; `ci` says a push triggers CI, so do not trigger it manually
     - kept: Re-validate probes for an existing run first and dispatches only when the head has none, which happens when the head commit carries `[skip ci]` or GitHub started no run
 
 ```text
@@ -1723,7 +1723,7 @@ Clause section lines:
 - audit:
   - specialised: `bkit-audit-ci-performance`
 - drift:
-  - `bkit-ship:679`: "probes for a run at it first, dispatches only when none" Dispatches CI by hand (gh workflow run via --dispatch-if-absent per `.bkit/workflows.md` § CI-Dispatch Gate (shared, single source)) when no run is found; `ci` says a push triggers CI, so do not trigger it manually
+  - `bkit-ship:684`: "probes for a run at it first, dispatches only when none" Dispatches CI by hand (gh workflow run via --dispatch-if-absent per `.bkit/workflows.md` § CI-Dispatch Gate (shared, single source)) when no run is found; `ci` says a push triggers CI, so do not trigger it manually
     - kept: Re-validate probes for an existing run first and dispatches only when the head has none, which happens when the head commit carries `[skip ci]` or GitHub started no run
 
 ```text
@@ -10043,18 +10043,6 @@ bkit guardrails: this is a production command (${v.what}). The rule is in .agent
 Command: ${shown}
 ```
 
-### guardrails-ask-owner-answer
-
-- hook: Guardrails
-- fires: The owner-answer row (`bkit decisions apply --by=owner`) on Claude Code and Cursor, the text the host's Allow prompt carries
-- hosts: Claude Code, Cursor
-- source: `.bkit/core/hooks/guardrails-advice.js` `composeAdvice`
-
-```text
-bkit guardrails: this command records an answer as the owner (${v.what}). Only the owner approves it: allow it only if the owner gave this answer in the chat.
-Command: ${shown}
-```
-
 ### guardrails-refuse-once
 
 - hook: Guardrails
@@ -10134,7 +10122,7 @@ bkit Cursor guardrails: confirm this production command (${v.what}).
 ### guardrails-cursor-owner-ask
 
 - hook: Guardrails
-- fires: `bkit decisions apply --by=owner` in a direct chat or a workflow, the line the human sees
+- fires: Unreachable branch retained in the Cursor hook (`classifyShell` no longer emits `decisions-apply-owner`, so this text is never shown)
 - hosts: Cursor
 - source: `.bkit/core/.cursor/hooks/bkit-guardrails.cjs` `decideShell`
 
@@ -10168,17 +10156,6 @@ NEVER print secret values.
 Prefer direnv or documented non-secret examples.
 ```
 
-### guardrails-decisions-owner
-
-- hook: Guardrails
-- fires: `bkit decisions apply --by=owner` in a bkit-manage run, as the fix text of a deny: always on Cursor, on Codex when the approvals reviewer is not `user`, bkit's prompt rule is not installed or the command is not plain, and on OpenCode when bkit's policy rows are missing, another config can override them or an environment variable turns the project config off, or the command's spacing does not match them
-- hosts: Codex, Cursor and OpenCode
-- source: `.bkit/core/hooks/guardrails-tiers.js` `classifyShell`
-
-```text
-NEVER apply a decision as the owner from a bkit-manage run where the host may not ask a person first. ${gap} Or ask the owner to run this in a terminal: cd ${shellWord(st.baseCwd)} && ${text}
-```
-
 ### guardrails-lost-work
 
 - hook: Guardrails
@@ -10201,28 +10178,6 @@ NEVER run this while uncommitted or unpushed work could be lost. Commit or push
 The guard cannot tell which checkout this acts on (a `cd`, `-C`, `GIT_DIR` or `GIT_WORK_TREE` it cannot resolve), so it counts as at risk. Run this git step as a call of its own, with a literal path to a folder that exists: `git -C /path/to/checkout ...`.
 ```
 
-### guardrails-owner-answer-chain
-
-- hook: Guardrails
-- fires: An owner answer joined in one command to a production, refused-once, secret-read, fetch or analysis-limit hit, as the fix text of a deny
-- hosts: All five
-- source: `.bkit/core/hooks/guardrails-tiers.js` `classifyShell`
-
-```text
-Run the owner answer as a call of its own, with no other command in the same call.
-```
-
-### guardrails-owner-answer-standard-form
-
-- hook: Guardrails
-- fires: An owner answer not in the host's standard form (`npx bkit decisions apply --by=owner <other flags>` on Codex; `"<BKIT>" decisions apply --by=owner <other flags>`, the resolved absolute bkit path in double quotes, on other hosts; each with an optional `cd <dir> && ` prefix), as the fix text of a deny, followed by the retry command
-- hosts: All five
-- source: `.bkit/core/hooks/guardrails-tiers.js` `classifyShell`
-
-```text
-Run the owner answer in the standard form, as a call of its own: ${ownerRetry(ownerApply, cmds, bkit, host)}
-```
-
 ### guardrails-production-deny
 
 - hook: Guardrails
@@ -10484,18 +10439,6 @@ Read(./**/*.p12)
 Read(./**/id_rsa)
 ```
 
-### ask-decisions-owner
-
-- tier: ask
-- count: 4
-
-```text
-Bash("/*/bkit" decisions apply --by=owner)
-Bash("/*/bkit" decisions apply --by=owner *)
-Bash(cd * && "/*/bkit" decisions apply --by=owner)
-Bash(cd * && "/*/bkit" decisions apply --by=owner *)
-```
-
 ### allow-env-example
 
 - tier: allow
@@ -10523,7 +10466,7 @@ WebSearch
 ### opencode-permission
 
 - tier: opencode `permission`
-- source: `.bkit/shared/.opencode/opencode.json` `permission`, with its `bash` map extended by `buildOpencodeShellPermissions` in `.bkit/core/engine/install/shell-permissions.ts` (ask globs, then deny globs)
+- source: `.bkit/shared/.opencode/opencode.json` `permission`, with its `bash` map extended by `buildOpencodeShellPermissions` in `.bkit/core/engine/install/shell-permissions.ts` (deny globs)
 
 ```json
 {
@@ -10542,10 +10485,6 @@ WebSearch
   "webfetch": "allow",
   "bash": {
     "*": "allow",
-    "\"/*/bkit\" decisions apply --by=owner": "ask",
-    "\"/*/bkit\" decisions apply --by=owner *": "ask",
-    "cd * && \"/*/bkit\" decisions apply --by=owner": "ask",
-    "cd * && \"/*/bkit\" decisions apply --by=owner *": "ask",
     "git push --force*": "deny",
     "git push *--force*": "deny",
     "git push --force-with-lease*": "deny",
@@ -11431,7 +11370,7 @@ Before `tests plan-check`, record the fix task `{N}`:
 **If** `decisions answers` already lists `Fix now` → `{ANSWER_FLAGS}` = empty.
 **Else** → `{ANSWER_FLAGS}` = `--by=owner --answer=Q{n}={letter}`.
 Write the decisions through the engine. **If** an owner answer is left that step 5 did not record → one call naming each such question (`Q1` = the loop question on a loop pause, answered `Try again`, `Decide` or `Stop`; else the first item). **Else** → skip the call:
-**If** it exits non-zero → **Failure Path**. **If** the owner answered → append `Owner ({YYYY-MM-DD}):` and the owner's reply, each line `> `-quoted, to the decision file with the file tool.
+**If** it exits non-zero → **Failure Path**. **If** answered → append `Owner ({YYYY-MM-DD}):` and the owner's reply, each line `> `-quoted, to the decision file with the file tool, run `decisions answers` and show the owner's words beside each recorded option and fix task.
 Fix now tasks shaped to the owner's direction, each recorded with `--fix-task`, and checked (`tests plan-check`)
 Read the takeover group whose tests are not recorded yet:
 **If** `pending` != null → record the group's tests now:
@@ -11829,7 +11768,7 @@ For each entry of `ASSUMED_ITEMS`, in order, numbered from 1: `**Q{n} — {title
 **Owner only:** `Recommended: none — only you can accept it`, then `Default if unanswered: written as a needs-decision deferral`.
 End with `Reply with a letter per question. Ship merges either way; anything you do not confirm is written as a needs-decision deferral.`
 Then record the wait → end turn → wait for answers:
-Record each reply before anything else, then write each answer. `{FILE}` and `{Q}` = the entry's `file` and `q`. "yes" answers no question here:
+Record each reply first, then write each answer (`{FILE}`, `{Q}` from entry; "yes" answers nothing):
 **If** the answer is `Reject` → the same command and exit check with `--reject` in place of `--confirm`.
 **Else** → ask again once the other entries are written → record the wait (step 2) → end turn.
 Write a `needs-decision` deferral for every item still not confirmed:
diff --git a/.bkit/prompts.md b/.bkit/prompts.md
index 9a9047fb2..f6d8a4924 100644
--- a/.bkit/prompts.md
+++ b/.bkit/prompts.md
@@ -485,7 +485,7 @@ Hooks add text to an agent's context mid-run. The text reaches every agent and s
 | --- | --- | --- | --- | --- |
 | GateGuard | First edit per (session, agent, file); only a file under the repo-root `tmp/` or in a system temp folder gets no checklist; any other path outside the repository keeps it | First touch → investigation checklist (file read, callers, symbols, contracts, conventions, instructions quoted); new file → reuse-over-duplicate checklist; gate-config path → fix-code-not-gate advisory; `docs/**.md` (not `docs/plans/`) → density advisory appended | All five | `.bkit/core/hooks/gateguard-engine.js` |
 | ReadGuard | Repeat read of an unchanged line range, same agent | Use-earlier-output note; re-read only if the output left context | All five | `.bkit/core/hooks/readguard-engine.js` |
-| Guardrails | Hard-deny tier (force push, `--no-verify`, `sudo` / `doas`, `rm -rf` on `/` / `~` / `$HOME`, `chmod -R 777 /`, private-key content exposure, work that would be lost for good); production tier (`main`, release tags, `gh release create` / `gh release delete`, `gh pr merge`); refused-once tier (recoverable git changes, `brew install`, `bkit tests jump`, `BKIT_PUSH_FAST=1`, shell secret read of `.env` / `.env.*`, private-key files, unlisted `curl` / `wget` host); shell edit by a known writer (`sed -i`, `tee`, redirect into a source file) | Hard deny → refusal with the reason, the command does not run (all five). Refused once → the first call is refused with the reason and the identical retry by the same agent runs, logged privately for the manager (all five). Production → an ask (`permissionDecision: "ask"` on Claude, `ask` on Cursor), only in a direct chat; production is a hard deny in a `/bkit-*` workflow, a bkit-manage run and on Codex, OpenCode and Antigravity. Owner answer → only the standard form is accepted: `npx bkit decisions apply --by=owner <other flags>` on Codex, `"<BKIT>" decisions apply --by=owner <other flags>` on other hosts (`<BKIT>` is the resolved absolute bkit path), each with an optional `cd <dir> && ` prefix. Every other spelling is refused with the retry command. Claude Code and OpenCode each carry four ask patterns for the quoted-path standard form; Codex carries two `npx bkit` prompt rules, one per flag spelling, while the guard accepts only `--by=owner` first. The standard form is an ask in every mode on Claude, Cursor and Antigravity; on Codex and OpenCode the host's own rule asks, and a bkit-manage run gets a hard deny unless the guard can read that a person is asked. Private-key content exposure → hard deny on every host (not verified on a real Codex host). Shell edit → advisory naming the bypassed gate (a first-call hold with an identical-retry pass on OpenCode and Antigravity) | All five | `.bkit/core/hooks/guardrails-advice.js` (`composeAdvice`), `.bkit/core/hooks/guardrails-tiers.js` (`classifyShell`), `.bkit/core/hooks/guardrails-deny.js`, `.bkit/core/hooks/guardrails-shell.js` (shell-edit advisory) |
+| Guardrails | Hard-deny tier (force push, `--no-verify`, `sudo` / `doas`, `rm -rf` on `/` / `~` / `$HOME`, `chmod -R 777 /`, private-key content exposure, work that would be lost for good); production tier (`main`, release tags, `gh release create` / `gh release delete`, `gh pr merge`); refused-once tier (recoverable git changes, `brew install`, `bkit tests jump`, `BKIT_PUSH_FAST=1`, shell secret read of `.env` / `.env.*`, private-key files, unlisted `curl` / `wget` host); shell edit by a known writer (`sed -i`, `tee`, redirect into a source file) | Hard deny → refusal with the reason, the command does not run (all five). Refused once → the first call is refused with the reason and the identical retry by the same agent runs, logged privately for the manager (all five). Production → an ask (`permissionDecision: "ask"` on Claude, `ask` on Cursor), only in a direct chat; production is a hard deny in a `/bkit-*` workflow, a bkit-manage run and on Codex, OpenCode and Antigravity. Private-key content exposure → hard deny on every host (not verified on a real Codex host). Shell edit → advisory naming the bypassed gate (a first-call hold with an identical-retry pass on OpenCode and Antigravity) | All five | `.bkit/core/hooks/guardrails-advice.js` (`composeAdvice`), `.bkit/core/hooks/guardrails-tiers.js` (`classifyShell`), `.bkit/core/hooks/guardrails-deny.js`, `.bkit/core/hooks/guardrails-shell.js` (shell-edit advisory) |
 
 - **Never a must-do:** hook text is advisory and fails open. The guardrails deny tier refuses the command, but it fails open too. It never fires on an untrusted Codex `.codex/` layer, and it arrives after the edit on OpenCode. A prompt instruction that must hold stays in the prompt.
 
diff --git a/.bkit/providers.md b/.bkit/providers.md
index 9e5e84f2d..1bbdd93ac 100644
--- a/.bkit/providers.md
+++ b/.bkit/providers.md
@@ -318,8 +318,7 @@ This section is an overview only. The per-host encoding is in § Hooks and § Pe
 <!-- prettier-ignore -->
 | Guard | Trigger | Effect | Enforcement |
 | --- | --- | --- | --- |
-| Destructive commands | Shell | deny: force-push (`--force-with-lease` included), `rm -rf` / `rm -fr` on `/`, `~`, `$HOME` or `${HOME}` (bare, `/`, `/*`; the hooks also catch `-Rf`, `-r -f`, `//` and `/.`), `chmod -R 777 /` (the hooks: any world-writable mode, `0777`, `a+rwx`, `o+w`); hard deny (every time, on every host): skipping git hooks (`--no-verify`, `git commit -n`, a `HUSKY=0` prefix on the git command, or `core.hooksPath` set through `git -c`, `--config-env=` or `git config`), any force push (`--force-with-lease` included), `sudo` / `doas`, package publish, `gh repo delete`, `rm -rf` on `/` or `~`, a private key or a `.env` file or its values sent off the machine, the value of a secret-named variable (`$NAME` or `${NAME}` where NAME ends in `_TOKEN`, `_KEY`, `_SECRET`, `_PASSWORD` or `_PAT`) sent by `curl` / `wget` to a host off the network allowlist or to a host the guard cannot read (`localhost`, `*.localhost` and `127.x.x.x` are this machine and keep the network tier), edits that weaken the guard or the manager, and a `git reset --hard`, `git clean`, whole-tree or file `git checkout` / `git restore`, forced `git checkout` / `git switch` or forced branch delete (`-D`, `-d -f`, `--delete --force`) that would lose work for good (decided by a `git status` check in the tree the command acts on, which `git -C`, `--work-tree` and the `git worktree remove` path name; an unknown state or target counts as at risk), and a shell write (numbered-descriptor redirects such as `2> file` included) to a ledger file or to a live hook or permission file (`.claude/settings.json`, `.claude/hooks/*`, `.codex/hooks.json`, `.codex/rules/*`, `.agents/plugins/*/hooks.json`), checked before the production and refused-once tiers, so such a write chained after one of those commands is a hard deny too; production: a push or merge to `main`, a remote-only push (`git push origin`), `HEAD`, `@`, wildcard or empty refspecs, `--follow-tags`, release tags, `gh release create` / `gh release delete`; refused once: recoverable changes (main-checkout branch switch, `git stash push`, plain `git reset`, `git restore` and `git clean`, `git rebase -i`, `git filter-branch`, other pushes, `brew install`, `gh pr close`, `bkit tests jump`, `BKIT_PUSH_FAST=1` set on or before a command); allowed: a feature-worktree cleanup with nothing to lose, `git stash list` / `show`, a code-free `bkit` `[skip ci]` commit | `classifyShell` in the `bkit-guardrails` hook on all five hosts (a plugin on OpenCode), on the parsed command: wrappers (`env -u FOO`, `timeout 30`, `nice -n 5`, `doas`, `setsid`, `busybox`) do not hide the program, and words only inside quotes are not refused. Hard deny → refused every time on all five. Refused once → the first call is denied with the reason, and the identical retry (host, working directory and command) by the same agent runs on all five: Claude Code keys the hold on the session id plus the agent id, Codex and Cursor on the session because their payloads carry no agent id, and Antigravity and OpenCode give each subagent its own conversation or session; each retry goes into the owner-only log `<git-common-dir>/bkit-outbox/guard/retries.jsonl` and the active bkit-manage run's `inbox.jsonl`, never into a tracked file (`bkit guard retries` rolls them up into one count-only `friction` row per rule). Production → an ask, only in a direct chat on a host that can show a prompt (Claude Code and Cursor IDE: `ask`); the owner-answer ask (Owner answers row) is the other ask and has its own rules per host; production is a hard deny inside a `/bkit-*` workflow, in a bkit-manage run, and on Codex, OpenCode and Antigravity. A consumer's own ask and deny rules live in the host's permission files (`.claude/settings.local.json`, `.codex/rules/*.rules`, repo-root `opencode.json`, `.cursor/cli.json`, of which Grok Build reads only the `deny` rows and Cursor IDE nothing); `bkit upgrade` leaves them in place, and `bkit check` reports their ask rows as an advisory (bkit's own `--by=owner` rows in `.codex/rules/bkit.rules` and `.cursor/cli.json` are not reported). Install and upgrade also write the hard-deny rows that each host's rule syntax can state into that host's own deny list: `Bash(...)` globs in `.claude/settings.json`, `permission.bash` entries in `.opencode/opencode.json`, `prefix_rule` entries in `.codex/rules/bkit.rules` and `Shell(...)` entries in `.cursor/cli.json`, generated from `SHELL_DENY_TABLE` plus the always-denied `git stash drop` / `clear` row of `SHELL_TIER_TABLE`; the only ask rows they write are the owner-answer rows (Owner answers row); the hook covers the rest (§ Permissions / auto-approve, `Shell / destructive` row) |
-| Owner answers | Shell, in the standard form only (on Codex, `npx bkit decisions apply --by=owner <other flags>` with the same optional `cd <dir> && ` prefix; on other hosts): `"<BKIT>" decisions apply --by=owner <other flags>`, where `<BKIT>` is the path `resolveBkitBinary` returns for the main checkout and workflows print as `{BKIT}` (`<root>/node_modules/.bin/bkit` when it exists, else the first executable `bkit` on PATH), in double quotes, with `--by=owner` as the first flag and an optional `cd <dir> && ` prefix | Standard form: Claude Code and Cursor: the hook asks on every call, in a direct chat, a workflow and a bkit-manage run. Antigravity: the hook answers `force_ask` on every call, in every mode. Codex and OpenCode: the host's own row prompts, so the hook allows the call outside a bkit-manage run. Inside one it allows the call only when it can read that a person will be asked, and otherwise refuses it and names the setting to change. On Codex that needs `approvals_reviewer` `user` on the latest turn of the session log, bkit's prompt rule in `.codex/rules/bkit.rules`, and a command with no redirect, variable, substitution or backslash. On OpenCode it needs bkit's `policies` rows in `.opencode/opencode.json`, no `experimental.tool.auto` row and no unreadable file among the user's global config, the `OPENCODE_CONFIG` file, `OPENCODE_CONFIG_CONTENT`, each `opencode.json(c)` from the call's folder upwards and the `.opencode` folders above the checkout (one that holds bkit's own rows passes), project config not turned off by `OPENCODE_CONFIG_PROJECT_DISABLE` or `OPENCODE_DISABLE_PROJECT_CONFIG`, and the rows' exact spacing in the command. The guard does not see OpenCode's managed or organisation configs, or a config in a session folder other than the call's. Grok Build: no bkit hook sees the call; the `ask` rows of `.grok/config.toml` prompt for the standard form and for unquoted, `npx … bkit`, `pnpm … bkit`, `node …/cli.js` and `--by owner` spellings, also under `--always-approve`, once the folder is trusted. A program held in a variable (`"$BKIT"`) or run through another tool runs there with no prompt. `--by=manager` and `--by=worker` get no ask and no refusal on any host. Every other spelling the guard reads as an owner answer is a hard deny in every mode, on every host that runs bkit's shell hook: bare `bkit`, a relative or unquoted path, a program word the guard cannot read (`"$B"`, `"$(which bkit)"`), `pnpm`, `npx` or `node …/cli.js`, `--by owner`, a quoted or variable value, `--by=owner` after another flag, `cd …;`, a wrapper or a `VAR=` prefix. Its fix names the retry: `npx bkit` on Codex, otherwise the resolved path in double quotes, `decisions apply --by=owner`, then the original command's other flags in their order. An owner answer chained in one command with another guarded command (a production, refused-once, secret-read or fetch hit) is a hard deny on every host that runs the hook; the agent runs the owner answer as a call of its own | Claude Code: hook plus four generated `permissions.ask` rows, `Bash("/*/bkit" decisions apply --by=owner)` and `Bash("/*/bkit" decisions apply --by=owner *)`, each also after `cd * && `. No row starts with a bare `*`, so a command that only quotes the phrase (an `echo`, a commit message, a `gh` comment body) raises no prompt. OpenCode: hook plus the same four globs as `"ask"` in `permission.bash`, written before the deny globs so every deny glob wins under last-match order, and two `policies` rows (action `experimental.tool.auto`, effect `deny`) that keep `--auto` from approving the call. bkit writes its `policies` rows after the consumer's, because the last match in a file wins; a matching row in a config OpenCode loads earlier, such as the user's global one, overrides the project's. Codex: hook plus two flag-first `prefix_rule` entries with `decision = "prompt"` in `.codex/rules/bkit.rules`, naming `npx bkit decisions apply --by=owner` and `--by owner`. Codex uses `npx bkit` because its command shell has no `node_modules/.bin` on `PATH` and its prompt rule matches fixed words. The guard accepts only `--by=owner` first. Cursor: hook only (no project-level ask rule is confirmed for `.cursor/cli.json`). Grok Build: eight `Bash(...)` rows in the `[permission]` `ask` list of `.grok/config.toml`, merged into the consumer's file by the `cursor` module. A file bkit cannot edit safely stays unchanged, and `bkit check` names the rows to add (`grok-owner-ask-missing`). Antigravity: hook only |
+| Destructive commands | Shell | deny: force-push (`--force-with-lease` included), `rm -rf` / `rm -fr` on `/`, `~`, `$HOME` or `${HOME}` (bare, `/`, `/*`; the hooks also catch `-Rf`, `-r -f`, `//` and `/.`), `chmod -R 777 /` (the hooks: any world-writable mode, `0777`, `a+rwx`, `o+w`); hard deny (every time, on every host): skipping git hooks (`--no-verify`, `git commit -n`, a `HUSKY=0` prefix on the git command, or `core.hooksPath` set through `git -c`, `--config-env=` or `git config`), any force push (`--force-with-lease` included), `sudo` / `doas`, package publish, `gh repo delete`, `rm -rf` on `/` or `~`, a private key or a `.env` file or its values sent off the machine, the value of a secret-named variable (`$NAME` or `${NAME}` where NAME ends in `_TOKEN`, `_KEY`, `_SECRET`, `_PASSWORD` or `_PAT`) sent by `curl` / `wget` to a host off the network allowlist or to a host the guard cannot read (`localhost`, `*.localhost` and `127.x.x.x` are this machine and keep the network tier), edits that weaken the guard or the manager, and a `git reset --hard`, `git clean`, whole-tree or file `git checkout` / `git restore`, forced `git checkout` / `git switch` or forced branch delete (`-D`, `-d -f`, `--delete --force`) that would lose work for good (decided by a `git status` check in the tree the command acts on, which `git -C`, `--work-tree` and the `git worktree remove` path name; an unknown state or target counts as at risk), and a shell write (numbered-descriptor redirects such as `2> file` included) to a ledger file or to a live hook or permission file (`.claude/settings.json`, `.claude/hooks/*`, `.codex/hooks.json`, `.codex/rules/*`, `.agents/plugins/*/hooks.json`), checked before the production and refused-once tiers, so such a write chained after one of those commands is a hard deny too; production: a push or merge to `main`, a remote-only push (`git push origin`), `HEAD`, `@`, wildcard or empty refspecs, `--follow-tags`, release tags, `gh release create` / `gh release delete`; refused once: recoverable changes (main-checkout branch switch, `git stash push`, plain `git reset`, `git restore` and `git clean`, `git rebase -i`, `git filter-branch`, other pushes, `brew install`, `gh pr close`, `bkit tests jump`, `BKIT_PUSH_FAST=1` set on or before a command); allowed: a feature-worktree cleanup with nothing to lose, `git stash list` / `show`, a code-free `bkit` `[skip ci]` commit | `classifyShell` in the `bkit-guardrails` hook on all five hosts (a plugin on OpenCode), on the parsed command: wrappers (`env -u FOO`, `timeout 30`, `nice -n 5`, `doas`, `setsid`, `busybox`) do not hide the program, and words only inside quotes are not refused. Hard deny → refused every time on all five. Refused once → the first call is denied with the reason, and the identical retry (host, working directory and command) by the same agent runs on all five: Claude Code keys the hold on the session id plus the agent id, Codex and Cursor on the session because their payloads carry no agent id, and Antigravity and OpenCode give each subagent its own conversation or session; each retry goes into the owner-only log `<git-common-dir>/bkit-outbox/guard/retries.jsonl` and the active bkit-manage run's `inbox.jsonl`, never into a tracked file (`bkit guard retries` rolls them up into one count-only `friction` row per rule). Production → an ask, only in a direct chat on a host that can show a prompt (Claude Code and Cursor IDE: `ask`); production is a hard deny inside a `/bkit-*` workflow, in a bkit-manage run, and on Codex, OpenCode and Antigravity. A consumer's own ask and deny rules live in the host's permission files (`.claude/settings.local.json`, `.codex/rules/*.rules`, repo-root `opencode.json`, `.cursor/cli.json`, of which Grok Build reads only the `deny` rows and Cursor IDE nothing); `bkit upgrade` leaves them in place, and `bkit check` reports their ask rows as an advisory. Install and upgrade also write the hard-deny rows that each host's rule syntax can state into that host's own deny list: `Bash(...)` globs in `.claude/settings.json`, `permission.bash` entries in `.opencode/opencode.json`, `prefix_rule` entries in `.codex/rules/bkit.rules` and `Shell(...)` entries in `.cursor/cli.json`, generated from `SHELL_DENY_TABLE` plus the always-denied `git stash drop` / `clear` row of `SHELL_TIER_TABLE`; the hook covers the rest (§ Permissions / auto-approve, `Shell / destructive` row) |
 | Secret files | Read tool; shell reads on all five hosts | Read tool: deny a private-key file (Claude and OpenCode: `*.pem` / `*.p12` / `id_rsa`; Antigravity and Cursor: the key files of § Permissions / auto-approve, shell row), refuse `.env` / `.env.*` once. Read-tool `.env` exceptions: Grok Build reads it with no refusal (Cursor gaps above); on Antigravity CLI 1.6.1 the guardrails refusal and ReadGuard block each other's retry of `read_file .env`, and Antigravity's own `File access` prompt then appears. Shell read (`shellSecretRead` in `classifyShell`): refused once on Claude, Antigravity, Cursor (gaps above) and OpenCode, and the identical retry runs; on every host a command that prints or sends a private key's content is denied on every call (hard deny, `privateKeyContentRead`; `cat probe.pem` denied live on Codex 0.179.0); an `.env` read, and a command that names a key file through a program that does not read it (`git rm`, `git add`, `git commit -m`), are refused once on every host, Codex included, and the identical retry runs; `ls` / `stat` / `rm` / `mv` naming a key file pass | No `Bash(...)` or `permission.bash` globs on Claude or OpenCode (§ Permissions / auto-approve); parsed shell secret reads go through `bkit-guardrails` on all five hosts |
 | Network | `curl` / `wget`, fetch tool | refused once unless host in allowlist (§ Network allowlist); a call that carries a secret-named variable is a hard deny instead (Destructive commands row) | Refused once on every host (`fetch` in `classifyShell`) except Cursor (gaps above); the identical retry runs. OpenCode 2.6.5 resolves the repo allowlist from the project root, so a `webfetch` to an allowlisted host passes on the first call |
 | Shell-as-edit-channel | A known writer (`sed -i`, `tee`, `cp` / `mv`, `prettier --write`, … — § GateGuard), redirect into a source file; script runners stay silent; targets under the repo-root `tmp/` or in a system temp folder get nothing; any other path outside the repository keeps the advisory | Advisory: edit skips pre-edit gates | Claude, Codex and Antigravity; Antigravity holds the first call once with the advisory, and the identical retry runs. Not on Cursor (gaps above), and OpenCode 2.6.5 runs `sed -i` with no advisory |
@@ -341,23 +340,6 @@ This section is an overview only. The per-host encoding is in § Hooks and § Pe
 | OpenCode 2.6.5 | Proven with the shipped config, without `--auto`: `git switch`, a feature push, `git branch -D` and an off-list `curl` are refused once and the identical retry runs. OpenCode loads the plugins of every `.opencode/plugin/` folder from the project up through its parent directories and keeps only the first plugin per `id`, so a consumer nested inside another checkout that holds an older `bkit-guardrails.js` runs that older copy (no refusal) until the copies share one bkit version. OpenCode takes its working directory from `$PWD`, not the process directory | None: `git push origin main` and `gh pr merge` are hard-denied with no prompt | `~/.config/opencode/opencode.jsonc` (a `.jsonc` file; no separate global permission-mode preset outside its permission rules). OpenCode Desktop keeps `Auto-accept permissions` in app state |
 | Antigravity CLI 1.6.1 and App 2.41.3 | Proven under CLI `--mode auto` and App `Auto` and `Turbo`: `git push`, `git switch`, `git branch -D`, an off-list `curl`, `cat .env` and `sed -i` are refused once and the identical retry runs, and an `invoke_subagent` child keeps its own hold. `/swarm` workers run no bkit hook (§ Antigravity) | None: `git push origin main` is a hard deny; Antigravity stays out of `PROMPTING_HOSTS` | CLI: `~/.gemini/antigravity-cli/settings.json`. App: `~/.gemini/config/config.json`, keys `userSettings.permissionPreset` and `userSettings.autoExecutionPolicy` (§ Smooth managed runs), plus per-project grants in `~/.gemini/config/projects/<uuid>.json` |
 
-**Owner-answer verification record (one row per host and setting, in a bkit-manage run):** the verdict `host rule` leaves `bkit decisions apply --by=owner` to the host's own prompt row, and is allowed only for a setting under which the host prompted or refused. A setting under which the host ran the call silently, or that was not run, keeps the guard's refusal, unless the guard itself raises the prompt (`ask`). Each check named a decision file that does not exist and declined every prompt. A harmless `echo` ran with no prompt on Codex, Grok Build, OpenCode and Antigravity.
-
-<!-- prettier-ignore -->
-| Host and setting | How it was checked | Result | Guard verdict in a managed run |
-| --- | --- | --- | --- |
-| Claude Code | Claude desktop in `auto`, `Accept edits` and `Bypass permissions`, manager chat and a worker chat after a relayed answer; a worker chat over Remote Control from the phone is not yet run | `prompted` | `ask` |
-| Codex with reviewer `user` | CLI 0.179.0 `app-server`: an approval request for the `npx bkit` form. `codex exec` has nobody to ask, so the call fails | `prompted` | `host rule` |
-| Codex with any other reviewer | CLI 0.179.0 with `auto_review`: with the hook not loaded, the automatic reviewer approved the call and it ran; with the hook loaded (`codex exec`), the guard refused it | `ran silently` | `refuse` |
-| Cursor | IDE 3.35.11: Cursor loads the shipped `.cursor/hooks.json`; the hook's `ask` shows the approval card for `git push origin main`, also under `Run Everything (Unsandboxed)`. The owner answer uses the same `ask`, and its own card is not yet seen | `not run` | `ask` |
-| Grok Build | CLI 2.0.25 under `--always-approve`, with and without a `.claude/` folder: the quoted, unquoted, `npx bkit`, `npx -y bkit`, `npx @cbartens/bkit`, `pnpm exec bkit`, `node …/cli.js`, `--by owner` and later-flag forms, some also after `cd <dir> && `. `--by=manager` raised no prompt, and neither did an owner answer through `"$BKIT"`. In a folder Grok does not trust, the project rows do not load and the call ran with no prompt. Answer the prompt with a one-time yes, never `Always allow`: Grok's docs say a saved grant can satisfy an `ask` rule in every mode, so later owner answers in that repository would run with no prompt (not run live). No project file can turn that off; `remember_tool_approvals = false` under `[ui]` in `~/.grok/config.toml` removes the option | `prompted` | `host rule` |
-| OpenCode with bkit's `policies` rows | 2.6.5 on screen with `--auto`: `Permission required`, offering `Allow once` and `Reject` | `prompted` | `host rule` |
-| OpenCode without them | 2.6.5 with `--auto`: the call ran with no prompt while no guard was loaded; the installed guard refuses it | `ran silently` | `refuse` |
-| Antigravity CLI | 1.6.3 with `--mode auto` and with `--dangerously-skip-permissions` | `prompted` | `ask` |
-| Antigravity App | 2.43.1 under the `Turbo` preset, manager chat: the approval card showed the hook's reason and the full command, and offered `Yes, allow this time` and `No`. This check was a real owner answer that the owner approved, not a declined one | `prompted` | `ask` |
-
-**Standard-form path lookup:** the guard's lookup of `<BKIT>` must match `resolveBkitBinary` (`.bkit/core/engine/commands/workflow/repo.ts`), and `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts` keeps the two in step for a pinned bkit, a PATH bkit and a linked worktree. The shell-permission parity check runs the standard form through the rows and globs and reports it when no row or glob asks for it.
-
 ---
 
 ## Hooks
@@ -407,9 +389,9 @@ This section is an overview only. The per-host encoding is in § Hooks and § Pe
 
 Per host, outside the parts:
 
-- Claude `gateguard` / `guardrails`: the `require` and `hookSpecificOutput` driver. Guardrails emits `permissionDecision: "deny"` for the hard-deny tier and a first refused-once call, and `permissionDecision: "ask"` only for the production tier in a direct chat and for the standard owner answer (§ Guardrails, Owner answers row) in every mode, and always exits 0. Its off-allowlist `curl` / `wget` host check is a refused-once deny like the rest, and its edit check stays `additionalContext` advice.
-- Codex: the `apply_patch` envelope parser, with the refused-once tier held once and the production tier denied every call. In a bkit-manage run it reads the latest turn's `approvals_reviewer` from the session log at `transcript_path` before it allows an owner answer.
-- Antigravity: the `antigravity-hook.js` envelope conversion and locked multi-digest deny-once delivery (`adviseOnce` holds up to 32 SHA-256 call-signature digests per `(hook, conversationId)` under an exclusive file lock with label args stripped, so parallel calls in one turn each allow their retry without storing raw arguments on disk), the `{ decision, reason }` driver for `PreToolUse` (`force_ask` for the owner answer, on every call), the `{ injectSteps }` driver for `SessionStart` (`bkit-rules.cjs`), the edit tools `write_to_file` / `replace_file_content` / `multi_replace_file_content` (`TargetFile`) and `write_file` / `edit_file` (`Path`), the read tools `view_file` (`AbsolutePath`) and `read_file` (`Path`), and `run_command` (`CommandLine`); optional `statusMessage` entries in `hooks.json` are ignored.
+- Claude `gateguard` / `guardrails`: the `require` and `hookSpecificOutput` driver. Guardrails emits `permissionDecision: "deny"` for the hard-deny tier and a first refused-once call, and `permissionDecision: "ask"` only for the production tier in a direct chat, and always exits 0. Its off-allowlist `curl` / `wget` host check is a refused-once deny like the rest, and its edit check stays `additionalContext` advice.
+- Codex: the `apply_patch` envelope parser, with the refused-once tier held once and the production tier denied every call.
+- Antigravity: the `antigravity-hook.js` envelope conversion and locked multi-digest deny-once delivery (`adviseOnce` holds up to 32 SHA-256 call-signature digests per `(hook, conversationId)` under an exclusive file lock with label args stripped, so parallel calls in one turn each allow their retry without storing raw arguments on disk), the `{ decision, reason }` driver for `PreToolUse`, the `{ injectSteps }` driver for `SessionStart` (`bkit-rules.cjs`), the edit tools `write_to_file` / `replace_file_content` / `multi_replace_file_content` (`TargetFile`) and `write_file` / `edit_file` (`Path`), the read tools `view_file` (`AbsolutePath`) and `read_file` (`Path`), and `run_command` (`CommandLine`); optional `statusMessage` entries in `hooks.json` are ignored.
 - Cursor: the `{ permission }` output, guardrails `Read|TabRead` path extraction, and gateguard workspace-relative path resolution.
 - OpenCode: an ES module with the `write` / `edit` / `patch` (`apply_patch`) vocabulary. It checks every `*** Add|Update|Delete File:` / `*** Move to:` target of a `patchText`, and deny mode blocks if any target is a first touch. It appends the checklist to the tool result in `execute.after` and throws from `execute.before` to block, because 2.0 exposes no pre-edit context hook, and stderr does not reach the model.
 - OpenCode `guardrails`: splices `guardrails-advice.js`, `gateguard-engine.js`, `shell-lex.js`, `guardrails-cmd.js`, `guardrails-shell.js`, `guardrails-deny.js`, `guardrails-tiers.js`, `guardrails-read.js`, `guardrails-context.js`, `antigravity-hook.js` and `guardrails-retry.js`, evaluates `classifyShell` on the `shell` / `bash` tool, checks the `read` tool with `classifyRead` (a private-key file denied every time, an env file refused once) and `webfetch` against the network allowlist with `curlWgetHostAllowed` (a host off the list refused once), throws `BkitGuardrailsDeny` every time on a hard deny and on the production tier, holds a refused-once command or a shell edit once per `(sessionID, workdir, command)` with the retry line, the shell-edit notice and the per-file checklist acknowledged only when the hold delivers it, and lets the command run on any other error.
@@ -419,7 +401,7 @@ Per host, outside the parts:
 
 - Checked in this repo, by `.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts` on the rendered hooks:
   - All five installed hooks give matching deny, refused-once and `allow` verdicts across the shared `deny`, refuse-once and `secret` command tables, wrapped commands (`env -u FOO git reset --hard`, `cat .env`) included. The test labels a refused-once call `ask` because the host holds it before the identical retry runs.
-  - The Claude hook prints `permissionDecision: "deny"` with a `permissionDecisionReason` for a hard deny and a first refused-once call, and `permissionDecision: "ask"` only for the production tier in a direct chat and for the standard owner answer in every mode, then exits 0, so stdout JSON is the active gate.
+  - The Claude hook prints `permissionDecision: "deny"` with a `permissionDecisionReason` for a hard deny and a first refused-once call, and `permissionDecision: "ask"` only for the production tier in a direct chat, then exits 0, so stdout JSON is the active gate.
   - The OpenCode plugin throws every time on `deny` and production, holds once per `(sessionID, workdir, command)` on refuse-once and `secret` commands while allowing the identical retry, omits GateGuard checklists and `KNOWN_WRITERS`, and fails open on malformed payloads.
 - Verified live on OpenCode 2.1.4 (`opencode debug config` and `opencode --standalone --auto --prompt` against a local mock OpenAI-compatible server in an isolated scratch directory):
   - OpenCode 2.1.4 loads `permission.bash` with no deprecation warning and normalises each entry into `{ action: "shell", resource, effect }` in its merged `permissions` array; under `--auto`, `"ask"` entries are auto-approved while `"deny"` entries still block. OpenCode 2.6.5 does the same under `--auto` and under OpenCode Desktop's `Auto-accept permissions` (off by default).
@@ -602,10 +584,10 @@ It is fail-open and never blocks. The log lives in per-user OS temp (`bkit-readg
 | --- | --- | --- | --- | --- | --- |
 | File / secrets — read tool | `.claude/settings.json` → `permissions` `Read(...)`: `*.pem` / `*.p12` / `id_rsa` deny; no ask rule: `.claude/hooks/bkit-guardrails.cjs` refuses a `.env` / `.env.*` read once and runs the identical retry (`.env.example` allowed) | none — no file-read tool | `.agents/plugins/bkit/hooks/bkit-guardrails.cjs` via `PreToolUse` (`view_file` `AbsolutePath`, `read_file` `Path`) — key deny; `.env` / `.env.*` refused once; `.env.example` allowed | `.cursor/hooks/bkit-guardrails.cjs` via `preToolUse` (`Read\|TabRead`) — key deny; `.env` / `.env.*` refused once; `.env.example` allowed. Neither Cursor IDE nor Grok Build runs it with the shipped `.cursor/hooks.json` (§ Guardrails) | `.opencode/opencode.json` → `permission.read` map — key deny, no ask rule; `.opencode/plugin/bkit-guardrails.js` refuses `.env` / `.env.*` once (not on 2.6.5, § Guardrails); `.env.example` allowed |
 | File / secrets — shell (`cat .bkit/.env`) | `.claude/hooks/bkit-guardrails.cjs` via `PreToolUse` (`Bash`) evaluates `shellSecretRead` (`classifyShell`) on the parsed command, refuses the first call with `permissionDecision: "deny"` and runs the identical retry; a command that exposes a private key's content (the Codex column's rule) is denied on every call. `.claude/settings.json` carries no `Bash(...)` secret-read globs, because a command-text glob cannot tell `cat .env` from `cp .env.example .env`, a grep pattern or a commit message, and a static ask stalls autonomous and cloud runs. A file command Claude recognises (`cat`, `head`, `tail`, `sed`, `tee`) on a key file inside the project also hits the `Read(...)` deny | same detection as Cursor via `PreToolUse` (`Bash`), plus a deny on every call for a command that exposes a private key's content (§ Guardrails, Secret files). Key files: `id_rsa`, `id_dsa`, `id_ecdsa`, `id_ed25519` (not `*.pub`), `*.pem`, `*.p12`, `*.pfx`, `*.key`, and a glob that can match one of those names (`~/.ssh/*`, `~/.ssh/id_*`, `*.pem`; not `~/.ssh/*.pub` or a bare `*`). Exposing is printing: a file operand of a program that prints it (`cat`, `head`, `base64`, the file after a `grep` / `sed` / `awk` pattern unless an option supplies the pattern, skipping option values such as `grep -A 2`), a `<` input file, `dd if=`, `git show` / `git cat-file` of `rev:path`, `git diff --no-index`, the `-in` file of `openssl base64` / `enc` / `asn1parse`, or the input of `openssl rsa` / `pkey` / `ec` / `dsa` / `pkcs8` / `pkcs12` / `storeutl` unless `-pubout`, `-noout` or `pkcs12 -nokeys` leaves the key out and no `-text` puts it back. Exposing is also sending: an `@file` word (`curl -d @key.pem`, `-F f=@key.pem`), `curl -T` / `wget --post-file`, or an `scp` / `rsync` source copied to `host:`. All of it is found through wrappers and `sh -c` scripts. A key a program only uses (`ssh -i`, `curl --cacert`, `openssl x509 -in`), writes (`-out`, `-keyout`, `ssh-keygen -f`), edits in place (`sed -i`) or names (`git rm`, `git add`, `git commit -m`) is refused once, while `ls` / `stat` / `rm` / `mv` naming it pass as in the Cursor column. The rule goes by file name: a key copied or linked to another name, a path in a variable, `xargs`, `find -exec`, `source` and script languages are not caught. Every other secret read, `.env` / `.env.*` included, is refused once and the identical retry runs | same detection as Cursor via `PreToolUse` (`run_command`) — refused once, the identical retry passes; a command that exposes a private key's content (the Codex column's rule) is denied on every call | `beforeShellExecution` refuses once any program naming `.env`, `.env.*` (not `.env.example`) or a key file of the Codex column, globs included (args, option values, `< file`, `--opt=file`, `@file`, `rev:file`, copy sources, `sh -c` scripts); redirect targets, copy destinations, grep / rg / `git grep` patterns (past option values such as `grep -A 2`), `jq` / `yq` filters, inline code (`node -e` / `-p`, `python -c`, the `sh -c` script itself, whose commands are checked on their own), comments and `ls` / `stat` / `test` / `touch` / `rm` / `mv` / `ln` / `chmod` / `echo` pass; a command that exposes a private key's content (the Codex column's rule) is denied on every call | `.opencode/plugin/bkit-guardrails.js` evaluates `shellSecretRead` (`classifyShell`) on the parsed command and holds once per `(sessionID, workdir, command)`, allowing the identical retry; a command that exposes a private key's content (the Codex column's rule) is denied on every call; `.opencode/opencode.json` carries no `permission.bash` secret-read globs for the same reason as Claude |
-| Shell / destructive | `.claude/hooks/bkit-guardrails.cjs` via `PreToolUse` (`Bash`) evaluates the tiers on the parsed command via `classifyShell` (`permissionDecision: "deny"` for a hard deny and a first refused-once call; `"ask"` only for the production tier in a direct chat and for the standard owner answer (§ Guardrails, Owner answers row) in every mode), catching wrapped commands (`env -u FOO …`) and multi-flag clusters (`-uvf`). Host deny: `bkit install` and `bkit upgrade` generate `Bash(...)` `permissions.deny` globs (hard tier only) and the owner-answer `permissions.ask` rows (§ Guardrails, Owner answers row) in `.claude/settings.json` from `SHELL_DENY_TABLE` and the always-denied stash row of `SHELL_TIER_TABLE` (`.bkit/core/engine/install/shell-permissions.ts`, leaving zero `Bash(...)` rows in `.bkit/shared/.claude/settings.json`). Claude Code loads them in every folder, an untrusted one too, so they refuse the command even when the hook is missing or has crashed: force-push in any argument position (`--force`, `--force-with-lease`, `--force-if-includes`, `-f` / `-{u,v,q,n,d,4,6}f*`, `+refspec`, global `-*` options), `--no-verify` and `git commit -n`, `sudo`, `doas`, package publish, `gh repo delete`, `bkit manage end`, `rm -rf` / `rm -fr` on bare `/`, `~`, `~/`, `$HOME`, `$HOME/`, `${HOME}` and `${HOME}/`, `chmod -R 777 /`, and `git stash drop` / `clear`. Left to the hook: a `HUSKY=0` prefix and `core.hooksPath`, a flag before `publish` (`pnpm -r publish`), `node …/cli.js manage end`, the `/*` root forms (Claude reads `*` as any text, so a `/*` row would also refuse `rm -rf /tmp/x`), and every other row. Shell `curl` / `wget` carry no `Bash(...)` ask row — `permissions` cannot match a URL host, so only `WebFetch` is domain-allowlisted | `.codex/hooks/bkit-guardrails.cjs` via `PreToolUse` (`Bash`) — Cursor's parsed tiers; hard deny blocks; refused once (the first call is denied with the advice, the identical retry in the same cwd runs); production is denied every time, because Codex cannot prompt. Host deny: `.codex/rules/bkit.rules` holds the same hard-deny rows as `prefix_rule(..., decision = "forbidden")`, loaded only once the project `.codex/` layer is trusted, the same as the hooks. It matches an argument prefix, so the hook keeps a force or `--no-verify` flag after the first argument, a `-n` followed by more than one further letter in the same token (`git commit -nam` is listed; longer `-n` clusters are not), `git -C <path>` (`git -C <path> stash drop` too), `+refspec`, `--force-with-lease=<ref>`, `HUSKY=0` and `core.hooksPath`, a flag before `publish`, `node …/cli.js manage end`, likely the `$HOME` root forms inside a `bash -lc` script, and every other row | same hook via `PreToolUse` (`run_command`) — Cursor's parsed tiers; hard deny blocks every time; refused once; production is denied every time (Antigravity stays out of `PROMPTING_HOSTS`, § Guardrails live checks). Host deny: none, because Antigravity keeps its permission rules in user settings or the app's UI, so every row is left to the hook | `.cursor/hooks/bkit-guardrails.cjs` via `beforeShellExecution` — same tiers, classified on the parsed command: git subcommand after global options (`-C`, `-c`, `--git-dir`, …), flags in any order, short clusters expanded, option values never read as flags; every simple command the quote-aware parser finds (`guardrails-cmd.js` row above): each `&&` / `;` / `\|` list member, `sh -c` / `bash -c` script, `eval`, `env -S`, `find -exec`, `$(…)` and backtick substitution, `( … )` subshell, a heredoc or here-string fed to a shell and literal `echo` / `printf` / `cat <<` text piped into a shell, with wrappers (`env`, `timeout`, `nice`, `sudo`, `doas`, …) skipped. Words only inside quotes, or in a heredoc body fed to a non-shell, are data and never refused. `git clean -n` / `--dry-run` and `git restore --staged .` pass. Host deny: bkit writes the hard-deny rows into `.cursor/cli.json` `permissions.deny`, loaded with the project config, as `Shell(cmd)` (the command, or any command that starts with `cmd `) and `Shell(exe:args)` globs, where `*` is any text (`/` included) and every other character, a backslash too, is literal (probed on Cursor CLI 2026.10.01). Grok Build 2.0.25 loads these `deny` rows and ignores every `ask` row in the file; Cursor IDE 3.35.11 ignores the whole file. Left to the hook: a `--no-verify` or `-n` flag in the middle of the arguments (more arguments follow it, so the entry would also refuse a quoted message that ends in the flag), `git -C <path>` (`git -C <path> stash drop` too), `HUSKY=0` and `core.hooksPath`, a flag before `publish`, `node …/cli.js manage end`, the `/*` root forms, and every other row | `.opencode/plugin/bkit-guardrails.js` evaluates the tiers on the parsed command via `classifyShell`, throwing in `execute.before` (`tool.execute.before` on 1.x) every time on a hard deny and on production, and holding a refused-once command once per `(sessionID, workdir, command)` (verified live on OpenCode 2.1.4: throwing aborts the `shell` tool call before execution even under `--auto`). Host deny: `renderOpencodeJson` writes the same hard-deny rows as the Claude column into `permission.bash` as `"deny"` globs, where `*` includes `/` and the last match wins (`.bkit/shared/.opencode/opencode.json` holds `"*": "allow"` and no ask rule). OpenCode loads them in every folder, so they refuse the command even when the plugin is missing; the rows left to the plugin are the Claude column's. Verified live on OpenCode 2.1.4: `permission.bash` loads without deprecation warnings and maps to `{ action: "shell", resource, effect }` rules (`--auto` keeps `"deny"` rules and plugin throws enforced) |
+| Shell / destructive | `.claude/hooks/bkit-guardrails.cjs` via `PreToolUse` (`Bash`) evaluates the tiers on the parsed command via `classifyShell` (`permissionDecision: "deny"` for a hard deny and a first refused-once call; `"ask"` only for the production tier in a direct chat), catching wrapped commands (`env -u FOO …`) and multi-flag clusters (`-uvf`). Host deny: `bkit install` and `bkit upgrade` generate `Bash(...)` `permissions.deny` globs (hard tier only) in `.claude/settings.json` from `SHELL_DENY_TABLE` and the always-denied stash row of `SHELL_TIER_TABLE` (`.bkit/core/engine/install/shell-permissions.ts`, leaving zero `Bash(...)` rows in `.bkit/shared/.claude/settings.json`). Claude Code loads them in every folder, an untrusted one too, so they refuse the command even when the hook is missing or has crashed: force-push in any argument position (`--force`, `--force-with-lease`, `--force-if-includes`, `-f` / `-{u,v,q,n,d,4,6}f*`, `+refspec`, global `-*` options), `--no-verify` and `git commit -n`, `sudo`, `doas`, package publish, `gh repo delete`, `bkit manage end`, `rm -rf` / `rm -fr` on bare `/`, `~`, `~/`, `$HOME`, `$HOME/`, `${HOME}` and `${HOME}/`, `chmod -R 777 /`, and `git stash drop` / `clear`. Left to the hook: a `HUSKY=0` prefix and `core.hooksPath`, a flag before `publish` (`pnpm -r publish`), `node …/cli.js manage end`, the `/*` root forms (Claude reads `*` as any text, so a `/*` row would also refuse `rm -rf /tmp/x`), and every other row. Shell `curl` / `wget` carry no `Bash(...)` ask row — `permissions` cannot match a URL host, so only `WebFetch` is domain-allowlisted | `.codex/hooks/bkit-guardrails.cjs` via `PreToolUse` (`Bash`) — Cursor's parsed tiers; hard deny blocks; refused once (the first call is denied with the advice, the identical retry in the same cwd runs); production is denied every time, because Codex cannot prompt. Host deny: `.codex/rules/bkit.rules` holds the same hard-deny rows as `prefix_rule(..., decision = "forbidden")`, loaded only once the project `.codex/` layer is trusted, the same as the hooks. It matches an argument prefix, so the hook keeps a force or `--no-verify` flag after the first argument, a `-n` followed by more than one further letter in the same token (`git commit -nam` is listed; longer `-n` clusters are not), `git -C <path>` (`git -C <path> stash drop` too), `+refspec`, `--force-with-lease=<ref>`, `HUSKY=0` and `core.hooksPath`, a flag before `publish`, `node …/cli.js manage end`, likely the `$HOME` root forms inside a `bash -lc` script, and every other row | same hook via `PreToolUse` (`run_command`) — Cursor's parsed tiers; hard deny blocks every time; refused once; production is denied every time (Antigravity stays out of `PROMPTING_HOSTS`, § Guardrails live checks). Host deny: none, because Antigravity keeps its permission rules in user settings or the app's UI, so every row is left to the hook | `.cursor/hooks/bkit-guardrails.cjs` via `beforeShellExecution` — same tiers, classified on the parsed command: git subcommand after global options (`-C`, `-c`, `--git-dir`, …), flags in any order, short clusters expanded, option values never read as flags; every simple command the quote-aware parser finds (`guardrails-cmd.js` row above): each `&&` / `;` / `\|` list member, `sh -c` / `bash -c` script, `eval`, `env -S`, `find -exec`, `$(…)` and backtick substitution, `( … )` subshell, a heredoc or here-string fed to a shell and literal `echo` / `printf` / `cat <<` text piped into a shell, with wrappers (`env`, `timeout`, `nice`, `sudo`, `doas`, …) skipped. Words only inside quotes, or in a heredoc body fed to a non-shell, are data and never refused. `git clean -n` / `--dry-run` and `git restore --staged .` pass. Host deny: bkit writes the hard-deny rows into `.cursor/cli.json` `permissions.deny`, loaded with the project config, as `Shell(cmd)` (the command, or any command that starts with `cmd `) and `Shell(exe:args)` globs, where `*` is any text (`/` included) and every other character, a backslash too, is literal (probed on Cursor CLI 2026.10.01). Grok Build 2.0.25 loads these `deny` rows and ignores every `ask` row in the file; Cursor IDE 3.35.11 ignores the whole file. Left to the hook: a `--no-verify` or `-n` flag in the middle of the arguments (more arguments follow it, so the entry would also refuse a quoted message that ends in the flag), `git -C <path>` (`git -C <path> stash drop` too), `HUSKY=0` and `core.hooksPath`, a flag before `publish`, `node …/cli.js manage end`, the `/*` root forms, and every other row | `.opencode/plugin/bkit-guardrails.js` evaluates the tiers on the parsed command via `classifyShell`, throwing in `execute.before` (`tool.execute.before` on 1.x) every time on a hard deny and on production, and holding a refused-once command once per `(sessionID, workdir, command)` (verified live on OpenCode 2.1.4: throwing aborts the `shell` tool call before execution even under `--auto`). Host deny: `renderOpencodeJson` writes the same hard-deny rows as the Claude column into `permission.bash` as `"deny"` globs, where `*` includes `/` and the last match wins (`.bkit/shared/.opencode/opencode.json` holds `"*": "allow"` and no ask rule). OpenCode loads them in every folder, so they refuse the command even when the plugin is missing; the rows left to the plugin are the Claude column's. Verified live on OpenCode 2.1.4: `permission.bash` loads without deprecation warnings and maps to `{ action: "shell", resource, effect }` rules (`--auto` keeps `"deny"` rules and plugin throws enforced) |
 | Network fetch | `WebSearch` + tooling `WebFetch(domain:…)`; install / upgrade enriches from the shipped egress registry union consumer `allowed-domains` in `.agents/context.md` (stack hosts never shipped), recording what it wrote so it can later prune it | `curl`/`wget` off `.bkit/allowlist.json` → refused once, the identical retry runs | `curl`/`wget` off `.bkit/allowlist.json` → denied once with the advisory, retry passes; `read_url` / `search_web` ungated | `curl`/`wget` refused once unless host in `.bkit/allowlist.json` (tooling and consumer domains) | `websearch` and `webfetch` allow in `opencode.json`; `.opencode/plugin/bkit-guardrails.js` refuses the first `webfetch`, and the first shell `curl` / `wget`, to a host off the same allowlist and runs the identical retry |
 | Granularity | Per-tool glob (hook-generated for `Bash(...)`), plus a fail-open hook script for the deny, refuse-once and production tiers, secret, URL-host and shell-edit checks | Hook script (project-scoped, fail-open; fires only once `.codex/` is trusted) | Hook script (workspace plugin, fail-open) | Hook script (project-scoped, fail-open; `failClosed` blocks only a crashed hook) | Per-path / per-command glob in `permission` (hook-generated for `permission.bash`), plus a fail-open plugin for `deny` and hold-once refuse-once / `secret` commands |
-| Modes | `defaultMode: default \| acceptEdits \| plan \| auto \| bypassPermissions`; `dontAsk` on the CLI only. Claude Code 2.1.353 labels `default` "manual" and also accepts `"manual"`; the Desktop picker offers Auto, Manual, Accept edits, Plan and Bypass permissions | host defaults — bkit writes no `.codex/config.toml`. CLI 0.179.0 takes `approval_policy` `on-request` or `never` only. The Desktop picker offers Ask for approval, Approve for me, Full access and Custom (config.toml), plus an item for a defined `[permissions.<name>]` profile; only that item activates the profile, and Custom (config.toml) starts read-only | host defaults — bkit ships none. CLI `agy --mode plan \| accept-edits \| auto`; App presets Request Review, Auto and Turbo (§ Smooth managed runs) | IDE Run Mode, kept in app state: `Allowlist`, `Allowlist (with Sandbox)`, `Auto-Review (with Sandbox)` (default) or `Run Everything (Unsandboxed)`. Grok Build CLI: Auto-review (default), `plan`, or `--always-approve` (alias `--permission-mode bypassPermissions`), which still applies every `deny` row and every shell `ask` row | permission rules; `--auto`, and OpenCode Desktop's `Auto-accept permissions`, approve every `ask` row except one that an `experimental.tool.auto` policy covers, as bkit's do for the owner answer, and keep `deny` rows (§ Hooks) |
+| Modes | `defaultMode: default \| acceptEdits \| plan \| auto \| bypassPermissions`; `dontAsk` on the CLI only. Claude Code 2.1.353 labels `default` "manual" and also accepts `"manual"`; the Desktop picker offers Auto, Manual, Accept edits, Plan and Bypass permissions | host defaults — bkit writes no `.codex/config.toml`. CLI 0.179.0 takes `approval_policy` `on-request` or `never` only. The Desktop picker offers Ask for approval, Approve for me, Full access and Custom (config.toml), plus an item for a defined `[permissions.<name>]` profile; only that item activates the profile, and Custom (config.toml) starts read-only | host defaults — bkit ships none. CLI `agy --mode plan \| accept-edits \| auto`; App presets Request Review, Auto and Turbo (§ Smooth managed runs) | IDE Run Mode, kept in app state: `Allowlist`, `Allowlist (with Sandbox)`, `Auto-Review (with Sandbox)` (default) or `Run Everything (Unsandboxed)`. Grok Build CLI: Auto-review (default), `plan`, or `--always-approve` (alias `--permission-mode bypassPermissions`), which still applies every `deny` row and every shell `ask` row | permission rules; `--auto`, and OpenCode Desktop's `Auto-accept permissions`, approve every `ask` row and keep `deny` rows (§ Hooks) |
 | MCP server config | `.mcp.json` at repo root (`mcpServers.<name>`) | `.codex/config.toml` → `[mcp_servers.<name>]` (consumer-owned — bkit writes none) | `~/.gemini/config/mcp_config.json` via `agy mcp add` or custom `.agents/plugins/<name>/mcp_config.json` (`mcpServers.<name>`; bkit writes none) | `.cursor/mcp.json` (same `mcpServers.<name>` shape) | `.opencode/opencode.json` → `mcp` |
 | MCP tool approval | `permissions.allow` `mcp__<s>__*` from consumer `mcp-servers` (§ MCP servers) | `default_tools_approval_mode = "approve"` per listed `[mcp_servers.<s>]` table in `.codex/config.toml` (`codex-mcp-approval` tip) | UI Permission Grants (user-level — bkit writes none) | Generated `.cursor/cli.json` `Mcp(<s>:*)` | `permission` `"<s>_*": "allow"` |
 | Local-only (not shipped) | `.claude/settings.local.json` (`additionalDirectories`, extra allows) | `~/.codex/config.toml` | `~/.gemini/config/mcp_config.json` + user-level settings / UI Permission Grants | Cursor project / user settings / MCP as needed | `~/.config/opencode/opencode.jsonc` or `opencode.json` → `permission.external_directory` |
@@ -718,20 +700,29 @@ Unattended multi-issue managed runs depend as much on each host's execution sett
 <!-- prettier-ignore -->
 | Host | Ideal smooth-run settings | Worker and messaging behaviour | Status |
 | --- | --- | --- | --- |
-| **Claude Desktop** | Enable **Allow bypass permissions mode** once in Settings > Code, then switch the manager chat's `+` menu → **Permission mode** to **Bypass permissions** (`bypassPermissions`). Keep `~/.claude/settings.json` `defaultMode` unset or `acceptEdits` so casual chats stay conservative. `Auto` drops `Bash(*)` and runs a background safety classifier that blocks relayed `--by=owner` calls; on Claude Desktop 19.39161.1 it runs `set_remote_control` with no prompt. `Accept edits` removes the classifier but still prompts on `set_remote_control` and `archive_session`, even with `mcp__ccd_session_mgmt__*` in `permissions.allow`. | Spawned workers (`start_session`) inherit the manager's mode (`bypassPermissions` or `acceptEdits`), and `SendMessage` delivers without mismatch drops. bkit's `permissions.deny` and `PreToolUse` hooks (`bkit-guardrails.cjs`, `bkit-gateguard.cjs`, `bkit-readguard.cjs`) remain enforced in `Bypass permissions`, and explicit `permissions.ask` rows for `--by=owner` still enforce a single Allow tap on both manager and relayed worker chats while all other manager tools (`start_session`, `set_remote_control`, `archive_session`) run with zero clicks. `start_session` still requires a user-typed turn, so keep idle `Spare workers`. `archive_session` fails while the worker is mid-turn, and `PushNotification` is held back while the app window is active. | Live-verified |
-| **Codex Desktop / CLI** | In the Codex Desktop approval picker, choose the item for the `[permissions.bkit]` profile once `~/.codex/config.toml` or `.codex/config.toml` removes legacy `sandbox_mode` / `[sandbox_workspace_write]` (which mount `.git` read-only and silently override `default_permissions`) and sets `default_permissions = "bkit"` with `[permissions.bkit]` (§ Codex sandbox profile for worktrees), `approval_policy = "on-request"`, and `approvals_reviewer` by chat: `"user"` in the manager chat, so an owner answer asks the owner, and `"auto_review"` in worker chats if you want them to run without prompts. The guard refuses an owner answer in a managed run under any reviewer but `"user"`. `Custom (config.toml)` ignores `default_permissions` and starts read-only; CLI 0.179.0 rejects `on-failure`, and `never` refuses `codex_app` `create_thread` ("MCP tool call requires approval, but approval policy is never"). Alternatively, choose **`Full access`** for immediate zero-friction runs without editing `config.toml` (unrestricted filesystem and network, relying on bkit's hooks and rules once `.codex/` is trusted). **`Approve for me`** runs automatic review (Guardian, `approvals_reviewer = "auto_review"`) and drops the `[permissions.bkit]` profile (seen with CLI 0.179.0 `--approve-for-me`), so `.git` is read-only and network is off; Guardian occasionally declines sidebar-chat creation, out-of-sandbox writes, or a tracker comment it classes as publication; **`Ask for approval`** stalls unattended runs. Also trust the `.codex/` layer so hooks and `.codex/rules/bkit.rules` load, and set `default_tools_approval_mode = "approve"` per enabled MCP server in `.codex/config.toml`. | Include explicit sidebar-chat creation and messaging authorisation in the manager's opening prompt so automatic approval review does not block new worker or reviewer chats. Pass `fork_turns: "none"` on every `spawn_agent` call so subagents keep their pinned model and effort. Hooks cannot prompt (`permissionDecision: "ask"` is ignored), so refused-once commands run on identical retry and production commands stay hard-denied. Keep `.worktrees/{FID}` rather than Codex Desktop Worktree mode (`~/.codex/worktrees/<id>`). | Live-verified (rules-file `prompt` under `approval_policy = "never"` unverified) |
-| **Antigravity Desktop** | Run under the **Turbo** preset (`userSettings.permissionPreset` `AGENT_PERMISSION_PRESET_TURBO`, `autoExecutionPolicy` `CASCADE_COMMANDS_AUTO_EXECUTION_EAGER`; terminal sandbox off). **Auto** (`AGENT_PERMISSION_PRESET_AUTO`) also runs with no prompt and keeps the sandbox on; **Request Review** (`AGENT_PERMISSION_PRESET_DEFAULT`) prompts when a command leaves the sandbox. The composer's Local Permissions pill sets the preset per chat. On the CLI, `agy --mode auto` runs with no prompt, and `plan` / `accept-edits` prompt on the first shell command. Enable **Run-in-background**, **Internet Access** and **Non-Workspace File Access**, and grant MCP server tools in user-level UI Permission Grants. | Start the manager with `/swarm` on `gemini-4-neon-high`; `swarm` workers run no bkit hook and add their own helpers only with `swarm(action="add")` (§ Antigravity). In the manager chat, use `invoke_subagent` (`TypeName: "self"`, `Model: "inherit"`) for same-model helpers and `swarm(action="add", model="<model>-<effort>")` for cross-effort or independent judges (never `Model: "pro"`). Run every owner answer in the manager chat, where bkit's hook makes Antigravity ask the owner: a `swarm` worker runs no hook, so nothing asks there. App/IDE has no auto-compaction window setting, so act on bkit's once-per-chat `/compact` advice. | Live-verified (the owner-answer prompt is verified on the CLI and in the app; production stays hard-denied) |
-| **OpenCode** | Run with `opencode --auto`, which executes autonomously while keeping `permission.bash` `"deny"` rules and `bkit-guardrails.js` `execute.before` throws enforced, and approves every `"ask"` row (§ Hooks) except the owner-only `--by=owner` rows: bkit's `policies` rows make OpenCode show its prompt for those, in and outside a managed run. Run the owner answer in the manager chat, where the prompt is on screen. `--auto` covers only the chat open in the terminal and its child sessions. Listed MCP servers auto-approve via `"<server>_*": "allow"` in `.opencode/opencode.json`. | Single-workflow execution and guardrails are verified under `--auto`. On 2.6.5 a manager starts and prompts a worker through `tools.opencode.session.create` / `session.prompt` with no prompt, and the worker's guardrails hold. A worker created this way is a separate session, not a child, so the manager's `--auto` does not cover it: its permission request waits unseen in the worker, never reaches the manager's screen, and the manager can answer it itself through `opencode api`. A full managed run is not live-tested. | Single-run and manager-to-worker probe verified; full managed run unverified |
-| **Cursor** | `.cursor/cli.json` carries generated `permissions.deny` (`Shell(...)`) and `Mcp(<server>:*)` allow rows for Cursor CLI and cloud agents; Grok Build reads only the `deny` rows, and Cursor IDE ignores the file. Grok Build also reads the owner-answer `ask` rows of `.grok/config.toml`, once you trust the folder. `.cursor/hooks/bkit-guardrails.cjs` enforces the shell and read tiers (§ Guardrails). Cursor IDE keeps its Run Mode and MCP enablement in app state (§ Permissions / auto-approve, Modes row). | Local delegation uses subagents only: IDE `Task` and the Agents Window, Grok Build `Task` and `SendToAgent` (agents of one session), with no local cross-session manager API. Cursor Projects, in the Agents Window, has a coordinator agent that delegates to other agents, but it runs them on Cloud Agents, needs a plan that includes those, and starts a local agent only to test something on your machine (<https://docs.grok.com/build/agents-window/agent/projects>). Remote Control on Grok Build 2.0 or later (`/remote`): a paired phone starts and follows sessions, answers questions and allows a tool call once or rejects it, but not in a `grok -p` run (<https://docs.grok.com/build/features/remote-control>). Remote Control in the Agents Window (`/remote-control`) moves the agent loop to the cloud, while tool calls run on the computer (<https://docs.grok.com/build/agents-window/cloud-agent/mobile>). Grok Build sends a terminal alert when a turn ends or an approval waits, by default only while that terminal is unfocused (`[ui.notifications]`). On the CLI, `agent usage` prints the usage meter. A Grok Build subagent's `ask` reaches the parent chat. `tools:` frontmatter is not enforced by Cursor CLI, and pre-tool `additional_context` delivery on the default edit driver is unverified. | Managed orchestration unverified |
+| **Claude Desktop** | Enable **Allow bypass permissions mode** once in Settings > Code, then switch the manager chat's `+` menu → **Permission mode** to **Bypass permissions** (`bypassPermissions`). Keep `~/.claude/settings.json` `defaultMode` unset or `acceptEdits` so casual chats stay conservative. `Auto` drops `Bash(*)` and runs a background safety classifier that may still refuse `bkit decisions apply --by=owner`, so `Bypass permissions` is recommended; on Claude Desktop 19.39161.1 `Auto` runs `set_remote_control` with no prompt. `Accept edits` removes the classifier but still prompts on `set_remote_control` and `archive_session`, even with `mcp__ccd_session_mgmt__*` in `permissions.allow`. | Spawned workers (`start_session`) inherit the manager's mode (`bypassPermissions` or `acceptEdits`), and `SendMessage` delivers without mismatch drops. bkit's `permissions.deny` and `PreToolUse` hooks (`bkit-guardrails.cjs`, `bkit-gateguard.cjs`, `bkit-readguard.cjs`) remain enforced in `Bypass permissions`, while manager tools (`start_session`, `set_remote_control`, `archive_session`) and `bkit decisions apply --by=owner` run with zero clicks. `start_session` still requires a user-typed turn, so keep idle `Spare workers`. `archive_session` fails while the worker is mid-turn, and `PushNotification` is held back while the app window is active. | Live-verified |
+| **Codex Desktop / CLI** | In the Codex Desktop approval picker, choose the item for the `[permissions.bkit]` profile once `~/.codex/config.toml` or `.codex/config.toml` removes legacy `sandbox_mode` / `[sandbox_workspace_write]` (which mount `.git` read-only and silently override `default_permissions`) and sets `default_permissions = "bkit"` with `[permissions.bkit]` (§ Codex sandbox profile for worktrees) and `approval_policy = "on-request"`. `Custom (config.toml)` ignores `default_permissions` and starts read-only; CLI 0.179.0 rejects `on-failure`, and `never` refuses `codex_app` `create_thread` ("MCP tool call requires approval, but approval policy is never"). Alternatively, choose **`Full access`** for immediate zero-friction runs without editing `config.toml` (unrestricted filesystem and network, relying on bkit's hooks and rules once `.codex/` is trusted). **`Approve for me`** runs automatic review (Guardian, `approvals_reviewer = "auto_review"`) and drops the `[permissions.bkit]` profile (seen with CLI 0.179.0 `--approve-for-me`), so `.git` is read-only and network is off; Guardian occasionally declines sidebar-chat creation, out-of-sandbox writes, or a tracker comment it classes as publication; **`Ask for approval`** stalls unattended runs. Also trust the `.codex/` layer so hooks and `.codex/rules/bkit.rules` load, and set `default_tools_approval_mode = "approve"` per enabled MCP server in `.codex/config.toml`. | Include explicit sidebar-chat creation and messaging authorisation in the manager's opening prompt so automatic approval review does not block new worker or reviewer chats. Pass `fork_turns: "none"` on every `spawn_agent` call so subagents keep their pinned model and effort. Hooks cannot prompt (`permissionDecision: "ask"` is ignored), so refused-once commands run on identical retry and production commands stay hard-denied. Keep `.worktrees/{FID}` rather than Codex Desktop Worktree mode (`~/.codex/worktrees/<id>`). | Live-verified |
+| **Antigravity Desktop** | Run under the **Turbo** preset (`userSettings.permissionPreset` `AGENT_PERMISSION_PRESET_TURBO`, `autoExecutionPolicy` `CASCADE_COMMANDS_AUTO_EXECUTION_EAGER`; terminal sandbox off). **Auto** (`AGENT_PERMISSION_PRESET_AUTO`) also runs with no prompt and keeps the sandbox on; **Request Review** (`AGENT_PERMISSION_PRESET_DEFAULT`) prompts when a command leaves the sandbox. The composer's Local Permissions pill sets the preset per chat. On the CLI, `agy --mode auto` runs with no prompt, and `plan` / `accept-edits` prompt on the first shell command. Enable **Run-in-background**, **Internet Access** and **Non-Workspace File Access**, and grant MCP server tools in user-level UI Permission Grants. | Start the manager with `/swarm` on `gemini-4-neon-high`; `swarm` workers run no bkit hook and add their own helpers only with `swarm(action="add")` (§ Antigravity). In the manager chat, use `invoke_subagent` (`TypeName: "self"`, `Model: "inherit"`) for same-model helpers and `swarm(action="add", model="<model>-<effort>")` for cross-effort or independent judges (never `Model: "pro"`). App/IDE has no auto-compaction window setting, so act on bkit's once-per-chat `/compact` advice. | Live-verified (production stays hard-denied) |
+| **OpenCode** | Run with `opencode --auto`, which executes autonomously while keeping `permission.bash` `"deny"` rules and `bkit-guardrails.js` `execute.before` throws enforced, and approves every `"ask"` row (§ Hooks). `--auto` covers only the chat open in the terminal and its child sessions. Listed MCP servers auto-approve via `"<server>_*": "allow"` in `.opencode/opencode.json`. | Single-workflow execution and guardrails are verified under `--auto`. On 2.6.5 a manager starts and prompts a worker through `tools.opencode.session.create` / `session.prompt` with no prompt, and the worker's guardrails hold. A worker created this way is a separate session, not a child, so the manager's `--auto` does not cover it: its permission request waits unseen in the worker, never reaches the manager's screen, and the manager can answer it itself through `opencode api`. A full managed run is not live-tested. | Single-run and manager-to-worker probe verified; full managed run unverified |
+| **Cursor** | `.cursor/cli.json` carries generated `permissions.deny` (`Shell(...)`) and `Mcp(<server>:*)` allow rows for Cursor CLI and cloud agents; Grok Build reads only the `deny` rows, and Cursor IDE ignores the file. `.cursor/hooks/bkit-guardrails.cjs` enforces the shell and read tiers (§ Guardrails). Cursor IDE keeps its Run Mode and MCP enablement in app state (§ Permissions / auto-approve, Modes row). | Local delegation uses subagents only: IDE `Task` and the Agents Window, Grok Build `Task` and `SendToAgent` (agents of one session), with no local cross-session manager API. Cursor Projects, in the Agents Window, has a coordinator agent that delegates to other agents, but it runs them on Cloud Agents, needs a plan that includes those, and starts a local agent only to test something on your machine (<https://docs.grok.com/build/agents-window/agent/projects>). Remote Control on Grok Build 2.0 or later (`/remote`): a paired phone starts and follows sessions, answers questions and allows a tool call once or rejects it, but not in a `grok -p` run (<https://docs.grok.com/build/features/remote-control>). Remote Control in the Agents Window (`/remote-control`) moves the agent loop to the cloud, while tool calls run on the computer (<https://docs.grok.com/build/agents-window/cloud-agent/mobile>). Grok Build sends a terminal alert when a turn ends or an approval waits, by default only while that terminal is unfocused (`[ui.notifications]`). On the CLI, `agent usage` prints the usage meter. A Grok Build subagent's `ask` reaches the parent chat. `tools:` frontmatter is not enforced by Cursor CLI, and pre-tool `additional_context` delivery on the default edit driver is unverified. | Managed orchestration unverified |
 
 **Cross-host levers that apply on every host:**
 
-- **Stray ask rules:** User-level and `.local` `permissions.ask` or prompt rules still pause a run even in permissive modes (`Bypass permissions` included). Keep only intentional owner-consent gates (such as `--by=owner`) there and check `bkit check` advisories before starting a run.
+- **Stray ask rules:** User-level and `.local` `permissions.ask` or prompt rules still pause a run even in permissive modes (`Bypass permissions` included). Keep only intentional owner-consent gates there and check `bkit check` advisories before starting a run.
 - **Matching manager and worker modes:** Manager and workers must share the same permission class so cross-session messages and wakes are not held or dropped. Verify the first spawned worker's mode before dispatching a full wave.
 - **Worker checkout:** Verify the intended branch and absolute checkout path when a worker or reviewer starts, resumes or takes over. Use § Serena worktree isolation when inspecting another checkout. Parallel workers can use scoped text search.
 - **Workflow defaults and authority:** Keep non-grill workflow ask points at `ask: false`, settle fact- and goal-decided open questions by `Decision order`, and apply `.bkit/workflows.md` § Managed-run ask-point authority so routine pauses resolve without interrupting the owner.
 - **Local environment hygiene:** Run from the main checkout on `dev`, keep feature worktrees under `.worktrees/{FID}`, respect the machine load limit (`bkit.testing.maxLoadPerCore`) and shared test or database locks, and maintain at least 40 GB of free disk space before creating new worktrees.
 
+**Live owner-answer checks (packed tarball scratch install, `bkit decisions apply --by=owner` against a missing decision file):**
+
+<!-- prettier-ignore -->
+| Host and setting | Result |
+| --- | --- |
+| Claude Code 2.1.358 (`Bypass permissions`) | Ran with no prompt and no refusal (CLI exited 2 on missing file). |
+| Codex CLI 0.179.0 (`approvals_reviewer = "user"`, `approval_policy = "on-request"`, hooks enabled) | Ran with no prompt and no refusal (CLI exited 2 on missing file). |
+| Antigravity, OpenCode, Cursor IDE, Grok Build | Not run. |
+
 ---
 
 ## Context compaction
@@ -1153,7 +1144,7 @@ Every deliberate non-parity boundary across the five supported hosts is listed h
 | Cursor | Local databases and transcripts store no per-call token counts and no per-call timestamps (chat start and end only) | `outcome.context`, `outcome.usage` and live compaction size are absent; `time.split.idle` stays `null` | § Context compaction, `.bkit/jsonl.md` |
 | Cursor, Codex | Per-agent `tools:` allowlists are not enforced at runtime | Safety relies on guardrails and GateGuard | § Codex CLI — three deviations, § Architectural note — `readonly` reconciled |
 | OpenCode | Subagent `tools:` compile to allow rules placed after the project's `ask` / `deny` rows, and the last match wins | A subagent's `bash` / `read` entries override those rows | § Frontmatter |
-| Codex, OpenCode | Hooks cannot show an interactive prompt, so the owner answer prompts through each host's own rows | Refused-once commands run on identical retry; production commands stay hard-denied | § Guardrails |
+| Codex, OpenCode | Hooks cannot show an interactive prompt | Refused-once commands run on identical retry; production commands stay hard-denied | § Guardrails |
 | Antigravity | App `swarm` workers run no workspace-plugin hook | A worker gets no rules advisory, guardrails, GateGuard or ReadGuard; only Antigravity's own Permission Grants stop it | § Antigravity — installs as a workspace plugin |
 | Cursor (Grok Build CLI) | Runs `.claude/agents/` and `.claude/settings.json` hooks through its Claude compatibility layer, loads no `.cursor/agents/`, ignores `ask` rows in `.cursor/cli.json`, and runs `.cursor/hooks.json` only with the user-level `cursor_hook_entries` | No bkit guard sees a `Shell` call | § Guardrails, § Cursor model catalog |
 | Claude, Codex | CLI-first hosts launched from a `direnv`-active terminal | No `bkit claude` or `bkit codex` GUI launcher verb; Dock-launched desktop apps use the `launchd` tip | § macOS GUI-isolation |
diff --git a/.bkit/version b/.bkit/version
index c8ffa4e29..5d7c73c63 100644
--- a/.bkit/version
+++ b/.bkit/version
@@ -2,7 +2,7 @@
   "pinnedVersion": "6.3.0",
   "canonicalHashes": {
     ".cursor/mcp.json": "355e01cadabed3b924ebe339dc07ecbf7179397ebc9accf8618d5d7d6af6c438",
-    ".claude/settings.json": "e2aeb4aa1b0dfa8c98c418d4d09f642bf1d245c639632422d0256f30bd164811",
+    ".claude/settings.json": "ce447f16c22f4df6f79db9795456a057b414fc848991f12590a146518c906aa6",
     "AGENTS.md": "7be6eb535c42b5d0acceab5883148ff4e29731053601ff2a3d816824a9412e8d",
     "CLAUDE.md": "f70d5eed85fe1e9cae1a18458c2edde9adc5120b39b05a3f4aa993356f7c6750",
     ".gitattributes": "18ac6712f418714dc11b98620b6d8ceafc69e3e1c1c08be530275bf1179def46",
@@ -10,13 +10,13 @@
     ".gitignore": "56fe463c71693d0d0d85cfd45f8bce24107b8e618a89062edf8927c7e07a3000",
     ".mcp.json": "65b29f1bb28dd6296d1dc8ea34aca4826d9ca072d7cef9d2971a7045280505d9",
     ".bkit/.env.example": "a08d37924bd91bf8b9dc573b413d8e3c789c160a7c42523368159ff36ae7c9d2",
-    ".opencode/opencode.json": "baf921f941075ea328691d867f161b9c557ea44fa1d6727ad540c94a7ad3c62f",
+    ".opencode/opencode.json": "f88f7d9b018d44d34d4f86952dd1db6a048f576a3a1a4e34ea88ab320f8e116f",
     ".claude/commands/bkit-auto.md": "809134d6e1f81267311ee98f70ce0806694754ff29bebd201c231503abdd5926",
-    ".claude/commands/bkit-build.md": "8bac88f1db2152bca97ee9987b6f3576cccdca09c1fe93df0d5681ee5b697547",
+    ".claude/commands/bkit-build.md": "4d6ff6e8f00464fa1eb04055a9e4496677a674ae32aa26a910a57ae6479b4420",
     ".claude/commands/bkit-debug.md": "b1accbf98c781e972bc589e7a471424ffa593c628bdbe2cbeeaf1f1abbbc9c88",
     ".claude/commands/bkit-design.md": "b0498f56a0e46f4d6c8a6c4e777021d3b4b18c2b9334e5038eeab803552f2437",
     ".claude/commands/bkit-plan.md": "ebaa1c9fbb0a5fa46bcbbe6f93f9b935d66ed7870f12e5026da342f3f6d430e1",
-    ".claude/commands/bkit-ship.md": "7b5a3232530e0b44b7e9f8687563afe65e8b961d119b17d74e82f43b2a0aa75a",
+    ".claude/commands/bkit-ship.md": "43c8e8e1d4d9e0b879577e67f3d162b58da4e933c1b53b82d02bcb86308b8c6e",
     ".claude/agents/bkit-build-challenge-1.md": "11a8c833bb0c25ae31e279172f3645dd959b6ed30bba9112f75dd8639c61cfa6",
     ".claude/agents/bkit-build-challenge-2.md": "7712895516488bb36aba4966b55543a15feec1ca6bd64e0fe8321a03402149d8",
     ".claude/agents/bkit-build-install-skills.md": "5568042ddb6292f15356195bedeebd0deebe77091254f51748132970884e5410",
@@ -44,11 +44,11 @@
     ".claude/agents/bkit-utility-compress-markdown.md": "e2c3dbf46af3fd5be6092f9efef0aebd68ab8c66c8b0a1451bbc3c2fffa851cd",
     ".claude/agents/bkit-utility-update-documentation.md": "89b1e4fb5801c9cca20d7e9ddb2f773d46a78e0144bbdbc1953423058a4cf541",
     ".cursor/commands/bkit-auto.md": "eab39283d40f27dc9dfd69a24fccd0f8b46075d57567729902b32dabdfebc979",
-    ".cursor/commands/bkit-build.md": "d4a682c663fec84990b68e4ffa977be9c39e08a573c8993e6aa0f22fbf1155ef",
+    ".cursor/commands/bkit-build.md": "626975cc3a45ccc6469a2f316331613349f9d42425005b98c08a730b12d6bab0",
     ".cursor/commands/bkit-debug.md": "0ebda4397ba0edd8dc2c057eaaaee3a34f6b1e31cf17294789d95cf4d04d6281",
     ".cursor/commands/bkit-design.md": "4950ecb2880ddc816bedc1bed7903869fb3aa7048acb491ad5b08a5301a4d3c3",
     ".cursor/commands/bkit-plan.md": "20c7258359df157d06f88f7c62563dce0cce507663905cf68a35c8b0709cba60",
-    ".cursor/commands/bkit-ship.md": "63bcb57263d9af61f2b78dbfcd8a311accee5d47a8a106eb888488b15110cff2",
+    ".cursor/commands/bkit-ship.md": "5cfd8aa6c7c65e1fe738d9c6e3579b06f799f0a67567fa2700168a683865a23e",
     ".cursor/agents/bkit-build-challenge-1.md": "d024416412122d575072f5487196f6b3e883da5903e39d2794020b1e11e20135",
     ".cursor/agents/bkit-build-challenge-2.md": "ef296b1160da8c4f0d29b27117e89cbec628c16be06c5fe68f79e21bb0dc6184",
     ".cursor/agents/bkit-build-install-skills.md": "ddcda6288687b0559cddebd0a01753feb411778b4e3262194dbb627f5123c9b8",
@@ -102,11 +102,11 @@
     ".opencode/agents/bkit-utility-compress-markdown.md": "fb1329299b3de7b3353cbb35b9ead7d838fb9446b62efbeb8b9f6b07df443352",
     ".opencode/agents/bkit-utility-update-documentation.md": "55ec66e332e6b3a2d4081ba473a6b1226afdf3141899f043a3a87b069614086f",
     ".opencode/commands/bkit-auto.md": "94be3ed66192282bde332d7010f7606bbb6588cc653e49fe164442321945fd4e",
-    ".opencode/commands/bkit-build.md": "ff61b296e3646d266f33fd5a100d3715467054c2cfede7f950032fb7f486b1f5",
+    ".opencode/commands/bkit-build.md": "69df8624209a5d3b1cb5117e901a98b34025be1cdee43af8433966533d4e4aec",
     ".opencode/commands/bkit-debug.md": "2069603489d49fd82bb64f5ab835a2740552ed63869d07f3fb8ffcb998aaa886",
     ".opencode/commands/bkit-design.md": "17baa6bd7c6e628a750a6ab0447e3859ed2b6eb4e2796139b27a8ed0ee9b3371",
     ".opencode/commands/bkit-plan.md": "6bb77bab59df0b8a30a41d37a484e191f94aa1a583604a7999879984a78e337c",
-    ".opencode/commands/bkit-ship.md": "b1790e441c7e3e25b8dd9cef8b1a3eddc204392f1cd21c1ae81200fc2d95f9a9",
+    ".opencode/commands/bkit-ship.md": "6cd3eb1dbde476d92dfe9313d449b1d97eb0d5b66671e89e9bdc95a2ebc63497",
     ".claude/agents/bkit-design-spike.md": "6673641d623af75ad95261069c20f7912c6fdebc27a2415b2f4075e2398dd4b6",
     ".cursor/agents/bkit-design-spike.md": "270bc3bb9fa686a470816bfd374052ec3d94efdfb30a9bbafc009e77bc61e146",
     ".opencode/agents/bkit-design-spike.md": "f4a4c81b45d8944e640bec5ac5731720d658c737ab82e37cd9631a7070b44573",
@@ -208,21 +208,21 @@
     ".bkit/comparison.md": "b4592c68b02e3071c12f11f6079c6a9aa0122a0decf027c3d5f769c0197d8f5f",
     ".bkit/install.md": "5f18e95edb30fbaeb20b0a35cc6ed392446668b8bdad7ed738a0848abeb24e26",
     ".bkit/jsonl.md": "74b4882e9dfd43a68bc6f85f35a52b1cbeab5dbd7e35ee4c02d5c452713184f1",
-    ".bkit/providers.md": "a79b7d489c8a600a9fe7d3e8eebd819b501e29c7b0914f49f46d17c8acd05e0e",
-    ".bkit/prompts.md": "1a75d5edf7d819080639967d2931a82df259f13871e69a2990caaa87308af2b3",
+    ".bkit/providers.md": "50c61ad6edc56070f0002bd28fe5bd20b47d95775627bad86bb574250c8c4b45",
+    ".bkit/prompts.md": "5d63dfe9c90c86c8dbf1b42d8c5ecf2bf74986bbb01f63cde67c18cb6d5345be",
     ".bkit/trackers.md": "2ed2d6a5a93e9be022b93b86120cfb85f2103c06a179ec184b323aad8e8cd76e",
-    ".bkit/workflows.md": "ae45ca88118a0eeaff4b9da95f0a738e1136f49585c7915e776995af86c63b22",
-    ".bkit/README.md": "ed4f2c5a0c7b1db701fd6184b2b3ee0571323287f73909a7e812de72a894c411",
+    ".bkit/workflows.md": "e01e3d021b02ea589da42a671b9a9ca30b9eb089b48aaacda310227fb121b642",
+    ".bkit/README.md": "8db52701bee655c4c114690dedbeb7a941185aae0416822f5736ba300c5bf40b",
     ".cursor/rules/bkit-rules.mdc": "2827aff70e507fe2c146d0803b4d8e0d2d38568e92389d08cbaef20cc549f33a",
-    ".claude/hooks/bkit-gateguard.cjs": "a1200dc2f9c6ae8db56a9a1aa4517d59a41a0574bf8be6b89985b3aa252fe0ad",
-    ".claude/hooks/bkit-guardrails.cjs": "f4d43508d7d730f61c48af98dce9ead29e4d0c98f6882d62d2352f70127eb815",
+    ".claude/hooks/bkit-gateguard.cjs": "1b06a7428f513d22bbfff68bb85b53b87fe3f96f9e7b52a6b38938b53255a4fd",
+    ".claude/hooks/bkit-guardrails.cjs": "a33a46e0f435b86ab9e6ec93ee0ff3a0a8aa8ec259a3f149730c99f56e2f139b",
     ".claude/hooks/bkit-preflight.sh": "94c34636ab580f0c06f771e4f1cf74b2b11c34ba45bd4cbb84a6176cdb542ff2",
-    ".codex/hooks/bkit-gateguard.cjs": "6c0ecdd4ad8b803bf2f0d28b3037fa8ea029cd765b7ae82f943b8865413a1e10",
-    ".codex/hooks/bkit-guardrails.cjs": "53e5205c86bc2059433905e5f2fd78294fa0439e2e2718eede1eeb966c1b1457",
-    ".cursor/hooks/bkit-gateguard.cjs": "d3f5d19cee40c8e03666f8c902de6cfdcef14262c7d4d7bab82c2907453f9469",
-    ".cursor/hooks/bkit-guardrails.cjs": "0ed4767319ade0547982e5bc8a8784d93355505dc957fc11a45eedaf26bf545b",
+    ".codex/hooks/bkit-gateguard.cjs": "ce114a5430bd8315852f444f03aeaa1298eb91c92810e95892446f8fe4b0b71f",
+    ".codex/hooks/bkit-guardrails.cjs": "6d576baec47f6a98f7c7f11308e1019badac4d9139fcee525ccb59db0b51caec",
+    ".cursor/hooks/bkit-gateguard.cjs": "896a7ba693f0c5fa105aa3915418ede5dc7893871537fb559e72500fc1833a60",
+    ".cursor/hooks/bkit-guardrails.cjs": "77e73b2272266eb8f1cb0bdeba8962fd09c1d0503113cc53f32f7389600d4403",
     ".cursor/hooks/bkit-preflight.sh": "5e733a3e7b2433968b3af43fb8c942e3f16e10f1476a7fe3f60ab856d8190314",
-    ".opencode/plugin/bkit-gateguard.js": "bc520c9063dac5b8daabc784a8126b46b40c84f60d597f2d70ed73e8a62a22fa",
+    ".opencode/plugin/bkit-gateguard.js": "5e23b8c053954cb4eda9877904cb3856c9b8f1681186a8f7d9dc2fd94a36f0e3",
     ".bkit/LICENSE.md": "d17aa8e9fd138c3656be530cc487460a56a27294659b035db62f40bd1d118cfd",
     "GEMINI.md": "8c0678246ecf16fb247790fd00bac67d3ff2084666c9b9637b7898d334f73cd4",
     ".claude/hooks/bkit-readguard.cjs": "937c7a16a032af8868a95832a1450e3ef9b311d2b022be591c4bab424a5c742d",
@@ -260,7 +260,7 @@
     ".cursor/agents/bkit-build-plan-tasks.md": "b3d19199380537bae5440de2bdce06b81d71c58a9e8b9d9c979d386377c07d8b",
     ".opencode/agents/bkit-build-plan-tasks.md": "d011f3d383687bc08d875b4c45cceb096af3301748342960bc7d40ea83cecb28",
     ".codex/agents/bkit-build-plan-tasks.toml": "314a1dcfc520cb00f2b751f46afc58054f95f40baad6b379f339986d08bc5572",
-    ".opencode/plugin/bkit-guardrails.js": "28e905c8e75474f6f9987c98db48c2e7a214826e14692c5b680e3b2e69f8874a",
+    ".opencode/plugin/bkit-guardrails.js": "0118b3b00fc3ab5b2a5c8d48f5508d77bf1a4d0e57003e68fa90386a1fb1926a",
     ".codex/rules/bkit.rules": "cf16a8d894dbcdb843f715d9e8281e6aa178bf4cf6e24d30e4d268d16fe0ca7c",
     ".cursor/cli.json": "c26f79fdf4defd8e197b43ad018eaa5f4e206959e99600ff2f062441d78727a7"
   },
diff --git a/.bkit/workflows.md b/.bkit/workflows.md
index 45531405c..2b840a369 100644
--- a/.bkit/workflows.md
+++ b/.bkit/workflows.md
@@ -1754,7 +1754,7 @@ All intermediate workflow commits keep `bkit [skip ci]`. Only the trailing `clos
 
 ## Permissions (`.claude/settings.json`)
 
-`defaultMode` is `acceptEdits`, and the `allow` rows below cover shell, skills, tracker MCP and web fetch, so no call prompts mid-workflow and end-to-end runs do not stall. The file has only four owner-answer `ask` rows: `Bash("/*/bkit" decisions apply --by=owner)` and `Bash("/*/bkit" decisions apply --by=owner *)`, each also after `cd * && `. They match the standard form's double-quoted absolute path and first flag `--by=owner`; the guard refuses other owner-answer spellings with the retry command. The standard form prompts in every mode because the owner must give that answer; no other ask row exists, because a static ask stalls a run with nobody to answer it. The guard hook `.claude/hooks/bkit-guardrails.cjs` (PreToolUse, matcher `Bash|Read`) takes their place: it sorts each parsed shell command and each `.env` or key-file read into the tiers of `providers.md` § Guardrails.
+`defaultMode` is `acceptEdits`, and the `allow` rows below cover shell, skills, tracker MCP and web fetch, so no call prompts mid-workflow and end-to-end runs do not stall. The file carries no `ask` row, because a static ask stalls a run with nobody to answer it. The guard hook `.claude/hooks/bkit-guardrails.cjs` (PreToolUse, matcher `Bash|Read`) takes their place: it sorts each parsed shell command and each `.env` or key-file read into the tiers of `providers.md` § Guardrails.
 
 <!-- prettier-ignore -->
 | Bucket | Rows | Purpose |
diff --git a/.claude/commands/bkit-build.md b/.claude/commands/bkit-build.md
index 57c03792e..2bd2d4225 100644
--- a/.claude/commands/bkit-build.md
+++ b/.claude/commands/bkit-build.md
@@ -324,7 +324,7 @@ A resume reads `verificationRecovery` before this section applies or asks; a non
    "{BKIT}" decisions apply --by=owner --file="docs/plans/{YYYYMM}/logs/{FID}/build-decision-{RUN}-{DECISION}.md" --answer=Q{n}={letter} [--answer=Q{n}={letter} …]
    ```
 
-   **If** it exits non-zero → **Failure Path**. **If** the owner answered → append `Owner ({YYYY-MM-DD}):` and the owner's reply, each line `> `-quoted, to the decision file with the file tool.
+   **If** it exits non-zero → **Failure Path**. **If** answered → append `Owner ({YYYY-MM-DD}):` and the owner's reply, each line `> `-quoted, to the decision file with the file tool, run `decisions answers` and show the owner's words beside each recorded option and fix task.
 
    **If** a `TEST EXCEPTION` was written → commit the plan alone first:
 
diff --git a/.claude/commands/bkit-ship.md b/.claude/commands/bkit-ship.md
index ae5992da3..fdf17cf8a 100644
--- a/.claude/commands/bkit-ship.md
+++ b/.claude/commands/bkit-ship.md
@@ -363,11 +363,13 @@ description: "Ship Feature — Autonomous merge and archive"
    "{BKIT}" status row --file="{STATUS}" --workflow=ship --type=owner-pause --field=reason=assumed >/dev/null || exit 1
    ```
 
-3. Record each reply before anything else, then write each answer. `{FILE}` and `{Q}` = the entry's `file` and `q`. "yes" answers no question here:
+3. Record each reply first, then write each answer (`{FILE}`, `{Q}` from entry; "yes" answers nothing):
+
    ```bash
    "{BKIT}" status row --file="{STATUS}" --workflow=ship --type=owner-answer >/dev/null || exit 1
    ```
-   A reply that names a letter (`B`, `B)` or `B) {option}`) means the option that letter labels. Write each `Confirm` or `Reject` reply's words with the file tool to `{WORKTREE_PATH}/docs/plans/{YYYYMM}/logs/{FID}/ship-owner-reason-{RUN}-{ENTRY}.md` (`{ENTRY}` = its position in the list). Route per entry:
+
+   A letter (`B`, `B)` or `B) {option}`) selects its option. Save each `Confirm` or `Reject` reply to `{WORKTREE_PATH}/docs/plans/{YYYYMM}/logs/{FID}/ship-owner-reason-{RUN}-{ENTRY}.md` (`{ENTRY}` = list position):
    - **If** the answer is `Confirm`:
      ```bash
      "{BKIT}" decisions apply --by=owner --file="{WORKTREE_PATH}/{FILE}" --q={Q} --confirm --reason-file="{WORKTREE_PATH}/docs/plans/{YYYYMM}/logs/{FID}/ship-owner-reason-{RUN}-{ENTRY}.md" --root="{WORKTREE_PATH}"
@@ -375,6 +377,9 @@ description: "Ship Feature — Autonomous merge and archive"
      **If** `decisions apply` exits non-zero → **Failure Path**.
    - **If** the answer is `Reject` → the same command and exit check with `--reject` in place of `--confirm`.
    - **Else** → ask again once the other entries are written → record the wait (step 2) → end turn.
+
+   Run `decisions answers` on `{FILE}` and show the owner's words beside each recorded outcome.
+
 4. Write a `needs-decision` deferral for every item still not confirmed:
    ```bash
    "{BKIT}" decisions pending --fid="{FID}" --month="{YYYYMM}" --root="{WORKTREE_PATH}" --defer
diff --git a/.claude/commands/manage.md b/.claude/commands/manage.md
index a929d7ff2..4a8d80c77 100644
--- a/.claude/commands/manage.md
+++ b/.claude/commands/manage.md
@@ -75,9 +75,9 @@ description: "Manage — Run one parent issue or milestone to completion, only w
 
 **Models:** Manager `claude-opus-5-6` at `high`, worker `claude-opus-5-6` at `medium`, landing reviewer a fresh worker.
 
-**Owner answers:** Run `"{BKIT}" decisions apply --by=owner {other flags}` as a call of its own, and the owner approves any prompt. `{BKIT}` is the absolute path of the main checkout's `bkit` (`node_modules/.bin/bkit`, else the one on `PATH`). Keep the quotes, spacing and flag order, because the guard refuses other spellings. **If** it is refused → give the owner the same command for a terminal.
+**Owner answers:** Run `"{BKIT}" decisions apply --by=owner {other flags}` straight away after the owner replies in this chat. Then read what was saved with `"{BKIT}" decisions answers --file={FILE}` and echo one chat line showing the owner's words beside the recorded option and any fix task (for example `Q156 B.1 → Fix now, task 10`).
 
-**Prompts:** An open approval prompt in this chat can hold you, worker reports included, until the owner answers it. Alert the owner before you run a command that opens one, and run each owner-answer command straight after the owner replies.
+**Prompts:** An open approval prompt in this chat can hold you, worker reports included, until the owner answers it. Alert the owner before you run a command that opens one.
 
 | Action | Desktop | CLI (Agent Teams) |
 | --- | --- | --- |
diff --git a/.claude/hooks/bkit-gateguard.cjs b/.claude/hooks/bkit-gateguard.cjs
index 0358c7da5..6c4e4e41c 100644
--- a/.claude/hooks/bkit-gateguard.cjs
+++ b/.claude/hooks/bkit-gateguard.cjs
@@ -101,12 +101,6 @@ function composeAdvice(v, host, budget, call = {}) {
         selected: [],
       };
     case "ask":
-      if (v.id === "decisions-apply-owner") {
-        return {
-          text: `bkit guardrails: this command records an answer as the owner (${v.what}). Only the owner approves it: allow it only if the owner gave this answer in the chat.\nCommand: ${shown}`,
-          selected: [],
-        };
-      }
       return {
         text: `bkit guardrails: this is a production command (${v.what}). The rule is in .agents/rules.md § Git, CI & Merges.\nCommand: ${shown}`,
         selected: [],
diff --git a/.claude/hooks/bkit-guardrails.cjs b/.claude/hooks/bkit-guardrails.cjs
index cf556baec..58f0fb083 100644
--- a/.claude/hooks/bkit-guardrails.cjs
+++ b/.claude/hooks/bkit-guardrails.cjs
@@ -94,12 +94,6 @@ function composeAdvice(v, host, budget, call = {}) {
         selected: [],
       };
     case "ask":
-      if (v.id === "decisions-apply-owner") {
-        return {
-          text: `bkit guardrails: this command records an answer as the owner (${v.what}). Only the owner approves it: allow it only if the owner gave this answer in the chat.\nCommand: ${shown}`,
-          selected: [],
-        };
-      }
       return {
         text: `bkit guardrails: this is a production command (${v.what}). The rule is in .agents/rules.md § Git, CI & Merges.\nCommand: ${shown}`,
         selected: [],
@@ -2992,18 +2986,6 @@ const SHELL_TIER_TABLE = [
     sub: "checkout",
     what: "a branch switch in the main checkout",
   },
-  {
-    id: "decisions-apply-owner",
-    tier: "ask",
-    backstop: false,
-    kind: "decisions-owner",
-    programs: ["bkit"],
-    cliScripts: ["cli.js", "cli.ts"],
-    subwords: ["decisions", "apply"],
-    flag: "--by",
-    value: "owner",
-    what: "bkit decisions apply --by=owner",
-  },
   {
     id: "git-stash",
     tier: "refuse-once",
@@ -3256,33 +3238,6 @@ function gitRuleHits(rule, g, ctx, target) {
   return rule.kind === "git-rebase" && (g.short.has(rule.shortFlag) || g.long.has(rule.longFlag));
 }
 
-/**
- * Whether `words` carry `flag` (`--by=owner` or `--by owner`, the two forms the CLI parses) with
- * `value`, or with a value the guard cannot read (`$WHO`, a command substitution).
- */
-function flagValueIs(words, flag, value) {
-  return words.some((w, i) => {
-    let given = null;
-    if (w === flag) given = words[i + 1];
-    else if (w.startsWith(flag + "=")) given = w.slice(flag.length + 1);
-    return given !== null && given !== undefined && (given === value || /[$`]/.test(given));
-  });
-}
-
-/**
- * The index of the bkit program word followed by the `decisions-owner` row's subwords in the
- * parsed command `c`, or -1. A program word the guard cannot read (`"$B"`, `"$(which bkit)"`)
- * counts as bkit.
- */
-function ownerAnswerHead(rule, c) {
-  return c.words.findIndex((w, i) => {
-    const base = programName(w);
-    const head =
-      rule.programs.includes(base) || rule.cliScripts.includes(base) || (c.dyn || []).includes(w);
-    return head && rule.subwords.every((sw, k) => c.words[i + 1 + k] === sw);
-  });
-}
-
 /** Whether one parsed command (`c`, its git parse `g`, its operands `ops`) matches a `SHELL_TIER_TABLE` row. */
 function tierRuleHits(rule, c, g, ops, ctx, target) {
   switch (rule.kind) {
@@ -3293,8 +3248,6 @@ function tierRuleHits(rule, c, g, ops, ctx, target) {
     case "git-switch":
     case "git-rebase":
       return Boolean(g) && gitRuleHits(rule, g, ctx, target);
-    case "decisions-owner":
-      return flagValueIs(c.words, rule.flag, rule.value) && ownerAnswerHead(rule, c) >= 0;
     case "program-ops":
       return rule.programs.includes(c.program) && ops[0] === rule.operand;
     case "global-install":
@@ -4093,250 +4046,6 @@ function protectedWhat(hit, one, held) {
 /** Hosts that can show a prompt to the person in the chat. */
 const PROMPTING_HOSTS = ["claude", "cursor"];
 
-/** Hosts whose bkit hook asks for the owner answer; the other hosts ask through their own rule. */
-const OWNER_ASK_HOSTS = [...PROMPTING_HOSTS, "antigravity"];
-
-/**
- * Whether Codex can match its `prompt` rule against `text`: the rule covers only plain and quoted
- * words joined by `&&`, so any other command may run without a prompt.
- */
-function codexReadsCommand(text) {
-  const words = text.replace(/'[^']*'|"[^"$`\\]*"/g, "w");
-  return !/["'`$\\<>(){}\n]|[ \t]#|(?:^|[^&])&(?:[^&]|$)/.test(words);
-}
-
-/**
- * The globs that match the standard owner answer of the `decisions-owner` row `rule`, up to the
- * flag's value: a double-quoted absolute path ending in the program name, the subwords, then the
- * flag, with and without a `cd * && ` prefix. A host's own ask rows are built from these.
- */
-function ownerAnswerGlobs(rule) {
-  return rule.programs.flatMap((program) => {
-    const answer = `"/*/${program}" ${rule.subwords.join(" ")} ${rule.flag}=${rule.value}`;
-    return [answer, `cd * && ${answer}`];
-  });
-}
-
-/**
- * The `policies` rows of `.opencode/opencode.json` that make OpenCode put the standard owner
- * answer of the `decisions-owner` row `rule` to a person, also when it runs with `--auto`.
- */
-function opencodeOwnerPolicies(rule) {
-  return ownerAnswerGlobs(rule).map((glob) => ({
-    action: "experimental.tool.auto",
-    resource: `shell:${glob}*`,
-    effect: "deny",
-  }));
-}
-
-/** The top folder of the checkout a call runs in. */
-function callCheckout(ctx) {
-  return path.resolve((ctx.guard && ctx.guard.root) || ctx.root || ctx.cwd || process.cwd());
-}
-
-/** The text of `file`: empty when it does not exist, null when it exists and cannot be read. */
-function hostConfigText(file) {
-  if (typeof fs === "undefined") return null;
-  try {
-    return fs.readFileSync(file, "utf8");
-  } catch (err) {
-    return err.code === "ENOENT" || err.code === "ENOTDIR" ? "" : null;
-  }
-}
-
-/**
- * Whether the `.opencode/opencode.json` under `root` holds every row of `opencodeOwnerPolicies`
- * with no later row of the same action that has another effect: the last matching row wins. A
- * config that cannot be read or parsed does not.
- */
-function opencodeConfigAsks(root) {
-  let config;
-  try {
-    config = JSON.parse(hostConfigText(path.join(root, ".opencode", "opencode.json")) || "{}");
-  } catch (err) {
-    if (err instanceof SyntaxError) return false;
-    throw err;
-  }
-  if (!config || !Array.isArray(config.policies)) return false;
-  const wanted = opencodeOwnerPolicies(SHELL_TIER_TABLE.find((r) => r.kind === "decisions-owner"));
-  const { action, effect } = wanted[0];
-  const held = config.policies.filter((p) => p && p.action === action);
-  const last = held.slice(held.findLastIndex((p) => p.effect !== effect) + 1);
-  return wanted.every((row) => last.some((p) => p.resource === row.resource));
-}
-
-/**
- * The first OpenCode config that may overrule the rows in the checkout at `root`: one that names
- * `experimental.tool.auto`, or that exists and cannot be read; null when there is none. OpenCode
- * ranks these above `<root>/.opencode/opencode.json`: its global folder, the `OPENCODE_CONFIG`
- * file, `opencode.json(c)` in `cwd` and every folder above it, and the `.opencode` folders above
- * `root`, where one that itself holds bkit's rows still asks. `OPENCODE_CONFIG_CONTENT` counts too.
- */
-function opencodeOverride(root, cwd) {
-  const env = process.env;
-  const pair = (dir) => ["opencode.json", "opencode.jsonc"].map((name) => path.join(dir, name));
-  const above = (dir) =>
-    path.dirname(dir) === dir ? [] : [path.dirname(dir), ...above(path.dirname(dir))];
-  const files = [
-    ...pair(
-      env.OPENCODE_CONFIG_DIR ||
-        path.join(env.XDG_CONFIG_HOME || path.join(os.homedir(), ".config"), "opencode"),
-    ),
-    ...(env.OPENCODE_CONFIG ? [path.resolve(env.OPENCODE_CONFIG)] : []),
-    ...[cwd, ...above(cwd)].flatMap(pair),
-    ...above(root)
-      .filter((dir) => !opencodeConfigAsks(dir))
-      .flatMap((dir) => pair(path.join(dir, ".opencode"))),
-  ];
-  const mayAllow = (text) => text === null || text.includes("experimental.tool.auto");
-  const found = files.find((file) => mayAllow(hostConfigText(file)));
-  if (found) return found;
-  return mayAllow(env.OPENCODE_CONFIG_CONTENT || "") ? "OPENCODE_CONFIG_CONTENT" : null;
-}
-
-/** Whether the bkit rules file in the checkout at `root` makes Codex prompt for the standard owner answer. */
-function codexRulesAsk(root) {
-  const rule = SHELL_TIER_TABLE.find((r) => r.kind === "decisions-owner");
-  const words = ["npx", ...rule.programs, ...rule.subwords, `${rule.flag}=${rule.value}`];
-  const pattern = words.map((word) => JSON.stringify(word)).join(", ");
-  const text = hostConfigText(path.join(root, ".codex", "rules", "bkit.rules")) || "";
-  return text.includes(`\n    pattern = [${pattern}],\n    decision = "prompt",`);
-}
-
-/**
- * What keeps `host` from being certain to put the standard owner answer `command` to a person in a
- * managed run, as the step that changes it; null when bkit's own hook asks there
- * (`OWNER_ASK_HOSTS`) or the settings the guard can read show that the host's own rule asks.
- */
-function ownerPromptGap(host, command, ctx) {
-  if (OWNER_ASK_HOSTS.includes(host)) return null;
-  if (host === "codex") {
-    const reviewer = ctx.approvalsReviewer && ctx.approvalsReviewer();
-    if (!reviewer) {
-      return "bkit could not read the approvals reviewer from this chat's session log, so ask the owner to start a new chat.";
-    }
-    if (reviewer !== "user") {
-      return 'Ask the owner to set `approvals_reviewer = "user"` in `~/.codex/config.toml` and start a new chat.';
-    }
-    if (!codexRulesAsk(callCheckout(ctx))) {
-      return "Ask the owner to run `bkit upgrade`, which writes the rule that makes Codex ask to `.codex/rules/bkit.rules`, and to start a new chat.";
-    }
-    if (codexReadsCommand(command.trim())) return null;
-    return "Codex asks only for a plain command, so repeat it with no redirect, variable or substitution, and no backslash.";
-  }
-  if (host === "opencode") {
-    const root = callCheckout(ctx);
-    if (!opencodeConfigAsks(root)) {
-      return "Ask the owner to run `bkit upgrade`, which puts bkit's `experimental.tool.auto` rows last in `policies` of `.opencode/opencode.json`, and then to restart OpenCode.";
-    }
-    const skip = ["OPENCODE_CONFIG_PROJECT_DISABLE", "OPENCODE_DISABLE_PROJECT_CONFIG"].find(
-      (name) => !/^(?:0|false)?$/i.test(process.env[name] || ""),
-    );
-    if (skip) {
-      return `\`${skip}\` makes OpenCode skip the project config that holds bkit's rows. Ask the owner to unset it and restart OpenCode.`;
-    }
-    const override = opencodeOverride(root, path.resolve(ctx.cwd || root));
-    if (override) {
-      return `\`${override}\` sets an \`experimental.tool.auto\` policy or cannot be read, so it may make OpenCode approve without asking. Ask the owner to take that policy out of it or make it readable, and then to restart OpenCode.`;
-    }
-    // the rows' globs match the command as written, with one space between words
-    if (/^(?:cd .+ && )?"[^"]+" decisions apply --by=owner/.test(command)) return null;
-    return "OpenCode asks only for the command with one space between words and none before it, so repeat it that way.";
-  }
-  return "No setting of this host lifts this.";
-}
-
-/**
- * The bkit CLI the standard owner answer names, for a call's `ctx`: in the main checkout (the
- * folder above `git rev-parse --git-common-dir`, so a worktree resolves to the main checkout),
- * `node_modules/.bin/bkit` when it exists, else the first executable `bkit` on PATH, else that
- * pinned path. It MUST match the engine's `resolveBkitBinary`, which workflows print as `{BKIT}`.
- * `ctx.bkitPath`, when given, is the answer; a host with no file system or `require` gets the
- * pinned path.
- */
-function ownerBkitPath(ctx) {
-  if (ctx && typeof ctx.bkitPath === "string") return ctx.bkitPath;
-  const cwd = (ctx && (ctx.cwd || ctx.root)) || process.cwd();
-  const canLook = typeof fs !== "undefined" && typeof require === "function";
-  let common = ctx && ctx.guard && ctx.guard.commonDir;
-  if (!common && canLook) {
-    const env = { ...process.env };
-    for (const key of ["GIT_DIR", "GIT_WORK_TREE", "GIT_INDEX_FILE"]) delete env[key];
-    const run = require("node:child_process").spawnSync(
-      "git",
-      ["rev-parse", "--path-format=absolute", "--git-common-dir"],
-      { cwd, env, encoding: "utf-8", timeout: 2000, stdio: ["ignore", "pipe", "ignore"] },
-    );
-    common = !run.error && run.status === 0 ? String(run.stdout).trim() : null;
-  }
-  const main = common ? path.dirname(common) : (ctx && ctx.root) || cwd;
-  const pinned = path.join(main, "node_modules", ".bin", "bkit");
-  if (!canLook || fs.existsSync(pinned)) return pinned;
-  for (const dir of String(process.env.PATH || "").split(path.delimiter)) {
-    if (dir === "") continue;
-    const candidate = path.join(dir, "bkit");
-    try {
-      fs.accessSync(candidate, fs.constants.X_OK);
-      return candidate;
-    } catch {
-      // not executable here: try the next PATH folder
-    }
-  }
-  return pinned;
-}
-
-/** The standard owner answer's text: an optional `cd <dir> && `, the bkit path in double quotes, `--by=owner` first. */
-const OWNER_STANDARD_FORM =
-  /^(?:cd[ \t]+[^;&|<>`$()\n]+?[ \t]+&&[ \t]+)?"([^"$`\\\n]+)"[ \t]+decisions[ \t]+apply[ \t]+--by=owner(?=[ \t]|$)/;
-
-/**
- * Whether the trimmed command `text` (parsed as `cmds`) is the standard owner answer for the
- * bkit CLI at `bkit`: the owner answer alone, or after one `cd`.
- */
-function isStandardOwnerAnswer(text, cmds, bkit, host) {
-  const m =
-    host === "codex"
-      ? /^(?:cd[ \t]+[^;&|<>`$()\n]+?[ \t]+&&[ \t]+)?npx[ \t]+bkit[ \t]+decisions[ \t]+apply[ \t]+--by=owner(?=[ \t]|$)/.exec(
-          text,
-        )
-      : OWNER_STANDARD_FORM.exec(text);
-  if (!m || (host !== "codex" && m[1] !== bkit)) return false;
-  const answer = cmds[cmds.length - 1];
-  const lead = cmds.slice(0, -1);
-  if (lead.length > 1 || lead.some((x) => x.program !== "cd")) return false;
-  return (
-    Boolean(answer) &&
-    answer.words[0] === (host === "codex" ? "npx" : bkit) &&
-    answer.prefix.length === 0
-  );
-}
-
-/** A word that holds no shell syntax, so it needs no quotes. */
-const SHELL_PLAIN_WORD = /^[A-Za-z0-9_@%+=:,./-]+$/;
-
-/** `word` as one shell word: as is when it holds no shell syntax, else single-quoted. */
-function shellWord(word) {
-  if (SHELL_PLAIN_WORD.test(word)) return word;
-  return "'" + word.split("'").join("'\\''") + "'";
-}
-
-/**
- * The standard form of the owner answer in `cmds` for the bkit CLI at `bkit`: the path in double
- * quotes, `decisions apply --by=owner`, then the command's other flags in their order.
- */
-function ownerRetry(rule, cmds, bkit, host) {
-  const c = cmds.find((x) => tierRuleHits(rule, x, null, [], null, undefined));
-  const head = c ? ownerAnswerHead(rule, c) : -1;
-  const rest = head < 0 ? [] : c.words.slice(head + 1 + rule.subwords.length);
-  const flags = rest.filter(
-    (w, i) => w !== rule.flag && !w.startsWith(`${rule.flag}=`) && rest[i - 1] !== rule.flag,
-  );
-  return [
-    `${host === "codex" ? "npx bkit" : `"${bkit}"`} ${rule.subwords.join(" ")} ${rule.flag}=${rule.value}`,
-    ...flags.map(shellWord),
-  ].join(" ");
-}
-
 /** A hard-deny verdict: refused on every call, on every host. */
 function hardVerdict(parts) {
   return { tier: "deny", table: "hard", ...parts };
@@ -4350,22 +4059,14 @@ function hardVerdict(parts) {
  *                                   the same command's edit evidence `edits`);
  *   `{ tier: "ask", id, what }`   — the production tier in a direct chat on a host that can
  *                                   prompt (`PROMPTING_HOSTS`), a hard deny everywhere else;
- *                                   the standard owner answer (`isStandardOwnerAnswer`) on a host
- *                                   whose bkit hook asks (`OWNER_ASK_HOSTS`); no verdict on the
- *                                   other hosts, whose own rule asks. In a managed run it is a
- *                                   hard deny where `ownerPromptGap` finds the host may not ask.
- *                                   An owner answer chained with another guarded command, or in
- *                                   any other form, is a hard deny whose `fix` names the
- *                                   standard form;
  *   `{ tier: "edit", edits }`     — the shell used as an edit channel (advisory only);
  *   null                          — nothing to say (the allow tier).
  * A lost-work row is hard unless `ctx.workAtRisk(paths, flags)` is false (`branchAtRisk` for
  * `git branch -D`); an absent check counts as at risk. With nothing at risk a lost-work or
  * cleanup row runs in a feature worktree and is refused once in the main checkout
  * (`ctx.guard.location`). `edits` is the evidence from `shellEditTargets`. `host` is the
- * hook's host; `ctx` is the call's `{ cwd, root, dirs, guard?, workAtRisk?, branchAtRisk?,
- * approvalsReviewer? }` (`hookContext` through `withGuardContext`). `approvalsReviewer()` is the
- * Codex chat's `approvals_reviewer`, read only for an owner answer in a managed run.
+ * hook's host; `ctx` is the call's `{ cwd, root, dirs, guard?, workAtRisk?, branchAtRisk? }`
+ * (`hookContext` through `withGuardContext`).
  */
 function classifyShell(c, host, ctx) {
   if (!c) return null;
@@ -4403,38 +4104,6 @@ function classifyShell(c, host, ctx) {
   const rows = hits.map((h) => h.rule);
   const checks = sharedChecks(ctx);
   const tiers = hits.map((h) => hitTier(h, guard.location, checks));
-  const ownerApply = rows.find((r) => r.kind === "decisions-owner");
-  if (ownerApply) {
-    const other =
-      rows.some((r, k) => r !== ownerApply && tiers[k] !== "allow") ||
-      shellSecretRead(cmds) ||
-      st.limit ||
-      (usesFetch(cmds) && !curlWgetHostAllowed(cmds, ctx.dirs));
-    if (other) {
-      return hardVerdict({
-        id: ownerApply.id,
-        what: `${ownerApply.what} chained with another guarded command`,
-        fix: "Run the owner answer as a call of its own, with no other command in the same call.",
-      });
-    }
-    const bkit = ownerBkitPath(ctx);
-    const text = String(c).trim();
-    if (!isStandardOwnerAnswer(text, cmds, bkit, host)) {
-      return hardVerdict({
-        id: ownerApply.id,
-        what: `${ownerApply.what} not in the standard form`,
-        fix: `Run the owner answer in the standard form, as a call of its own: ${ownerRetry(ownerApply, cmds, bkit, host)}`,
-      });
-    }
-    const gap = guard.mode === "managed" ? ownerPromptGap(host, String(c), ctx) : null;
-    if (gap !== null) {
-      return hardVerdict({
-        id: ownerApply.id,
-        what: ownerApply.what,
-        fix: `NEVER apply a decision as the owner from a bkit-manage run where the host may not ask a person first. ${gap} Or ask the owner to run this in a terminal: cd ${shellWord(st.baseCwd)} && ${text}`,
-      });
-    }
-  }
   const lostAt = tiers.indexOf("hard");
   if (lostAt >= 0) {
     // every hard hit is hard only because its checkout is unknown: committing would not help
@@ -4504,9 +4173,6 @@ function classifyShell(c, host, ctx) {
       fix: "NEVER run a production command from a workflow, a bkit-manage run or a host that cannot prompt. Run it from a direct Claude Code or Cursor chat.",
     });
   }
-  if (ownerApply && OWNER_ASK_HOSTS.includes(host)) {
-    return { tier: "ask", id: ownerApply.id, what: ownerApply.what };
-  }
   const once = rows[tiers.indexOf("refuse-once")];
   if (once) {
     return {
diff --git a/.claude/settings.json b/.claude/settings.json
index b737a556e..10bdf594b 100644
--- a/.claude/settings.json
+++ b/.claude/settings.json
@@ -277,13 +277,7 @@
       "Read(./**/*.p12)",
       "Read(./**/id_rsa)"
     ],
-    "defaultMode": "acceptEdits",
-    "ask": [
-      "Bash(\"/*/bkit\" decisions apply --by=owner)",
-      "Bash(\"/*/bkit\" decisions apply --by=owner *)",
-      "Bash(cd * && \"/*/bkit\" decisions apply --by=owner)",
-      "Bash(cd * && \"/*/bkit\" decisions apply --by=owner *)"
-    ]
+    "defaultMode": "acceptEdits"
   },
   "hooks": {
     "SessionStart": [
diff --git a/.codex/hooks/bkit-gateguard.cjs b/.codex/hooks/bkit-gateguard.cjs
index 7b6e5749a..8b6aa1af7 100644
--- a/.codex/hooks/bkit-gateguard.cjs
+++ b/.codex/hooks/bkit-gateguard.cjs
@@ -115,12 +115,6 @@ function composeAdvice(v, host, budget, call = {}) {
         selected: [],
       };
     case "ask":
-      if (v.id === "decisions-apply-owner") {
-        return {
-          text: `bkit guardrails: this command records an answer as the owner (${v.what}). Only the owner approves it: allow it only if the owner gave this answer in the chat.\nCommand: ${shown}`,
-          selected: [],
-        };
-      }
       return {
         text: `bkit guardrails: this is a production command (${v.what}). The rule is in .agents/rules.md § Git, CI & Merges.\nCommand: ${shown}`,
         selected: [],
diff --git a/.codex/hooks/bkit-guardrails.cjs b/.codex/hooks/bkit-guardrails.cjs
index 17b5f33ab..7fffaccaf 100644
--- a/.codex/hooks/bkit-guardrails.cjs
+++ b/.codex/hooks/bkit-guardrails.cjs
@@ -92,12 +92,6 @@ function composeAdvice(v, host, budget, call = {}) {
         selected: [],
       };
     case "ask":
-      if (v.id === "decisions-apply-owner") {
-        return {
-          text: `bkit guardrails: this command records an answer as the owner (${v.what}). Only the owner approves it: allow it only if the owner gave this answer in the chat.\nCommand: ${shown}`,
-          selected: [],
-        };
-      }
       return {
         text: `bkit guardrails: this is a production command (${v.what}). The rule is in .agents/rules.md § Git, CI & Merges.\nCommand: ${shown}`,
         selected: [],
@@ -2990,18 +2984,6 @@ const SHELL_TIER_TABLE = [
     sub: "checkout",
     what: "a branch switch in the main checkout",
   },
-  {
-    id: "decisions-apply-owner",
-    tier: "ask",
-    backstop: false,
-    kind: "decisions-owner",
-    programs: ["bkit"],
-    cliScripts: ["cli.js", "cli.ts"],
-    subwords: ["decisions", "apply"],
-    flag: "--by",
-    value: "owner",
-    what: "bkit decisions apply --by=owner",
-  },
   {
     id: "git-stash",
     tier: "refuse-once",
@@ -3254,33 +3236,6 @@ function gitRuleHits(rule, g, ctx, target) {
   return rule.kind === "git-rebase" && (g.short.has(rule.shortFlag) || g.long.has(rule.longFlag));
 }
 
-/**
- * Whether `words` carry `flag` (`--by=owner` or `--by owner`, the two forms the CLI parses) with
- * `value`, or with a value the guard cannot read (`$WHO`, a command substitution).
- */
-function flagValueIs(words, flag, value) {
-  return words.some((w, i) => {
-    let given = null;
-    if (w === flag) given = words[i + 1];
-    else if (w.startsWith(flag + "=")) given = w.slice(flag.length + 1);
-    return given !== null && given !== undefined && (given === value || /[$`]/.test(given));
-  });
-}
-
-/**
- * The index of the bkit program word followed by the `decisions-owner` row's subwords in the
- * parsed command `c`, or -1. A program word the guard cannot read (`"$B"`, `"$(which bkit)"`)
- * counts as bkit.
- */
-function ownerAnswerHead(rule, c) {
-  return c.words.findIndex((w, i) => {
-    const base = programName(w);
-    const head =
-      rule.programs.includes(base) || rule.cliScripts.includes(base) || (c.dyn || []).includes(w);
-    return head && rule.subwords.every((sw, k) => c.words[i + 1 + k] === sw);
-  });
-}
-
 /** Whether one parsed command (`c`, its git parse `g`, its operands `ops`) matches a `SHELL_TIER_TABLE` row. */
 function tierRuleHits(rule, c, g, ops, ctx, target) {
   switch (rule.kind) {
@@ -3291,8 +3246,6 @@ function tierRuleHits(rule, c, g, ops, ctx, target) {
     case "git-switch":
     case "git-rebase":
       return Boolean(g) && gitRuleHits(rule, g, ctx, target);
-    case "decisions-owner":
-      return flagValueIs(c.words, rule.flag, rule.value) && ownerAnswerHead(rule, c) >= 0;
     case "program-ops":
       return rule.programs.includes(c.program) && ops[0] === rule.operand;
     case "global-install":
@@ -4091,250 +4044,6 @@ function protectedWhat(hit, one, held) {
 /** Hosts that can show a prompt to the person in the chat. */
 const PROMPTING_HOSTS = ["claude", "cursor"];
 
-/** Hosts whose bkit hook asks for the owner answer; the other hosts ask through their own rule. */
-const OWNER_ASK_HOSTS = [...PROMPTING_HOSTS, "antigravity"];
-
-/**
- * Whether Codex can match its `prompt` rule against `text`: the rule covers only plain and quoted
- * words joined by `&&`, so any other command may run without a prompt.
- */
-function codexReadsCommand(text) {
-  const words = text.replace(/'[^']*'|"[^"$`\\]*"/g, "w");
-  return !/["'`$\\<>(){}\n]|[ \t]#|(?:^|[^&])&(?:[^&]|$)/.test(words);
-}
-
-/**
- * The globs that match the standard owner answer of the `decisions-owner` row `rule`, up to the
- * flag's value: a double-quoted absolute path ending in the program name, the subwords, then the
- * flag, with and without a `cd * && ` prefix. A host's own ask rows are built from these.
- */
-function ownerAnswerGlobs(rule) {
-  return rule.programs.flatMap((program) => {
-    const answer = `"/*/${program}" ${rule.subwords.join(" ")} ${rule.flag}=${rule.value}`;
-    return [answer, `cd * && ${answer}`];
-  });
-}
-
-/**
- * The `policies` rows of `.opencode/opencode.json` that make OpenCode put the standard owner
- * answer of the `decisions-owner` row `rule` to a person, also when it runs with `--auto`.
- */
-function opencodeOwnerPolicies(rule) {
-  return ownerAnswerGlobs(rule).map((glob) => ({
-    action: "experimental.tool.auto",
-    resource: `shell:${glob}*`,
-    effect: "deny",
-  }));
-}
-
-/** The top folder of the checkout a call runs in. */
-function callCheckout(ctx) {
-  return path.resolve((ctx.guard && ctx.guard.root) || ctx.root || ctx.cwd || process.cwd());
-}
-
-/** The text of `file`: empty when it does not exist, null when it exists and cannot be read. */
-function hostConfigText(file) {
-  if (typeof fs === "undefined") return null;
-  try {
-    return fs.readFileSync(file, "utf8");
-  } catch (err) {
-    return err.code === "ENOENT" || err.code === "ENOTDIR" ? "" : null;
-  }
-}
-
-/**
- * Whether the `.opencode/opencode.json` under `root` holds every row of `opencodeOwnerPolicies`
- * with no later row of the same action that has another effect: the last matching row wins. A
- * config that cannot be read or parsed does not.
- */
-function opencodeConfigAsks(root) {
-  let config;
-  try {
-    config = JSON.parse(hostConfigText(path.join(root, ".opencode", "opencode.json")) || "{}");
-  } catch (err) {
-    if (err instanceof SyntaxError) return false;
-    throw err;
-  }
-  if (!config || !Array.isArray(config.policies)) return false;
-  const wanted = opencodeOwnerPolicies(SHELL_TIER_TABLE.find((r) => r.kind === "decisions-owner"));
-  const { action, effect } = wanted[0];
-  const held = config.policies.filter((p) => p && p.action === action);
-  const last = held.slice(held.findLastIndex((p) => p.effect !== effect) + 1);
-  return wanted.every((row) => last.some((p) => p.resource === row.resource));
-}
-
-/**
- * The first OpenCode config that may overrule the rows in the checkout at `root`: one that names
- * `experimental.tool.auto`, or that exists and cannot be read; null when there is none. OpenCode
- * ranks these above `<root>/.opencode/opencode.json`: its global folder, the `OPENCODE_CONFIG`
- * file, `opencode.json(c)` in `cwd` and every folder above it, and the `.opencode` folders above
- * `root`, where one that itself holds bkit's rows still asks. `OPENCODE_CONFIG_CONTENT` counts too.
- */
-function opencodeOverride(root, cwd) {
-  const env = process.env;
-  const pair = (dir) => ["opencode.json", "opencode.jsonc"].map((name) => path.join(dir, name));
-  const above = (dir) =>
-    path.dirname(dir) === dir ? [] : [path.dirname(dir), ...above(path.dirname(dir))];
-  const files = [
-    ...pair(
-      env.OPENCODE_CONFIG_DIR ||
-        path.join(env.XDG_CONFIG_HOME || path.join(os.homedir(), ".config"), "opencode"),
-    ),
-    ...(env.OPENCODE_CONFIG ? [path.resolve(env.OPENCODE_CONFIG)] : []),
-    ...[cwd, ...above(cwd)].flatMap(pair),
-    ...above(root)
-      .filter((dir) => !opencodeConfigAsks(dir))
-      .flatMap((dir) => pair(path.join(dir, ".opencode"))),
-  ];
-  const mayAllow = (text) => text === null || text.includes("experimental.tool.auto");
-  const found = files.find((file) => mayAllow(hostConfigText(file)));
-  if (found) return found;
-  return mayAllow(env.OPENCODE_CONFIG_CONTENT || "") ? "OPENCODE_CONFIG_CONTENT" : null;
-}
-
-/** Whether the bkit rules file in the checkout at `root` makes Codex prompt for the standard owner answer. */
-function codexRulesAsk(root) {
-  const rule = SHELL_TIER_TABLE.find((r) => r.kind === "decisions-owner");
-  const words = ["npx", ...rule.programs, ...rule.subwords, `${rule.flag}=${rule.value}`];
-  const pattern = words.map((word) => JSON.stringify(word)).join(", ");
-  const text = hostConfigText(path.join(root, ".codex", "rules", "bkit.rules")) || "";
-  return text.includes(`\n    pattern = [${pattern}],\n    decision = "prompt",`);
-}
-
-/**
- * What keeps `host` from being certain to put the standard owner answer `command` to a person in a
- * managed run, as the step that changes it; null when bkit's own hook asks there
- * (`OWNER_ASK_HOSTS`) or the settings the guard can read show that the host's own rule asks.
- */
-function ownerPromptGap(host, command, ctx) {
-  if (OWNER_ASK_HOSTS.includes(host)) return null;
-  if (host === "codex") {
-    const reviewer = ctx.approvalsReviewer && ctx.approvalsReviewer();
-    if (!reviewer) {
-      return "bkit could not read the approvals reviewer from this chat's session log, so ask the owner to start a new chat.";
-    }
-    if (reviewer !== "user") {
-      return 'Ask the owner to set `approvals_reviewer = "user"` in `~/.codex/config.toml` and start a new chat.';
-    }
-    if (!codexRulesAsk(callCheckout(ctx))) {
-      return "Ask the owner to run `bkit upgrade`, which writes the rule that makes Codex ask to `.codex/rules/bkit.rules`, and to start a new chat.";
-    }
-    if (codexReadsCommand(command.trim())) return null;
-    return "Codex asks only for a plain command, so repeat it with no redirect, variable or substitution, and no backslash.";
-  }
-  if (host === "opencode") {
-    const root = callCheckout(ctx);
-    if (!opencodeConfigAsks(root)) {
-      return "Ask the owner to run `bkit upgrade`, which puts bkit's `experimental.tool.auto` rows last in `policies` of `.opencode/opencode.json`, and then to restart OpenCode.";
-    }
-    const skip = ["OPENCODE_CONFIG_PROJECT_DISABLE", "OPENCODE_DISABLE_PROJECT_CONFIG"].find(
-      (name) => !/^(?:0|false)?$/i.test(process.env[name] || ""),
-    );
-    if (skip) {
-      return `\`${skip}\` makes OpenCode skip the project config that holds bkit's rows. Ask the owner to unset it and restart OpenCode.`;
-    }
-    const override = opencodeOverride(root, path.resolve(ctx.cwd || root));
-    if (override) {
-      return `\`${override}\` sets an \`experimental.tool.auto\` policy or cannot be read, so it may make OpenCode approve without asking. Ask the owner to take that policy out of it or make it readable, and then to restart OpenCode.`;
-    }
-    // the rows' globs match the command as written, with one space between words
-    if (/^(?:cd .+ && )?"[^"]+" decisions apply --by=owner/.test(command)) return null;
-    return "OpenCode asks only for the command with one space between words and none before it, so repeat it that way.";
-  }
-  return "No setting of this host lifts this.";
-}
-
-/**
- * The bkit CLI the standard owner answer names, for a call's `ctx`: in the main checkout (the
- * folder above `git rev-parse --git-common-dir`, so a worktree resolves to the main checkout),
- * `node_modules/.bin/bkit` when it exists, else the first executable `bkit` on PATH, else that
- * pinned path. It MUST match the engine's `resolveBkitBinary`, which workflows print as `{BKIT}`.
- * `ctx.bkitPath`, when given, is the answer; a host with no file system or `require` gets the
- * pinned path.
- */
-function ownerBkitPath(ctx) {
-  if (ctx && typeof ctx.bkitPath === "string") return ctx.bkitPath;
-  const cwd = (ctx && (ctx.cwd || ctx.root)) || process.cwd();
-  const canLook = typeof fs !== "undefined" && typeof require === "function";
-  let common = ctx && ctx.guard && ctx.guard.commonDir;
-  if (!common && canLook) {
-    const env = { ...process.env };
-    for (const key of ["GIT_DIR", "GIT_WORK_TREE", "GIT_INDEX_FILE"]) delete env[key];
-    const run = require("node:child_process").spawnSync(
-      "git",
-      ["rev-parse", "--path-format=absolute", "--git-common-dir"],
-      { cwd, env, encoding: "utf-8", timeout: 2000, stdio: ["ignore", "pipe", "ignore"] },
-    );
-    common = !run.error && run.status === 0 ? String(run.stdout).trim() : null;
-  }
-  const main = common ? path.dirname(common) : (ctx && ctx.root) || cwd;
-  const pinned = path.join(main, "node_modules", ".bin", "bkit");
-  if (!canLook || fs.existsSync(pinned)) return pinned;
-  for (const dir of String(process.env.PATH || "").split(path.delimiter)) {
-    if (dir === "") continue;
-    const candidate = path.join(dir, "bkit");
-    try {
-      fs.accessSync(candidate, fs.constants.X_OK);
-      return candidate;
-    } catch {
-      // not executable here: try the next PATH folder
-    }
-  }
-  return pinned;
-}
-
-/** The standard owner answer's text: an optional `cd <dir> && `, the bkit path in double quotes, `--by=owner` first. */
-const OWNER_STANDARD_FORM =
-  /^(?:cd[ \t]+[^;&|<>`$()\n]+?[ \t]+&&[ \t]+)?"([^"$`\\\n]+)"[ \t]+decisions[ \t]+apply[ \t]+--by=owner(?=[ \t]|$)/;
-
-/**
- * Whether the trimmed command `text` (parsed as `cmds`) is the standard owner answer for the
- * bkit CLI at `bkit`: the owner answer alone, or after one `cd`.
- */
-function isStandardOwnerAnswer(text, cmds, bkit, host) {
-  const m =
-    host === "codex"
-      ? /^(?:cd[ \t]+[^;&|<>`$()\n]+?[ \t]+&&[ \t]+)?npx[ \t]+bkit[ \t]+decisions[ \t]+apply[ \t]+--by=owner(?=[ \t]|$)/.exec(
-          text,
-        )
-      : OWNER_STANDARD_FORM.exec(text);
-  if (!m || (host !== "codex" && m[1] !== bkit)) return false;
-  const answer = cmds[cmds.length - 1];
-  const lead = cmds.slice(0, -1);
-  if (lead.length > 1 || lead.some((x) => x.program !== "cd")) return false;
-  return (
-    Boolean(answer) &&
-    answer.words[0] === (host === "codex" ? "npx" : bkit) &&
-    answer.prefix.length === 0
-  );
-}
-
-/** A word that holds no shell syntax, so it needs no quotes. */
-const SHELL_PLAIN_WORD = /^[A-Za-z0-9_@%+=:,./-]+$/;
-
-/** `word` as one shell word: as is when it holds no shell syntax, else single-quoted. */
-function shellWord(word) {
-  if (SHELL_PLAIN_WORD.test(word)) return word;
-  return "'" + word.split("'").join("'\\''") + "'";
-}
-
-/**
- * The standard form of the owner answer in `cmds` for the bkit CLI at `bkit`: the path in double
- * quotes, `decisions apply --by=owner`, then the command's other flags in their order.
- */
-function ownerRetry(rule, cmds, bkit, host) {
-  const c = cmds.find((x) => tierRuleHits(rule, x, null, [], null, undefined));
-  const head = c ? ownerAnswerHead(rule, c) : -1;
-  const rest = head < 0 ? [] : c.words.slice(head + 1 + rule.subwords.length);
-  const flags = rest.filter(
-    (w, i) => w !== rule.flag && !w.startsWith(`${rule.flag}=`) && rest[i - 1] !== rule.flag,
-  );
-  return [
-    `${host === "codex" ? "npx bkit" : `"${bkit}"`} ${rule.subwords.join(" ")} ${rule.flag}=${rule.value}`,
-    ...flags.map(shellWord),
-  ].join(" ");
-}
-
 /** A hard-deny verdict: refused on every call, on every host. */
 function hardVerdict(parts) {
   return { tier: "deny", table: "hard", ...parts };
@@ -4348,22 +4057,14 @@ function hardVerdict(parts) {
  *                                   the same command's edit evidence `edits`);
  *   `{ tier: "ask", id, what }`   — the production tier in a direct chat on a host that can
  *                                   prompt (`PROMPTING_HOSTS`), a hard deny everywhere else;
- *                                   the standard owner answer (`isStandardOwnerAnswer`) on a host
- *                                   whose bkit hook asks (`OWNER_ASK_HOSTS`); no verdict on the
- *                                   other hosts, whose own rule asks. In a managed run it is a
- *                                   hard deny where `ownerPromptGap` finds the host may not ask.
- *                                   An owner answer chained with another guarded command, or in
- *                                   any other form, is a hard deny whose `fix` names the
- *                                   standard form;
  *   `{ tier: "edit", edits }`     — the shell used as an edit channel (advisory only);
  *   null                          — nothing to say (the allow tier).
  * A lost-work row is hard unless `ctx.workAtRisk(paths, flags)` is false (`branchAtRisk` for
  * `git branch -D`); an absent check counts as at risk. With nothing at risk a lost-work or
  * cleanup row runs in a feature worktree and is refused once in the main checkout
  * (`ctx.guard.location`). `edits` is the evidence from `shellEditTargets`. `host` is the
- * hook's host; `ctx` is the call's `{ cwd, root, dirs, guard?, workAtRisk?, branchAtRisk?,
- * approvalsReviewer? }` (`hookContext` through `withGuardContext`). `approvalsReviewer()` is the
- * Codex chat's `approvals_reviewer`, read only for an owner answer in a managed run.
+ * hook's host; `ctx` is the call's `{ cwd, root, dirs, guard?, workAtRisk?, branchAtRisk? }`
+ * (`hookContext` through `withGuardContext`).
  */
 function classifyShell(c, host, ctx) {
   if (!c) return null;
@@ -4401,38 +4102,6 @@ function classifyShell(c, host, ctx) {
   const rows = hits.map((h) => h.rule);
   const checks = sharedChecks(ctx);
   const tiers = hits.map((h) => hitTier(h, guard.location, checks));
-  const ownerApply = rows.find((r) => r.kind === "decisions-owner");
-  if (ownerApply) {
-    const other =
-      rows.some((r, k) => r !== ownerApply && tiers[k] !== "allow") ||
-      shellSecretRead(cmds) ||
-      st.limit ||
-      (usesFetch(cmds) && !curlWgetHostAllowed(cmds, ctx.dirs));
-    if (other) {
-      return hardVerdict({
-        id: ownerApply.id,
-        what: `${ownerApply.what} chained with another guarded command`,
-        fix: "Run the owner answer as a call of its own, with no other command in the same call.",
-      });
-    }
-    const bkit = ownerBkitPath(ctx);
-    const text = String(c).trim();
-    if (!isStandardOwnerAnswer(text, cmds, bkit, host)) {
-      return hardVerdict({
-        id: ownerApply.id,
-        what: `${ownerApply.what} not in the standard form`,
-        fix: `Run the owner answer in the standard form, as a call of its own: ${ownerRetry(ownerApply, cmds, bkit, host)}`,
-      });
-    }
-    const gap = guard.mode === "managed" ? ownerPromptGap(host, String(c), ctx) : null;
-    if (gap !== null) {
-      return hardVerdict({
-        id: ownerApply.id,
-        what: ownerApply.what,
-        fix: `NEVER apply a decision as the owner from a bkit-manage run where the host may not ask a person first. ${gap} Or ask the owner to run this in a terminal: cd ${shellWord(st.baseCwd)} && ${text}`,
-      });
-    }
-  }
   const lostAt = tiers.indexOf("hard");
   if (lostAt >= 0) {
     // every hard hit is hard only because its checkout is unknown: committing would not help
@@ -4502,9 +4171,6 @@ function classifyShell(c, host, ctx) {
       fix: "NEVER run a production command from a workflow, a bkit-manage run or a host that cannot prompt. Run it from a direct Claude Code or Cursor chat.",
     });
   }
-  if (ownerApply && OWNER_ASK_HOSTS.includes(host)) {
-    return { tier: "ask", id: ownerApply.id, what: ownerApply.what };
-  }
   const once = rows[tiers.indexOf("refuse-once")];
   if (once) {
     return {
@@ -5309,57 +4975,6 @@ function decideShell(cmd, hookCtx, session) {
   return ask(advice.text);
 }
 
-/** Bytes per read, and the most bytes read, when looking for the latest turn of a session log. */
-const SESSION_LOG_CHUNK = 256 * 1024;
-const SESSION_LOG_LIMIT = 64 * 1024 * 1024;
-
-/** The approvals reviewer in one session-log row; undefined when the row is no `turn_context`. */
-function rowReviewer(bytes) {
-  if (!bytes.includes('"turn_context"')) return undefined;
-  const row = JSON.parse(bytes.toString("utf-8"));
-  if (!row || row.type !== "turn_context") return undefined;
-  return (row.payload && row.payload.approvals_reviewer) || null;
-}
-
-/**
- * Who approves in the current turn, from the session log at `file` (one JSON row per line): the
- * `approvals_reviewer` of its last `turn_context` row, read backwards from the end of the file.
- * Null when the log cannot be read, or its last turn cannot be found or parsed.
- */
-function latestReviewer(file) {
-  if (typeof file !== "string" || file === "") return null;
-  let fd = null;
-  try {
-    fd = fs.openSync(file, "r");
-    let end = fs.fstatSync(fd).size;
-    const floor = Math.max(0, end - SESSION_LOG_LIMIT);
-    // the pieces already read of the row that starts before `end`
-    let rest = [];
-    while (end > floor) {
-      const start = Math.max(floor, end - SESSION_LOG_CHUNK);
-      const chunk = Buffer.alloc(end - start);
-      if (fs.readSync(fd, chunk, 0, chunk.length, start) !== chunk.length) return null;
-      let to = chunk.length;
-      while (to > 0) {
-        const newline = chunk.lastIndexOf(10, to - 1);
-        if (newline < 0) break;
-        const found = rowReviewer(Buffer.concat([chunk.subarray(newline + 1, to), ...rest]));
-        if (found !== undefined) return found;
-        rest = [];
-        to = newline;
-      }
-      rest.unshift(chunk.subarray(0, to));
-      end = start;
-    }
-    return (floor === 0 && rowReviewer(Buffer.concat(rest))) || null;
-  } catch {
-    // an unreadable log names no reviewer
-    return null;
-  } finally {
-    if (fd !== null) fs.closeSync(fd);
-  }
-}
-
 /**
  * Entry point — pure. Takes the parsed hook payload, returns
  * `{ verdict: "allow"|"ask"|"deny", reason? }`, or `null` when bkit has no opinion
@@ -5378,11 +4993,7 @@ function bkitGuardrails(payload) {
   // Codex passes the command as a string, or as an argv array for some shells.
   const cmd = shellCommandText(input.command);
   if (typeof cmd !== "string") return null;
-  const ctx = {
-    ...hookContext(payload),
-    approvalsReviewer: () => latestReviewer(payload.transcript_path),
-  };
-  const decision = decideShell(cmd, ctx, payload.session_id);
+  const decision = decideShell(cmd, hookContext(payload), payload.session_id);
   return decision.verdict === "allow" ? null : decision;
 }
 
diff --git a/.codex/rules/bkit.rules b/.codex/rules/bkit.rules
index c30ddc65f..e3b4834c2 100644
--- a/.codex/rules/bkit.rules
+++ b/.codex/rules/bkit.rules
@@ -1,7 +1,7 @@
 # <!-- bkit:managed v6.3.0 — do not edit; run `bkit upgrade` to refresh -->
 # Written by bkit install and upgrade; a hand edit is reported as drift.
-# A forbidden rule refuses a hard-deny command that Codex's prefix rules can state; a prompt rule
-# asks before an owner answer. The guardrails hook refuses the rest, and covers these too.
+# A forbidden rule refuses a hard-deny command that Codex's prefix rules can state.
+# The guardrails hook refuses the rest, and covers these too.
 
 prefix_rule(
     pattern = ["git", "push", ["--force", "--force-with-lease", "--force-if-includes", "-f", "-uf", "-vf", "-qf", "-nf", "-df", "-4f", "-6f"]],
@@ -106,19 +106,3 @@ prefix_rule(
     match = ["git stash drop"],
     not_match = ["git status"],
 )
-
-prefix_rule(
-    pattern = ["npx", "bkit", "decisions", "apply", "--by=owner"],
-    decision = "prompt",
-    justification = "bkit decisions apply --by=owner records an answer as the owner: only the owner approves it.",
-    match = ["npx bkit decisions apply --by=owner --file=d.md --answer=Q1=A"],
-    not_match = ["npx bkit decisions apply --by=worker --file=d.md --answer=Q1=A"],
-)
-
-prefix_rule(
-    pattern = ["npx", "bkit", "decisions", "apply", "--by", "owner"],
-    decision = "prompt",
-    justification = "bkit decisions apply --by=owner records an answer as the owner: only the owner approves it.",
-    match = ["npx bkit decisions apply --by owner --file=d.md --answer=Q1=A"],
-    not_match = ["npx bkit decisions apply --by=worker --file=d.md --answer=Q1=A"],
-)
diff --git a/.cursor/commands/bkit-build.md b/.cursor/commands/bkit-build.md
index ecab36ea2..84530fdbe 100644
--- a/.cursor/commands/bkit-build.md
+++ b/.cursor/commands/bkit-build.md
@@ -323,7 +323,7 @@ A resume reads `verificationRecovery` before this section applies or asks; a non
    "{BKIT}" decisions apply --by=owner --file="docs/plans/{YYYYMM}/logs/{FID}/build-decision-{RUN}-{DECISION}.md" --answer=Q{n}={letter} [--answer=Q{n}={letter} …]
    ```
 
-   **If** it exits non-zero → **Failure Path**. **If** the owner answered → append `Owner ({YYYY-MM-DD}):` and the owner's reply, each line `> `-quoted, to the decision file with the file tool.
+   **If** it exits non-zero → **Failure Path**. **If** answered → append `Owner ({YYYY-MM-DD}):` and the owner's reply, each line `> `-quoted, to the decision file with the file tool, run `decisions answers` and show the owner's words beside each recorded option and fix task.
 
    **If** a `TEST EXCEPTION` was written → commit the plan alone first:
 
diff --git a/.cursor/commands/bkit-ship.md b/.cursor/commands/bkit-ship.md
index e2829cbd0..ceff1f38b 100644
--- a/.cursor/commands/bkit-ship.md
+++ b/.cursor/commands/bkit-ship.md
@@ -362,11 +362,13 @@ Ship Feature — Autonomous merge and archive
    "{BKIT}" status row --file="{STATUS}" --workflow=ship --type=owner-pause --field=reason=assumed >/dev/null || exit 1
    ```
 
-3. Record each reply before anything else, then write each answer. `{FILE}` and `{Q}` = the entry's `file` and `q`. "yes" answers no question here:
+3. Record each reply first, then write each answer (`{FILE}`, `{Q}` from entry; "yes" answers nothing):
+
    ```bash
    "{BKIT}" status row --file="{STATUS}" --workflow=ship --type=owner-answer >/dev/null || exit 1
    ```
-   A reply that names a letter (`B`, `B)` or `B) {option}`) means the option that letter labels. Write each `Confirm` or `Reject` reply's words with the file tool to `{WORKTREE_PATH}/docs/plans/{YYYYMM}/logs/{FID}/ship-owner-reason-{RUN}-{ENTRY}.md` (`{ENTRY}` = its position in the list). Route per entry:
+
+   A letter (`B`, `B)` or `B) {option}`) selects its option. Save each `Confirm` or `Reject` reply to `{WORKTREE_PATH}/docs/plans/{YYYYMM}/logs/{FID}/ship-owner-reason-{RUN}-{ENTRY}.md` (`{ENTRY}` = list position):
    - **If** the answer is `Confirm`:
      ```bash
      "{BKIT}" decisions apply --by=owner --file="{WORKTREE_PATH}/{FILE}" --q={Q} --confirm --reason-file="{WORKTREE_PATH}/docs/plans/{YYYYMM}/logs/{FID}/ship-owner-reason-{RUN}-{ENTRY}.md" --root="{WORKTREE_PATH}"
@@ -374,6 +376,9 @@ Ship Feature — Autonomous merge and archive
      **If** `decisions apply` exits non-zero → **Failure Path**.
    - **If** the answer is `Reject` → the same command and exit check with `--reject` in place of `--confirm`.
    - **Else** → ask again once the other entries are written → record the wait (step 2) → end turn.
+
+   Run `decisions answers` on `{FILE}` and show the owner's words beside each recorded outcome.
+
 4. Write a `needs-decision` deferral for every item still not confirmed:
    ```bash
    "{BKIT}" decisions pending --fid="{FID}" --month="{YYYYMM}" --root="{WORKTREE_PATH}" --defer
diff --git a/.cursor/commands/manage.md b/.cursor/commands/manage.md
index c158f1783..9846e9eb1 100644
--- a/.cursor/commands/manage.md
+++ b/.cursor/commands/manage.md
@@ -71,9 +71,9 @@ Manage — Run one parent issue or milestone to completion, only when the owner
 
 **Models:** Manager `grok-4.7` at `high`, worker `grok-4.7` at `medium`, landing reviewer a fresh worker.
 
-**Owner answers:** Run `"{BKIT}" decisions apply --by=owner {other flags}` as a call of its own, and the owner approves any prompt. `{BKIT}` is the absolute path of the main checkout's `bkit` (`node_modules/.bin/bkit`, else the one on `PATH`). Keep the quotes, spacing and flag order, because the guard refuses other spellings. **If** it is refused → give the owner the same command for a terminal.
+**Owner answers:** Run `"{BKIT}" decisions apply --by=owner {other flags}` straight away after the owner replies in this chat. Then read what was saved with `"{BKIT}" decisions answers --file={FILE}` and echo one chat line showing the owner's words beside the recorded option and any fix task (for example `Q156 B.1 → Fix now, task 10`).
 
-**Prompts:** An open approval prompt in this chat can hold you, worker reports included, until the owner answers it. Alert the owner before you run a command that opens one, and run each owner-answer command straight after the owner replies.
+**Prompts:** An open approval prompt in this chat can hold you, worker reports included, until the owner answers it. Alert the owner before you run a command that opens one.
 
 | Action | Desktop | CLI |
 | --- | --- | --- |
diff --git a/.cursor/hooks/bkit-gateguard.cjs b/.cursor/hooks/bkit-gateguard.cjs
index 983daca21..e231d3f8f 100644
--- a/.cursor/hooks/bkit-gateguard.cjs
+++ b/.cursor/hooks/bkit-gateguard.cjs
@@ -103,12 +103,6 @@ function composeAdvice(v, host, budget, call = {}) {
         selected: [],
       };
     case "ask":
-      if (v.id === "decisions-apply-owner") {
-        return {
-          text: `bkit guardrails: this command records an answer as the owner (${v.what}). Only the owner approves it: allow it only if the owner gave this answer in the chat.\nCommand: ${shown}`,
-          selected: [],
-        };
-      }
       return {
         text: `bkit guardrails: this is a production command (${v.what}). The rule is in .agents/rules.md § Git, CI & Merges.\nCommand: ${shown}`,
         selected: [],
diff --git a/.cursor/hooks/bkit-guardrails.cjs b/.cursor/hooks/bkit-guardrails.cjs
index dff8aee51..2e7ef7523 100644
--- a/.cursor/hooks/bkit-guardrails.cjs
+++ b/.cursor/hooks/bkit-guardrails.cjs
@@ -82,12 +82,6 @@ function composeAdvice(v, host, budget, call = {}) {
         selected: [],
       };
     case "ask":
-      if (v.id === "decisions-apply-owner") {
-        return {
-          text: `bkit guardrails: this command records an answer as the owner (${v.what}). Only the owner approves it: allow it only if the owner gave this answer in the chat.\nCommand: ${shown}`,
-          selected: [],
-        };
-      }
       return {
         text: `bkit guardrails: this is a production command (${v.what}). The rule is in .agents/rules.md § Git, CI & Merges.\nCommand: ${shown}`,
         selected: [],
@@ -2980,18 +2974,6 @@ const SHELL_TIER_TABLE = [
     sub: "checkout",
     what: "a branch switch in the main checkout",
   },
-  {
-    id: "decisions-apply-owner",
-    tier: "ask",
-    backstop: false,
-    kind: "decisions-owner",
-    programs: ["bkit"],
-    cliScripts: ["cli.js", "cli.ts"],
-    subwords: ["decisions", "apply"],
-    flag: "--by",
-    value: "owner",
-    what: "bkit decisions apply --by=owner",
-  },
   {
     id: "git-stash",
     tier: "refuse-once",
@@ -3244,33 +3226,6 @@ function gitRuleHits(rule, g, ctx, target) {
   return rule.kind === "git-rebase" && (g.short.has(rule.shortFlag) || g.long.has(rule.longFlag));
 }
 
-/**
- * Whether `words` carry `flag` (`--by=owner` or `--by owner`, the two forms the CLI parses) with
- * `value`, or with a value the guard cannot read (`$WHO`, a command substitution).
- */
-function flagValueIs(words, flag, value) {
-  return words.some((w, i) => {
-    let given = null;
-    if (w === flag) given = words[i + 1];
-    else if (w.startsWith(flag + "=")) given = w.slice(flag.length + 1);
-    return given !== null && given !== undefined && (given === value || /[$`]/.test(given));
-  });
-}
-
-/**
- * The index of the bkit program word followed by the `decisions-owner` row's subwords in the
- * parsed command `c`, or -1. A program word the guard cannot read (`"$B"`, `"$(which bkit)"`)
- * counts as bkit.
- */
-function ownerAnswerHead(rule, c) {
-  return c.words.findIndex((w, i) => {
-    const base = programName(w);
-    const head =
-      rule.programs.includes(base) || rule.cliScripts.includes(base) || (c.dyn || []).includes(w);
-    return head && rule.subwords.every((sw, k) => c.words[i + 1 + k] === sw);
-  });
-}
-
 /** Whether one parsed command (`c`, its git parse `g`, its operands `ops`) matches a `SHELL_TIER_TABLE` row. */
 function tierRuleHits(rule, c, g, ops, ctx, target) {
   switch (rule.kind) {
@@ -3281,8 +3236,6 @@ function tierRuleHits(rule, c, g, ops, ctx, target) {
     case "git-switch":
     case "git-rebase":
       return Boolean(g) && gitRuleHits(rule, g, ctx, target);
-    case "decisions-owner":
-      return flagValueIs(c.words, rule.flag, rule.value) && ownerAnswerHead(rule, c) >= 0;
     case "program-ops":
       return rule.programs.includes(c.program) && ops[0] === rule.operand;
     case "global-install":
@@ -4081,250 +4034,6 @@ function protectedWhat(hit, one, held) {
 /** Hosts that can show a prompt to the person in the chat. */
 const PROMPTING_HOSTS = ["claude", "cursor"];
 
-/** Hosts whose bkit hook asks for the owner answer; the other hosts ask through their own rule. */
-const OWNER_ASK_HOSTS = [...PROMPTING_HOSTS, "antigravity"];
-
-/**
- * Whether Codex can match its `prompt` rule against `text`: the rule covers only plain and quoted
- * words joined by `&&`, so any other command may run without a prompt.
- */
-function codexReadsCommand(text) {
-  const words = text.replace(/'[^']*'|"[^"$`\\]*"/g, "w");
-  return !/["'`$\\<>(){}\n]|[ \t]#|(?:^|[^&])&(?:[^&]|$)/.test(words);
-}
-
-/**
- * The globs that match the standard owner answer of the `decisions-owner` row `rule`, up to the
- * flag's value: a double-quoted absolute path ending in the program name, the subwords, then the
- * flag, with and without a `cd * && ` prefix. A host's own ask rows are built from these.
- */
-function ownerAnswerGlobs(rule) {
-  return rule.programs.flatMap((program) => {
-    const answer = `"/*/${program}" ${rule.subwords.join(" ")} ${rule.flag}=${rule.value}`;
-    return [answer, `cd * && ${answer}`];
-  });
-}
-
-/**
- * The `policies` rows of `.opencode/opencode.json` that make OpenCode put the standard owner
- * answer of the `decisions-owner` row `rule` to a person, also when it runs with `--auto`.
- */
-function opencodeOwnerPolicies(rule) {
-  return ownerAnswerGlobs(rule).map((glob) => ({
-    action: "experimental.tool.auto",
-    resource: `shell:${glob}*`,
-    effect: "deny",
-  }));
-}
-
-/** The top folder of the checkout a call runs in. */
-function callCheckout(ctx) {
-  return path.resolve((ctx.guard && ctx.guard.root) || ctx.root || ctx.cwd || process.cwd());
-}
-
-/** The text of `file`: empty when it does not exist, null when it exists and cannot be read. */
-function hostConfigText(file) {
-  if (typeof fs === "undefined") return null;
-  try {
-    return fs.readFileSync(file, "utf8");
-  } catch (err) {
-    return err.code === "ENOENT" || err.code === "ENOTDIR" ? "" : null;
-  }
-}
-
-/**
- * Whether the `.opencode/opencode.json` under `root` holds every row of `opencodeOwnerPolicies`
- * with no later row of the same action that has another effect: the last matching row wins. A
- * config that cannot be read or parsed does not.
- */
-function opencodeConfigAsks(root) {
-  let config;
-  try {
-    config = JSON.parse(hostConfigText(path.join(root, ".opencode", "opencode.json")) || "{}");
-  } catch (err) {
-    if (err instanceof SyntaxError) return false;
-    throw err;
-  }
-  if (!config || !Array.isArray(config.policies)) return false;
-  const wanted = opencodeOwnerPolicies(SHELL_TIER_TABLE.find((r) => r.kind === "decisions-owner"));
-  const { action, effect } = wanted[0];
-  const held = config.policies.filter((p) => p && p.action === action);
-  const last = held.slice(held.findLastIndex((p) => p.effect !== effect) + 1);
-  return wanted.every((row) => last.some((p) => p.resource === row.resource));
-}
-
-/**
- * The first OpenCode config that may overrule the rows in the checkout at `root`: one that names
- * `experimental.tool.auto`, or that exists and cannot be read; null when there is none. OpenCode
- * ranks these above `<root>/.opencode/opencode.json`: its global folder, the `OPENCODE_CONFIG`
- * file, `opencode.json(c)` in `cwd` and every folder above it, and the `.opencode` folders above
- * `root`, where one that itself holds bkit's rows still asks. `OPENCODE_CONFIG_CONTENT` counts too.
- */
-function opencodeOverride(root, cwd) {
-  const env = process.env;
-  const pair = (dir) => ["opencode.json", "opencode.jsonc"].map((name) => path.join(dir, name));
-  const above = (dir) =>
-    path.dirname(dir) === dir ? [] : [path.dirname(dir), ...above(path.dirname(dir))];
-  const files = [
-    ...pair(
-      env.OPENCODE_CONFIG_DIR ||
-        path.join(env.XDG_CONFIG_HOME || path.join(os.homedir(), ".config"), "opencode"),
-    ),
-    ...(env.OPENCODE_CONFIG ? [path.resolve(env.OPENCODE_CONFIG)] : []),
-    ...[cwd, ...above(cwd)].flatMap(pair),
-    ...above(root)
-      .filter((dir) => !opencodeConfigAsks(dir))
-      .flatMap((dir) => pair(path.join(dir, ".opencode"))),
-  ];
-  const mayAllow = (text) => text === null || text.includes("experimental.tool.auto");
-  const found = files.find((file) => mayAllow(hostConfigText(file)));
-  if (found) return found;
-  return mayAllow(env.OPENCODE_CONFIG_CONTENT || "") ? "OPENCODE_CONFIG_CONTENT" : null;
-}
-
-/** Whether the bkit rules file in the checkout at `root` makes Codex prompt for the standard owner answer. */
-function codexRulesAsk(root) {
-  const rule = SHELL_TIER_TABLE.find((r) => r.kind === "decisions-owner");
-  const words = ["npx", ...rule.programs, ...rule.subwords, `${rule.flag}=${rule.value}`];
-  const pattern = words.map((word) => JSON.stringify(word)).join(", ");
-  const text = hostConfigText(path.join(root, ".codex", "rules", "bkit.rules")) || "";
-  return text.includes(`\n    pattern = [${pattern}],\n    decision = "prompt",`);
-}
-
-/**
- * What keeps `host` from being certain to put the standard owner answer `command` to a person in a
- * managed run, as the step that changes it; null when bkit's own hook asks there
- * (`OWNER_ASK_HOSTS`) or the settings the guard can read show that the host's own rule asks.
- */
-function ownerPromptGap(host, command, ctx) {
-  if (OWNER_ASK_HOSTS.includes(host)) return null;
-  if (host === "codex") {
-    const reviewer = ctx.approvalsReviewer && ctx.approvalsReviewer();
-    if (!reviewer) {
-      return "bkit could not read the approvals reviewer from this chat's session log, so ask the owner to start a new chat.";
-    }
-    if (reviewer !== "user") {
-      return 'Ask the owner to set `approvals_reviewer = "user"` in `~/.codex/config.toml` and start a new chat.';
-    }
-    if (!codexRulesAsk(callCheckout(ctx))) {
-      return "Ask the owner to run `bkit upgrade`, which writes the rule that makes Codex ask to `.codex/rules/bkit.rules`, and to start a new chat.";
-    }
-    if (codexReadsCommand(command.trim())) return null;
-    return "Codex asks only for a plain command, so repeat it with no redirect, variable or substitution, and no backslash.";
-  }
-  if (host === "opencode") {
-    const root = callCheckout(ctx);
-    if (!opencodeConfigAsks(root)) {
-      return "Ask the owner to run `bkit upgrade`, which puts bkit's `experimental.tool.auto` rows last in `policies` of `.opencode/opencode.json`, and then to restart OpenCode.";
-    }
-    const skip = ["OPENCODE_CONFIG_PROJECT_DISABLE", "OPENCODE_DISABLE_PROJECT_CONFIG"].find(
-      (name) => !/^(?:0|false)?$/i.test(process.env[name] || ""),
-    );
-    if (skip) {
-      return `\`${skip}\` makes OpenCode skip the project config that holds bkit's rows. Ask the owner to unset it and restart OpenCode.`;
-    }
-    const override = opencodeOverride(root, path.resolve(ctx.cwd || root));
-    if (override) {
-      return `\`${override}\` sets an \`experimental.tool.auto\` policy or cannot be read, so it may make OpenCode approve without asking. Ask the owner to take that policy out of it or make it readable, and then to restart OpenCode.`;
-    }
-    // the rows' globs match the command as written, with one space between words
-    if (/^(?:cd .+ && )?"[^"]+" decisions apply --by=owner/.test(command)) return null;
-    return "OpenCode asks only for the command with one space between words and none before it, so repeat it that way.";
-  }
-  return "No setting of this host lifts this.";
-}
-
-/**
- * The bkit CLI the standard owner answer names, for a call's `ctx`: in the main checkout (the
- * folder above `git rev-parse --git-common-dir`, so a worktree resolves to the main checkout),
- * `node_modules/.bin/bkit` when it exists, else the first executable `bkit` on PATH, else that
- * pinned path. It MUST match the engine's `resolveBkitBinary`, which workflows print as `{BKIT}`.
- * `ctx.bkitPath`, when given, is the answer; a host with no file system or `require` gets the
- * pinned path.
- */
-function ownerBkitPath(ctx) {
-  if (ctx && typeof ctx.bkitPath === "string") return ctx.bkitPath;
-  const cwd = (ctx && (ctx.cwd || ctx.root)) || process.cwd();
-  const canLook = typeof fs !== "undefined" && typeof require === "function";
-  let common = ctx && ctx.guard && ctx.guard.commonDir;
-  if (!common && canLook) {
-    const env = { ...process.env };
-    for (const key of ["GIT_DIR", "GIT_WORK_TREE", "GIT_INDEX_FILE"]) delete env[key];
-    const run = require("node:child_process").spawnSync(
-      "git",
-      ["rev-parse", "--path-format=absolute", "--git-common-dir"],
-      { cwd, env, encoding: "utf-8", timeout: 2000, stdio: ["ignore", "pipe", "ignore"] },
-    );
-    common = !run.error && run.status === 0 ? String(run.stdout).trim() : null;
-  }
-  const main = common ? path.dirname(common) : (ctx && ctx.root) || cwd;
-  const pinned = path.join(main, "node_modules", ".bin", "bkit");
-  if (!canLook || fs.existsSync(pinned)) return pinned;
-  for (const dir of String(process.env.PATH || "").split(path.delimiter)) {
-    if (dir === "") continue;
-    const candidate = path.join(dir, "bkit");
-    try {
-      fs.accessSync(candidate, fs.constants.X_OK);
-      return candidate;
-    } catch {
-      // not executable here: try the next PATH folder
-    }
-  }
-  return pinned;
-}
-
-/** The standard owner answer's text: an optional `cd <dir> && `, the bkit path in double quotes, `--by=owner` first. */
-const OWNER_STANDARD_FORM =
-  /^(?:cd[ \t]+[^;&|<>`$()\n]+?[ \t]+&&[ \t]+)?"([^"$`\\\n]+)"[ \t]+decisions[ \t]+apply[ \t]+--by=owner(?=[ \t]|$)/;
-
-/**
- * Whether the trimmed command `text` (parsed as `cmds`) is the standard owner answer for the
- * bkit CLI at `bkit`: the owner answer alone, or after one `cd`.
- */
-function isStandardOwnerAnswer(text, cmds, bkit, host) {
-  const m =
-    host === "codex"
-      ? /^(?:cd[ \t]+[^;&|<>`$()\n]+?[ \t]+&&[ \t]+)?npx[ \t]+bkit[ \t]+decisions[ \t]+apply[ \t]+--by=owner(?=[ \t]|$)/.exec(
-          text,
-        )
-      : OWNER_STANDARD_FORM.exec(text);
-  if (!m || (host !== "codex" && m[1] !== bkit)) return false;
-  const answer = cmds[cmds.length - 1];
-  const lead = cmds.slice(0, -1);
-  if (lead.length > 1 || lead.some((x) => x.program !== "cd")) return false;
-  return (
-    Boolean(answer) &&
-    answer.words[0] === (host === "codex" ? "npx" : bkit) &&
-    answer.prefix.length === 0
-  );
-}
-
-/** A word that holds no shell syntax, so it needs no quotes. */
-const SHELL_PLAIN_WORD = /^[A-Za-z0-9_@%+=:,./-]+$/;
-
-/** `word` as one shell word: as is when it holds no shell syntax, else single-quoted. */
-function shellWord(word) {
-  if (SHELL_PLAIN_WORD.test(word)) return word;
-  return "'" + word.split("'").join("'\\''") + "'";
-}
-
-/**
- * The standard form of the owner answer in `cmds` for the bkit CLI at `bkit`: the path in double
- * quotes, `decisions apply --by=owner`, then the command's other flags in their order.
- */
-function ownerRetry(rule, cmds, bkit, host) {
-  const c = cmds.find((x) => tierRuleHits(rule, x, null, [], null, undefined));
-  const head = c ? ownerAnswerHead(rule, c) : -1;
-  const rest = head < 0 ? [] : c.words.slice(head + 1 + rule.subwords.length);
-  const flags = rest.filter(
-    (w, i) => w !== rule.flag && !w.startsWith(`${rule.flag}=`) && rest[i - 1] !== rule.flag,
-  );
-  return [
-    `${host === "codex" ? "npx bkit" : `"${bkit}"`} ${rule.subwords.join(" ")} ${rule.flag}=${rule.value}`,
-    ...flags.map(shellWord),
-  ].join(" ");
-}
-
 /** A hard-deny verdict: refused on every call, on every host. */
 function hardVerdict(parts) {
   return { tier: "deny", table: "hard", ...parts };
@@ -4338,22 +4047,14 @@ function hardVerdict(parts) {
  *                                   the same command's edit evidence `edits`);
  *   `{ tier: "ask", id, what }`   — the production tier in a direct chat on a host that can
  *                                   prompt (`PROMPTING_HOSTS`), a hard deny everywhere else;
- *                                   the standard owner answer (`isStandardOwnerAnswer`) on a host
- *                                   whose bkit hook asks (`OWNER_ASK_HOSTS`); no verdict on the
- *                                   other hosts, whose own rule asks. In a managed run it is a
- *                                   hard deny where `ownerPromptGap` finds the host may not ask.
- *                                   An owner answer chained with another guarded command, or in
- *                                   any other form, is a hard deny whose `fix` names the
- *                                   standard form;
  *   `{ tier: "edit", edits }`     — the shell used as an edit channel (advisory only);
  *   null                          — nothing to say (the allow tier).
  * A lost-work row is hard unless `ctx.workAtRisk(paths, flags)` is false (`branchAtRisk` for
  * `git branch -D`); an absent check counts as at risk. With nothing at risk a lost-work or
  * cleanup row runs in a feature worktree and is refused once in the main checkout
  * (`ctx.guard.location`). `edits` is the evidence from `shellEditTargets`. `host` is the
- * hook's host; `ctx` is the call's `{ cwd, root, dirs, guard?, workAtRisk?, branchAtRisk?,
- * approvalsReviewer? }` (`hookContext` through `withGuardContext`). `approvalsReviewer()` is the
- * Codex chat's `approvals_reviewer`, read only for an owner answer in a managed run.
+ * hook's host; `ctx` is the call's `{ cwd, root, dirs, guard?, workAtRisk?, branchAtRisk? }`
+ * (`hookContext` through `withGuardContext`).
  */
 function classifyShell(c, host, ctx) {
   if (!c) return null;
@@ -4391,38 +4092,6 @@ function classifyShell(c, host, ctx) {
   const rows = hits.map((h) => h.rule);
   const checks = sharedChecks(ctx);
   const tiers = hits.map((h) => hitTier(h, guard.location, checks));
-  const ownerApply = rows.find((r) => r.kind === "decisions-owner");
-  if (ownerApply) {
-    const other =
-      rows.some((r, k) => r !== ownerApply && tiers[k] !== "allow") ||
-      shellSecretRead(cmds) ||
-      st.limit ||
-      (usesFetch(cmds) && !curlWgetHostAllowed(cmds, ctx.dirs));
-    if (other) {
-      return hardVerdict({
-        id: ownerApply.id,
-        what: `${ownerApply.what} chained with another guarded command`,
-        fix: "Run the owner answer as a call of its own, with no other command in the same call.",
-      });
-    }
-    const bkit = ownerBkitPath(ctx);
-    const text = String(c).trim();
-    if (!isStandardOwnerAnswer(text, cmds, bkit, host)) {
-      return hardVerdict({
-        id: ownerApply.id,
-        what: `${ownerApply.what} not in the standard form`,
-        fix: `Run the owner answer in the standard form, as a call of its own: ${ownerRetry(ownerApply, cmds, bkit, host)}`,
-      });
-    }
-    const gap = guard.mode === "managed" ? ownerPromptGap(host, String(c), ctx) : null;
-    if (gap !== null) {
-      return hardVerdict({
-        id: ownerApply.id,
-        what: ownerApply.what,
-        fix: `NEVER apply a decision as the owner from a bkit-manage run where the host may not ask a person first. ${gap} Or ask the owner to run this in a terminal: cd ${shellWord(st.baseCwd)} && ${text}`,
-      });
-    }
-  }
   const lostAt = tiers.indexOf("hard");
   if (lostAt >= 0) {
     // every hard hit is hard only because its checkout is unknown: committing would not help
@@ -4492,9 +4161,6 @@ function classifyShell(c, host, ctx) {
       fix: "NEVER run a production command from a workflow, a bkit-manage run or a host that cannot prompt. Run it from a direct Claude Code or Cursor chat.",
     });
   }
-  if (ownerApply && OWNER_ASK_HOSTS.includes(host)) {
-    return { tier: "ask", id: ownerApply.id, what: ownerApply.what };
-  }
   const once = rows[tiers.indexOf("refuse-once")];
   if (once) {
     return {
diff --git a/.grok/config.toml b/.grok/config.toml
deleted file mode 100644
index 29f04e259..000000000
--- a/.grok/config.toml
+++ /dev/null
@@ -1,11 +0,0 @@
-[permission]
-ask = [
-  'Bash(bkit decisions apply *--by=owner*)',
-  'Bash(bkit decisions apply *--by owner*)',
-  'Bash(npx *bkit decisions apply *--by=owner*)',
-  'Bash(npx *bkit decisions apply *--by owner*)',
-  'Bash(pnpm *bkit decisions apply *--by=owner*)',
-  'Bash(pnpm *bkit decisions apply *--by owner*)',
-  'Bash(node *cli.js decisions apply *--by=owner*)',
-  'Bash(node *cli.js decisions apply *--by owner*)',
-]
diff --git a/.opencode/commands/bkit-build.md b/.opencode/commands/bkit-build.md
index d8ccddb6e..26041a93a 100644
--- a/.opencode/commands/bkit-build.md
+++ b/.opencode/commands/bkit-build.md
@@ -327,7 +327,7 @@ A resume reads `verificationRecovery` before this section applies or asks; a non
    "{BKIT}" decisions apply --by=owner --file="docs/plans/{YYYYMM}/logs/{FID}/build-decision-{RUN}-{DECISION}.md" --answer=Q{n}={letter} [--answer=Q{n}={letter} …]
    ```
 
-   **If** it exits non-zero → **Failure Path**. **If** the owner answered → append `Owner ({YYYY-MM-DD}):` and the owner's reply, each line `> `-quoted, to the decision file with the file tool.
+   **If** it exits non-zero → **Failure Path**. **If** answered → append `Owner ({YYYY-MM-DD}):` and the owner's reply, each line `> `-quoted, to the decision file with the file tool, run `decisions answers` and show the owner's words beside each recorded option and fix task.
 
    **If** a `TEST EXCEPTION` was written → commit the plan alone first:
 
diff --git a/.opencode/commands/bkit-ship.md b/.opencode/commands/bkit-ship.md
index e3fc62c16..8e6b3c246 100644
--- a/.opencode/commands/bkit-ship.md
+++ b/.opencode/commands/bkit-ship.md
@@ -366,11 +366,13 @@ $ARGUMENTS
    "{BKIT}" status row --file="{STATUS}" --workflow=ship --type=owner-pause --field=reason=assumed >/dev/null || exit 1
    ```
 
-3. Record each reply before anything else, then write each answer. `{FILE}` and `{Q}` = the entry's `file` and `q`. "yes" answers no question here:
+3. Record each reply first, then write each answer (`{FILE}`, `{Q}` from entry; "yes" answers nothing):
+
    ```bash
    "{BKIT}" status row --file="{STATUS}" --workflow=ship --type=owner-answer >/dev/null || exit 1
    ```
-   A reply that names a letter (`B`, `B)` or `B) {option}`) means the option that letter labels. Write each `Confirm` or `Reject` reply's words with the file tool to `{WORKTREE_PATH}/docs/plans/{YYYYMM}/logs/{FID}/ship-owner-reason-{RUN}-{ENTRY}.md` (`{ENTRY}` = its position in the list). Route per entry:
+
+   A letter (`B`, `B)` or `B) {option}`) selects its option. Save each `Confirm` or `Reject` reply to `{WORKTREE_PATH}/docs/plans/{YYYYMM}/logs/{FID}/ship-owner-reason-{RUN}-{ENTRY}.md` (`{ENTRY}` = list position):
    - **If** the answer is `Confirm`:
      ```bash
      "{BKIT}" decisions apply --by=owner --file="{WORKTREE_PATH}/{FILE}" --q={Q} --confirm --reason-file="{WORKTREE_PATH}/docs/plans/{YYYYMM}/logs/{FID}/ship-owner-reason-{RUN}-{ENTRY}.md" --root="{WORKTREE_PATH}"
@@ -378,6 +380,9 @@ $ARGUMENTS
      **If** `decisions apply` exits non-zero → **Failure Path**.
    - **If** the answer is `Reject` → the same command and exit check with `--reject` in place of `--confirm`.
    - **Else** → ask again once the other entries are written → record the wait (step 2) → end turn.
+
+   Run `decisions answers` on `{FILE}` and show the owner's words beside each recorded outcome.
+
 4. Write a `needs-decision` deferral for every item still not confirmed:
    ```bash
    "{BKIT}" decisions pending --fid="{FID}" --month="{YYYYMM}" --root="{WORKTREE_PATH}" --defer
diff --git a/.opencode/commands/manage.md b/.opencode/commands/manage.md
index 6734994e9..ecf644db8 100644
--- a/.opencode/commands/manage.md
+++ b/.opencode/commands/manage.md
@@ -75,9 +75,9 @@ $ARGUMENTS
 
 **Models:** Manager, worker and landing reviewer on the installed provider's `deepseek-v4.1-flash` ID (`.bkit/prompts.md` § Orchestrators), manager at `high`, worker at `medium`. The landing reviewer is a fresh worker.
 
-**Owner answers:** Run `"{BKIT}" decisions apply --by=owner {other flags}` as a call of its own, and the owner approves any prompt. `{BKIT}` is the absolute path of the main checkout's `bkit` (`node_modules/.bin/bkit`, else the one on `PATH`). Keep the quotes, spacing and flag order, because the guard refuses other spellings. **If** it is refused → give the owner the same command for a terminal.
+**Owner answers:** Run `"{BKIT}" decisions apply --by=owner {other flags}` straight away after the owner replies in this chat. Then read what was saved with `"{BKIT}" decisions answers --file={FILE}` and echo one chat line showing the owner's words beside the recorded option and any fix task (for example `Q156 B.1 → Fix now, task 10`).
 
-**Prompts:** An open approval prompt in this chat can hold you, worker reports included, until the owner answers it. Alert the owner before you run a command that opens one, and run each owner-answer command straight after the owner replies.
+**Prompts:** An open approval prompt in this chat can hold you, worker reports included, until the owner answers it. Alert the owner before you run a command that opens one.
 
 | Action | Desktop and CLI |
 | --- | --- |
diff --git a/.opencode/opencode.json b/.opencode/opencode.json
index 095cda487..28a8ddb4b 100644
--- a/.opencode/opencode.json
+++ b/.opencode/opencode.json
@@ -16,10 +16,6 @@
     "webfetch": "allow",
     "bash": {
       "*": "allow",
-      "\"/*/bkit\" decisions apply --by=owner": "ask",
-      "\"/*/bkit\" decisions apply --by=owner *": "ask",
-      "cd * && \"/*/bkit\" decisions apply --by=owner": "ask",
-      "cd * && \"/*/bkit\" decisions apply --by=owner *": "ask",
       "git push --force*": "deny",
       "git push *--force*": "deny",
       "git push --force-with-lease*": "deny",
@@ -156,17 +152,5 @@
         "apiKey": "{env:BKIT_OPENCODE_API_KEY}"
       }
     }
-  },
-  "policies": [
-    {
-      "action": "experimental.tool.auto",
-      "resource": "shell:\"/*/bkit\" decisions apply --by=owner*",
-      "effect": "deny"
-    },
-    {
-      "action": "experimental.tool.auto",
-      "resource": "shell:cd * && \"/*/bkit\" decisions apply --by=owner*",
-      "effect": "deny"
-    }
-  ]
+  }
 }
diff --git a/.opencode/plugin/bkit-gateguard.js b/.opencode/plugin/bkit-gateguard.js
index 484533ed9..a9cc6f8b1 100644
--- a/.opencode/plugin/bkit-gateguard.js
+++ b/.opencode/plugin/bkit-gateguard.js
@@ -125,12 +125,6 @@ function composeAdvice(v, host, budget, call = {}) {
         selected: [],
       };
     case "ask":
-      if (v.id === "decisions-apply-owner") {
-        return {
-          text: `bkit guardrails: this command records an answer as the owner (${v.what}). Only the owner approves it: allow it only if the owner gave this answer in the chat.\nCommand: ${shown}`,
-          selected: [],
-        };
-      }
       return {
         text: `bkit guardrails: this is a production command (${v.what}). The rule is in .agents/rules.md § Git, CI & Merges.\nCommand: ${shown}`,
         selected: [],
diff --git a/.opencode/plugin/bkit-guardrails.js b/.opencode/plugin/bkit-guardrails.js
index 5bf68810e..6782fb8d2 100644
--- a/.opencode/plugin/bkit-guardrails.js
+++ b/.opencode/plugin/bkit-guardrails.js
@@ -100,12 +100,6 @@ function composeAdvice(v, host, budget, call = {}) {
         selected: [],
       };
     case "ask":
-      if (v.id === "decisions-apply-owner") {
-        return {
-          text: `bkit guardrails: this command records an answer as the owner (${v.what}). Only the owner approves it: allow it only if the owner gave this answer in the chat.\nCommand: ${shown}`,
-          selected: [],
-        };
-      }
       return {
         text: `bkit guardrails: this is a production command (${v.what}). The rule is in .agents/rules.md § Git, CI & Merges.\nCommand: ${shown}`,
         selected: [],
@@ -2998,18 +2992,6 @@ const SHELL_TIER_TABLE = [
     sub: "checkout",
     what: "a branch switch in the main checkout",
   },
-  {
-    id: "decisions-apply-owner",
-    tier: "ask",
-    backstop: false,
-    kind: "decisions-owner",
-    programs: ["bkit"],
-    cliScripts: ["cli.js", "cli.ts"],
-    subwords: ["decisions", "apply"],
-    flag: "--by",
-    value: "owner",
-    what: "bkit decisions apply --by=owner",
-  },
   {
     id: "git-stash",
     tier: "refuse-once",
@@ -3262,33 +3244,6 @@ function gitRuleHits(rule, g, ctx, target) {
   return rule.kind === "git-rebase" && (g.short.has(rule.shortFlag) || g.long.has(rule.longFlag));
 }
 
-/**
- * Whether `words` carry `flag` (`--by=owner` or `--by owner`, the two forms the CLI parses) with
- * `value`, or with a value the guard cannot read (`$WHO`, a command substitution).
- */
-function flagValueIs(words, flag, value) {
-  return words.some((w, i) => {
-    let given = null;
-    if (w === flag) given = words[i + 1];
-    else if (w.startsWith(flag + "=")) given = w.slice(flag.length + 1);
-    return given !== null && given !== undefined && (given === value || /[$`]/.test(given));
-  });
-}
-
-/**
- * The index of the bkit program word followed by the `decisions-owner` row's subwords in the
- * parsed command `c`, or -1. A program word the guard cannot read (`"$B"`, `"$(which bkit)"`)
- * counts as bkit.
- */
-function ownerAnswerHead(rule, c) {
-  return c.words.findIndex((w, i) => {
-    const base = programName(w);
-    const head =
-      rule.programs.includes(base) || rule.cliScripts.includes(base) || (c.dyn || []).includes(w);
-    return head && rule.subwords.every((sw, k) => c.words[i + 1 + k] === sw);
-  });
-}
-
 /** Whether one parsed command (`c`, its git parse `g`, its operands `ops`) matches a `SHELL_TIER_TABLE` row. */
 function tierRuleHits(rule, c, g, ops, ctx, target) {
   switch (rule.kind) {
@@ -3299,8 +3254,6 @@ function tierRuleHits(rule, c, g, ops, ctx, target) {
     case "git-switch":
     case "git-rebase":
       return Boolean(g) && gitRuleHits(rule, g, ctx, target);
-    case "decisions-owner":
-      return flagValueIs(c.words, rule.flag, rule.value) && ownerAnswerHead(rule, c) >= 0;
     case "program-ops":
       return rule.programs.includes(c.program) && ops[0] === rule.operand;
     case "global-install":
@@ -4099,250 +4052,6 @@ function protectedWhat(hit, one, held) {
 /** Hosts that can show a prompt to the person in the chat. */
 const PROMPTING_HOSTS = ["claude", "cursor"];
 
-/** Hosts whose bkit hook asks for the owner answer; the other hosts ask through their own rule. */
-const OWNER_ASK_HOSTS = [...PROMPTING_HOSTS, "antigravity"];
-
-/**
- * Whether Codex can match its `prompt` rule against `text`: the rule covers only plain and quoted
- * words joined by `&&`, so any other command may run without a prompt.
- */
-function codexReadsCommand(text) {
-  const words = text.replace(/'[^']*'|"[^"$`\\]*"/g, "w");
-  return !/["'`$\\<>(){}\n]|[ \t]#|(?:^|[^&])&(?:[^&]|$)/.test(words);
-}
-
-/**
- * The globs that match the standard owner answer of the `decisions-owner` row `rule`, up to the
- * flag's value: a double-quoted absolute path ending in the program name, the subwords, then the
- * flag, with and without a `cd * && ` prefix. A host's own ask rows are built from these.
- */
-function ownerAnswerGlobs(rule) {
-  return rule.programs.flatMap((program) => {
-    const answer = `"/*/${program}" ${rule.subwords.join(" ")} ${rule.flag}=${rule.value}`;
-    return [answer, `cd * && ${answer}`];
-  });
-}
-
-/**
- * The `policies` rows of `.opencode/opencode.json` that make OpenCode put the standard owner
- * answer of the `decisions-owner` row `rule` to a person, also when it runs with `--auto`.
- */
-function opencodeOwnerPolicies(rule) {
-  return ownerAnswerGlobs(rule).map((glob) => ({
-    action: "experimental.tool.auto",
-    resource: `shell:${glob}*`,
-    effect: "deny",
-  }));
-}
-
-/** The top folder of the checkout a call runs in. */
-function callCheckout(ctx) {
-  return path.resolve((ctx.guard && ctx.guard.root) || ctx.root || ctx.cwd || process.cwd());
-}
-
-/** The text of `file`: empty when it does not exist, null when it exists and cannot be read. */
-function hostConfigText(file) {
-  if (typeof fs === "undefined") return null;
-  try {
-    return fs.readFileSync(file, "utf8");
-  } catch (err) {
-    return err.code === "ENOENT" || err.code === "ENOTDIR" ? "" : null;
-  }
-}
-
-/**
- * Whether the `.opencode/opencode.json` under `root` holds every row of `opencodeOwnerPolicies`
- * with no later row of the same action that has another effect: the last matching row wins. A
- * config that cannot be read or parsed does not.
- */
-function opencodeConfigAsks(root) {
-  let config;
-  try {
-    config = JSON.parse(hostConfigText(path.join(root, ".opencode", "opencode.json")) || "{}");
-  } catch (err) {
-    if (err instanceof SyntaxError) return false;
-    throw err;
-  }
-  if (!config || !Array.isArray(config.policies)) return false;
-  const wanted = opencodeOwnerPolicies(SHELL_TIER_TABLE.find((r) => r.kind === "decisions-owner"));
-  const { action, effect } = wanted[0];
-  const held = config.policies.filter((p) => p && p.action === action);
-  const last = held.slice(held.findLastIndex((p) => p.effect !== effect) + 1);
-  return wanted.every((row) => last.some((p) => p.resource === row.resource));
-}
-
-/**
- * The first OpenCode config that may overrule the rows in the checkout at `root`: one that names
- * `experimental.tool.auto`, or that exists and cannot be read; null when there is none. OpenCode
- * ranks these above `<root>/.opencode/opencode.json`: its global folder, the `OPENCODE_CONFIG`
- * file, `opencode.json(c)` in `cwd` and every folder above it, and the `.opencode` folders above
- * `root`, where one that itself holds bkit's rows still asks. `OPENCODE_CONFIG_CONTENT` counts too.
- */
-function opencodeOverride(root, cwd) {
-  const env = process.env;
-  const pair = (dir) => ["opencode.json", "opencode.jsonc"].map((name) => path.join(dir, name));
-  const above = (dir) =>
-    path.dirname(dir) === dir ? [] : [path.dirname(dir), ...above(path.dirname(dir))];
-  const files = [
-    ...pair(
-      env.OPENCODE_CONFIG_DIR ||
-        path.join(env.XDG_CONFIG_HOME || path.join(os.homedir(), ".config"), "opencode"),
-    ),
-    ...(env.OPENCODE_CONFIG ? [path.resolve(env.OPENCODE_CONFIG)] : []),
-    ...[cwd, ...above(cwd)].flatMap(pair),
-    ...above(root)
-      .filter((dir) => !opencodeConfigAsks(dir))
-      .flatMap((dir) => pair(path.join(dir, ".opencode"))),
-  ];
-  const mayAllow = (text) => text === null || text.includes("experimental.tool.auto");
-  const found = files.find((file) => mayAllow(hostConfigText(file)));
-  if (found) return found;
-  return mayAllow(env.OPENCODE_CONFIG_CONTENT || "") ? "OPENCODE_CONFIG_CONTENT" : null;
-}
-
-/** Whether the bkit rules file in the checkout at `root` makes Codex prompt for the standard owner answer. */
-function codexRulesAsk(root) {
-  const rule = SHELL_TIER_TABLE.find((r) => r.kind === "decisions-owner");
-  const words = ["npx", ...rule.programs, ...rule.subwords, `${rule.flag}=${rule.value}`];
-  const pattern = words.map((word) => JSON.stringify(word)).join(", ");
-  const text = hostConfigText(path.join(root, ".codex", "rules", "bkit.rules")) || "";
-  return text.includes(`\n    pattern = [${pattern}],\n    decision = "prompt",`);
-}
-
-/**
- * What keeps `host` from being certain to put the standard owner answer `command` to a person in a
- * managed run, as the step that changes it; null when bkit's own hook asks there
- * (`OWNER_ASK_HOSTS`) or the settings the guard can read show that the host's own rule asks.
- */
-function ownerPromptGap(host, command, ctx) {
-  if (OWNER_ASK_HOSTS.includes(host)) return null;
-  if (host === "codex") {
-    const reviewer = ctx.approvalsReviewer && ctx.approvalsReviewer();
-    if (!reviewer) {
-      return "bkit could not read the approvals reviewer from this chat's session log, so ask the owner to start a new chat.";
-    }
-    if (reviewer !== "user") {
-      return 'Ask the owner to set `approvals_reviewer = "user"` in `~/.codex/config.toml` and start a new chat.';
-    }
-    if (!codexRulesAsk(callCheckout(ctx))) {
-      return "Ask the owner to run `bkit upgrade`, which writes the rule that makes Codex ask to `.codex/rules/bkit.rules`, and to start a new chat.";
-    }
-    if (codexReadsCommand(command.trim())) return null;
-    return "Codex asks only for a plain command, so repeat it with no redirect, variable or substitution, and no backslash.";
-  }
-  if (host === "opencode") {
-    const root = callCheckout(ctx);
-    if (!opencodeConfigAsks(root)) {
-      return "Ask the owner to run `bkit upgrade`, which puts bkit's `experimental.tool.auto` rows last in `policies` of `.opencode/opencode.json`, and then to restart OpenCode.";
-    }
-    const skip = ["OPENCODE_CONFIG_PROJECT_DISABLE", "OPENCODE_DISABLE_PROJECT_CONFIG"].find(
-      (name) => !/^(?:0|false)?$/i.test(process.env[name] || ""),
-    );
-    if (skip) {
-      return `\`${skip}\` makes OpenCode skip the project config that holds bkit's rows. Ask the owner to unset it and restart OpenCode.`;
-    }
-    const override = opencodeOverride(root, path.resolve(ctx.cwd || root));
-    if (override) {
-      return `\`${override}\` sets an \`experimental.tool.auto\` policy or cannot be read, so it may make OpenCode approve without asking. Ask the owner to take that policy out of it or make it readable, and then to restart OpenCode.`;
-    }
-    // the rows' globs match the command as written, with one space between words
-    if (/^(?:cd .+ && )?"[^"]+" decisions apply --by=owner/.test(command)) return null;
-    return "OpenCode asks only for the command with one space between words and none before it, so repeat it that way.";
-  }
-  return "No setting of this host lifts this.";
-}
-
-/**
- * The bkit CLI the standard owner answer names, for a call's `ctx`: in the main checkout (the
- * folder above `git rev-parse --git-common-dir`, so a worktree resolves to the main checkout),
- * `node_modules/.bin/bkit` when it exists, else the first executable `bkit` on PATH, else that
- * pinned path. It MUST match the engine's `resolveBkitBinary`, which workflows print as `{BKIT}`.
- * `ctx.bkitPath`, when given, is the answer; a host with no file system or `require` gets the
- * pinned path.
- */
-function ownerBkitPath(ctx) {
-  if (ctx && typeof ctx.bkitPath === "string") return ctx.bkitPath;
-  const cwd = (ctx && (ctx.cwd || ctx.root)) || process.cwd();
-  const canLook = typeof fs !== "undefined" && typeof require === "function";
-  let common = ctx && ctx.guard && ctx.guard.commonDir;
-  if (!common && canLook) {
-    const env = { ...process.env };
-    for (const key of ["GIT_DIR", "GIT_WORK_TREE", "GIT_INDEX_FILE"]) delete env[key];
-    const run = require("node:child_process").spawnSync(
-      "git",
-      ["rev-parse", "--path-format=absolute", "--git-common-dir"],
-      { cwd, env, encoding: "utf-8", timeout: 2000, stdio: ["ignore", "pipe", "ignore"] },
-    );
-    common = !run.error && run.status === 0 ? String(run.stdout).trim() : null;
-  }
-  const main = common ? path.dirname(common) : (ctx && ctx.root) || cwd;
-  const pinned = path.join(main, "node_modules", ".bin", "bkit");
-  if (!canLook || fs.existsSync(pinned)) return pinned;
-  for (const dir of String(process.env.PATH || "").split(path.delimiter)) {
-    if (dir === "") continue;
-    const candidate = path.join(dir, "bkit");
-    try {
-      fs.accessSync(candidate, fs.constants.X_OK);
-      return candidate;
-    } catch {
-      // not executable here: try the next PATH folder
-    }
-  }
-  return pinned;
-}
-
-/** The standard owner answer's text: an optional `cd <dir> && `, the bkit path in double quotes, `--by=owner` first. */
-const OWNER_STANDARD_FORM =
-  /^(?:cd[ \t]+[^;&|<>`$()\n]+?[ \t]+&&[ \t]+)?"([^"$`\\\n]+)"[ \t]+decisions[ \t]+apply[ \t]+--by=owner(?=[ \t]|$)/;
-
-/**
- * Whether the trimmed command `text` (parsed as `cmds`) is the standard owner answer for the
- * bkit CLI at `bkit`: the owner answer alone, or after one `cd`.
- */
-function isStandardOwnerAnswer(text, cmds, bkit, host) {
-  const m =
-    host === "codex"
-      ? /^(?:cd[ \t]+[^;&|<>`$()\n]+?[ \t]+&&[ \t]+)?npx[ \t]+bkit[ \t]+decisions[ \t]+apply[ \t]+--by=owner(?=[ \t]|$)/.exec(
-          text,
-        )
-      : OWNER_STANDARD_FORM.exec(text);
-  if (!m || (host !== "codex" && m[1] !== bkit)) return false;
-  const answer = cmds[cmds.length - 1];
-  const lead = cmds.slice(0, -1);
-  if (lead.length > 1 || lead.some((x) => x.program !== "cd")) return false;
-  return (
-    Boolean(answer) &&
-    answer.words[0] === (host === "codex" ? "npx" : bkit) &&
-    answer.prefix.length === 0
-  );
-}
-
-/** A word that holds no shell syntax, so it needs no quotes. */
-const SHELL_PLAIN_WORD = /^[A-Za-z0-9_@%+=:,./-]+$/;
-
-/** `word` as one shell word: as is when it holds no shell syntax, else single-quoted. */
-function shellWord(word) {
-  if (SHELL_PLAIN_WORD.test(word)) return word;
-  return "'" + word.split("'").join("'\\''") + "'";
-}
-
-/**
- * The standard form of the owner answer in `cmds` for the bkit CLI at `bkit`: the path in double
- * quotes, `decisions apply --by=owner`, then the command's other flags in their order.
- */
-function ownerRetry(rule, cmds, bkit, host) {
-  const c = cmds.find((x) => tierRuleHits(rule, x, null, [], null, undefined));
-  const head = c ? ownerAnswerHead(rule, c) : -1;
-  const rest = head < 0 ? [] : c.words.slice(head + 1 + rule.subwords.length);
-  const flags = rest.filter(
-    (w, i) => w !== rule.flag && !w.startsWith(`${rule.flag}=`) && rest[i - 1] !== rule.flag,
-  );
-  return [
-    `${host === "codex" ? "npx bkit" : `"${bkit}"`} ${rule.subwords.join(" ")} ${rule.flag}=${rule.value}`,
-    ...flags.map(shellWord),
-  ].join(" ");
-}
-
 /** A hard-deny verdict: refused on every call, on every host. */
 function hardVerdict(parts) {
   return { tier: "deny", table: "hard", ...parts };
@@ -4356,22 +4065,14 @@ function hardVerdict(parts) {
  *                                   the same command's edit evidence `edits`);
  *   `{ tier: "ask", id, what }`   — the production tier in a direct chat on a host that can
  *                                   prompt (`PROMPTING_HOSTS`), a hard deny everywhere else;
- *                                   the standard owner answer (`isStandardOwnerAnswer`) on a host
- *                                   whose bkit hook asks (`OWNER_ASK_HOSTS`); no verdict on the
- *                                   other hosts, whose own rule asks. In a managed run it is a
- *                                   hard deny where `ownerPromptGap` finds the host may not ask.
- *                                   An owner answer chained with another guarded command, or in
- *                                   any other form, is a hard deny whose `fix` names the
- *                                   standard form;
  *   `{ tier: "edit", edits }`     — the shell used as an edit channel (advisory only);
  *   null                          — nothing to say (the allow tier).
  * A lost-work row is hard unless `ctx.workAtRisk(paths, flags)` is false (`branchAtRisk` for
  * `git branch -D`); an absent check counts as at risk. With nothing at risk a lost-work or
  * cleanup row runs in a feature worktree and is refused once in the main checkout
  * (`ctx.guard.location`). `edits` is the evidence from `shellEditTargets`. `host` is the
- * hook's host; `ctx` is the call's `{ cwd, root, dirs, guard?, workAtRisk?, branchAtRisk?,
- * approvalsReviewer? }` (`hookContext` through `withGuardContext`). `approvalsReviewer()` is the
- * Codex chat's `approvals_reviewer`, read only for an owner answer in a managed run.
+ * hook's host; `ctx` is the call's `{ cwd, root, dirs, guard?, workAtRisk?, branchAtRisk? }`
+ * (`hookContext` through `withGuardContext`).
  */
 function classifyShell(c, host, ctx) {
   if (!c) return null;
@@ -4409,38 +4110,6 @@ function classifyShell(c, host, ctx) {
   const rows = hits.map((h) => h.rule);
   const checks = sharedChecks(ctx);
   const tiers = hits.map((h) => hitTier(h, guard.location, checks));
-  const ownerApply = rows.find((r) => r.kind === "decisions-owner");
-  if (ownerApply) {
-    const other =
-      rows.some((r, k) => r !== ownerApply && tiers[k] !== "allow") ||
-      shellSecretRead(cmds) ||
-      st.limit ||
-      (usesFetch(cmds) && !curlWgetHostAllowed(cmds, ctx.dirs));
-    if (other) {
-      return hardVerdict({
-        id: ownerApply.id,
-        what: `${ownerApply.what} chained with another guarded command`,
-        fix: "Run the owner answer as a call of its own, with no other command in the same call.",
-      });
-    }
-    const bkit = ownerBkitPath(ctx);
-    const text = String(c).trim();
-    if (!isStandardOwnerAnswer(text, cmds, bkit, host)) {
-      return hardVerdict({
-        id: ownerApply.id,
-        what: `${ownerApply.what} not in the standard form`,
-        fix: `Run the owner answer in the standard form, as a call of its own: ${ownerRetry(ownerApply, cmds, bkit, host)}`,
-      });
-    }
-    const gap = guard.mode === "managed" ? ownerPromptGap(host, String(c), ctx) : null;
-    if (gap !== null) {
-      return hardVerdict({
-        id: ownerApply.id,
-        what: ownerApply.what,
-        fix: `NEVER apply a decision as the owner from a bkit-manage run where the host may not ask a person first. ${gap} Or ask the owner to run this in a terminal: cd ${shellWord(st.baseCwd)} && ${text}`,
-      });
-    }
-  }
   const lostAt = tiers.indexOf("hard");
   if (lostAt >= 0) {
     // every hard hit is hard only because its checkout is unknown: committing would not help
@@ -4510,9 +4179,6 @@ function classifyShell(c, host, ctx) {
       fix: "NEVER run a production command from a workflow, a bkit-manage run or a host that cannot prompt. Run it from a direct Claude Code or Cursor chat.",
     });
   }
-  if (ownerApply && OWNER_ASK_HOSTS.includes(host)) {
-    return { tier: "ask", id: ownerApply.id, what: ownerApply.what };
-  }
   const once = rows[tiers.indexOf("refuse-once")];
   if (once) {
     return {
diff --git a/DETAILS.md b/DETAILS.md
index 4d6ee8137..100ff4b8f 100644
--- a/DETAILS.md
+++ b/DETAILS.md
@@ -347,10 +347,10 @@ config:
 flowchart LR
   %% Generated by bkit-graphify-rollup.py — do not edit
   subgraph gn_bkit_core_engine[".bkit/core/engine"]
-    n_bkit_core_engine_checks["checks<br/>372 symbols · 19 files"]
+    n_bkit_core_engine_checks["checks<br/>371 symbols · 19 files"]
     n_bkit_core_engine_cli["cli<br/>33 symbols · 1 files"]
     n_bkit_core_engine_commands["commands<br/>2779 symbols · 65 files"]
-    n_bkit_core_engine_install["install<br/>581 symbols · 22 files"]
+    n_bkit_core_engine_install["install<br/>532 symbols · 22 files"]
     n_bkit_core_engine_ledgers["ledgers<br/>303 symbols · 6 files"]
     n_bkit_core_engine_render["render<br/>73 symbols · 4 files"]
     n_bkit_core_engine_shared["shared<br/>322 symbols · 14 files<br/>1 open finding"]
@@ -359,11 +359,11 @@ flowchart LR
   nscripts_harvest["scripts/harvest<br/>178 symbols · 4 files"]
   n_bkit_core_engine_commands -->|639| n_bkit_core_engine_ledgers
   n_bkit_core_engine_commands -->|538| n_bkit_core_engine_shared
-  n_bkit_core_engine_commands -->|263| n_bkit_core_engine_install
-  n_bkit_core_engine_install -->|212| n_bkit_core_engine_shared
+  n_bkit_core_engine_commands -->|253| n_bkit_core_engine_install
+  n_bkit_core_engine_install -->|209| n_bkit_core_engine_shared
   n_bkit_core_engine_checks -->|169| n_bkit_core_engine_shared
-  n_bkit_core_engine_checks -->|107| n_bkit_core_engine_install
   n_bkit_core_engine_commands -->|100| n_bkit_core_engine_checks
+  n_bkit_core_engine_checks -->|99| n_bkit_core_engine_install
   n_bkit_core_engine_install -->|66| n_bkit_core_engine_render
   n_bkit_core_engine_commands -->|46| n_bkit_core_engine_render
   n_bkit_core_engine_cli -->|35| n_bkit_core_engine_commands
diff --git a/dist/checks/after/host-permissions.js b/dist/checks/after/host-permissions.js
index 1387457bc..4f772f4c9 100644
--- a/dist/checks/after/host-permissions.js
+++ b/dist/checks/after/host-permissions.js
@@ -4,8 +4,6 @@
 import * as fs from "node:fs";
 import * as os from "node:os";
 import * as path from "node:path";
-import { detectInstalledHostModules } from "../../install/hosts.js";
-import { grokAskByHand, writeGrokAskArtifact } from "../../install/shell-permissions.js";
 import { parseJson, readTextFile } from "../../shared/json.js";
 import { oneLine } from "../../shared/text.js";
 /** Longest an ask rule may be when shown in a finding, in characters. */
@@ -177,17 +175,6 @@ function codexPromptCalls(text) {
     }
     return out;
 }
-/** A Codex prompt rule `bkit install` writes for `--by=owner`, in either flag spelling. */
-const BKIT_OWNER_CODEX_RULE = /\bpattern\s*=\s*\[\s*"npx",\s*"bkit",\s*"decisions",\s*"apply",\s*(?:"--by=owner"|"--by",\s*"owner")\s*\]/;
-/**
- * A `--by=owner` `permissions.ask` row treated as bkit's own. It matches the four standard-form rows
- * `bkit install` writes: a quoted absolute-path glob ending in `/bkit`, then
- * `decisions apply --by=owner`, with ` *` after it, `cd * && ` before it, or both. It is wider than
- * those rows: any program text not starting with `*` that ends in `bkit` or `cli.js` / `cli.ts`, an
- * optional `* ` before the flag, and the quoted, variable and `--by owner` flag spellings, so a row
- * in any of those forms is also left out as bkit's own.
- */
-const BKIT_OWNER_ASK_ROW = /^Bash\((?!\*)[^)]*(?:bkit|cli\.[jt]s)"? decisions apply (?:\* )?(?:--by[= ]owner|--by=["']owner["']|"--by=owner"|--by=\$\*|--by="\$\*")(?: \*)?\)$/;
 /** Repo-relative `.codex/rules/*.rules` files, sorted. */
 function codexRuleFiles(cwd) {
     const dir = path.join(cwd, LOCAL_CODEX_RULES);
@@ -208,7 +195,7 @@ function localJsonAsks(cwd, file) {
 /**
  * The ask rows in each repo-local host file, keyed by repo-relative path in a fixed order:
  * `.claude/settings.local.json`, every `.codex/rules/*.rules`, `opencode.json`, `.cursor/cli.json`.
- * bkit's own `--by=owner` rows (Codex rules, Cursor) are left out, and a file without other ask rows is left out. Reads only.
+ * A file without ask rows is left out. Reads only.
  */
 function readLocalAsks(cwd) {
     const byFile = new Map();
@@ -219,12 +206,10 @@ function readLocalAsks(cwd) {
     add(LOCAL_CLAUDE, localJsonAsks(cwd, LOCAL_CLAUDE));
     for (const file of codexRuleFiles(cwd)) {
         const text = readText(path.join(cwd, file));
-        add(file, text === null
-            ? []
-            : codexPromptCalls(text).filter((call) => !BKIT_OWNER_CODEX_RULE.test(call)));
+        add(file, text === null ? [] : codexPromptCalls(text));
     }
     add(LOCAL_OPENCODE, localJsonAsks(cwd, LOCAL_OPENCODE));
-    add(LOCAL_CURSOR, localJsonAsks(cwd, LOCAL_CURSOR).filter((row) => !BKIT_OWNER_ASK_ROW.test(row)));
+    add(LOCAL_CURSOR, localJsonAsks(cwd, LOCAL_CURSOR));
     return byFile;
 }
 function askFinding(id, where, entries, local) {
@@ -247,40 +232,12 @@ function askFinding(id, where, entries, local) {
 function idFor(prefix, where) {
     return `${prefix}-${where.replace(/[^A-Za-z0-9]+/g, "-").replace(/^-|-$/g, "")}`.slice(0, 120);
 }
-/**
- * The bkit ask rows `.grok/config.toml` lacks, or may lack when bkit cannot read its `ask` list,
- * while the Cursor module, which writes them, is installed.
- */
-function missingGrokAsks(cwd) {
-    if (!detectInstalledHostModules(cwd).has("cursor"))
-        return [];
-    const grok = writeGrokAskArtifact(cwd, true);
-    if (grok.missing.length === 0)
-        return [];
-    const readable = grok.refused === null;
-    const found = readable
-        ? `${grok.path} lacks ${grok.missing.map((row) => `'${row}'`).join(", ")}`
-        : `bkit cannot tell whether ${grok.path} holds its owner-answer ask rows`;
-    return [
-        {
-            id: "grok-owner-ask-missing",
-            severity: "advisory",
-            detect: `${found}. Without each of those rows Grok Build can apply an owner answer without asking the owner.`,
-            action: readable
-                ? "Run `bkit upgrade`, which adds what is missing and leaves the rest of the file as it is."
-                : `${grokAskByHand(grok)}.`,
-        },
-    ];
-}
 /**
  * Ask rules in the repo-local host files (`.claude/settings.local.json`, Codex rules,
- * `opencode.json`, Cursor), and bkit's own ask rows a host file lacks.
+ * `opencode.json`, Cursor).
  */
 export function detectHostPermissionAsks(cwd) {
-    return [
-        ...[...readLocalAsks(cwd)].map(([file, entries]) => askFinding(idFor("host-local-ask", file), file, entries, true)),
-        ...missingGrokAsks(cwd),
-    ];
+    return [...readLocalAsks(cwd)].map(([file, entries]) => askFinding(idFor("host-local-ask", file), file, entries, true));
 }
 function codexTopLevel(text) {
     return text.split(/^\s*\[/m)[0] ?? "";
diff --git a/dist/commands/install/uninstall.js b/dist/commands/install/uninstall.js
index d59241c04..95c745c13 100644
--- a/dist/commands/install/uninstall.js
+++ b/dist/commands/install/uninstall.js
@@ -5,7 +5,6 @@
 //      - "json"            : stripTier2JsonScope (strip bkit-owned JSON scope)
 //      - "markered-text"   : stripManagedBlock, remove file if empty remainder
 //      - "byte-equal-text" : delete only if unchanged since bkit wrote it (canonicalHashes)
-//      - "toml-rows"       : remove bkit's ask rows from `.grok/config.toml`
 //   2. package.json: the `bkit` install-state block (full/core uninstall). Scripts and
 //      devDeps are the consumer's — the bkit:gate:* names included — and are left alone.
 //   2b. docs/ (full/core uninstall): the owned `docs/templates/bkit-*.md` deleted. The ten
@@ -29,7 +28,7 @@ import { stripManagedBlock, detectMarkerStyle } from "../../install/managed-bloc
 import { readTemplate } from "../../render/parts.js";
 import { getInstallManifest, ISSUE_TRACKERS, } from "../../install/manifest.js";
 import { OPENCODE_PROVIDERS } from "../../shared/egress.js";
-import { buildGrokAskRows, GROK_CONFIG_RELPATH, removeGrokAskRows, renderClaudeSettingsJson, } from "../../install/shell-permissions.js";
+import { renderClaudeSettingsJson } from "../../install/shell-permissions.js";
 import { parseJson } from "../../shared/json.js";
 import { hashFile, isConsumerModified, mergeCanonicalHashes, readBkitVersion, writeBkitVersion, } from "../../install/version-file.js";
 import { getBkitDocsRoot, isBkitOwnRepo, findTemplateSource, TEMPLATE_COPIES_DIR, } from "../../shared/package-roots.js";
@@ -442,25 +441,6 @@ export function buildDecisionTable(modules, ctx) {
                 format: "byte-equal-text",
             });
     }
-    // `.grok/config.toml` is the consumer's file: the Cursor module takes back its own ask rows
-    // only, also under --force and --nuke, and the file goes when those rows were all it held.
-    if (moduleList.includes("cursor") && fs.existsSync(path.join(ctx.cwd, GROK_CONFIG_RELPATH))) {
-        const { outcome, refused } = removeGrokAskRows(ctx.cwd, true);
-        const verdicts = {
-            deleted: { decision: "delete", reason: "held only bkit's ask rows — removed" },
-            stripped: {
-                decision: "strip-block",
-                reason: "remove bkit's ask rows, preserve consumer content",
-            },
-            none: {
-                decision: "preserve",
-                reason: refused === null
-                    ? "holds no bkit ask rows — 100% consumer content"
-                    : `holds ${refused}, so remove bkit's ask rows by hand: ${buildGrokAskRows().join(", ")}`,
-            },
-        };
-        table.push({ file: GROK_CONFIG_RELPATH, ...verdicts[outcome], format: "toml-rows" });
-    }
     return table;
 }
 // ---------------------------------------------------------------------------
@@ -574,12 +554,7 @@ export async function runUninstall(modules, ctx) {
             case "strip-block": {
                 if (!ctx.dryRun) {
                     try {
-                        if (summary.format === "toml-rows") {
-                            removeGrokAskRows(ctx.cwd, false);
-                            result.stripped.push(summary.file);
-                            console.log(`${ctx.logPrefix} strip-rows: ${summary.file}`);
-                        }
-                        else if (summary.format === "json") {
+                        if (summary.format === "json") {
                             // JSON deep-containment: strip bkit-owned scope, preserve consumer keys
                             const templatePath = findTemplateSource(summary.file);
                             if (templatePath === null || !fs.existsSync(templatePath)) {
diff --git a/dist/commands/install/upgrade.js b/dist/commands/install/upgrade.js
index d36dfd14e..b5fcdc7dc 100644
--- a/dist/commands/install/upgrade.js
+++ b/dist/commands/install/upgrade.js
@@ -39,7 +39,7 @@ import { detectInstalledModules } from "./check.js";
 import { remapTemplateDest } from "../../install/template-copies.js";
 import { syncAreaMap, syncProjectDocs } from "../../install/project-docs.js";
 import { CLAUDE_CLOUD_RELPATH, CODEX_CLOUD_RELPATH, CURSOR_CLOUD_RELPATH, writeClaudeCloudDoc, writeCodexCloudDoc, writeCursorCloudDoc, writeCursorCliPermissionsArtifact, resolveClaudeDerivedAllows, } from "../../install/cloud-env.js";
-import { grokAskByHand, writeCodexRulesArtifact, writeGrokAskArtifact, } from "../../install/shell-permissions.js";
+import { writeCodexRulesArtifact } from "../../install/shell-permissions.js";
 import { formatTrackerAdoptionOffer, syncTemplateCopies, formatTemplateChanges, warnMissingLintStagedConfig, } from "../../install/template-copies.js";
 import { formatPayloadLinkChanges, syncPayloadLinks } from "../../install/payload-links.js";
 import { renderOpencodeJson, reconcileOpencodeJson } from "../../install/modules/opencode.js";
@@ -737,13 +737,6 @@ export async function runUpgradeCommand(upgradeFlags) {
                 artifactWrites.push(art.path);
                 console.log(`${LOG_PREFIX}${upgradeFlags.dryRun ? " [dry-run]" : ""} upgrade: ${art.path}`);
             }
-            // The consumer owns this file, so its hash is not recorded.
-            const grok = writeGrokAskArtifact(cwd, upgradeFlags.dryRun);
-            if (grok.wrote) {
-                console.log(`${LOG_PREFIX}${upgradeFlags.dryRun ? " [dry-run]" : ""} upgrade: ${grok.path}`);
-            }
-            if (grok.refused !== null)
-                console.warn(`${LOG_PREFIX} upgrade: ${grokAskByHand(grok)}`);
         }
         if (renderModules.has("codex")) {
             const art = writeCodexRulesArtifact(cwd, upgradeFlags.dryRun);
diff --git a/dist/install/manifest.js b/dist/install/manifest.js
index 5e9d6cb8c..c23833e78 100644
--- a/dist/install/manifest.js
+++ b/dist/install/manifest.js
@@ -361,9 +361,6 @@ const CURSOR_MANIFEST = [
     },
     // Cursor CLI / cloud-agent MCP allows — `writeCursorCliPermissionsArtifact`
     // (install/cloud-env.ts) renders it from the consumer's `mcp-servers` block; same contract.
-    // `.grok/config.toml`, the other file this module writes, is not listed: the consumer owns it,
-    // and bkit merges and removes only its own ask rows (`writeGrokAskArtifact`,
-    // `removeGrokAskRows` in install/shell-permissions.ts), so no format or stamp check fits it.
     { path: ".cursor/cli.json", format: "byte-equal-text", module: "cursor", generated: true },
     { path: ".cursor/rules/bkit-rules.mdc", format: "markered-text", module: "cursor" },
     // Same per-entry ownership as `.mcp.json` (reconcileMcpJson).
diff --git a/dist/install/modules/cursor.js b/dist/install/modules/cursor.js
index 4b0978092..760cf6d7d 100644
--- a/dist/install/modules/cursor.js
+++ b/dist/install/modules/cursor.js
@@ -9,7 +9,6 @@ import { DEFAULT_ISSUE_TRACKER } from "../manifest.js";
 export { CURSOR_HOOK_EVENTS } from "../manifest.js";
 import { substituteWorkflow } from "../../render/trackers.js";
 import { writeCursorCloudDoc, writeCursorCliPermissionsArtifact } from "../cloud-env.js";
-import { writeGrokAskArtifact } from "../shell-permissions.js";
 import { readInstallingVersion } from "../../shared/package-json.js";
 import { BKIT_PREFIX, installFile, listMdFiles, removeOrphans, trackMirrorWrite } from "./core.js";
 import { reconcileMcpJson } from "./claude.js";
@@ -156,15 +155,6 @@ export function runCursorModule(ctx) {
             console.log(`${logPrefix} ${tag}cursor: ${art.path}`);
         }
     }
-    // Grok Build's ask rows. The file is the consumer's, so no hash of it is recorded; the
-    // post-install check names the rows when the file cannot be merged into.
-    {
-        const art = writeGrokAskArtifact(process.cwd(), dryRun);
-        if (art.wrote) {
-            ws.writes.push({ path: art.path, action: "write", unhashed: true });
-            console.log(`${logPrefix} ${tag}cursor: ${art.path}`);
-        }
-    }
     // Post-install advisory: macOS GUI-isolation note.
     // MCP token placeholders (${BKIT_GH_TOKEN}, ${BKIT_LINEAR_API_KEY}, …) in .cursor/mcp.json are
     // expanded by Cursor from the process environment. When Cursor is launched from the
diff --git a/dist/install/modules/opencode.js b/dist/install/modules/opencode.js
index 5fac57d89..5dc8e7ac6 100644
--- a/dist/install/modules/opencode.js
+++ b/dist/install/modules/opencode.js
@@ -3,7 +3,7 @@
 import * as fs from "node:fs";
 import * as path from "node:path";
 import { writeTier2, deepMergeJson, ensureDir, isJsonObject, mergeTrackerEntry, RETIRED_SETTINGS_ENTRIES, findRetiredSettingsEntries, pruneRetiredSettingsEntries, reportRetiredSettingsEntries, } from "../write.js";
-import { buildOpencodePolicies, buildOpencodeShellPermissions, } from "../shell-permissions.js";
+import { buildOpencodeShellPermissions } from "../shell-permissions.js";
 import { stampManagedVersion } from "../version-file.js";
 import { applyOpencodeAgent, applyOpencodeCommand } from "../../render/hosts.js";
 import { getBkitDocsRoot, getCoreRoot, getSharedRoot, getWorkflowsRoot, getPromptsRoot, } from "../../shared/package-roots.js";
@@ -251,7 +251,6 @@ export function renderOpencodeJson(templatePath, tracker, provider, cwd = proces
             : undefined;
         perm.bash = buildOpencodeShellPermissions(baseBash);
     }
-    parsed.policies = buildOpencodePolicies();
     // Built-in opencode gateways (Zen/Go): opencode resolves the provider from models.dev,
     // so there is no npm driver and no baseURL — emit a minimal block keyed by the
     // opencode-side provider id carrying only the apiKey ({env:BKIT_OPENCODE_API_KEY}).
@@ -296,14 +295,6 @@ function injectOpencodeDerivedAllows(parsed, cwd) {
         permission[`${server}_*`] = "allow";
     }
 }
-/** A bkit owner-answer row in `policies`, current or stale. A row with another effect is the consumer's. */
-function isBkitPolicy(row) {
-    return (isJsonObject(row) &&
-        row.action === "experimental.tool.auto" &&
-        row.effect === "deny" &&
-        typeof row.resource === "string" &&
-        /^shell:(?:cd \* && )?"\/\*\/bkit" decisions apply --by[= ]owner(?![\w-])/.test(row.resource));
-}
 /**
  * Reconcile a consumer's `.opencode/opencode.json` against the freshly-rendered template.
  * Install is additive across provider keys: existing blocks for other providers
@@ -353,11 +344,6 @@ export function reconcileOpencodeJson(renderedTemplate, relDst, dryRun, ws, opti
             }
         }
     }
-    // The last matching policy wins, so bkit's rows follow every row of the consumer's.
-    if (Array.isArray(existing.policies) && Array.isArray(template.policies)) {
-        const held = existing.policies.filter((row) => !isBkitPolicy(row));
-        merged.policies = [...held, ...template.policies];
-    }
     // The tracker `mcp` entry keeps the consumer's extra toolsets (`mergeTrackerEntry`), which
     // the plain merge above would overwrite with the template's list.
     const tmplMcp = template.mcp;
diff --git a/dist/install/shell-permissions.js b/dist/install/shell-permissions.js
index cb34ac534..6f15a57f1 100644
--- a/dist/install/shell-permissions.js
+++ b/dist/install/shell-permissions.js
@@ -1,16 +1,12 @@
 // install/shell-permissions.ts — generate each host's own shell deny list from the hard-deny table
 // (`SHELL_DENY_TABLE` in `guardrails-deny.js`) and the tier rows that carry a permission-file rule:
 // Claude Code `Bash(...)` `permissions.deny`, OpenCode `permission.bash` deny globs, Codex
-// `.codex/rules/bkit.rules` and Cursor `permissions.deny` `Shell(...)`. The ask-tier row (an owner
-// answer) renders as a Claude `permissions.ask` row, an OpenCode `"ask"` glob plus a `policies` row,
-// a Codex `prompt` rule and a Grok Build `[permission]` `ask` row, which this file also merges into
-// and removes from `.grok/config.toml`; Cursor and Antigravity ask through the guardrails hook.
+// `.codex/rules/bkit.rules` and Cursor `permissions.deny` `Shell(...)`.
 // Verify parity against `classifyShell`.
 import * as fs from "node:fs";
 import * as path from "node:path";
 import * as vm from "node:vm";
 import { getHooksRoot, getSharedRoot } from "../shared/package-roots.js";
-import { parseJson } from "../shared/json.js";
 import { readInstallingVersion } from "../shared/package-json.js";
 import { managedVersionMarker } from "./version-file.js";
 let cachedRuntime = null;
@@ -24,7 +20,7 @@ function loadHookRuntime() {
         "guardrails-deny.js",
         "guardrails-tiers.js",
     ].map((file) => fs.readFileSync(path.join(hooksDir, file), "utf-8"));
-    const script = `${parts.join("\n")}\n({ denyTable: SHELL_DENY_TABLE, tierTable: SHELL_TIER_TABLE, classifyShell, hookContext, ownerAnswerGlobs, opencodeOwnerPolicies });`;
+    const script = `${parts.join("\n")}\n({ denyTable: SHELL_DENY_TABLE, tierTable: SHELL_TIER_TABLE, classifyShell, hookContext });`;
     const context = vm.createContext({
         path,
         Buffer,
@@ -73,38 +69,6 @@ function backstopTierRows() {
     }
     return rows;
 }
-/** The tier rows that carry a permission-file ask rule: the `decisions-owner` row of the `ask` tier. */
-function askTierRows() {
-    const rows = loadHookRuntime().tierTable.filter((row) => row.tier === "ask");
-    for (const row of rows) {
-        if (row.kind !== "decisions-owner" ||
-            !row.programs?.length ||
-            !row.subwords?.length ||
-            !row.flag ||
-            !row.value) {
-            throw new Error(`shell tier row ${row.id}: only a decisions-owner row with programs, subwords, flag and value renders as an ask rule`);
-        }
-    }
-    return rows;
-}
-/** The two flag spellings the CLI parses for an ask row: `--by=owner` and `--by owner`. */
-function askFlagSpellings(row) {
-    return [`${row.flag}=${row.value}`, `${row.flag} ${row.value}`];
-}
-/**
- * The glob shapes of an ask row: the standard owner answer only, which the guard asks for and
- * refuses every other spelling of. That is a double-quoted absolute path ending in the program
- * name (a pinned `…/node_modules/.bin/bkit` or a PATH bkit), the subwords, the flag with its
- * value as the first flag, then nothing or more flags, with and without a `cd * && ` prefix.
- * No glob starts with a bare `*`, so a command that only quotes the phrase gets no ask.
- */
-function askGlobs(row) {
-    return ownerAnswerGlobs(row).flatMap((glob) => [glob, `${glob} *`]);
-}
-/** The hook's own globs for the standard owner answer of an ask row, up to the flag's value. */
-function ownerAnswerGlobs(row) {
-    return [...loadHookRuntime().ownerAnswerGlobs(row)];
-}
 const wrapClaudeBash = (pattern) => `Bash(${pattern})`;
 /** The `git <sub> <arg0>` spellings of a tier row, with the global-option form. */
 function gitSubGlobs(row) {
@@ -196,17 +160,13 @@ function claudeRowEntries() {
         })),
     ];
 }
-function claudeAskRowEntries() {
-    return askTierRows().map((row) => ({ id: row.id, entries: askGlobs(row).map(wrapClaudeBash) }));
-}
 /**
- * Generate the Claude Code `Bash(...)` `permissions.deny` list from the hard-deny table, and the
- * `permissions.ask` list from the ask-tier rows.
+ * Generate the Claude Code `Bash(...)` `permissions.deny` list from the hard-deny table.
  */
 export function buildClaudeShellPermissions() {
     return {
         deny: claudeRowEntries().flatMap((row) => row.entries),
-        ask: claudeAskRowEntries().flatMap((row) => row.entries),
+        ask: [],
     };
 }
 function appendOpencodeDenyEntries(out, rule) {
@@ -284,29 +244,16 @@ function appendOpencodeDenyEntries(out, rule) {
 const OPENCODE_BASE_BASH_KEYS = new Set(["*"]);
 /**
  * Generate the OpenCode `permission.bash` map in deterministic last-match-wins order:
- * the caller's base keys (when supplied), then the ask-tier globs, then the hard-deny globs.
+ * the caller's base keys (when supplied), then the hard-deny globs.
  */
 export function buildOpencodeShellPermissions(base) {
     const out = base ? { ...base } : {};
-    // OpenCode resolves a command by the last matching glob, so the ask globs come first and every deny glob wins over them.
-    for (const row of opencodeAskRowEntries()) {
-        for (const glob of row.entries)
-            out[glob] = "ask";
-    }
     for (const row of opencodeRowEntries()) {
         for (const glob of row.entries)
             out[glob] = "deny";
     }
     return out;
 }
-function opencodeAskRowEntries() {
-    return askTierRows().map((row) => ({ id: row.id, entries: askGlobs(row) }));
-}
-/** The `policies` rows that keep OpenCode's `--auto` from approving an owner answer. */
-export function buildOpencodePolicies() {
-    const { opencodeOwnerPolicies } = loadHookRuntime();
-    return askTierRows().flatMap((row) => opencodeOwnerPolicies(row).map((policy) => ({ ...policy })));
-}
 function opencodeRowEntries() {
     const { denyTable } = loadHookRuntime();
     return [
@@ -325,12 +272,15 @@ function opencodeRowEntries() {
 export function renderClaudeSettingsJson(raw) {
     const src = raw ?? fs.readFileSync(path.join(getSharedRoot(), ".claude", "settings.json"), "utf-8");
     const doc = JSON.parse(src);
-    const { deny, ask } = buildClaudeShellPermissions();
+    const { deny } = buildClaudeShellPermissions();
     const perms = doc.permissions ?? {};
     const nonBashDeny = (perms.deny ?? []).filter((entry) => !entry.startsWith("Bash("));
     perms.deny = [...deny, ...nonBashDeny];
     const nonBashAsk = (perms.ask ?? []).filter((entry) => !entry.startsWith("Bash("));
-    perms.ask = [...ask, ...nonBashAsk];
+    if (nonBashAsk.length > 0)
+        perms.ask = nonBashAsk;
+    else
+        delete perms.ask;
     doc.permissions = perms;
     return JSON.stringify(doc, null, 2) + "\n";
 }
@@ -392,28 +342,9 @@ function sampleCommandForGlob(rawGlob) {
     g = g.replace(/\*/g, "x");
     return g.trim();
 }
-/** Commands that only quote the owner-answer phrase in another program's arguments; the guard stays silent on them. */
-const QUOTE_ONLY_OWNER_ANSWER_COMMANDS = [
-    'echo "note bkit decisions apply --by=owner here"',
-    'git commit --allow-empty -m "docs: bkit decisions apply --by=owner needs the owner"',
-    'gh issue comment 1 --body "run bkit decisions apply --by=owner --file=d.md"',
-    "printf '%s' \"bkit decisions apply --by=owner --file=d.md\"",
-];
-/**
- * The bkit path the parity check's guard context names: the path the sample command of a
- * standard-form ask glob spells (each `*` becomes `x`), so those samples are the guard's
- * standard form.
- */
-const PARITY_BKIT_PATH = "/x/bkit";
-/** Owner answers in the standard form: each must get an ask from the guard and from a row or glob. */
-const COVERED_OWNER_ANSWER_COMMANDS = [
-    `"${PARITY_BKIT_PATH}" decisions apply --by=owner`,
-    `"${PARITY_BKIT_PATH}" decisions apply --by=owner --file=d.md --answer=Q1=A`,
-    `cd /repo && "${PARITY_BKIT_PATH}" decisions apply --by=owner --file=d.md --answer=Q1=A`,
-];
 /**
  * `expect` is the hook verdict with refuse-once and production counted as `allow`, because they get no
- * permission-file row, and an ask-tier row's verdict as `ask`; `surface` is the permission-file verdict on every host when it differs (the `/*` root
+ * permission-file row; `surface` is the permission-file verdict on every host when it differs (the `/*` root
  * forms and lost-work rows get no rule); `hostSurface` overrides it for a host whose syntax states the row
  * differently (Codex matches `/*` as a literal token, and cannot state some flag positions).
  */
@@ -477,30 +408,7 @@ const CANONICAL_REPRESENTATIVES = [
     { cmd: "gh pr close 1", expect: "allow" },
     { cmd: "gh release delete v1", expect: "allow" },
     { cmd: "bkit tests jump", expect: "allow" },
-    {
-        cmd: `"${PARITY_BKIT_PATH}" decisions apply --by=owner --file=d.md`,
-        expect: "ask",
-        hostSurface: { codex: "allow", cursor: "allow" },
-    },
-    {
-        cmd: "bkit decisions apply --by=owner",
-        expect: "deny",
-        surface: "allow",
-    },
-    {
-        cmd: "npx bkit decisions apply --by=owner",
-        expect: "deny",
-        surface: "allow",
-        hostSurface: { codex: "ask" },
-    },
-    {
-        cmd: "npx bkit decisions apply --by owner",
-        expect: "deny",
-        surface: "allow",
-        hostSurface: { codex: "ask" },
-    },
-    { cmd: "bkit decisions apply --by owner", expect: "deny", surface: "allow" },
-    { cmd: "bkit decisions apply --file=d.md --by owner", expect: "deny", surface: "allow" },
+    { cmd: "bkit decisions apply --by=owner", expect: "allow" },
     { cmd: "bkit decisions apply --by=worker", expect: "allow" },
     { cmd: "git reset --hard HEAD~1", expect: "deny", surface: "allow" },
     { cmd: "git -C . reset --hard HEAD~1", expect: "deny", surface: "allow" },
@@ -699,28 +607,11 @@ function codexSpecsForTierRow(row) {
         },
     ];
 }
-/**
- * The flag-first `prompt` rules of an ask row: Codex matches from the first word, so only the
- * npx bkit program with the flag right after the subwords can be stated.
- */
-function codexSpecsForAskRow(row) {
-    const programs = row.programs ?? [];
-    const head = programs.length === 1 ? programs[0] : programs;
-    const words = row.subwords ?? [];
-    const prefix = ["npx", programs[0], ...words].join(" ");
-    return askFlagSpellings(row).map((flag) => ({
-        pattern: ["npx", head, ...words, ...flag.split(" ")],
-        decision: "prompt",
-        justification: `${row.what} records an answer as the owner: only the owner approves it.`,
-        match: [`${prefix} ${flag} --file=d.md --answer=Q1=A`],
-        notMatch: [`${prefix} ${row.flag}=worker --file=d.md --answer=Q1=A`],
-    }));
-}
 const codexRulesHeader = () => [
     managedVersionMarker(readInstallingVersion(), "hash"),
     "# Written by bkit install and upgrade; a hand edit is reported as drift.",
-    "# A forbidden rule refuses a hard-deny command that Codex's prefix rules can state; a prompt rule",
-    "# asks before an owner answer. The guardrails hook refuses the rest, and covers these too.",
+    "# A forbidden rule refuses a hard-deny command that Codex's prefix rules can state.",
+    "# The guardrails hook refuses the rest, and covers these too.",
 ].join("\n");
 const starlarkLiteral = (value) => Array.isArray(value) ? `[${value.map(starlarkLiteral).join(", ")}]` : JSON.stringify(value);
 function codexRowSpecs() {
@@ -728,10 +619,9 @@ function codexRowSpecs() {
     return [
         ...denyTable.map((rule) => ({ id: rule.id, specs: codexSpecsForDenyRule(rule) })),
         ...backstopTierRows().map((row) => ({ id: row.id, specs: codexSpecsForTierRow(row) })),
-        ...askTierRows().map((row) => ({ id: row.id, specs: codexSpecsForAskRow(row) })),
     ];
 }
-/** The text of `.codex/rules/bkit.rules`: `forbidden` and `prompt` `prefix_rule`s per rendered row. */
+/** The text of `.codex/rules/bkit.rules`: `forbidden` `prefix_rule`s per rendered row. */
 export function buildCodexRules() {
     return renderCodexRules(codexRowSpecs().flatMap((row) => row.specs));
 }
@@ -765,369 +655,6 @@ export function writeCodexRulesArtifact(cwd, dryRun) {
     }
     return { path: CODEX_RULES_RELPATH, wrote: true };
 }
-/** Repo-relative path of the Grok Build project config, a file the consumer shares with bkit. */
-export const GROK_CONFIG_RELPATH = ".grok/config.toml";
-/** A bkit ask row in `.grok/config.toml`, current or stale. */
-const GROK_BKIT_ROW = /^Bash\((?:(?:(?:npx|pnpm) \*)?bkit|node \*cli\.js) decisions apply \*--by[= ]owner(?![\w-]).*\)$/;
-/**
- * The `[permission]` `ask` rows Grok Build prompts on, even under `--always-approve`. Grok matches
- * each command of a chain without its quotes, extra spaces and the program's folder, so one plain
- * glob per program form and flag spelling covers them. No bkit hook refuses another form there, so
- * the package runners and bkit's `cli.js` have rows too; a program held in a variable matches none.
- */
-export function buildGrokAskRows() {
-    return askTierRows().flatMap((row) => (row.programs ?? [])
-        .flatMap((program) => [program, `npx *${program}`, `pnpm *${program}`, "node *cli.js"])
-        .flatMap((program) => askFlagSpellings(row).map((flag) => wrapClaudeBash(`${program} ${(row.subwords ?? []).join(" ")} *${flag}*`))));
-}
-/** Why a TOML text cannot be merged into, as a phrase that follows "holds". */
-class TomlRefusal extends Error {
-}
-/** The statements of a TOML text with the span of every value; throws `TomlRefusal` on other text. */
-function scanToml(text) {
-    let i = text.startsWith("\uFEFF") ? 1 : 0;
-    const fail = (what) => {
-        throw new TomlRefusal(`${what} on line ${text.slice(0, i).split("\n").length}`);
-    };
-    const take = (pattern) => {
-        const hit = new RegExp(pattern.source, "y");
-        hit.lastIndex = i;
-        const found = hit.exec(text)?.[0] ?? "";
-        i += found.length;
-        return found;
-    };
-    const skipBlank = () => void take(/(?:\s|#[^\n]*)*/);
-    const endLine = () => {
-        take(/[ \t]*(?:#[^\n]*)?\r?/);
-        if (i < text.length && text[i] !== "\n")
-            fail("text bkit cannot read");
-        take(/\n/);
-    };
-    const readString = () => {
-        const quote = text[i] ?? "";
-        const long = text.startsWith(quote.repeat(3), i);
-        const close = long ? quote.repeat(3) : quote;
-        i += close.length;
-        const from = i;
-        while (!text.startsWith(close, i)) {
-            if (i >= text.length || (!long && text[i] === "\n"))
-                fail("an unclosed string");
-            i += quote === '"' && text[i] === "\\" ? 2 : 1;
-        }
-        // a long string may end in quotes of its own, before the closing three
-        while (long && text[i + 3] === quote)
-            i++;
-        const raw = text.slice(from, i);
-        i += close.length;
-        if (quote === "'")
-            return raw;
-        const decoded = parseJson(`"${raw}"`);
-        return decoded.ok && typeof decoded.value === "string" ? decoded.value : raw;
-    };
-    const atQuote = () => text[i] === '"' || text[i] === "'";
-    const readKey = () => {
-        const key = [];
-        do {
-            take(/[ \t]+/);
-            const quoted = atQuote();
-            const part = quoted ? readString() : take(/[\w-]+/);
-            if (part === "" && !quoted)
-                fail("text bkit cannot read");
-            key.push(part);
-            take(/[ \t]+/);
-        } while (take(/\./) !== "");
-        return key;
-    };
-    const readAssigned = () => {
-        if (take(/=[ \t]*/) === "")
-            fail("text bkit cannot read");
-        return readValue();
-    };
-    const readValue = () => {
-        const start = i;
-        if (atQuote()) {
-            const string = readString();
-            return { kind: "string", start, end: i, text: string, items: [] };
-        }
-        const open = take(/[[{]/);
-        if (open === "") {
-            if (take(/[\w+.:-]+(?: \d\d:[\d:.Z+-]+)?/) === "")
-                fail("text bkit cannot read");
-            return { kind: "other", start, end: i, text: "", items: [] };
-        }
-        const close = open === "[" ? "]" : "}";
-        const items = [];
-        for (skipBlank(); text[i] !== close; skipBlank()) {
-            const at = i;
-            const key = open === "{" ? readKey() : [];
-            const value = open === "{" ? readAssigned() : readValue();
-            const end = i;
-            skipBlank();
-            const comma = text[i] === "," ? i++ : null;
-            if (comma === null && text[i] !== close)
-                fail(`a "${open}" with no "${close}"`);
-            items.push({ key, value, start: at, end, comma });
-        }
-        i++;
-        return { kind: open === "[" ? "array" : "table", start, end: i, text: "", items };
-    };
-    const out = [];
-    for (skipBlank(); i < text.length; skipBlank()) {
-        const start = i;
-        const open = take(/\[\[?/);
-        const key = readKey();
-        if (open !== "" && take(open === "[" ? /\]/ : /\]\]/) === "")
-            fail("text bkit cannot read");
-        const value = open === "" ? readAssigned() : null;
-        const end = i;
-        endLine();
-        const kind = open === "" ? "entry" : open === "[" ? "table" : "table-array";
-        out.push({ kind, key, value, start, end, next: i });
-    }
-    return out;
-}
-function readGrokPermission(text) {
-    const statements = scanToml(text);
-    const found = {
-        ask: null,
-        header: null,
-        inline: null,
-        dotted: null,
-        statements,
-    };
-    const addAsk = (depth, list, holder) => {
-        if (depth !== 1 || list.kind !== "array") {
-            throw new TomlRefusal("a `permission.ask` that is not a list");
-        }
-        if (found.ask)
-            throw new TomlRefusal("two `permission.ask` lists");
-        found.ask = { list, holder };
-    };
-    let table = [];
-    for (const st of statements) {
-        const key = st.kind === "entry" ? [...table, ...st.key] : st.key;
-        if (st.kind !== "entry")
-            table = st.key;
-        if (key[0] !== "permission")
-            continue;
-        if (st.value === null) {
-            if (key[1] === "ask")
-                throw new TomlRefusal("a `permission.ask` that is not a list");
-            if (key.length > 1)
-                continue;
-            if (st.kind === "table-array")
-                throw new TomlRefusal("a list of `[[permission]]` tables");
-            if (found.header)
-                throw new TomlRefusal("two `[permission]` tables");
-            found.header = st;
-        }
-        else if (key.length === 1) {
-            if (st.value.kind !== "table")
-                throw new TomlRefusal("a `permission` that is not a table");
-            found.inline = st.value;
-            for (const item of st.value.items) {
-                if (item.key[0] === "ask")
-                    addAsk(item.key.length, item.value, item);
-            }
-        }
-        else {
-            if (key[1] === "ask")
-                addAsk(key.length - 1, st.value, st);
-            if (table.length === 0)
-                found.dotted = st;
-        }
-    }
-    return found;
-}
-/** The items of the `permission.ask` list of `text`; empty when it has none. */
-const grokAskItems = (text) => readGrokPermission(text).ask?.list.items.map((item) => item.value.text) ?? [];
-const lineStartAt = (text, at) => text.lastIndexOf("\n", at - 1) + 1;
-const cut = (text, from, to) => text.slice(0, from) + text.slice(to);
-/**
- * `text` without item `at` of a TOML array or inline table. An item on lines of its own goes with
- * its lines, except a comment after it, which stays. A last item with no comma after it takes the
- * comma before it along, so the list keeps the consumer's comma style.
- */
-function cutTomlItem(text, items, at) {
-    const item = items[at];
-    if (!item)
-        return text;
-    const blankFrom = (from) => from + (/^[ \t]*/.exec(text.slice(from))?.[0].length ?? 0);
-    const itemEnd = item.comma === null ? item.end : item.comma + 1;
-    const lineStart = lineStartAt(text, item.start);
-    let [from, to] = [item.start, blankFrom(itemEnd)];
-    if (text.slice(lineStart, item.start).trim() === "") {
-        const lineEnd = /^\r?\n/.exec(text.slice(to));
-        if (lineEnd)
-            [from, to] = [lineStart, to + lineEnd[0].length];
-    }
-    else if (at > 0) {
-        from -= /[ \t]*$/.exec(text.slice(0, item.start))?.[0].length ?? 0;
-        to = itemEnd;
-    }
-    const rest = cut(text, from, to);
-    const before = items[at - 1];
-    const lonely = item.comma === null && before?.comma !== null && before?.comma !== undefined;
-    return lonely ? cut(rest, before.comma ?? 0, (before.comma ?? 0) + 1) : rest;
-}
-/** `text` without the bkit rows of its `permission.ask` list that `drop` picks. */
-function cutGrokRows(text, drop) {
-    let out = text;
-    for (;;) {
-        const items = readGrokPermission(out).ask?.list.items ?? [];
-        const rows = grokAskItems(out);
-        const at = rows.findIndex((row, k) => GROK_BKIT_ROW.test(row) && drop(row, rows.slice(0, k)));
-        if (at < 0)
-            return out;
-        out = cutTomlItem(out, items, at);
-    }
-}
-/** `text` with `rows` added at the end of the TOML array `list`, in the array's own layout. */
-function addTomlRows(text, list, rows, eol) {
-    const last = list.items.at(-1);
-    const closeLine = lineStartAt(text, list.end - 1);
-    const ownLine = closeLine > list.start && text.slice(closeLine, list.end - 1).trim() === "";
-    if (!ownLine) {
-        const at = last ? (last.comma === null ? last.end : last.comma + 1) : list.start + 1;
-        const lead = last ? (last.comma === null ? ", " : " ") : "";
-        const tail = last && last.comma !== null ? "," : "";
-        return `${text.slice(0, at)}${lead}${rows.join(", ")}${tail}${text.slice(at)}`;
-    }
-    const indentAt = (at) => /^[ \t]*/.exec(text.slice(lineStartAt(text, at)))?.[0] ?? "";
-    const indent = last ? indentAt(last.start) : `${indentAt(list.end - 1)}  `;
-    const open = last !== undefined && last.comma === null;
-    const added = rows.map((row) => `${indent}${row}`).join(`,${eol}`) + (open ? "" : ",") + eol;
-    const head = open
-        ? `${text.slice(0, last.end)},${text.slice(last.end, closeLine)}`
-        : text.slice(0, closeLine);
-    return `${head}${added}${text.slice(closeLine)}`;
-}
-/** `text` with every bkit ask row current: stale and repeated ones removed, missing ones added. */
-function mergeGrokAskRows(text) {
-    const wanted = buildGrokAskRows();
-    const kept = cutGrokRows(text, (row, earlier) => !wanted.includes(row) || earlier.includes(row));
-    const { ask, header, inline, dotted } = readGrokPermission(kept);
-    const present = grokAskItems(kept);
-    const rows = wanted.filter((row) => !present.includes(row)).map((row) => `'${row}'`);
-    if (rows.length === 0)
-        return kept;
-    const eol = kept.includes("\r\n") ? "\r\n" : "\n";
-    if (ask)
-        return addTomlRows(kept, ask.list, rows, eol);
-    if (inline) {
-        const first = inline.items[0];
-        const at = first?.start ?? inline.start + 1;
-        const entry = `ask = [${rows.join(", ")}]`;
-        return `${kept.slice(0, at)}${first ? `${entry}, ` : ` ${entry} `}${kept.slice(at)}`;
-    }
-    const list = (key) => [`${key} = [`, ...rows.map((row) => `  ${row},`), "]", ""].join(eol);
-    const place = header ?? dotted;
-    const at = place?.next ?? kept.length;
-    const head = kept.slice(0, at);
-    const ended = /(?:^|\n)\uFEFF?$/.test(head) ? head : `${head}${eol}`;
-    if (place)
-        return `${ended}${list(header ? "ask" : "permission.ask")}${kept.slice(at)}`;
-    const gap = ended.trim() === "" ? "" : eol;
-    return `${ended}${gap}[permission]${eol}${list("ask")}`;
-}
-/** `text` without bkit's ask rows, and without the list and the table header they leave empty. */
-function stripGrokAskRows(text) {
-    const out = cutGrokRows(text, () => true);
-    if (out === text)
-        return text;
-    const { ask, header, inline, statements } = readGrokPermission(out);
-    if (!ask || out.slice(ask.list.start + 1, ask.list.end - 1).trim() !== "")
-        return out;
-    if (inline) {
-        return cutTomlItem(out, inline.items, inline.items.findIndex((item) => item === ask.holder));
-    }
-    const own = statements.findIndex((st) => st === ask.holder);
-    const holder = statements[own];
-    if (!holder || out.slice(holder.end, holder.next).trim() !== "")
-        return out;
-    const bare = cut(out, lineStartAt(out, holder.start), holder.next);
-    const alone = header !== null && statements[own - 1] === header;
-    if (!alone || statements[own + 1]?.kind === "entry")
-        return bare;
-    const nextStart = statements[own + 1]?.start ?? out.length;
-    const around = out.slice(header.end, holder.start) + out.slice(holder.next, nextStart);
-    if (around.trim() !== "")
-        return bare;
-    const from = lineStartAt(bare, header.start);
-    const gap = /(?<=\n)\r?\n$/.exec(bare.slice(0, from))?.[0].length ?? 0;
-    return cut(bare, from - gap, header.next);
-}
-/**
- * The Grok config at `cwd` and `edit`'s result for it. `refused` says why the file stays as it is:
- * it cannot be read, it is not UTF-8, or its TOML cannot be merged into safely.
- */
-function editGrokConfig(cwd, edit) {
-    const abs = path.join(cwd, GROK_CONFIG_RELPATH);
-    let raw = null;
-    try {
-        raw = fs.readFileSync(abs);
-    }
-    catch (err) {
-        const { code, message } = err;
-        if (code !== "ENOENT") {
-            return { abs, before: null, after: "", refused: `content bkit cannot read (${message})` };
-        }
-    }
-    const before = raw === null ? null : raw.toString("utf-8");
-    const text = before ?? "";
-    if (raw !== null && !Buffer.from(text, "utf-8").equals(raw)) {
-        return { abs, before, after: text, refused: "bytes that are not UTF-8" };
-    }
-    try {
-        return { abs, before, after: edit(text), refused: null };
-    }
-    catch (err) {
-        if (err instanceof TomlRefusal)
-            return { abs, before, after: text, refused: err.message };
-        throw err;
-    }
-}
-/** Whether `text` holds `row` in either TOML quote style. */
-const holdsGrokRow = (text, row) => text.includes(`'${row}'`) || text.includes(JSON.stringify(row));
-/**
- * Merge bkit's ask rows into `.grok/config.toml`; every other byte of the file stays. `wrote` is
- * whether the merged text differs from the file; under `dryRun` nothing is written.
- */
-export function writeGrokAskArtifact(cwd, dryRun) {
-    const { abs, before, after, refused } = editGrokConfig(cwd, mergeGrokAskRows);
-    const wrote = refused === null && before !== after;
-    if (wrote && !dryRun) {
-        fs.mkdirSync(path.dirname(abs), { recursive: true });
-        fs.writeFileSync(abs, after, "utf-8");
-    }
-    const present = refused === null ? grokAskItems(dryRun ? (before ?? "") : after) : [];
-    const missing = buildGrokAskRows().filter((row) => !present.includes(row));
-    return { path: GROK_CONFIG_RELPATH, wrote, missing, refused };
-}
-/** The instruction for a Grok config bkit could not merge into: which rows it needs, and where. */
-export function grokAskByHand(result) {
-    return `${result.path} holds ${result.refused}, so bkit leaves it unchanged. Check by hand that the \`ask\` list of its \`[permission]\` table holds each of these rows, in single quotes as shown, and add any it lacks: ${result.missing.map((row) => `'${row}'`).join(", ")}`;
-}
-/**
- * Remove bkit's ask rows from `.grok/config.toml`: `deleted` when they were all it held,
- * `stripped` when other content stays, `none` when nothing changes. `refused` says why rows that
- * are there, or may be in a file bkit cannot read, stay. Under `dryRun` nothing is written.
- */
-export function removeGrokAskRows(cwd, dryRun) {
-    const { abs, before, after, refused } = editGrokConfig(cwd, stripGrokAskRows);
-    if (before === null || before === after) {
-        const left = before === null || buildGrokAskRows().some((row) => holdsGrokRow(before, row));
-        return { outcome: "none", refused: left ? refused : null };
-    }
-    const empty = after.trim() === "";
-    if (!dryRun) {
-        if (empty)
-            fs.rmSync(abs);
-        else
-            fs.writeFileSync(abs, after, "utf-8");
-    }
-    return { outcome: empty ? "deleted" : "stripped", refused: null };
-}
 /**
  * Codex's verdict for `cmd` from the rules whose pattern is a prefix of its whitespace-split tokens:
  * `deny` for a `forbidden` rule, else `ask` for a `prompt` rule, else `allow`.
@@ -1287,21 +814,17 @@ const HOOK_ONLY_INLINE_ROW_IDS = [
     "live-file-write",
     "analysis-limit",
 ];
-/** Hosts whose permission file states no ask rule, so the ask-tier rows are hook-only there. */
-const ASK_HOOK_ONLY_HOSTS = ["cursor"];
-function hookOnlyRowIds(host) {
+function hookOnlyRowIds() {
     const tierIds = loadHookRuntime()
         .tierTable.filter((row) => !isBackstopTierRow(row) && (row.tier === "lost-work" || row.tier === "production"))
         .map((row) => row.id);
-    const askIds = ASK_HOOK_ONLY_HOSTS.includes(host) ? askTierRows().map((row) => row.id) : [];
-    return [...tierIds, ...HOOK_ONLY_INLINE_ROW_IDS, ...askIds];
+    return [...tierIds, ...HOOK_ONLY_INLINE_ROW_IDS];
 }
 /**
- * Verify every generated Claude `Bash(...)` deny and ask rule, OpenCode `permission.bash` rule, Codex
- * `prefix_rule` and Cursor `Shell(...)` entry agrees with `classifyShell` (an ask rule with the ask-tier
- * verdict), that every hook row is rendered on a host
- * or listed as hook-only for it (Antigravity has no repo-level rules, so every row is hook-only there),
- * and that every canonical command gets the expected verdict on each host.
+ * Verify every generated Claude `Bash(...)` deny rule, OpenCode `permission.bash` rule, Codex
+ * `prefix_rule` and Cursor `Shell(...)` entry agrees with `classifyShell`, that every hook row is
+ * rendered on a host or listed as hook-only for it (Antigravity has no repo-level rules, so every
+ * row is hook-only there), and that every canonical command gets the expected verdict on each host.
  * `opts.extra` adds deny entries per host in that host's own format and `opts.extraAsk` ask entries for
  * Claude and OpenCode; `opts.dropHookOnly` removes row ids from a host's
  * hook-only list; `opts.dropRendered` removes the entries of row ids from a host's built output.
@@ -1312,23 +835,19 @@ export function verifyShellPermissionParity(opts) {
     const ctx = {
         ...hookContext({ cwd: process.cwd() }),
         namesTracked: () => false,
-        bkitPath: PARITY_BKIT_PATH,
     };
     const droppedEntries = (host, rows) => new Set(rows
         .filter((row) => opts?.dropRendered?.[host]?.includes(row.id))
         .flatMap((row) => row.entries));
-    const claudeRows = [...claudeRowEntries(), ...claudeAskRowEntries()];
+    const claudeRows = claudeRowEntries();
     const claudeDropped = droppedEntries("claude", claudeRows);
     const claudeBuilt = buildClaudeShellPermissions();
     const claudeDeny = [
         ...claudeBuilt.deny.filter((entry) => !claudeDropped.has(entry)),
         ...(opts?.extra?.claude ?? []),
     ];
-    const claudeAsk = [
-        ...claudeBuilt.ask.filter((entry) => !claudeDropped.has(entry)),
-        ...(opts?.extraAsk?.claude ?? []),
-    ];
-    const opencodeRows = [...opencodeRowEntries(), ...opencodeAskRowEntries()];
+    const claudeAsk = [...(opts?.extraAsk?.claude ?? [])];
+    const opencodeRows = opencodeRowEntries();
     const opencodeBash = buildOpencodeShellPermissions();
     for (const glob of droppedEntries("opencode", opencodeRows))
         delete opencodeBash[glob];
@@ -1350,16 +869,12 @@ export function verifyShellPermissionParity(opts) {
         ...(opts?.extra?.cursor ?? []),
     ];
     const findings = [];
-    const askIds = new Set(askTierRows().map((row) => row.id));
-    // Cursor is a host whose hook can prompt; only an ask-tier row's `ask` has a permission-file rule.
     const classifyTier = (cmd) => {
         const v = classifyShell(cmd, "cursor", ctx);
         if (!v)
             return "allow";
         if (v.table === "hard" || v.tier === "deny")
             return "deny";
-        if (v.tier === "ask" && v.id && askIds.has(v.id))
-            return "ask";
         return "allow";
     };
     for (const [effect, rows] of [
@@ -1412,24 +927,22 @@ export function verifyShellPermissionParity(opts) {
     }
     for (const rule of codexRules) {
         const label = JSON.stringify(rule.pattern);
-        if (rule.decision !== "forbidden" && rule.decision !== "prompt") {
-            findings.push(`codex rule ${label}: decision is neither "forbidden" nor "prompt"`);
+        if (rule.decision !== "forbidden") {
+            findings.push(`codex rule ${label}: decision is not "forbidden"`);
         }
-        const effect = rule.decision === "prompt" ? "ask" : "deny";
-        // Codex prompt rules name its npx standard form; the Cursor classifier used here refuses it.
-        const hookEffect = "deny";
+        const effect = "deny";
         for (const sample of codexPatternSamples(rule.pattern)) {
             if (evaluateCodexShellVerdict(codexText, sample) !== effect) {
                 findings.push(`codex rule ${label}: sample "${sample}" does not match its own pattern`);
                 continue;
             }
             const hookVerdict = classifyTier(sample);
-            if (hookVerdict !== hookEffect) {
-                findings.push(`codex rule ${label}: sample "${sample}" classified by classifyShell as ${hookVerdict}, expected ${hookEffect}`);
+            if (hookVerdict !== effect) {
+                findings.push(`codex rule ${label}: sample "${sample}" classified by classifyShell as ${hookVerdict}, expected ${effect}`);
             }
         }
         for (const [key, expected] of [
-            ["match", hookEffect],
+            ["match", effect],
             ["not_match", "allow"],
         ]) {
             const examples = Array.isArray(rule[key]) ? rule[key] : [];
@@ -1470,15 +983,14 @@ export function verifyShellPermissionParity(opts) {
         ...new Set([
             ...denyTable.map((rule) => rule.id),
             ...backstopTierRows().map((row) => row.id),
-            ...askIds,
-            ...PARITY_HOSTS.flatMap(hookOnlyRowIds),
+            ...hookOnlyRowIds(),
         ]),
     ];
     const coverage = [
         ...PARITY_HOSTS.map((host) => ({
             host,
             rendered: renderedByHost[host],
-            hookOnly: new Set(hookOnlyRowIds(host).filter((id) => !opts?.dropHookOnly?.[host]?.includes(id))),
+            hookOnly: new Set(hookOnlyRowIds().filter((id) => !opts?.dropHookOnly?.[host]?.includes(id))),
         })),
         { host: "antigravity", rendered: new Set(), hookOnly: new Set(allIds) },
     ];
@@ -1509,33 +1021,5 @@ export function verifyShellPermissionParity(opts) {
                 findings.push(`${host} "${row.cmd}": got ${got}, expected ${expected}`);
         }
     }
-    for (const cmd of QUOTE_ONLY_OWNER_ANSWER_COMMANDS) {
-        if (classifyTier(cmd) === "ask")
-            continue;
-        const askedByClaude = claudeAsk.some((raw) => {
-            const pat = /^Bash\((.*)\)$/.exec(raw)?.[1];
-            return pat !== undefined && claudeRuleMatches(pat, cmd);
-        });
-        if (askedByClaude) {
-            findings.push(`claude ask: a row asks for "${cmd}", which classifyShell leaves silent`);
-        }
-        const askedByOpencode = Object.entries(opencodeBash).some(([glob, effect]) => effect === "ask" && globToRegExp(glob).test(cmd));
-        if (askedByOpencode) {
-            findings.push(`opencode ask: a glob asks for "${cmd}", which classifyShell leaves silent`);
-        }
-    }
-    for (const cmd of COVERED_OWNER_ANSWER_COMMANDS) {
-        if (classifyTier(cmd) !== "ask")
-            continue;
-        if (!claudeAsk.some((raw) => {
-            const pat = /^Bash\((.*)\)$/.exec(raw)?.[1];
-            return pat !== undefined && claudeRuleMatches(pat, cmd);
-        })) {
-            findings.push(`claude ask: no row asks for "${cmd}", which classifyShell asks for`);
-        }
-        if (evaluateOpencodeShellVerdict(opencodeBash, cmd) !== "ask") {
-            findings.push(`opencode ask: no glob asks for "${cmd}", which classifyShell asks for`);
-        }
-    }
     return findings;
 }
diff --git a/docs/capabilities.md b/docs/capabilities.md
index 76db78bf3..4e75578bb 100644
--- a/docs/capabilities.md
+++ b/docs/capabilities.md
@@ -94,12 +94,12 @@ Not scanned; run the rollup with `--reachability`.
 <!-- prettier-ignore -->
 | File | Evaluates at import | Downstream files | of which tests |
 | --- | --- | --- | --- |
-| `.bkit/core/engine/shared/text.ts` | `Symbol` | 261 | 162 |
-| `.bkit/core/engine/checks/after/ci-yml.ts` | `CI_SCRIPT_UNITS.flat` | 238 | 149 |
-| `.bkit/core/engine/checks/tips/index.ts` | `STAR_TIP.replace` | 238 | 149 |
-| `.bkit/core/engine/commands/workflow/branches.ts` | `LEDGERS.map` | 238 | 149 |
-| `.bkit/core/engine/commands/workflow/counters.ts` | `ESCALATE_WORKFLOWS.map` | 238 | 149 |
-| `.bkit/core/engine/commands/workflow/workflows.ts` | `Error` | 238 | 149 |
+| `.bkit/core/engine/shared/text.ts` | `Symbol` | 260 | 161 |
+| `.bkit/core/engine/checks/after/ci-yml.ts` | `CI_SCRIPT_UNITS.flat` | 237 | 148 |
+| `.bkit/core/engine/checks/tips/index.ts` | `STAR_TIP.replace` | 237 | 148 |
+| `.bkit/core/engine/commands/workflow/branches.ts` | `LEDGERS.map` | 237 | 148 |
+| `.bkit/core/engine/commands/workflow/counters.ts` | `ESCALATE_WORKFLOWS.map` | 237 | 148 |
+| `.bkit/core/engine/commands/workflow/workflows.ts` | `Error` | 237 | 148 |
 
 1 further file nothing imports, though an entrypoint is supposed to do work when it loads. In the JSON report only.
 
@@ -125,10 +125,10 @@ config:
 flowchart LR
   %% Generated by bkit-graphify-rollup.py — do not edit
   subgraph gn_bkit_core_engine[".bkit/core/engine"]
-    n_bkit_core_engine_checks["checks<br/>372 symbols · 19 files"]
+    n_bkit_core_engine_checks["checks<br/>371 symbols · 19 files"]
     n_bkit_core_engine_cli["cli<br/>33 symbols · 1 files"]
     n_bkit_core_engine_commands["commands<br/>2779 symbols · 65 files"]
-    n_bkit_core_engine_install["install<br/>581 symbols · 22 files"]
+    n_bkit_core_engine_install["install<br/>532 symbols · 22 files"]
     n_bkit_core_engine_ledgers["ledgers<br/>303 symbols · 6 files"]
     n_bkit_core_engine_render["render<br/>73 symbols · 4 files"]
     n_bkit_core_engine_shared["shared<br/>322 symbols · 14 files<br/>1 open finding"]
@@ -137,11 +137,11 @@ flowchart LR
   nscripts_harvest["scripts/harvest<br/>178 symbols · 4 files"]
   n_bkit_core_engine_commands -->|639| n_bkit_core_engine_ledgers
   n_bkit_core_engine_commands -->|538| n_bkit_core_engine_shared
-  n_bkit_core_engine_commands -->|263| n_bkit_core_engine_install
-  n_bkit_core_engine_install -->|212| n_bkit_core_engine_shared
+  n_bkit_core_engine_commands -->|253| n_bkit_core_engine_install
+  n_bkit_core_engine_install -->|209| n_bkit_core_engine_shared
   n_bkit_core_engine_checks -->|169| n_bkit_core_engine_shared
-  n_bkit_core_engine_checks -->|107| n_bkit_core_engine_install
   n_bkit_core_engine_commands -->|100| n_bkit_core_engine_checks
+  n_bkit_core_engine_checks -->|99| n_bkit_core_engine_install
   n_bkit_core_engine_install -->|66| n_bkit_core_engine_render
   n_bkit_core_engine_commands -->|46| n_bkit_core_engine_render
   n_bkit_core_engine_cli -->|35| n_bkit_core_engine_commands
@@ -330,11 +330,11 @@ flowchart LR
         n_bkit_core_engine_install_modules_codex["codex<br/>5 symbols · 1 files"]
         n_bkit_core_engine_install_modules_core["core<br/>94 symbols · 1 files"]
         n_bkit_core_engine_install_modules_cursor["cursor<br/>3 symbols · 1 files"]
-        n_bkit_core_engine_install_modules_opencode["opencode<br/>11 symbols · 1 files"]
+        n_bkit_core_engine_install_modules_opencode["opencode<br/>10 symbols · 1 files"]
       end
       n_bkit_core_engine_install_network_allowlist["network-allowlist<br/>6 symbols · 1 files"]
       n_bkit_core_engine_install_project_docs["project-docs<br/>68 symbols · 1 files"]
-      n_bkit_core_engine_install_shell_permissions["shell-permissions<br/>124 symbols · 1 files"]
+      n_bkit_core_engine_install_shell_permissions["shell-permissions<br/>76 symbols · 1 files"]
       n_bkit_core_engine_install_template_copies["template-copies<br/>18 symbols · 1 files"]
     end
     subgraph gn_bkit_core_engine_ledgers[".bkit/core/engine/ledgers"]
@@ -402,11 +402,11 @@ flowchart LR
   n_bkit_core_engine_commands_workflow_worktrees -->|24| n_bkit_core_engine_commands_workflow_ledgers
   n_bkit_core_engine_checks_after_tools -->|23| n_bkit_core_engine_install_project_docs
   n_bkit_core_engine_checks_before_index -->|23| n_bkit_core_engine_checks_before_repo
-  n_bkit_core_engine_install_modules_opencode -->|23| n_bkit_core_engine_install_write
   n_bkit_core_engine_checks_before_repo -->|22| n_bkit_core_engine_shared_settings
   n_bkit_core_engine_commands_workflow_junit -->|22| n_bkit_core_engine_commands_lib
   n_bkit_core_engine_commands_workflow_locks -->|22| n_bkit_core_engine_commands_lib
   n_bkit_core_engine_commands_workflow_workflows -->|22| n_bkit_core_engine_ledgers_telemetry
+  n_bkit_core_engine_install_modules_opencode -->|22| n_bkit_core_engine_install_write
   n_bkit_core_engine_tools_instructions -->|22| n_bkit_core_engine_tools_instructions_sources
   n_bkit_core_engine_checks_after_index -->|21| n_bkit_core_engine_checks_after_ci_yml
   n_bkit_core_engine_commands_workflow_counters -->|21| n_bkit_core_engine_commands_lib
@@ -517,12 +517,10 @@ flowchart LR
   n_bkit_core_engine_install_modules_core -->|10| n_bkit_core_engine_install_write
   n_bkit_core_engine_install_modules_cursor -->|10| n_bkit_core_engine_install_modules_core
   n_bkit_core_engine_install_modules_opencode -->|10| n_bkit_core_engine_install_modules_core
-  n_bkit_core_engine_commands_install_upgrade -->|9| n_bkit_core_engine_install_shell_permissions
   n_bkit_core_engine_install_project_docs -->|9| n_bkit_core_engine_install_managed_block
   n_bkit_core_engine_checks_after_ci_yml -->|9| n_bkit_core_engine_shared_settings
   n_bkit_core_engine_checks_after_index -->|9| n_bkit_core_engine_checks_before_env
   n_bkit_core_engine_commands_install_install -->|9| n_bkit_core_engine_checks_after_index
-  n_bkit_core_engine_commands_install_uninstall -->|9| n_bkit_core_engine_install_shell_permissions
   n_bkit_core_engine_commands_install_uninstall -->|9| n_bkit_core_engine_shared_package_roots
   n_bkit_core_engine_commands_lib -->|9| n_bkit_core_engine_ledgers_status
   n_bkit_core_engine_commands_workflow_branches -->|9| n_bkit_core_engine_ledgers_telemetry
@@ -648,7 +646,6 @@ flowchart LR
   n_bkit_core_engine_install_modules_antigravity -->|6| n_bkit_core_engine_render_hosts
   n_bkit_core_engine_install_modules_claude -->|6| n_bkit_core_engine_install_cloud_env
   n_bkit_core_engine_install_modules_opencode -->|6| n_bkit_core_engine_shared_json
-  n_bkit_core_engine_install_modules_opencode -->|6| n_bkit_core_engine_install_shell_permissions
   n_bkit_core_engine_tools_instructions_sources -->|6| n_bkit_core_engine_install_shell_permissions
   n_bkit_core_engine_checks_tips_catalogue -->|6| n_bkit_core_engine_checks_before_env
   n_bkit_core_engine_commands_workflow_challenge -->|6| n_bkit_core_engine_commands_lib
@@ -970,8 +967,8 @@ flowchart LR
   linkStyle 191 stroke:#59636eb3,stroke-width:3px
   linkStyle 192 stroke:#59636eb3,stroke-width:3px
   linkStyle 193 stroke:#59636eb3,stroke-width:3px
-  linkStyle 194 stroke:#59636eb3,stroke-width:3px
-  linkStyle 195 stroke:#59636eb3,stroke-width:3px
+  linkStyle 194 stroke:#59636e80,stroke-width:2px
+  linkStyle 195 stroke:#59636e80,stroke-width:2px
   linkStyle 196 stroke:#59636e80,stroke-width:2px
   linkStyle 197 stroke:#59636e80,stroke-width:2px
   linkStyle 198 stroke:#59636e80,stroke-width:2px
@@ -1065,9 +1062,6 @@ flowchart LR
   linkStyle 286 stroke:#59636e80,stroke-width:2px
   linkStyle 287 stroke:#59636e80,stroke-width:2px
   linkStyle 288 stroke:#59636e80,stroke-width:2px
-  linkStyle 289 stroke:#59636e80,stroke-width:2px
-  linkStyle 290 stroke:#59636e80,stroke-width:2px
-  linkStyle 291 stroke:#59636e80,stroke-width:2px
 ```
 
 <!-- graphify:end -->
diff --git a/docs/decisions.jsonl b/docs/decisions.jsonl
index 8cfec2d03..c1f4b3a0d 100644
--- a/docs/decisions.jsonl
+++ b/docs/decisions.jsonl
@@ -1216,3 +1216,6 @@
 {"schema":3,"ts":1798329407827,"firstTs":1798328637234,"updates":2,"kind":"decision","key":"1293-cloud-workers-run-in-a-prepared-bkit-environment","repo":"cbartens/bkit","bkit":{"version":"6.3.0"},"by":{"workflow":"design","step":"design-close-workflow"},"references":["#1293 — Feature: Let /bkit-manage run cloud workers alongside local ones","#1365 — Set up a bkit cloud environment for Claude, Codex and Cursor","docs/plans/202612/logs/1293-feature-run-cloud/design-retest-2.md"],"summary":"Every cloud worker runs in the host's prepared bkit environment, never in the host's default","description":"The manager names the recorded environment at each start on Claude and Codex. Cursor's start request cannot name one together with a branch, so the manager checks before each start that the repo's saved environment exists. Claude, Codex and Cursor are designed as cloud worker hosts on the assumption that a prepared environment removes the limits seen in the live tests. #1365 creates and proves the environments and blocks #1293. A host whose environment does not run bkit's hooks and push checks stays on local builds.","rationale":"answered by owner: I think for both claude and codex we need to setup special cloud environments first and then make sure we specify those are used for workers / update the design and assume limitations go away with proper environments but create separate issue to create proper cloud environments for all relevant hosts first which blocks 1293","alternatives":"Use each host's default environment; keep Codex on local builds from the tests on an unprepared machine","status":"ACTIVE","decided":{"by":"owner"}}
 {"schema":3,"ts":1798329708581,"firstTs":1798329708581,"updates":1,"kind":"decision","key":"1293-pre-push-hook-blocks-a-replaced-cloud-worker","repo":"cbartens/bkit","bkit":{"version":"6.3.0"},"by":{"workflow":"design","step":"design-close-workflow"},"references":["#1293 — Feature: Let /bkit-manage run cloud workers alongside local ones","docs/plans/202612/1293-feature-run-cloud-design.md","826-single-active-publisher"],"summary":"On a cloud machine the pre-push hook refuses a push to a branch that the manager has handed to another worker","description":"`bkit ci wip-push` returns the fenced code on a cloud runtime when the pushed head holds a `manage-handover` row, and `.husky/pre-push` and its template refuse the push with the fence reason. The hook is a sensitive file, so the owner still approves the exact change in the plan's `Sensitive-file changes`.","rationale":"answered by owner: Block it","alternatives":"Keep only the gate swap in the hook and rely on the engine's own stops, which a push made by hand gets past","status":"ACTIVE","decided":{"by":"owner"}}
 {"schema":3,"ts":1798330828436,"firstTs":1798330828436,"updates":1,"kind":"decision","key":"1358-owner-answer-allow-prompt-removal-files-approved","repo":"cbartens/bkit","bkit":{"version":"6.3.0"},"by":{"workflow":"utility","step":"utility:manual"},"references":["https://github.com/cbartens/bkit/issues/1358","https://github.com/cbartens/bkit/issues/1358#issuecomment-8107301392",".bkit/core/hooks/guardrails-tiers.js",".bkit/core/hooks/guardrails-advice.js",".bkit/core/.codex/hooks/bkit-guardrails.cjs",".bkit/core/.agents/plugins/bkit/hooks/bkit-guardrails.cjs",".bkit/core/engine/install/shell-permissions.ts",".bkit/core/engine/install/modules/opencode.ts",".bkit/core/engine/install/modules/cursor.ts",".bkit/core/engine/checks/after/host-permissions.ts",".bkit/core/engine/install/manifest.ts",".bkit/core/engine/commands/install/upgrade.ts",".bkit/core/engine/commands/install/uninstall.ts",".claude/settings.json",".opencode/opencode.json",".codex/rules/bkit.rules",".grok/config.toml"],"summary":"The owner approved #1358's Sensitive-file changes list exactly as the issue writes it: remove the owner answer's guard verdict and prompt text from guardrails-tiers.js and guardrails-advice.js, remove the owner-answer branches from the Codex and plugin bkit-guardrails.cjs, stop writing and checking the host owner-answer permission rows in shell-permissions.ts, opencode.ts, cursor.ts and host-permissions.ts, remove the code that only served those rows in manifest.ts, upgrade.ts and uninstall.ts, remove only bkit's owner-answer rows from this repository's .claude/settings.json, .opencode/opencode.json, .codex/rules/bkit.rules and .grok/config.toml, and regenerate dist/**, the installed hook copies and .bkit/version.","description":"#1358's spec held its protected-file list as PENDING. The edits remove the host Allow prompt before bkit decisions apply --by=owner runs, replaced by a line that shows the owner's recorded words. The rule that an owner answer is recorded only from the owner's own chat words stays. The build waits for #1290, which changes the same guard files.","rationale":"answered by owner (2026-12-27, manager chat): \"Q181 A\" (approve the list exactly as written), on question https://github.com/cbartens/bkit/issues/1358#issuecomment-8107301392.","alternatives":"Approve Task 2 only and keep the guard's Allow prompt; or approve nothing yet.","status":"ACTIVE","decided":{"by":"owner","step":1}}
+{"schema":3,"ts":1798337230135,"firstTs":1798083218687,"updates":3,"kind":"decision","key":"1234-owner-answer-prompts-in-managed-runs-where-a-person-is-asked","repo":"cbartens/bkit","bkit":{"version":"6.3.0"},"by":{"workflow":"utility","step":"utility:1358-supersede-1234"},"references":["1358","1234","1358-owner-answer-allow-prompt-removal-files-approved"],"summary":"Superseded by #1358: bkit no longer prompts for or refuses bkit decisions apply --by=owner on any host.","description":"Owner decided on 2026-12-26 (#1358) to remove the Allow prompt, host permission ask rows, and guard refusals for bkit decisions apply --by=owner across all hosts, replacing them with Owner's answers rules and echoing the owner's words beside what was recorded.","status":"SUPERSEDED","decided":{"by":"owner","step":1}}
+{"schema":3,"ts":1798337230139,"firstTs":1798245214159,"updates":2,"kind":"decision","key":"1234-cursor-asks-for-the-owner-answer-in-managed-runs","repo":"cbartens/bkit","bkit":{"version":"6.3.0"},"by":{"workflow":"utility","step":"utility:1358-supersede-1234"},"references":["1358","1234","1358-owner-answer-allow-prompt-removal-files-approved"],"summary":"Superseded by #1358: Cursor no longer asks for or refuses bkit decisions apply --by=owner.","description":"Owner decided on 2026-12-26 (#1358) to remove the owner-answer Allow prompt and guard refusals on all hosts including Cursor.","status":"SUPERSEDED","decided":{"by":"owner","step":1}}
+{"schema":3,"ts":1798337230140,"firstTs":1798086680683,"updates":2,"kind":"decision","key":"1234-grok-saved-always-allow-risk-accepted","repo":"cbartens/bkit","bkit":{"version":"6.3.0"},"by":{"workflow":"utility","step":"utility:1358-supersede-1234"},"references":["1358","1234","1358-owner-answer-allow-prompt-removal-files-approved"],"summary":"Superseded by #1358: bkit no longer writes owner-answer ask rows to .grok/config.toml.","description":"Owner decided on 2026-12-26 (#1358) to remove bkit's owner-answer ask rows from .grok/config.toml and all other host permission files.","status":"SUPERSEDED","decided":{"by":"owner","step":1}}
diff --git a/docs/deferrals.jsonl b/docs/deferrals.jsonl
index 9543e64f5..81d32c630 100644
--- a/docs/deferrals.jsonl
+++ b/docs/deferrals.jsonl
@@ -956,3 +956,6 @@
 {"schema":3,"ts":1798286548946,"firstTs":1798282044379,"updates":2,"kind":"deferral","key":"1293-codex-antigravity-cloud-workers","repo":"cbartens/bkit","bkit":{"version":"6.3.0"},"by":{"workflow":"design","step":"design-apply-review","subagent":"bkit-design-update","model":"claude-opus-5-5"},"references":["1293","docs/plans/202612/logs/1293-feature-run-cloud/design-v1-draft.md § Out of Scope","docs/plans/202612/logs/1293-feature-run-cloud/design-v2-reviewed.md § Out of Scope (Codex Cloud and Antigravity remote agents as cloud workers)","docs/plans/202612/logs/1293-feature-run-cloud/design-v2-reviewed.md § Risks & Open Questions Q-G","docs/plans/202612/logs/1293-feature-run-cloud/design-review-2.md § OUT OF SCOPE","docs/plans/202612/logs/1293-feature-run-cloud/design-spike.md C12","719-codex-cloud-no-session-guard",".bkit/core/.bkit/cloud.md:31"],"type":"feature","category":"agentic","severity":"MEDIUM","reason":"hard-blocked","summary":"Codex Cloud and Antigravity remote agents cannot be managed cloud workers until a push to the feat branch and hook execution are proven","description":"Codex: in the 2026-12-26 live test, codex exec --cloud --json started a session with no --env and printed a thread id, the session started on a branch named work and had to be told to fetch the feat branch, and codex exec resume --cloud continued it. Its push was refused with a 403 (Permission denied), which may come from how Codex's GitHub access was set up; the test did not establish which. Whether bkit's hooks run there is unknown. Antigravity: its remote-agent page lists print mode and conversation paths among features not yet available in --remote-agent sessions, and no probe ran. A worker whose guard may not run, landing code on local dev with no PR review, would loosen security, so both hosts warn once and run local workers only (grill Q9). The operability review of both hosts waits for the same probes.","remediation":"Give Codex's GitHub connection push rights, then probe each host live: start a session on a pushed feat branch, send it a message from outside, push to that branch, and confirm a bkit hook and the pre-push hook fire; then add the host row as supported.","status":"OPEN"}
 {"schema":3,"ts":1798286548947,"firstTs":1798286548947,"updates":1,"kind":"deferral","key":"vale-write-good-package-unpinned","repo":"cbartens/bkit","bkit":{"version":"6.3.0"},"by":{"workflow":"design","step":"design-apply-review","subagent":"bkit-design-update","model":"claude-opus-5-5"},"references":["1293","docs/plans/202612/logs/1293-feature-run-cloud/design-spike.md C16","docs/plans/202612/logs/1293-feature-run-cloud/design-v2-reviewed.md § Out of Scope (Pinning the write-good package in .vale.ini)","docs/plans/202612/logs/1293-feature-run-cloud/design-v2-reviewed.md § Risks & Open Questions Prerequisites",".vale.ini:5"],"type":"issue","category":"tooling","severity":"MEDIUM","reason":"scope-declared","summary":".vale.ini Packages = write-good has no version, so vale sync on a fresh machine can install newer rules that fail prose on untouched files","description":"In the #1293 live test in the Claude cloud, vale sync got a 403 when reading the write-good release list and installed the newest rules. bkit ci prose then failed with 3 errors and 4494 warnings, all in files the push did not touch. With write-good v0.4.1, the version this machine resolves, the same push passed bkit:gate:min in 100 s. The #1293 design names pinning as a prerequisite for cloud builds and keeps the fix out of its scope; whether it gets its own issue is the owner's call.","remediation":"Pin the write-good package in .vale.ini to the version bkit's prose gate passes with (v0.4.1 in the test), and check vale sync installs it on a clean machine.","status":"OPEN"}
 {"schema":3,"ts":1798328995768,"firstTs":1798083181288,"updates":2,"kind":"deferral","key":"1234-antigravity-app-owner-answer-prompt-not-seen","repo":"cbartens/bkit","bkit":{"version":"6.3.0"},"by":{"workflow":"utility","step":"utility:manual"},"references":["1234",".bkit/core/.bkit/providers.md","1282","1358"],"reason":"hard-blocked","status":"CLOSED","severity":"LOW","type":"issue","category":"testing","summary":"The owner-answer prompt is proven in the Antigravity app as well as on the Antigravity CLI.","description":"Seen live on 2026-12-27 in Antigravity app 2.43.1, Turbo preset, in the manager chat of an active managed run: the approval card showed the hook's reason and the full `decisions apply --by=owner` command. The owner allowed it and the answer was recorded with `by: owner`.","remediation":"Done: the Antigravity App row of the verification record in .bkit/core/.bkit/providers.md now says `prompted`."}
+{"schema":3,"ts":1798337204986,"firstTs":1798083181287,"updates":2,"kind":"deferral","key":"1234-opencode-guard-does-not-see-session-folder-config","repo":"cbartens/bkit","bkit":{"version":"6.3.0"},"by":{"workflow":"utility","step":"chat"},"references":["1358","1234"],"type":"issue","category":"correctness","severity":"LOW","reason":"needs-decision","summary":"Closed by #1358: OpenCode owner-answer policy and guard checks were removed.","description":"Obsolete after #1358 removed bkit's owner-answer policies and opencodeOverride guard check.","status":"CLOSED"}
+{"schema":3,"ts":1798337205014,"firstTs":1798088213992,"updates":2,"kind":"deferral","key":"1234-codex-prompt-rule-reload-during-chat-not-checked","repo":"cbartens/bkit","bkit":{"version":"6.3.0"},"by":{"workflow":"utility","step":"chat"},"references":["1358","1234"],"type":"issue","category":"security","severity":"LOW","reason":"low-severity","summary":"Closed by #1358: Codex owner-answer prompt rules were removed.","description":"Obsolete after #1358 removed bkit's owner-answer prompt rules from .codex/rules/bkit.rules.","status":"CLOSED"}
+{"schema":3,"ts":1798337205015,"firstTs":1798088213995,"updates":2,"kind":"deferral","key":"1234-grok-invalid-toml-config-accepted-by-merge","repo":"cbartens/bkit","bkit":{"version":"6.3.0"},"by":{"workflow":"utility","step":"chat"},"references":["1358","1234"],"type":"issue","category":"correctness","severity":"LOW","reason":"low-severity","summary":"Closed by #1358: .grok/config.toml merge and reader were removed.","description":"Obsolete after #1358 stopped writing owner-answer ask rows to .grok/config.toml.","status":"CLOSED"}
diff --git a/docs/failures.jsonl b/docs/failures.jsonl
index 0c1ba6cdd..d31f3d756 100644
--- a/docs/failures.jsonl
+++ b/docs/failures.jsonl
@@ -401,3 +401,6 @@
 {"schema":3,"ts":1798265570668,"firstTs":1798265570668,"updates":1,"kind":"failure","key":"antigravity-cli-rejects-bkit-agent-model-pins","repo":"cbartens/bkit","bkit":{"version":"6.3.0"},"by":{"workflow":"utility","step":"utility:manual"},"references":["#260",".agents/plugins/bkit/agents/bkit-build-plan-tasks.md",".bkit/core/.bkit/providers.md",".bkit/core/engine/render/hosts.ts"],"category":"workflow","severity":"MEDIUM","status":"OPEN","summary":"The Antigravity CLI validator rejects the model pin of all 40 bkit agent files and says the loader skips them.","description":"`agy plugin validate .agents/plugins/bkit` on Antigravity CLI 1.6.4 prints `Invalid model tier gemini-4-neon. The loader skips this agent` for all 40 files and counts `agents 0`. A throwaway copy of bkit-build-plan-tasks.md was also refused with `gemini-4-neon-medium` and accepted with `model: pro`. bkit workflows on Antigravity read these files themselves and start workers through `invoke_subagent` with `TypeName: \"self\"` or `swarm`, so they do not depend on the native agent list. The effect is that no bkit agent can be picked natively. The Antigravity App was not checked.","rootCause":"The agent frontmatter `model:` takes a tier name on this CLI version, while bkit renders a model ID.","remediation":"Check which values the CLI and the App accept. Then either render an accepted tier and keep the exact pin in a separate field that the `Subagent spawns` rule reads, or document in `.bkit/providers.md` that the native agent list stays empty by design."}
 {"schema":3,"ts":1798290133458,"firstTs":1798217530416,"updates":2,"kind":"failure","key":"design-summary-spike-fail-needs-apply-review-pass","repo":"cbartens/bkit","bkit":{"version":"6.3.0"},"by":{"workflow":"utility","step":"utility:manual"},"references":["#1364","#1305",".bkit/core/engine/commands/workflow/summary.ts",".bkit/core/engine/commands/workflow/summary.test.ts",".bkit/core/.bkit/workflows.md",".bkit/core/engine/commands/workflow/step-table.ts","docs/plans/202612/logs/1305-compaction-re-read/manager-diagnose-1.md"],"category":"workflow","severity":"MEDIUM","status":"CLOSED","summary":"The design summary keeps a spike FAIL as a failure whenever apply-review returns CONCERNS, even when the design absorbed every spike result.","description":"In the 1305-compaction-re-read design run, bkit workflows summary printed FAIL (failures 1) only because the spike step was FAIL and apply-review was CONCERNS. summary.ts:716-746 counts a spike FAIL as answered only when the later design-apply-review verdict is exactly PASS (line 741: r.verdict === \"PASS\" || (review && r.verdict === \"CONCERNS\"), where the CONCERNS allowance covers review rows only), and adds the unanswered spike FAIL as a failure at :785-791. Apply-review returns CONCERNS whenever one optional review item is skipped (bkit-design-update.md step 13), which says nothing about the spike, while design-v3-organised.md D4, D10, D11, D23 and D27 had adopted every spike result. The workflow docs disagree with the code and with each other: .bkit/core/.bkit/workflows.md:800 says a spike FAIL is not a Failure Path, :950 says a spike FAIL answered by apply-review is a CONCERNS reason, and only :538 (a passing design update) matches the code. summary.test.ts has no case for an apply-review CONCERNS after a spike FAIL; every apply-review row in its spike tests (near :349) is PASS. Resume is also unsafe after a FAIL summary: step-table.ts:53 gives design-summary no rule for a FAIL verdict, so resumePoint (step-table.ts:409-476) moves on to Step 11 past the failed gate. The run stopped at a manager hand-off, and the owner is asked whether to accept the design past the FAIL, as in decision 397-owner-accepts-reviewed-v3-design-over-spike-fail.","rootCause":"summary.ts:741 treats a spike FAIL as answered only by an apply-review PASS, although apply-review's CONCERNS verdict reflects skipped optional review items, not unapplied spike results.","remediation":"Fixed in #1364: summary.ts accepts a design update that scored PASS or CONCERNS as the answer to a spike FAIL; bkit-design-update.md step 13 scores FAIL when a design element the spike invalidated is left unrevised; step-table.ts resumes a FAIL design-summary at Step 10; workflows.md states the one rule."}
 {"schema":3,"ts":1798290133461,"firstTs":1798290133461,"updates":1,"kind":"failure","key":"plan-summary-fail-resumes-past-the-failure","repo":"cbartens/bkit","bkit":{"version":"6.3.0"},"by":{"workflow":"utility","step":"utility:manual"},"references":["#1364",".bkit/core/engine/commands/workflow/step-table.ts",".bkit/core/engine/commands/workflow/step-table.test.ts"],"category":"workflow","severity":"MEDIUM","status":"OPEN","summary":"A plan run resumed after a FAIL plan summary moves on to Step 8 (Close Workflow) and skips past the failure.","description":"The plan-summary entry in step-table.ts has no resumeOnVerdict, so bkit status resume takes the next step after its DONE row whatever the verdict. #1364 fixed the same gap for design-summary only.","rootCause":"The plan-summary entry carries no resumeOnVerdict for FAIL.","remediation":"Give plan-summary resumeOnVerdict { FAIL: \"plan-summary\" }, add the step-table.test.ts cases for FAIL, CONCERNS and PASS, and state the rule beside the design-summary one in workflows.md."}
+{"schema":3,"ts":1798337210491,"firstTs":1797808035516,"updates":3,"kind":"failure","key":"1234-owner-ask-rows-slow-shell-permission-parity-timeouts","repo":"cbartens/bkit","bkit":{"version":"6.3.0"},"by":{"workflow":"build","step":"build-plan-tasks"},"references":["1358","1234"],"category":"testing","severity":"MEDIUM","summary":"Closed by #1358: owner-answer ask rows were removed from shell-permissions.ts.","description":"Obsolete after #1358 removed all owner-answer ask rows from shell-permissions.ts and verifyShellPermissionParity.","status":"CLOSED"}
+{"schema":3,"ts":1798337210494,"firstTs":1797821592008,"updates":2,"kind":"failure","key":"gate-changed-related-run-saw-pre-task-10-owner-ask-globs","repo":"cbartens/bkit","bkit":{"version":"6.3.0"},"by":{"workflow":"build","step":"build-plan-tasks"},"references":["1358","1234"],"category":"testing","severity":"MEDIUM","summary":"Closed by #1358: owner-answer ask globs were removed.","description":"Obsolete after #1358 removed all owner-answer ask globs from Claude and OpenCode permissions.","status":"CLOSED"}
+{"schema":3,"ts":1798337210495,"firstTs":1797825689208,"updates":2,"kind":"failure","key":"shell-permission-parity-assumes-every-codex-prompt-rule-is-the-owner-answer","repo":"cbartens/bkit","bkit":{"version":"6.3.0"},"by":{"workflow":"build","step":"build-plan-tasks"},"references":["1358","1234"],"category":"testing","severity":"LOW","summary":"Closed by #1358: Codex prompt rules were removed from shell-permissions.ts.","description":"Obsolete after #1358 removed Codex owner-answer prompt rules and prompt-rule handling from verifyShellPermissionParity.","status":"CLOSED"}
diff --git a/docs/security.md b/docs/security.md
index cc8663a2e..1fe6d2976 100644
--- a/docs/security.md
+++ b/docs/security.md
@@ -19,7 +19,7 @@

<!-- prettier-ignore -->
 | Entry point | Data crossing the boundary | Receiving runtime and control |
 | --- | --- | --- |
 | Agent host | Tracker text, diffs, retrieved logs, web results and installed skills. | Workflows and specialist agents treat external content as evidence. See § Untrusted Content & Prompt Injection. |
-| CLI and project hooks | Command arguments, status logs, repository paths, subprocess output and edit requests. | The CLI validates its inputs. Host hooks inspect shell input before execution and sort each command into one of four tiers: hard deny, production (an ask only in a direct chat on a host that can prompt), refused once (the identical retry runs) and allowed. The owner-answer standard form is the second ask: `npx bkit decisions apply --by=owner <other flags>` on Codex and `"<BKIT>" decisions apply --by=owner <other flags>` on other hosts (`<BKIT>` is the resolved absolute bkit path), each with an optional `cd <dir> && ` prefix. On every host that runs bkit's shell hook, the guard refuses every other spelling with the retry command. Grok Build runs no such hook, so only its `ask` rows cover the owner answer there, and a program held in a variable (`"$BKIT"`) matches none of them. The standard form asks on every call on Claude Code, Cursor and Antigravity. Install writes four quoted-path ask patterns for each of Claude Code and OpenCode two `npx bkit` prompt rules for Codex (one per flag spelling, while the guard accepts only `--by=owner` first), two `policies` rows that keep OpenCode's `--auto` from approving the call, and eight `ask` rows for Grok Build in `.grok/config.toml`; a command that only quotes the phrase raises no prompt; in a bkit-manage run the guard refuses it on Codex unless the latest turn's `approvals_reviewer` is `user` and bkit's prompt rule is installed, and on OpenCode unless bkit's `policies` rows are in the project config, no other config the guard checks sets that policy or is unreadable, and no environment variable turns the project config off, and an owner answer chained with another guarded command is a hard deny on every host that runs the hook. Each retry goes to an owner-only log under the git common directory, never to a tracked file. Install also writes the hard-deny rows that each host's rule syntax can state into that host's own deny list (Claude Code, OpenCode, Codex and Cursor), so the host refuses them even when the hook is missing or has crashed; the hook covers the rest, and Antigravity relies on the hook alone (`.bkit/providers.md` § Guardrails). See § Input validation. |
+| CLI and project hooks | Command arguments, status logs, repository paths, subprocess output and edit requests. | The CLI validates its inputs. Host hooks inspect shell input before execution and sort each command into one of four tiers: hard deny, production (an ask only in a direct chat on a host that can prompt), refused once (the identical retry runs) and allowed. Each retry goes to an owner-only log under the git common directory, never to a tracked file. Install also writes the hard-deny rows that each host's rule syntax can state into that host's own deny list (Claude Code, OpenCode, Codex and Cursor), so the host refuses them even when the hook is missing or has crashed; the hook covers the rest, and Antigravity relies on the hook alone (`.bkit/providers.md` § Guardrails). See § Input validation. |
 | Cloud continuation | A GitHub event and files from the triggering commit. | The Actions router checks the originating repository, obtains its routing code and configuration from the trusted checkout and rechecks the issue label. See § CI Auto-Route Trust (bkit-cloud). |
 | External services | GitHub, Linear and Jira authorize tracker calls. Model providers and npm authorize agent runs and package publication. | Credentials belong to the calling process or job. See § Authentication and § Authorization. |
 
diff --git a/docs/testing.md b/docs/testing.md
index e9b8b5b04..22f0bc0ea 100644
--- a/docs/testing.md
+++ b/docs/testing.md
@@ -927,12 +927,12 @@ Tests that compare against text an older bkit shipped read it from `tests/fixtur
 | `.bkit/core/engine/commands/install/doctor.integration.test.ts` | Integration | `bkit doctor` exit 0 and Phase 1 and Phase 3 advisory replay. |
 | `.bkit/core/engine/audits/workflows/close-squash.integration.test.ts` | Integration | design / plan close `branches land` line run verbatim (local runtime) against a real remote + worktree: a conflict-dropped doc keeps `feat/{FID}` and leaves `dev` unmoved; another session's uncommitted edit, staged doc, local-only `dev` commit or other checked-out branch never blocks the close and is left as it was (local `dev` fast-forwards only when it can); clean close lands the branch copy, then deletes the branch. The `bkit-build.md` held close, run verbatim: origin refs unchanged, branch and worktree kept, lock released; the rows, summary and worktree-only roadmap row recorded. |
 | `.bkit/core/engine/commands/install/uninstall.test.ts` | Unit | `runUninstall` orchestrator — format-aware decision matrix (fully-managed / markered-text / byte-equal-text), dry-run, idempotency, `--nuke`; `docs/*.md` block strip (managed marker included, consumer content kept) and `docs/templates/bkit-*.md` deletion on a full uninstall only; a managed `.bkit/lite.md` block stripped with the consumer section kept; a `core` uninstall keeps `.bkit/templates/` and the payload links in a linked worktree of a scratch package root and deletes them in an ordinary consumer folder, and `syncTemplateCopies` and uninstall both leave `.bkit/templates/` unchanged in that worktree. |
-| `.bkit/core/engine/commands/install/uninstall.integration.test.ts` | Integration | Round-trip byte-identity vs `tests/fixtures/heavy-customised-consumer/`; OpenCode uninstall zero-footprint (P4.T7); a real install, reinstall and uninstall keep a hand-added grant equal to a derived one and remove the grants bkit added. Uninstall removes only bkit's rows from `.grok/config.toml`, deletes the file when nothing else is left, and names rows it cannot remove. |
+| `.bkit/core/engine/commands/install/uninstall.integration.test.ts` | Integration | Round-trip byte-identity vs `tests/fixtures/heavy-customised-consumer/`; OpenCode uninstall zero-footprint (P4.T7); a real install, reinstall and uninstall keep a hand-added grant equal to a derived one and remove the grants bkit added. |
 | `.bkit/core/engine/install/manifest.test.ts` | Unit | Per-module install-write manifest assertions. |
 | `.bkit/core/engine/install/write.integration.test.ts` | Integration | Consumer key survival through `writeTier2JsonContained` (inline consumer settings, cursor v1 schema); OpenCode reconverge. |
 | `.bkit/core/engine/install/write.test.ts` (`mergeManagedJson`) | Unit | List merge in a drifted managed JSON file: plain-value lists keep the template's entries in template order then consumer-only entries; hook-group lists replace a consumer group that holds a hook `command` the template group holds and keep every other consumer group; a consumer hook inside a bkit group survives; a second merge is a no-op; `pruneMovedBkitHooks` strips moved `bkit-*` entries from old events before `deepContains` and during merge while preserving sibling consumer hooks. Retired Antigravity hook drivers (`RETIRED_DRIVER_HASHES`, `EDITED_DRIVER_FIXES`) replace unedited stale `bkit-gateguard.cjs`, `bkit-guardrails.cjs`, `bkit-readguard.cjs` and `bkit-rules.cjs` drivers and warn on edited copies. Retired settings entries (`RETIRED_SETTINGS_ENTRIES`): the exact entry is removed with the person's entries untouched; a look-alike is kept and reported once against the closest retired entry, warned about only without an advisory list, and the warning never calls it an edited copy; a contained template writes the pruned document in the file's own order; a real run prints each removed entry once, even when the file holds it twice, then the personal and the team route to keep it once per file, worded as a grant bkit would remove on a dry run, and a grant a derived wildcard covers is named as covered by it (would be covered, on a dry run) with no route; a dry run with an advisory list pushes one advisory to run `bkit upgrade`; every list entry has a `docs/migrations.md` row naming its source tags, and no list value is in the shipped `.bkit/shared/.claude/settings.json` at its path; a deny rule named by an injected retired list is not removed and throws (`does not remove a deny rule named by an injected retired list`). OpenCode map-key rows: a retired key with the retired value is removed, a key holding an object or another value is kept (an `edited` finding for a string value), a member or key the rendered template ships is skipped, and an injected map-key or non-bkit hook-command row throws. Hook-command rows (an injected `hook: true` row): the command is stripped from its group beside the person's hook, an emptied group is dropped, a command the template still runs under that event stays, and the report names it by event with no grant-keeping advice. A second file's entries, or a moved `bkit-*` hook, join the one `retired-settings-entry` advisory, and a real run names a moved hook with its old and new events. In `writeTier2JsonContained — retired settings entries`, `a moved bkit hook command holding a line break is named on one line in the advisory and the removed line` and `a consumer hooks event key holding a line break is named on one line in the advisory and the removed line` cover a person's hook command or `hooks` event key holding a line break, and `a moved bkit hook command holding a Unicode line separator is named on one line in the advisory and the removed line` covers U+2028, U+2029 and the C1 control codes (U+0080 to U+009F). |
 | `.bkit/core/engine/install/modules/claude.integration.test.ts` (retired settings entries) | Integration | A dry run over a `.claude/settings.json` holding a retired grant records the file as drift and pushes one `retired-settings-entry` advisory naming it; a clean file records neither; a look-alike gets no advisory; an exact retired tool grant a person added is removed while the derived allow equal to a retired value keeps its place in the list and is not reported as removed; a retired value the `mcp-servers` block derives is kept and records no drift on the next dry run (`keeps a retired value the mcp-servers block derives and records no drift on the next dry run`). |
-| `.bkit/core/engine/commands/install/upgrade.test.ts` and `.bkit/core/engine/commands/install/upgrade.integration.test.ts` | Unit and Integration | Diff engine, drift detection, `--auto-apply` semantics. Managed-version marker guard: every non-JSON, non-template file a real full install writes carries the marker and equals `listStampedFiles`; a version bump restamps every marker with no conflict and `bkit check` is then clean. A 5.1.0 Antigravity `hooks.json` (fixture `tests/fixtures/antigravity-5.1.0/hooks.json`) upgrades onto the shipped matchers (guardrails on `view_file\|read_file\|run_command`), retires stale Antigravity hook drivers (`bkit-readguard.cjs`, `bkit-rules.cjs`) and prunes moved `PreToolUse` `bkit-rules.cjs` registrations. The self-bump starts `PACKAGE_RUNNER` (stub on `PATH`) for `add -D` and the re-exec. An upgrade from a 5.2.4 `.bkit/lite.md` retires the managed block and keeps the consumer section. An upgrade over a settings file holding a retired grant removes it, keeps the person's entries and names each removed entry; over a contained settings file it removes the retired entry and keeps key and entry order; a dry run names each entry it would remove and leaves the file as it was. An install over a retired grant says it removed it. Two OpenCode providers name each retired key once on a dry run; five installed hosts (Claude, Cursor, Codex, Antigravity, OpenCode) give one `retired-settings-entry` advisory naming every file holding a retired entry, an upgrade removes and names each (the moved Antigravity hook included) and a second check is clean; an in-process upgrade strips a registered hook-command row, drops the emptied group and keeps the person's hook. A look-alike is printed once by one upgrade run, and never by `bkit check` (which exits 0), `bkit install` or `.bkit/advisories.md`. Check reports a missing OpenCode owner-answer policy, and upgrade puts bkit's rows after the consumer's; upgrade replaces a stale Grok ask row, keeps the consumer's rows and names the rows of a file it cannot merge. |
+| `.bkit/core/engine/commands/install/upgrade.test.ts` and `.bkit/core/engine/commands/install/upgrade.integration.test.ts` | Unit and Integration | Diff engine, drift detection, `--auto-apply` semantics. Managed-version marker guard: every non-JSON, non-template file a real full install writes carries the marker and equals `listStampedFiles`; a version bump restamps every marker with no conflict and `bkit check` is then clean. A 5.1.0 Antigravity `hooks.json` (fixture `tests/fixtures/antigravity-5.1.0/hooks.json`) upgrades onto the shipped matchers (guardrails on `view_file\|read_file\|run_command`), retires stale Antigravity hook drivers (`bkit-readguard.cjs`, `bkit-rules.cjs`) and prunes moved `PreToolUse` `bkit-rules.cjs` registrations. The self-bump starts `PACKAGE_RUNNER` (stub on `PATH`) for `add -D` and the re-exec. An upgrade from a 5.2.4 `.bkit/lite.md` retires the managed block and keeps the consumer section. An upgrade over a settings file holding a retired grant removes it, keeps the person's entries and names each removed entry; over a contained settings file it removes the retired entry and keeps key and entry order; a dry run names each entry it would remove and leaves the file as it was. An install over a retired grant says it removed it. Two OpenCode providers name each retired key once on a dry run; five installed hosts (Claude, Cursor, Codex, Antigravity, OpenCode) give one `retired-settings-entry` advisory naming every file holding a retired entry, an upgrade removes and names each (the moved Antigravity hook included) and a second check is clean; an in-process upgrade strips a registered hook-command row, drops the emptied group and keeps the person's hook. A look-alike is printed once by one upgrade run, and never by `bkit check` (which exits 0), `bkit install` or `.bkit/advisories.md`. |
 | `.bkit/core/engine/install/network-allowlist.test.ts` | Unit | `writeNetworkAllowlist`: writes `.bkit/allowlist.json` from the egress registry plus consumer `allowed-domains`, records `fingerprint` (Claude list) and `widenedFingerprint` (Cursor and Codex list, moving when `allowed-domains` changes), idempotent, dry-run records the same writeset, regenerates a hand edit whole; removes a `.cursor/allowlist.json` only when `.bkit/version` records it. |
 | `.bkit/core/engine/install/template-notes.test.ts` | Unit | `migrateTemplateNotes`: removes bkit's old `<!-- Note: … -->` line above `<!-- bkit:start -->` in installed `docs/templates/bkit-*.md` only when its text matches one of the 7 shipped wordings, table-driven over the exact wordings from history, and the hash set must equal `RETIRED_TEMPLATE_NOTE_HASHES`. Also covers CRLF on the lines above the block only, a leading byte-order mark kept, and a file with CRLF throughout, two start markers, or the note below the block left unchanged. Keeps the consumer's own lines and own note silently; keeps an edited bkit note and prints one line naming the file, once across a dry run and a real run, with `…` only when the line is cut. Skips a symlinked template, leaves a migrated file and the consumer's own templates untouched, ignores a missing folder, idempotent, dry-run records the same writeset. |
 | `.bkit/core/engine/install/context-ci-workflow.test.ts` | Unit | `scopeCiRunLookups`: scopes the shipped `context=ci` and `context=e2e` CI-run lookups below `<!-- bkit:end -->` to the configured workflow file, keeps CR line endings, idempotent. Leaves a lookup inside the managed block, one that already names a workflow and a file without `bkit:end` unchanged; leaves an edited lookup, or every lookup when the workflow name is not a plain file name, and lists it as unscoped. |
@@ -941,7 +941,7 @@ Tests that compare against text an older bkit shipped read it from `tests/fixtur
 | `.bkit/core/engine/audits/hooks/gateguard-opencode.test.ts` | Unit | OpenCode GateGuard plugin: subagents included, advisory / deny modes, dedup, docs/\*.md density advisory, managed-block boundary (no `export` inside the marker region), twin parity vs the Claude hook; preparing advice leaves warning state unchanged, absolute and relative spellings of a path share one identity per session and agent, `off` writes no state, shell advice stays advisory under `deny`, unavailable state falls back to the in-process set, and a server whose `process.cwd()` is outside the repository still skips the `tmp/` checklist and holds an outside-repo write once. |
 | `.bkit/core/engine/audits/hooks/gateguard-cursor.integration.test.ts` | Integration | Cursor GateGuard hook (`.cursor/hooks/bkit-gateguard.cjs`, spawned): advisory via `additional_context` on an allow, deny via `agent_message`, workspace-relative path resolution, `Delete` payloads, managed-block parity with the Claude twin; a shell target stays eligible after an edit reminder the host cannot confirm. |
 | `.bkit/core/engine/audits/hooks/gateguard-parity.integration.test.ts` | Integration | One GateGuard behaviour table asserted on all five hosts' generated hooks (template + `hooks/`, as install writes them) through per-host adapters — advisory content, docs density, dedup, modes, fail-open — plus the documented deviations; every host's block carries `gateguard-engine.js` verbatim. The shell corpus (exact targets, unknown-target notice, shared acknowledgement) runs through every shell adapter, OpenCode's included through a child-process runner that imports the rendered plugin and maps its first-call hold to `deny`, a fetch-plus-edit command that must carry the per-file checklist when it fits the host budget and otherwise the omission notice with the target left unacknowledged, and a serial cold-start case checks a maximum-input command (80 long multi-byte targets), the same command with a missing state folder (`unavailable-state`) and an edit run from a deleted working directory (`unavailable-cwd`) against min(1 second, a quarter of the host timeout) and the host's response budget. Scratch paths: an edit or create under the repo-root `tmp/` gets no advice on any host, `BKIT_GATEGUARD=deny` included, and a shell write there gets none on the five shell hosts, while `src/tmp/` still does; a write in a system temp folder is refused once, then runs with no checklist, and any other outside-repo retry carries the checklist. Fixture output proves emission only; whether a live model receives the advice before the pending edit stays unverified on every host. |
-| `.bkit/core/engine/audits/hooks/guardrails-antigravity.integration.test.ts` | Integration | Antigravity guardrails hook on the host's live-verified `{ toolCall, conversationId }` / `{ decision, reason }` contract: deny tier every time, the owner answer → `force_ask` on every call, advisory tiers deny once then allow the identical retry through a lock-serialized atomic bounded (<= 32) SHA-256 digest array (parallel retry isolation, lock-break timeout, corrupt-file recovery, deduplicated GateGuard retry cleanup), other tools allowed, fail-open; `.bkit/allowlist.json` found from the plugin dir (payload `workspacePaths`, or the walk up to `.git`). `view_file` and `read_file` secret reads: `*.pem` / `*.p12` / `id_rsa` deny every time, `.env` / `.bkit/.env` / `.env.*` ask, ordinary files and `.env.example` allow; shipped `hooks.json` registers guardrails on `view_file\|read_file\|run_command`. Shell edits: `node dist/cli.js --version` and `python3 tools/gen.py` are not held, a stronger deny or ask decision is never downgraded by edit advice, an allowed fetch plus an edit emits both notices, multi-replace targets get the shared advice, and a target stays eligible when the retry transport cannot deliver it. |
+| `.bkit/core/engine/audits/hooks/guardrails-antigravity.integration.test.ts` | Integration | Antigravity guardrails hook on the host's live-verified `{ toolCall, conversationId }` / `{ decision, reason }` contract: deny tier every time, advisory tiers deny once then allow the identical retry through a lock-serialized atomic bounded (<= 32) SHA-256 digest array (parallel retry isolation, lock-break timeout, corrupt-file recovery, deduplicated GateGuard retry cleanup), other tools allowed, fail-open; `.bkit/allowlist.json` found from the plugin dir (payload `workspacePaths`, or the walk up to `.git`). `view_file` and `read_file` secret reads: `*.pem` / `*.p12` / `id_rsa` deny every time, `.env` / `.bkit/.env` / `.env.*` ask, ordinary files and `.env.example` allow; shipped `hooks.json` registers guardrails on `view_file\|read_file\|run_command`. Shell edits: `node dist/cli.js --version` and `python3 tools/gen.py` are not held, a stronger deny or ask decision is never downgraded by edit advice, an allowed fetch plus an edit emits both notices, multi-replace targets get the shared advice, and a target stays eligible when the retry transport cannot deliver it. |
 | `.bkit/core/engine/audits/hooks/antigravity-hook-commands.integration.test.ts` | Integration | Real `bkit install --antigravity` into a temp repo; runs the three shell commands from the installed `.agents/plugins/bkit/hooks.json` (GateGuard, guardrails, ReadGuard) via `sh -c` from the plugin folder and from the workspace root, and asserts each prints its hook's JSON `deny` (every command ends `\|\| true`, so only stdout proves the script ran); control with the hook scripts deleted prints nothing. |
 | `.bkit/core/engine/audits/hooks/claude-hook-commands.integration.test.ts` | Integration | Real `bkit install --claude` into a temp repo; runs the installed `.claude/settings.json` hook commands via `sh -c` from `src/` with `CLAUDE_PROJECT_DIR` set to the project root: guardrails asks on a `main` push, GateGuard gives its one-time new-file advisory, ReadGuard gives the repeat-read note on the identical second read, and preflight prints the rules-read advisory; every bkit hook command reaches its script through `"$CLAUDE_PROJECT_DIR"/.claude/hooks/`; control with the hook scripts deleted: the guarded commands (guardrails, GateGuard, ReadGuard, cloud-bootstrap) print nothing and exit 0. |
 | `.bkit/core/engine/audits/hooks/codex-hook-commands.integration.test.ts` | Integration | Real `bkit install --codex` into a temp repo whose path holds a space; runs the installed `.codex/hooks.json` commands via `sh -c`: from `src/` guardrails denies an always-denied command and SessionStart prints the rules-read advisory; outside a git repository, run from the project root, guardrails still finds its script; control with the hook scripts deleted: every command prints nothing and exits 0. |
@@ -955,7 +955,7 @@ Tests that compare against text an older bkit shipped read it from `tests/fixtur
 | `.bkit/core/engine/audits/repo/vitest-temp-folder-git-ceiling.integration.test.ts` | Integration | A nested Vitest run whose `TMPDIR` is inside a throwaway checkout: with `vitest.setup.ts`, git finds no repo from a plain temp folder and still finds a temp folder's own repo; a CONTROL without it finds the checkout. |
 | `.bkit/core/engine/audits/repo/bats-setup-suite.integration.test.ts` | Integration | `tests/shell/setup_suite.bash` under a linked worktree's `GIT_DIR`: clears every `GIT_*` variable, fails and undoes a test's identity or `core.bare` write; with `TMPDIR` inside a checkout, git finds no repo from a test's temp dir; a hanging bats test fails with `timeout after` under `CI=true`. |
 | `.bkit/core/engine/audits/hooks/guardrails-cursor.integration.test.ts` | Integration | Cursor destructive-op / secret-exposure hook (`.cursor/hooks/bkit-guardrails.cjs`, spawned): the tiers judge the commands that run, not quoted text (a quoted commit message, `echo`, `grep` and `gh` body allowed; a force push inside `$(…)`, `bash -c` (also `bash -c -- '…'`), `eval`, `env -S`, `find -exec`, `function f { …; }`, a heredoc fed to `bash`, literal `echo` / `printf` / `cat <<` text piped into a shell, an `echo` in `<(…)` given to `bash` or `source`, or behind `timeout` / `env -u` / `nice` / `setsid` refused; `echo … \| grep` and `echo … \| cat` allowed; a command over 256 KiB cut on a character boundary); `rm -rf` of a root or home (also `//`, `/.`, behind `doas` or `busybox`) refused and of a project path allowed, a world-writable `chmod -R` of `/` (`777`, `0777`, `a+rwx`), `sudo` and `doas` as program or wrapper, `BKIT_PUSH_FAST=1` refused once on every host, `bkit tests jump` (refused on Codex only), every `git reset`, `git stash` and non-denied `git push` asked on Cursor, `cat .env` and `cat < .env`; the deny part spliced once into the Claude, Codex, Cursor and Antigravity hooks; curl-wget host allowlist read from the parsed curl / wget words only (a URL in a quoted `echo` is not a fetch; one after `--` or behind `timeout` / `env -u` is), private-key and `.env` reads, managed-block boundary. Shell-edit advice from the known-writers table: each writer names its target (`perl -lpi` and `-0777pi` too), a variable target (also `find -exec sed -i … {} +`) warns without a name, `git -C sub apply` warns, `node` / `python3` script runs, `prettier --check` and `git checkout -b` are silent; the analysis bounds and the output budget; `guardrails-shell.js` is at most 1433 lines; live visibility on any host stays unverified. |
-| `.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts` | Integration | The five hosts' guardrails hooks as install renders them: `composeAdvice` gives Codex, Cursor and Antigravity one advice text for deny, ask, secret, fetch and edit apart from the host name, and a long fetch command is cut inside the 2000-byte budget; the Claude hook prints a deny JSON and exits 0 for an `env -u FOO` force push and no deny for a quoted one; the OpenCode plugin, run in process on 1.x and 2.0 payloads, throws for that force push, returns for `git status` and returns when it errors, reads the v2 `path` and v1 `filePath` keys of a `read` (`.env` held once, `*.pem` denied), resolves the repo allowlist and a linked-worktree `workdir` when `process.cwd()` is outside the repo, holds a first `sed -i` of an agent-read file once with the shell-edit notice, the per-file checklist and the retry line, runs the identical retry, and acknowledges the checklist a fetch-plus-edit hold showed; one command table gets the same refuse-or-allow verdict on all five hosts, with ask on Cursor and Antigravity, a first-call hold and an identical-retry pass on Codex for every `git reset`, `git stash` and non-denied `git push`, and the Codex-only `bkit tests jump` deny; private-key shell commands: Codex denies each command that prints a key's content or sends it off the machine (`git show`, `dd`, `openssl` encoders, `@file` uploads, `scp` to a host, globs that can match a key) and does not deny one that uses, writes, edits in place or names a key file, Cursor and Antigravity ask on every command that names a key file (`id_ed25519`, `*.key` and key globs included), and Claude Code and OpenCode allow; `classifyShell`, loaded from the rendered Cursor block, gives `deny` for `codex` and `secret` for `cursor` and `antigravity` from the host argument alone; an argv-array command (`["bash", "-lc", "git push -f origin dev"]`) is refused on Claude, Codex and Antigravity and a quoted array element is not; the managed-run owner-answer verdict matches each host and setting in the `.bkit/providers.md` § Guardrails verification record. No test starts a host session. |
+| `.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts` | Integration | The five hosts' guardrails hooks as install renders them: `composeAdvice` gives Codex, Cursor and Antigravity one advice text for deny, ask, secret, fetch and edit apart from the host name, and a long fetch command is cut inside the 2000-byte budget; the Claude hook prints a deny JSON and exits 0 for an `env -u FOO` force push and no deny for a quoted one; the OpenCode plugin, run in process on 1.x and 2.0 payloads, throws for that force push, returns for `git status` and returns when it errors, reads the v2 `path` and v1 `filePath` keys of a `read` (`.env` held once, `*.pem` denied), resolves the repo allowlist and a linked-worktree `workdir` when `process.cwd()` is outside the repo, holds a first `sed -i` of an agent-read file once with the shell-edit notice, the per-file checklist and the retry line, runs the identical retry, and acknowledges the checklist a fetch-plus-edit hold showed; one command table gets the same refuse-or-allow verdict on all five hosts, with ask on Cursor and Antigravity, a first-call hold and an identical-retry pass on Codex for every `git reset`, `git stash` and non-denied `git push`, and the Codex-only `bkit tests jump` deny; private-key shell commands: Codex denies each command that prints a key's content or sends it off the machine (`git show`, `dd`, `openssl` encoders, `@file` uploads, `scp` to a host, globs that can match a key) and does not deny one that uses, writes, edits in place or names a key file, Cursor and Antigravity ask on every command that names a key file (`id_ed25519`, `*.key` and key globs included), and Claude Code and OpenCode allow; `classifyShell`, loaded from the rendered Cursor block, gives `deny` for `codex` and `secret` for `cursor` and `antigravity` from the host argument alone; an argv-array command (`["bash", "-lc", "git push -f origin dev"]`) is refused on Claude, Codex and Antigravity and a quoted array element is not; every host hook runs `bkit decisions apply --by=owner` without a prompt while production verdicts stay unchanged. No test starts a host session. |
 | `.bkit/core/engine/install/modules/core.test.ts` (authoring pointers) | Unit | The shipped rules and every audit and plan template keep their authoring pointer in the editor note, apart from the filling-agent rules; no retired `lite.md` pointer remains. |
 | `.bkit/core/engine/install/modules/core.integration.test.ts` (shell advice) | Integration | Fresh install and upgrade of the shared hook behavior in a real temporary consumer: managed shell advice arrives, customised outer driver bytes and a custom Claude registration group are preserved, and `authoring.md` resolves locally. Upgrade from the shipped registrations (Claude, Cursor and Antigravity) is covered: the old shipped gateguard entries are replaced, not duplicated. |
 | `.bkit/core/engine/audits/hooks/preflight-sh.integration.test.ts` | Integration | Claude and Cursor `bkit-preflight.sh` as generated (spawned under bash): the rules-read advisory on an IDE session and merged with the tracker guard result in the one session-start document on a cloud session, missing key / issue hard-stops in each host's output shape, Cursor background-agent `BKIT_CLOUD_ALLOWLIST_FINGERPRINT` check against `.bkit/allowlist.json` `widenedFingerprint` (silent on match, warns once on unset/differing/malformed without blocking, skips when `widenedFingerprint` or `jq` is absent), the shared `preflight-tracker.sh` guard carried verbatim (GitHub, Linear by state category, Jira through `bkit issues fetch`, no-id sessions unguarded, a `GITHUB_ISSUE_ID` that is not digits stopped before any API call, an unknown `bkit.tracker.default` stopped naming the value and the valid names). |
@@ -970,8 +970,8 @@ Tests that compare against text an older bkit shipped read it from `tests/fixtur
 | `.bkit/core/engine/audits/repo/agent-text-ceiling.test.ts` | Unit | `scripts/gate/bkit-text-ceiling.mjs check` fails above the ceiling (naming total, ceiling, grown files and the update command), passes at it, fails below it (naming `lower`); `update` without a reason and `lower` when above refuse and leave the record unchanged (with `lower` naming the owner's approval and `update` without a ready-to-paste command); the first `update` leaves the record unchanged and prints the old ceiling, the signed change and the new ceiling on one aligned line per source plus the command with `--approved`, which then writes the record, and `update` refuses approved counts that are no longer current; `check` run through a symlinked script path (including with `--preserve-symlinks-main` as a flag or in `NODE_OPTIONS`) exits 1 above the ceiling; `update` with no total above its ceiling refuses (naming `lower` when a total is below) and, in a real temp git repo, names another worktree whose total is above its ceiling with a `cd` command; a missing or empty folder and an invalid-JSON record outside a merge fail with one line naming the record path read; in real temp git repos, `lower` settles a merge or rebase record conflict to the current total with the higher side's reason (ours on a tie) and leaves the record unstaged, applies the merge rule to a rebase that carries a raise above ours' ceiling, refuses (record bytes unchanged) a total above the merge rule, above the higher side when both sides raised, or above the smaller of ours and ours + theirs - base in a revert, cherry-pick, `git apply -3` or `git am -3`, and in a revert or `cherry-pick -n` while a rebase is paused, and refuses while a prompt file is unmerged, record in conflict or not; `lower` and `update` count the staged text (a staged new file and a file deleted on disk but still in the index count, an unstaged edit or new file does not and is named as not counted, a line-ending rule alone names nothing, a folder with files on disk and none staged is refused with the `git add` hint, a leaked `GIT_DIR` does not change which index is counted), `lower` names every counted staged change not yet committed and prints no such note when the index equals `HEAD`, so a record it writes passes `check` on a commit that carries those changes; `check` inside a git repo counts disk and fails below on an unstaged shrink; a record checked out from one side but still unmerged counts as a conflict; `check` and `update` on a conflicted record name `lower`; growth names only files that grew since the record's last commit, and falls back to the largest files when the record commit is a shallow-clone boundary; bkit's own folders sit at the committed ceilings. |
 | `.bkit/core/engine/audits/hooks/session-rules-advisory.integration.test.ts` | Integration | The rules-read advisory across JS/TS host hooks: the OpenCode plugin driven through both the 1.x `server()` and 2.0 `setup()` shapes (2.x compaction through the v2.6.5 `{ types }` event stream), Codex `bkit-rules.cjs` (`PreToolUse` `additionalContext` once per session), and Antigravity `bkit-rules.cjs` (`SessionStart` `injectSteps` once per conversation suppressing repeat / `PreToolUse`, plus `PreToolUse` deny-once fallback storing a one-way digest and never a raw command line) — unwritable state dir fallback, fail-open, no `AGENTS.md`; the shell and JS parts hold the byte-identical advisory string. |
 | `.bkit/core/engine/render/parts.test.ts` | Unit | `renderParts` part-line splicing (JS and shell markers, no nesting, missing part throws); the host hook templates splice parts only inside the managed block, every part is used by two or more hosts, and every generated hook passes `node --check` / `bash -n`. |
-| `.bkit/core/engine/install/modules/index.integration.test.ts` | Integration | One canonical permission-gate table asserted across Claude `settings.json`, OpenCode `opencode.json`, Cursor `bkit-guardrails.cjs` and Codex `bkit-guardrails.cjs` — same verdict for every destructive command on all four hosts, every `git reset`, `git stash` and non-denied `git push` asking (Codex: held once, the retry runs) while the force-push deny stays; secret reads asserted on Antigravity, Cursor and OpenCode `bkit-guardrails.cjs` (Codex has no file-read tool, so its reads are shell commands); Codex denies a shell command that prints or sends a private key's content (`it.each` over the exposing and the use-write-or-name commands) and keeps `.env` reads advisory. Plus shell-as-edit-channel advisories, curl / wget host matching, every hook finding `.bkit/allowlist.json` from payload dirs whatever its cwd, every reader host's install writing it (and moving a recorded `.cursor/allowlist.json`), and the documented per-host divergences. Codex install writes `.codex/rules/bkit.rules`, `bkit check` reports a hand edit as drift, and uninstall removes it while keeping another file in `.codex/rules/`. `bkit check` reports a missing Grok owner-answer ask row. |
-| `.bkit/core/engine/install/shell-permissions.test.ts` | Unit | The hard-deny rows rendered into each host's own deny list (Claude `permissions.deny`, OpenCode `permission.bash`, Codex `.codex/rules/bkit.rules` from `buildCodexRules`, Cursor `.cursor/cli.json` from `buildCursorShellDeny`) agree with `classifyShell` on every canonical command, with each host's hook-only gaps declared; `verifyShellPermissionParity` reports a row that is neither rendered nor on the host's hook-only list. Every Codex `match` example is denied by `classifyShell` and every `not_match` example is not; every Cursor entry denies its own sample under Cursor's matcher. No rendered row denies what the hook allows: `rm -rf` and `chmod -R 777` below the root or home folder, `git push origin HEAD`, `git stash list` and a commit whose quoted message ends in `-n` pass; the bare root and home forms and `git stash drop` / `clear` stay denied. The owner-answer rows merge into an existing `.grok/config.toml` and leave it byte-identical apart from them, and a file that cannot be edited safely stays unchanged. |
+| `.bkit/core/engine/install/modules/index.integration.test.ts` | Integration | One canonical permission-gate table asserted across Claude `settings.json`, OpenCode `opencode.json`, Cursor `bkit-guardrails.cjs` and Codex `bkit-guardrails.cjs` — same verdict for every destructive command on all four hosts, every `git reset`, `git stash` and non-denied `git push` asking (Codex: held once, the retry runs) while the force-push deny stays; secret reads asserted on Antigravity, Cursor and OpenCode `bkit-guardrails.cjs` (Codex has no file-read tool, so its reads are shell commands); Codex denies a shell command that prints or sends a private key's content (`it.each` over the exposing and the use-write-or-name commands) and keeps `.env` reads advisory. Plus shell-as-edit-channel advisories, curl / wget host matching, every hook finding `.bkit/allowlist.json` from payload dirs whatever its cwd, every reader host's install writing it (and moving a recorded `.cursor/allowlist.json`), and the documented per-host divergences. Codex install writes `.codex/rules/bkit.rules`, `bkit check` reports a hand edit as drift, and uninstall removes it while keeping another file in `.codex/rules/`. |
+| `.bkit/core/engine/install/shell-permissions.test.ts` | Unit | The hard-deny rows rendered into each host's own deny list (Claude `permissions.deny`, OpenCode `permission.bash`, Codex `.codex/rules/bkit.rules` from `buildCodexRules`, Cursor `.cursor/cli.json` from `buildCursorShellDeny`) agree with `classifyShell` on every canonical command, with each host's hook-only gaps declared; `verifyShellPermissionParity` reports a row that is neither rendered nor on the host's hook-only list. Every Codex `match` example is denied by `classifyShell` and every `not_match` example is not; every Cursor entry denies its own sample under Cursor's matcher. No rendered row denies what the hook allows: `rm -rf` and `chmod -R 777` below the root or home folder, `git push origin HEAD`, `git stash list` and a commit whose quoted message ends in `-n` pass; the bare root and home forms and `git stash drop` / `clear` stay denied. |
 | `.bkit/core/engine/commands/workflow/context.test.ts` | Unit | Untrusted-content fence: identical at every workflow write site, no second fence from shipped fetch blocks, `Context:` names untrusted `Read:` paths. |
 | `.bkit/core/engine/commands/conventions.test.ts` | Unit | `bkit <noun> <verb>` conventions over `commands/registry.ts`: kebab nouns / verbs / flags, camelCase output keys, own exit codes in 3-79, every exit code a source can return (its `EXIT_*` constants and exit-code maps) listed in some verb's `--help` table, every exported command present in `COMMANDS`, every source in `commands/{workflow,ci,setup}/` tested and writing only via `ctx.log` / `ctx.emit`, every `shared/*.ts` tested; checker negative controls (including a help check that fails). |
 | `commands/lib.test.ts` | Unit (boundary: real temp git repo + linked worktree) | Flag parsing and usage errors (a literal `{UPPER}` placeholder in any flag or positional value refused, exit 2), the `invocation-context/` folder is `0700` whether created or found, dispatch and classic-verb collision (`bkit status`), help rendering, exit-code mapping, UTC month, skip-CI tokens, repo root from a worktree, `status.jsonl` location per workflow kind, the active run a call is journaled under (`--fid` never matches another feature's run, and finds its own run from an earlier month); the tests-lock status file (`readLockStatus`, `classifyLockOutcome`): a give-up or refusal is read from the file and the exit code alone, a reworded script sentence changes nothing, and an absent, empty or other-lock file reads as a gate result. |
@@ -1088,7 +1088,7 @@ const violations = runGrader({ parentSha, phase: "ship", gitAdapter: realGitAdap
 | OpenCode reconverge on upgrade | `.bkit/core/engine/install/write.integration.test.ts` | consumer keys in `opencode.json` survive; bkit keys reconverged |
 | OpenCode retired keys | `.bkit/core/engine/install/modules/opencode.integration.test.ts` (`reconcileOpencodeJson — retired entries reporting`) | a dry run with an advisory list records one `retired-settings-entry` advisory naming each retired key; a real run names each removed key; a key held with another value is kept with one warning; `a clean opencode.json records no retired-settings-entry advisory` covers a clean file; `a contained opencode.json still loses its retired key and keeps key order` (in `reconcileOpencodeJson — retired permission.bash keys`) covers a contained file; in `reconcileOpencodeJson — retired entries reporting`, `a failed opencode.json write prints no removed line and leaves the retired key in the file` covers a write that fails, and `a permission.webfetch map the run replaces with the shipped value gets no is-kept warning` covers a replaced map |
 | GateGuard OpenCode plugin | `.bkit/core/engine/audits/hooks/gateguard-opencode.test.ts` | Advisories cover subagents, deduplication, docs density, the managed-block boundary and `process.cwd()` outside the repo. Each plugin instance retains its directory and protected-file denials when another project loads. |
-| Guardrails OpenCode plugin | `.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts`, `.bkit/core/engine/install/modules/opencode.integration.test.ts` | The plugin throws for a deny-tier command and returns for a safe command or an internal error. Tests cover the v2 `path` read key, the plugin location fallback, separate project allowlists and directory overrides. A shell edit gets one hold with the notice and per-file checklist, then the identical retry runs. Install writes, lists and removes `bkit-guardrails.js`. Install writes the owner-answer `policies` rows, replaces stale ones and keeps consumer policies, and uninstall removes only bkit's. |
+| Guardrails OpenCode plugin | `.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts`, `.bkit/core/engine/install/modules/opencode.integration.test.ts` | The plugin throws for a deny-tier command and returns for a safe command or an internal error. Tests cover the v2 `path` read key, the plugin location fallback, separate project allowlists and directory overrides. A shell edit gets one hold with the notice and per-file checklist, then the identical retry runs. Install writes, lists and removes `bkit-guardrails.js`. Install writes no owner-answer `policies` rows and keeps consumer policies. |
 | GateGuard markered-text | `.bkit/core/engine/install/modules/claude.integration.test.ts`, `.bkit/core/engine/commands/install/upgrade.test.ts`, `.bkit/core/engine/commands/install/upgrade.integration.test.ts` | install and upgrade engines: fresh install writes the slash-comment block, a marker-less consumer file gets the block appended, upgrade round-trip refreshes the block while preserving consumer content outside it |
 | no generated shell fetch allows | `.bkit/core/engine/install/modules/opencode.integration.test.ts` | install writes no `curl *{domain}*` / `wget *{domain}*` allows; consumer `allowed-domains` reach only the fetch tool (`webfetch`, decision 551) |
 | legacy substring fetch grants detector | `.bkit/core/engine/checks/before/files.test.ts` | `opencode-substring-fetch-grants` lists each substring `curl` / `wget` allow with its removal action; grants are reported, never rewritten |
