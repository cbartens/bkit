Verdict: CONCERNS
Failures: 0

<!-- verdict:end -->

# Build Challenge

Lens: Bugs and edge cases — null safety, off-by-one, error paths, data integrity.

## Findings Log

<!-- bkit:task 1 start -->

- [ ] **TASK 1:** A `/bkit-build` chat that compacts skips the only steps that set `PUBLISH` and `openDecision`, so a `publish=false` run can push and open a PR, and an open owner question is passed over
      **Severity:** MEDIUM · **Class:** architectural · **Fixable:** false · **Location:** `.bkit/core/hooks/session-rules-advisory.js:13` · **Goal:** in · **Confidence:** likely · **Evidence:** `.bkit/core/workflows/bkit-build.md` Step 2 is the only place that sets `PUBLISH`, and `.bkit/core/engine/audits/workflows/workflow-shape.test.ts:3515` (`re-derives publish on resume`) rests on "Steps 1-2 run again on every resume". The message now says to carry on without them, and `status resume` prints no publish value (`.bkit/core/engine/commands/workflow/status.ts:1106`). Checked on a copy of this run's `status.jsonl`: the run was started with `publish=false`, no row records it, and `status resume` does not print it. Step 16 then reads "`PUBLISH` = false → Held close, Else → Publish close", so a lost value pushes. At Step 15 sub-step 2 an empty `--publish=` is refused instead, and the run fails after all its work. The Resume rule also finds an open decision only in Step 2's `workflows start` output; without it the route is "Else → Step `number`", which runs the step again and asks the owner again, although `status resume` prints `questions`. Not seen live: a summary that keeps the values hides the failure. The live check could not show it, because its stand-in `bkit` refused `repo info`, which the Claude agent ran "only to recover held values after context compaction", and that run ended in the Failure Path at Step 8.
  - **DONE WHEN:** a build chat that compacts and follows the message gets `PUBLISH` and an open decision back from a command, never from its summary, and a missing `PUBLISH` never reaches **Publish close**. No agent can settle this, because each fix leaves the recorded scope: the message wording is the owner's (Q2 A), and decision `1305-reminder-text-only-on-three-hosts` allows only the two constants to change. The owner picks one: (A) a line in the build's **Resume** rule that has a compacted chat run Step 2's `status route` block and read the open decision, without taking the lock again; (B) `status resume` prints both values and the rule reads them; (C) accept it until #910 (the engine keeps what the orchestrator remembers) lands, whose plan does not name `PUBLISH`.
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` `a compacted build chat gets publish back without Steps 1-2` fails on `PUBLISH` being set in Step 2 only, with no route in the **Resume** rule for a chat that skips Step 2
    - `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` `a compacted build chat reaches the open decision without Steps 1-2` fails on the **Open decision** route reading only Step 2's `workflows start` output

<!-- bkit:task 1 end -->

<!-- bkit:task 2 start -->

- [ ] **TASK 2:** A step subagent of a running `/bkit-build` compacts, takes "If you are running a /bkit-* workflow" to mean itself, and starts doing the main chat's steps beside it
      **Severity:** LOW · **Class:** architectural · **Fixable:** false · **Location:** `.bkit/core/hooks/preflight-rules.sh:11` · **Goal:** in · **Confidence:** possible · **Evidence:** the message goes unchanged to every subagent (`.bkit/core/.bkit/providers.md:434`) and does not say that the workflow half is for the chat that started the workflow. A bkit step subagent's brief names the workflow's phase and its `status.jsonl`, so `status resume` would work for it and print the main chat's step. The live check does not cover this: its subagent was a generic file reader that was told of no workflow (adapted `c4-claude-subagent-compact.sh`; 7 compactions, only `Read` calls on its data file and the rules). No run has shown the failure, and a subagent's own prompt limits its scope, hence LOW.
  - **DONE WHEN:** the message, or a live check with a real bkit step subagent, shows that a compacted subagent of a running workflow goes on with its own task and runs no `status resume`. No agent can settle the wording, because the text is the owner's (Q2 A): the owner either adds a clause that leaves subagents out or keeps the text and accepts the risk.
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/hooks/session-rules-advisory.integration.test.ts` `the post-compaction constant leaves the workflow part to the chat that started the workflow` fails on the constant saying nothing about subagents

<!-- bkit:task 2 end -->
