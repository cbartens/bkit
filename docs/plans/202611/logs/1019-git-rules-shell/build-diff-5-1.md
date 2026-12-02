diff --git a/.bkit/core/.codex/hooks/bkit-guardrails.cjs b/.bkit/core/.codex/hooks/bkit-guardrails.cjs
index 3b5b918ef..e7fa6dd0c 100644
--- a/.bkit/core/.codex/hooks/bkit-guardrails.cjs
+++ b/.bkit/core/.codex/hooks/bkit-guardrails.cjs
@@ -79,10 +79,12 @@ function decideShell(cmd, ctx, session) {
   const advice = composeAdvice(v, "codex", ADVICE_BUDGETS.codex, { command: c, ctx, session });
   acknowledgeSelected(advice.selected);
   if (v.tier === "deny") return deny(advice.text);
-  // Codex cannot prompt: the ask tier is held once (the identical retry passes); the secret
-  // and other advisory tiers are context the model reads while the command runs.
+  // Codex cannot prompt: the ask tier is held once (the identical retry in the same cwd
+  // passes); the secret and other advisory tiers are context the model reads while the
+  // command runs.
   if (v.tier === "ask") {
-    const held = adviseOnceDelivery("codex-ask", session, `${v.tier}:${c}`, advice.text);
+    const signature = JSON.stringify([v.tier, ctx && ctx.cwd ? ctx.cwd : "", c]);
+    const held = adviseOnceDelivery("codex-ask", session, signature, advice.text);
     return held.delivered ? hold(held.decision.reason) : allow();
   }
   return ask(advice.text);
diff --git a/.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts b/.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts
index ef389c624..5900bc35c 100644
--- a/.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts
+++ b/.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts
@@ -631,6 +631,53 @@ describe("guardrails ask tier on Codex — held once, then the identical retry p
       expect(r.reason).toBeUndefined();
     }
   });
+
+  function codexCallIn(
+    cwd: string,
+    command: string,
+  ): { decision?: string; reason?: string; raw: string } {
+    const res = spawnSync("node", [CODEX], {
+      cwd,
+      env: { ...process.env, TMPDIR: stateDir, TMP: stateDir, TEMP: stateDir },
+      input: JSON.stringify({
+        tool_name: "Bash",
+        tool_input: { command },
+        cwd,
+        session_id: session,
+      }),
+      encoding: "utf-8",
+      timeout: 20_000,
+    });
+    const raw = res.stdout.trim();
+    const env = JSON.parse(raw || "{}") as {
+      hookSpecificOutput?: {
+        permissionDecision?: string;
+        permissionDecisionReason?: string;
+      };
+    };
+    return {
+      decision: env.hookSpecificOutput?.permissionDecision,
+      reason: env.hookSpecificOutput?.permissionDecisionReason,
+      raw,
+    };
+  }
+
+  it("holding an ask-tier command in one cwd does not let the first call in another cwd pass on Codex", () => {
+    const dirA = path.join(stateDir, "repo-a");
+    const dirB = path.join(stateDir, "repo-b");
+    fs.mkdirSync(dirA, { recursive: true });
+    fs.mkdirSync(dirB, { recursive: true });
+
+    const firstA = codexCallIn(dirA, "git reset --hard");
+    expect(firstA.decision).toBe("deny");
+    expect(firstA.reason).toContain("Repeat the same call to proceed.");
+
+    const firstB = codexCallIn(dirB, "git reset --hard");
+    expect(firstB.decision).toBe("deny");
+    expect(firstB.reason).toContain("Repeat the same call to proceed.");
+
+    expect(codexCallIn(dirB, "git reset --hard").raw).toBe("");
+  });
 });
 
 type Classify = (command: string, host: string, ctx: unknown) => { tier: string } | null;
