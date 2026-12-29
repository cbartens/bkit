diff --git a/.agents/plugins/bkit/agents/bkit-build-plan-verify.md b/.agents/plugins/bkit/agents/bkit-build-plan-verify.md
index ef6734c6f..7c77de464 100644
--- a/.agents/plugins/bkit/agents/bkit-build-plan-verify.md
+++ b/.agents/plugins/bkit/agents/bkit-build-plan-verify.md
@@ -82,7 +82,7 @@ tools:
    - Log each integration gap as one gap: append `INTEGRATION: {what does not work together, naming the groups or tasks} — Fixable: true|false` with Bash `echo >>`, and describe it under `Integration Gaps`.
      - `Fixable: false` only when closing the gap needs a choice the plan does not make; the owner then decides. Every other gap is `Fixable: true`.
      - **If** a supplied decision record accepts the gap → no gap. Name the record in `Notes`.
-     - A `reason` change in `bkit-text-ceiling.json` is the owner's raise: no gap. Name it in `Notes`.
+     - A `reason` change in `bkit-text-ceiling.json` is no gap (apply Step 9's ceiling rule).
 8. **If** a test-first audit report is supplied (its header has `Enforced`, `Verdict` and `Gaps`) → decide each of its gaps. A gap's `fixable` stands unless it is `null`. Decide each `null` one from the diff it names:
    - `delete-still-referenced` → read each hit:
      - **If** the hit is a different thing with the same name → no gap.
@@ -101,7 +101,7 @@ tools:
    - `BLOCKED` log lines, `docs/deferrals.jsonl` rows and out-of-scope notes never satisfy it.
    - A gap that a supplied decision record accepts (per `bkit decisions answers --file=<the record>`) is no gap. Name the record in `Notes`.
    - **If** it shows `assumed: true` → add `assumed, not the owner's acceptance` to that note, because an assumed accept is taken without the owner.
-   - A `reason` change in `bkit-text-ceiling.json` is the owner's raise: no gap. Name it in `Notes`. **If** it is on the diff's `not shown whole` list → run `git diff` over the header's range first. A lowered ceiling is no gap. A raise with no `reason` change, and a task needing a raise with the file unchanged, keep their gap status.
+   - A `reason` change in `bkit-text-ceiling.json` is the owner's raise: no gap. Name it in `Notes`. **If** the diff says `partial diff coverage` (`not shown whole` truncates) → run `git diff` over the header's `<range> -- scripts/gate/bkit-text-ceiling.json`. A lowered ceiling is no gap. A raise with no `reason` change, and a task needing a raise with the file unchanged, keep their gap status.
    - **If** the task is satisfied → name its number on the header's `Tasks` line.
    - **If** the task is not satisfied, or its work is missing:
      - Leave it off that line, and append its log entry.
diff --git a/.bkit/core/engine/audits/workflows/workflow-shape.test.ts b/.bkit/core/engine/audits/workflows/workflow-shape.test.ts
index 15946c4ef..48b89aaa4 100644
--- a/.bkit/core/engine/audits/workflows/workflow-shape.test.ts
+++ b/.bkit/core/engine/audits/workflows/workflow-shape.test.ts
@@ -3742,4 +3742,37 @@ describe("verify ceiling record exemption", () => {
     expect(bullet).toContain("`git diff`");
     expect(bullet).toContain("not shown whole");
   });
+
+  it("holistic integration step applies the partial-diff and lowered-ceiling rules on its ceiling bullet", () => {
+    const text = verifyPrompt();
+    const start = text.indexOf("7. **If** `Mode` = `Holistic`");
+    const end = text.indexOf("8. **If** a test-first audit report");
+    expect(start).toBeGreaterThanOrEqual(0);
+    expect(end).toBeGreaterThan(start);
+    const step7 = text.slice(start, end);
+    const bullet = step7.split("\n").find((l) => l.includes("bkit-text-ceiling.json"));
+    expect(bullet, "no ceiling bullet under step 7").toBeDefined();
+    expect(bullet!).toContain("bkit-text-ceiling.json");
+    expect(bullet!).toContain("`reason`");
+    expect(bullet!).toMatch(/no gap/);
+    expect(bullet!).not.toMatch(/not a gap/);
+    const coversRules = [
+      /\bstep\s*9\b/i.test(bullet!),
+      [/partial diff coverage|not shown whole|git diff/i, /\blowered\b/i].every((re) =>
+        re.test(bullet!),
+      ),
+    ].some(Boolean);
+    expect(
+      coversRules,
+      "step 7 ceiling bullet must point to step 9 or state both the partial-diff and lowered-ceiling rules",
+    ).toBe(true);
+  });
+
+  it("verify's partial-diff ceiling lookup triggers on partial diff coverage and scopes git diff to scripts/gate/bkit-text-ceiling.json", () => {
+    const bullet = step9Bullet();
+    expect(bullet).toContain("partial diff coverage");
+    expect(bullet).toContain("-- scripts/gate/bkit-text-ceiling.json");
+    expect(bullet).toMatch(/git diff\b[^.\n]*--\s+scripts\/gate\/bkit-text-ceiling\.json/);
+    expect(bullet).not.toContain("origin/dev");
+  });
 });
