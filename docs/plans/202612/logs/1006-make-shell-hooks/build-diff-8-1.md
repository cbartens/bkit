diff --git a/.agents/plugins/bkit/hooks/bkit-guardrails.cjs b/.agents/plugins/bkit/hooks/bkit-guardrails.cjs
index b1b09aeec..eeb9855d4 100644
--- a/.agents/plugins/bkit/hooks/bkit-guardrails.cjs
+++ b/.agents/plugins/bkit/hooks/bkit-guardrails.cjs
@@ -1085,16 +1085,7 @@ const VALUE_OPTIONS = {
   tail: ["cn", ["--bytes", "--lines"]],
   scp: ["cFiJloPS", []],
   rsync: ["e", ["--rsh"]],
-  xargs: [
-    "InPLsdEaJ",
-    [
-      "--max-args",
-      "--max-procs",
-      "--max-chars",
-      "--delimiter",
-      "--arg-file",
-    ],
-  ],
+  xargs: ["InPLsdEaJ", ["--max-args", "--max-procs", "--max-chars", "--delimiter", "--arg-file"]],
   sudo: [
     "ughpCDRTUrt",
     [
@@ -1112,18 +1103,13 @@ const VALUE_OPTIONS = {
   ],
   doas: ["uC", []],
   nice: ["n", ["--adjustment"]],
-  env: [
-    "uCS",
-    [
-      "--unset",
-      "--chdir",
-      "--split-string",
-      "--argv0",
-    ],
-  ],
+  env: ["uCS", ["--unset", "--chdir", "--split-string", "--argv0"]],
   timeout: ["ks", ["--kill-after", "--signal"]],
   exec: ["a", []],
   stdbuf: ["ioe", ["--input", "--output", "--error"]],
+  pnpm: ["CF", ["--dir", "--filter", "--workspace-concurrency"]],
+  npm: ["C", ["--prefix", "--workspace", "--userconfig"]],
+  bun: ["", ["--cwd", "--config"]],
 };
 VALUE_OPTIONS.egrep = VALUE_OPTIONS.fgrep = VALUE_OPTIONS.grep;
 
@@ -2408,7 +2394,7 @@ function gitAskRule(g) {
 
 /** Ask tier, non-git: what makes one parsed command destructive or privileged per `SHELL_ASK_TABLE`, else null. */
 function shellAskRule(c) {
-  const ops = operands(c.words.slice(1));
+  const ops = operands(c.words.slice(1), VALUE_OPTIONS[c.program]);
   for (const rule of SHELL_ASK_TABLE) {
     if (rule.kind === "priv") {
       for (const priv of rule.programs) {
diff --git a/.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts b/.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts
index 2544a3248..27aff60de 100644
--- a/.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts
+++ b/.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts
@@ -1021,6 +1021,12 @@ describe("guardrails round-2 wrapper, expansion, glob, and quoting parity — al
       ["sudo --user root git push --force origin main", ALL("deny")],
       ['eval -- "git push --force origin main"', ALL("deny")],
       ['eval -- "cat ~/.ssh/id_rsa"', secretKey],
+      ["env --block-signal git push --force origin main", ALL("deny")],
+      ["env --default-signal git push --force origin main", ALL("deny")],
+      ["env --ignore-signal git push --force origin main", ALL("deny")],
+      ["xargs --replace git push --force origin main", ALL("deny")],
+      ["xargs --eof git push --force origin main", ALL("deny")],
+      ["xargs --max-lines git push --force origin main", ALL("deny")],
     ];
     for (const [command, expected] of table) {
       expect({ command, verdicts: await verdictByHost(command) }).toEqual({
@@ -1108,4 +1114,20 @@ describe("guardrails round-2 wrapper, expansion, glob, and quoting parity — al
       });
     }
   });
+
+  it("package publish with leading pnpm, npm, or bun directory or filter flags returns ask across all five hosts", async () => {
+    const prompted: Hosts = ALL("ask");
+    const table: [string, Hosts][] = [
+      ["pnpm -C packages/pkg publish", prompted],
+      ["pnpm --filter @scope/pkg publish", prompted],
+      ["npm --prefix packages/pkg publish", prompted],
+      ["bun --cwd packages/pkg publish", prompted],
+    ];
+    for (const [command, expected] of table) {
+      expect({ command, verdicts: await verdictByHost(command) }).toEqual({
+        command,
+        verdicts: expected,
+      });
+    }
+  });
 });
diff --git a/.bkit/core/hooks/guardrails-cmd.js b/.bkit/core/hooks/guardrails-cmd.js
index c5595e724..11af038db 100644
--- a/.bkit/core/hooks/guardrails-cmd.js
+++ b/.bkit/core/hooks/guardrails-cmd.js
@@ -86,6 +86,9 @@ const VALUE_OPTIONS = {
   timeout: ["ks", ["--kill-after", "--signal"]],
   exec: ["a", []],
   stdbuf: ["ioe", ["--input", "--output", "--error"]],
+  pnpm: ["CF", ["--dir", "--filter", "--workspace-concurrency"]],
+  npm: ["C", ["--prefix", "--workspace", "--userconfig"]],
+  bun: ["", ["--cwd", "--config"]],
 };
 VALUE_OPTIONS.egrep = VALUE_OPTIONS.fgrep = VALUE_OPTIONS.grep;
 
diff --git a/.bkit/core/hooks/guardrails-tiers.js b/.bkit/core/hooks/guardrails-tiers.js
index ebc82bef9..b53016f28 100644
--- a/.bkit/core/hooks/guardrails-tiers.js
+++ b/.bkit/core/hooks/guardrails-tiers.js
@@ -179,7 +179,7 @@ function gitAskRule(g) {
 
 /** Ask tier, non-git: what makes one parsed command destructive or privileged per `SHELL_ASK_TABLE`, else null. */
 function shellAskRule(c) {
-  const ops = operands(c.words.slice(1));
+  const ops = operands(c.words.slice(1), VALUE_OPTIONS[c.program]);
   for (const rule of SHELL_ASK_TABLE) {
     if (rule.kind === "priv") {
       for (const priv of rule.programs) {
diff --git a/.bkit/friction.jsonl b/.bkit/friction.jsonl
index af6385a3d..4bce273ac 100644
--- a/.bkit/friction.jsonl
+++ b/.bkit/friction.jsonl
@@ -30,3 +30,4 @@
 {"schema":3,"ts":1796207307376,"kind":"friction","key":"steps-finish/build-plan-tasks","repo":"cbartens/bkit","bkit":{"version":"6.2.0"},"by":{"workflow":"build","step":"build-plan-tasks"},"category":"agent-rework","scope":"bkit-repo","severity":"LOW","summary":"a code step edited a planned test case","description":"`bkit steps finish` refused build-plan-tasks with exit 11: `.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts` \"all five installed hooks give one verdict for the same command table\", `.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts` \"path-qualified wrappers like /usr/bin/env do not bypass deny, ask, or Codex key-deny tiers\", `.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts` \"double-quoted bash -c scripts with variable expansions still enforce deny, ask, and secret tiers\" changed after the group's red; the step reruns.","source":"orchestrator","status":"OPEN","run":{"parentSha":"3b87aade46471361f4a852cf2950a05fcd4bc878"},"recurrenceCount":1}
 {"schema":3,"ts":1796251640865,"kind":"friction","key":"steps-finish/build-plan-gaps-remediate","repo":"cbartens/bkit","bkit":{"version":"6.2.0"},"by":{"workflow":"build","step":"build-plan-gaps-remediate"},"category":"agent-rework","scope":"bkit-repo","severity":"LOW","summary":"a code step edited a planned test case","description":"`bkit steps finish` refused build-plan-gaps-remediate with exit 11: `.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts` \"wrapper long options, env -S variants, bare env -, and eval -- enforce deny, ask, and private-key tiers across all five hosts\" changed after the group's red; the step reruns.","source":"orchestrator","status":"OPEN","run":{"parentSha":"674d55940ec3c21ee0ae0c1f68a5d050efaaef90"},"recurrenceCount":1}
 {"schema":3,"ts":1796251703479,"kind":"friction","key":"steps-finish/build-plan-gaps-remediate","repo":"cbartens/bkit","bkit":{"version":"6.2.0"},"by":{"workflow":"build","step":"build-plan-gaps-remediate"},"category":"agent-rework","scope":"bkit-repo","severity":"LOW","summary":"a code step edited a planned test case","description":"`bkit steps finish` refused build-plan-gaps-remediate with exit 11: `.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts` \"wrapper long options, env -S variants, bare env -, and eval -- enforce deny, ask, and private-key tiers across all five hosts\" changed after the group's red; the step reruns.","source":"orchestrator","status":"OPEN","run":{"parentSha":"674d55940ec3c21ee0ae0c1f68a5d050efaaef90"},"recurrenceCount":2,"lastConfirmed":1796251703479}
+{"schema":3,"ts":1796252161691,"kind":"friction","key":"owner-pause/build.decision","repo":"cbartens/bkit","bkit":{"version":"6.2.0"},"by":{"workflow":"build","step":"owner-pause"},"category":"human-confirm","scope":"bkit-repo","severity":"LOW","summary":"build paused for the owner at build.decision","description":"The build workflow stopped and asked the owner (`owner-pause` at build.decision).","source":"orchestrator","status":"OPEN","run":{"parentSha":"1f40a58cce0ee871dd4265ed0c615173053f6a19"},"recurrenceCount":4,"lastConfirmed":1796252161691}
diff --git a/.bkit/version b/.bkit/version
index ad723e44a..a2a959aca 100644
--- a/.bkit/version
+++ b/.bkit/version
@@ -215,12 +215,12 @@
     ".bkit/README.md": "d2877766eb1978622a516248122c9f61aa78d76e631df71180cfa0b480a038e8",
     ".cursor/rules/bkit-rules.mdc": "36782c0c77a3eabb5a89b82804465d9960ecc7bc4962531fdef9f5c5be07e84d",
     ".claude/hooks/bkit-gateguard.cjs": "fbb73972bc3bc51a9306f34cf09e7564570724e20a0be206730d3df9e2a31254",
-    ".claude/hooks/bkit-guardrails.cjs": "3bb35ed9188b91014e7349be01e121164cb4a997bd9eaf0ce7b999711781bf98",
+    ".claude/hooks/bkit-guardrails.cjs": "2fd82f4d622f254fb51e19c7d79ea5e3c0cebe7c22322dbfd41ce061acb61d2f",
     ".claude/hooks/bkit-preflight.sh": "3347527f69881e3bf1c81f4be890d8562c077479d9027af9acbe0a0c773680b3",
     ".codex/hooks/bkit-gateguard.cjs": "b9a8c9f4a267e25cbdec0d788a9cb8f1e72a9f0ef69bcac5de2c93ae052d62ec",
-    ".codex/hooks/bkit-guardrails.cjs": "f10efe5e9ab9fa053dea9e0388d97de9f50cb0333cdbcb50b8220099580fdd72",
+    ".codex/hooks/bkit-guardrails.cjs": "8f9b973e2b628adc52dec187022039da6cb8e2da98a770021da68abdf8f535ff",
     ".cursor/hooks/bkit-gateguard.cjs": "ec5ce733cf258dd9bad9bec2d4cbd3695fc9ae0dfb381d852272182412ac6bc7",
-    ".cursor/hooks/bkit-guardrails.cjs": "13331d77f491a96bff2102a9bf7bedb4096b85803a28b0d57f5c78964d5f48c6",
+    ".cursor/hooks/bkit-guardrails.cjs": "b08583aac40ac7147b3c86ef54efd9478334fe2e091e051401b6d9e5fc4138e8",
     ".cursor/hooks/bkit-preflight.sh": "916b5375555f15a1efde85e51247bf959c4867a0b6ea2ebf5d2452c0fcdcc729",
     ".opencode/plugin/bkit-gateguard.js": "879cc7680fd480f140d180c9152fd3bc283c901538aa9b8fe7a86d130fdb7129",
     ".bkit/LICENSE.md": "0f5bd484047aa5f52e72294e8bde1df900e4b4a71dba2e82866e766d17db1522",
@@ -260,7 +260,7 @@
     ".cursor/agents/bkit-build-plan-tasks.md": "c4a0b50f983105a6302fb9f9b75a7f69ae7c0654ee5775bf602dc596cfecc3b0",
     ".opencode/agents/bkit-build-plan-tasks.md": "7153cbef655b83c233f24f68980fdd51ec714dd5efe78c721a9f82a1b2f61a1e",
     ".codex/agents/bkit-build-plan-tasks.toml": "398143966eb76e73c23f1a274d0383733a197c60b9162bd142490a5041b67971",
-    ".opencode/plugin/bkit-guardrails.js": "5b96ab513d1d1b375b44e543b28511f00958e1ea4ed031e8db2ed33be1fe5a29"
+    ".opencode/plugin/bkit-guardrails.js": "8af035bd21315c4307e1e07833fae20c313d3bc2f7b7f63ba17a5ef9f1726aaf"
   },
   "claudeAllowDerived": [
     "WebFetch(domain:12factor.net)",
diff --git a/.claude/hooks/bkit-guardrails.cjs b/.claude/hooks/bkit-guardrails.cjs
index 4f2e473e4..e53df838d 100644
--- a/.claude/hooks/bkit-guardrails.cjs
+++ b/.claude/hooks/bkit-guardrails.cjs
@@ -1083,16 +1083,7 @@ const VALUE_OPTIONS = {
   tail: ["cn", ["--bytes", "--lines"]],
   scp: ["cFiJloPS", []],
   rsync: ["e", ["--rsh"]],
-  xargs: [
-    "InPLsdEaJ",
-    [
-      "--max-args",
-      "--max-procs",
-      "--max-chars",
-      "--delimiter",
-      "--arg-file",
-    ],
-  ],
+  xargs: ["InPLsdEaJ", ["--max-args", "--max-procs", "--max-chars", "--delimiter", "--arg-file"]],
   sudo: [
     "ughpCDRTUrt",
     [
@@ -1110,18 +1101,13 @@ const VALUE_OPTIONS = {
   ],
   doas: ["uC", []],
   nice: ["n", ["--adjustment"]],
-  env: [
-    "uCS",
-    [
-      "--unset",
-      "--chdir",
-      "--split-string",
-      "--argv0",
-    ],
-  ],
+  env: ["uCS", ["--unset", "--chdir", "--split-string", "--argv0"]],
   timeout: ["ks", ["--kill-after", "--signal"]],
   exec: ["a", []],
   stdbuf: ["ioe", ["--input", "--output", "--error"]],
+  pnpm: ["CF", ["--dir", "--filter", "--workspace-concurrency"]],
+  npm: ["C", ["--prefix", "--workspace", "--userconfig"]],
+  bun: ["", ["--cwd", "--config"]],
 };
 VALUE_OPTIONS.egrep = VALUE_OPTIONS.fgrep = VALUE_OPTIONS.grep;
 
@@ -2406,7 +2392,7 @@ function gitAskRule(g) {
 
 /** Ask tier, non-git: what makes one parsed command destructive or privileged per `SHELL_ASK_TABLE`, else null. */
 function shellAskRule(c) {
-  const ops = operands(c.words.slice(1));
+  const ops = operands(c.words.slice(1), VALUE_OPTIONS[c.program]);
   for (const rule of SHELL_ASK_TABLE) {
     if (rule.kind === "priv") {
       for (const priv of rule.programs) {
diff --git a/.codex/hooks/bkit-guardrails.cjs b/.codex/hooks/bkit-guardrails.cjs
index 4f1a83ea4..c39dd22ff 100644
--- a/.codex/hooks/bkit-guardrails.cjs
+++ b/.codex/hooks/bkit-guardrails.cjs
@@ -1084,16 +1084,7 @@ const VALUE_OPTIONS = {
   tail: ["cn", ["--bytes", "--lines"]],
   scp: ["cFiJloPS", []],
   rsync: ["e", ["--rsh"]],
-  xargs: [
-    "InPLsdEaJ",
-    [
-      "--max-args",
-      "--max-procs",
-      "--max-chars",
-      "--delimiter",
-      "--arg-file",
-    ],
-  ],
+  xargs: ["InPLsdEaJ", ["--max-args", "--max-procs", "--max-chars", "--delimiter", "--arg-file"]],
   sudo: [
     "ughpCDRTUrt",
     [
@@ -1111,18 +1102,13 @@ const VALUE_OPTIONS = {
   ],
   doas: ["uC", []],
   nice: ["n", ["--adjustment"]],
-  env: [
-    "uCS",
-    [
-      "--unset",
-      "--chdir",
-      "--split-string",
-      "--argv0",
-    ],
-  ],
+  env: ["uCS", ["--unset", "--chdir", "--split-string", "--argv0"]],
   timeout: ["ks", ["--kill-after", "--signal"]],
   exec: ["a", []],
   stdbuf: ["ioe", ["--input", "--output", "--error"]],
+  pnpm: ["CF", ["--dir", "--filter", "--workspace-concurrency"]],
+  npm: ["C", ["--prefix", "--workspace", "--userconfig"]],
+  bun: ["", ["--cwd", "--config"]],
 };
 VALUE_OPTIONS.egrep = VALUE_OPTIONS.fgrep = VALUE_OPTIONS.grep;
 
@@ -2407,7 +2393,7 @@ function gitAskRule(g) {
 
 /** Ask tier, non-git: what makes one parsed command destructive or privileged per `SHELL_ASK_TABLE`, else null. */
 function shellAskRule(c) {
-  const ops = operands(c.words.slice(1));
+  const ops = operands(c.words.slice(1), VALUE_OPTIONS[c.program]);
   for (const rule of SHELL_ASK_TABLE) {
     if (rule.kind === "priv") {
       for (const priv of rule.programs) {
diff --git a/.cursor/hooks/bkit-guardrails.cjs b/.cursor/hooks/bkit-guardrails.cjs
index ccadb4b20..e993f3499 100644
--- a/.cursor/hooks/bkit-guardrails.cjs
+++ b/.cursor/hooks/bkit-guardrails.cjs
@@ -1074,16 +1074,7 @@ const VALUE_OPTIONS = {
   tail: ["cn", ["--bytes", "--lines"]],
   scp: ["cFiJloPS", []],
   rsync: ["e", ["--rsh"]],
-  xargs: [
-    "InPLsdEaJ",
-    [
-      "--max-args",
-      "--max-procs",
-      "--max-chars",
-      "--delimiter",
-      "--arg-file",
-    ],
-  ],
+  xargs: ["InPLsdEaJ", ["--max-args", "--max-procs", "--max-chars", "--delimiter", "--arg-file"]],
   sudo: [
     "ughpCDRTUrt",
     [
@@ -1101,18 +1092,13 @@ const VALUE_OPTIONS = {
   ],
   doas: ["uC", []],
   nice: ["n", ["--adjustment"]],
-  env: [
-    "uCS",
-    [
-      "--unset",
-      "--chdir",
-      "--split-string",
-      "--argv0",
-    ],
-  ],
+  env: ["uCS", ["--unset", "--chdir", "--split-string", "--argv0"]],
   timeout: ["ks", ["--kill-after", "--signal"]],
   exec: ["a", []],
   stdbuf: ["ioe", ["--input", "--output", "--error"]],
+  pnpm: ["CF", ["--dir", "--filter", "--workspace-concurrency"]],
+  npm: ["C", ["--prefix", "--workspace", "--userconfig"]],
+  bun: ["", ["--cwd", "--config"]],
 };
 VALUE_OPTIONS.egrep = VALUE_OPTIONS.fgrep = VALUE_OPTIONS.grep;
 
@@ -2397,7 +2383,7 @@ function gitAskRule(g) {
 
 /** Ask tier, non-git: what makes one parsed command destructive or privileged per `SHELL_ASK_TABLE`, else null. */
 function shellAskRule(c) {
-  const ops = operands(c.words.slice(1));
+  const ops = operands(c.words.slice(1), VALUE_OPTIONS[c.program]);
   for (const rule of SHELL_ASK_TABLE) {
     if (rule.kind === "priv") {
       for (const priv of rule.programs) {
diff --git a/.opencode/plugin/bkit-guardrails.js b/.opencode/plugin/bkit-guardrails.js
index d1c376dfd..1faee7186 100644
--- a/.opencode/plugin/bkit-guardrails.js
+++ b/.opencode/plugin/bkit-guardrails.js
@@ -690,16 +690,7 @@ const VALUE_OPTIONS = {
   tail: ["cn", ["--bytes", "--lines"]],
   scp: ["cFiJloPS", []],
   rsync: ["e", ["--rsh"]],
-  xargs: [
-    "InPLsdEaJ",
-    [
-      "--max-args",
-      "--max-procs",
-      "--max-chars",
-      "--delimiter",
-      "--arg-file",
-    ],
-  ],
+  xargs: ["InPLsdEaJ", ["--max-args", "--max-procs", "--max-chars", "--delimiter", "--arg-file"]],
   sudo: [
     "ughpCDRTUrt",
     [
@@ -717,18 +708,13 @@ const VALUE_OPTIONS = {
   ],
   doas: ["uC", []],
   nice: ["n", ["--adjustment"]],
-  env: [
-    "uCS",
-    [
-      "--unset",
-      "--chdir",
-      "--split-string",
-      "--argv0",
-    ],
-  ],
+  env: ["uCS", ["--unset", "--chdir", "--split-string", "--argv0"]],
   timeout: ["ks", ["--kill-after", "--signal"]],
   exec: ["a", []],
   stdbuf: ["ioe", ["--input", "--output", "--error"]],
+  pnpm: ["CF", ["--dir", "--filter", "--workspace-concurrency"]],
+  npm: ["C", ["--prefix", "--workspace", "--userconfig"]],
+  bun: ["", ["--cwd", "--config"]],
 };
 VALUE_OPTIONS.egrep = VALUE_OPTIONS.fgrep = VALUE_OPTIONS.grep;
 
@@ -1488,7 +1474,7 @@ function gitAskRule(g) {
 
 /** Ask tier, non-git: what makes one parsed command destructive or privileged per `SHELL_ASK_TABLE`, else null. */
 function shellAskRule(c) {
-  const ops = operands(c.words.slice(1));
+  const ops = operands(c.words.slice(1), VALUE_OPTIONS[c.program]);
   for (const rule of SHELL_ASK_TABLE) {
     if (rule.kind === "priv") {
       for (const priv of rule.programs) {