diff --git a/.bkit/core/engine/install/modules/opencode.integration.test.ts b/.bkit/core/engine/install/modules/opencode.integration.test.ts
index aff74d78f..ae07b6fa2 100644
--- a/.bkit/core/engine/install/modules/opencode.integration.test.ts
+++ b/.bkit/core/engine/install/modules/opencode.integration.test.ts
@@ -564,7 +564,10 @@ describe("renderOpencodeJson — opencode custom-provider format", () => {
     const parsed = JSON.parse(renderOpencodeJson(TEMPLATE, "github", "openrouter"));
     expect(pushVerdicts(parsed.permission.bash)).toEqual(PUSH_VERDICTS);
     const keys = Object.keys(parsed.permission.bash);
-    expect(keys.at(-1)).toBe("git push --force-with-lease*");
+    expect(keys.indexOf("git push --force-with-lease*")).toBe(keys.indexOf("git push -f*") + 1);
+    expect(keys.indexOf("git push --force-with-lease*")).toBeLessThan(
+      keys.indexOf("git push --force *"),
+    );
     expect(parsed.permission.bash["git push*"]).toBe("ask");
     expect(keys.indexOf("git push*")).toBeLessThan(keys.indexOf("git push --force*"));
   });
@@ -603,14 +606,61 @@ describe("renderOpencodeJson — opencode custom-provider format", () => {
     expect(bash["git push --force-with-lease*"]).toBe("ask");
     expect(bash["my-own-tool*"]).toBe("ask");
     expect(pushVerdicts(bash)).toEqual(PUSH_VERDICTS);
-    // The template's key order wins, so the consumer-only key lands after the lease row and
-    // cannot reorder it: the lease row is still after every force deny row.
+    // The template's key order wins, keeping the lease row immediately after "git push -f*"
+    // and ahead of the anywhere-force deny rows so combined force flags stay denied.
     const keys = Object.keys(bash);
-    expect(keys.indexOf("git push --force-with-lease*")).toBeGreaterThan(
+    expect(keys.indexOf("git push --force-with-lease*")).toBe(keys.indexOf("git push -f*") + 1);
+    expect(keys.indexOf("git push --force-with-lease*")).toBeLessThan(
       keys.indexOf("git push * --force"),
     );
   });
 
+  it("force-push flags combined with --force-with-lease stay denied in permission.bash", () => {
+    const combinedForceCommands = [
+      "git push --force-with-lease --force origin main",
+      "git push --force-with-lease -f origin main",
+      "git push --force-with-lease origin +main",
+      "git push --force-with-lease -vf origin main",
+      "git push --force-with-lease origin dev --force",
+    ];
+
+    const rendered = JSON.parse(renderOpencodeJson(TEMPLATE, "github", "openrouter"));
+    const renderedBash = rendered.permission.bash as Record<string, string>;
+    for (const cmd of combinedForceCommands) {
+      expect(lastMatch(renderedBash, cmd), `rendered: ${cmd}`).toBe("deny");
+    }
+
+    const DST = path.join(".opencode", "opencode.json");
+    fs.mkdirSync(".opencode", { recursive: true });
+    fs.writeFileSync(
+      DST,
+      JSON.stringify({
+        permission: {
+          bash: {
+            "git push --force*": "deny",
+            "git push -f*": "deny",
+            "git push --force-with-lease*": "allow",
+            "git push --force *": "deny",
+            "git push * --force": "deny",
+            "my-own-tool*": "ask",
+          },
+        },
+      }),
+      "utf-8",
+    );
+    reconcileOpencodeJson(
+      renderOpencodeJson(TEMPLATE, "github", "openrouter"),
+      DST,
+      false,
+      makeWriteSet(),
+    );
+    const merged = JSON.parse(fs.readFileSync(DST, "utf-8"));
+    const mergedBash = merged.permission.bash as Record<string, string>;
+    for (const cmd of combinedForceCommands) {
+      expect(lastMatch(mergedBash, cmd), `merged: ${cmd}`).toBe("deny");
+    }
+  });
+
   // The other direction: the Claude side is never weaker than opencode.
   //
   // curl / wget are the documented exemption — see the KNOWN DIVERGENCE block in
diff --git a/.bkit/friction.jsonl b/.bkit/friction.jsonl
index 630399b10..b781e0304 100644
--- a/.bkit/friction.jsonl
+++ b/.bkit/friction.jsonl
@@ -364,3 +364,4 @@
 {"schema":3,"ts":1796040079723,"kind":"friction","key":"owner-pause/build.decision","repo":"cbartens/bkit","bkit":{"version":"6.2.0"},"by":{"workflow":"build","step":"owner-pause"},"category":"human-confirm","scope":"bkit-repo","severity":"LOW","summary":"build paused for the owner at build.decision","description":"The build workflow stopped and asked the owner (`owner-pause` at build.decision).","source":"orchestrator","status":"OPEN","run":{"parentSha":"1f40a58cce0ee871dd4265ed0c615173053f6a19"},"recurrenceCount":1}
 {"schema":3,"ts":1796112892182,"kind":"friction","key":"steps-finish-generate/build-plan-gaps-remediate-holistic","repo":"cbartens/bkit","bkit":{"version":"6.2.0"},"by":{"workflow":"build","step":"build-plan-gaps-remediate-holistic"},"category":"agent-rework","scope":"bkit-repo","severity":"LOW","summary":"bkit:generate failed at a code step's finish","description":"`bkit steps finish` ran the repo's `bkit:generate` for build-plan-gaps-remediate-holistic and it exited 1; the step landed and the generated output may be stale.","source":"orchestrator","status":"OPEN","run":{"parentSha":"3baa012d6760e41f2d7d1edff77f0aa989f2675a"},"recurrenceCount":1}
 {"schema":3,"ts":1796133194207,"kind":"friction","key":"steps-finish/build-plan-gaps-remediate","repo":"cbartens/bkit","bkit":{"version":"6.1.1"},"by":{"workflow":"build","step":"build-plan-gaps-remediate"},"category":"agent-rework","scope":"bkit-repo","severity":"LOW","summary":"a code step edited a planned test case","description":"`bkit steps finish` refused build-plan-gaps-remediate with exit 11: `.bkit/core/engine/audits/hooks/gateguard-opencode.test.ts` \"acknowledges only complete selected blocks on verified routes\", `.bkit/core/engine/audits/hooks/gateguard-opencode.test.ts` \"reserves notices inside conservative host budgets\" changed after the group's red; the step reruns.","source":"orchestrator","status":"OPEN","run":{"parentSha":"efc2e5a5eaf9dac459eebceed27d170bd50f5066"},"recurrenceCount":13,"lastConfirmed":1796133194207}
+{"schema":3,"ts":1796163265749,"kind":"friction","key":"steps-finish/build-plan-tasks","repo":"cbartens/bkit","bkit":{"version":"6.0.0"},"by":{"workflow":"build","step":"build-plan-tasks"},"category":"agent-rework","scope":"bkit-repo","severity":"LOW","summary":"a code step edited a planned test case","description":"`bkit steps finish` refused build-plan-tasks with exit 11: `.bkit/core/engine/commands/workflow/tracker.test.ts` \"edits by verified comment id through each existing transport\", `.bkit/core/engine/commands/workflow/tracker.test.ts` \"seals unavailable or unstable representation evidence\", `.bkit/core/engine/commands/workflow/tracker.test.ts` \"uses accepted final preflight eligibility without provider atomicity\", `.bkit/core/engine/commands/workflow/tracker.test.ts` \"refuses aggregation with an unverified provider budget\" changed after the group's red; the step reruns.","source":"orchestrator","status":"OPEN","run":{"parentSha":"5834934f4a050b24979f75e161c9017d284733a2"},"recurrenceCount":10,"lastConfirmed":1796163265749}
diff --git a/.bkit/instructions.md b/.bkit/instructions.md
index 849c01a02..4338bf446 100644
--- a/.bkit/instructions.md
+++ b/.bkit/instructions.md
@@ -9879,6 +9879,7 @@ WebSearch
     "rm -fr ${HOME}/*": "deny",
     "git push --force*": "deny",
     "git push -f*": "deny",
+    "git push --force-with-lease*": "ask",
     "git * --no-verify": "ask",
     "git * --no-verify *": "ask",
     "git commit -n*": "ask",
@@ -9910,8 +9911,7 @@ WebSearch
     "git -* push* -6f*": "deny",
     "*bkit*tests jump*": "ask",
     "*cli.js tests jump*": "ask",
-    "*cli.ts tests jump*": "ask",
-    "git push --force-with-lease*": "ask"
+    "*cli.ts tests jump*": "ask"
   }
 }
 ```
diff --git a/.bkit/shared/.opencode/opencode.json b/.bkit/shared/.opencode/opencode.json
index d1370d264..ac07f82a5 100644
--- a/.bkit/shared/.opencode/opencode.json
+++ b/.bkit/shared/.opencode/opencode.json
@@ -73,6 +73,7 @@
       "rm -fr ${HOME}/*": "deny",
       "git push --force*": "deny",
       "git push -f*": "deny",
+      "git push --force-with-lease*": "ask",
       "git * --no-verify": "ask",
       "git * --no-verify *": "ask",
       "git commit -n*": "ask",
@@ -104,8 +105,7 @@
       "git -* push* -6f*": "deny",
       "*bkit*tests jump*": "ask",
       "*cli.js tests jump*": "ask",
-      "*cli.ts tests jump*": "ask",
-      "git push --force-with-lease*": "ask"
+      "*cli.ts tests jump*": "ask"
     }
   },
   "mcp": {
diff --git a/.bkit/version b/.bkit/version
index ce108787f..9b7b2ec07 100644
--- a/.bkit/version
+++ b/.bkit/version
@@ -10,7 +10,7 @@
     ".gitignore": "2a7c4b102d37db5adcd723327c84f03484965b4af2f87c20f7a96f1810b0d3e1",
     ".mcp.json": "65b29f1bb28dd6296d1dc8ea34aca4826d9ca072d7cef9d2971a7045280505d9",
     ".bkit/.env.example": "6bf0e90fae894711f951811a122424eb8eaec00bcc0c0bfdafcc2750927b4daf",
-    ".opencode/opencode.json": "668c237bc1592870844f6a4948da998396c2eca1650912d454bdea5b6d7cd971",
+    ".opencode/opencode.json": "1db959f61ce486a24e9d58b9c048deae759fa245fb166263f4ec3dd2e8e8794d",
     ".claude/commands/bkit-auto.md": "f18c08ed463252cb0e48e58e35b50b424f4d8a3f4db6dc7f069e326b8ea813af",
     ".claude/commands/bkit-build.md": "77d2607e9587a09e119c83529de9d43fdaf19d447328373af0e7c0d1376248e1",
     ".claude/commands/bkit-debug.md": "eac76c654393ae0f9ced5780cb99bb938713aaf61e03c4b23e75edf1db15edf4",
@@ -218,7 +218,7 @@
     ".claude/hooks/bkit-guardrails.cjs": "b4a64e07e4245b2f2eaf7d49de7fd1c4d46d12cabed555b2dd4dcd92edc5cad3",
     ".claude/hooks/bkit-preflight.sh": "3347527f69881e3bf1c81f4be890d8562c077479d9027af9acbe0a0c773680b3",
     ".codex/hooks/bkit-gateguard.cjs": "8cf046abc590712786b31c017cc577ec92a06e74ee6fa982694e0a1bcdbec9a6",
-    ".codex/hooks/bkit-guardrails.cjs": "d19966686bd6721486659908d04084eed5b81c79383e34adc48ee9672d645ce3",
+    ".codex/hooks/bkit-guardrails.cjs": "137d4e95bd0b1d6f30c1cdeb19230ecbb5e3dd988438b0ea298d025189cc1632",
     ".cursor/hooks/bkit-gateguard.cjs": "ee6cf0a4fbbc76b26d70938f87de6f56c4c4ecdc6021677e99e29b3cc3eeb510",
     ".cursor/hooks/bkit-guardrails.cjs": "628f7cc7294340897531e3613ec94ffb16120e89e6193077f2731549655f23df",
     ".cursor/hooks/bkit-preflight.sh": "916b5375555f15a1efde85e51247bf959c4867a0b6ea2ebf5d2452c0fcdcc729",
diff --git a/.codex/hooks/bkit-guardrails.cjs b/.codex/hooks/bkit-guardrails.cjs
index d10fafb7c..f16e593d9 100644
--- a/.codex/hooks/bkit-guardrails.cjs
+++ b/.codex/hooks/bkit-guardrails.cjs
@@ -2630,10 +2630,12 @@ function decideShell(cmd, ctx, session) {
   const advice = composeAdvice(v, "codex", ADVICE_BUDGETS.codex, { command: c, ctx, session });
   acknowledgeSelected(advice.selected);
   if (v.tier === "deny") return deny(advice.text);
-  // Codex cannot prompt: the ask tier is held once (the identical retry passes); the secret
-  // and other advisory tiers are context the model reads while the command runs.
+  // Codex cannot prompt: the ask tier is held once (the identical retry in the same cwd
+  // passes); the secret and other advisory tiers are context the model reads while the
+  // command runs.
   if (v.tier === "ask") {
-    const held = adviseOnceDelivery("codex-ask", session, `${v.tier}:${c}`, advice.text);
+    const signature = JSON.stringify([v.tier, ctx && ctx.cwd ? ctx.cwd : "", c]);
+    const held = adviseOnceDelivery("codex-ask", session, signature, advice.text);
     return held.delivered ? hold(held.decision.reason) : allow();
   }
   return ask(advice.text);
diff --git a/.opencode/opencode.json b/.opencode/opencode.json
index 474da3ecf..21b483b58 100644
--- a/.opencode/opencode.json
+++ b/.opencode/opencode.json
@@ -154,6 +154,7 @@
       "rm -fr ${HOME}/*": "deny",
       "git push --force*": "deny",
       "git push -f*": "deny",
+      "git push --force-with-lease*": "ask",
       "git * --no-verify": "ask",
       "git * --no-verify *": "ask",
       "git commit -n*": "ask",
@@ -185,8 +186,7 @@
       "git -* push* -6f*": "deny",
       "*bkit*tests jump*": "ask",
       "*cli.js tests jump*": "ask",
-      "*cli.ts tests jump*": "ask",
-      "git push --force-with-lease*": "ask"
+      "*cli.ts tests jump*": "ask"
     },
     "github_*": "allow",
     "serena_*": "allow"
diff --git a/docs/deferrals.jsonl b/docs/deferrals.jsonl
index d72e038bf..8551984d4 100644
--- a/docs/deferrals.jsonl
+++ b/docs/deferrals.jsonl
@@ -510,3 +510,6 @@
 {"schema":3,"ts":1796119943702,"firstTs":1796119943702,"updates":1,"kind":"deferral","key":"927-mutation-testing-for-always-existed-code","repo":"cbartens/bkit","bkit":{"version":"6.2.0"},"by":{"workflow":"plan","step":"plan-generate","subagent":"bkit-plan-generate","modelSource":"unavailable"},"references":["927-build-debug-prove","#927 § Constraints and non-goals","https://github.com/cbartens/bkit/issues/927"],"type":"feature","category":"testing","severity":"LOW","reason":"scope-declared","summary":"Proving a passing planned test by mutating or breaking current code on purpose when the guarded behaviour has always existed and has no pre-code commit","description":"Issue #927 § Constraints and non-goals and the owner's 2026-11-12 decision explicitly exclude breaking code on purpose (even in a throwaway checkout) to prove a test whose behaviour has always existed; those tests have no older commit to check against and remain owner questions at Build Step 15.","remediation":"Keep always-existed guard tests with no pre-code commit on the Step 15 UNPROVEN owner confirmation path unless a future mutation-testing design is explicitly requested.","source":"docs/plans/202612/logs/927-build-debug-prove/plan-input-1.md:41","status":"OPEN"}
 {"schema":3,"ts":1796127385242,"firstTs":1796127385242,"updates":1,"kind":"deferral","key":"927-debug-engine-runner-for-normal-reproductions","repo":"cbartens/bkit","bkit":{"version":"6.2.0"},"by":{"workflow":"plan","step":"plan-apply-review","subagent":"bkit-plan-update","model":"gemini-4-carbon"},"references":["927-build-debug-prove","https://github.com/cbartens/bkit/issues/927","docs/plans/202612/logs/927-build-debug-prove/plan-v2-reviewed.md"],"type":"feature","category":"testing","severity":"LOW","reason":"own-cycle","summary":"Moving normal failing Debug reproductions under an engine single-file JUnit test runner instead of the declared gate run","description":"Normal failing Debug reproductions span end-to-end, shell and soak suites as well as repositories that do not declare bkit:test:file, whereas older-commit proof runs single-file JUnit assertions; unifying normal Debug reproductions under an engine runner is plan-sized because it requires a tier-aware reproduction runner contract across unit, integration, shell, end-to-end and soak suites without breaking repositories lacking bkit:test:file.","remediation":"Keep normal failing Debug reproductions on the declared gate run while bkit tests prove verifies already-fixed candidates; design a multi-tier engine reproduction runner in a dedicated cycle if unified Debug red recording is later needed.","source":"docs/plans/202612/logs/927-build-debug-prove/plan-review-1.md:28","status":"OPEN"}
 {"schema":3,"ts":1796127385243,"firstTs":1796127385243,"updates":1,"kind":"deferral","key":"927-auto-copy-sibling-test-helpers-to-parent-worktree","repo":"cbartens/bkit","bkit":{"version":"6.2.0"},"by":{"workflow":"plan","step":"plan-apply-review","subagent":"bkit-plan-update","model":"gemini-4-carbon"},"references":["927-build-debug-prove","https://github.com/cbartens/bkit/issues/927","docs/plans/202612/logs/927-build-debug-prove/plan-v2-reviewed.md"],"type":"feature","category":"testing","severity":"LOW","reason":"own-cycle","summary":"Automatically discovering and copying newly created sibling test-helper files alongside named test files into a parent commit's throwaway worktree","description":"proveAtParent copies only the named test files into the parent commit's throwaway checkout, and missing newly created helper files cleanly fail to load and fall back without false proof; automatic helper discovery is plan-sized because it requires either stack-agnostic import-graph resolution across languages or a new plan and brief manifest contract that distinguishes test-only helpers from branch production modules.","remediation":"Keep passing tests self-contained or rely on the load-error fallback when a new helper file did not exist at the parent commit; design explicit helper-file manifest or import-resolution support in its own cycle if multi-file test fixtures become common.","source":"docs/plans/202612/logs/927-build-debug-prove/plan-review-1.md:29","status":"OPEN"}
+{"schema":3,"ts":1796137305049,"firstTs":1796137305049,"updates":1,"kind":"deferral","key":"1019-git-rules-shell-challenge-low-bkit-shared-opencode-opencode-json-31","repo":"cbartens/bkit","bkit":{"version":"6.2.0"},"by":{"workflow":"build","step":"build-challenge"},"references":["1019-git-rules-shell"],"type":"issue","category":"correctness","severity":"LOW","reason":"low-severity","summary":"OpenCode `git {reset,stash,push}*` and `git -* {reset,stash,push}*` globs omit word boundaries and false-prompt on harmless `git -C` / `git --no-pager` commands and custom subcommands","description":"LOW build challenge finding at .bkit/shared/.opencode/opencode.json:31: OpenCode `git {reset,stash,push}*` and `git -* {reset,stash,push}*` globs omit word boundaries and false-prompt on harmless `git -C` / `git --no-pager` commands and custom subcommands. Done when: `.bkit/shared/.opencode/opencode.json` (and mirrors / `.bkit/instructions.md`) replaces the six suffix-wildcard keys (`\"git reset*\"`, `\"git -* reset*\"`, `\"git stash*\"`, `\"git -* stash*\"`, `\"git push*\"`, `\"git -* push*\"`) with exact and space-delimited pairs (`\"git reset\"` / `\"git reset *\"`, `\"git -* reset\"` / `\"git -* reset *\"`, and the same for `stash` and `push`), matching Claude's boundary rules so `git -C repo add push.ts`, `git -C repo branch -d reset-fix`, `git --no-pager log --grep=\"git push\"`, and `git push-custom origin dev` stay `\"allow\"` while bare and argument-carrying `reset`, `stash`, and `push` forms still ask","source":".bkit/shared/.opencode/opencode.json:31","status":"OPEN"}
+{"schema":3,"ts":1796137305050,"firstTs":1796137305050,"updates":1,"kind":"deferral","key":"1019-git-rules-shell-challenge-low-bkit-core-engine-install-write-ts-895","repo":"cbartens/bkit","bkit":{"version":"6.2.0"},"by":{"workflow":"build","step":"build-challenge"},"references":["1019-git-rules-shell"],"type":"issue","category":"correctness","severity":"LOW","reason":"low-severity","summary":"`EDITED_DRIVER_FIXES` for Codex only matches double-quoted `\"hold\"`, warning forever on edited drivers that handle `'hold'` with single quotes","description":"LOW build challenge finding at .bkit/core/engine/install/write.ts:895: `EDITED_DRIVER_FIXES` for Codex only matches double-quoted `\"hold\"`, warning forever on edited drivers that handle `'hold'` with single quotes. Done when: `EDITED_DRIVER_FIXES[\".codex/hooks/bkit-guardrails.cjs\"].isStale` in `.bkit/core/engine/install/write.ts` (and rebuilt `dist/install/write.js`) matches both double-quoted and single-quoted `hold` (`!/[\"']hold[\"']/.test(driver)`), so an edited Codex driver checking `result.verdict === 'hold'` is kept without a false stale-driver warning while an unedited or stale driver without `hold` handling still warns","source":".bkit/core/engine/install/write.ts:895","status":"OPEN"}
+{"schema":3,"ts":1796137305051,"firstTs":1796137305051,"updates":1,"kind":"deferral","key":"1019-git-rules-shell-challenge-low-bkit-core-engine-install-write-ts-528","repo":"cbartens/bkit","bkit":{"version":"6.2.0"},"by":{"workflow":"build","step":"build-challenge"},"references":["1019-git-rules-shell"],"type":"issue","category":"correctness","severity":"LOW","reason":"low-severity","summary":"`retiredStem` leaves `)` attached on `Bash(git push --force-with-lease:*)`, so `findRetiredSettingsEntries` silently misses edited look-alikes during `bkit upgrade`","description":"LOW build challenge finding at .bkit/core/engine/install/write.ts:528: `retiredStem` leaves `)` attached on `Bash(git push --force-with-lease:*)`, so `findRetiredSettingsEntries` silently misses edited look-alikes during `bkit upgrade`. Done when: `retiredStem` in `.bkit/core/engine/install/write.ts` (and rebuilt `dist/install/write.js`) strips `(?::\\*|\\*)\\)$` as well as a trailing `*` (`entry.value.replace(/(?::\\*|\\*)\\)$|\\*$/, \"\")`), so `findRetiredSettingsEntries` reports edited variants such as `Bash(git push --force-with-lease origin:*)` and `Bash(git push --force-with-leaseX:*)` in `edited` without removing them or false-matching unrelated `Bash(...)` entries","source":".bkit/core/engine/install/write.ts:528","status":"OPEN"}