diff --git a/.bkit/core/prompts/bkit-build-plan-verify.md b/.bkit/core/prompts/bkit-build-plan-verify.md
index ac22b32c2..5c3b7a591 100644
--- a/.bkit/core/prompts/bkit-build-plan-verify.md
+++ b/.bkit/core/prompts/bkit-build-plan-verify.md
@@ -84,7 +84,7 @@ autoCompactWindow: 300000
    - Log each integration gap as one gap: append `INTEGRATION: {what does not work together, naming the groups or tasks} — Fixable: true|false` with Bash `echo >>`, and describe it under `Integration Gaps`.
      - `Fixable: false` only when closing the gap needs a choice the plan does not make; the owner then decides. Every other gap is `Fixable: true`.
      - **If** a supplied decision record accepts the gap → no gap. Name the record in `Notes`.
-     - A `reason` change in `bkit-text-ceiling.json` is the owner's raise: no gap. Name it in `Notes`.
+     - A `reason` change in `bkit-text-ceiling.json` is no gap (apply Step 9's ceiling rule).
 8. **If** a test-first audit report is supplied (its header has `Enforced`, `Verdict` and `Gaps`) → decide each of its gaps. A gap's `fixable` stands unless it is `null`. Decide each `null` one from the diff it names:
    - `delete-still-referenced` → read each hit:
      - **If** the hit is a different thing with the same name → no gap.
@@ -103,7 +103,7 @@ autoCompactWindow: 300000
    - `BLOCKED` log lines, `docs/deferrals.jsonl` rows and out-of-scope notes never satisfy it.
    - A gap that a supplied decision record accepts (per `bkit decisions answers --file=<the record>`) is no gap. Name the record in `Notes`.
    - **If** it shows `assumed: true` → add `assumed, not the owner's acceptance` to that note, because an assumed accept is taken without the owner.
-   - A `reason` change in `bkit-text-ceiling.json` is the owner's raise: no gap. Name it in `Notes`. **If** it is on the diff's `not shown whole` list → run `git diff` over the header's range first. A lowered ceiling is no gap. A raise with no `reason` change, and a task needing a raise with the file unchanged, keep their gap status.
+   - A `reason` change in `bkit-text-ceiling.json` is the owner's raise: no gap. Name it in `Notes`. **If** the diff says `partial diff coverage` (`not shown whole` truncates) → run `git diff` over the header's `<range> -- scripts/gate/bkit-text-ceiling.json`. A lowered ceiling is no gap. A raise with no `reason` change, and a task needing a raise with the file unchanged, keep their gap status.
    - **If** the task is satisfied → name its number on the header's `Tasks` line.
    - **If** the task is not satisfied, or its work is missing:
      - Leave it off that line, and append its log entry.
diff --git a/.bkit/friction.jsonl b/.bkit/friction.jsonl
index f6eb9549f..862d84eaa 100644
--- a/.bkit/friction.jsonl
+++ b/.bkit/friction.jsonl
@@ -126,3 +126,4 @@
 {"schema":3,"ts":1797147596982,"kind":"friction","key":"owner-pause/design.draft","repo":"cbartens/bkit","bkit":{"version":"6.3.0"},"by":{"workflow":"design","step":"owner-pause"},"category":"human-confirm","scope":"bkit-repo","severity":"LOW","summary":"design paused for the owner at design.draft","description":"The design workflow stopped and asked the owner (`owner-pause` at design.draft).","source":"orchestrator","status":"OPEN","run":{"parentSha":"9c312645ee48d85416dd0585e3a9a09cc76044eb"},"recurrenceCount":2,"lastConfirmed":1797147596982}
 {"schema":3,"ts":1797149868674,"kind":"friction","key":"owner-pause/design.grill","repo":"cbartens/bkit","bkit":{"version":"6.3.0"},"by":{"workflow":"design","step":"owner-pause"},"category":"human-confirm","scope":"bkit-repo","severity":"LOW","summary":"design paused for the owner at design.grill","description":"The design workflow stopped and asked the owner (`owner-pause` at design.grill).","source":"orchestrator","status":"OPEN","run":{"parentSha":"9c312645ee48d85416dd0585e3a9a09cc76044eb"},"recurrenceCount":2,"lastConfirmed":1797149868674}
 {"schema":3,"ts":1797228030071,"kind":"friction","key":"steps-finish-generate/build-plan-tasks","repo":"cbartens/bkit","bkit":{"version":"6.2.0"},"by":{"workflow":"build","step":"build-plan-tasks"},"category":"agent-rework","scope":"bkit-repo","severity":"LOW","summary":"bkit:generate failed at a code step's finish","description":"`bkit steps finish` ran the repo's `bkit:generate` for build-plan-tasks and it exited 1; the step landed and the generated output may be stale.","source":"orchestrator","status":"OPEN","run":{"parentSha":"45399c5e80d5971b983db416428e01b385a36ffe"},"recurrenceCount":13,"lastConfirmed":1797228030071}
+{"schema":3,"ts":1797235267292,"kind":"friction","key":"steps-finish-generate/build-plan-tasks","repo":"cbartens/bkit","bkit":{"version":"6.2.0"},"by":{"workflow":"build","step":"build-plan-tasks"},"category":"agent-rework","scope":"bkit-repo","severity":"LOW","summary":"bkit:generate failed at a code step's finish","description":"`bkit steps finish` ran the repo's `bkit:generate` for build-plan-tasks and it exited 1; the step landed and the generated output may be stale.","source":"orchestrator","status":"OPEN","run":{"parentSha":"45399c5e80d5971b983db416428e01b385a36ffe"},"recurrenceCount":14,"lastConfirmed":1797235267292}
diff --git a/.bkit/instructions.md b/.bkit/instructions.md
index 099384d5f..32512d402 100644
--- a/.bkit/instructions.md
+++ b/.bkit/instructions.md
@@ -11946,7 +11946,7 @@ Cross-domain boundaries are respected.
 Log each integration gap as one gap: append `INTEGRATION: {what does not work together, naming the groups or tasks} — Fixable: true|false` with Bash `echo >>`, and describe it under `Integration Gaps`.
 `Fixable: false` only when closing the gap needs a choice the plan does not make; the owner then decides. Every other gap is `Fixable: true`.
 **If** a supplied decision record accepts the gap → no gap. Name the record in `Notes`.
-A `reason` change in `bkit-text-ceiling.json` is the owner's raise: no gap. Name it in `Notes`.
+A `reason` change in `bkit-text-ceiling.json` is no gap (apply Step 9's ceiling rule).
 **If** a test-first audit report is supplied (its header has `Enforced`, `Verdict` and `Gaps`) → decide each of its gaps. A gap's `fixable` stands unless it is `null`. Decide each `null` one from the diff it names:
 `delete-still-referenced` → read each hit:
 **If** the hit is a different thing with the same name → no gap.
@@ -11964,7 +11964,7 @@ For each task, check that the codebase satisfies its `DONE WHEN` and that the ta
 `BLOCKED` log lines, `docs/deferrals.jsonl` rows and out-of-scope notes never satisfy it.
 A gap that a supplied decision record accepts (per `bkit decisions answers --file=<the record>`) is no gap. Name the record in `Notes`.
 **If** it shows `assumed: true` → add `assumed, not the owner's acceptance` to that note, because an assumed accept is taken without the owner.
-A `reason` change in `bkit-text-ceiling.json` is the owner's raise: no gap. Name it in `Notes`. **If** it is on the diff's `not shown whole` list → run `git diff` over the header's range first. A lowered ceiling is no gap. A raise with no `reason` change, and a task needing a raise with the file unchanged, keep their gap status.
+A `reason` change in `bkit-text-ceiling.json` is the owner's raise: no gap. Name it in `Notes`. **If** the diff says `partial diff coverage` (`not shown whole` truncates) → run `git diff` over the header's `<range> -- scripts/gate/bkit-text-ceiling.json`. A lowered ceiling is no gap. A raise with no `reason` change, and a task needing a raise with the file unchanged, keep their gap status.
 **If** the task is satisfied → name its number on the header's `Tasks` line.
 **If** the task is not satisfied, or its work is missing:
 Leave it off that line, and append its log entry.
diff --git a/.bkit/version b/.bkit/version
index 39f95c0f2..79a2d35d7 100644
--- a/.bkit/version
+++ b/.bkit/version
@@ -21,7 +21,7 @@
     ".claude/agents/bkit-build-challenge-2.md": "2512c68e28fed0c5f9dd7e623570c1b09800585a16490085ed1973634239eaa5",
     ".claude/agents/bkit-build-install-skills.md": "68ba8b4919c8c6a021a9a36f10675532c9bd9f24c0910bac2fae060ec778616c",
     ".claude/agents/bkit-build-plan-gaps-remediate.md": "fa904207992738587ebf3512f3393d54ac69a101a9633e428f99debb56ccc435",
-    ".claude/agents/bkit-build-plan-verify.md": "f6eb13ae7a9c00ca4bf7bf2ca2184bc40566abb7d9b1aebd175766913d0f9b34",
+    ".claude/agents/bkit-build-plan-verify.md": "d6a088d0a635f70b819cd482c8f73cd236bdedb346765c68379d4a08f69c7983",
     ".claude/agents/bkit-debug-abort-handover.md": "41290d660abf1af6d4ed3f92911a76ecf2c493d247462acef0589cd2de4b1a1a",
     ".claude/agents/bkit-debug-failure-diagnose.md": "afec54cb0180bb77489c0be0d42a89510eb5c5f4da6f865abfa37f67d233870d",
     ".claude/agents/bkit-debug-failure-remediate.md": "58c63015437327bfbfcee01f4c198b5c88d0e464bd6bad0198aa9934ab8d11cd",
@@ -53,7 +53,7 @@
     ".cursor/agents/bkit-build-challenge-2.md": "c84e4c1059f99b9a4475e4c4c61ac69ce50ee0f4f93aa8075a4cf694f2420c1a",
     ".cursor/agents/bkit-build-install-skills.md": "ddcda6288687b0559cddebd0a01753feb411778b4e3262194dbb627f5123c9b8",
     ".cursor/agents/bkit-build-plan-gaps-remediate.md": "2dd9a4684e85999a040df0cf81be0c08d2d33c848f11b7308680fe898462cd10",
-    ".cursor/agents/bkit-build-plan-verify.md": "5cab9539385bb8744deb9ac7bc0947935b375857d30e03c5359221da463ebdd8",
+    ".cursor/agents/bkit-build-plan-verify.md": "7be8e6ab884baf3db2eb642a1aefc76254ebce1255d0212f822aec169c38a937",
     ".cursor/agents/bkit-debug-abort-handover.md": "f121e816cf473e2ffc5cd15be88232d7320826e50f9ca32bc70c0d9c83700178",
     ".cursor/agents/bkit-debug-failure-diagnose.md": "67a2eeaf23495ad9114a9bd0b71a1402768de0989480c6d964e89257cf495951",
     ".cursor/agents/bkit-debug-failure-remediate.md": "35a5ec36bb296b93950408f3ef9b780940dd015526544fcf4114392428c8bb47",
@@ -79,7 +79,7 @@
     ".opencode/agents/bkit-build-challenge-2.md": "efb311c27af98553d83b6d8472018f2ee1f9479ebd2245b9395d88f18ece0d70",
     ".opencode/agents/bkit-build-install-skills.md": "0708da65441cd8554bf20b19bdcdb7dd81efd95346ec9a8721b52a33d4b2378a",
     ".opencode/agents/bkit-build-plan-gaps-remediate.md": "45cd5a59ca3b272a7c2c54c2ebf3fead4ea8a5365ffa50bb8978b64c7b1a82b7",
-    ".opencode/agents/bkit-build-plan-verify.md": "56e256345bcf7eff2ed620a306fa303df543a1eeb000da8b954105b78661b7b6",
+    ".opencode/agents/bkit-build-plan-verify.md": "3443d98741afae5477b58c3810280a948997fd84fab5b2c5f84f5da7609d0c8a",
     ".opencode/agents/bkit-debug-abort-handover.md": "1292bda556da8b149b173a08fcc0033c7f309a160f596331c75185da08e74a3c",
     ".opencode/agents/bkit-debug-failure-diagnose.md": "d5ce258727e22b8f186d39be0fd7a9cad00ca1a6a44b276c5686c44e56f8b726",
     ".opencode/agents/bkit-debug-failure-remediate.md": "df880cc17ce864db4a709faef591e1d2433c346d288084dd0289791c8177583d",
@@ -119,7 +119,7 @@
     ".codex/agents/bkit-build-install-skills.toml": "4176cd2aae9844d1f43075cc8d5bd3a43f92504409234c393233d2a36ff6a57d",
     ".codex/agents/bkit-build-plan-current.toml": "c85145d717ee2a5f39d472714a4807179563bac4d44c28f9cea268b556753724",
     ".codex/agents/bkit-build-plan-gaps-remediate.toml": "630c3e354d0371e33d4aefc2dd031905f2fa184cc5f44b66cde3f900070772c3",
-    ".codex/agents/bkit-build-plan-verify.toml": "6f439cdef68da4156706871e10b0cf85c83a47e4c7ba1791c26bb83108d4dfe6",
+    ".codex/agents/bkit-build-plan-verify.toml": "87d1e2faddd89a2d88ab85ef53fadf5b8db25a2d5311d701cdaeb2c74264efd3",
     ".codex/agents/bkit-debug-abort-handover.toml": "b4615a7e65b82f16e8dc7b24b569f475ee6704ccd8fc6e415d25dd6f938a9df0",
     ".codex/agents/bkit-debug-failure-diagnose.toml": "e88971c5cf936188e70af4f2ba226964711309224c37ffa94c515da5d68662b9",
     ".codex/agents/bkit-debug-failure-remediate.toml": "30092bd1c3cb3cca7fbed86ca1387d369cbfdb7cabcbbb5f4c0046219e5eda5b",
diff --git a/.claude/agents/bkit-build-plan-verify.md b/.claude/agents/bkit-build-plan-verify.md
index b6f19b946..43c3a8ccc 100644
--- a/.claude/agents/bkit-build-plan-verify.md
+++ b/.claude/agents/bkit-build-plan-verify.md
@@ -85,7 +85,7 @@ autoCompactWindow: 300000
    - Log each integration gap as one gap: append `INTEGRATION: {what does not work together, naming the groups or tasks} — Fixable: true|false` with Bash `echo >>`, and describe it under `Integration Gaps`.
      - `Fixable: false` only when closing the gap needs a choice the plan does not make; the owner then decides. Every other gap is `Fixable: true`.
      - **If** a supplied decision record accepts the gap → no gap. Name the record in `Notes`.
-     - A `reason` change in `bkit-text-ceiling.json` is the owner's raise: no gap. Name it in `Notes`.
+     - A `reason` change in `bkit-text-ceiling.json` is no gap (apply Step 9's ceiling rule).
 8. **If** a test-first audit report is supplied (its header has `Enforced`, `Verdict` and `Gaps`) → decide each of its gaps. A gap's `fixable` stands unless it is `null`. Decide each `null` one from the diff it names:
    - `delete-still-referenced` → read each hit:
      - **If** the hit is a different thing with the same name → no gap.
@@ -104,7 +104,7 @@ autoCompactWindow: 300000
    - `BLOCKED` log lines, `docs/deferrals.jsonl` rows and out-of-scope notes never satisfy it.
    - A gap that a supplied decision record accepts (per `bkit decisions answers --file=<the record>`) is no gap. Name the record in `Notes`.
    - **If** it shows `assumed: true` → add `assumed, not the owner's acceptance` to that note, because an assumed accept is taken without the owner.
-   - A `reason` change in `bkit-text-ceiling.json` is the owner's raise: no gap. Name it in `Notes`. **If** it is on the diff's `not shown whole` list → run `git diff` over the header's range first. A lowered ceiling is no gap. A raise with no `reason` change, and a task needing a raise with the file unchanged, keep their gap status.
+   - A `reason` change in `bkit-text-ceiling.json` is the owner's raise: no gap. Name it in `Notes`. **If** the diff says `partial diff coverage` (`not shown whole` truncates) → run `git diff` over the header's `<range> -- scripts/gate/bkit-text-ceiling.json`. A lowered ceiling is no gap. A raise with no `reason` change, and a task needing a raise with the file unchanged, keep their gap status.
    - **If** the task is satisfied → name its number on the header's `Tasks` line.
    - **If** the task is not satisfied, or its work is missing:
      - Leave it off that line, and append its log entry.
diff --git a/.codex/agents/bkit-build-plan-verify.toml b/.codex/agents/bkit-build-plan-verify.toml
index accae8f4b..200aedb49 100644
--- a/.codex/agents/bkit-build-plan-verify.toml
+++ b/.codex/agents/bkit-build-plan-verify.toml
@@ -72,7 +72,7 @@ developer_instructions = """
    - Log each integration gap as one gap: append `INTEGRATION: {what does not work together, naming the groups or tasks} — Fixable: true|false` with Bash `echo >>`, and describe it under `Integration Gaps`.
      - `Fixable: false` only when closing the gap needs a choice the plan does not make; the owner then decides. Every other gap is `Fixable: true`.
      - **If** a supplied decision record accepts the gap → no gap. Name the record in `Notes`.
-     - A `reason` change in `bkit-text-ceiling.json` is the owner's raise: no gap. Name it in `Notes`.
+     - A `reason` change in `bkit-text-ceiling.json` is no gap (apply Step 9's ceiling rule).
 8. **If** a test-first audit report is supplied (its header has `Enforced`, `Verdict` and `Gaps`) → decide each of its gaps. A gap's `fixable` stands unless it is `null`. Decide each `null` one from the diff it names:
    - `delete-still-referenced` → read each hit:
      - **If** the hit is a different thing with the same name → no gap.
@@ -91,7 +91,7 @@ developer_instructions = """
    - `BLOCKED` log lines, `docs/deferrals.jsonl` rows and out-of-scope notes never satisfy it.
    - A gap that a supplied decision record accepts (per `bkit decisions answers --file=<the record>`) is no gap. Name the record in `Notes`.
    - **If** it shows `assumed: true` → add `assumed, not the owner's acceptance` to that note, because an assumed accept is taken without the owner.
-   - A `reason` change in `bkit-text-ceiling.json` is the owner's raise: no gap. Name it in `Notes`. **If** it is on the diff's `not shown whole` list → run `git diff` over the header's range first. A lowered ceiling is no gap. A raise with no `reason` change, and a task needing a raise with the file unchanged, keep their gap status.
+   - A `reason` change in `bkit-text-ceiling.json` is the owner's raise: no gap. Name it in `Notes`. **If** the diff says `partial diff coverage` (`not shown whole` truncates) → run `git diff` over the header's `<range> -- scripts/gate/bkit-text-ceiling.json`. A lowered ceiling is no gap. A raise with no `reason` change, and a task needing a raise with the file unchanged, keep their gap status.
    - **If** the task is satisfied → name its number on the header's `Tasks` line.
    - **If** the task is not satisfied, or its work is missing:
      - Leave it off that line, and append its log entry.
diff --git a/.cursor/agents/bkit-build-plan-verify.md b/.cursor/agents/bkit-build-plan-verify.md
index 4071f261f..6da296c09 100644
--- a/.cursor/agents/bkit-build-plan-verify.md
+++ b/.cursor/agents/bkit-build-plan-verify.md
@@ -82,7 +82,7 @@ tools:
    - Log each integration gap as one gap: append `INTEGRATION: {what does not work together, naming the groups or tasks} — Fixable: true|false` with Bash `echo >>`, and describe it under `Integration Gaps`.
      - `Fixable: false` only when closing the gap needs a choice the plan does not make; the owner then decides. Every other gap is `Fixable: true`.
      - **If** a supplied decision record accepts the gap → no gap. Name the record in `Notes`.
-     - A `reason` change in `bkit-text-ceiling.json` is the owner's raise: no gap. Name it in `Notes`.
+     - A `reason` change in `bkit-text-ceiling.json` is no gap (apply Step 9's ceiling rule).
 8. **If** a test-first audit report is supplied (its header has `Enforced`, `Verdict` and `Gaps`) → decide each of its gaps. A gap's `fixable` stands unless it is `null`. Decide each `null` one from the diff it names:
    - `delete-still-referenced` → read each hit:
      - **If** the hit is a different thing with the same name → no gap.
@@ -101,7 +101,7 @@ tools:
    - `BLOCKED` log lines, `docs/deferrals.jsonl` rows and out-of-scope notes never satisfy it.
    - A gap that a supplied decision record accepts (per `bkit decisions answers --file=<the record>`) is no gap. Name the record in `Notes`.
    - **If** it shows `assumed: true` → add `assumed, not the owner's acceptance` to that note, because an assumed accept is taken without the owner.
-   - A `reason` change in `bkit-text-ceiling.json` is the owner's raise: no gap. Name it in `Notes`. **If** it is on the diff's `not shown whole` list → run `git diff` over the header's range first. A lowered ceiling is no gap. A raise with no `reason` change, and a task needing a raise with the file unchanged, keep their gap status.
+   - A `reason` change in `bkit-text-ceiling.json` is the owner's raise: no gap. Name it in `Notes`. **If** the diff says `partial diff coverage` (`not shown whole` truncates) → run `git diff` over the header's `<range> -- scripts/gate/bkit-text-ceiling.json`. A lowered ceiling is no gap. A raise with no `reason` change, and a task needing a raise with the file unchanged, keep their gap status.
    - **If** the task is satisfied → name its number on the header's `Tasks` line.
    - **If** the task is not satisfied, or its work is missing:
      - Leave it off that line, and append its log entry.
diff --git a/.opencode/agents/bkit-build-plan-verify.md b/.opencode/agents/bkit-build-plan-verify.md
index bd2214ae1..1ecbb80bf 100644
--- a/.opencode/agents/bkit-build-plan-verify.md
+++ b/.opencode/agents/bkit-build-plan-verify.md
@@ -83,7 +83,7 @@ tools:
    - Log each integration gap as one gap: append `INTEGRATION: {what does not work together, naming the groups or tasks} — Fixable: true|false` with Bash `echo >>`, and describe it under `Integration Gaps`.
      - `Fixable: false` only when closing the gap needs a choice the plan does not make; the owner then decides. Every other gap is `Fixable: true`.
      - **If** a supplied decision record accepts the gap → no gap. Name the record in `Notes`.
-     - A `reason` change in `bkit-text-ceiling.json` is the owner's raise: no gap. Name it in `Notes`.
+     - A `reason` change in `bkit-text-ceiling.json` is no gap (apply Step 9's ceiling rule).
 8. **If** a test-first audit report is supplied (its header has `Enforced`, `Verdict` and `Gaps`) → decide each of its gaps. A gap's `fixable` stands unless it is `null`. Decide each `null` one from the diff it names:
    - `delete-still-referenced` → read each hit:
      - **If** the hit is a different thing with the same name → no gap.
@@ -102,7 +102,7 @@ tools:
    - `BLOCKED` log lines, `docs/deferrals.jsonl` rows and out-of-scope notes never satisfy it.
    - A gap that a supplied decision record accepts (per `bkit decisions answers --file=<the record>`) is no gap. Name the record in `Notes`.
    - **If** it shows `assumed: true` → add `assumed, not the owner's acceptance` to that note, because an assumed accept is taken without the owner.
-   - A `reason` change in `bkit-text-ceiling.json` is the owner's raise: no gap. Name it in `Notes`. **If** it is on the diff's `not shown whole` list → run `git diff` over the header's range first. A lowered ceiling is no gap. A raise with no `reason` change, and a task needing a raise with the file unchanged, keep their gap status.
+   - A `reason` change in `bkit-text-ceiling.json` is the owner's raise: no gap. Name it in `Notes`. **If** the diff says `partial diff coverage` (`not shown whole` truncates) → run `git diff` over the header's `<range> -- scripts/gate/bkit-text-ceiling.json`. A lowered ceiling is no gap. A raise with no `reason` change, and a task needing a raise with the file unchanged, keep their gap status.
    - **If** the task is satisfied → name its number on the header's `Tasks` line.
    - **If** the task is not satisfied, or its work is missing:
      - Leave it off that line, and append its log entry.
diff --git a/docs/deferrals.jsonl b/docs/deferrals.jsonl
index 97fd9c6f7..001aa1251 100644
--- a/docs/deferrals.jsonl
+++ b/docs/deferrals.jsonl
@@ -718,3 +718,7 @@
 {"schema":3,"ts":1797215720829,"firstTs":1797215720829,"updates":1,"kind":"deferral","key":"1215-verifiers-flag-owner-challenge-low-bkit-core-prompts-bkit-build-plan-verify-md-105-14ce2fb4","repo":"cbartens/bkit","bkit":{"version":"6.3.0"},"by":{"workflow":"build","step":"build-challenge"},"references":["1215-verifiers-flag-owner"],"type":"issue","category":"correctness","severity":"LOW","reason":"low-severity","summary":"An agent edits `scripts/gate/bkit-text-ceiling.json` by hand to raise the ceiling with a new `reason`, and the verifier now records it as the owner's raise, because the guard blocks only the `update` command and the bullet's \"only the owner's `update` writes it\" is false","description":"LOW build challenge finding at .bkit/core/prompts/bkit-build-plan-verify.md:105: An agent edits `scripts/gate/bkit-text-ceiling.json` by hand to raise the ceiling with a new `reason`, and the verifier now records it as the owner's raise, because the guard blocks only the `update` command and the bullet's \"only the owner's `update` writes it\" is false. Done when: no agent can settle this, because the plan's Out of Scope exempts any owner record written by `update` and the plan accepts giving up a machine-checked rule. The owner decides one of two things. Either he accepts the reason text as the record, and the parenthesis is corrected, since `lower` also writes the higher side's `reason` when it settles a merge conflict (`docs/testing.md:726`). Or `update` leaves a record that an edit cannot copy. This is rated LOW under `.agents/rules.md` § Threat model, because it needs an agent to edit the gate record on purpose. Before this change, the verifier was the only check that flagged such an edit.","source":".bkit/core/prompts/bkit-build-plan-verify.md:105","status":"OPEN"}
 {"schema":3,"ts":1797215720830,"firstTs":1797215720830,"updates":1,"kind":"deferral","key":"1215-verifiers-flag-owner-challenge-low-bkit-core-prompts-bkit-build-plan-verify-md-105-620c5dc6","repo":"cbartens/bkit","bkit":{"version":"6.3.0"},"by":{"workflow":"build","step":"build-challenge"},"references":["1215-verifiers-flag-owner"],"type":"issue","category":"correctness","severity":"LOW","reason":"low-severity","summary":"The bullet treats any changed file named `bkit-text-ceiling.json` as the owner's record, so a same-named file at another path is read as owner approval although the gate never reads it. The bullet also ships to consumer verifiers, where nothing writes that file under owner control","description":"LOW build challenge finding at .bkit/core/prompts/bkit-build-plan-verify.md:105: The bullet treats any changed file named `bkit-text-ceiling.json` as the owner's record, so a same-named file at another path is read as owner approval although the gate never reads it. The bullet also ships to consumer verifiers, where nothing writes that file under owner control. Done when: The bullet names the record by its full path, `scripts/gate/bkit-text-ceiling.json`, as plan Task 1's `DONE WHEN` requires. Then only the record that `check` reads (`RECORD_REL`, `scripts/gate/bkit-text-ceiling.mjs:39`) can waive an owner-raise gap. This is LOW because no real path in the code the diff leaves writes another file of that name. `check` still fails on the real record, and the machinery is bkit-only (\"never shipped\", `scripts/gate/bkit-text-ceiling.mjs:2`).","source":".bkit/core/prompts/bkit-build-plan-verify.md:105","status":"OPEN"}
 {"schema":3,"ts":1797224144785,"firstTs":1797224144785,"updates":1,"kind":"deferral","key":"1215-verifiers-flag-owner-challenge-low-bkit-core-prompts-bkit-build-plan-verify-md-105-confirmed-ceiling","repo":"cbartens/bkit","bkit":{"version":"6.3.0"},"by":{"workflow":"build","step":"build-challenge"},"references":["1215-verifiers-flag-owner","1215"],"type":"issue","category":"correctness","severity":"LOW","reason":"low-severity","summary":"The verifier's ceiling exemption waives a hand raise made after the owner's `update`, because the ceiling file stores only the number and the reason, not the ceiling the owner confirmed","description":"Build challenge finding at .bkit/core/prompts/bkit-build-plan-verify.md:105, raised MEDIUM and re-graded LOW by the owner on 2026-12-14 under .agents/rules.md Project Rules § Threat model, because it needs an agent to hand-edit scripts/gate/bkit-text-ceiling.json. Case: the owner raises the prompts ceiling mid-build with `update`, a later attempt adds words and hand-raises the ceiling again keeping the owner's new `reason` (docs/failures.jsonl key text-ceiling-record-hand-raised-by-code-step), and the verifier reads the net diff as one owner raise. Done when: `updateCeilings` in scripts/gate/bkit-text-ceiling.mjs stores a per-folder `confirmed` ceiling, `writeRecord` and `lower` carry it forward, and the verifier waives a raise only up to `confirmed`.","source":".bkit/core/prompts/bkit-build-plan-verify.md:105","status":"OPEN"}
+{"schema":3,"ts":1797231733360,"firstTs":1797231733360,"updates":1,"kind":"deferral","key":"1215-verifiers-flag-owner-challenge-low-bkit-core-prompts-bkit-build-plan-verify-md-106-e94b3ebe","repo":"cbartens/bkit","bkit":{"version":"6.3.0"},"by":{"workflow":"build","step":"build-challenge"},"references":["1215-verifiers-flag-owner"],"type":"issue","category":"correctness","severity":"LOW","reason":"low-severity","summary":"A `reason` change on one folder (`prompts`) in `scripts/gate/bkit-text-ceiling.json` satisfies the file-level exemption for the other folder (`workflows`) even when `workflows` is raised with its own `reason` unchanged","description":"LOW build challenge finding at .bkit/core/prompts/bkit-build-plan-verify.md:106: A `reason` change on one folder (`prompts`) in `scripts/gate/bkit-text-ceiling.json` satisfies the file-level exemption for the other folder (`workflows`) even when `workflows` is raised with its own `reason` unchanged. Done when: `.bkit/core/prompts/bkit-build-plan-verify.md:87` and `:106` scope the `reason`-change exemption and the unchanged-ceiling check per folder (`prompts` / `workflows`, e.g. a folder's `reason` change and that folder's ceiling unchanged) instead of file-wide (`in bkit-text-ceiling.json` / `with the file unchanged`). All five host mirrors and `.bkit/instructions.md` are re-synced, and `pnpm bkit:text:ceiling check` passes.","source":".bkit/core/prompts/bkit-build-plan-verify.md:106","status":"OPEN"}
+{"schema":3,"ts":1797231733365,"firstTs":1797231733365,"updates":1,"kind":"deferral","key":"1215-verifiers-flag-owner-challenge-low-bkit-core-prompts-bkit-build-plan-verify-md-87-3fb38cba","repo":"cbartens/bkit","bkit":{"version":"6.3.0"},"by":{"workflow":"build","step":"build-challenge"},"references":["1215-verifiers-flag-owner"],"type":"issue","category":"correctness","severity":"LOW","reason":"low-severity","summary":"A `reason` change on one tier (`prompts`) waives an unauthorized ceiling raise on the other tier (`workflows`) with no `workflows.reason` change in both Step 7 and Step 9","description":"LOW build challenge finding at .bkit/core/prompts/bkit-build-plan-verify.md:87: A `reason` change on one tier (`prompts`) waives an unauthorized ceiling raise on the other tier (`workflows`) with no `workflows.reason` change in both Step 7 and Step 9. Done when: Both the Step 7 ceiling bullet (`.bkit/core/prompts/bkit-build-plan-verify.md:87`) and the Step 9 ceiling bullet (`.bkit/core/prompts/bkit-build-plan-verify.md:106`) scope the `reason` change (and the unchanged check) to the raised tier/folder (`prompts` or `workflows`) rather than any `reason` change anywhere in the file, matching `scripts/gate/bkit-text-ceiling.mjs:365-376` (`next`) and `docs/testing.md:726` § Text ceiling; host mirrors and `.bkit/instructions.md` are re-synced. Rated `LOW` under `.agents/rules.md` § Threat model because raising the second tier without `update` requires an agent to hand-edit the record file (and without a hand-edit, `pnpm bkit:text:ceiling check` still fails on unraised disk growth).","source":".bkit/core/prompts/bkit-build-plan-verify.md:87","status":"OPEN"}
+{"schema":3,"ts":1797231733367,"firstTs":1797231733367,"updates":1,"kind":"deferral","key":"1215-verifiers-flag-owner-challenge-low-bkit-core-prompts-bkit-build-plan-verify-md-106-5c01caf4","repo":"cbartens/bkit","bkit":{"version":"6.3.0"},"by":{"workflow":"build","step":"build-challenge"},"references":["1215-verifiers-flag-owner"],"type":"issue","category":"correctness","severity":"LOW","reason":"low-severity","summary":"Step 7 and Step 9 match any file named `bkit-text-ceiling.json` at any path (and ship the exemption to consumer verifiers) instead of pinning `scripts/gate/bkit-text-ceiling.json`","description":"LOW build challenge finding at .bkit/core/prompts/bkit-build-plan-verify.md:106: Step 7 and Step 9 match any file named `bkit-text-ceiling.json` at any path (and ship the exemption to consumer verifiers) instead of pinning `scripts/gate/bkit-text-ceiling.json`. Done when: Both the Step 7 ceiling bullet (`.bkit/core/prompts/bkit-build-plan-verify.md:87`) and the Step 9 ceiling bullet (`.bkit/core/prompts/bkit-build-plan-verify.md:106`) name the canonical path `scripts/gate/bkit-text-ceiling.json` — and Step 9's partial-diff instruction pins `git diff` to `-- scripts/gate/bkit-text-ceiling.json` — so only the record `pnpm bkit:text:ceiling check` reads (`RECORD_REL` at `scripts/gate/bkit-text-ceiling.mjs:41`, bkit-only and never shipped per line 2, documented in `docs/testing.md:726`) can waive an owner-raise gap; host mirrors and `.bkit/instructions.md` are re-synced. Rated `LOW` because no real path in the repo or shipped consumer payload writes another file named `bkit-text-ceiling.json`, and planting a decoy file on purpose is `LOW` under `.agents/rules.md` § Threat model.","source":".bkit/core/prompts/bkit-build-plan-verify.md:106","status":"OPEN"}
+{"schema":3,"ts":1797231733368,"firstTs":1797231733368,"updates":1,"kind":"deferral","key":"1215-verifiers-flag-owner-challenge-low-bkit-core-prompts-bkit-build-plan-verify-md-87-11654c45","repo":"cbartens/bkit","bkit":{"version":"6.3.0"},"by":{"workflow":"build","step":"build-challenge"},"references":["1215-verifiers-flag-owner"],"type":"issue","category":"correctness","severity":"LOW","reason":"low-severity","summary":"Direct edits to `scripts/gate/bkit-text-ceiling.json` are unguarded by edit and shell-write hooks, letting an agent forge a `reason` change that both Step 7 and Step 9 accept as owner authorization","description":"LOW build challenge finding at .bkit/core/prompts/bkit-build-plan-verify.md:87: Direct edits to `scripts/gate/bkit-text-ceiling.json` are unguarded by edit and shell-write hooks, letting an agent forge a `reason` change that both Step 7 and Step 9 accept as owner authorization. Done when: No agent can settle this because the plan chose a prompt-only heuristic over a write-protected or tamper-evident owner record (`Alternative Approaches & Recommendations` #1 and `Out of Scope`). Unlike `docs/decisions.jsonl` — which `EDIT_LEDGER_PATTERN` (`.bkit/core/hooks/gateguard-engine.js:392`) and `ledger-write` (`docs/security.md:275`) hard-deny on all five hosts — `scripts/gate/bkit-text-ceiling.json` has no edit or shell-write hard deny (`.bkit/core/hooks/guardrails-deny.js:62-69` blocks only the `pnpm bkit:text:ceiling update` CLI command). The owner must decide either to accept a plain `reason` edit in `scripts/gate/bkit-text-ceiling.json` as an honor-system signal under `Agents mean well` (consistent with `docs/security.md:276` § Shell-Edit Inspection and `.agents/rules.md:220` § Threat model, which rate deliberate hand-edits `LOW`), or to add a write guard or tamper-evident owner record that direct file edits cannot forge.","source":".bkit/core/prompts/bkit-build-plan-verify.md:87","status":"OPEN"}
