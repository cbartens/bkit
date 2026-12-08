diff --git a/.agents/plugins/bkit/hooks/bkit-guardrails.cjs b/.agents/plugins/bkit/hooks/bkit-guardrails.cjs
index 086c3a635..ef66557ea 100644
--- a/.agents/plugins/bkit/hooks/bkit-guardrails.cjs
+++ b/.agents/plugins/bkit/hooks/bkit-guardrails.cjs
@@ -1770,6 +1770,7 @@ const GIT_GLOBAL_VALUE_OPTS = new Set([
   "--namespace",
   "--config-env",
   "--super-prefix",
+  "--attr-source",
 ]);
 
 /**
diff --git a/.bkit/core/engine/audits/hooks/guardrails-cursor.integration.test.ts b/.bkit/core/engine/audits/hooks/guardrails-cursor.integration.test.ts
index b617596ca..690ca19d1 100644
--- a/.bkit/core/engine/audits/hooks/guardrails-cursor.integration.test.ts
+++ b/.bkit/core/engine/audits/hooks/guardrails-cursor.integration.test.ts
@@ -165,6 +165,22 @@ describe("cursor guardrails.cjs — shell", () => {
   ])("allows `%s` (%s)", (command) => {
     expect(run({ command }).permission).toBe("allow");
   });
+
+  it("blocks force-push and asks on git reset, git stash and git push after space-separated --attr-source", () => {
+    expect(run({ command: "git --attr-source HEAD push --force origin dev" }).permission).toBe(
+      "deny",
+    );
+    for (const command of [
+      "git --attr-source HEAD push origin dev",
+      "git --attr-source HEAD reset --soft HEAD~1",
+      "git --attr-source HEAD stash list",
+    ]) {
+      expect({ command, permission: run({ command }).permission }).toEqual({
+        command,
+        permission: "ask",
+      });
+    }
+  });
 });
 
 // The Codex and Antigravity hooks rendered beside the Cursor one: the Codex-only deny keys on
diff --git a/.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts b/.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts
index 5900bc35c..10f0df6d2 100644
--- a/.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts
+++ b/.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts
@@ -417,6 +417,11 @@ describe("guardrails verdict parity — all five hosts", () => {
       });
     }
   });
+
+  it("env-wrapped git --attr-source force-push stays denied on all five hooks", async () => {
+    const command = "env -u FOO git --attr-source HEAD push --force origin dev";
+    expect(await verdictByHost(command)).toEqual(ALL("deny"));
+  });
 });
 
 describe("private-key shell reads — Codex denies a content read, Cursor and Antigravity ask", () => {
diff --git a/.bkit/core/hooks/guardrails-deny.js b/.bkit/core/hooks/guardrails-deny.js
index 4d9b48195..e7a33ea0f 100644
--- a/.bkit/core/hooks/guardrails-deny.js
+++ b/.bkit/core/hooks/guardrails-deny.js
@@ -16,6 +16,7 @@ const GIT_GLOBAL_VALUE_OPTS = new Set([
   "--namespace",
   "--config-env",
   "--super-prefix",
+  "--attr-source",
 ]);
 
 /**
diff --git a/.bkit/version b/.bkit/version
index 58d895997..fc2bbb61a 100644
--- a/.bkit/version
+++ b/.bkit/version
@@ -215,12 +215,12 @@
     ".bkit/README.md": "d2877766eb1978622a516248122c9f61aa78d76e631df71180cfa0b480a038e8",
     ".cursor/rules/bkit-rules.mdc": "36782c0c77a3eabb5a89b82804465d9960ecc7bc4962531fdef9f5c5be07e84d",
     ".claude/hooks/bkit-gateguard.cjs": "6ecf14b308f8c439cf9ade5f4ba08effe0c50c5eea344049030fbbf3eb64a03c",
-    ".claude/hooks/bkit-guardrails.cjs": "b4a64e07e4245b2f2eaf7d49de7fd1c4d46d12cabed555b2dd4dcd92edc5cad3",
+    ".claude/hooks/bkit-guardrails.cjs": "10c4846c75af8c8fa34c7359084c64c4d907873fb60a1f9797d62fb8bafa4225",
     ".claude/hooks/bkit-preflight.sh": "3347527f69881e3bf1c81f4be890d8562c077479d9027af9acbe0a0c773680b3",
     ".codex/hooks/bkit-gateguard.cjs": "8cf046abc590712786b31c017cc577ec92a06e74ee6fa982694e0a1bcdbec9a6",
-    ".codex/hooks/bkit-guardrails.cjs": "137d4e95bd0b1d6f30c1cdeb19230ecbb5e3dd988438b0ea298d025189cc1632",
+    ".codex/hooks/bkit-guardrails.cjs": "1ff0d1eaee44b4285d18525881aafd3bd0d6468348bb4934836cb166c29d6252",
     ".cursor/hooks/bkit-gateguard.cjs": "ee6cf0a4fbbc76b26d70938f87de6f56c4c4ecdc6021677e99e29b3cc3eeb510",
-    ".cursor/hooks/bkit-guardrails.cjs": "628f7cc7294340897531e3613ec94ffb16120e89e6193077f2731549655f23df",
+    ".cursor/hooks/bkit-guardrails.cjs": "ed49accd4e66b436c02504de419c1f3f3a1a7f3235f38dfa1599a7f933c361df",
     ".cursor/hooks/bkit-preflight.sh": "916b5375555f15a1efde85e51247bf959c4867a0b6ea2ebf5d2452c0fcdcc729",
     ".opencode/plugin/bkit-gateguard.js": "48e5272fd71394e0f5f0cc3af2b3096416574d2ec6a0a352c82c2a19fc0093bd",
     ".bkit/LICENSE.md": "0f5bd484047aa5f52e72294e8bde1df900e4b4a71dba2e82866e766d17db1522",
@@ -260,7 +260,7 @@
     ".cursor/agents/bkit-build-plan-tasks.md": "fa62780c18ff965c131a514c8c150b051544f4a2907b361d6b42e28ad9e8e6df",
     ".opencode/agents/bkit-build-plan-tasks.md": "7622948e049fe15531a392efbc02b96c6ce5a26e5548f723f3cd08c31a1f9bd7",
     ".codex/agents/bkit-build-plan-tasks.toml": "508d44bf961d91bf99118fb8dccf35a6442b85a67c9f5547d2ad0d634305b1f4",
-    ".opencode/plugin/bkit-guardrails.js": "803676c335d9ef161fa97f6f2a149e7e2593e1fe8724e087ff74f0912062a0e0"
+    ".opencode/plugin/bkit-guardrails.js": "57e43afe06b2425316fd69edb6e27675d7027c4d5fcfe9e9b0efbaf7ea7af04d"
   },
   "claudeAllowDerived": [
     "WebFetch(domain:12factor.net)",
diff --git a/.claude/hooks/bkit-guardrails.cjs b/.claude/hooks/bkit-guardrails.cjs
index 4f5ed176c..00c432a80 100644
--- a/.claude/hooks/bkit-guardrails.cjs
+++ b/.claude/hooks/bkit-guardrails.cjs
@@ -1768,6 +1768,7 @@ const GIT_GLOBAL_VALUE_OPTS = new Set([
   "--namespace",
   "--config-env",
   "--super-prefix",
+  "--attr-source",
 ]);
 
 /**
diff --git a/.codex/hooks/bkit-guardrails.cjs b/.codex/hooks/bkit-guardrails.cjs
index f16e593d9..c19a64d8e 100644
--- a/.codex/hooks/bkit-guardrails.cjs
+++ b/.codex/hooks/bkit-guardrails.cjs
@@ -1769,6 +1769,7 @@ const GIT_GLOBAL_VALUE_OPTS = new Set([
   "--namespace",
   "--config-env",
   "--super-prefix",
+  "--attr-source",
 ]);
 
 /**
diff --git a/.cursor/hooks/bkit-guardrails.cjs b/.cursor/hooks/bkit-guardrails.cjs
index 38e6d33b7..ae059be01 100644
--- a/.cursor/hooks/bkit-guardrails.cjs
+++ b/.cursor/hooks/bkit-guardrails.cjs
@@ -1759,6 +1759,7 @@ const GIT_GLOBAL_VALUE_OPTS = new Set([
   "--namespace",
   "--config-env",
   "--super-prefix",
+  "--attr-source",
 ]);
 
 /**
diff --git a/.opencode/plugin/bkit-guardrails.js b/.opencode/plugin/bkit-guardrails.js
index 44e1dbee8..686b6e68e 100644
--- a/.opencode/plugin/bkit-guardrails.js
+++ b/.opencode/plugin/bkit-guardrails.js
@@ -1759,6 +1759,7 @@ const GIT_GLOBAL_VALUE_OPTS = new Set([
   "--namespace",
   "--config-env",
   "--super-prefix",
+  "--attr-source",
 ]);
 
 /**
diff --git a/docs/deferrals.jsonl b/docs/deferrals.jsonl
index 8551984d4..45df896a1 100644
--- a/docs/deferrals.jsonl
+++ b/docs/deferrals.jsonl
@@ -513,3 +513,5 @@
 {"schema":3,"ts":1796137305049,"firstTs":1796137305049,"updates":1,"kind":"deferral","key":"1019-git-rules-shell-challenge-low-bkit-shared-opencode-opencode-json-31","repo":"cbartens/bkit","bkit":{"version":"6.2.0"},"by":{"workflow":"build","step":"build-challenge"},"references":["1019-git-rules-shell"],"type":"issue","category":"correctness","severity":"LOW","reason":"low-severity","summary":"OpenCode `git {reset,stash,push}*` and `git -* {reset,stash,push}*` globs omit word boundaries and false-prompt on harmless `git -C` / `git --no-pager` commands and custom subcommands","description":"LOW build challenge finding at .bkit/shared/.opencode/opencode.json:31: OpenCode `git {reset,stash,push}*` and `git -* {reset,stash,push}*` globs omit word boundaries and false-prompt on harmless `git -C` / `git --no-pager` commands and custom subcommands. Done when: `.bkit/shared/.opencode/opencode.json` (and mirrors / `.bkit/instructions.md`) replaces the six suffix-wildcard keys (`\"git reset*\"`, `\"git -* reset*\"`, `\"git stash*\"`, `\"git -* stash*\"`, `\"git push*\"`, `\"git -* push*\"`) with exact and space-delimited pairs (`\"git reset\"` / `\"git reset *\"`, `\"git -* reset\"` / `\"git -* reset *\"`, and the same for `stash` and `push`), matching Claude's boundary rules so `git -C repo add push.ts`, `git -C repo branch -d reset-fix`, `git --no-pager log --grep=\"git push\"`, and `git push-custom origin dev` stay `\"allow\"` while bare and argument-carrying `reset`, `stash`, and `push` forms still ask","source":".bkit/shared/.opencode/opencode.json:31","status":"OPEN"}
 {"schema":3,"ts":1796137305050,"firstTs":1796137305050,"updates":1,"kind":"deferral","key":"1019-git-rules-shell-challenge-low-bkit-core-engine-install-write-ts-895","repo":"cbartens/bkit","bkit":{"version":"6.2.0"},"by":{"workflow":"build","step":"build-challenge"},"references":["1019-git-rules-shell"],"type":"issue","category":"correctness","severity":"LOW","reason":"low-severity","summary":"`EDITED_DRIVER_FIXES` for Codex only matches double-quoted `\"hold\"`, warning forever on edited drivers that handle `'hold'` with single quotes","description":"LOW build challenge finding at .bkit/core/engine/install/write.ts:895: `EDITED_DRIVER_FIXES` for Codex only matches double-quoted `\"hold\"`, warning forever on edited drivers that handle `'hold'` with single quotes. Done when: `EDITED_DRIVER_FIXES[\".codex/hooks/bkit-guardrails.cjs\"].isStale` in `.bkit/core/engine/install/write.ts` (and rebuilt `dist/install/write.js`) matches both double-quoted and single-quoted `hold` (`!/[\"']hold[\"']/.test(driver)`), so an edited Codex driver checking `result.verdict === 'hold'` is kept without a false stale-driver warning while an unedited or stale driver without `hold` handling still warns","source":".bkit/core/engine/install/write.ts:895","status":"OPEN"}
 {"schema":3,"ts":1796137305051,"firstTs":1796137305051,"updates":1,"kind":"deferral","key":"1019-git-rules-shell-challenge-low-bkit-core-engine-install-write-ts-528","repo":"cbartens/bkit","bkit":{"version":"6.2.0"},"by":{"workflow":"build","step":"build-challenge"},"references":["1019-git-rules-shell"],"type":"issue","category":"correctness","severity":"LOW","reason":"low-severity","summary":"`retiredStem` leaves `)` attached on `Bash(git push --force-with-lease:*)`, so `findRetiredSettingsEntries` silently misses edited look-alikes during `bkit upgrade`","description":"LOW build challenge finding at .bkit/core/engine/install/write.ts:528: `retiredStem` leaves `)` attached on `Bash(git push --force-with-lease:*)`, so `findRetiredSettingsEntries` silently misses edited look-alikes during `bkit upgrade`. Done when: `retiredStem` in `.bkit/core/engine/install/write.ts` (and rebuilt `dist/install/write.js`) strips `(?::\\*|\\*)\\)$` as well as a trailing `*` (`entry.value.replace(/(?::\\*|\\*)\\)$|\\*$/, \"\")`), so `findRetiredSettingsEntries` reports edited variants such as `Bash(git push --force-with-lease origin:*)` and `Bash(git push --force-with-leaseX:*)` in `edited` without removing them or false-matching unrelated `Bash(...)` entries","source":".bkit/core/engine/install/write.ts:528","status":"OPEN"}
+{"schema":3,"ts":1796168992226,"firstTs":1796168992226,"updates":1,"kind":"deferral","key":"1019-git-rules-shell-challenge-low-bkit-core-codex-hooks-bkit-guardrails-cjs-86","repo":"cbartens/bkit","bkit":{"version":"6.2.0"},"by":{"workflow":"build","step":"build-challenge"},"references":["1019-git-rules-shell"],"type":"issue","category":"correctness","severity":"LOW","reason":"low-severity","summary":"Codex hold-once retry key collapses omitted or relative `cwd` across repos and holds non-canonical same-directory retries twice","description":"LOW build challenge finding at .bkit/core/.codex/hooks/bkit-guardrails.cjs:86: Codex hold-once retry key collapses omitted or relative `cwd` across repos and holds non-canonical same-directory retries twice. Done when: `decideShell` in `.bkit/core/.codex/hooks/bkit-guardrails.cjs` (and its `.codex/hooks/bkit-guardrails.cjs` mirror) normalizes the working directory with `path.resolve(ctx && typeof ctx.cwd === \"string\" && ctx.cwd ? ctx.cwd : process.cwd())` (matching `newEvidence` in `.bkit/core/hooks/guardrails-shell.js:340` and `normalizeIdentity` in `.bkit/core/hooks/gateguard-engine.js:167`) before building the `adviseOnceDelivery` signature, so omitted `payload.cwd` and relative `cwd: \".\"` isolate holds by each process's actual directory and a trailing-slash or `/./` retry in the same directory passes on the second call per `.bkit/core/.bkit/providers.md` § Permissions / auto-approve and `docs/decisions.jsonl` (`guardrail-tiers-parsed-on-script-hosts-globs-on-permission-tables`)","source":".bkit/core/.codex/hooks/bkit-guardrails.cjs:86","status":"OPEN"}
+{"schema":3,"ts":1796168992229,"firstTs":1796168992229,"updates":1,"kind":"deferral","key":"1019-git-rules-shell-challenge-low-bkit-core-engine-install-modules-index-integration-test-ts-843","repo":"cbartens/bkit","bkit":{"version":"6.2.0"},"by":{"workflow":"build","step":"build-challenge"},"references":["1019-git-rules-shell"],"type":"issue","category":"correctness","severity":"LOW","reason":"low-severity","summary":"`codexVerdict` in `index.integration.test.ts` omits `TMPDIR` isolation, permanently leaking ~49 orphaned `codex-ask` retry files per run into the real per-user OS temp directory","description":"LOW build challenge finding at .bkit/core/engine/install/modules/index.integration.test.ts:843: `codexVerdict` in `index.integration.test.ts` omits `TMPDIR` isolation, permanently leaking ~49 orphaned `codex-ask` retry files per run into the real per-user OS temp directory. Done when: `codexVerdict` in `.bkit/core/engine/install/modules/index.integration.test.ts` passes `env: { ...process.env, TMPDIR: ..., TMP: ..., TEMP: ... }` pointing to a subdirectory under `GENERATED` (cleaned up by the existing `afterAll`), matching `guardrails-parity.integration.test.ts:65`, so running the permissions-parity suite leaves zero `codex-ask.perm-parity-codex-*.json` files in `os.tmpdir()/bkit-antigravity-retry-<uid>/` (which has no TTL per `.bkit/core/hooks/antigravity-hook.js:289-291`)","source":".bkit/core/engine/install/modules/index.integration.test.ts:843","status":"OPEN"}
