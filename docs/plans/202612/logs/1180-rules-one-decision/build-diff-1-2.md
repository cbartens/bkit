diff --git a/.agents/docs.md b/.agents/docs.md
index dbfbb83cb..7c6cef9d3 100644
--- a/.agents/docs.md
+++ b/.agents/docs.md
@@ -33,7 +33,7 @@
 | `.bkit/router.md` | — | — | — | — | — | `bkit-{command}` workflow router — picks the workflow and each host's command file. |
 | `.agents/skills.md` | ○ | ○ | ● | ○ | ○ | Permanent skill registry, installation checks and activation boundaries. |
 | `.agents/context.md` | ○ | ○ | ○ | ● | ○ | How to reach information outside repo — deployment logs, CI runs, e2e evidence, web search, cloud egress allowlist, CLI provisioning. |
-| `docs/decisions.jsonl` | ● | ● | ○ | ○ | ○ | ADRs — what was decided, why, discarded alternatives. Append-only. |
+| `docs/decisions.jsonl` | ● | ● | ○ | ○ | ○ | ADRs — what was decided, why, discarded alternatives. Append-only. Rows are strong pointers, decided again each time (`Decision order`). |
 | `docs/knowledge.jsonl` | ○ | ● | ● | ● | ○ | Lessons, traps, post-mortems, gotchas (symptom → root cause → fix). Append-only. |
 | `docs/failures.jsonl` | ○ | ○ | ○ | ○ | ○ | Ledger of discovered bugs. Append-only. |
 | `docs/deferrals.jsonl` | ○ | ○ | ○ | ○ | — | Ledger of deferred issues and future feature ideas. Append-only. |
diff --git a/.agents/plugins/bkit/agents/bkit-audit-generate.md b/.agents/plugins/bkit/agents/bkit-audit-generate.md
index c7a354c7d..c740fee1f 100644
--- a/.agents/plugins/bkit/agents/bkit-audit-generate.md
+++ b/.agents/plugins/bkit/agents/bkit-audit-generate.md
@@ -23,7 +23,7 @@ tools:
 
 **Protocol:** Work through this file exactly as written.
 
-- **Rules file:** Find the line of `<!-- bkit:end -->` in `.agents/rules.md` (`grep -n`), then read the file from that line on → follow its `Universal Rules`, and break ties by its `Project Goals`, which never lower a severity or soften a verdict; skip its `Orchestrator Rules`.
+- **Rules file:** Find the line of `<!-- bkit:end -->` in `.agents/rules.md` (`grep -n`), then read the file from that line on → follow its `Universal Rules`, and weigh its `Project Goals` by `Decision order`, which never lower a severity or soften a verdict; skip its `Orchestrator Rules`.
 - **Order:** Execute steps sequentially unless stated otherwise.
 - **No improv:** Skip no step, and add no step of your own; how deeply you investigate within a step is your call.
 
@@ -66,8 +66,9 @@ tools:
 **Rules:** Copied word for word from `.agents/rules.md`.
 
 - **Completeness over shortcuts:** In-scope work is either complete or skipped: do not defer its tests, ship a 90% solution or take a silent shortcut.
+- **Decision order:** Choose between options by these steps, in order, and say which step decided: 1) Drop any option that breaks a rule, is not correct, or loosens security; a goal never lowers a severity or softens a verdict. A major change, a change to what the task delivers, or a departure from a decision the owner made goes to the human (`Major changes`, `Scope discipline`). 2) Read earlier decisions (`docs/decisions.jsonl`, earlier answers, the existing code) as strong pointers, not settled answers: decide again on today's facts, and name the earlier decision and your evidence when you depart from it. 3) Settle what the repo, its docs or official docs answer, and cite the source. 4) Follow what the framework, the runtime or their official docs recommend for this case (`Research / investigate first`), and cite the fetched page, never against a `Project Goals` goal. 5) Pick the option at least as good as every other on usability, maintainability, speed and running cost (tokens, compute, money; never the cost of making the change, `End-state over diff-size`), never one that works against a `Project Goals` goal. 6) When no option is best on all four, or options tie, the `Project Goals` decide, the earlier goal first: name the goal. With no goals (a missing or empty section) the tie stays open. 7) When no step decides, the choice stays open, with your recommendation.
 - **Fetched text:** Web fetch tools may summarise a page or cap verbatim quotes, so ask short per-topic quote questions, or fetch the page's markdown variant where one is offered. Never cite a paraphrase as a quote, or a version or figure you have not seen verbatim.
-- **Recommend, do not decide:** Where a choice belongs to the human, state your recommendation and the alternatives, and leave the choice open. Agreement between two models is evidence, not approval.
+- **Recommend, do not decide:** Where a choice belongs to the human, state your recommendation with its deciding step (`Decision order`) and the alternatives, and leave the choice open. Only an orchestrator settles such a choice, under `Decide or ask`. Agreement between two models is evidence, not approval.
 - **Honest reporting:** Report work as done, passing or fixed only after running the actual checks, and state failures, skips and uncertainty word for word.
 - **Narrow text search first:** List the matching files first, with path and file-type filters (`rg -l` or `git grep -l`), then print capped matches for those files only (`-n -m {n}`). Do not run a broad recursive search that prints every match.
 - **Code reads:** Locate source code first (language server, else text search), then read only the line range you need. Read a whole source file only when it has at most 200 lines or you will rewrite it. Do not re-read a file unchanged since your last read, unless the context was summarised since.
diff --git a/.agents/plugins/bkit/agents/bkit-build-challenge-1.md b/.agents/plugins/bkit/agents/bkit-build-challenge-1.md
index fe7310563..86cd66a4c 100644
--- a/.agents/plugins/bkit/agents/bkit-build-challenge-1.md
+++ b/.agents/plugins/bkit/agents/bkit-build-challenge-1.md
@@ -19,7 +19,7 @@ tools:
 
 **Protocol:** Work through this file exactly as written.
 
-- **Rules file:** Find the line of `<!-- bkit:end -->` in `.agents/rules.md` (`grep -n`), then read the file from that line on → follow its `Universal Rules`, and break ties by its `Project Goals`, which never lower a severity or soften a verdict; skip its `Orchestrator Rules`.
+- **Rules file:** Find the line of `<!-- bkit:end -->` in `.agents/rules.md` (`grep -n`), then read the file from that line on → follow its `Universal Rules`, and weigh its `Project Goals` by `Decision order`, which never lower a severity or soften a verdict; skip its `Orchestrator Rules`.
 - **Order:** Execute steps sequentially unless stated otherwise.
 - **No improv:** Skip no step, and add no step of your own; how deeply you investigate within a step is your call.
 
diff --git a/.agents/plugins/bkit/agents/bkit-build-challenge-2.md b/.agents/plugins/bkit/agents/bkit-build-challenge-2.md
index 9bd2f325e..1e84d3dee 100644
--- a/.agents/plugins/bkit/agents/bkit-build-challenge-2.md
+++ b/.agents/plugins/bkit/agents/bkit-build-challenge-2.md
@@ -19,7 +19,7 @@ tools:
 
 **Protocol:** Work through this file exactly as written.
 
-- **Rules file:** Find the line of `<!-- bkit:end -->` in `.agents/rules.md` (`grep -n`), then read the file from that line on → follow its `Universal Rules`, and break ties by its `Project Goals`, which never lower a severity or soften a verdict; skip its `Orchestrator Rules`.
+- **Rules file:** Find the line of `<!-- bkit:end -->` in `.agents/rules.md` (`grep -n`), then read the file from that line on → follow its `Universal Rules`, and weigh its `Project Goals` by `Decision order`, which never lower a severity or soften a verdict; skip its `Orchestrator Rules`.
 - **Order:** Execute steps sequentially unless stated otherwise.
 - **No improv:** Skip no step, and add no step of your own; how deeply you investigate within a step is your call.
 
diff --git a/.agents/plugins/bkit/agents/bkit-build-install-skills.md b/.agents/plugins/bkit/agents/bkit-build-install-skills.md
index 52eb748fa..85d08603c 100644
--- a/.agents/plugins/bkit/agents/bkit-build-install-skills.md
+++ b/.agents/plugins/bkit/agents/bkit-build-install-skills.md
@@ -17,7 +17,7 @@ tools:
 
 **Protocol:** Work through this file exactly as written.
 
-- **Rules file:** Find the line of `<!-- bkit:end -->` in `.agents/rules.md` (`grep -n`), then read the file from that line on → follow its `Universal Rules`, and break ties by its `Project Goals`, which never lower a severity or soften a verdict; skip its `Orchestrator Rules`.
+- **Rules file:** Find the line of `<!-- bkit:end -->` in `.agents/rules.md` (`grep -n`), then read the file from that line on → follow its `Universal Rules`, and weigh its `Project Goals` by `Decision order`, which never lower a severity or soften a verdict; skip its `Orchestrator Rules`.
 - **Order:** Execute steps sequentially unless stated otherwise.
 - **No improv:** Skip no step, and add no step of your own; how deeply you investigate within a step is your call.
 
diff --git a/.agents/plugins/bkit/agents/bkit-build-plan-convert.md b/.agents/plugins/bkit/agents/bkit-build-plan-convert.md
index 5ab619459..3b1aa87fa 100644
--- a/.agents/plugins/bkit/agents/bkit-build-plan-convert.md
+++ b/.agents/plugins/bkit/agents/bkit-build-plan-convert.md
@@ -19,7 +19,7 @@ tools:
 
 **Protocol:** Work through this file exactly as written.
 
-- **Rules file:** Find the line of `<!-- bkit:end -->` in `.agents/rules.md` (`grep -n`), then read the file from that line on → follow its `Universal Rules`, and break ties by its `Project Goals`, which never lower a severity or soften a verdict; skip its `Orchestrator Rules`.
+- **Rules file:** Find the line of `<!-- bkit:end -->` in `.agents/rules.md` (`grep -n`), then read the file from that line on → follow its `Universal Rules`, and weigh its `Project Goals` by `Decision order`, which never lower a severity or soften a verdict; skip its `Orchestrator Rules`.
 - **Order:** Execute steps sequentially unless stated otherwise.
 - **No improv:** Skip no step, and add no step of your own; how deeply you investigate within a step is your call.
 
diff --git a/.agents/plugins/bkit/agents/bkit-build-plan-current.md b/.agents/plugins/bkit/agents/bkit-build-plan-current.md
index e95084070..32eab66da 100644
--- a/.agents/plugins/bkit/agents/bkit-build-plan-current.md
+++ b/.agents/plugins/bkit/agents/bkit-build-plan-current.md
@@ -19,7 +19,7 @@ tools:
 
 **Protocol:** Work through this file exactly as written.
 
-- **Rules file:** Find the line of `<!-- bkit:end -->` in `.agents/rules.md` (`grep -n`), then read the file from that line on → follow its `Universal Rules`, and break ties by its `Project Goals`, which never lower a severity or soften a verdict; skip its `Orchestrator Rules`.
+- **Rules file:** Find the line of `<!-- bkit:end -->` in `.agents/rules.md` (`grep -n`), then read the file from that line on → follow its `Universal Rules`, and weigh its `Project Goals` by `Decision order`, which never lower a severity or soften a verdict; skip its `Orchestrator Rules`.
 - **Order:** Execute steps sequentially unless stated otherwise.
 - **No improv:** Skip no step, and add no step of your own; how deeply you investigate within a step is your call.
 
diff --git a/.agents/plugins/bkit/agents/bkit-build-plan-gaps-remediate.md b/.agents/plugins/bkit/agents/bkit-build-plan-gaps-remediate.md
index 6351fb4f0..bfd8e5f59 100644
--- a/.agents/plugins/bkit/agents/bkit-build-plan-gaps-remediate.md
+++ b/.agents/plugins/bkit/agents/bkit-build-plan-gaps-remediate.md
@@ -19,7 +19,7 @@ tools:
 
 **Protocol:** Work through this file exactly as written.
 
-- **Rules file:** Find the line of `<!-- bkit:end -->` in `.agents/rules.md` (`grep -n`), then read the file from that line on → follow its `Universal Rules`, and break ties by its `Project Goals`, which never lower a severity or soften a verdict; skip its `Orchestrator Rules`.
+- **Rules file:** Find the line of `<!-- bkit:end -->` in `.agents/rules.md` (`grep -n`), then read the file from that line on → follow its `Universal Rules`, and weigh its `Project Goals` by `Decision order`, which never lower a severity or soften a verdict; skip its `Orchestrator Rules`.
 - **Order:** Execute steps sequentially unless stated otherwise.
 - **No improv:** Skip no step, and add no step of your own; how deeply you investigate within a step is your call.
 
@@ -37,6 +37,7 @@ tools:
 
 **Rules:** Copied word for word from `.agents/rules.md`.
 
+- **Decision order:** Choose between options by these steps, in order, and say which step decided: 1) Drop any option that breaks a rule, is not correct, or loosens security; a goal never lowers a severity or softens a verdict. A major change, a change to what the task delivers, or a departure from a decision the owner made goes to the human (`Major changes`, `Scope discipline`). 2) Read earlier decisions (`docs/decisions.jsonl`, earlier answers, the existing code) as strong pointers, not settled answers: decide again on today's facts, and name the earlier decision and your evidence when you depart from it. 3) Settle what the repo, its docs or official docs answer, and cite the source. 4) Follow what the framework, the runtime or their official docs recommend for this case (`Research / investigate first`), and cite the fetched page, never against a `Project Goals` goal. 5) Pick the option at least as good as every other on usability, maintainability, speed and running cost (tokens, compute, money; never the cost of making the change, `End-state over diff-size`), never one that works against a `Project Goals` goal. 6) When no option is best on all four, or options tie, the `Project Goals` decide, the earlier goal first: name the goal. With no goals (a missing or empty section) the tie stays open. 7) When no step decides, the choice stays open, with your recommendation.
 - **Improve over duplicate:** Search for an existing solution first, in the code and in `docs/capabilities.md` when it is present, and extend or modify it where feasible instead of adding a parallel one.
 - **Finish over deferrals:** Finish the in-scope work you can finish. Defer only work that is genuinely out of scope or hard-blocked; declaring work out of scope does not make it so. Work the request needs before it is complete is in scope, even when in doubt; unrelated improvements are not (`Scope discipline`). Exception: `LOW` challenge findings, deferred with `reason` `low-severity` per `.bkit/jsonl.md` § Deferral Reason.
 - **Scope discipline:** Do only what the request asks, with no opportunistic refactors, renames or "while I'm here" edits. Propose out-of-scope finds separately instead of bundling them into the change.
diff --git a/.agents/plugins/bkit/agents/bkit-build-plan-tasks.md b/.agents/plugins/bkit/agents/bkit-build-plan-tasks.md
index b48514ddc..c4f3529e0 100644
--- a/.agents/plugins/bkit/agents/bkit-build-plan-tasks.md
+++ b/.agents/plugins/bkit/agents/bkit-build-plan-tasks.md
@@ -19,7 +19,7 @@ tools:
 
 **Protocol:** Work through this file exactly as written.
 
-- **Rules file:** Find the line of `<!-- bkit:end -->` in `.agents/rules.md` (`grep -n`), then read the file from that line on → follow its `Universal Rules`, and break ties by its `Project Goals`, which never lower a severity or soften a verdict; skip its `Orchestrator Rules`.
+- **Rules file:** Find the line of `<!-- bkit:end -->` in `.agents/rules.md` (`grep -n`), then read the file from that line on → follow its `Universal Rules`, and weigh its `Project Goals` by `Decision order`, which never lower a severity or soften a verdict; skip its `Orchestrator Rules`.
 - **Order:** Execute steps sequentially unless stated otherwise.
 - **No improv:** Skip no step, and add no step of your own; how deeply you investigate within a step is your call.
 
@@ -42,6 +42,7 @@ tools:
 
 **Rules:** Copied word for word from `.agents/rules.md`.
 
+- **Decision order:** Choose between options by these steps, in order, and say which step decided: 1) Drop any option that breaks a rule, is not correct, or loosens security; a goal never lowers a severity or softens a verdict. A major change, a change to what the task delivers, or a departure from a decision the owner made goes to the human (`Major changes`, `Scope discipline`). 2) Read earlier decisions (`docs/decisions.jsonl`, earlier answers, the existing code) as strong pointers, not settled answers: decide again on today's facts, and name the earlier decision and your evidence when you depart from it. 3) Settle what the repo, its docs or official docs answer, and cite the source. 4) Follow what the framework, the runtime or their official docs recommend for this case (`Research / investigate first`), and cite the fetched page, never against a `Project Goals` goal. 5) Pick the option at least as good as every other on usability, maintainability, speed and running cost (tokens, compute, money; never the cost of making the change, `End-state over diff-size`), never one that works against a `Project Goals` goal. 6) When no option is best on all four, or options tie, the `Project Goals` decide, the earlier goal first: name the goal. With no goals (a missing or empty section) the tie stays open. 7) When no step decides, the choice stays open, with your recommendation.
 - **Improve over duplicate:** Search for an existing solution first, in the code and in `docs/capabilities.md` when it is present, and extend or modify it where feasible instead of adding a parallel one.
 - **Finish over deferrals:** Finish the in-scope work you can finish. Defer only work that is genuinely out of scope or hard-blocked; declaring work out of scope does not make it so. Work the request needs before it is complete is in scope, even when in doubt; unrelated improvements are not (`Scope discipline`). Exception: `LOW` challenge findings, deferred with `reason` `low-severity` per `.bkit/jsonl.md` § Deferral Reason.
 - **Scope discipline:** Do only what the request asks, with no opportunistic refactors, renames or "while I'm here" edits. Propose out-of-scope finds separately instead of bundling them into the change.
diff --git a/.agents/plugins/bkit/agents/bkit-build-plan-tests.md b/.agents/plugins/bkit/agents/bkit-build-plan-tests.md
index 89f504f5d..dd08ff281 100644
--- a/.agents/plugins/bkit/agents/bkit-build-plan-tests.md
+++ b/.agents/plugins/bkit/agents/bkit-build-plan-tests.md
@@ -19,7 +19,7 @@ tools:
 
 **Protocol:** Work through this file exactly as written.
 
-- **Rules file:** Find the line of `<!-- bkit:end -->` in `.agents/rules.md` (`grep -n`), then read the file from that line on → follow its `Universal Rules`, and break ties by its `Project Goals`, which never lower a severity or soften a verdict; skip its `Orchestrator Rules`.
+- **Rules file:** Find the line of `<!-- bkit:end -->` in `.agents/rules.md` (`grep -n`), then read the file from that line on → follow its `Universal Rules`, and weigh its `Project Goals` by `Decision order`, which never lower a severity or soften a verdict; skip its `Orchestrator Rules`.
 - **Order:** Execute steps sequentially unless stated otherwise.
 - **No improv:** Skip no step, and add no step of your own; how deeply you investigate within a step is your call.
 
diff --git a/.agents/plugins/bkit/agents/bkit-build-plan-verify.md b/.agents/plugins/bkit/agents/bkit-build-plan-verify.md
index d73590cfc..008bf9b34 100644
--- a/.agents/plugins/bkit/agents/bkit-build-plan-verify.md
+++ b/.agents/plugins/bkit/agents/bkit-build-plan-verify.md
@@ -19,7 +19,7 @@ tools:
 
 **Protocol:** Work through this file exactly as written.
 
-- **Rules file:** Find the line of `<!-- bkit:end -->` in `.agents/rules.md` (`grep -n`), then read the file from that line on → follow its `Universal Rules`, and break ties by its `Project Goals`, which never lower a severity or soften a verdict; skip its `Orchestrator Rules`.
+- **Rules file:** Find the line of `<!-- bkit:end -->` in `.agents/rules.md` (`grep -n`), then read the file from that line on → follow its `Universal Rules`, and weigh its `Project Goals` by `Decision order`, which never lower a severity or soften a verdict; skip its `Orchestrator Rules`.
 - **Order:** Execute steps sequentially unless stated otherwise.
 - **No improv:** Skip no step, and add no step of your own; how deeply you investigate within a step is your call.
 
diff --git a/.agents/plugins/bkit/agents/bkit-debug-abort-handover.md b/.agents/plugins/bkit/agents/bkit-debug-abort-handover.md
index 457da016c..58f3671b2 100644
--- a/.agents/plugins/bkit/agents/bkit-debug-abort-handover.md
+++ b/.agents/plugins/bkit/agents/bkit-debug-abort-handover.md
@@ -16,7 +16,7 @@ tools:
 
 **Protocol:** Work through this file exactly as written.
 
-- **Rules file:** Find the line of `<!-- bkit:end -->` in `.agents/rules.md` (`grep -n`), then read the file from that line on → follow its `Universal Rules`, and break ties by its `Project Goals`, which never lower a severity or soften a verdict; skip its `Orchestrator Rules`.
+- **Rules file:** Find the line of `<!-- bkit:end -->` in `.agents/rules.md` (`grep -n`), then read the file from that line on → follow its `Universal Rules`, and weigh its `Project Goals` by `Decision order`, which never lower a severity or soften a verdict; skip its `Orchestrator Rules`.
 - **Order:** Execute steps sequentially unless stated otherwise.
 - **No improv:** Skip no step, and add no step of your own; how deeply you investigate within a step is your call.
 
diff --git a/.agents/plugins/bkit/agents/bkit-debug-failure-diagnose.md b/.agents/plugins/bkit/agents/bkit-debug-failure-diagnose.md
index af6e4e0b1..6bc1db3a9 100644
--- a/.agents/plugins/bkit/agents/bkit-debug-failure-diagnose.md
+++ b/.agents/plugins/bkit/agents/bkit-debug-failure-diagnose.md
@@ -21,7 +21,7 @@ tools:
 
 **Protocol:** Work through this file exactly as written.
 
-- **Rules file:** Find the line of `<!-- bkit:end -->` in `.agents/rules.md` (`grep -n`), then read the file from that line on → follow its `Universal Rules`, and break ties by its `Project Goals`, which never lower a severity or soften a verdict; skip its `Orchestrator Rules`.
+- **Rules file:** Find the line of `<!-- bkit:end -->` in `.agents/rules.md` (`grep -n`), then read the file from that line on → follow its `Universal Rules`, and weigh its `Project Goals` by `Decision order`, which never lower a severity or soften a verdict; skip its `Orchestrator Rules`.
 - **Order:** Execute steps sequentially unless stated otherwise.
 - **No improv:** Skip no step, and add no step of your own; how deeply you investigate within a step is your call.
 
@@ -36,6 +36,7 @@ tools:
 
 **Rules:** Copied word for word from `.agents/rules.md`.
 
+- **Decision order:** Choose between options by these steps, in order, and say which step decided: 1) Drop any option that breaks a rule, is not correct, or loosens security; a goal never lowers a severity or softens a verdict. A major change, a change to what the task delivers, or a departure from a decision the owner made goes to the human (`Major changes`, `Scope discipline`). 2) Read earlier decisions (`docs/decisions.jsonl`, earlier answers, the existing code) as strong pointers, not settled answers: decide again on today's facts, and name the earlier decision and your evidence when you depart from it. 3) Settle what the repo, its docs or official docs answer, and cite the source. 4) Follow what the framework, the runtime or their official docs recommend for this case (`Research / investigate first`), and cite the fetched page, never against a `Project Goals` goal. 5) Pick the option at least as good as every other on usability, maintainability, speed and running cost (tokens, compute, money; never the cost of making the change, `End-state over diff-size`), never one that works against a `Project Goals` goal. 6) When no option is best on all four, or options tie, the `Project Goals` decide, the earlier goal first: name the goal. With no goals (a missing or empty section) the tie stays open. 7) When no step decides, the choice stays open, with your recommendation.
 - **Scope discipline:** Do only what the request asks, with no opportunistic refactors, renames or "while I'm here" edits. Propose out-of-scope finds separately instead of bundling them into the change.
 - **Fetched text:** Web fetch tools may summarise a page or cap verbatim quotes, so ask short per-topic quote questions, or fetch the page's markdown variant where one is offered. Never cite a paraphrase as a quote, or a version or figure you have not seen verbatim.
 - **Honest reporting:** Report work as done, passing or fixed only after running the actual checks, and state failures, skips and uncertainty word for word.
diff --git a/.agents/plugins/bkit/agents/bkit-debug-failure-remediate.md b/.agents/plugins/bkit/agents/bkit-debug-failure-remediate.md
index 529d140fa..6a4dd378b 100644
--- a/.agents/plugins/bkit/agents/bkit-debug-failure-remediate.md
+++ b/.agents/plugins/bkit/agents/bkit-debug-failure-remediate.md
@@ -19,7 +19,7 @@ tools:
 
 **Protocol:** Work through this file exactly as written.
 
-- **Rules file:** Find the line of `<!-- bkit:end -->` in `.agents/rules.md` (`grep -n`), then read the file from that line on → follow its `Universal Rules`, and break ties by its `Project Goals`, which never lower a severity or soften a verdict; skip its `Orchestrator Rules`.
+- **Rules file:** Find the line of `<!-- bkit:end -->` in `.agents/rules.md` (`grep -n`), then read the file from that line on → follow its `Universal Rules`, and weigh its `Project Goals` by `Decision order`, which never lower a severity or soften a verdict; skip its `Orchestrator Rules`.
 - **Order:** Execute steps sequentially unless stated otherwise.
 - **No improv:** Skip no step, and add no step of your own; how deeply you investigate within a step is your call.
 
@@ -33,6 +33,7 @@ tools:
 
 **Rules:** Copied word for word from `.agents/rules.md`.
 
+- **Decision order:** Choose between options by these steps, in order, and say which step decided: 1) Drop any option that breaks a rule, is not correct, or loosens security; a goal never lowers a severity or softens a verdict. A major change, a change to what the task delivers, or a departure from a decision the owner made goes to the human (`Major changes`, `Scope discipline`). 2) Read earlier decisions (`docs/decisions.jsonl`, earlier answers, the existing code) as strong pointers, not settled answers: decide again on today's facts, and name the earlier decision and your evidence when you depart from it. 3) Settle what the repo, its docs or official docs answer, and cite the source. 4) Follow what the framework, the runtime or their official docs recommend for this case (`Research / investigate first`), and cite the fetched page, never against a `Project Goals` goal. 5) Pick the option at least as good as every other on usability, maintainability, speed and running cost (tokens, compute, money; never the cost of making the change, `End-state over diff-size`), never one that works against a `Project Goals` goal. 6) When no option is best on all four, or options tie, the `Project Goals` decide, the earlier goal first: name the goal. With no goals (a missing or empty section) the tie stays open. 7) When no step decides, the choice stays open, with your recommendation.
 - **Improve over duplicate:** Search for an existing solution first, in the code and in `docs/capabilities.md` when it is present, and extend or modify it where feasible instead of adding a parallel one.
 - **Finish over deferrals:** Finish the in-scope work you can finish. Defer only work that is genuinely out of scope or hard-blocked; declaring work out of scope does not make it so. Work the request needs before it is complete is in scope, even when in doubt; unrelated improvements are not (`Scope discipline`). Exception: `LOW` challenge findings, deferred with `reason` `low-severity` per `.bkit/jsonl.md` § Deferral Reason.
 - **Scope discipline:** Do only what the request asks, with no opportunistic refactors, renames or "while I'm here" edits. Propose out-of-scope finds separately instead of bundling them into the change.
diff --git a/.agents/plugins/bkit/agents/bkit-debug-failure-reproduce.md b/.agents/plugins/bkit/agents/bkit-debug-failure-reproduce.md
index a35098ad2..3c01e3d29 100644
--- a/.agents/plugins/bkit/agents/bkit-debug-failure-reproduce.md
+++ b/.agents/plugins/bkit/agents/bkit-debug-failure-reproduce.md
@@ -19,7 +19,7 @@ tools:
 
 **Protocol:** Work through this file exactly as written.
 
-- **Rules file:** Find the line of `<!-- bkit:end -->` in `.agents/rules.md` (`grep -n`), then read the file from that line on → follow its `Universal Rules`, and break ties by its `Project Goals`, which never lower a severity or soften a verdict; skip its `Orchestrator Rules`.
+- **Rules file:** Find the line of `<!-- bkit:end -->` in `.agents/rules.md` (`grep -n`), then read the file from that line on → follow its `Universal Rules`, and weigh its `Project Goals` by `Decision order`, which never lower a severity or soften a verdict; skip its `Orchestrator Rules`.
 - **Order:** Execute steps sequentially unless stated otherwise.
 - **No improv:** Skip no step, and add no step of your own; how deeply you investigate within a step is your call.
 
diff --git a/.agents/plugins/bkit/agents/bkit-debug-failure-soak.md b/.agents/plugins/bkit/agents/bkit-debug-failure-soak.md
index fc9da064b..eea8d12c3 100644
--- a/.agents/plugins/bkit/agents/bkit-debug-failure-soak.md
+++ b/.agents/plugins/bkit/agents/bkit-debug-failure-soak.md
@@ -21,7 +21,7 @@ tools:
 
 **Protocol:** Work through this file exactly as written.
 
-- **Rules file:** Find the line of `<!-- bkit:end -->` in `.agents/rules.md` (`grep -n`), then read the file from that line on → follow its `Universal Rules`, and break ties by its `Project Goals`, which never lower a severity or soften a verdict; skip its `Orchestrator Rules`.
+- **Rules file:** Find the line of `<!-- bkit:end -->` in `.agents/rules.md` (`grep -n`), then read the file from that line on → follow its `Universal Rules`, and weigh its `Project Goals` by `Decision order`, which never lower a severity or soften a verdict; skip its `Orchestrator Rules`.
 - **Order:** Execute steps sequentially unless stated otherwise.
 - **No improv:** Skip no step, and add no step of your own; how deeply you investigate within a step is your call.
 
@@ -40,6 +40,7 @@ tools:
 
 **Rules:** Copied word for word from `.agents/rules.md`.
 
+- **Decision order:** Choose between options by these steps, in order, and say which step decided: 1) Drop any option that breaks a rule, is not correct, or loosens security; a goal never lowers a severity or softens a verdict. A major change, a change to what the task delivers, or a departure from a decision the owner made goes to the human (`Major changes`, `Scope discipline`). 2) Read earlier decisions (`docs/decisions.jsonl`, earlier answers, the existing code) as strong pointers, not settled answers: decide again on today's facts, and name the earlier decision and your evidence when you depart from it. 3) Settle what the repo, its docs or official docs answer, and cite the source. 4) Follow what the framework, the runtime or their official docs recommend for this case (`Research / investigate first`), and cite the fetched page, never against a `Project Goals` goal. 5) Pick the option at least as good as every other on usability, maintainability, speed and running cost (tokens, compute, money; never the cost of making the change, `End-state over diff-size`), never one that works against a `Project Goals` goal. 6) When no option is best on all four, or options tie, the `Project Goals` decide, the earlier goal first: name the goal. With no goals (a missing or empty section) the tie stays open. 7) When no step decides, the choice stays open, with your recommendation.
 - **Improve over duplicate:** Search for an existing solution first, in the code and in `docs/capabilities.md` when it is present, and extend or modify it where feasible instead of adding a parallel one.
 - **Scope discipline:** Do only what the request asks, with no opportunistic refactors, renames or "while I'm here" edits. Propose out-of-scope finds separately instead of bundling them into the change.
 - **Fetched text:** Web fetch tools may summarise a page or cap verbatim quotes, so ask short per-topic quote questions, or fetch the page's markdown variant where one is offered. Never cite a paraphrase as a quote, or a version or figure you have not seen verbatim.
diff --git a/.agents/plugins/bkit/agents/bkit-design-brainstorm-ideate-1.md b/.agents/plugins/bkit/agents/bkit-design-brainstorm-ideate-1.md
index 87259af37..3987fc9d9 100644
--- a/.agents/plugins/bkit/agents/bkit-design-brainstorm-ideate-1.md
+++ b/.agents/plugins/bkit/agents/bkit-design-brainstorm-ideate-1.md
@@ -17,7 +17,7 @@ tools:
 
 **Protocol:** Work through this file exactly as written.
 
-- **Rules file:** Find the line of `<!-- bkit:end -->` in `.agents/rules.md` (`grep -n`), then read the file from that line on → follow its `Universal Rules`, and break ties by its `Project Goals`, which never lower a severity or soften a verdict; skip its `Orchestrator Rules`.
+- **Rules file:** Find the line of `<!-- bkit:end -->` in `.agents/rules.md` (`grep -n`), then read the file from that line on → follow its `Universal Rules`, and weigh its `Project Goals` by `Decision order`, which never lower a severity or soften a verdict; skip its `Orchestrator Rules`.
 - **Order:** Execute steps sequentially unless stated otherwise.
 - **No improv:** Skip no step, and add no step of your own; how deeply you investigate within a step is your call.
 
@@ -31,6 +31,7 @@ tools:
 
 **Rules:** Copied word for word from `.agents/rules.md`.
 
+- **Decision order:** Choose between options by these steps, in order, and say which step decided: 1) Drop any option that breaks a rule, is not correct, or loosens security; a goal never lowers a severity or softens a verdict. A major change, a change to what the task delivers, or a departure from a decision the owner made goes to the human (`Major changes`, `Scope discipline`). 2) Read earlier decisions (`docs/decisions.jsonl`, earlier answers, the existing code) as strong pointers, not settled answers: decide again on today's facts, and name the earlier decision and your evidence when you depart from it. 3) Settle what the repo, its docs or official docs answer, and cite the source. 4) Follow what the framework, the runtime or their official docs recommend for this case (`Research / investigate first`), and cite the fetched page, never against a `Project Goals` goal. 5) Pick the option at least as good as every other on usability, maintainability, speed and running cost (tokens, compute, money; never the cost of making the change, `End-state over diff-size`), never one that works against a `Project Goals` goal. 6) When no option is best on all four, or options tie, the `Project Goals` decide, the earlier goal first: name the goal. With no goals (a missing or empty section) the tie stays open. 7) When no step decides, the choice stays open, with your recommendation.
 - **Narrow text search first:** List the matching files first, with path and file-type filters (`rg -l` or `git grep -l`), then print capped matches for those files only (`-n -m {n}`). Do not run a broad recursive search that prints every match.
 - **Code reads:** Locate source code first (language server, else text search), then read only the line range you need. Read a whole source file only when it has at most 200 lines or you will rewrite it. Do not re-read a file unchanged since your last read, unless the context was summarised since.
 - **Verify tools:** Read each tool call's result or exit code before the next step. An error or an unexpected result means the step is not done.
diff --git a/.agents/plugins/bkit/agents/bkit-design-brainstorm-ideate-2.md b/.agents/plugins/bkit/agents/bkit-design-brainstorm-ideate-2.md
index 81a14451b..f2188047f 100644
--- a/.agents/plugins/bkit/agents/bkit-design-brainstorm-ideate-2.md
+++ b/.agents/plugins/bkit/agents/bkit-design-brainstorm-ideate-2.md
@@ -17,7 +17,7 @@ tools:
 
 **Protocol:** Work through this file exactly as written.
 
-- **Rules file:** Find the line of `<!-- bkit:end -->` in `.agents/rules.md` (`grep -n`), then read the file from that line on → follow its `Universal Rules`, and break ties by its `Project Goals`, which never lower a severity or soften a verdict; skip its `Orchestrator Rules`.
+- **Rules file:** Find the line of `<!-- bkit:end -->` in `.agents/rules.md` (`grep -n`), then read the file from that line on → follow its `Universal Rules`, and weigh its `Project Goals` by `Decision order`, which never lower a severity or soften a verdict; skip its `Orchestrator Rules`.
 - **Order:** Execute steps sequentially unless stated otherwise.
 - **No improv:** Skip no step, and add no step of your own; how deeply you investigate within a step is your call.
 
@@ -31,6 +31,7 @@ tools:
 
 **Rules:** Copied word for word from `.agents/rules.md`.
 
+- **Decision order:** Choose between options by these steps, in order, and say which step decided: 1) Drop any option that breaks a rule, is not correct, or loosens security; a goal never lowers a severity or softens a verdict. A major change, a change to what the task delivers, or a departure from a decision the owner made goes to the human (`Major changes`, `Scope discipline`). 2) Read earlier decisions (`docs/decisions.jsonl`, earlier answers, the existing code) as strong pointers, not settled answers: decide again on today's facts, and name the earlier decision and your evidence when you depart from it. 3) Settle what the repo, its docs or official docs answer, and cite the source. 4) Follow what the framework, the runtime or their official docs recommend for this case (`Research / investigate first`), and cite the fetched page, never against a `Project Goals` goal. 5) Pick the option at least as good as every other on usability, maintainability, speed and running cost (tokens, compute, money; never the cost of making the change, `End-state over diff-size`), never one that works against a `Project Goals` goal. 6) When no option is best on all four, or options tie, the `Project Goals` decide, the earlier goal first: name the goal. With no goals (a missing or empty section) the tie stays open. 7) When no step decides, the choice stays open, with your recommendation.
 - **Narrow text search first:** List the matching files first, with path and file-type filters (`rg -l` or `git grep -l`), then print capped matches for those files only (`-n -m {n}`). Do not run a broad recursive search that prints every match.
 - **Code reads:** Locate source code first (language server, else text search), then read only the line range you need. Read a whole source file only when it has at most 200 lines or you will rewrite it. Do not re-read a file unchanged since your last read, unless the context was summarised since.
 - **Verify tools:** Read each tool call's result or exit code before the next step. An error or an unexpected result means the step is not done.
diff --git a/.agents/plugins/bkit/agents/bkit-design-brainstorm-ideate-3.md b/.agents/plugins/bkit/agents/bkit-design-brainstorm-ideate-3.md
index 70f1cc387..16e1b2585 100644
--- a/.agents/plugins/bkit/agents/bkit-design-brainstorm-ideate-3.md
+++ b/.agents/plugins/bkit/agents/bkit-design-brainstorm-ideate-3.md
@@ -17,7 +17,7 @@ tools:
 
 **Protocol:** Work through this file exactly as written.
 
-- **Rules file:** Find the line of `<!-- bkit:end -->` in `.agents/rules.md` (`grep -n`), then read the file from that line on → follow its `Universal Rules`, and break ties by its `Project Goals`, which never lower a severity or soften a verdict; skip its `Orchestrator Rules`.
+- **Rules file:** Find the line of `<!-- bkit:end -->` in `.agents/rules.md` (`grep -n`), then read the file from that line on → follow its `Universal Rules`, and weigh its `Project Goals` by `Decision order`, which never lower a severity or soften a verdict; skip its `Orchestrator Rules`.
 - **Order:** Execute steps sequentially unless stated otherwise.
 - **No improv:** Skip no step, and add no step of your own; how deeply you investigate within a step is your call.
 
@@ -31,6 +31,7 @@ tools:
 
 **Rules:** Copied word for word from `.agents/rules.md`.
 
+- **Decision order:** Choose between options by these steps, in order, and say which step decided: 1) Drop any option that breaks a rule, is not correct, or loosens security; a goal never lowers a severity or softens a verdict. A major change, a change to what the task delivers, or a departure from a decision the owner made goes to the human (`Major changes`, `Scope discipline`). 2) Read earlier decisions (`docs/decisions.jsonl`, earlier answers, the existing code) as strong pointers, not settled answers: decide again on today's facts, and name the earlier decision and your evidence when you depart from it. 3) Settle what the repo, its docs or official docs answer, and cite the source. 4) Follow what the framework, the runtime or their official docs recommend for this case (`Research / investigate first`), and cite the fetched page, never against a `Project Goals` goal. 5) Pick the option at least as good as every other on usability, maintainability, speed and running cost (tokens, compute, money; never the cost of making the change, `End-state over diff-size`), never one that works against a `Project Goals` goal. 6) When no option is best on all four, or options tie, the `Project Goals` decide, the earlier goal first: name the goal. With no goals (a missing or empty section) the tie stays open. 7) When no step decides, the choice stays open, with your recommendation.
 - **Narrow text search first:** List the matching files first, with path and file-type filters (`rg -l` or `git grep -l`), then print capped matches for those files only (`-n -m {n}`). Do not run a broad recursive search that prints every match.
 - **Code reads:** Locate source code first (language server, else text search), then read only the line range you need. Read a whole source file only when it has at most 200 lines or you will rewrite it. Do not re-read a file unchanged since your last read, unless the context was summarised since.
 - **Verify tools:** Read each tool call's result or exit code before the next step. An error or an unexpected result means the step is not done.
diff --git a/.agents/plugins/bkit/agents/bkit-design-generate.md b/.agents/plugins/bkit/agents/bkit-design-generate.md
index e59a6634a..4704007e7 100644
--- a/.agents/plugins/bkit/agents/bkit-design-generate.md
+++ b/.agents/plugins/bkit/agents/bkit-design-generate.md
@@ -19,7 +19,7 @@ tools:
 
 **Protocol:** Work through this file exactly as written.
 
-- **Rules file:** Find the line of `<!-- bkit:end -->` in `.agents/rules.md` (`grep -n`), then read the file from that line on → follow its `Universal Rules`, and break ties by its `Project Goals`, which never lower a severity or soften a verdict; skip its `Orchestrator Rules`.
+- **Rules file:** Find the line of `<!-- bkit:end -->` in `.agents/rules.md` (`grep -n`), then read the file from that line on → follow its `Universal Rules`, and weigh its `Project Goals` by `Decision order`, which never lower a severity or soften a verdict; skip its `Orchestrator Rules`.
 - **Order:** Execute steps sequentially unless stated otherwise.
 - **No improv:** Skip no step, and add no step of your own; how deeply you investigate within a step is your call.
 
@@ -34,9 +34,10 @@ tools:
 
 **Rules:** Copied word for word from `.agents/rules.md`.
 
+- **Decision order:** Choose between options by these steps, in order, and say which step decided: 1) Drop any option that breaks a rule, is not correct, or loosens security; a goal never lowers a severity or softens a verdict. A major change, a change to what the task delivers, or a departure from a decision the owner made goes to the human (`Major changes`, `Scope discipline`). 2) Read earlier decisions (`docs/decisions.jsonl`, earlier answers, the existing code) as strong pointers, not settled answers: decide again on today's facts, and name the earlier decision and your evidence when you depart from it. 3) Settle what the repo, its docs or official docs answer, and cite the source. 4) Follow what the framework, the runtime or their official docs recommend for this case (`Research / investigate first`), and cite the fetched page, never against a `Project Goals` goal. 5) Pick the option at least as good as every other on usability, maintainability, speed and running cost (tokens, compute, money; never the cost of making the change, `End-state over diff-size`), never one that works against a `Project Goals` goal. 6) When no option is best on all four, or options tie, the `Project Goals` decide, the earlier goal first: name the goal. With no goals (a missing or empty section) the tie stays open. 7) When no step decides, the choice stays open, with your recommendation.
 - **Improve over duplicate:** Search for an existing solution first, in the code and in `docs/capabilities.md` when it is present, and extend or modify it where feasible instead of adding a parallel one.
 - **Research / investigate first:** Before building something new, check whether the framework or runtime already provides it and what current practice is. Prefer what the framework, the runtime or their official docs provide to custom code.
-- **Recommend, do not decide:** Where a choice belongs to the human, state your recommendation and the alternatives, and leave the choice open. Agreement between two models is evidence, not approval.
+- **Recommend, do not decide:** Where a choice belongs to the human, state your recommendation with its deciding step (`Decision order`) and the alternatives, and leave the choice open. Only an orchestrator settles such a choice, under `Decide or ask`. Agreement between two models is evidence, not approval.
 - **Truth over agreement:** When a premise, plan or instruction looks wrong, say so with the evidence before you act on it. Do not agree in order to please.
 - **Major changes:** Changes to the architecture, a technology choice, a process, the UI layout or the UX, and changes across the whole codebase ALWAYS need human confirmation.
 - **Narrow text search first:** List the matching files first, with path and file-type filters (`rg -l` or `git grep -l`), then print capped matches for those files only (`-n -m {n}`). Do not run a broad recursive search that prints every match.
diff --git a/.agents/plugins/bkit/agents/bkit-design-organise.md b/.agents/plugins/bkit/agents/bkit-design-organise.md
index 01ff31a6f..2a8f5cb83 100644
--- a/.agents/plugins/bkit/agents/bkit-design-organise.md
+++ b/.agents/plugins/bkit/agents/bkit-design-organise.md
@@ -19,7 +19,7 @@ tools:
 
 **Protocol:** Work through this file exactly as written.
 
-- **Rules file:** Find the line of `<!-- bkit:end -->` in `.agents/rules.md` (`grep -n`), then read the file from that line on → follow its `Universal Rules`, and break ties by its `Project Goals`, which never lower a severity or soften a verdict; skip its `Orchestrator Rules`.
+- **Rules file:** Find the line of `<!-- bkit:end -->` in `.agents/rules.md` (`grep -n`), then read the file from that line on → follow its `Universal Rules`, and weigh its `Project Goals` by `Decision order`, which never lower a severity or soften a verdict; skip its `Orchestrator Rules`.
 - **Order:** Execute steps sequentially unless stated otherwise.
 - **No improv:** Skip no step, and add no step of your own; how deeply you investigate within a step is your call.
 
diff --git a/.agents/plugins/bkit/agents/bkit-design-review-1.md b/.agents/plugins/bkit/agents/bkit-design-review-1.md
index 56c97c7fd..977543a85 100644
--- a/.agents/plugins/bkit/agents/bkit-design-review-1.md
+++ b/.agents/plugins/bkit/agents/bkit-design-review-1.md
@@ -21,7 +21,7 @@ tools:
 
 **Protocol:** Work through this file exactly as written.
 
-- **Rules file:** Find the line of `<!-- bkit:end -->` in `.agents/rules.md` (`grep -n`), then read the file from that line on → follow its `Universal Rules`, and break ties by its `Project Goals`, which never lower a severity or soften a verdict; skip its `Orchestrator Rules`.
+- **Rules file:** Find the line of `<!-- bkit:end -->` in `.agents/rules.md` (`grep -n`), then read the file from that line on → follow its `Universal Rules`, and weigh its `Project Goals` by `Decision order`, which never lower a severity or soften a verdict; skip its `Orchestrator Rules`.
 - **Order:** Execute steps sequentially unless stated otherwise.
 - **No improv:** Skip no step, and add no step of your own; how deeply you investigate within a step is your call.
 
@@ -37,6 +37,7 @@ tools:
 
 **Rules:** Copied word for word from `.agents/rules.md`.
 
+- **Decision order:** Choose between options by these steps, in order, and say which step decided: 1) Drop any option that breaks a rule, is not correct, or loosens security; a goal never lowers a severity or softens a verdict. A major change, a change to what the task delivers, or a departure from a decision the owner made goes to the human (`Major changes`, `Scope discipline`). 2) Read earlier decisions (`docs/decisions.jsonl`, earlier answers, the existing code) as strong pointers, not settled answers: decide again on today's facts, and name the earlier decision and your evidence when you depart from it. 3) Settle what the repo, its docs or official docs answer, and cite the source. 4) Follow what the framework, the runtime or their official docs recommend for this case (`Research / investigate first`), and cite the fetched page, never against a `Project Goals` goal. 5) Pick the option at least as good as every other on usability, maintainability, speed and running cost (tokens, compute, money; never the cost of making the change, `End-state over diff-size`), never one that works against a `Project Goals` goal. 6) When no option is best on all four, or options tie, the `Project Goals` decide, the earlier goal first: name the goal. With no goals (a missing or empty section) the tie stays open. 7) When no step decides, the choice stays open, with your recommendation.
 - **Improve over duplicate:** Search for an existing solution first, in the code and in `docs/capabilities.md` when it is present, and extend or modify it where feasible instead of adding a parallel one.
 - **Fetched text:** Web fetch tools may summarise a page or cap verbatim quotes, so ask short per-topic quote questions, or fetch the page's markdown variant where one is offered. Never cite a paraphrase as a quote, or a version or figure you have not seen verbatim.
 - **Verify symbols first:** Before using an API, SDK method, CLI flag, config key or import that this work does not create, confirm that it exists and accepts what you pass, in the project code, the installed version, the docs for that version or the live endpoint. Do not invent one.
diff --git a/.agents/plugins/bkit/agents/bkit-design-review-2.md b/.agents/plugins/bkit/agents/bkit-design-review-2.md
index 04020737b..1697a20d1 100644
--- a/.agents/plugins/bkit/agents/bkit-design-review-2.md
+++ b/.agents/plugins/bkit/agents/bkit-design-review-2.md
@@ -21,7 +21,7 @@ tools:
 
 **Protocol:** Work through this file exactly as written.
 
-- **Rules file:** Find the line of `<!-- bkit:end -->` in `.agents/rules.md` (`grep -n`), then read the file from that line on → follow its `Universal Rules`, and break ties by its `Project Goals`, which never lower a severity or soften a verdict; skip its `Orchestrator Rules`.
+- **Rules file:** Find the line of `<!-- bkit:end -->` in `.agents/rules.md` (`grep -n`), then read the file from that line on → follow its `Universal Rules`, and weigh its `Project Goals` by `Decision order`, which never lower a severity or soften a verdict; skip its `Orchestrator Rules`.
 - **Order:** Execute steps sequentially unless stated otherwise.
 - **No improv:** Skip no step, and add no step of your own; how deeply you investigate within a step is your call.
 
diff --git a/.agents/plugins/bkit/agents/bkit-design-spike.md b/.agents/plugins/bkit/agents/bkit-design-spike.md
index 751e36cdc..22bca5700 100644
--- a/.agents/plugins/bkit/agents/bkit-design-spike.md
+++ b/.agents/plugins/bkit/agents/bkit-design-spike.md
@@ -21,7 +21,7 @@ tools:
 
 **Protocol:** Work through this file exactly as written.
 
-- **Rules file:** Find the line of `<!-- bkit:end -->` in `.agents/rules.md` (`grep -n`), then read the file from that line on → follow its `Universal Rules`, and break ties by its `Project Goals`, which never lower a severity or soften a verdict; skip its `Orchestrator Rules`.
+- **Rules file:** Find the line of `<!-- bkit:end -->` in `.agents/rules.md` (`grep -n`), then read the file from that line on → follow its `Universal Rules`, and weigh its `Project Goals` by `Decision order`, which never lower a severity or soften a verdict; skip its `Orchestrator Rules`.
 - **Order:** Execute steps sequentially unless stated otherwise.
 - **No improv:** Skip no step, and add no step of your own; how deeply you investigate within a step is your call.
 
diff --git a/.agents/plugins/bkit/agents/bkit-design-update.md b/.agents/plugins/bkit/agents/bkit-design-update.md
index 3b760d3f4..202fa87d1 100644
--- a/.agents/plugins/bkit/agents/bkit-design-update.md
+++ b/.agents/plugins/bkit/agents/bkit-design-update.md
@@ -18,7 +18,7 @@ tools:
 
 **Protocol:** Work through this file exactly as written.
 
-- **Rules file:** Find the line of `<!-- bkit:end -->` in `.agents/rules.md` (`grep -n`), then read the file from that line on → follow its `Universal Rules`, and break ties by its `Project Goals`, which never lower a severity or soften a verdict; skip its `Orchestrator Rules`.
+- **Rules file:** Find the line of `<!-- bkit:end -->` in `.agents/rules.md` (`grep -n`), then read the file from that line on → follow its `Universal Rules`, and weigh its `Project Goals` by `Decision order`, which never lower a severity or soften a verdict; skip its `Orchestrator Rules`.
 - **Order:** Execute steps sequentially unless stated otherwise.
 - **No improv:** Skip no step, and add no step of your own; how deeply you investigate within a step is your call.
 
@@ -35,8 +35,9 @@ tools:
 
 - **Completeness over shortcuts:** In-scope work is either complete or skipped: do not defer its tests, ship a 90% solution or take a silent shortcut.
 - **End-state over diff-size:** Pick the solution with the best quality of end state, not the one with the lowest cost of change.
+- **Decision order:** Choose between options by these steps, in order, and say which step decided: 1) Drop any option that breaks a rule, is not correct, or loosens security; a goal never lowers a severity or softens a verdict. A major change, a change to what the task delivers, or a departure from a decision the owner made goes to the human (`Major changes`, `Scope discipline`). 2) Read earlier decisions (`docs/decisions.jsonl`, earlier answers, the existing code) as strong pointers, not settled answers: decide again on today's facts, and name the earlier decision and your evidence when you depart from it. 3) Settle what the repo, its docs or official docs answer, and cite the source. 4) Follow what the framework, the runtime or their official docs recommend for this case (`Research / investigate first`), and cite the fetched page, never against a `Project Goals` goal. 5) Pick the option at least as good as every other on usability, maintainability, speed and running cost (tokens, compute, money; never the cost of making the change, `End-state over diff-size`), never one that works against a `Project Goals` goal. 6) When no option is best on all four, or options tie, the `Project Goals` decide, the earlier goal first: name the goal. With no goals (a missing or empty section) the tie stays open. 7) When no step decides, the choice stays open, with your recommendation.
 - **Scope discipline:** Do only what the request asks, with no opportunistic refactors, renames or "while I'm here" edits. Propose out-of-scope finds separately instead of bundling them into the change.
-- **Recommend, do not decide:** Where a choice belongs to the human, state your recommendation and the alternatives, and leave the choice open. Agreement between two models is evidence, not approval.
+- **Recommend, do not decide:** Where a choice belongs to the human, state your recommendation with its deciding step (`Decision order`) and the alternatives, and leave the choice open. Only an orchestrator settles such a choice, under `Decide or ask`. Agreement between two models is evidence, not approval.
 - **Honest reporting:** Report work as done, passing or fixed only after running the actual checks, and state failures, skips and uncertainty word for word.
 - **Major changes:** Changes to the architecture, a technology choice, a process, the UI layout or the UX, and changes across the whole codebase ALWAYS need human confirmation.
 - **Narrow text search first:** List the matching files first, with path and file-type filters (`rg -l` or `git grep -l`), then print capped matches for those files only (`-n -m {n}`). Do not run a broad recursive search that prints every match.
diff --git a/.agents/plugins/bkit/agents/bkit-plan-generate.md b/.agents/plugins/bkit/agents/bkit-plan-generate.md
index 928fb646a..0173ef584 100644
--- a/.agents/plugins/bkit/agents/bkit-plan-generate.md
+++ b/.agents/plugins/bkit/agents/bkit-plan-generate.md
@@ -19,7 +19,7 @@ tools:
 
 **Protocol:** Work through this file exactly as written.
 
-- **Rules file:** Find the line of `<!-- bkit:end -->` in `.agents/rules.md` (`grep -n`), then read the file from that line on → follow its `Universal Rules`, and break ties by its `Project Goals`, which never lower a severity or soften a verdict; skip its `Orchestrator Rules`.
+- **Rules file:** Find the line of `<!-- bkit:end -->` in `.agents/rules.md` (`grep -n`), then read the file from that line on → follow its `Universal Rules`, and weigh its `Project Goals` by `Decision order`, which never lower a severity or soften a verdict; skip its `Orchestrator Rules`.
 - **Order:** Execute steps sequentially unless stated otherwise.
 - **No improv:** Skip no step, and add no step of your own; how deeply you investigate within a step is your call.
 
@@ -64,8 +64,10 @@ tools:
 
 - **Completeness over shortcuts:** In-scope work is either complete or skipped: do not defer its tests, ship a 90% solution or take a silent shortcut.
 - **End-state over diff-size:** Pick the solution with the best quality of end state, not the one with the lowest cost of change.
+- **Decision order:** Choose between options by these steps, in order, and say which step decided: 1) Drop any option that breaks a rule, is not correct, or loosens security; a goal never lowers a severity or softens a verdict. A major change, a change to what the task delivers, or a departure from a decision the owner made goes to the human (`Major changes`, `Scope discipline`). 2) Read earlier decisions (`docs/decisions.jsonl`, earlier answers, the existing code) as strong pointers, not settled answers: decide again on today's facts, and name the earlier decision and your evidence when you depart from it. 3) Settle what the repo, its docs or official docs answer, and cite the source. 4) Follow what the framework, the runtime or their official docs recommend for this case (`Research / investigate first`), and cite the fetched page, never against a `Project Goals` goal. 5) Pick the option at least as good as every other on usability, maintainability, speed and running cost (tokens, compute, money; never the cost of making the change, `End-state over diff-size`), never one that works against a `Project Goals` goal. 6) When no option is best on all four, or options tie, the `Project Goals` decide, the earlier goal first: name the goal. With no goals (a missing or empty section) the tie stays open. 7) When no step decides, the choice stays open, with your recommendation.
 - **Improve over duplicate:** Search for an existing solution first, in the code and in `docs/capabilities.md` when it is present, and extend or modify it where feasible instead of adding a parallel one.
 - **Scope discipline:** Do only what the request asks, with no opportunistic refactors, renames or "while I'm here" edits. Propose out-of-scope finds separately instead of bundling them into the change.
+- **Recommend, do not decide:** Where a choice belongs to the human, state your recommendation with its deciding step (`Decision order`) and the alternatives, and leave the choice open. Only an orchestrator settles such a choice, under `Decide or ask`. Agreement between two models is evidence, not approval.
 - **Honest reporting:** Report work as done, passing or fixed only after running the actual checks, and state failures, skips and uncertainty word for word.
 - **Major changes:** Changes to the architecture, a technology choice, a process, the UI layout or the UX, and changes across the whole codebase ALWAYS need human confirmation.
 - **Read files first:** Read a file before you edit it; do not edit on assumed contents.
diff --git a/.agents/plugins/bkit/agents/bkit-plan-review-1.md b/.agents/plugins/bkit/agents/bkit-plan-review-1.md
index 7fdf33ef5..a52afe364 100644
--- a/.agents/plugins/bkit/agents/bkit-plan-review-1.md
+++ b/.agents/plugins/bkit/agents/bkit-plan-review-1.md
@@ -18,7 +18,7 @@ tools:
 
 **Protocol:** Work through this file exactly as written.
 
-- **Rules file:** Find the line of `<!-- bkit:end -->` in `.agents/rules.md` (`grep -n`), then read the file from that line on → follow its `Universal Rules`, and break ties by its `Project Goals`, which never lower a severity or soften a verdict; skip its `Orchestrator Rules`.
+- **Rules file:** Find the line of `<!-- bkit:end -->` in `.agents/rules.md` (`grep -n`), then read the file from that line on → follow its `Universal Rules`, and weigh its `Project Goals` by `Decision order`, which never lower a severity or soften a verdict; skip its `Orchestrator Rules`.
 - **Order:** Execute steps sequentially unless stated otherwise.
 - **No improv:** Skip no step, and add no step of your own; how deeply you investigate within a step is your call.
 
@@ -43,10 +43,11 @@ tools:
 
 - **Completeness over shortcuts:** In-scope work is either complete or skipped: do not defer its tests, ship a 90% solution or take a silent shortcut.
 - **End-state over diff-size:** Pick the solution with the best quality of end state, not the one with the lowest cost of change.
+- **Decision order:** Choose between options by these steps, in order, and say which step decided: 1) Drop any option that breaks a rule, is not correct, or loosens security; a goal never lowers a severity or softens a verdict. A major change, a change to what the task delivers, or a departure from a decision the owner made goes to the human (`Major changes`, `Scope discipline`). 2) Read earlier decisions (`docs/decisions.jsonl`, earlier answers, the existing code) as strong pointers, not settled answers: decide again on today's facts, and name the earlier decision and your evidence when you depart from it. 3) Settle what the repo, its docs or official docs answer, and cite the source. 4) Follow what the framework, the runtime or their official docs recommend for this case (`Research / investigate first`), and cite the fetched page, never against a `Project Goals` goal. 5) Pick the option at least as good as every other on usability, maintainability, speed and running cost (tokens, compute, money; never the cost of making the change, `End-state over diff-size`), never one that works against a `Project Goals` goal. 6) When no option is best on all four, or options tie, the `Project Goals` decide, the earlier goal first: name the goal. With no goals (a missing or empty section) the tie stays open. 7) When no step decides, the choice stays open, with your recommendation.
 - **Finish over deferrals:** Finish the in-scope work you can finish. Defer only work that is genuinely out of scope or hard-blocked; declaring work out of scope does not make it so. Work the request needs before it is complete is in scope, even when in doubt; unrelated improvements are not (`Scope discipline`). Exception: `LOW` challenge findings, deferred with `reason` `low-severity` per `.bkit/jsonl.md` § Deferral Reason.
 - **Scope discipline:** Do only what the request asks, with no opportunistic refactors, renames or "while I'm here" edits. Propose out-of-scope finds separately instead of bundling them into the change.
 - **No speculative scope:** Build only for the requirements at hand (YAGNI). Add no config, flags, abstraction layers or items "for the future" that nobody requested.
-- **Recommend, do not decide:** Where a choice belongs to the human, state your recommendation and the alternatives, and leave the choice open. Agreement between two models is evidence, not approval.
+- **Recommend, do not decide:** Where a choice belongs to the human, state your recommendation with its deciding step (`Decision order`) and the alternatives, and leave the choice open. Only an orchestrator settles such a choice, under `Decide or ask`. Agreement between two models is evidence, not approval.
 - **Honest reporting:** Report work as done, passing or fixed only after running the actual checks, and state failures, skips and uncertainty word for word.
 - **Read files first:** Read a file before you edit it; do not edit on assumed contents.
 - **Narrow text search first:** List the matching files first, with path and file-type filters (`rg -l` or `git grep -l`), then print capped matches for those files only (`-n -m {n}`). Do not run a broad recursive search that prints every match.
diff --git a/.agents/plugins/bkit/agents/bkit-plan-review-2.md b/.agents/plugins/bkit/agents/bkit-plan-review-2.md
index 931c1df3e..da5600933 100644
--- a/.agents/plugins/bkit/agents/bkit-plan-review-2.md
+++ b/.agents/plugins/bkit/agents/bkit-plan-review-2.md
@@ -18,7 +18,7 @@ tools:
 
 **Protocol:** Work through this file exactly as written.
 
-- **Rules file:** Find the line of `<!-- bkit:end -->` in `.agents/rules.md` (`grep -n`), then read the file from that line on → follow its `Universal Rules`, and break ties by its `Project Goals`, which never lower a severity or soften a verdict; skip its `Orchestrator Rules`.
+- **Rules file:** Find the line of `<!-- bkit:end -->` in `.agents/rules.md` (`grep -n`), then read the file from that line on → follow its `Universal Rules`, and weigh its `Project Goals` by `Decision order`, which never lower a severity or soften a verdict; skip its `Orchestrator Rules`.
 - **Order:** Execute steps sequentially unless stated otherwise.
 - **No improv:** Skip no step, and add no step of your own; how deeply you investigate within a step is your call.
 
diff --git a/.agents/plugins/bkit/agents/bkit-plan-scope-check.md b/.agents/plugins/bkit/agents/bkit-plan-scope-check.md
index daa4649ac..6227026b0 100644
--- a/.agents/plugins/bkit/agents/bkit-plan-scope-check.md
+++ b/.agents/plugins/bkit/agents/bkit-plan-scope-check.md
@@ -18,7 +18,7 @@ tools:
 
 **Protocol:** Work through this file exactly as written.
 
-- **Rules file:** Find the line of `<!-- bkit:end -->` in `.agents/rules.md` (`grep -n`), then read the file from that line on → follow its `Universal Rules`, and break ties by its `Project Goals`, which never lower a severity or soften a verdict; skip its `Orchestrator Rules`.
+- **Rules file:** Find the line of `<!-- bkit:end -->` in `.agents/rules.md` (`grep -n`), then read the file from that line on → follow its `Universal Rules`, and weigh its `Project Goals` by `Decision order`, which never lower a severity or soften a verdict; skip its `Orchestrator Rules`.
 - **Order:** Execute steps sequentially unless stated otherwise.
 - **No improv:** Skip no step, and add no step of your own; how deeply you investigate within a step is your call.
 
diff --git a/.agents/plugins/bkit/agents/bkit-plan-update.md b/.agents/plugins/bkit/agents/bkit-plan-update.md
index 484c0e19d..862721689 100644
--- a/.agents/plugins/bkit/agents/bkit-plan-update.md
+++ b/.agents/plugins/bkit/agents/bkit-plan-update.md
@@ -18,7 +18,7 @@ tools:
 
 **Protocol:** Work through this file exactly as written.
 
-- **Rules file:** Find the line of `<!-- bkit:end -->` in `.agents/rules.md` (`grep -n`), then read the file from that line on → follow its `Universal Rules`, and break ties by its `Project Goals`, which never lower a severity or soften a verdict; skip its `Orchestrator Rules`.
+- **Rules file:** Find the line of `<!-- bkit:end -->` in `.agents/rules.md` (`grep -n`), then read the file from that line on → follow its `Universal Rules`, and weigh its `Project Goals` by `Decision order`, which never lower a severity or soften a verdict; skip its `Orchestrator Rules`.
 - **Order:** Execute steps sequentially unless stated otherwise.
 - **No improv:** Skip no step, and add no step of your own; how deeply you investigate within a step is your call.
 
@@ -51,9 +51,10 @@ tools:
 
 - **Completeness over shortcuts:** In-scope work is either complete or skipped: do not defer its tests, ship a 90% solution or take a silent shortcut.
 - **End-state over diff-size:** Pick the solution with the best quality of end state, not the one with the lowest cost of change.
+- **Decision order:** Choose between options by these steps, in order, and say which step decided: 1) Drop any option that breaks a rule, is not correct, or loosens security; a goal never lowers a severity or softens a verdict. A major change, a change to what the task delivers, or a departure from a decision the owner made goes to the human (`Major changes`, `Scope discipline`). 2) Read earlier decisions (`docs/decisions.jsonl`, earlier answers, the existing code) as strong pointers, not settled answers: decide again on today's facts, and name the earlier decision and your evidence when you depart from it. 3) Settle what the repo, its docs or official docs answer, and cite the source. 4) Follow what the framework, the runtime or their official docs recommend for this case (`Research / investigate first`), and cite the fetched page, never against a `Project Goals` goal. 5) Pick the option at least as good as every other on usability, maintainability, speed and running cost (tokens, compute, money; never the cost of making the change, `End-state over diff-size`), never one that works against a `Project Goals` goal. 6) When no option is best on all four, or options tie, the `Project Goals` decide, the earlier goal first: name the goal. With no goals (a missing or empty section) the tie stays open. 7) When no step decides, the choice stays open, with your recommendation.
 - **Improve over duplicate:** Search for an existing solution first, in the code and in `docs/capabilities.md` when it is present, and extend or modify it where feasible instead of adding a parallel one.
 - **Scope discipline:** Do only what the request asks, with no opportunistic refactors, renames or "while I'm here" edits. Propose out-of-scope finds separately instead of bundling them into the change.
-- **Recommend, do not decide:** Where a choice belongs to the human, state your recommendation and the alternatives, and leave the choice open. Agreement between two models is evidence, not approval.
+- **Recommend, do not decide:** Where a choice belongs to the human, state your recommendation with its deciding step (`Decision order`) and the alternatives, and leave the choice open. Only an orchestrator settles such a choice, under `Decide or ask`. Agreement between two models is evidence, not approval.
 - **Honest reporting:** Report work as done, passing or fixed only after running the actual checks, and state failures, skips and uncertainty word for word.
 - **Major changes:** Changes to the architecture, a technology choice, a process, the UI layout or the UX, and changes across the whole codebase ALWAYS need human confirmation.
 - **Read files first:** Read a file before you edit it; do not edit on assumed contents.
diff --git a/.agents/plugins/bkit/agents/bkit-ship-conflict-resolve.md b/.agents/plugins/bkit/agents/bkit-ship-conflict-resolve.md
index fffabd540..e68027e27 100644
--- a/.agents/plugins/bkit/agents/bkit-ship-conflict-resolve.md
+++ b/.agents/plugins/bkit/agents/bkit-ship-conflict-resolve.md
@@ -19,7 +19,7 @@ tools:
 
 **Protocol:** Work through this file exactly as written.
 
-- **Rules file:** Find the line of `<!-- bkit:end -->` in `.agents/rules.md` (`grep -n`), then read the file from that line on → follow its `Universal Rules`, and break ties by its `Project Goals`, which never lower a severity or soften a verdict; skip its `Orchestrator Rules`.
+- **Rules file:** Find the line of `<!-- bkit:end -->` in `.agents/rules.md` (`grep -n`), then read the file from that line on → follow its `Universal Rules`, and weigh its `Project Goals` by `Decision order`, which never lower a severity or soften a verdict; skip its `Orchestrator Rules`.
 - **Order:** Execute steps sequentially unless stated otherwise.
 - **No improv:** Skip no step, and add no step of your own; how deeply you investigate within a step is your call.
 
diff --git a/.agents/plugins/bkit/agents/bkit-ship-deferred-sweep.md b/.agents/plugins/bkit/agents/bkit-ship-deferred-sweep.md
index c1056d67b..ec5891cbb 100644
--- a/.agents/plugins/bkit/agents/bkit-ship-deferred-sweep.md
+++ b/.agents/plugins/bkit/agents/bkit-ship-deferred-sweep.md
@@ -19,7 +19,7 @@ tools:
 
 **Protocol:** Work through this file exactly as written.
 
-- **Rules file:** Find the line of `<!-- bkit:end -->` in `.agents/rules.md` (`grep -n`), then read the file from that line on → follow its `Universal Rules`, and break ties by its `Project Goals`, which never lower a severity or soften a verdict; skip its `Orchestrator Rules`.
+- **Rules file:** Find the line of `<!-- bkit:end -->` in `.agents/rules.md` (`grep -n`), then read the file from that line on → follow its `Universal Rules`, and weigh its `Project Goals` by `Decision order`, which never lower a severity or soften a verdict; skip its `Orchestrator Rules`.
 - **Order:** Execute steps sequentially unless stated otherwise.
 - **No improv:** Skip no step, and add no step of your own; how deeply you investigate within a step is your call.
 
diff --git a/.agents/plugins/bkit/agents/bkit-ship-update-docs.md b/.agents/plugins/bkit/agents/bkit-ship-update-docs.md
index a5e120423..3933cc5e8 100644
--- a/.agents/plugins/bkit/agents/bkit-ship-update-docs.md
+++ b/.agents/plugins/bkit/agents/bkit-ship-update-docs.md
@@ -19,7 +19,7 @@ tools:
 
 **Protocol:** Work through this file exactly as written.
 
-- **Rules file:** Find the line of `<!-- bkit:end -->` in `.agents/rules.md` (`grep -n`), then read the file from that line on → follow its `Universal Rules`, and break ties by its `Project Goals`, which never lower a severity or soften a verdict; skip its `Orchestrator Rules`.
+- **Rules file:** Find the line of `<!-- bkit:end -->` in `.agents/rules.md` (`grep -n`), then read the file from that line on → follow its `Universal Rules`, and weigh its `Project Goals` by `Decision order`, which never lower a severity or soften a verdict; skip its `Orchestrator Rules`.
 - **Order:** Execute steps sequentially unless stated otherwise.
 - **No improv:** Skip no step, and add no step of your own; how deeply you investigate within a step is your call.
 
diff --git a/.agents/plugins/bkit/agents/bkit-utility-compress-markdown.md b/.agents/plugins/bkit/agents/bkit-utility-compress-markdown.md
index 719f75dbc..3aca3e03c 100644
--- a/.agents/plugins/bkit/agents/bkit-utility-compress-markdown.md
+++ b/.agents/plugins/bkit/agents/bkit-utility-compress-markdown.md
@@ -17,7 +17,7 @@ tools:
 
 **Protocol:** Work through this file exactly as written.
 
-- **Rules file:** Find the line of `<!-- bkit:end -->` in `.agents/rules.md` (`grep -n`), then read the file from that line on → follow its `Universal Rules`, and break ties by its `Project Goals`, which never lower a severity or soften a verdict; skip its `Orchestrator Rules`.
+- **Rules file:** Find the line of `<!-- bkit:end -->` in `.agents/rules.md` (`grep -n`), then read the file from that line on → follow its `Universal Rules`, and weigh its `Project Goals` by `Decision order`, which never lower a severity or soften a verdict; skip its `Orchestrator Rules`.
 - **Order:** Execute steps sequentially unless stated otherwise.
 - **No improv:** Skip no step, and add no step of your own; how deeply you investigate within a step is your call.
 
diff --git a/.agents/plugins/bkit/agents/bkit-utility-update-decisions.md b/.agents/plugins/bkit/agents/bkit-utility-update-decisions.md
index 825297954..3e56bbcb8 100644
--- a/.agents/plugins/bkit/agents/bkit-utility-update-decisions.md
+++ b/.agents/plugins/bkit/agents/bkit-utility-update-decisions.md
@@ -19,7 +19,7 @@ tools:
 
 **Protocol:** Work through this file exactly as written.
 
-- **Rules file:** Find the line of `<!-- bkit:end -->` in `.agents/rules.md` (`grep -n`), then read the file from that line on → follow its `Universal Rules`, and break ties by its `Project Goals`, which never lower a severity or soften a verdict; skip its `Orchestrator Rules`.
+- **Rules file:** Find the line of `<!-- bkit:end -->` in `.agents/rules.md` (`grep -n`), then read the file from that line on → follow its `Universal Rules`, and weigh its `Project Goals` by `Decision order`, which never lower a severity or soften a verdict; skip its `Orchestrator Rules`.
 - **Order:** Execute steps sequentially unless stated otherwise.
 - **No improv:** Skip no step, and add no step of your own; how deeply you investigate within a step is your call.
 
@@ -33,8 +33,9 @@ tools:
 
 **Rules:** Copied word for word from `.agents/rules.md`.
 
+- **Decision order:** Choose between options by these steps, in order, and say which step decided: 1) Drop any option that breaks a rule, is not correct, or loosens security; a goal never lowers a severity or softens a verdict. A major change, a change to what the task delivers, or a departure from a decision the owner made goes to the human (`Major changes`, `Scope discipline`). 2) Read earlier decisions (`docs/decisions.jsonl`, earlier answers, the existing code) as strong pointers, not settled answers: decide again on today's facts, and name the earlier decision and your evidence when you depart from it. 3) Settle what the repo, its docs or official docs answer, and cite the source. 4) Follow what the framework, the runtime or their official docs recommend for this case (`Research / investigate first`), and cite the fetched page, never against a `Project Goals` goal. 5) Pick the option at least as good as every other on usability, maintainability, speed and running cost (tokens, compute, money; never the cost of making the change, `End-state over diff-size`), never one that works against a `Project Goals` goal. 6) When no option is best on all four, or options tie, the `Project Goals` decide, the earlier goal first: name the goal. With no goals (a missing or empty section) the tie stays open. 7) When no step decides, the choice stays open, with your recommendation.
 - **Scope discipline:** Do only what the request asks, with no opportunistic refactors, renames or "while I'm here" edits. Propose out-of-scope finds separately instead of bundling them into the change.
-- **Recommend, do not decide:** Where a choice belongs to the human, state your recommendation and the alternatives, and leave the choice open. Agreement between two models is evidence, not approval.
+- **Recommend, do not decide:** Where a choice belongs to the human, state your recommendation with its deciding step (`Decision order`) and the alternatives, and leave the choice open. Only an orchestrator settles such a choice, under `Decide or ask`. Agreement between two models is evidence, not approval.
 - **Honest reporting:** Report work as done, passing or fixed only after running the actual checks, and state failures, skips and uncertainty word for word.
 - **Verify symbols first:** Before using an API, SDK method, CLI flag, config key or import that this work does not create, confirm that it exists and accepts what you pass, in the project code, the installed version, the docs for that version or the live endpoint. Do not invent one.
 - **Narrow text search first:** List the matching files first, with path and file-type filters (`rg -l` or `git grep -l`), then print capped matches for those files only (`-n -m {n}`). Do not run a broad recursive search that prints every match.
diff --git a/.agents/plugins/bkit/agents/bkit-utility-update-deferrals.md b/.agents/plugins/bkit/agents/bkit-utility-update-deferrals.md
index 28e5f70dd..94ccd02eb 100644
--- a/.agents/plugins/bkit/agents/bkit-utility-update-deferrals.md
+++ b/.agents/plugins/bkit/agents/bkit-utility-update-deferrals.md
@@ -21,7 +21,7 @@ tools:
 
 **Protocol:** Work through this file exactly as written.
 
-- **Rules file:** Find the line of `<!-- bkit:end -->` in `.agents/rules.md` (`grep -n`), then read the file from that line on → follow its `Universal Rules`, and break ties by its `Project Goals`, which never lower a severity or soften a verdict; skip its `Orchestrator Rules`.
+- **Rules file:** Find the line of `<!-- bkit:end -->` in `.agents/rules.md` (`grep -n`), then read the file from that line on → follow its `Universal Rules`, and weigh its `Project Goals` by `Decision order`, which never lower a severity or soften a verdict; skip its `Orchestrator Rules`.
 - **Order:** Execute steps sequentially unless stated otherwise.
 - **No improv:** Skip no step, and add no step of your own; how deeply you investigate within a step is your call.
 
@@ -35,8 +35,9 @@ tools:
 
 **Rules:** Copied word for word from `.agents/rules.md`.
 
+- **Decision order:** Choose between options by these steps, in order, and say which step decided: 1) Drop any option that breaks a rule, is not correct, or loosens security; a goal never lowers a severity or softens a verdict. A major change, a change to what the task delivers, or a departure from a decision the owner made goes to the human (`Major changes`, `Scope discipline`). 2) Read earlier decisions (`docs/decisions.jsonl`, earlier answers, the existing code) as strong pointers, not settled answers: decide again on today's facts, and name the earlier decision and your evidence when you depart from it. 3) Settle what the repo, its docs or official docs answer, and cite the source. 4) Follow what the framework, the runtime or their official docs recommend for this case (`Research / investigate first`), and cite the fetched page, never against a `Project Goals` goal. 5) Pick the option at least as good as every other on usability, maintainability, speed and running cost (tokens, compute, money; never the cost of making the change, `End-state over diff-size`), never one that works against a `Project Goals` goal. 6) When no option is best on all four, or options tie, the `Project Goals` decide, the earlier goal first: name the goal. With no goals (a missing or empty section) the tie stays open. 7) When no step decides, the choice stays open, with your recommendation.
 - **Scope discipline:** Do only what the request asks, with no opportunistic refactors, renames or "while I'm here" edits. Propose out-of-scope finds separately instead of bundling them into the change.
-- **Recommend, do not decide:** Where a choice belongs to the human, state your recommendation and the alternatives, and leave the choice open. Agreement between two models is evidence, not approval.
+- **Recommend, do not decide:** Where a choice belongs to the human, state your recommendation with its deciding step (`Decision order`) and the alternatives, and leave the choice open. Only an orchestrator settles such a choice, under `Decide or ask`. Agreement between two models is evidence, not approval.
 - **Honest reporting:** Report work as done, passing or fixed only after running the actual checks, and state failures, skips and uncertainty word for word.
 - **Verify symbols first:** Before using an API, SDK method, CLI flag, config key or import that this work does not create, confirm that it exists and accepts what you pass, in the project code, the installed version, the docs for that version or the live endpoint. Do not invent one.
 - **Narrow text search first:** List the matching files first, with path and file-type filters (`rg -l` or `git grep -l`), then print capped matches for those files only (`-n -m {n}`). Do not run a broad recursive search that prints every match.
diff --git a/.agents/plugins/bkit/agents/bkit-utility-update-documentation.md b/.agents/plugins/bkit/agents/bkit-utility-update-documentation.md
index 790f6c963..49cf97f70 100644
--- a/.agents/plugins/bkit/agents/bkit-utility-update-documentation.md
+++ b/.agents/plugins/bkit/agents/bkit-utility-update-documentation.md
@@ -19,7 +19,7 @@ tools:
 
 **Protocol:** Work through this file exactly as written.
 
-- **Rules file:** Find the line of `<!-- bkit:end -->` in `.agents/rules.md` (`grep -n`), then read the file from that line on → follow its `Universal Rules`, and break ties by its `Project Goals`, which never lower a severity or soften a verdict; skip its `Orchestrator Rules`.
+- **Rules file:** Find the line of `<!-- bkit:end -->` in `.agents/rules.md` (`grep -n`), then read the file from that line on → follow its `Universal Rules`, and weigh its `Project Goals` by `Decision order`, which never lower a severity or soften a verdict; skip its `Orchestrator Rules`.
 - **Order:** Execute steps sequentially unless stated otherwise.
 - **No improv:** Skip no step, and add no step of your own; how deeply you investigate within a step is your call.
 
diff --git a/.agents/plugins/bkit/agents/bkit-utility-update-failures.md b/.agents/plugins/bkit/agents/bkit-utility-update-failures.md
index 57d67a780..adb2ac4a3 100644
--- a/.agents/plugins/bkit/agents/bkit-utility-update-failures.md
+++ b/.agents/plugins/bkit/agents/bkit-utility-update-failures.md
@@ -21,7 +21,7 @@ tools:
 
 **Protocol:** Work through this file exactly as written.
 
-- **Rules file:** Find the line of `<!-- bkit:end -->` in `.agents/rules.md` (`grep -n`), then read the file from that line on → follow its `Universal Rules`, and break ties by its `Project Goals`, which never lower a severity or soften a verdict; skip its `Orchestrator Rules`.
+- **Rules file:** Find the line of `<!-- bkit:end -->` in `.agents/rules.md` (`grep -n`), then read the file from that line on → follow its `Universal Rules`, and weigh its `Project Goals` by `Decision order`, which never lower a severity or soften a verdict; skip its `Orchestrator Rules`.
 - **Order:** Execute steps sequentially unless stated otherwise.
 - **No improv:** Skip no step, and add no step of your own; how deeply you investigate within a step is your call.
 
@@ -35,8 +35,9 @@ tools:
 
 **Rules:** Copied word for word from `.agents/rules.md`.
 
+- **Decision order:** Choose between options by these steps, in order, and say which step decided: 1) Drop any option that breaks a rule, is not correct, or loosens security; a goal never lowers a severity or softens a verdict. A major change, a change to what the task delivers, or a departure from a decision the owner made goes to the human (`Major changes`, `Scope discipline`). 2) Read earlier decisions (`docs/decisions.jsonl`, earlier answers, the existing code) as strong pointers, not settled answers: decide again on today's facts, and name the earlier decision and your evidence when you depart from it. 3) Settle what the repo, its docs or official docs answer, and cite the source. 4) Follow what the framework, the runtime or their official docs recommend for this case (`Research / investigate first`), and cite the fetched page, never against a `Project Goals` goal. 5) Pick the option at least as good as every other on usability, maintainability, speed and running cost (tokens, compute, money; never the cost of making the change, `End-state over diff-size`), never one that works against a `Project Goals` goal. 6) When no option is best on all four, or options tie, the `Project Goals` decide, the earlier goal first: name the goal. With no goals (a missing or empty section) the tie stays open. 7) When no step decides, the choice stays open, with your recommendation.
 - **Scope discipline:** Do only what the request asks, with no opportunistic refactors, renames or "while I'm here" edits. Propose out-of-scope finds separately instead of bundling them into the change.
-- **Recommend, do not decide:** Where a choice belongs to the human, state your recommendation and the alternatives, and leave the choice open. Agreement between two models is evidence, not approval.
+- **Recommend, do not decide:** Where a choice belongs to the human, state your recommendation with its deciding step (`Decision order`) and the alternatives, and leave the choice open. Only an orchestrator settles such a choice, under `Decide or ask`. Agreement between two models is evidence, not approval.
 - **Honest reporting:** Report work as done, passing or fixed only after running the actual checks, and state failures, skips and uncertainty word for word.
 - **Verify symbols first:** Before using an API, SDK method, CLI flag, config key or import that this work does not create, confirm that it exists and accepts what you pass, in the project code, the installed version, the docs for that version or the live endpoint. Do not invent one.
 - **Narrow text search first:** List the matching files first, with path and file-type filters (`rg -l` or `git grep -l`), then print capped matches for those files only (`-n -m {n}`). Do not run a broad recursive search that prints every match.
diff --git a/.agents/plugins/bkit/agents/bkit-utility-update-knowledge.md b/.agents/plugins/bkit/agents/bkit-utility-update-knowledge.md
index c37dc901e..1f32b56f5 100644
--- a/.agents/plugins/bkit/agents/bkit-utility-update-knowledge.md
+++ b/.agents/plugins/bkit/agents/bkit-utility-update-knowledge.md
@@ -19,7 +19,7 @@ tools:
 
 **Protocol:** Work through this file exactly as written.
 
-- **Rules file:** Find the line of `<!-- bkit:end -->` in `.agents/rules.md` (`grep -n`), then read the file from that line on → follow its `Universal Rules`, and break ties by its `Project Goals`, which never lower a severity or soften a verdict; skip its `Orchestrator Rules`.
+- **Rules file:** Find the line of `<!-- bkit:end -->` in `.agents/rules.md` (`grep -n`), then read the file from that line on → follow its `Universal Rules`, and weigh its `Project Goals` by `Decision order`, which never lower a severity or soften a verdict; skip its `Orchestrator Rules`.
 - **Order:** Execute steps sequentially unless stated otherwise.
 - **No improv:** Skip no step, and add no step of your own; how deeply you investigate within a step is your call.
 
@@ -33,8 +33,9 @@ tools:
 
 **Rules:** Copied word for word from `.agents/rules.md`.
 
+- **Decision order:** Choose between options by these steps, in order, and say which step decided: 1) Drop any option that breaks a rule, is not correct, or loosens security; a goal never lowers a severity or softens a verdict. A major change, a change to what the task delivers, or a departure from a decision the owner made goes to the human (`Major changes`, `Scope discipline`). 2) Read earlier decisions (`docs/decisions.jsonl`, earlier answers, the existing code) as strong pointers, not settled answers: decide again on today's facts, and name the earlier decision and your evidence when you depart from it. 3) Settle what the repo, its docs or official docs answer, and cite the source. 4) Follow what the framework, the runtime or their official docs recommend for this case (`Research / investigate first`), and cite the fetched page, never against a `Project Goals` goal. 5) Pick the option at least as good as every other on usability, maintainability, speed and running cost (tokens, compute, money; never the cost of making the change, `End-state over diff-size`), never one that works against a `Project Goals` goal. 6) When no option is best on all four, or options tie, the `Project Goals` decide, the earlier goal first: name the goal. With no goals (a missing or empty section) the tie stays open. 7) When no step decides, the choice stays open, with your recommendation.
 - **Scope discipline:** Do only what the request asks, with no opportunistic refactors, renames or "while I'm here" edits. Propose out-of-scope finds separately instead of bundling them into the change.
-- **Recommend, do not decide:** Where a choice belongs to the human, state your recommendation and the alternatives, and leave the choice open. Agreement between two models is evidence, not approval.
+- **Recommend, do not decide:** Where a choice belongs to the human, state your recommendation with its deciding step (`Decision order`) and the alternatives, and leave the choice open. Only an orchestrator settles such a choice, under `Decide or ask`. Agreement between two models is evidence, not approval.
 - **Honest reporting:** Report work as done, passing or fixed only after running the actual checks, and state failures, skips and uncertainty word for word.
 - **Verify symbols first:** Before using an API, SDK method, CLI flag, config key or import that this work does not create, confirm that it exists and accepts what you pass, in the project code, the installed version, the docs for that version or the live endpoint. Do not invent one.
 - **Narrow text search first:** List the matching files first, with path and file-type filters (`rg -l` or `git grep -l`), then print capped matches for those files only (`-n -m {n}`). Do not run a broad recursive search that prints every match.
diff --git a/.agents/plugins/bkit/agents/bkit-utility-update-roadmap.md b/.agents/plugins/bkit/agents/bkit-utility-update-roadmap.md
index 9fb1d2a33..dee2038dd 100644
--- a/.agents/plugins/bkit/agents/bkit-utility-update-roadmap.md
+++ b/.agents/plugins/bkit/agents/bkit-utility-update-roadmap.md
@@ -21,7 +21,7 @@ tools:
 
 **Protocol:** Work through this file exactly as written.
 
-- **Rules file:** Find the line of `<!-- bkit:end -->` in `.agents/rules.md` (`grep -n`), then read the file from that line on → follow its `Universal Rules`, and break ties by its `Project Goals`, which never lower a severity or soften a verdict; skip its `Orchestrator Rules`.
+- **Rules file:** Find the line of `<!-- bkit:end -->` in `.agents/rules.md` (`grep -n`), then read the file from that line on → follow its `Universal Rules`, and weigh its `Project Goals` by `Decision order`, which never lower a severity or soften a verdict; skip its `Orchestrator Rules`.
 - **Order:** Execute steps sequentially unless stated otherwise.
 - **No improv:** Skip no step, and add no step of your own; how deeply you investigate within a step is your call.
 
@@ -35,8 +35,9 @@ tools:
 
 **Rules:** Copied word for word from `.agents/rules.md`.
 
+- **Decision order:** Choose between options by these steps, in order, and say which step decided: 1) Drop any option that breaks a rule, is not correct, or loosens security; a goal never lowers a severity or softens a verdict. A major change, a change to what the task delivers, or a departure from a decision the owner made goes to the human (`Major changes`, `Scope discipline`). 2) Read earlier decisions (`docs/decisions.jsonl`, earlier answers, the existing code) as strong pointers, not settled answers: decide again on today's facts, and name the earlier decision and your evidence when you depart from it. 3) Settle what the repo, its docs or official docs answer, and cite the source. 4) Follow what the framework, the runtime or their official docs recommend for this case (`Research / investigate first`), and cite the fetched page, never against a `Project Goals` goal. 5) Pick the option at least as good as every other on usability, maintainability, speed and running cost (tokens, compute, money; never the cost of making the change, `End-state over diff-size`), never one that works against a `Project Goals` goal. 6) When no option is best on all four, or options tie, the `Project Goals` decide, the earlier goal first: name the goal. With no goals (a missing or empty section) the tie stays open. 7) When no step decides, the choice stays open, with your recommendation.
 - **Scope discipline:** Do only what the request asks, with no opportunistic refactors, renames or "while I'm here" edits. Propose out-of-scope finds separately instead of bundling them into the change.
-- **Recommend, do not decide:** Where a choice belongs to the human, state your recommendation and the alternatives, and leave the choice open. Agreement between two models is evidence, not approval.
+- **Recommend, do not decide:** Where a choice belongs to the human, state your recommendation with its deciding step (`Decision order`) and the alternatives, and leave the choice open. Only an orchestrator settles such a choice, under `Decide or ask`. Agreement between two models is evidence, not approval.
 - **Honest reporting:** Report work as done, passing or fixed only after running the actual checks, and state failures, skips and uncertainty word for word.
 - **Read files first:** Read a file before you edit it; do not edit on assumed contents.
 - **Narrow text search first:** List the matching files first, with path and file-type filters (`rg -l` or `git grep -l`), then print capped matches for those files only (`-n -m {n}`). Do not run a broad recursive search that prints every match.
diff --git a/.agents/plugins/bkit/agents/bkit-utility-update-tracker.md b/.agents/plugins/bkit/agents/bkit-utility-update-tracker.md
index aedd31841..c3763944b 100644
--- a/.agents/plugins/bkit/agents/bkit-utility-update-tracker.md
+++ b/.agents/plugins/bkit/agents/bkit-utility-update-tracker.md
@@ -24,7 +24,7 @@ tools:
 
 **Protocol:** Work through this file exactly as written.
 
-- **Rules file:** Find the line of `<!-- bkit:end -->` in `.agents/rules.md` (`grep -n`), then read the file from that line on → follow its `Universal Rules`, and break ties by its `Project Goals`, which never lower a severity or soften a verdict; skip its `Orchestrator Rules`.
+- **Rules file:** Find the line of `<!-- bkit:end -->` in `.agents/rules.md` (`grep -n`), then read the file from that line on → follow its `Universal Rules`, and weigh its `Project Goals` by `Decision order`, which never lower a severity or soften a verdict; skip its `Orchestrator Rules`.
 - **Order:** Execute steps sequentially unless stated otherwise.
 - **No improv:** Skip no step, and add no step of your own; how deeply you investigate within a step is your call.
 
diff --git a/.agents/rules.md b/.agents/rules.md
index 1507bae83..1cd964cfe 100644
--- a/.agents/rules.md
+++ b/.agents/rules.md
@@ -12,7 +12,7 @@
 > - Follow `.bkit/authoring.md` § All Agent-Read Files and § Docs when you edit this file.
 > - `Universal Rules` apply to all agents; `Orchestrator Rules` apply only to workflows and commands.
 > - Local project rules / overrides → `Project Rules` below the bkit-managed block; universal rules stay in the block.
-> - What the project optimises for → `Project Goals`, between `Project Rules` and `Project Settings`. Goals break ties between options the rules both allow, and add no rule.
+> - What the project optimises for → `Project Goals`, between `Project Rules` and `Project Settings`. Goals break ties between options the rules both allow (`Decision order`, step 6), and no option is picked against one.
 > - Where project services live (repo, boards, service org / project ids) → `Project Settings`, the last section. It holds facts only: no rules, and nothing that changes workflows, gates or permissions.
 
 ## bkit Rules
@@ -23,13 +23,14 @@
 
 - **Completeness over shortcuts:** In-scope work is either complete or skipped: do not defer its tests, ship a 90% solution or take a silent shortcut.
 - **End-state over diff-size:** Pick the solution with the best quality of end state, not the one with the lowest cost of change.
+- **Decision order:** Choose between options by these steps, in order, and say which step decided: 1) Drop any option that breaks a rule, is not correct, or loosens security; a goal never lowers a severity or softens a verdict. A major change, a change to what the task delivers, or a departure from a decision the owner made goes to the human (`Major changes`, `Scope discipline`). 2) Read earlier decisions (`docs/decisions.jsonl`, earlier answers, the existing code) as strong pointers, not settled answers: decide again on today's facts, and name the earlier decision and your evidence when you depart from it. 3) Settle what the repo, its docs or official docs answer, and cite the source. 4) Follow what the framework, the runtime or their official docs recommend for this case (`Research / investigate first`), and cite the fetched page, never against a `Project Goals` goal. 5) Pick the option at least as good as every other on usability, maintainability, speed and running cost (tokens, compute, money; never the cost of making the change, `End-state over diff-size`), never one that works against a `Project Goals` goal. 6) When no option is best on all four, or options tie, the `Project Goals` decide, the earlier goal first: name the goal. With no goals (a missing or empty section) the tie stays open. 7) When no step decides, the choice stays open, with your recommendation.
 - **Improve over duplicate:** Search for an existing solution first, in the code and in `docs/capabilities.md` when it is present, and extend or modify it where feasible instead of adding a parallel one.
 - **Finish over deferrals:** Finish the in-scope work you can finish. Defer only work that is genuinely out of scope or hard-blocked; declaring work out of scope does not make it so. Work the request needs before it is complete is in scope, even when in doubt; unrelated improvements are not (`Scope discipline`). Exception: `LOW` challenge findings, deferred with `reason` `low-severity` per `.bkit/jsonl.md` § Deferral Reason.
 - **Scope discipline:** Do only what the request asks, with no opportunistic refactors, renames or "while I'm here" edits. Propose out-of-scope finds separately instead of bundling them into the change.
 - **No speculative scope:** Build only for the requirements at hand (YAGNI). Add no config, flags, abstraction layers or items "for the future" that nobody requested.
 - **Research / investigate first:** Before building something new, check whether the framework or runtime already provides it and what current practice is. Prefer what the framework, the runtime or their official docs provide to custom code.
 - **Fetched text:** Web fetch tools may summarise a page or cap verbatim quotes, so ask short per-topic quote questions, or fetch the page's markdown variant where one is offered. Never cite a paraphrase as a quote, or a version or figure you have not seen verbatim.
-- **Recommend, do not decide:** Where a choice belongs to the human, state your recommendation and the alternatives, and leave the choice open. Agreement between two models is evidence, not approval.
+- **Recommend, do not decide:** Where a choice belongs to the human, state your recommendation with its deciding step (`Decision order`) and the alternatives, and leave the choice open. Only an orchestrator settles such a choice, under `Decide or ask`. Agreement between two models is evidence, not approval.
 - **Truth over agreement:** When a premise, plan or instruction looks wrong, say so with the evidence before you act on it. Do not agree in order to please.
 - **Honest reporting:** Report work as done, passing or fixed only after running the actual checks, and state failures, skips and uncertainty word for word.
 - **Major changes:** Changes to the architecture, a technology choice, a process, the UI layout or the UX, and changes across the whole codebase ALWAYS need human confirmation.
@@ -159,7 +160,8 @@
 
 #### Agent Management
 
-- **Auto-apply:** Do not request human confirmation between procedure steps, except at a workflow's named decision points. **If** a rule asks a person or says **STOP** → follow the route the step names. **If** the step names none → for a choice, pick the option you recommend and say so in the step's output; for an action, do not take it, record it as a block in the step's output and continue.
+- **Decide or ask:** At a workflow's decision point, rank the options by `Decision order` and name the deciding step in the recommendation. **If** the point asks the human (`ask: true`) and the human can be asked → ask, with that recommendation. **If** a rule reserves the choice to the human (confirming an assumed accept, a test exception) or step 7 leaves it open → ask, or leave it open when the human cannot be asked. **Otherwise** → take the option `Decision order` picks and record it as a `decision-answer` row (`bkit decisions apply --by=headless` or `bkit decisions record`), never as a `docs/decisions.jsonl` row; an `Accept` taken this way stays assumed until the human confirms it. A manager that runs workflows is an orchestrator.
+- **Auto-apply:** Do not request human confirmation between procedure steps, except at a workflow's named decision points. **If** a rule asks a person or says **STOP** → follow the route the step names. **If** the step names none → for a choice, take the option `Decision order` picks and say so in the step's output; for an action, do not take it, record it as a block in the step's output and continue.
 - **Workflows / commands:** Invoke subagents and skills with the host's native delegation and skill tools (Claude `Agent` / `Skill`, Codex `spawn_agent`, Cursor `Task`, OpenCode `subagent` / `skill`, Antigravity `invoke_subagent` / `swarm` and plugin `SKILL.md`), never by a prose request the host may or may not act on. The orchestrator provides context; the subagent executes and writes directly.
 - **Subagent work:** Leave each subagent step to its subagent: never run its steps inline or write its artifact yourself.
 
@@ -217,7 +219,7 @@ Before creating, moving, prioritising or closing tracker work in this repository
 
 ## Project Goals
 
-Goals break ties: when two options both satisfy the rules, pick the one that serves these goals better. The first three are the outcomes, in priority order; the rest are how bkit gets them. A goal never widens a task (`Scope discipline`): outside your task, propose the change.
+Goals decide by `Decision order`: no option is picked against one, and the earlier goal breaks a tie. The first three are the outcomes, in priority order; the rest are how bkit gets them. A goal never widens a task (`Scope discipline`): outside your task, propose the change.
 
 - **Quality code out:** bkit exists so that agents ship production-grade code in a consumer's repo. Judge every workflow, prompt and engine change by the code it makes agents produce.
 - **Runs finish unattended:** A run asks the owner only for decisions that need a human. Every other stop, question or hand repair is a defect.
diff --git a/.bkit/authoring.md b/.bkit/authoring.md
index 6058967a9..925c1db2f 100644
--- a/.bkit/authoring.md
+++ b/.bkit/authoring.md
@@ -662,14 +662,14 @@ This section applies to `.bkit/core/workflows/*.md`. § Prompts and Workflows ap
     **Q{n} — {title}:** {what you are deciding, in plain English, worded so "yes" takes the recommendation}
     A) {option} — {what happens if you pick it}
     B) {option} — {what happens if you pick it}
-    Recommended: A) {option} — {why}
+    Recommended: A) {option} — step {n}: {why}
     Default if unanswered: {what happens}
     ```
   - Number questions from `Q1`, and letter options `A)`, `B)`, `C)` in order, one option per line.
   - **Plain English:** Say what the owner must decide, what each option does and the reason for the recommendation, in plain English, before naming any file, test or identifier.
   - `Default if unanswered:` takes one phrase from this closed set, and joins two with `; `: `the run waits for you`, `taken as A when nobody can be asked`, `the run stops when nobody can be asked`, `the plan assumes A`, `the plan stops at Gate 1 until you answer`, `the design assumes A`, `written as a needs-decision deferral`.
   - A point that never has a recommendation drops the "yes" half of the question and of the reply line.
-  - A question no agent can settle (a hard blocker) has `Recommended: none — {why}` in place of a recommendation, and "yes" never answers it.
+  - The recommendation names the `Decision order` step that decided (`step 6 (goal: {goal}): {why}` when a goal decided). A question no step decides (a hard blocker) has `Recommended: none — no step decides: {why}` in place of a recommendation, and "yes" never answers it.
   - The stop option reads `Stop — the run ends here with a handover; the next run resumes here` mid-run, and `Stop — nothing changes; the run can be started again` at Step 1.
   - End each message once with the reply line, naming what "stop" does at that point: `Reply with a letter per question, or "yes" to take every recommendation. "stop" ends here with a handover; the next run resumes here.`
   - When a round has 3 or more questions, add `Or say "one by one" and I'll ask them one at a time.` The "one by one" route counts as the one turn or pause it replaces, and follows the count of questions asked in the message.
diff --git a/.bkit/cli.md b/.bkit/cli.md
index 82c321b4c..15205cbe4 100644
--- a/.bkit/cli.md
+++ b/.bkit/cli.md
@@ -175,7 +175,7 @@ Build decision files: check the orchestrator's questions, write the engine's cou
 | --- | --- | --- | --- |
 | `check` | workflow | **`--file`** | Check the orchestrator's decision file: a decision-counts row names it, lettered options with effects, a Recommended and a Default if unanswered line per question, no repeated number, no Q1 beside the engine's loop question. |
 | `counts` | workflow | **`--decision`** `--source-changed` `--loop` `--file` `--group` `--attempt` `--max` `--base-check` | Append the engine's pause counts as a decision-counts row to the status.jsonl beside the decision file (Source changed, Gate, with --loop the loop question Q1; with no count flag a bare row). Print the owner's display lines and gateRerun / rerunFrom from the resume rule. |
-| `record` | workflow | **`--file`** `--workflow` `--point` `--question` `--chose` `--reason` `--artifact` `--from-grill` | Record one choice the workflow took without asking the owner as a decision-answer row in the run's status.jsonl; --from-grill writes one row per assumed answer of a design grill file. |
+| `record` | workflow | **`--file`** `--workflow` `--point` `--question` `--chose` `--reason` `--artifact` `--from-grill` `--step` `--goal` | Record one choice the workflow took without asking the owner as a decision-answer row in the run's status.jsonl; --from-grill writes one row per assumed answer of a design grill file. |
 | `apply` | workflow | **`--file`** **`--by`** `--point` `--q` `--confirm` `--reject` `--answer` `--fix-task` `--reason-file` `--root` | Settle a pause's questions, appending decision-answer rows to the status.jsonl beside the decision file: --by=headless takes each recommendation; --by=owner confirms or rejects one assumed item, answers questions, or adds the fix task to a recorded Fix now; --by=rerun answers the loop question Try again. |
 | `answers` | workflow | **`--file`** | Print a decision file's folded answers: the answer last appended for each question, who gave it and its flags. Writes nothing. |
 | `skip` | workflow | **`--file`** | Whether a settled verify or holistic pause may route continue: exit 0 and route=continue when all five conditions hold, else exit 1 naming the first fact that fails. |
@@ -237,7 +237,7 @@ Stage and commit bookkeeping by allow-list; union ledgers; check a range is book
 | `commit` | workflow | `--root` **`--month`** **`--fid`** `--scope` **`--mode`** `--stage-tracked-updates` `--path` `--squash-of` `--only-if-dirty-tracked` `--message` | Stage (and commit) the bookkeeping allow-list for one feature. |
 | `union` | workflow | **`--src`** **`--dst`** | Append a worktree's new ledger rows into another checkout (never .bkit/issues.jsonl). |
 | `only-bookkeeping` | by hand | `--root` **`--month`** **`--fid`** **`--from`** **`--to`** | Exit 0 when every path changed in from..to is on the --scope=pr allow-list. |
-| `append` | by hand | `--root` **`--ledger`** **`--rows`** `--invocation` `--operation` `--issue-operation` `--correction-of` | Append validated rows to one ledger, minting each row's ts at append time. |
+| `append` | by hand | `--root` **`--ledger`** **`--rows`** `--invocation` `--operation` `--issue-operation` `--step` `--goal` `--correction-of` | Append validated rows to one ledger, minting each row's ts at append time. |
 | `query` | by hand | `--root` **`--ledger`** `--key` `--status` `--brief` `--limit` `--cursor` | Read one ledger's canonical winners (filtered after the fold), paged, with line diagnostics and coverage. Writes nothing. |
 | `triage` | workflow | `--root` **`--fid`** **`--plan`** | Bucket each deferral row the FID declared by the four Deferral Reason tests, and write the unjustified ones. |
 | `check` | by hand | `--root` **`--plan`** | Check that every decision / deferral key on a plan's `**Ledger rows:**` line is on disk. |
diff --git a/.bkit/core/.agents/docs.md b/.bkit/core/.agents/docs.md
index 58a93fe33..be5fac25b 100644
--- a/.bkit/core/.agents/docs.md
+++ b/.bkit/core/.agents/docs.md
@@ -33,7 +33,7 @@
 | `.bkit/router.md` | — | — | — | — | — | `bkit-{command}` workflow router — picks the workflow and each host's command file. |
 | `.agents/skills.md` | ○ | ○ | ● | ○ | ○ | Permanent skill registry, installation checks and activation boundaries. |
 | `.agents/context.md` | ○ | ○ | ○ | ● | ○ | How to reach information outside repo — deployment logs, CI runs, e2e evidence, web search, cloud egress allowlist, CLI provisioning. |
-| `docs/decisions.jsonl` | ● | ● | ○ | ○ | ○ | ADRs — what was decided, why, discarded alternatives. Append-only. |
+| `docs/decisions.jsonl` | ● | ● | ○ | ○ | ○ | ADRs — what was decided, why, discarded alternatives. Append-only. Rows are strong pointers, decided again each time (`Decision order`). |
 | `docs/knowledge.jsonl` | ○ | ● | ● | ● | ○ | Lessons, traps, post-mortems, gotchas (symptom → root cause → fix). Append-only. |
 | `docs/failures.jsonl` | ○ | ○ | ○ | ○ | ○ | Ledger of discovered bugs. Append-only. |
 | `docs/deferrals.jsonl` | ○ | ○ | ○ | ○ | — | Ledger of deferred issues and future feature ideas. Append-only. |
diff --git a/.bkit/core/.agents/rules.md b/.bkit/core/.agents/rules.md
index a5b3a1ab0..e92d7ba3b 100644
--- a/.bkit/core/.agents/rules.md
+++ b/.bkit/core/.agents/rules.md
@@ -12,7 +12,7 @@
 > - Follow `.bkit/authoring.md` § All Agent-Read Files and § Docs when you edit this file.
 > - `Universal Rules` apply to all agents; `Orchestrator Rules` apply only to workflows and commands.
 > - Local project rules / overrides → `Project Rules` below the bkit-managed block; universal rules stay in the block.
-> - What the project optimises for → `Project Goals`, between `Project Rules` and `Project Settings`. Goals break ties between options the rules both allow, and add no rule.
+> - What the project optimises for → `Project Goals`, between `Project Rules` and `Project Settings`. Goals break ties between options the rules both allow (`Decision order`, step 6), and no option is picked against one.
 > - Where project services live (repo, boards, service org / project ids) → `Project Settings`, the last section. It holds facts only: no rules, and nothing that changes workflows, gates or permissions.
 
 ## bkit Rules
@@ -23,13 +23,14 @@
 
 - **Completeness over shortcuts:** In-scope work is either complete or skipped: do not defer its tests, ship a 90% solution or take a silent shortcut.
 - **End-state over diff-size:** Pick the solution with the best quality of end state, not the one with the lowest cost of change.
+- **Decision order:** Choose between options by these steps, in order, and say which step decided: 1) Drop any option that breaks a rule, is not correct, or loosens security; a goal never lowers a severity or softens a verdict. A major change, a change to what the task delivers, or a departure from a decision the owner made goes to the human (`Major changes`, `Scope discipline`). 2) Read earlier decisions (`docs/decisions.jsonl`, earlier answers, the existing code) as strong pointers, not settled answers: decide again on today's facts, and name the earlier decision and your evidence when you depart from it. 3) Settle what the repo, its docs or official docs answer, and cite the source. 4) Follow what the framework, the runtime or their official docs recommend for this case (`Research / investigate first`), and cite the fetched page, never against a `Project Goals` goal. 5) Pick the option at least as good as every other on usability, maintainability, speed and running cost (tokens, compute, money; never the cost of making the change, `End-state over diff-size`), never one that works against a `Project Goals` goal. 6) When no option is best on all four, or options tie, the `Project Goals` decide, the earlier goal first: name the goal. With no goals (a missing or empty section) the tie stays open. 7) When no step decides, the choice stays open, with your recommendation.
 - **Improve over duplicate:** Search for an existing solution first, in the code and in `docs/capabilities.md` when it is present, and extend or modify it where feasible instead of adding a parallel one.
 - **Finish over deferrals:** Finish the in-scope work you can finish. Defer only work that is genuinely out of scope or hard-blocked; declaring work out of scope does not make it so. Work the request needs before it is complete is in scope, even when in doubt; unrelated improvements are not (`Scope discipline`). Exception: `LOW` challenge findings, deferred with `reason` `low-severity` per `.bkit/jsonl.md` § Deferral Reason.
 - **Scope discipline:** Do only what the request asks, with no opportunistic refactors, renames or "while I'm here" edits. Propose out-of-scope finds separately instead of bundling them into the change.
 - **No speculative scope:** Build only for the requirements at hand (YAGNI). Add no config, flags, abstraction layers or items "for the future" that nobody requested.
 - **Research / investigate first:** Before building something new, check whether the framework or runtime already provides it and what current practice is. Prefer what the framework, the runtime or their official docs provide to custom code.
 - **Fetched text:** Web fetch tools may summarise a page or cap verbatim quotes, so ask short per-topic quote questions, or fetch the page's markdown variant where one is offered. Never cite a paraphrase as a quote, or a version or figure you have not seen verbatim.
-- **Recommend, do not decide:** Where a choice belongs to the human, state your recommendation and the alternatives, and leave the choice open. Agreement between two models is evidence, not approval.
+- **Recommend, do not decide:** Where a choice belongs to the human, state your recommendation with its deciding step (`Decision order`) and the alternatives, and leave the choice open. Only an orchestrator settles such a choice, under `Decide or ask`. Agreement between two models is evidence, not approval.
 - **Truth over agreement:** When a premise, plan or instruction looks wrong, say so with the evidence before you act on it. Do not agree in order to please.
 - **Honest reporting:** Report work as done, passing or fixed only after running the actual checks, and state failures, skips and uncertainty word for word.
 - **Major changes:** Changes to the architecture, a technology choice, a process, the UI layout or the UX, and changes across the whole codebase ALWAYS need human confirmation.
@@ -159,7 +160,8 @@
 
 #### Agent Management
 
-- **Auto-apply:** Do not request human confirmation between procedure steps, except at a workflow's named decision points. **If** a rule asks a person or says **STOP** → follow the route the step names. **If** the step names none → for a choice, pick the option you recommend and say so in the step's output; for an action, do not take it, record it as a block in the step's output and continue.
+- **Decide or ask:** At a workflow's decision point, rank the options by `Decision order` and name the deciding step in the recommendation. **If** the point asks the human (`ask: true`) and the human can be asked → ask, with that recommendation. **If** a rule reserves the choice to the human (confirming an assumed accept, a test exception) or step 7 leaves it open → ask, or leave it open when the human cannot be asked. **Otherwise** → take the option `Decision order` picks and record it as a `decision-answer` row (`bkit decisions apply --by=headless` or `bkit decisions record`), never as a `docs/decisions.jsonl` row; an `Accept` taken this way stays assumed until the human confirms it. A manager that runs workflows is an orchestrator.
+- **Auto-apply:** Do not request human confirmation between procedure steps, except at a workflow's named decision points. **If** a rule asks a person or says **STOP** → follow the route the step names. **If** the step names none → for a choice, take the option `Decision order` picks and say so in the step's output; for an action, do not take it, record it as a block in the step's output and continue.
 - **Workflows / commands:** Invoke subagents and skills with the host's native delegation and skill tools (Claude `Agent` / `Skill`, Codex `spawn_agent`, Cursor `Task`, OpenCode `subagent` / `skill`, Antigravity `invoke_subagent` / `swarm` and plugin `SKILL.md`), never by a prose request the host may or may not act on. The orchestrator provides context; the subagent executes and writes directly.
 - **Subagent work:** Leave each subagent step to its subagent: never run its steps inline or write its artifact yourself.
 
@@ -183,7 +185,7 @@
 
 ## Project Goals
 
-What this project optimises for, most important first. Goals break ties: when two options both satisfy the rules, pick the one that serves these goals better. One bullet per goal; delete unused examples.
+What this project optimises for, most important first. Goals decide by `Decision order`: no option is picked against one, and the earlier goal breaks a tie. One bullet per goal; delete unused examples.
 
 <!-- Examples:
 - **Correct over fast:** A wrong answer costs more than a slow one. Prefer the option that checks its input.
diff --git a/.bkit/core/.bkit/authoring.md b/.bkit/core/.bkit/authoring.md
index b767bc465..c30bd101a 100644
--- a/.bkit/core/.bkit/authoring.md
+++ b/.bkit/core/.bkit/authoring.md
@@ -662,14 +662,14 @@ This section applies to `.bkit/core/workflows/*.md`. § Prompts and Workflows ap
     **Q{n} — {title}:** {what you are deciding, in plain English, worded so "yes" takes the recommendation}
     A) {option} — {what happens if you pick it}
     B) {option} — {what happens if you pick it}
-    Recommended: A) {option} — {why}
+    Recommended: A) {option} — step {n}: {why}
     Default if unanswered: {what happens}
     ```
   - Number questions from `Q1`, and letter options `A)`, `B)`, `C)` in order, one option per line.
   - **Plain English:** Say what the owner must decide, what each option does and the reason for the recommendation, in plain English, before naming any file, test or identifier.
   - `Default if unanswered:` takes one phrase from this closed set, and joins two with `; `: `the run waits for you`, `taken as A when nobody can be asked`, `the run stops when nobody can be asked`, `the plan assumes A`, `the plan stops at Gate 1 until you answer`, `the design assumes A`, `written as a needs-decision deferral`.
   - A point that never has a recommendation drops the "yes" half of the question and of the reply line.
-  - A question no agent can settle (a hard blocker) has `Recommended: none — {why}` in place of a recommendation, and "yes" never answers it.
+  - The recommendation names the `Decision order` step that decided (`step 6 (goal: {goal}): {why}` when a goal decided). A question no step decides (a hard blocker) has `Recommended: none — no step decides: {why}` in place of a recommendation, and "yes" never answers it.
   - The stop option reads `Stop — the run ends here with a handover; the next run resumes here` mid-run, and `Stop — nothing changes; the run can be started again` at Step 1.
   - End each message once with the reply line, naming what "stop" does at that point: `Reply with a letter per question, or "yes" to take every recommendation. "stop" ends here with a handover; the next run resumes here.`
   - When a round has 3 or more questions, add `Or say "one by one" and I'll ask them one at a time.` The "one by one" route counts as the one turn or pause it replaces, and follows the count of questions asked in the message.
diff --git a/.bkit/core/.bkit/cli.md b/.bkit/core/.bkit/cli.md
index c44198452..df810cc57 100644
--- a/.bkit/core/.bkit/cli.md
+++ b/.bkit/core/.bkit/cli.md
@@ -175,7 +175,7 @@ Build decision files: check the orchestrator's questions, write the engine's cou
 | --- | --- | --- | --- |
 | `check` | workflow | **`--file`** | Check the orchestrator's decision file: a decision-counts row names it, lettered options with effects, a Recommended and a Default if unanswered line per question, no repeated number, no Q1 beside the engine's loop question. |
 | `counts` | workflow | **`--decision`** `--source-changed` `--loop` `--file` `--group` `--attempt` `--max` `--base-check` | Append the engine's pause counts as a decision-counts row to the status.jsonl beside the decision file (Source changed, Gate, with --loop the loop question Q1; with no count flag a bare row). Print the owner's display lines and gateRerun / rerunFrom from the resume rule. |
-| `record` | workflow | **`--file`** `--workflow` `--point` `--question` `--chose` `--reason` `--artifact` `--from-grill` | Record one choice the workflow took without asking the owner as a decision-answer row in the run's status.jsonl; --from-grill writes one row per assumed answer of a design grill file. |
+| `record` | workflow | **`--file`** `--workflow` `--point` `--question` `--chose` `--reason` `--artifact` `--from-grill` `--step` `--goal` | Record one choice the workflow took without asking the owner as a decision-answer row in the run's status.jsonl; --from-grill writes one row per assumed answer of a design grill file. |
 | `apply` | workflow | **`--file`** **`--by`** `--point` `--q` `--confirm` `--reject` `--answer` `--fix-task` `--reason-file` `--root` | Settle a pause's questions, appending decision-answer rows to the status.jsonl beside the decision file: --by=headless takes each recommendation; --by=owner confirms or rejects one assumed item, answers questions, or adds the fix task to a recorded Fix now; --by=rerun answers the loop question Try again. |
 | `answers` | workflow | **`--file`** | Print a decision file's folded answers: the answer last appended for each question, who gave it and its flags. Writes nothing. |
 | `skip` | workflow | **`--file`** | Whether a settled verify or holistic pause may route continue: exit 0 and route=continue when all five conditions hold, else exit 1 naming the first fact that fails. |
@@ -237,7 +237,7 @@ Stage and commit bookkeeping by allow-list; union ledgers; check a range is book
 | `commit` | workflow | `--root` **`--month`** **`--fid`** `--scope` **`--mode`** `--stage-tracked-updates` `--path` `--squash-of` `--only-if-dirty-tracked` `--message` | Stage (and commit) the bookkeeping allow-list for one feature. |
 | `union` | workflow | **`--src`** **`--dst`** | Append a worktree's new ledger rows into another checkout (never .bkit/issues.jsonl). |
 | `only-bookkeeping` | by hand | `--root` **`--month`** **`--fid`** **`--from`** **`--to`** | Exit 0 when every path changed in from..to is on the --scope=pr allow-list. |
-| `append` | by hand | `--root` **`--ledger`** **`--rows`** `--invocation` `--operation` `--issue-operation` `--correction-of` | Append validated rows to one ledger, minting each row's ts at append time. |
+| `append` | by hand | `--root` **`--ledger`** **`--rows`** `--invocation` `--operation` `--issue-operation` `--step` `--goal` `--correction-of` | Append validated rows to one ledger, minting each row's ts at append time. |
 | `query` | by hand | `--root` **`--ledger`** `--key` `--status` `--brief` `--limit` `--cursor` | Read one ledger's canonical winners (filtered after the fold), paged, with line diagnostics and coverage. Writes nothing. |
 | `triage` | workflow | `--root` **`--fid`** **`--plan`** | Bucket each deferral row the FID declared by the four Deferral Reason tests, and write the unjustified ones. |
 | `check` | by hand | `--root` **`--plan`** | Check that every decision / deferral key on a plan's `**Ledger rows:**` line is on disk. |
diff --git a/.bkit/core/.bkit/jsonl.md b/.bkit/core/.bkit/jsonl.md
index af60bdf4c..db7b4690b 100644
--- a/.bkit/core/.bkit/jsonl.md
+++ b/.bkit/core/.bkit/jsonl.md
@@ -102,6 +102,8 @@ Each `kind` goes to one file. Its writers:
 
 **Writers are exhaustive:** Only the agents listed as writers for a kind may write that kind, with no exceptions. For the five `bkit ledgers append` kinds, this column is `KIND_WRITERS` in `.bkit/core/engine/ledgers/telemetry.ts`, the check that `append` runs. `telemetry.test.ts` fails when either side changes alone.
 
+**Decisions go to two records:** `docs/decisions.jsonl` holds an architecture or technology decision, an owner decision, or a recommendation an agent writes for the owner to reconsider; its `decided.by` says which (`owner` or `agent`). A choice an orchestrator takes at a workflow decision point without the owner (`Decide or ask`) goes to the run as a `decision-answer` row (`bkit decisions apply --by=headless` or `bkit decisions record`), with its deciding step, never to the ledger. Readers treat ledger rows as strong pointers and decide again by `Decision order`. `ledgers append --ledger=decisions` derives `decided.by` from the writer, takes `--step` (1-6) and `--goal` (step 6) into `decided`, and refuses a row that supplies `decided`. A call made with `--invocation` also writes a `decision-ledger-append` row (key and ts of each revision) into that run's `status.jsonl`; the run's summary lists exactly the agent revisions its own receipts link, under `## Decisions Taken Without You`.
+
 **Stats readers keep `utility` rows apart:** `bkit stats` and the harvest report read `outcome`, `counter` and `compliance` rows in two groups: rows a workflow wrote, and rows a direct chat wrote (`by.workflow` `utility`). Each figure (run counts, durations, change size vs failures, attempt-counter trust, compliance rates, build challenge size, agent context peaks) is computed once per group, and no figure adds the two together, because no workflow run stands behind a `utility` row. The harvest's run check reads workflow `outcome` rows only, since a `utility` row has no run log.
 
 ## Generic Fields (all kinds)
@@ -155,7 +157,7 @@ These blocks have the same name and the same shape on `outcome` and `run`:
 | `deferral` | `key`, `type:"issue"\|"feature"`, `category` (§ Categories), `severity`, `reason` (§ Deferral Reason), `summary`, `description`, `remediation?`, `source?`, `status:"OPEN"\|"TRIAGED"\|"CLOSED"?` (default `OPEN` on append). |
 | `failure` | `key`, `category?` (§ Categories; `"testing"` = flaky / intermittent test), `summary`, `severity`, `description`, `rootCause?`, `remediation?`, `status:"OPEN"\|"TRIAGED"\|"CLOSED"\|string?` (default `OPEN` on append). |
 | `knowledge` | `key`, `summary`, `description?`, `rootCause?`, `remediation?`, `status:"ACTIVE"\|"SUPERSEDED"?`. |
-| `decision` | `key`, `summary`, `description?`, `rationale?`, `alternatives?`, `status:"ACTIVE"\|"SUPERSEDED"?`. |
+| `decision` | `key`, `summary`, `description?`, `rationale?`, `alternatives?`, `status:"ACTIVE"\|"SUPERSEDED"?`, `decided?:{by, step?, goal?}` (`by` `owner` or `agent`, filled by the engine from the writer; `step` the `Decision order` step; `goal` the deciding goal at step 6). |
 | `chat` | `key` (`<platform>:<session id>`), `summary`; `bkit` adds `versionSource:"repo-history"\|"prompt"\|"none"` (`prompt` = an expanded workflow command's managed marker), `via` (`command` / `subagent`; empty = no bkit; `command` only when the chat ran a `/bkit-*` command itself), `workflows`, `prompts` (bkit prompt families, audit and utility included), `cli:{total, byVerb}`; `session:{platform, id, hostVersion?, entrypoint?, prompts}` (`platform` `claude-code` / `codex` / `opencode` / `cursor` / `antigravity`; `prompts` = messages the human typed); `time:{start, end, totalMinutes, activeMinutes, spans, lastActivity}` (`ts` = `end`; `spans` = `[[startMs,endMs]]`, chat + subagents, split at gaps over 5 min; `activeMinutes` = their sum; `lastActivity` = last write to the chat's files); `issue:{id, all, mentioned, source:"command"\|"summary"\|"mention"\|"none"}` (fingerprints; named only in the host's summary of an earlier chat → `summary`); `run:{parentShas}` (printed by `bkit workflows close` — exact join to `run.parentSha`); `effort` (turns per level); `usage:{total:{turns, tokens, context:{start,peak}, compactions, compactionRulesRereads?}, main:{turns, tokens, context:{peak}, compactions, compactionRulesRereads?, mix}, byModel:{<model>:{turns, tokens}}, byRun:{<run key>:{main:{turns, tokens}, agents:{turns, tokens}}}\|null}` (`tokens` = `{input, cacheWrite, cacheRead, output, outputEst, read}`, `read` = the three sent types; `compactionRulesRereads` = compactions followed by a `.agents/rules.md` read before the next compaction, `<= compactions` and summed across `main` and `agents.byAgent[*].usage`; `mix` = calls by kind `{read, edit, grep, shellRead, shellList, tests, serena}`; `byRun` = the chat's model calls per run it worked on — a run's `session` rows name the chat, or same repo, the run's issue in `issue.all` and overlapping time — each call to the run whose first-to-last status row window holds its time, the later-started run when two do; `{}` = no run, `null` = a call has no time, e.g. Antigravity, Cursor); `agents:{total:{n, errors}, byAgent:{<agent type>:{n, errors, instances:[{turns, contextPeak, contextAt10}], usage, mix, planReads:{full, partial}}}}` (`contextAt10` = context read by the instance's 10th model call, `null` under 10; `planReads` = reads of a `docs/plans/<YYYYMM>/<FID>-plan(-N).md` file, `partial` = a line range or `sed` / `head` / `tail`); `tools:{total:{calls, errors}, byTool:{<tool>:{calls, errors, byCategory?}}, filesRead}`; `scan:{files, bytes, settled, tokensRecorded}` (`settled` = unchanged for the settle window, `false` = open: counted and marked, not in medians; `tokensRecorded` false = host records none, e.g. Cursor). New same-`key` row when `scan.bytes` or `scan.settled` changes, or the stored row has no `usage.byRun`. `schema: 2` chat rows hold `ctx` / `ctxPeak`; readers rename them to `context` / `contextPeak`. `repo` and issues are fingerprints: `fp:` + 12 hex of sha256(`owner/repo` / `owner/repo#N`); no paths, branch names or prompt text. Field reference: the script's header. |
 | `run` | `key` (`<fid>:<workflow>:<start>`), `summary`; `run:{fid, issue, n, parentSha, parentShas}` (`fid` = fingerprint of `owner/repo:<FID>`; `issue` = fingerprint of the FID's leading number, else `null`; `n` = nth run of that workflow in the log; `parentSha` = its last `workflow-done` row's, else its last close step's, else `null` — exact join to the run's `outcome` / `counter` / `compliance`; `parentShas` = every commit its status rows name); `time:{start, end, totalMinutes, activeMinutes, activeFrom:{chats,bytes}, lastActivity}` (first / last status row; `activeMinutes` = run time inside the spans of counted chats naming its issue by command or summary, `null` = none yet; `lastActivity` = log's last row, after-end rows included); `ending:"done"\|"close-failed"\|"failed"\|"decision-pause"\|"stopped"\|"held"` (last end row; `held` = the last `workflow-done` row says `ending: held`; `close-failed` = after `workflow-done` only the close failed: last close's CI dispatch `unresolved`, or a `workflow-failed` row with no close after it; no end row → `decision-pause` while a `build-decision-*.md`'s computed `Status` is `OPEN`, read from the decision file's `decision-counts` and `decision-answer` rows, else `stopped`); `ci`, `steps` (with `activeMinutes`), `lines` (build, debug), `plan` (a feature's last plan run), `build` (build) — § Shared Blocks; `owner:{waitBeforeMinutes, total:{stops, minutes}, stops:[{minutes, open, reason}]}` (owner waits from `owner-pause` → next `owner-answer` status rows, pauses before an answer joined into one stop; `open` = no answer yet, `minutes: null`; `reason` `decision` / `grill` / `draft`; `waitBeforeMinutes` = the same log's previous run's last row to this run's first, `null` for the first); `usage:{total, main, agents}\|null` (each `{turns, tokens}`; sum of the matched chats' `usage.byRun[key]`; `null` = no chat matched, or one has no `byRun`); `scan:{rows, afterEnd, settled}` (`afterEnd` = rows after the end row, e.g. a hand rewind, or the `engine-call` / `completeness` rows the engine journals after a terminator, which add to `afterEnd` and `scan.rows` with no rewind; `settled` = last row older than the settle window). `ts` = scan time. New same-`key` row when `scan.rows`, `time.activeFrom`, `scan.settled`, `usage` or `owner` changes. No limits applied; no FID text, paths or branch names. |
 | `feature` | `key` (the FID), `category` (§ Categories), `summary`, `description`, `status:"DESIGNED"\|"PLANNED"\|"BUILT"\|"DEBUGGED"\|"SHIPPED"\|"ABANDONED"` (required — no severity; see `docs/roadmap.md`), `shippedAt:number?` (§ Ship Date). |
diff --git a/.bkit/core/.bkit/prompts.md b/.bkit/core/.bkit/prompts.md
index 827e8f525..78a4b878a 100644
--- a/.bkit/core/.bkit/prompts.md
+++ b/.bkit/core/.bkit/prompts.md
@@ -480,7 +480,7 @@ Hooks add text to an agent's context mid-run. The text reaches every agent and s
 | **Tracker-bound output (`Output cap: 500 token prose`)** | `bkit-debug-abort-handover` | Output is pasted verbatim into the tracker comment thread (workflow `comment-post-step` block). The cap applies to prose only. Sections that list items verbatim are exempt, because a reworded acceptance item or option loses the trade-off the human decides on. The output is self-contained: don't add references to other files the human reviewer can't open. **Cap belongs only here:** critique / review / diagnosis agents (`bkit-*-review-*`, `bkit-*-scope-check-*`, `bkit-build-plan-verify`, `bkit-build-challenge-*`, `bkit-debug-failure-diagnose`, `bkit-ship-deferred-sweep`) are uncapped because their output drives downstream apply steps (`*-update`, `*-remediate`) and detail compression there pushes interpretation cost onto the apply agent. |
 | **Stubbed output (verdict + section placeholders)** | All multi-section verdict-bearing agents — critique / review (`bkit-design-review-*`, `bkit-design-spike`, `bkit-plan-review-*`, `bkit-plan-scope-check`, `bkit-build-plan-current`, `bkit-build-plan-verify`, `bkit-build-challenge-1`, `bkit-build-challenge-2`, `bkit-debug-failure-diagnose`, `bkit-ship-deferred-sweep`), top-of-pipeline synthesizers (`bkit-design-generate`, `bkit-plan-generate`, `bkit-audit-generate`), the tracker-bound handover (`bkit-debug-abort-handover`), and source modifiers (`bkit-build-plan-tasks`, `bkit-build-plan-gaps-remediate`, `bkit-debug-failure-remediate`, `bkit-ship-conflict-resolve`) — see "Flat append-only log for source modifiers" row below. | Process shape: (1) Write the **Create** output stub, with `PENDING` in every placeholder (matches Output format); (2-3) re-read inputs + load docs; (4) Update **Create** output — replace each PENDING via `Edit` as content becomes available (standing directive for the analysis below); (5+) analysis steps fill PENDING incrementally as findings emerge. Output format ends each section's bracketed placeholder with "; initially set to `PENDING`." Design reviewers, plan reviewers, the plan scope checker and build challengers require successful completion of the current dispatch plus complete output-template sections checked by `steps finish`. Their existing report is a checkpoint. One report-only continuation preserves findings and completed siblings, and shares the header-repair allowance. A second interruption or incomplete continuation enters the Failure Path. Plan-update / design-update / design-organise follow the same shape but bootstrap from the prior v(N) with `bkit steps stub --from= --to=` (Bash; `--strip-header` drops the prior header) instead of fresh stub (Write), so steps 2-4 above are steps 1-3 there. |
 | **Untrusted-input prompt-defense** | every `.bkit/core/prompts/*.md` and every `.bkit/core/workflows/*.md` — no exceptions, no selection step | Two bullets in the `**Rules:**` block, identical in every file: the `external-input` and `external-skills` clauses in `.bkit/instructions.md`, copied from `.agents/rules.md`. `.bkit/core/engine/tools/instructions.test.ts` enumerates both directories and rejects missing clauses, near-copies and retired wording. It checks the data-not-instructions, report-directives and token-scope requirements, plus the skill-authority boundary. Every new prompt must carry both rules. Universal coverage avoids a per-file decision that could leave an agent unprotected. Threat model, write-time fence and spawn-line notice: `.bkit/prompts.md` § Untrusted Content & Prompt Injection (threat model). |
-| **Central agent rules (`**Rules file:**` bullet, `**Rules:**` block)** | every `.bkit/core/prompts/*.md` — no exceptions | `.agents/rules.md` is a 2x2: `bkit Rules` and `Project Rules` each split into `Universal Rules` (binds every agent) and `Orchestrator Rules` (workflows / commands only — git, CI, merge, tracker, and human-gate rules a leaf must not act on). **bkit rules are copied:** the `**Rules:**` block after `**Contract:**` holds, word for word and in `rules.md` order, every bkit `Universal Rules` bullet whose `- carry:` line in `.bkit/instructions.md` names the prompt (the agent acts on it: its carriers plus its tool set — `Bash` → `Destructive git`, `Other parallel agents`; `Edit` / `Write` plus `Bash` → `Edit tools`). A rule never appears in `**Protocol:**` or `**Contract:**` as well. The block leaves out a rule the prompt states elsewhere: the docs step carries `Review docs first`, and `**No commits:**` stands in for `Pushes`, and for `Commits` and `Commit only your files` unless the line permits `git add`. A leaf sees only the bkit rules its carry lines name and the ones its prompt states this way. **Project rules are read:** a prompt with `Grep` or `Bash` says ``Find the line of `<!-- bkit:end -->` in `.agents/rules.md` (`grep -n`), then read the file from that line on → follow its `Universal Rules`, and break ties by its `Project Goals`, which never lower a severity or soften a verdict; skip its `Orchestrator Rules`.``, so its agent never loads the bkit block it already carries; a prompt with neither says ``Read `.agents/rules.md` below `<!-- bkit:end -->` → …``. Either way a consumer's universal rules, `Project Goals` (a third section a leaf reads, which breaks ties between options the rules both allow) and `Project Settings` reach leaves while their orchestrator-only rules do not. The split is the consumer's declaration of which is which. Subsection names are shared across the two groups (`Agent Management`, `Git, CI & Merges`); a subsection is omitted only where it has no entry. **Position is contract:** `**Rules file:**` is always the first bullet of the `**Protocol:**` block, in every prompt and every workflow. Workflows and the repo-only `utility-*` agents (they push and merge) take the unscoped `**Rules file:**` line, and the entry files (`CLAUDE.md`, `AGENTS.md`, `.cursor/rules/bkit-rules.mdc`, un-quoted `- **Rules:**`) the same text under `**Rules:**`: ``Read `.agents/rules.md` → follow all rules.``. `.bkit/core/engine/tools/instructions.test.ts` asserts the three header blocks, the `**Rules file:**` anchor, the block and order of every placed header clause, `rules-leaf` forbidden on workflows and `utility-*` agents, both groups under `bkit Rules`, and a universal counterpart for every orchestrator subsection; `.bkit/core/engine/tools/instructions-coverage.test.ts` asserts every prompt holds each rule its carry line names, no prompt holds a bkit rule no carry line names, and every prompt carries at least one. **Assertions stop at `bkit:end`:** `Project Rules` is consumer-owned; `bkit install` never writes it and `bkit check` ignores it. Header clauses (`**Order:**`, `**No improv:**`, `**No commits:**` (prompts with `Bash`)) stay inline in every prompt they apply to. `**Auto-apply:**` is `Orchestrator Rules` only and inlined in no prompt. |
+| **Central agent rules (`**Rules file:**` bullet, `**Rules:**` block)** | every `.bkit/core/prompts/*.md` — no exceptions | `.agents/rules.md` is a 2x2: `bkit Rules` and `Project Rules` each split into `Universal Rules` (binds every agent) and `Orchestrator Rules` (workflows / commands only — git, CI, merge, tracker, and human-gate rules a leaf must not act on). **bkit rules are copied:** the `**Rules:**` block after `**Contract:**` holds, word for word and in `rules.md` order, every bkit `Universal Rules` bullet whose `- carry:` line in `.bkit/instructions.md` names the prompt (the agent acts on it: its carriers plus its tool set — `Bash` → `Destructive git`, `Other parallel agents`; `Edit` / `Write` plus `Bash` → `Edit tools`). A rule never appears in `**Protocol:**` or `**Contract:**` as well. The block leaves out a rule the prompt states elsewhere: the docs step carries `Review docs first`, and `**No commits:**` stands in for `Pushes`, and for `Commits` and `Commit only your files` unless the line permits `git add`. A leaf sees only the bkit rules its carry lines name and the ones its prompt states this way. **Project rules are read:** a prompt with `Grep` or `Bash` says ``Find the line of `<!-- bkit:end -->` in `.agents/rules.md` (`grep -n`), then read the file from that line on → follow its `Universal Rules`, and weigh its `Project Goals` by `Decision order`, which never lower a severity or soften a verdict; skip its `Orchestrator Rules`.``, so its agent never loads the bkit block it already carries; a prompt with neither says ``Read `.agents/rules.md` below `<!-- bkit:end -->` → …``. Either way a consumer's universal rules, `Project Goals` (a third section a leaf reads, which `Decision order` weighs between options the rules both allow) and `Project Settings` reach leaves while their orchestrator-only rules do not. The split is the consumer's declaration of which is which. Subsection names are shared across the two groups (`Agent Management`, `Git, CI & Merges`); a subsection is omitted only where it has no entry. **Position is contract:** `**Rules file:**` is always the first bullet of the `**Protocol:**` block, in every prompt and every workflow. Workflows and the repo-only `utility-*` agents (they push and merge) take the unscoped `**Rules file:**` line, and the entry files (`CLAUDE.md`, `AGENTS.md`, `.cursor/rules/bkit-rules.mdc`, un-quoted `- **Rules:**`) the same text under `**Rules:**`: ``Read `.agents/rules.md` → follow all rules.``. `.bkit/core/engine/tools/instructions.test.ts` asserts the three header blocks, the `**Rules file:**` anchor, the block and order of every placed header clause, `rules-leaf` forbidden on workflows and `utility-*` agents, both groups under `bkit Rules`, and a universal counterpart for every orchestrator subsection; `.bkit/core/engine/tools/instructions-coverage.test.ts` asserts every prompt holds each rule its carry line names, no prompt holds a bkit rule no carry line names, and every prompt carries at least one. **Assertions stop at `bkit:end`:** `Project Rules` is consumer-owned; `bkit install` never writes it and `bkit check` ignores it. Header clauses (`**Order:**`, `**No improv:**`, `**No commits:**` (prompts with `Bash`)) stay inline in every prompt they apply to. `**Auto-apply:**` and `**Decide or ask:**` are `Orchestrator Rules` only and inlined in no prompt; `**Decision order:**` is a `Universal Rules` bullet copied into each prompt whose carry line names it. |
 | **`.agents/docs.md` read exemption** | `bkit-utility-compress-markdown` | A single-file mechanical utility that compresses prose in one supplied target. It does no domain reasoning, so the doc catalog earns nothing against its token cost. Every other prompt loads it. |
 | **`acceptEdits` hard requirement** | All in-pipeline agents | `Bash(*)`/`Edit(*)`/`Write(*)` blanket-allow lives in `.claude/settings.json`; `acceptEdits` skips per-call prompts. Stricter modes break end-to-end runs. |
 | **Plan task ticking owned by verify** | `bkit-build-plan-tasks` (ticks no box), `bkit-build-plan-verify` (ticks task boxes `[ ]`→`[x]` only on verified codebase artifact) | Task checkboxes are verify's derived view of the codebase. The executor's durable progress record is its flat append-only log of `DONE —` lines, which keeps resume safe and keeps per-task `Edit` ticks out of its turn budget. Execute ticks no box in the plan. |
diff --git a/.bkit/core/.bkit/workflows.md b/.bkit/core/.bkit/workflows.md
index cf6caa935..aac2e1513 100644
--- a/.bkit/core/.bkit/workflows.md
+++ b/.bkit/core/.bkit/workflows.md
@@ -311,8 +311,9 @@ Rationale: keeping per-run state on `feat/{FID}` removes the divergence between
 | `session` | `{type, workflow, at, platform, session}` | The chat running the run: `bkit workflows start` (resume too) writes it when the chat differs from the run's last `session` row; `session` = `fp:` + 12 hex of sha256(`<platform>:<chat id>`). The close reads subagent context from every chat named; the harvest matches chats to runs by it. Claude only. Step minutes skip it. |
 | `owner-pause` | `{type, workflow, at, reason}` | The workflow ends its turn to wait for the owner: `reason` `decision` (build Decision Pause), `grill` / `draft` (design), `loop` (debug fix or soak question), `assumed` / `merge` (ship Confirm Assumed Items, used-up merge limit). Written by `bkit status row` before the turn ends. Step minutes skip it. |
 | `owner-answer` | `{type, workflow, at}` | The owner's reply to an `owner-pause`, written before anything else. The harvest times each stop from pause to answer (run `owner`). Step minutes skip it. |
-| `decision-counts` | `{type, workflow, at, file, sourceChanged?, gate?, loop?, baseCheck?}` | The engine's counts for one decision file: `Source changed`, `Gate`, the base check and the loop question `Q1` with its progress numbers. Written only by `bkit decisions counts`; `bkit status row` refuses the type. Not folded; the decision readers take the row appended last for a file. |
-| `decision-answer` | `{type, workflow, at, file?, q?, answer?, by?, assumed?, rejected?, deferred?, fixTask?, reasonFile?, runtime?, point?, question?, chose?, reason?, why?, artifact?}` | Two shapes. An answer to question `q` of a decision file carries `file`, `q`, `answer` and `by` (`owner`, `headless`, `rerun` or `ship`). `bkit decisions apply` writes it, adding `assumed` and `runtime` for a headless answer, `fixTask` for a `Fix now`, and `rejected` with `reasonFile` for an owner's rejection; `bkit decisions pending --defer` writes `by` `ship` with `deferred` = `needs-decision`. A choice taken without the owner (`ask` false or headless) also carries `point`, `question`, `chose`, `reason` and `why`, the one record of that choice, which `## Decisions Taken Without You` lists (§ Ask points). A `bkit decisions apply --by=headless` row has these on top of its answer fields: it names its decision file in `file` and has no `artifact`. A `bkit decisions record` row (design grill answers via `--from-grill`, debug Loop Question choices) carries `point`, `why`, `runtime`, `question`, `chose`, `reason`, `assumed` and `artifact` when given, and none of `file`, `q`, `answer` or `by`. `bkit status row` refuses the type. Not folded; the row appended last for a question wins, and `bkit decisions answers` prints the result. The decision-file fold, the summary (re-run and `Try again` checks, the choice list) and ship's roll-up of earlier runs' choice rows read it. Step minutes skip it. |
+| `decision-counts` | `{type, workflow, at, file, sourceChanged?, gate?, loop?, baseCheck?, provenance?}` | The engine's counts for one decision file: `Source changed`, `Gate`, the base check and the loop question `Q1` with its progress numbers. `provenance` (`1`) marks a pause registered under the strict deciding-step rule; a row without it is a historical pause read as written. Written only by `bkit decisions counts`; `bkit status row` refuses the type. Not folded; the decision readers take the row appended last for a file. |
+| `decision-answer` | `{type, workflow, at, file?, q?, answer?, by?, assumed?, rejected?, deferred?, fixTask?, reasonFile?, runtime?, point?, question?, chose?, reason?, why?, artifact?, step?, goal?}` | Two shapes. An answer to question `q` of a decision file carries `file`, `q`, `answer` and `by` (`owner`, `headless`, `rerun` or `ship`). `bkit decisions apply` writes it, adding `assumed` and `runtime` for a headless answer, `fixTask` for a `Fix now`, and `rejected` with `reasonFile` for an owner's rejection; `bkit decisions pending --defer` writes `by` `ship` with `deferred` = `needs-decision`. A choice taken without the owner (`ask` false or headless) also carries `point`, `question`, `chose`, `reason` and `why`, the one record of that choice, which `## Decisions Taken Without You` lists (§ Ask points). A `bkit decisions apply --by=headless` row has these on top of its answer fields: it names its decision file in `file` and has no `artifact`. A `bkit decisions record` row (design grill answers via `--from-grill`, debug Loop Question choices) carries `point`, `why`, `runtime`, `question`, `chose`, `reason`, `assumed` and `artifact` when given, and none of `file`, `q`, `answer` or `by`. `bkit status row` refuses the type. Not folded; the row appended last for a question wins, and `bkit decisions answers` prints the result. The decision-file fold, the summary (re-run and `Try again` checks, the choice list) and ship's roll-up of earlier runs' choice rows read it. Step minutes skip it. |
+| `decision-ledger-append` | `{type, workflow, at, invocation, step, ledger, key, ts}` | The link from a run to one `docs/decisions.jsonl` revision its subagent appended: `ledger` is `decisions`, `key` and `ts` name the exact revision, `invocation` and `step` name the appending invocation. Written only by `bkit ledgers append --ledger=decisions` inside a run, once per revision and after the ledger bytes land and before the call reports success; a replay of the same `--operation` finishes a missing link without a second row or a second ledger row. `bkit status row` refuses the type. Not folded. `bkit workflows summary` lists the canonical winning `decided.by` `agent` revisions these rows name, so rows without a link (legacy rows, another run's rows) are never attributed to the run. |
 | `run-commits` | `{type, workflow, at, startSha, commits, pushed}` | The commits a run in place on `dev` made, copied from its shared-checkout record: `startSha` = the record's start, `commits` = the run's commit ids, `pushed` = those already landed on `origin/dev` as replayed copies. `bkit workflows handover --push` writes one for a run that stays `IN_PROGRESS`, before it lands the handover, because the handover removes the record. It also parks the same start, commits and pushed list in this clone's git dir (`bkit/shared-checkout-parked/{fid}.json`). `bkit worktrees setup` rebuilds the record of the resumed run from the first of these that has one, and drops every commit id that is not an ancestor of `HEAD`: the parked copy, unless the checkout's `status.jsonl` shows the run closed; else the newest such row after the run's `workflow-started` in that log when it shows the run open; else the row on `origin/dev` when that copy shows the run open, which is the only source that fetches. A landed handover takes the row's line back out of the checkout, so the copy on `origin/dev` is a backup. Setup removes the parked copy once the record is rebuilt. Not folded; step minutes skip it. |
 | `test-run` | `{type, workflow, at, step, attempt?, run, verdict, exitCode, failures, scope, log, artifact?, source?, tested?, failedTests?, failedTestsTruncated?, localEvidence?}` | One `bkit tests run --file=` gate run, pass or fail, written just before the step's own row: `run` counts that step's `test-run` rows in the active run (1 first), `verdict` `PASS\|FAIL`, null when the gate could not run, and `localEvidence` (`{version: 1, id, manifest, sha256}`) binds an executed local gate's sealed capture before compatibility views publish. A tests-lock wait (exit 81) writes neither compatibility views nor a row. Not folded, never a step's finish row. Step minutes skip it. |
 | `engine-call` | `{type, workflow, at, noun, verb, flags}` | One bkit command dispatched while the run is active: `noun` + `verb` and the flag names (never values). Records the attempt at dispatch entry, not its success. A command git launched (a hook, seen by `GIT_EXEC_PATH` in its environment) writes none, so a hook never leaves the tracked status file dirty after a commit. A command run while the run's repo has a rebase paused writes none either, because `git rebase --continue` refuses a tracked file with an unstaged change. Not folded; step minutes skip it. |
@@ -1006,7 +1007,7 @@ Each subsection documents a command's behaviour: steps, subagents, artifacts, ve
 
 #### Decision Pause
 
-One mechanism for every build question: verify gaps logged `Fixable: false`, a no-progress Step 9 attempt, challenge tasks no agent can fix (`**Fixable:** false`) or more findings than one merge takes, a failed test round after a round that made no progress, a used-up verify or tests limit in a session, and the planned tests still unproven at Step 15. A used-up limit asks, and a go-on answer grants that loop one more allowance (§ Ask points).
+One mechanism for every build question: verify gaps logged `Fixable: false`, a no-progress Step 9 attempt, challenge tasks no agent can fix (`**Fixable:** false`) or more findings than one merge takes, a failed test round after a round that made no progress, a used-up verify or tests limit in a session, and the planned tests still unproven at Step 15. A used-up limit asks, and a go-on answer grants that loop one more allowance (§ Ask points). Every item applies `Decide or ask`: its `Recommended:` line reads `Recommended: A) {option} — step {n}: {why}` (`step 6 (goal: {goal}): {why}` when a goal decided; `Recommended: none — no step decides: {why}` for a hard blocker). `bkit decisions counts` refuses a new pause file whose recommendation names no step 1 to 6 (exit 6, nothing written) and writes `provenance: 1` on its `decision-counts` row; `decisions check` applies the same rule to a pause with that row, and a pause registered without it is read as written. `apply` copies each item's `step` and `goal` into its `decision-answer` row, and `bkit decisions record` takes `--step={n}` and, at step 6, `--goal={goal}`; `record --from-grill` reads each assumed grill line as `- Q{n} {title}: {answer} — step {n}: {why}` and keeps that why as the row's `reason` (the earlier line without a step keeps the engine's fixed reason).
 
 - **Base check:** at a pause after a red group gate (Step 8) or a red final run (Step 12), `bkit tests base --log= --out=` re-runs the failing tests on the base commit (a passing push-event CI run at that exact sha settles `none`; the last CI run on `dev` never settles anything) and prints a verdict `all|some|none|unknown` (`unknown` names its reason; `some` with unchecked cases names them too). `decisions counts --base-check=` words the engine's loop question from it: `all` recommends `Stop` and tells the owner to fix `dev` first (adopt mode: also merge `dev` into the branch before resuming), `Try again` stays offered in every case. The header carries `Gate: FAIL`, and the round counts include the gate's failing tests, so a red gate never shows `0 → 0`. Gate and suite failures are never items.
 - **Resume into a red-gate pause:** `openDecision.gate` = `FAIL`, `openDecision` `status` = `OPEN` and the loop question is the pause's only undecided question → the resume skips the question and re-runs the gate first (`decisions apply --by=rerun`, no `counters grant`); any other `Gate: FAIL` pause (a `DECIDED` / `ASSUMED` file, which keeps the owner's route, a file with no loop question, or undecided item questions) resumes at **Decision Pause** step 3. Green → the build continues without asking; still red → the pause is asked again with fresh numbers. `questions` = 0 when the pause has no readable question. A readable pause from a run started before `decisionLayout` can have questions with `counted` = false and resumes normally. An ordinary pause takes both `rerunFrom` and the owner's `show` lines from its latest valid `decisions counts`, including after a repair retry. A resumed pause that needs repair or has a valid counts row and needs an answer takes both from its successful `decisions check`. Each pause replaces both values, including an empty display or a null route. A readable uncounted legacy pause shows its in-file questions. On resume, only a pause that needs repair and has no counts row runs `decisions counts`. A checked file that holds items against a `Stop` loop question, or no item against a `Decide` one, therefore makes check exit 6 after the one fix, and the run ends in the **Failure Path**. That state arises only when the run stops inside **Decision Pause** step 2 between `decisions counts` and its re-run (step 2 itself recovers, since it re-runs both commands), for example after an en-dash `**Q2 – …:**` item that counts did not see and the rewrite writes correctly, or when the file is edited by hand after the check. A counted pause is never skipped as unwritten, so no resume rebuilds the row. After the Failure Path the next `/bkit-build` starts a new run, which never reads this run's pause file. Within the same run, moving the pause file away makes the resume follow the step rows, and the step that raised the pause writes it again under the same number, with a new `decision-counts` row that wins. Re-running `decisions counts` by hand needs the pause's own count flags: the last row wins, so a flag left out drops what it wrote (`Gate: FAIL` from `--base-check`, the `Source changed` header from `--source-changed`). An uncounted `CHALLENGE`, `CHANGED_TESTS` or `UNPROVEN` pause with no readable questions first gets a bare `decisions counts`, since it takes no count flag. For other uncounted pauses without readable questions, `openDecision` skips the file and the build summary omits it: the step rows route the resume as if the file was never written, to the gate's step (Step 8, 10 or 12) or, after a fix step, to the step that fix step resumes at (Step 7 after a holistic fix, Step 8 after a plan-gaps fix). A pause the resume reaches again rebuilds the counts and base check and writes the file under the same number, since that number counts `build-decision` rows and the pause wrote none.
@@ -1042,11 +1043,11 @@ Every point where a run can ask the owner has two settings under `package.json`
 | `debug.soak` | `{ "ask": true, "maxAttempts": 2 }` | Soak rows across every debug run of the feature | `Q1 — Soak: …` before the first and each further soak attempt, only when `trend` is `stuck` or `worse` |
 | `ship.merge` | `{ "ask": true, "maxAttempts": 2 }` | Failed arrivals at Step 10: gate refusals plus failed merges | `Q1 — Merge: …` when the allowance is used up on a refusal |
 
-- **A used-up limit asks:** with `ask` true and not headless, a used-up `build.verify`, `build.holistic`, `build.tests`, `debug.soak` or `ship.merge` limit goes to a question, never straight to the Failure Path (debug fix → SOAK first). The owner's go-on answer (`Fix now`, `Try again`, or `Accept` at a verify pause) runs `bkit counters grant`, which appends one `allowance-granted` row: that loop alone, and that group alone for verify, gets one more full allowance of `maxAttempts`. The limit becomes `maxAttempts x (1 + grants)`, read by `counters route` / `counters max` (`grants`, `allowance`) and by `challenge merge --round`; once the new allowance is used up too, the run asks again. `grant` refuses below the limit (`below-limit`) or with `ask` false (`ask-off`), exit 1, nothing written. `ask` false or headless → a used-up limit goes to the Failure Path. A question never resets a count. `build.challenge` never fails at its limit: the last round's fixes are not challenged again.
+- **A used-up limit asks:** with `ask` true and not headless, a used-up `build.verify`, `build.holistic`, `build.tests`, `debug.soak` or `ship.merge` limit goes to a question, never straight to the Failure Path (debug fix → SOAK first). The owner's go-on answer (`Fix now`, `Try again`, or `Accept` at a verify pause) runs `bkit counters grant`, which appends one `allowance-granted` row: that loop alone, and that group alone for verify, gets one more full allowance of `maxAttempts`. The limit becomes `maxAttempts x (1 + grants)`, read by `counters route` / `counters max` (`grants`, `allowance`) and by `challenge merge --round`; once the new allowance is used up too, the run asks again. `grant` refuses below the limit (`below-limit`) or with `ask` false (`ask-off`), exit 1, nothing written. `ask` false or headless → a used-up limit takes the option its question recommends (`Decide or ask`); a recommended `Stop` ends the run with a handover and stays resumable, and a failed command or refused gate keeps its Failure Path. A question never resets a count. `build.challenge` never fails at its limit: the last round's fixes are not challenged again.
 - **Limits are fixed for the run:** `workflows start` copies the workflow's own points into the `workflow-started` row's `limits`. `counters route --point= --file= --workflow=` reads that copy and prints `limitsFrom` = `run`; a run with no copy for the point reads `package.json` (`limitsFrom` = `package.json`). `counters max --point= --file= --workflow=` reads the same copy; without `--file` it reads `package.json`. A step commit never changes them: `steps finish` with `--commit=auto` refuses when `package.json` `bkit.workflows` differs from `HEAD` → exit 13, nothing written, `changed` names each dotted key. The check reads `bkit.workflows` before a code step's `bkit:generate` runs: a difference from `HEAD` is the step's own edit and exits 13 everywhere; a difference `bkit:generate` makes also exits 13, except in bkit's own repository (its main checkout is the engine's package root) when it only adds keys, which ride the step's commit and are listed in the output and the `step-done` row as `generatedWorkflows`. In bkit's own repository finish also judges a difference already in the working file (a key the agent's own `bkit:generate` run seeded, or one an earlier refused finish left) by what `bkit:generate` makes of `HEAD`'s values: it sets the working `bkit.workflows` aside, writes `HEAD`'s into `package.json`, runs `bkit:generate`, and a working reading equal to the result was generated and rides; any other difference is the step's own edit, the working reading is put back into `package.json` as `bkit:generate` left it, written as two-space JSON with a final newline (the step's original bytes go back when that write fails), and finish exits 13, and so does a failed `bkit:generate` with such a difference. Elsewhere finish never rewrites `package.json`. In a shared checkout a `package.json` already dirty when the run started is not the step's: the commit leaves it out, so it is not checked.
 - **Headless** (`runtimeHeadless` true, GitHub Actions only) behaves as `ask: false` at every point. `bkit counters route` and `counters max` print `ask` already false when headless.
 - **Recorded and shown:** every choice taken because `ask` is false or the run is headless is written once as a `decision-answer` row with its `point` (`bkit decisions apply --by=headless --point=`, or `bkit decisions record --point=`), never by hand. `bkit workflows summary` lists the rows in `## Decisions Taken Without You`, right after `## Verdict`, in all five workflow summaries; ship also lists the rows of the feature's earlier design, build and debug runs. Only assumed accepts and assumed grill answers hold the verdict at CONCERNS; a run with no such rows prints `None`. Rows are one choice when workflow, point, artifact, `q`, question and `chose` match, so a `--fix-task` copy of a headless Fix now lists once. Ship says "Confirmed by you at ship." only for an item the decision file's rows show the owner answered; an item no answer row settles reads `state unknown (...)`. Routine continues (a plain "continue" with nothing to choose) are not listed. A test fails when an ask point routes past a question without a record.
-- **`ask: false`:** loop questions take the recommendation; `Fix now` is applied; `Accept` is recorded as assumed. Hard blockers are still asked in a session and go to the Failure Path headless.
+- **`ask: false`:** each decision point applies `Decide or ask`: loop questions and used-up limits take the option their question recommends by `Decision order`; `Fix now` is applied; `Accept` is recorded as assumed. A choice a rule reserves to the owner and a hard blocker are still asked in a session and go to the Failure Path headless; an actual error keeps its failure route.
 - **Question layout**, every point: the `{workflow} {point}: attempt {n} of {max}` line (loop questions; `turn` for the grill), then the shape in `.bkit/authoring.md` § Human questions. Option names: `Try again` / `Decide` / `Stop`, `Accept` / `Fix now`, `Confirm` / `Reject`. Each step routing on the owner's answer reads a lettered reply (`B`, `B)`, `B) {option}`) as the option it labels; `parseDecisionItems` reads a `Decision:` line the same way (`optionAnswer`).
 - **Progress report:** `bkit counters progress --check=<step> --fix=<step>` (and `decisions counts --loop`) → the `## Progress` block of a loop question. Counted from `status.jsonl` and git, never judged by an agent:
 
diff --git a/.bkit/core/engine/audits/workflows/ship-verdict.integration.test.ts b/.bkit/core/engine/audits/workflows/ship-verdict.integration.test.ts
index a1cc40f5e..549d5ad4b 100644
--- a/.bkit/core/engine/audits/workflows/ship-verdict.integration.test.ts
+++ b/.bkit/core/engine/audits/workflows/ship-verdict.integration.test.ts
@@ -483,7 +483,7 @@ describe("choices taken without the owner reach the summary (headless, built CLI
     "**Q1 — Task 3 [src/a.ts:10]:** MEDIUM: the retry has no cap. Accept it?",
     "A) Accept — the item is recorded as accepted",
     "B) Fix now — a fix task is added to the plan",
-    "Recommended: A) Accept — the caller already caps it",
+    "Recommended: A) Accept — step 3: the caller already caps it",
     "Default if unanswered: the run waits for you; taken as A when nobody can be asked",
     "",
     'Reply with a letter per question, or "yes" to take every recommendation.',
@@ -653,6 +653,166 @@ process.exit(1);
     expect(md).not.toContain("## Ship Completed with Assumed Items");
   });
 
+  it("CLI decision provenance survives persistence and resume", () => {
+    const rel = (name: string) => `${LOG_REL}/${name}`;
+    const statusRows = () =>
+      fs
+        .readFileSync(path.join(repo, STATUS_REL), "utf-8")
+        .split("\n")
+        .filter(Boolean)
+        .map((l) => JSON.parse(l) as Record<string, unknown>);
+    const answers = () => statusRows().filter((r) => r.type === "decision-answer");
+    const appendRows = (rows: Array<Record<string, unknown>>) =>
+      fs.appendFileSync(
+        path.join(repo, STATUS_REL),
+        rows.map((r) => `${JSON.stringify(r)}\n`).join(""),
+      );
+    const decisionOf = (steps: string[]) =>
+      [
+        "Question: CHALLENGE",
+        "From: verify",
+        "Group: 1",
+        "",
+        ...steps.flatMap((rec, i) => [
+          `**Q${i + 1} — Task ${i + 3} [src/${"ab"[i]}.ts:10]:** MEDIUM: the retry has no cap. Accept it?`,
+          "A) Accept — the item is recorded as accepted",
+          "B) Fix now — a fix task is added to the plan",
+          rec,
+          "Default if unanswered: the run waits for you; taken as A when nobody can be asked",
+          "",
+        ]),
+        'Reply with a letter per question, or "yes" to take every recommendation.',
+        "",
+      ].join("\n");
+
+    // New artifacts: a step on every recommendation, registered, applied and recorded by the real CLI.
+    startRun("design");
+    startRun("build");
+    write(
+      rel("build-decision-1-1.md"),
+      decisionOf([
+        "Recommended: A) Accept — step 3: the caller already caps it",
+        "Recommended: B) Fix now — step 6 (goal: Fewer tokens): a fix removes a later reread",
+      ]),
+    );
+    runLine(
+      `"{BKIT}" decisions counts --decision=${rel("build-decision-1-1.md")} --source-changed=false`,
+    );
+    runLine(lineStarting(wfFile("bkit-build.md"), '"{BKIT}" decisions apply --by=headless'));
+    write(
+      rel("design-grill-1.md"),
+      [
+        "# Grill",
+        "",
+        "### Assumed, not confirmed",
+        "- Q2 Retention: keep exports for 30 days — step 5: the shorter window costs less to keep",
+        "- Q3 Format: CSV — step 6 (goal: Fewer tokens): fewer lines to read",
+        "",
+      ].join("\n"),
+    );
+    runLine(lineStarting(wfFile("bkit-design.md"), '"{BKIT}" decisions record --file='));
+    const fresh = answers();
+    expect(fresh.find((r) => r.q === 1)).toMatchObject({ step: 3 });
+    expect(fresh.find((r) => r.q === 2)).toMatchObject({ step: 6, goal: "Fewer tokens" });
+    expect(fresh.find((r) => r.question === "Q2 Retention")).toMatchObject({
+      step: 5,
+      reason: "the shorter window costs less to keep",
+    });
+    expect(fresh.find((r) => r.question === "Q3 Format")).toMatchObject({
+      step: 6,
+      goal: "Fewer tokens",
+      reason: "fewer lines to read",
+    });
+
+    // A new pause with no deciding step is refused before any counts row is written.
+    write(
+      rel("build-decision-1-2.md"),
+      decisionOf(["Recommended: A) Accept — the caller already caps it"]),
+    );
+    const before = fs.readFileSync(path.join(repo, STATUS_REL), "utf-8");
+    const refused = sh(
+      fillLine(`"{BKIT}" decisions counts --decision=${rel("build-decision-1-2.md")}`),
+    );
+    expect(refused.status).not.toBe(0);
+    expect(`${refused.stdout}${refused.stderr}`).toMatch(/step/i);
+    expect(fs.readFileSync(path.join(repo, STATUS_REL), "utf-8")).toBe(before);
+
+    // Pre-change pauses: a row-layout file with an unversioned counts row and an Accept answer,
+    // and a header-layout file whose Decision line holds its answer.
+    const rowFile = rel("build-decision-2-1.md");
+    write(rowFile, decisionOf(["Recommended: A) Accept — the caller already caps it"]));
+    const headerFile = rel("build-decision-3-1.md");
+    write(
+      headerFile,
+      [
+        "Status: ASSUMED",
+        "Question: CHALLENGE",
+        "From: verify",
+        "",
+        "**Q1 — Task 9 [src/h.ts:1]:** MEDIUM: the retry has no cap. Accept it?",
+        "A) Accept — the item is recorded as accepted",
+        "B) Fix now — a fix task is added to the plan",
+        "Recommended: A) Accept — the header layout predates steps",
+        "Default if unanswered: the run waits for you",
+        "Decision: A) Accept (assumed) — the header layout predates steps (headless, GITHUB_ACTION, 2026-11-30)",
+        "",
+      ].join("\n"),
+    );
+    appendRows([
+      { type: "decision-counts", workflow: "build", at: "2026-11-30T01:00:00Z", file: rowFile },
+      {
+        type: "decision-answer",
+        workflow: "build",
+        at: "2026-11-30T01:01:00Z",
+        file: rowFile,
+        q: 1,
+        answer:
+          "Accept (assumed) — the caller already caps it (headless, GITHUB_ACTION, 2026-11-30)",
+        by: "headless",
+        assumed: true,
+        runtime: "GITHUB_ACTION",
+        point: "build.challenge",
+        why: "headless",
+        question: "Task 3 [src/a.ts:10]",
+        chose: "A) Accept",
+        reason: "the caller already caps it",
+      },
+    ]);
+    const historical = [rowFile, headerFile].map((f) =>
+      fs.readFileSync(path.join(repo, f), "utf-8"),
+    );
+
+    // Summaries regenerate (twice, as on a resume) and keep every answer, new and old.
+    for (const workflow of ["design", "build"]) {
+      runLine(lineStarting(wfFile(`bkit-${workflow}.md`), '"{BKIT}" workflows summary'));
+      runLine(lineStarting(wfFile(`bkit-${workflow}.md`), '"{BKIT}" workflows summary'));
+    }
+    const build = sectionOf(summaryOf("build"));
+    expect(build).toMatch(/step 3\b/);
+    expect(build).toMatch(/step 6\b/);
+    expect(build).toContain("Fewer tokens");
+    expect(build).toContain("Task 3 [src/a.ts:10]");
+    const design = sectionOf(summaryOf("design"));
+    expect(design).toContain("the shorter window costs less to keep");
+    expect(design).toContain("fewer lines to read");
+    expect(design).toMatch(/step 5\b/);
+
+    // The historical files still read: answers, pending state and bytes.
+    for (const f of [rowFile, headerFile]) {
+      const res = sh(fillLine(`"{BKIT}" decisions answers --file=${f} --json`));
+      expect(res.status, res.stderr).toBe(0);
+      expect(res.stdout).toContain("Accept");
+    }
+    const pending = sh(
+      fillLine(`"{BKIT}" decisions pending --fid="{FID}" --month="{YYYYMM}" --json`),
+    );
+    expect(pending.status, pending.stderr).toBe(0);
+    expect(pending.stdout).toContain("Task 9 [src/h.ts:1]");
+    expect([rowFile, headerFile].map((f) => fs.readFileSync(path.join(repo, f), "utf-8"))).toEqual(
+      historical,
+    );
+  });
+
   it("a status file written before the change still produces a summary", () => {
     write(
       STATUS_REL,
diff --git a/.bkit/core/engine/commands/lib.ts b/.bkit/core/engine/commands/lib.ts
index b7729e22c..178dcd907 100644
--- a/.bkit/core/engine/commands/lib.ts
+++ b/.bkit/core/engine/commands/lib.ts
@@ -965,7 +965,10 @@ export async function runCommand(
       typeof invocationId === "string" &&
       spec.flags.some((f) => f.name === INVOCATION_FLAG.name && f.unresolved !== true)
     ) {
-      ctx.invocation = resolveInvocation(ctx.cwd, invocationId, ctx.flags);
+      // `ledgers append --step` names a Decision order step, not the invocation's workflow step.
+      const asserted =
+        cmd.noun === "ledgers" && verb === "append" ? { ...ctx.flags, step: undefined } : ctx.flags;
+      ctx.invocation = resolveInvocation(ctx.cwd, invocationId, asserted);
     }
     input = { noun: cmd.noun, verb, argv: rest, flags: ctx.flags, cwd: ctx.cwd };
     const entered = input;
diff --git a/.bkit/core/engine/commands/workflow/decisions.test.ts b/.bkit/core/engine/commands/workflow/decisions.test.ts
index b5a1f1e68..6b8f0380e 100644
--- a/.bkit/core/engine/commands/workflow/decisions.test.ts
+++ b/.bkit/core/engine/commands/workflow/decisions.test.ts
@@ -1238,7 +1238,7 @@ function orchestratorPause(logs: string, titles: string[], first = 1, counted =
       `**Q${first + i} — ${title}:** MEDIUM: the retry has no cap. Accept it?`,
       "A) Accept — the item is recorded as accepted",
       "B) Fix now — a fix task is added to the plan",
-      "Recommended: A) Accept — the caller already caps it",
+      "Recommended: A) Accept — step 3: the caller already caps it",
       "Default if unanswered: the run waits for you; taken as A when nobody can be asked",
       "",
     ),
@@ -1838,7 +1838,7 @@ describe("bkit decisions counts", () => {
     expect(r.code).toBe(0);
     const rows = countsRows(logs);
     expect(rows[0]).toMatchObject({ sourceChanged: false, loop: { recommended: "Decide" } });
-    expect(shownOf(r.json)).toMatch(/Recommended: B\) Decide — another round is unlikely/);
+    expect(shownOf(r.json)).toMatch(/Recommended: B\) Decide — step 3: another round is unlikely/);
     expect(fs.existsSync(engineOf(out))).toBe(false);
   });
 
@@ -1850,7 +1850,9 @@ describe("bkit decisions counts", () => {
     const rows = countsRows(logs);
     expect(rows[0]).toMatchObject({ sourceChanged: true, loop: { recommended: "Try again" } });
     expect(shownOf(r.json)).toContain("(5 → 2)");
-    expect(shownOf(r.json)).toMatch(/Recommended: A\) Try again — the last round made progress/);
+    expect(shownOf(r.json)).toMatch(
+      /Recommended: A\) Try again — step 3: the last round made progress/,
+    );
     expect(fs.existsSync(engineOf(out))).toBe(false);
   });
 
@@ -2198,7 +2200,7 @@ describe("bkit decisions counts", () => {
     expect(r.code).toBe(0);
     expect(engine).toContain("a round can fix 2 of 5");
     expect(engine).toContain("the build will still stop on the 3 from `dev`");
-    expect(engine).toMatch(/Recommended: B\) Decide — a round can fix 2 of 5/);
+    expect(engine).toMatch(/Recommended: B\) Decide — step 3: a round can fix 2 of 5/);
   });
 
   it("base check none keeps the trend and names the branch", async () => {
@@ -2207,7 +2209,9 @@ describe("bkit decisions counts", () => {
       ITEM_TITLES,
     );
     expect(r.code).toBe(0);
-    expect(engine).toMatch(/Recommended: B\) Decide — none of the 3 failing tests fail on `dev`/);
+    expect(engine).toMatch(
+      /Recommended: B\) Decide — step 3: none of the 3 failing tests fail on `dev`/,
+    );
     expect(engine).toContain("the failures come from this branch or this run");
   });
 
@@ -2217,7 +2221,7 @@ describe("bkit decisions counts", () => {
       ITEM_TITLES,
     );
     expect(r.code).toBe(0);
-    expect(engine).toMatch(/Recommended: B\) Decide — cause unknown: no JUnit report/);
+    expect(engine).toMatch(/Recommended: B\) Decide — step 3: cause unknown: no JUnit report/);
   });
 
   it("Try again is offered for every base verdict", async () => {
@@ -3539,3 +3543,245 @@ describe("bkit decisions apply --by=headless", () => {
     expect(fs.existsSync(path.join(logs, "status.jsonl"))).toBe(false);
   });
 });
+
+/**
+ * A pause the way a new run writes it: no `Status` line and no `decision-counts` row yet, so
+ * `decisions counts` registers it. Each entry of `recs` is one question's whole `Recommended:` line.
+ */
+function freshPause(logs: string, recs: string[], first = 1) {
+  const file = path.join(logs, "build-decision-1-1.md");
+  const lines = ["Question: CHALLENGE", "From: verify", "Group: 1", ""];
+  recs.forEach((rec, i) =>
+    lines.push(
+      `**Q${first + i} — Task ${i + 3} [src/a.ts:1${i}]:** MEDIUM: the retry has no cap. Accept it?`,
+      "A) Accept — the item is recorded as accepted",
+      "B) Fix now — a fix task is added to the plan",
+      rec,
+      "Default if unanswered: the run waits for you; taken as A when nobody can be asked",
+      "",
+    ),
+  );
+  lines.push('Reply with a letter per question, or "yes" to take every recommendation.', "");
+  fs.writeFileSync(file, lines.join("\n"), "utf-8");
+  seedStatus(logs);
+  return file;
+}
+const register = (root: string, file: string) =>
+  run(["decisions", "counts", `--decision=${file}`], root);
+const countsRowsOf = (file: string) => statusRows(file).filter((r) => r.type === "decision-counts");
+const STEP_3 = "Recommended: A) Accept — step 3: the caller already caps it";
+const STEP_6 =
+  "Recommended: B) Fix now — step 6 (goal: Fewer tokens): a fix removes a later reread";
+
+describe("decision provenance on new pauses", () => {
+  it("check refuses a new Recommended line without a step", async () => {
+    const { root, logs } = checkout();
+    const file = freshPause(logs, ["Recommended: A) Accept — the caller already caps it"]);
+    const refused = await register(root, file);
+    expect(refused.code).toBe(EXIT_BAD_DECISION);
+    expect(`${JSON.stringify(refused.json)}${refused.err}`).toMatch(/Q1[\s\S]*step|step[\s\S]*Q1/);
+    expect(countsRowsOf(file)).toEqual([]);
+
+    // The same pause with a step on its Recommended line registers and passes the check.
+    fs.writeFileSync(file, fs.readFileSync(file, "utf-8").replace(/^Recommended: .*$/m, STEP_3));
+    expect((await register(root, file)).code).toBe(0);
+    expect(countsRowsOf(file)).toHaveLength(1);
+    expect((await run(["decisions", "check", `--file=${file}`], root)).code).toBe(0);
+  });
+
+  it("strict new recommendation checks preserve both historical pause layouts", async () => {
+    // A fresh file with no deciding step is refused ...
+    const fresh = checkout();
+    const stepless = freshPause(fresh.logs, [
+      "Recommended: A) Accept — the caller already caps it",
+    ]);
+    expect((await register(fresh.root, stepless)).code).toBe(EXIT_BAD_DECISION);
+
+    // ... while the header layout (a `Status` line, no counts row) keeps its answers ...
+    const header = checkout();
+    const { out: headerOut } = await compose(header.root, header.logs, ITEMS);
+    process.env.BKIT_RUNTIME = "GITHUB_ACTION";
+    const headerApplied = await run(
+      ["decisions", "apply", "--by=headless", `--file=${headerOut}`, "--point=build.verify"],
+      header.root,
+    );
+    expect(headerApplied.code, headerApplied.err).toBe(0);
+    expect(pauseItems(headerOut).map((i) => i.decision)).toEqual([
+      expect.stringMatching(/^Accept \(assumed\)/),
+      expect.stringMatching(/^Fix now/),
+    ]);
+
+    // ... and so does the row layout an unversioned counts row registers.
+    const rows = checkout();
+    const { out: rowsOut } = await composeCounted(rows.root, rows.logs, ITEMS);
+    expect(countsRowsOf(rowsOut)).toHaveLength(1);
+    expect((await run(["decisions", "check", `--file=${rowsOut}`], rows.root)).code).toBe(0);
+    const rowsApplied = await run(
+      ["decisions", "apply", "--by=headless", `--file=${rowsOut}`, "--point=build.verify"],
+      rows.root,
+    );
+    expect(rowsApplied.code, rowsApplied.err).toBe(0);
+    const answers = answerRows(path.join(rows.logs, "status.jsonl"));
+    expect(answers.map((r) => r.q)).toEqual([1, 2]);
+    expect(String(answers[0]!.answer)).toMatch(/^Accept/);
+    expect(String(answers[1]!.answer)).toMatch(/^Fix now/);
+    expect(answers[0]!.step).toBeUndefined();
+    const pending = await run(["decisions", "pending", "--fid=7-x", "--month=202610"], rows.root);
+    expect(pending.json).toMatchObject({ count: 1 });
+    // Registering the historical file again keeps it historical: no step is demanded.
+    expect((await register(rows.root, rowsOut)).code).toBe(0);
+    expect((await run(["decisions", "check", `--file=${rowsOut}`], rows.root)).code).toBe(0);
+  });
+
+  it("headless apply and record carry the step", async () => {
+    const { root, logs } = checkout();
+    const file = freshPause(logs, [STEP_3, STEP_6]);
+    expect((await register(root, file)).code).toBe(0);
+    process.env.BKIT_RUNTIME = "GITHUB_ACTION";
+    const applied = await run(
+      ["decisions", "apply", "--by=headless", `--file=${file}`, "--point=build.verify"],
+      root,
+    );
+    expect(applied.code, applied.err).toBe(0);
+    const status = path.join(logs, "status.jsonl");
+    const rows = answerRows(status);
+    expect(rows[0]).toMatchObject({ q: 1, step: 3 });
+    expect(rows[0]!.goal).toBeUndefined();
+    expect(rows[1]).toMatchObject({ q: 2, step: 6, goal: "Fewer tokens" });
+
+    const plain = await run(
+      ["decisions", "record", `--file=${status}`, ...RECORD_FLAGS, "--step=5"],
+      root,
+    );
+    expect(plain.code, plain.err).toBe(0);
+    const goal = await run(
+      [
+        "decisions",
+        "record",
+        `--file=${status}`,
+        ...RECORD_FLAGS,
+        "--step=6",
+        "--goal=Fewer tokens",
+      ],
+      root,
+    );
+    expect(goal.code, goal.err).toBe(0);
+    const recorded = answerRows(status).filter((r) => r.workflow === "design");
+    expect(recorded[0]).toMatchObject({ step: 5 });
+    expect(recorded[1]).toMatchObject({ step: 6, goal: "Fewer tokens" });
+  });
+
+  it("assumed grill rows keep each question's reason", async () => {
+    const { root, logs } = checkout();
+    const status = seedStatus(logs);
+    const grill = grillFile(logs, [
+      "- Q2 Retention: 30 days — step 5: the shorter window costs less to keep",
+      "- Q3 Format: CSV: one file per day — step 6 (goal: Fewer tokens): fewer lines to read",
+      "- Q4 Legacy: JSON",
+    ]);
+    process.env.BKIT_RUNTIME = "LOCAL";
+    const r = await run(
+      ["decisions", "record", `--file=${status}`, ...GRILL_BASE, `--from-grill=${grill}`],
+      root,
+    );
+    expect(r.code, r.err).toBe(0);
+    const rows = answerRows(status);
+    expect(rows).toHaveLength(3);
+    expect(rows[0]).toMatchObject({
+      chose: "30 days",
+      reason: "the shorter window costs less to keep",
+      step: 5,
+      assumed: true,
+    });
+    expect(rows[1]).toMatchObject({
+      chose: "CSV: one file per day",
+      reason: "fewer lines to read",
+      step: 6,
+      goal: "Fewer tokens",
+    });
+    // The old line form is still read, with the fixed reason it always had.
+    expect(rows[2]).toMatchObject({
+      chose: "JSON",
+      reason: "the grill took its recommendation without asking the owner",
+    });
+    expect(rows[2]!.step).toBeUndefined();
+  });
+
+  it("new recommendations reject invalid steps and preserve unresolved blockers", async () => {
+    for (const bad of [
+      "Recommended: A) Accept — step 0: nothing",
+      "Recommended: A) Accept — step 8: nothing",
+      "Recommended: A) Accept — step 7: no step decides",
+      "Recommended: A) Accept — step x: nothing",
+      "Recommended: A) Accept — step 6: no goal named",
+      "Recommended: A) Accept — step 6 (goal: ): empty goal",
+    ]) {
+      const { root, logs } = checkout();
+      const file = freshPause(logs, [bad]);
+      const r = await register(root, file);
+      expect(r.code, bad).toBe(EXIT_BAD_DECISION);
+      expect(`${JSON.stringify(r.json)}${r.err}`, bad).toContain("Q1");
+      expect(countsRowsOf(file), bad).toEqual([]);
+      expect(answerRows(path.join(logs, "status.jsonl")), bad).toEqual([]);
+    }
+
+    // An unresolved choice stays a blocker: no answer row, headless or not.
+    const { root, logs } = checkout();
+    const file = freshPause(logs, [
+      STEP_3,
+      "Recommended: none — no step decides: only the owner can waive test-first",
+    ]);
+    expect((await register(root, file)).code).toBe(0);
+    process.env.BKIT_RUNTIME = "LOCAL";
+    const r = await run(
+      ["decisions", "apply", "--by=headless", `--file=${file}`, "--point=build.verify"],
+      root,
+    );
+    expect(r.code).toBe(EXIT_HARD_BLOCKERS);
+    expect(r.json).toMatchObject({ applied: [1], hardBlockers: [2] });
+    expect(answerRows(path.join(logs, "status.jsonl")).map((x) => x.q)).toEqual([1]);
+  });
+
+  it("generated loop recommendations carry a deciding step", async () => {
+    const { root, logs } = checkout();
+    const file = freshPause(logs, [STEP_3], 2);
+    const status = path.join(logs, "status.jsonl");
+    fs.writeFileSync(
+      status,
+      [
+        { type: "workflow-started", workflow: "build", at: "2026-10-01T00:00:00Z" },
+        {
+          type: "step-done",
+          workflow: "build",
+          step: "build-plan-verify",
+          status: "DONE",
+          at: "2026-10-01T00:10:00Z",
+          group: 1,
+          failures: 2,
+        },
+      ]
+        .map((x) => JSON.stringify(x))
+        .join("\n") + "\n",
+    );
+    const r = await run(
+      [
+        "decisions",
+        "counts",
+        `--decision=${file}`,
+        "--loop=verify",
+        `--file=${status}`,
+        "--group=1",
+        "--attempt=1",
+        "--max=2",
+      ],
+      root,
+    );
+    expect(r.code, r.err).toBe(0);
+    const loop = countsRowsOf(file)[0]!.loop as Record<string, unknown>;
+    expect(Number.isInteger(loop.step)).toBe(true);
+    expect(loop.step as number).toBeGreaterThanOrEqual(1);
+    expect(loop.step as number).toBeLessThanOrEqual(6);
+    expect(JSON.stringify(r.json.show)).toMatch(/step [1-6]/);
+    expect((await run(["decisions", "check", `--file=${file}`], root)).code).toBe(0);
+  });
+});
diff --git a/.bkit/core/engine/commands/workflow/decisions.ts b/.bkit/core/engine/commands/workflow/decisions.ts
index fa5b541dd..270988d35 100644
--- a/.bkit/core/engine/commands/workflow/decisions.ts
+++ b/.bkit/core/engine/commands/workflow/decisions.ts
@@ -13,7 +13,8 @@
 //   **Q{n} — {title}:** {question}
 //   A) {name} — {what happens if it is picked}
 //   B) {name} — {what happens if it is picked}
-//   Recommended: A) {name} — {reason}    (a hard blocker: `Recommended: none — {why}`)
+//   Recommended: A) {name} — step {n}: {reason}   (a hard blocker: `Recommended: none — no step decides: {why}`)
+//   A new pause names its deciding `Decision order` step; a pause registered before `provenance` stays valid without one.
 //   Default if unanswered: {what happens}
 //   Decision: {answer} — {words}         (once decided)
 //   Fix task: {N}                        (a `Fix now` item: the plan task that carries its fix)
@@ -53,10 +54,13 @@ import {
   gateRerun,
   letterAt,
   loopItemOf,
+  newPauseProblem,
+  PROVENANCE_VERSION,
   pauseProblem,
   pauseStatus,
   parseDecisionItems,
   skipProblem,
+  splitReason,
   undecidedBesidesLoop,
   type DecisionItem,
 } from "./open-decision.js";
@@ -170,6 +174,7 @@ function loopQuestionLines(o: {
   options: string[];
   recommended: string;
   reason: string;
+  step?: number;
   gateFirst: boolean;
 }): string[] {
   const letter = letterAt(o.options.indexOf(o.recommended));
@@ -179,7 +184,7 @@ function loopQuestionLines(o: {
       (name, i) =>
         `${letterAt(i)}) ${name} — ${name === "Try again" && o.gateFirst ? "the gate runs again first; a fix round runs only if it is still red" : FIXED_EFFECTS[name]}`,
     ),
-    `Recommended: ${letter}) ${o.recommended} — ${o.reason}`,
+    `Recommended: ${letter}) ${o.recommended} — ${o.step === undefined ? "" : `step ${o.step}: `}${o.reason}`,
     `Default if unanswered: the run waits for you; taken as ${letter} when nobody can be asked`,
   ];
 }
@@ -285,7 +290,7 @@ const answerRow = (
 /** A headless `decision-answer` row before `appendRow` adds its workflow, time and file. */
 export type HeadlessAnswer = Pick<
   DecisionAnswerRow,
-  "type" | "q" | "answer" | "by" | "assumed" | "runtime"
+  "type" | "q" | "answer" | "by" | "assumed" | "runtime" | "step" | "goal"
 >;
 
 /**
@@ -325,6 +330,8 @@ export function applyRecommendations(
       by: "headless",
       assumed,
       runtime,
+      ...(it.step === null ? {} : { step: it.step }),
+      ...(it.goal === null ? {} : { goal: it.goal }),
     });
   }
   return { rows, applied: rows.map((r) => r.q), hardBlockers, loop };
@@ -394,8 +401,39 @@ function lineFlag(name: string, value: unknown): string {
   return v.trim();
 }
 
-/** The `### Assumed, not confirmed` answers of a grill file as `[n, title, answer]`; usage errors name the line. */
-function assumedGrillLines(file: string, text: string): Array<[number, string, string]> {
+/** `--step` and `--goal` as the row fields they set; a usage error for a step outside 1-6 or a step 6 with no goal. */
+function stepFlags(step: unknown, goal: unknown): { step?: number; goal?: string } {
+  if (step === undefined) {
+    if (goal !== undefined) throw new CommandError(EXIT.USAGE, "--goal needs --step=6");
+    return {};
+  }
+  const n = positiveInt(step as string, "step") ?? 0;
+  if (n > 6)
+    throw new CommandError(
+      EXIT.USAGE,
+      `--step=${n} is not a Decision order step from 1 to 6 that decides`,
+    );
+  if (goal !== undefined && n !== 6) throw new CommandError(EXIT.USAGE, "--goal needs --step=6");
+  if (n === 6) return { step: n, goal: lineFlag("goal", goal) };
+  return { step: n };
+}
+
+/** One assumed grill answer; `reason` and `step` are set when its line ends `— step {n}: {why}`. */
+interface AssumedGrill {
+  n: number;
+  title: string;
+  answer: string;
+  reason?: string;
+  step?: number;
+  goal?: string;
+}
+
+/**
+ * The `### Assumed, not confirmed` answers of a grill file; usage errors name the line. A line is
+ * `- Q{n} {title}: {answer} — step {n}: {why}` (`step 6 (goal: {goal}): {why}` at step 6), or the
+ * earlier `- Q{n} {title}: {answer}`.
+ */
+function assumedGrillLines(file: string, text: string): AssumedGrill[] {
   const lines = text.split("\n");
   const at = lines.findIndex((l) => /^###\s+Assumed, not confirmed\s*$/.test(l));
   if (at < 0)
@@ -413,7 +451,23 @@ function assumedGrillLines(file: string, text: string): Array<[number, string, s
         EXIT.USAGE,
         `${file}: "${l}" is not "- Q{n} {title}: {answer}" under "Assumed, not confirmed"`,
       );
-    return [Number(m[1]), m[2]!, m[3]!];
+    const n = Number(m[1]);
+    const split = /^(.+) — (step [0-9]+(?: \(goal:[^)]*\))?:.*)$/.exec(m[3]!);
+    if (split === null) return { n, title: m[2]!, answer: m[3]! };
+    const why = splitReason(split[2]!);
+    if (why.problem !== null || why.why === "" || why.step === null)
+      throw new CommandError(
+        EXIT.USAGE,
+        `${file}: "${l}" ${why.problem ?? "gives no reason after its step"}`,
+      );
+    return {
+      n,
+      title: m[2]!,
+      answer: split[1]!,
+      reason: why.why,
+      step: why.step,
+      ...(why.goal === null ? {} : { goal: why.goal }),
+    };
   });
 }
 
@@ -512,10 +566,28 @@ export const decisionsCommand: CommandSpec = {
       exitCodes: {
         [EXIT_NO_STATUS]:
           "the status.jsonl beside the decision file is missing or has a malformed line; nothing written",
+        [EXIT_BAD_DECISION]:
+          "a new pause holds a Recommended: line that names no deciding step, an invalid step, or a step 6 with no goal; nothing written",
       },
       run: (ctx) => {
         const decision = path.resolve(ctx.cwd, String(ctx.flags.decision));
-        const own = parseDecisionItems(readText(decision)).length;
+        const decisionText = readText(decision);
+        const own = parseDecisionItems(decisionText).length;
+        const earlier = decisionRows(readIf, decision)
+          .filter((r): r is DecisionCountsRow => r.type === "decision-counts")
+          .at(-1);
+        // A pause no counts row names yet is registered under the deciding-step rule; a refresh
+        // keeps the class the first row gave it.
+        let provenance: number | undefined = earlier?.provenance;
+        if (earlier === undefined) {
+          const unstepped = newPauseProblem(decisionText);
+          if (unstepped !== null) {
+            ctx.emit({ file: path.relative(ctx.cwd, decision), problem: unstepped });
+            ctx.log(`${path.basename(decision)}: ${unstepped}`);
+            return EXIT_BAD_DECISION;
+          }
+          provenance = PROVENANCE_VERSION;
+        }
         const sourceChanged = str(ctx.flags.sourceChanged);
         if (sourceChanged !== undefined && sourceChanged !== "true" && sourceChanged !== "false")
           throw new CommandError(EXIT.USAGE, "--source-changed must be true or false");
@@ -594,6 +666,7 @@ export const decisionsCommand: CommandSpec = {
             options: loopOptions,
             recommended: loopPick,
             reason,
+            step: 3,
             attempt,
             max,
             progress: {
@@ -614,6 +687,7 @@ export const decisionsCommand: CommandSpec = {
           ...(sourceChanged === undefined ? {} : { sourceChanged: sourceChanged === "true" }),
           ...(baseCheck === undefined ? {} : { gate: "FAIL", baseCheck }),
           ...(loopRow === undefined ? {} : { loop: loopRow }),
+          ...(provenance === undefined ? {} : { provenance }),
         });
         const top = git(ctx.cwd, ["rev-parse", "--show-toplevel"]) ?? ctx.cwd;
         ctx.emit({
@@ -646,6 +720,16 @@ export const decisionsCommand: CommandSpec = {
           type: "string",
           help: "a design grill file: one row per `### Assumed, not confirmed` line; needs --point=design.grill and no --question, --chose or --reason",
         },
+        {
+          name: "step",
+          type: "string",
+          help: "the Decision order step (1-6) that picked the choice; with --from-grill each line carries its own",
+        },
+        {
+          name: "goal",
+          type: "string",
+          help: "the Project Goals goal that decided, required with --step=6",
+        },
       ],
       output: { recorded: "the number of rows appended" },
       exitCodes: {
@@ -664,7 +748,7 @@ export const decisionsCommand: CommandSpec = {
               EXIT.USAGE,
               `--from-grill needs --point=design.grill, not ${point}`,
             );
-          for (const flag of ["question", "chose", "reason"])
+          for (const flag of ["question", "chose", "reason", "step", "goal"])
             if (f[flag] !== undefined)
               throw new CommandError(EXIT.USAGE, `--${flag} cannot be given with --from-grill`);
         }
@@ -699,13 +783,15 @@ export const decisionsCommand: CommandSpec = {
               fs.existsSync(grill) ? fs.realpathSync(grill) : grill,
             ),
           );
-          rows = assumedGrillLines(artifact, readText(grill)).map(([n, title, answer]) => ({
+          rows = assumedGrillLines(artifact, readText(grill)).map((g) => ({
             ...base,
-            question: `Q${n} ${title}`,
-            chose: answer,
-            reason: "the grill took its recommendation without asking the owner",
+            question: `Q${g.n} ${g.title}`,
+            chose: g.answer,
+            reason: g.reason ?? "the grill took its recommendation without asking the owner",
             artifact,
             assumed: true,
+            ...(g.step === undefined ? {} : { step: g.step }),
+            ...(g.goal === undefined ? {} : { goal: g.goal }),
           }));
         } else {
           const row: Record<string, unknown> = {
@@ -717,6 +803,7 @@ export const decisionsCommand: CommandSpec = {
           };
           if (f.artifact !== undefined)
             row.artifact = relArtifact(lineFlag("artifact", f.artifact));
+          Object.assign(row, stepFlags(f.step, f.goal));
           rows = [row];
         }
         if (!fs.existsSync(status))
@@ -798,7 +885,7 @@ export const decisionsCommand: CommandSpec = {
           const statusFile = path.join(path.dirname(file), "status.jsonl");
           if (!fs.existsSync(statusFile))
             throw new CommandError(EXIT_NO_STATUS, `${statusFile} does not exist`);
-          const refused = checkProblem(readIf, file);
+          const refused = pauseProblem(readIf, file);
           if (refused !== null) {
             ctx.emit({
               status: "OPEN",
diff --git a/.bkit/core/engine/commands/workflow/ledgers.test.ts b/.bkit/core/engine/commands/workflow/ledgers.test.ts
index b51125101..b4ae39936 100644
--- a/.bkit/core/engine/commands/workflow/ledgers.test.ts
+++ b/.bkit/core/engine/commands/workflow/ledgers.test.ts
@@ -3867,3 +3867,220 @@ describe("bkit ledgers query --brief — linear-time stats fallback sanitization
     );
   });
 });
+
+describe("bkit ledgers append --ledger=decisions provenance", () => {
+  const FILE = "docs/decisions.jsonl";
+  const dec = (o: Record<string, unknown> = {}) => ({
+    kind: "decision",
+    by: { workflow: "build", step: "build-close-workflow" },
+    key: "pick-csv",
+    summary: "chose CSV for the export",
+    ...o,
+  });
+  const rowsOf = (r: string) =>
+    fs
+      .readFileSync(path.join(r, FILE), "utf-8")
+      .split("\n")
+      .filter((l) => l !== "")
+      .map((l) => JSON.parse(l) as Record<string, unknown>);
+  async function appendDecisions(r: string, rows: unknown, flags: string[] = []) {
+    const file = path.join(tmp(), "rows.json");
+    fs.writeFileSync(file, JSON.stringify(rows));
+    return run(r, ["append", `--root=${r}`, "--ledger=decisions", `--rows=${file}`, ...flags]);
+  }
+
+  it("append records step and goal in decided", async () => {
+    const r = repo();
+    const res = await appendDecisions(r, [dec()], ["--step=6", "--goal=Fewer tokens"]);
+    expect(res.code, res.err).toBe(0);
+    expect(rowsOf(r)[0]).toMatchObject({
+      key: "pick-csv",
+      decided: { by: "owner", step: 6, goal: "Fewer tokens" },
+    });
+    const plain = await appendDecisions(r, [dec({ key: "pick-json" })], ["--step=3"]);
+    expect(plain.code, plain.err).toBe(0);
+    const stepOnly = rowsOf(r).find((x) => x.key === "pick-json")!;
+    expect(stepOnly.decided).toEqual({ by: "owner", step: 3 });
+
+    // query prints the fields the row carries.
+    const q = await run(r, ["query", `--root=${r}`, "--ledger=decisions", "--key=pick-csv"]);
+    expect(q.code, q.err).toBe(0);
+    expect(q.json.rows[0]).toMatchObject({
+      key: "pick-csv",
+      decided: { by: "owner", step: 6, goal: "Fewer tokens" },
+    });
+
+    // An out-of-range step is refused and nothing is written.
+    const bytes = fs.readFileSync(path.join(r, FILE), "utf-8");
+    for (const step of ["0", "7", "x"]) {
+      const bad = await appendDecisions(r, [dec({ key: `bad-${step}` })], [`--step=${step}`]);
+      expect(bad.code, step).not.toBe(0);
+      expect(fs.readFileSync(path.join(r, FILE), "utf-8")).toBe(bytes);
+    }
+  });
+
+  it("real ledger append refuses supplied attribution without changing bytes", async () => {
+    const r = repo();
+    const first = await appendDecisions(r, [dec()], ["--step=6", "--goal=Fewer tokens"]);
+    expect(first.code, first.err).toBe(0);
+    const bytes = fs.readFileSync(path.join(r, FILE), "utf-8");
+
+    for (const decided of [{ by: "agent" }, { by: "owner", step: 3 }, { by: "manager", step: 3 }]) {
+      const refused = await appendDecisions(r, [dec({ key: "forged", decided })]);
+      expect(refused.code, JSON.stringify(decided)).toBe(EXIT_ROW_REFUSED);
+      expect(refused.err, JSON.stringify(decided)).toContain("decided");
+      expect(fs.readFileSync(path.join(r, FILE), "utf-8")).toBe(bytes);
+    }
+
+    // The canonical row still carries its provenance after the refusals.
+    const q = await run(r, ["query", `--root=${r}`, "--ledger=decisions", "--key=pick-csv"]);
+    expect(q.json.rows[0]).toMatchObject({
+      decided: { by: "owner", step: 6, goal: "Fewer tokens" },
+    });
+  });
+
+  describe("Integration: append to the run summary", () => {
+    // Two runs of one workflow and feature, each with its own status log.
+    const STATUS_A = "docs/plans/202611/logs/860-x/status.jsonl";
+    const STATUS_B = "docs/plans/202612/logs/860-x/status.jsonl";
+    const SECTION = "## Decisions Taken Without You";
+    const started = (at: string) =>
+      `${JSON.stringify({ type: "workflow-started", workflow: "build", at })}\n`;
+
+    async function cli(r: string, argv: string[]) {
+      const out: string[] = [];
+      const err: string[] = [];
+      const code = await runCommand([...argv, "--json"], COMMANDS, {
+        classicVerbs: new Set(["status"]),
+        cwd: r,
+        io: { stdout: (t) => out.push(t), stderr: (t) => err.push(t) },
+      });
+      return { code, json: out.length ? JSON.parse(out.join("")) : undefined, err: err.join("") };
+    }
+    /** A subagent invocation bound to the run in `status`. */
+    async function issue(r: string, status: string) {
+      const res = await cli(r, [
+        "status",
+        "invocation",
+        "--workflow=build",
+        "--step=build-plan-tests",
+        `--file=${status}`,
+        "--agent=bkit-plan-generate",
+        "--observed-model=m",
+        "--host=claude",
+        "--configured-model=sonnet",
+      ]);
+      expect(res.code, res.err).toBe(0);
+      return res.json.invocation as string;
+    }
+    async function decide(r: string, id: string, key: string, extra: string[] = []) {
+      const file = path.join(tmp(), "rows.json");
+      fs.writeFileSync(
+        file,
+        JSON.stringify([{ kind: "decision", key, summary: `${key} was chosen` }]),
+      );
+      return run(r, [
+        "append",
+        `--root=${r}`,
+        "--ledger=decisions",
+        `--rows=${file}`,
+        `--invocation=${id}`,
+        "--step=6",
+        "--goal=Fewer tokens",
+        ...extra,
+      ]);
+    }
+    async function section(r: string, status: string) {
+      const res = await cli(r, ["workflows", "summary", "--workflow=build", `--file=${status}`]);
+      expect(res.code, res.err).toBe(0);
+      const md = fs.readFileSync(path.join(r, path.dirname(status), "build-summary.md"), "utf-8");
+      return md.split(`${SECTION}\n`)[1]?.split("\n## ")[0]?.trim() ?? "";
+    }
+    const count = (text: string, needle: string) => text.split(needle).length - 1;
+
+    it("real appended decision revisions reach only their run summary after resume", async () => {
+      const r = repo();
+      put(r, STATUS_A, started("2026-11-09T10:00:00Z"));
+      put(r, STATUS_B, started("2026-12-01T10:00:00Z"));
+      // A row from before runs were linked: an agent revision with no receipt.
+      const legacyFile = path.join(tmp(), "legacy.json");
+      fs.writeFileSync(
+        legacyFile,
+        JSON.stringify([
+          {
+            kind: "decision",
+            key: "legacy-pick",
+            summary: "an older agent choice",
+            by: {
+              workflow: "plan",
+              step: "plan-generate",
+              subagent: "bkit-plan-generate",
+              model: "m",
+            },
+          },
+        ]),
+      );
+      expect(
+        (await run(r, ["append", `--root=${r}`, "--ledger=decisions", `--rows=${legacyFile}`]))
+          .code,
+      ).toBe(0);
+
+      const idA = await issue(r, STATUS_A);
+      const idB = await issue(r, STATUS_B);
+      expect((await decide(r, idA, "run-a-pick")).code).toBe(0);
+      const own = await decide(r, idB, "run-b-pick");
+      expect(own.code, own.err).toBe(0);
+      expect((await decide(r, idB, "shared-key")).code).toBe(0);
+      // Run A revises run B's key later: the canonical winner is now run A's revision.
+      expect((await decide(r, idA, "shared-key")).code).toBe(0);
+
+      // The append wrote its durable receipt into the run's own journal before reporting success.
+      const journalB = fs.readFileSync(path.join(r, STATUS_B), "utf-8");
+      expect(journalB).toContain("decision-ledger-append");
+      expect(journalB).toContain("run-b-pick");
+      expect(journalB).not.toContain("run-a-pick");
+
+      const before = await section(r, STATUS_B);
+      expect(count(before, "run-b-pick"), before).toBe(1);
+      expect(before).toContain("Fewer tokens");
+      expect(before).toMatch(/step 6\b/);
+      expect(before).not.toContain("run-a-pick");
+      expect(before).not.toContain("legacy-pick");
+      expect(before).not.toContain("shared-key");
+      const sectionA = await section(r, STATUS_A);
+      expect(count(sectionA, "run-a-pick")).toBe(1);
+      expect(count(sectionA, "shared-key")).toBe(1);
+      expect(sectionA).not.toContain("run-b-pick");
+
+      // Resume: a new invocation of the same run adds a row; earlier rows stay, each once.
+      const resumed = await issue(r, STATUS_B);
+      expect((await decide(r, resumed, "after-resume-pick")).code).toBe(0);
+      const after = await section(r, STATUS_B);
+      expect(count(after, "run-b-pick")).toBe(1);
+      expect(count(after, "after-resume-pick")).toBe(1);
+      expect(after).not.toContain("run-a-pick");
+
+      // Private invocation and operation receipts gone: the persisted links still read.
+      fs.rmSync(path.join(r, ".git", "bkit-outbox"), { recursive: true, force: true });
+      const bare = await section(r, STATUS_B);
+      expect(count(bare, "run-b-pick")).toBe(1);
+      expect(count(bare, "after-resume-pick")).toBe(1);
+      expect(bare).not.toContain("run-a-pick");
+
+      // A journal write that fails after the ledger append replays without a second revision.
+      const failing = await issue(r, STATUS_B);
+      const statusFile = path.join(r, STATUS_B);
+      const ledgerBefore = rowsOf(r).length;
+      fs.chmodSync(statusFile, 0o444);
+      const failed = await decide(r, failing, "journal-pick", ["--operation=op-journal"]);
+      fs.chmodSync(statusFile, 0o644);
+      expect(failed.code).not.toBe(0);
+      expect(rowsOf(r).length).toBeLessThanOrEqual(ledgerBefore + 1);
+      const replay = await decide(r, failing, "journal-pick", ["--operation=op-journal"]);
+      expect(replay.code, replay.err).toBe(0);
+      expect(rowsOf(r).filter((x) => x.key === "journal-pick")).toHaveLength(1);
+      const finished = await section(r, STATUS_B);
+      expect(count(finished, "journal-pick")).toBe(1);
+    });
+  });
+});
diff --git a/.bkit/core/engine/commands/workflow/ledgers.ts b/.bkit/core/engine/commands/workflow/ledgers.ts
index a66861e0f..3824aa422 100644
--- a/.bkit/core/engine/commands/workflow/ledgers.ts
+++ b/.bkit/core/engine/commands/workflow/ledgers.ts
@@ -29,6 +29,7 @@ import {
   resolvedRowKey,
   mintTs,
   resolveRepoSlug,
+  decidedByWriter,
   defaultStatus,
   validate,
   withLineage,
@@ -40,6 +41,7 @@ import { COMPACT_LEDGERS, compactLedgers, type CompactLedger } from "../../ledge
 import {
   CORRECTION_REJECTED_ROW,
   CORRECTION_SUCCEEDED_ROW,
+  DECISION_LEDGER_APPEND_ROW,
   actionHash,
   appendHeld,
   appendLine,
@@ -1017,6 +1019,16 @@ export const ledgersCommand: CommandSpec = {
           type: "boolean",
           help: "let the engine issue the operation id from --invocation and the request, so a retried call after a lost response replays instead of appending again; exclusive with --operation",
         },
+        {
+          name: "step",
+          type: "string",
+          help: "decisions ledger: the Decision order step (1-6) that decided each row, stored in its decided block",
+        },
+        {
+          name: "goal",
+          type: "string",
+          help: "decisions ledger: the Project Goals goal that decided at step 6 (needs --step=6)",
+        },
         {
           name: "correction-of",
           type: "string",
@@ -1637,6 +1649,8 @@ export interface AppendResult {
   keys: Array<string | null>;
   /** Present when the call named an `operation`. */
   receipt?: LedgerReceipt;
+  /** The key and minted ts of each row in the block, replayed or new. */
+  revisions: LedgerReceipt["rows"];
 }
 
 /** The top section in its written order, then the row's own fields. */
@@ -1732,6 +1746,10 @@ export interface AppendOptions {
   operation?: string;
   /** The engine issues the operation id from the invocation and the request; exclusive with `operation`. */
   issueOperation?: boolean;
+  /** The `Decision order` step (1-6) recorded in each decision row's `decided` block. */
+  step?: number;
+  /** The `Project Goals` goal that decided at step 6. */
+  goal?: string;
   /** Test seam: called at each durable checkpoint; a throw there simulates a lost response. */
   checkpoint?: AppendCheckpoint;
 }
@@ -1900,6 +1918,7 @@ export function appendLedgerRows(
       file,
       appended: replayed ? 0 : parsedRows.length,
       keys: parsedRows.map((r) => r.key),
+      revisions: parsedRows,
       ...(operation === undefined
         ? {}
         : {
@@ -1945,6 +1964,11 @@ export function appendLedgerRows(
       }
       if (Object.hasOwn(r, "bkit"))
         throw reject("carries bkit; bkit.version is set at append time", i + 1);
+      if (Object.hasOwn(r, "decided"))
+        throw reject(
+          "carries decided; the engine derives decided.by from the writer and takes step and goal from --step and --goal",
+          i + 1,
+        );
       repo ??= resolveRepoSlug(root) || "unknown/repo";
       version ??= readBkitVersion(path.join(root, ".bkit", "version"))?.pinnedVersion || "unknown";
       last = mintTs(last);
@@ -1958,6 +1982,12 @@ export function appendLedgerRows(
       const row: Record<string, unknown> = {};
       for (const k of TOP_ORDER) if (filled[k] !== undefined) row[k] = filled[k];
       for (const [k, v] of Object.entries(filled)) if (!(k in row)) row[k] = v;
+      if (ledger === "decisions" && row["kind"] === "decision")
+        row["decided"] = {
+          by: decidedByWriter(row["by"]),
+          ...(options.step === undefined ? {} : { step: options.step }),
+          ...(options.goal === undefined ? {} : { goal: options.goal }),
+        };
       if (row["status"] === undefined && defaultStatus(String(row["kind"])) === "OPEN")
         row["status"] = "OPEN";
       const v = validate(row);
@@ -2113,6 +2143,40 @@ export function appendLedgerRows(
   }
 }
 
+/**
+ * Link each decision revision a run's invocation appended to the run's own `status.jsonl`, so
+ * its summary reads exactly its own revisions. A row already linked (same invocation, key and
+ * ts) is not written twice, so a replay finishes a missing link without a second one.
+ */
+function journalDecisions(file: string, workflow: string, run: Invocation, r: AppendResult): void {
+  try {
+    const known = readStatusRows(file).filter((row) => row.type === DECISION_LEDGER_APPEND_ROW);
+    for (const rev of r.revisions) {
+      if (rev.key === null) continue;
+      if (known.some((k) => k.invocation === run.id && k.key === rev.key && k.ts === rev.ts))
+        continue;
+      fs.appendFileSync(
+        file,
+        appendLine({
+          type: DECISION_LEDGER_APPEND_ROW,
+          workflow,
+          at: statusTimestamp(),
+          invocation: run.id,
+          step: run.step,
+          ledger: "decisions",
+          key: rev.key,
+          ts: rev.ts,
+        }),
+      );
+    }
+  } catch (err) {
+    throw new CommandError(
+      EXIT_STAGE,
+      `decision rows reached ${r.file}, but linking them to the run's ${path.basename(file)} failed (${(err as Error).message}); repeat the call with the same --operation to finish the link`,
+    );
+  }
+}
+
 function append(ctx: RunContext): number {
   const root = path.resolve(ctx.cwd, str(ctx.flags.root) ?? ".");
   const src = String(ctx.flags.rows);
@@ -2138,9 +2202,27 @@ function append(ctx: RunContext): number {
       );
   }
   const ledger = String(ctx.flags.ledger);
+  const stepFlag = str(ctx.flags.step);
+  const goalFlag = str(ctx.flags.goal);
+  const stepNo = stepFlag === undefined ? undefined : Number(stepFlag);
+  if (stepFlag !== undefined || goalFlag !== undefined) {
+    if (ledger !== "decisions")
+      throw new CommandError(EXIT.USAGE, "--step and --goal apply to --ledger=decisions only");
+    if (stepNo === undefined || !/^[0-9]+$/.test(stepFlag ?? "") || stepNo < 1 || stepNo > 6)
+      throw new CommandError(
+        EXIT.USAGE,
+        `--step must be a Decision order step from 1 to 6 (got: ${stepFlag ?? "none"})`,
+      );
+    if (stepNo === 6 && (goalFlag === undefined || goalFlag.trim() === ""))
+      throw new CommandError(EXIT.USAGE, "--step=6 needs --goal naming the Project Goals goal");
+    if (stepNo !== 6 && goalFlag !== undefined)
+      throw new CommandError(EXIT.USAGE, "--goal belongs to --step=6 only");
+  }
   const request = {
     operation: str(ctx.flags.operation),
     issueOperation: ctx.flags.issueOperation === true,
+    ...(stepNo === undefined ? {} : { step: stepNo }),
+    ...(goalFlag === undefined ? {} : { goal: goalFlag }),
   };
   const run = ctx.invocation;
   const scope = run === undefined ? null : appendCorrectionScope(run, ledger);
@@ -2218,13 +2300,16 @@ function append(ctx: RunContext): number {
     }
     throw err;
   }
+  if (ledger === "decisions" && run !== undefined && run.scope === "run" && book !== null)
+    journalDecisions(book.file, book.workflow, run, r);
   ctx.log(
     r.receipt?.replayed === true
       ? `operation ${r.receipt.operation} already appended to ${r.file}; nothing written`
       : `appended ${r.appended} row(s) to ${r.file}`,
   );
+  const { revisions: _revisions, ...shown } = r;
   if (spend === undefined || book === null || scope === null) {
-    ctx.emit({ ...r });
+    ctx.emit({ ...shown });
     return EXIT.OK;
   }
   const verified =
@@ -2247,7 +2332,7 @@ function append(ctx: RunContext): number {
       }),
     );
   ctx.emit({
-    ...r,
+    ...shown,
     correction: {
       scope,
       operation,
diff --git a/.bkit/core/engine/commands/workflow/open-decision.ts b/.bkit/core/engine/commands/workflow/open-decision.ts
index c23bd7134..cd241204e 100644
--- a/.bkit/core/engine/commands/workflow/open-decision.ts
+++ b/.bkit/core/engine/commands/workflow/open-decision.ts
@@ -34,6 +34,10 @@ export interface DecisionItem {
   /** The recommended option; null for a hard blocker. */
   recommended: string | null;
   reason: string;
+  /** The `Decision Order` step that picked the recommendation (1-6), null when the line names none. */
+  step: number | null;
+  /** The goal that decided at step 6, else null. */
+  goal: string | null;
   /** The `Decision:` line's text, a lettered answer read as its option (`optionAnswer`). */
   decision: string | null;
   /** The plan task on the `Fix task:` line, else null. */
@@ -45,6 +49,33 @@ export interface DecisionItem {
   by: string | null;
 }
 
+/** The deciding step of a recommendation reason: `step {n}: {why}` or `step {n} (goal: {goal}): {why}`. */
+const STEP_REASON = /^step ([0-9]+)(?: \(goal:[ \t]*([^)]*)\))?:[ \t]*(.*)$/;
+
+/**
+ * A recommendation reason split into its `Decision order` step, deciding goal and plain why. A
+ * reason with no `step {n}:` prefix keeps its whole text and names no step.
+ */
+export function splitReason(reason: string): {
+  step: number | null;
+  goal: string | null;
+  why: string;
+  problem: string | null;
+} {
+  const m = STEP_REASON.exec(reason.trim());
+  if (m === null)
+    return { step: null, goal: null, why: reason, problem: "names no `step {n}:` that decided it" };
+  const step = Number(m[1]);
+  const goal = (m[2] ?? "").trim();
+  const why = (m[3] ?? "").trim();
+  let problem: string | null = null;
+  if (!(step >= 1 && step <= 6))
+    problem = `names step ${m[1]}, not a step from 1 to 6 that decides (step 7 leaves the choice open: write \`none\`)`;
+  else if (step === 6 && goal === "")
+    problem = "names step 6 without a deciding goal: write `step 6 (goal: {goal}): {why}`";
+  return { step, goal: goal === "" ? null : goal, why, problem };
+}
+
 /** Splits a decision file before each `**Q{n} — ` item line. */
 export const ITEM_SPLIT = /^(?=\*\*Q\d+ — )/m;
 const lineOf = (text: string, key: string): string | null =>
@@ -125,6 +156,7 @@ export function parseDecisionItems(text: string): DecisionItem[] {
               .map((o) => bareName(o.trim()))
               .filter(Boolean);
       const none = isHardBlocker(option ?? "", options);
+      const split = splitReason(why.join(" — ").trim());
       const answer = lineOf(part, "Decision");
       const decision = answer === null ? null : optionAnswer(answer, options);
       return {
@@ -133,7 +165,9 @@ export function parseDecisionItems(text: string): DecisionItem[] {
         text: part.trimEnd(),
         options,
         recommended: none || rec === null ? null : bareName((option ?? "").trim()),
-        reason: why.join(" — ").trim(),
+        reason: split.step === null ? why.join(" — ").trim() : split.why,
+        step: split.problem === null ? split.step : null,
+        goal: split.problem === null ? split.goal : null,
         decision,
         fixTask: fixTaskOf(lineOf(part, "Fix task")),
         assumed: decision !== null && /^Accept \(assumed\)/.test(decision),
@@ -184,6 +218,9 @@ export function decisionRows(read: ReadText, rel: string, answersOf?: string): S
   );
 }
 
+/** The `provenance` a `decision-counts` row carries once the pause's recommendations name their deciding step. */
+export const PROVENANCE_VERSION = 1;
+
 /** The value of the `workflow-started` field `decisionLayout` that marks a run whose pause answers are rows. */
 export const DECISION_LAYOUT = "rows";
 
@@ -191,15 +228,18 @@ export const DECISION_LAYOUT = "rows";
  * Whether the run that wrote `rel` started before the engine marked its start row: run {RUN}
  * of the name `{workflow}-decision-{RUN}-{N}.md`, counted as `runNumber` counts runs in the
  * `status.jsonl` beside it, began at a `workflow-started` row with no `decisionLayout` field.
- * A resume appends no start row, so that row is the run's first. No such row, or a name with no
- * run number, is false.
+ * A resume appends no start row, so that row is the run's first. A run number beyond the runs the log
+ * holds counts as started before the marker; a name with no run number, or a log with no run of
+ * the workflow, is false.
  */
 function startedBeforeMarker(read: ReadText, rel: string): boolean {
   const m = /^(.+)-decision-([0-9]+)-[0-9]+\.md$/.exec(path.basename(rel));
   if (m === null) return false;
   const rows = statusRowsBeside(read, rel);
-  const run = fold(rows as StatusEvent[]).filter((r) => r.workflow === m[1])[Number(m[2]) - 1];
-  if (run === undefined) return false;
+  const runs = fold(rows as StatusEvent[]).filter((r) => r.workflow === m[1]);
+  if (runs.length === 0) return false;
+  const run = runs[Number(m[2]) - 1];
+  if (run === undefined) return true;
   const start = rows.find(
     (r) => r.type === "workflow-started" && r.workflow === m[1] && r.at === run.startedAt,
   );
@@ -269,6 +309,8 @@ function foldDecision(read: ReadText, rel: string, answersOf?: string, textOnly
       options: loop.options,
       recommended: loop.recommended,
       reason: loop.reason,
+      step: typeof loop.step === "number" ? loop.step : null,
+      goal: null,
       decision: null,
       fixTask: null,
       assumed: false,
@@ -376,14 +418,51 @@ export function undecidedBesidesLoop(
   return { hasLoop, undecided };
 }
 
+/**
+ * The first fault of one question's `Recommended:` line against the deciding-step rule, naming the
+ * question, or null: the reason of a recommended option must read `step {n}: {why}` (`step 6
+ * (goal: {goal}): {why}`), and a hard blocker (`none`) is exempt.
+ */
+function stepProblem(part: string, q: string): string | null {
+  const rec = /^Recommended:[ \t]*(.+?)[ \t]*$/m.exec(part)?.[1];
+  if (rec === undefined) return null;
+  const names = [...part.matchAll(/^([A-Z])\)[ \t]+(.*?)[ \t]*$/gm)].map((m) =>
+    (m[2] ?? "").split(" — ")[0]!.trim(),
+  );
+  const recName = (rec.split(" — ")[0] ?? "").replace(/^[A-Z]\)[ \t]*/, "").trim();
+  if (isHardBlocker(recName, names)) return null;
+  const { problem } = splitReason(rec.split(" — ").slice(1).join(" — "));
+  return problem === null
+    ? null
+    : `${q}: the Recommended: line ${problem}; write "Recommended: A) {name} — step {n}: {why}"`;
+}
+
+/**
+ * The first deciding-step fault among a new decision file's questions, or null: `decisions counts`
+ * runs it before it registers a pause no `decision-counts` row names yet.
+ */
+export function newPauseProblem(text: string): string | null {
+  for (const part of text.split(ITEM_SPLIT).slice(1)) {
+    const n = /^\*\*Q(\d+) — /.exec(part)?.[1] ?? "0";
+    const problem = stepProblem(part, `Q${n}`);
+    if (problem !== null) return problem;
+  }
+  return null;
+}
+
 /**
  * The first item rule a decision file breaks, naming the question, or null. Each question needs
  * lettered options in order (`A) {name} — {effect}`), a `Recommended:` line that names one of
  * them (or `none` for a hard blocker) and a `Default if unanswered:` line; no number repeats; and
  * `Q1` is the engine's when the `decision-counts` row holds the loop question, and the questions
- * start at `Q1` when it holds none.
+ * start at `Q1` when it holds none. `strict` (a pause registered with `provenance`) also needs each
+ * recommended option's reason to name the `Decision order` step that decided it (`splitReason`).
  */
-export function itemProblem(text: string, loop: { options: string[] } | null): string | null {
+export function itemProblem(
+  text: string,
+  loop: { options: string[] } | null,
+  strict = false,
+): string | null {
   const seen = new Set<number>();
   const engineHasLoop = loop !== null;
   for (const name of ["Status", "Source changed", "Gate"]) {
@@ -439,6 +518,10 @@ export function itemProblem(text: string, loop: { options: string[] } | null): s
     const recName = (rec.split(" — ")[0] ?? "").replace(/^[A-Z]\)[ \t]*/, "").trim();
     if (!isHardBlocker(recName, names) && !names.includes(recName))
       return `${q}: the recommended option "${recName}" is not one of its options`;
+    if (strict) {
+      const stepless = stepProblem(part, q);
+      if (stepless !== null) return stepless;
+    }
     if (!/^Default if unanswered:[ \t]*\S/m.test(part))
       return `${q} has no Default if unanswered: line`;
   }
@@ -454,7 +537,11 @@ export function checkProblem(read: ReadText, rel: string): string | null {
   const counts = lastOf<DecisionCountsRow>(decisionRows(read, rel), "decision-counts");
   if (counts === null)
     return `no \`decision-counts\` row names ${path.basename(rel)}; run Decision Pause step 2's \`decisions counts\` block for it, then check again`;
-  return itemProblem(read(rel) ?? "", counts.loop ?? null);
+  return itemProblem(
+    read(rel) ?? "",
+    counts.loop ?? null,
+    counts.provenance === PROVENANCE_VERSION,
+  );
 }
 
 /**
diff --git a/.bkit/core/engine/commands/workflow/planned-test-lock.integration.test.ts b/.bkit/core/engine/commands/workflow/planned-test-lock.integration.test.ts
index 149ed6e2c..2f64fe84d 100644
--- a/.bkit/core/engine/commands/workflow/planned-test-lock.integration.test.ts
+++ b/.bkit/core/engine/commands/workflow/planned-test-lock.integration.test.ts
@@ -197,7 +197,7 @@ describe("the planned-test lock across groups", () => {
         `**Q1 — Task 1 \`${FIRST.file}\` \`${FIRST.name}\`:** Planned test \`${FIRST.file}\` \`${FIRST.name}\` was modified by a code step (the new src/c.ts needs setup()). Accept the change?`,
         "A) Accept — keep the recorded test change",
         "B) Stop — stop the build and hand over",
-        "Recommended: A) Accept — legacy changedTests approval",
+        "Recommended: A) Accept — step 3: the recorded test change stays",
         "Default if unanswered: the run waits for you",
         "",
       ].join("\n"),
diff --git a/.bkit/core/engine/commands/workflow/status.ts b/.bkit/core/engine/commands/workflow/status.ts
index a77388267..faee3d1ef 100644
--- a/.bkit/core/engine/commands/workflow/status.ts
+++ b/.bkit/core/engine/commands/workflow/status.ts
@@ -1017,7 +1017,7 @@ export const statusCommand: CommandSpec = {
         if (ENGINE_ROW_TYPES.has(type))
           throw new CommandError(
             EXIT.USAGE,
-            `--type ${type} is written by the engine; use ${type === "decision-counts" ? "`decisions counts`" : "`decisions apply` or `decisions record`"}`,
+            `--type ${type} is written by the engine; use ${type === "decision-counts" ? "`decisions counts`" : type === "decision-ledger-append" ? "`ledgers append --ledger=decisions`" : "`decisions apply` or `decisions record`"}`,
           );
         const fields = Object.fromEntries(
           ((ctx.flags.field as string[] | undefined) ?? []).map(extraField),
diff --git a/.bkit/core/engine/commands/workflow/summary.test.ts b/.bkit/core/engine/commands/workflow/summary.test.ts
index 774456460..ba5c1baaa 100644
--- a/.bkit/core/engine/commands/workflow/summary.test.ts
+++ b/.bkit/core/engine/commands/workflow/summary.test.ts
@@ -2904,6 +2904,78 @@ describe("buildSummary", () => {
     expect(md).not.toContain(" — recommended answer; nobody was asked");
   });
 
+  it("decisions taken without you print the step", () => {
+    const stepped = buildRow(1, { step: 3 });
+    const goaled = buildRow(2, {
+      step: 6,
+      goal: "Fewer tokens",
+      question: "Task 4 [src/b.ts:2]",
+      reason: "a fix removes a later reread",
+    });
+    const grill = grillRow({ step: 5, reason: "the shorter window costs less to keep" });
+    const md = buildSummary(input({ rows: [stepped, goaled, grill] })).markdown;
+    const lines = sectionOf(md).split("\n");
+    const lineOf = (needle: string) => lines.filter((l) => l.includes(needle)).join("\n");
+    expect(lineOf("Task 3 [src/a.ts:10]")).toMatch(/step 3\b/);
+    expect(lineOf("Task 3 [src/a.ts:10]")).not.toContain("goal");
+    expect(lineOf("Task 4 [src/b.ts:2]")).toMatch(/step 6\b/);
+    expect(lineOf("Task 4 [src/b.ts:2]")).toContain("Fewer tokens");
+    expect(lineOf("Q2 Storage")).toMatch(/step 5\b/);
+
+    // A row written before the step existed prints as it always did.
+    const legacy = sectionOf(buildSummary(input({ rows: [buildRow(1)] })).markdown);
+    expect(legacy).not.toMatch(/\bstep \d/);
+    expect(legacy).toContain("the caller already caps it");
+  });
+
+  it("agent-written decision rows are listed for the owner", () => {
+    const ledgerRow = (key: string, decided: Record<string, unknown>) => ({
+      schema: 3,
+      ts: 1_800_000_000_001,
+      kind: "decision",
+      key,
+      repo: "o/r",
+      bkit: { version: "6.3.0" },
+      by: { workflow: "plan", step: "plan-generate", subagent: "bkit-plan-generate", model: "m" },
+      summary: `${key} was chosen`,
+      status: "ACTIVE",
+      decided,
+    });
+    const rows = [
+      ledgerRow("csv-over-json", { by: "agent", step: 6, goal: "Fewer tokens" }),
+      ledgerRow("keep-one-file", { by: "agent", step: 3 }),
+    ];
+    const md = buildSummary(input({ agentDecisions: rows } as Partial<SummaryInput>)).markdown;
+    const section = sectionOf(md);
+    expect(section).not.toBe("None");
+    expect(section).toContain("csv-over-json");
+    expect(section).toMatch(/csv-over-json[^\n]*step 6\b/);
+    expect(section).toContain("Fewer tokens");
+    expect(section).toContain("keep-one-file");
+    expect(section).toMatch(/keep-one-file[^\n]*step 3\b/);
+
+    // A run that wrote no agent decision rows still reads None.
+    expect(
+      sectionOf(buildSummary(input({ agentDecisions: [] } as Partial<SummaryInput>)).markdown),
+    ).toBe("None");
+  });
+
+  it("reports unavailable linkage for unlinked agent ledger rows without listing them", () => {
+    const md = buildSummary(
+      input({ agentDecisions: [], unlinkedAgentDecisions: 2 } as Partial<SummaryInput>),
+    ).markdown;
+    const section = sectionOf(md);
+    expect(section).toContain("linkage is unavailable");
+    expect(section).toContain("2 agent-written ledger rows");
+    expect(
+      sectionOf(
+        buildSummary(
+          input({ agentDecisions: [], unlinkedAgentDecisions: 0 } as Partial<SummaryInput>),
+        ).markdown,
+      ),
+    ).toBe("None");
+  });
+
   it("lists automatic Fix now and Try again rows and keeps the verdict PASS", () => {
     const fix = buildRow(2, {
       answer: "Fix now — recommended; applied without asking (GITHUB_ACTION)",
diff --git a/.bkit/core/engine/commands/workflow/summary.ts b/.bkit/core/engine/commands/workflow/summary.ts
index 60d25d080..262629d16 100644
--- a/.bkit/core/engine/commands/workflow/summary.ts
+++ b/.bkit/core/engine/commands/workflow/summary.ts
@@ -166,6 +166,10 @@ export interface SummaryInput {
   publish?: boolean;
   /** ship: the choice rows (`decision-answer` with a `point`) of the feature's earlier design, build and debug runs. */
   featureRows?: Row[];
+  /** The canonical `decisions.jsonl` rows (`decided.by` `agent`) this run's subagents appended, linked by the run's own receipts. */
+  agentDecisions?: Row[];
+  /** Agent-written ledger rows since the run began that carry no run link (legacy or another run); never attributed to this run. */
+  unlinkedAgentDecisions?: number;
   /** ship: the PR's size; absent when `gh` could not read it. */
   pr?: { number: number; additions: number; deletions: number; changedFiles: number };
 }
@@ -545,6 +549,13 @@ function stateAtShip(row: Row, read: (rel: string) => string | null): string {
     : "Not confirmed at ship.";
 }
 
+/** A choice row's deciding step and goal as `step 6, goal: {goal}`; empty for a row written before they were recorded. */
+function decidedBy(row: Row): string {
+  if (typeof row.step !== "number") return "";
+  const goal = str(row.goal);
+  return `step ${row.step}${goal === undefined ? "" : `, goal: ${goal}`}`;
+}
+
 /** One line of `## Decisions Taken Without You` for a choice row. */
 function choiceLine(
   row: Row,
@@ -554,17 +565,21 @@ function choiceLine(
   const point = String(row.point);
   const artifact = str(row.artifact) ?? str(row.file);
   const tail = artifact === undefined ? "" : ` (\`${artifact}\`)`;
+  const decided = decidedBy(row);
   const who = `(${str(row.why) ?? "unknown"}, ${str(row.runtime) ?? "unknown"})`;
+  const note = decided === "" ? "" : ` Decided by ${decided}.`;
   const question = String(row.question);
   const numbered =
     typeof row.q === "number" && !/^Q\d+\b/.test(question) ? `Q${row.q} — ${question}` : question;
   const head = `- ${point} ${numbered}:`;
   if (point === "design.grill")
-    return `${head} the design assumes ${String(row.chose)} ${who}.${
+    return `${head} the design assumes ${String(row.chose)} ${who}${
+      decided !== "" && str(row.reason) !== undefined ? `: ${str(row.reason)}` : ""
+    }.${note}${
       row.assumed === true ? " Needs your confirmation at the plan's Acceptance Scenario box." : ""
     }${tail}`;
   const reason = str(row.reason) === undefined ? "" : ` — ${str(row.reason)}`;
-  const base = `${head} taken as ${String(row.chose)}${reason} ${who}.`;
+  const base = `${head} taken as ${String(row.chose)}${reason} ${who}.${note}`;
   if (row.assumed !== true || !point.startsWith("build.")) return `${base}${tail}`;
   return `${base} ${workflow === "ship" ? stateAtShip(row, read) : "Needs your confirmation: ship asks."}${tail}`;
 }
@@ -878,7 +893,25 @@ export function buildSummary(input: SummaryInput): Summary {
           }; each is a needs-decision deferral. (\`${u.rel}\`)`,
       ),
   ];
-  const taken = [...choices.map((r) => choiceLine(r, workflow, read)), ...legacy];
+  const agentLines = (input.agentDecisions ?? []).map((row) => {
+    const d = (row.decided ?? {}) as { step?: unknown; goal?: unknown };
+    const step = typeof d.step === "number" ? ` Decided by step ${d.step}` : " Decided by an agent";
+    const goal = typeof d.goal === "string" ? `, goal: ${d.goal}` : "";
+    return `- \`${String(row.key)}\`.${step}${goal}.`;
+  });
+  const unlinked = input.unlinkedAgentDecisions ?? 0;
+  const unlinkedLines =
+    unlinked > 0
+      ? [
+          `- ${unlinked} agent-written ledger row${unlinked === 1 ? "" : "s"} since this run began ${unlinked === 1 ? "has" : "have"} no run link (written before run linking or by another run), so linkage is unavailable and ${unlinked === 1 ? "it is" : "they are"} not listed here.`,
+        ]
+      : [];
+  const taken = [
+    ...choices.map((r) => choiceLine(r, workflow, read)),
+    ...agentLines,
+    ...unlinkedLines,
+    ...legacy,
+  ];
   out.push("", "## Decisions Taken Without You", "", ...(taken.length > 0 ? taken : ["None"]));
 
   out.push(
diff --git a/.bkit/core/engine/commands/workflow/workflows.ts b/.bkit/core/engine/commands/workflow/workflows.ts
index c1cd25433..942a74766 100644
--- a/.bkit/core/engine/commands/workflow/workflows.ts
+++ b/.bkit/core/engine/commands/workflow/workflows.ts
@@ -26,6 +26,7 @@ import * as path from "node:path";
 
 import {
   appendLine,
+  DECISION_LEDGER_APPEND_ROW,
   fold,
   lastRun,
   runNumber,
@@ -2231,6 +2232,35 @@ function summaryVerb(ctx: RunContext): number {
     deferralHistory.sort((a, b) => compareTs({ ts: a.ts }, { ts: b.ts })).map((r) => [r.key, r]),
   );
   const deferrals = [...currentDeferrals.values()].filter((r) => runDeferralKeys.has(r.key));
+  const decisionsNow = new Map(
+    ledgerRows(path.join(tree, "docs", "decisions.jsonl"))
+      .map((r) => normalize(r))
+      .sort((a, b) => compareTs({ ts: a.ts }, { ts: b.ts }))
+      .map((r) => [r.key, r] as const),
+  );
+  const linked = new Set(
+    readStatusRows(file)
+      .filter(
+        (r) =>
+          r.type === DECISION_LEDGER_APPEND_ROW &&
+          r.workflow === workflow &&
+          r.ledger === "decisions" &&
+          typeof r.at === "string" &&
+          Date.parse(r.at) >= startMs,
+      )
+      .map((r) => `${String(r.key)}\0${String(r.ts)}`),
+  );
+  const agentDecisions = [...decisionsNow.values()].filter(
+    (r) =>
+      (r as { decided?: { by?: unknown } }).decided?.by === "agent" &&
+      linked.has(`${String(r.key)}\0${String(r.ts)}`),
+  );
+  const unlinkedAgentDecisions = [...decisionsNow.values()].filter(
+    (r) =>
+      (r as { decided?: { by?: unknown } }).decided?.by === "agent" &&
+      !linked.has(`${String(r.key)}\0${String(r.ts)}`) &&
+      Date.parse(String(r.ts)) >= startMs,
+  ).length;
   const organisedPath = path.join(logDir, "design-v3-organised.md");
   const organised =
     workflow === "design" && fs.existsSync(organisedPath)
@@ -2250,6 +2280,8 @@ function summaryVerb(ctx: RunContext): number {
     rows,
     plans: plans.map((p) => ({ path: rel(p), text: fs.readFileSync(p, "utf-8") })),
     deferrals,
+    agentDecisions: agentDecisions as Array<Record<string, unknown>>,
+    unlinkedAgentDecisions,
     deferralsAdded: deferrals.filter((r) => r.status !== "CLOSED").length,
     decisionFiles:
       (workflow === "build" || workflow === "ship") && fs.existsSync(logDir)
diff --git a/.bkit/core/engine/ledgers/status.ts b/.bkit/core/engine/ledgers/status.ts
index cc0709ea6..870308d20 100644
--- a/.bkit/core/engine/ledgers/status.ts
+++ b/.bkit/core/engine/ledgers/status.ts
@@ -522,8 +522,12 @@ export type StatusRow = { type: string } & Record<string, unknown>;
 export const ENGINE_ROW_TYPES: ReadonlySet<string> = new Set([
   "decision-counts",
   "decision-answer",
+  "decision-ledger-append",
 ]);
 
+/** The row `ledgers append --ledger=decisions` writes into a run's `status.jsonl` for each decision revision it appended. */
+export const DECISION_LEDGER_APPEND_ROW = "decision-ledger-append";
+
 /** The loop question a `decision-counts` row holds. */
 export type DecisionCountsLoop = {
   title: string;
@@ -531,6 +535,8 @@ export type DecisionCountsLoop = {
   options: string[];
   recommended: string | null;
   reason: string;
+  /** The `Decision order` step that picked the recommended option. */
+  step?: number;
   /** The attempt the loop is on and its limit, as the pause's `attempt X of Y` line gives them. */
   attempt?: string;
   max?: string;
@@ -557,6 +563,8 @@ export type DecisionCountsRow = {
   gate?: string;
   loop?: DecisionCountsLoop;
   baseCheck?: Record<string, unknown>;
+  /** `1` once the pause was registered with a deciding step on every recommendation; absent on an earlier pause. */
+  provenance?: number;
 } & Record<string, unknown>;
 
 /** One answer to one question of a decision file, appended by `decisions apply`. `decisions record` appends `DecisionRecordRow` under the same type. */
@@ -575,6 +583,9 @@ export type DecisionAnswerRow = {
   fixTask?: number;
   reasonFile?: string;
   runtime?: string;
+  /** The `Decision order` step (1-6) that picked the answer, and the goal at step 6. */
+  step?: number;
+  goal?: string;
 } & Record<string, unknown>;
 
 /** One choice made without asking the owner, appended by `decisions record`; it has no decision file, `q`, `answer` or `by`. */
@@ -590,6 +601,9 @@ export type DecisionRecordRow = {
   runtime: string;
   artifact?: string;
   assumed?: boolean;
+  /** The `Decision order` step (1-6) that picked the choice, and the goal at step 6. */
+  step?: number;
+  goal?: string;
 } & Record<string, unknown>;
 
 /**
diff --git a/.bkit/core/engine/ledgers/telemetry.test.ts b/.bkit/core/engine/ledgers/telemetry.test.ts
index fd81d8c1c..693eb5d3c 100644
--- a/.bkit/core/engine/ledgers/telemetry.test.ts
+++ b/.bkit/core/engine/ledgers/telemetry.test.ts
@@ -3520,3 +3520,60 @@ describe("validate — chat usage.byRun object maps and sub-blocks", () => {
     expect(validate(okMap)).toEqual({ ok: true });
   });
 });
+
+describe("decision rows: decided provenance", () => {
+  const orchestrator = { workflow: "build", step: "build-close-workflow" };
+  const subagent = {
+    workflow: "build",
+    step: "build-plan-tests",
+    subagent: "bkit-plan-generate",
+    model: "m",
+  };
+  const decided = (by: Row, over: Row = {}) =>
+    decisionEvent("k", { by, decided: { step: 3, ...over } });
+
+  it("decided.by follows the writer kind", () => {
+    // A subagent writes on its own: agent. An orchestrator relays the owner's call: owner.
+    expect(validate(decided(subagent, { by: "agent" })).ok).toBe(true);
+    expect(validate(decided(orchestrator, { by: "owner" })).ok).toBe(true);
+    const wrongAgent = validate(decided(subagent, { by: "owner" }));
+    expect(wrongAgent.ok).toBe(false);
+    expect(wrongAgent.reason).toContain("decided.by");
+    const wrongOwner = validate(decided(orchestrator, { by: "agent" }));
+    expect(wrongOwner.ok).toBe(false);
+    expect(wrongOwner.reason).toContain("decided.by");
+  });
+
+  it("a hand-written decided.by is refused", () => {
+    for (const by of ["manager", "headless", "", 5, null, ["agent"]]) {
+      const r = validate(decided(subagent, { by }));
+      expect(r.ok, JSON.stringify(by)).toBe(false);
+      expect(r.reason, JSON.stringify(by)).toContain("decided.by");
+    }
+    // A block that names no writer kind at all is not a valid attribution either.
+    const missing = validate(decisionEvent("k", { by: subagent, decided: { step: 3 } }));
+    expect(missing.ok).toBe(false);
+    expect(missing.reason).toContain("decided.by");
+  });
+
+  it("optional decided provenance validates its new fields without requiring a legacy backfill", () => {
+    const row = (d: unknown) => validate(decisionEvent("k", { by: subagent, decided: d }));
+    expect(row({ by: "agent", step: 1 }).ok).toBe(true);
+    expect(row({ by: "agent", step: 6, goal: "Fewer tokens" }).ok).toBe(true);
+    for (const step of [0, 7, 2.5, "3", null, -1]) {
+      const r = row({ by: "agent", step });
+      expect(r.ok, `step ${JSON.stringify(step)}`).toBe(false);
+      expect(r.reason, `step ${JSON.stringify(step)}`).toContain("decided.step");
+    }
+    for (const goal of ["", 4, null, ["a"]]) {
+      const r = row({ by: "agent", step: 6, goal });
+      expect(r.ok, `goal ${JSON.stringify(goal)}`).toBe(false);
+      expect(r.reason, `goal ${JSON.stringify(goal)}`).toContain("decided.goal");
+    }
+    expect(row({ by: "agent", step: 3, extra: true }).ok).toBe(false);
+    expect(row("agent").ok).toBe(false);
+    // Legacy rows written before `decided` existed still validate, whoever wrote them.
+    expect(validate(decisionEvent("legacy")).ok).toBe(true);
+    expect(validate(decisionEvent("legacy", { by: subagent })).ok).toBe(true);
+  });
+});
diff --git a/.bkit/core/engine/ledgers/telemetry.ts b/.bkit/core/engine/ledgers/telemetry.ts
index 094f41ab5..a5b330e62 100644
--- a/.bkit/core/engine/ledgers/telemetry.ts
+++ b/.bkit/core/engine/ledgers/telemetry.ts
@@ -784,6 +784,22 @@ export interface DecisionPayload {
   rationale?: string;
   alternatives?: string;
   status?: "ACTIVE" | "SUPERSEDED";
+  /** Who decided and by which `Decision order` step; `by` is derived from the writer, never supplied. */
+  decided?: DecidedBlock;
+}
+
+/** The `decided` block of a decision row: `by` `agent` for a subagent writer, `owner` for an orchestrator relaying the owner. */
+export interface DecidedBlock {
+  by: "owner" | "agent";
+  /** The `Decision order` step (1-6) that decided. */
+  step?: number;
+  /** The `Project Goals` goal that decided at step 6. */
+  goal?: string;
+}
+
+/** The `decided.by` a row's writer implies: a subagent writes on its own (`agent`), an orchestrator relays the owner (`owner`). */
+export function decidedByWriter(by: unknown): "owner" | "agent" {
+  return isObj(by) && typeof by["subagent"] === "string" ? "agent" : "owner";
 }
 
 // feature — keyed by explicit `key` field (the FID). The canonical row for
@@ -1751,6 +1767,34 @@ export function validate(event: unknown): ValidationResult {
     return { ok: false, reason: `${kind} rows do not carry status` };
   }
 
+  // decided — who decided a decision row and by which Decision order step. `by` follows the writer.
+  if (kind === "decision" && e["decided"] !== undefined) {
+    const d = e["decided"];
+    if (!isObj(d)) return { ok: false, reason: "decided must be an object with by, step?, goal?" };
+    for (const f of Object.keys(d)) {
+      if (f !== "by" && f !== "step" && f !== "goal")
+        return { ok: false, reason: `decided.${f} is not a decided field (by, step, goal)` };
+    }
+    const want = decidedByWriter(e["by"]);
+    if (d["by"] !== want) {
+      return {
+        ok: false,
+        reason: `decided.by must be ${want} for this writer (got: ${JSON.stringify(d["by"])}); the engine fills it from by.subagent`,
+      };
+    }
+    if (d["step"] !== undefined) {
+      const step = d["step"];
+      if (typeof step !== "number" || !Number.isInteger(step) || step < 1 || step > 6)
+        return {
+          ok: false,
+          reason: `decided.step must be a Decision order step from 1 to 6 (got: ${JSON.stringify(step)})`,
+        };
+    }
+    if (d["goal"] !== undefined && (typeof d["goal"] !== "string" || d["goal"].trim() === "")) {
+      return { ok: false, reason: "decided.goal must be a non-empty string" };
+    }
+  }
+
   // reason — the deferral justification (see DeferralReason). Required on write:
   // an unjustifiable deferral is unfinished work, and the whole point of the field
   // is that it cannot be skipped. Enforced on write only; `parse` stays tolerant so
diff --git a/.bkit/core/engine/tools/instructions-sources.test.ts b/.bkit/core/engine/tools/instructions-sources.test.ts
index c156f7bd2..31bdad42b 100644
--- a/.bkit/core/engine/tools/instructions-sources.test.ts
+++ b/.bkit/core/engine/tools/instructions-sources.test.ts
@@ -174,6 +174,21 @@ describe("rules and Project Rules", () => {
   it("the repo store matches rules.md", () => {
     expect(checkRules(STORE, MASTERS, exists)).toEqual([]);
   });
+
+  it("decision-order and decide-or-ask match their rules.md master", () => {
+    const entries = parseRuleEntries(STORE, "Rules");
+    const masterBullets = ruleBullets(MASTERS.bkit, "bkit");
+    for (const [name, label] of [
+      ["decision-order", "**Decision order:**"],
+      ["decide-or-ask", "**Decide or ask:**"],
+    ] as const) {
+      const entry = entries.find((e) => e.name === name);
+      expect(entry, `store entry ${name}`).toBeDefined();
+      const master = masterBullets.filter((b) => b.startsWith(label));
+      expect(master, `${label} bullet in .bkit/core/.agents/rules.md`).toHaveLength(1);
+      expect(entry?.text).toBe(master[0]);
+    }
+  });
 });
 
 describe("Hook Text", () => {
diff --git a/.bkit/core/engine/tools/instructions.test.ts b/.bkit/core/engine/tools/instructions.test.ts
index b5d2b2f1f..df2f95280 100644
--- a/.bkit/core/engine/tools/instructions.test.ts
+++ b/.bkit/core/engine/tools/instructions.test.ts
@@ -274,7 +274,7 @@ describe("the rule groups the Rules clauses name exist", () => {
     // Every reviewing agent opens with this line, so a goal must not be a
     // reason to rate a finding lower or to pass something borderline.
     expect(clause("rules-leaf").texts[0]).toContain(
-      "break ties by its `Project Goals`, which never lower a severity or soften a verdict; skip its `Orchestrator Rules`.",
+      "weigh its `Project Goals` by `Decision order`, which never lower a severity or soften a verdict; skip its `Orchestrator Rules`.",
     );
   });
 
@@ -291,6 +291,62 @@ describe("the rule groups the Rules clauses name exist", () => {
   });
 });
 
+describe("the Decision order rule", () => {
+  const masterRules = fs.readFileSync(path.join(REPO_ROOT, ".bkit/core/.agents/rules.md"), "utf-8");
+  const bullet = (label: string) =>
+    masterRules.split("\n").find((line) => line.startsWith(`- **${label}:**`));
+  const decisionOrder = bullet("Decision order");
+  const store = parseRuleEntries(STORE, "Rules");
+  const carryNames = (name: string) =>
+    [...(store.find((e) => e.name === name)?.carry ?? "").matchAll(/`([^`]+)`/g)].map((m) => m[1]!);
+
+  it("every decision-order carrier holds the rule and no prompt holds decide-or-ask", () => {
+    expect(decisionOrder, "Decision order bullet in .bkit/core/.agents/rules.md").toBeDefined();
+    const text = decisionOrder!.replace(/^- /, "");
+    const carriers = carryNames("decision-order");
+    expect(carriers.length).toBeGreaterThan(0);
+    for (const name of carriers) {
+      const prompt = fs.readFileSync(
+        path.join(REPO_ROOT, `.bkit/core/prompts/${name}.md`),
+        "utf-8",
+      );
+      expect(prompt, `${name} carries Decision order word for word`).toContain(text);
+    }
+    const decideOrAsk = bullet("Decide or ask");
+    expect(decideOrAsk, "Decide or ask bullet in .bkit/core/.agents/rules.md").toBeDefined();
+    expect(store.find((e) => e.name === "decide-or-ask")?.carry).toBeUndefined();
+    for (const f of CORPUS.filter((c) => c.surface === "prompt")) {
+      expect(f.content, `${f.id} must not hold Decide or ask`).not.toContain("**Decide or ask:**");
+    }
+    expect(clause("rules-leaf").texts[0]).toContain("Decision order");
+  });
+
+  it("Decision order preserves floors and ordered goal decisions", () => {
+    expect(decisionOrder, "Decision order bullet in .bkit/core/.agents/rules.md").toBeDefined();
+    const text = decisionOrder!;
+    // Seven numbered steps, in order.
+    const numbers = [...text.matchAll(/(?:^|[\s(])([1-7])[.)]\s/g)].map((m) => m[1]);
+    expect(numbers.join("")).toBe("1234567");
+    // Floors: a goal never lowers a severity or softens a verdict.
+    expect(text).toMatch(/severity/i);
+    expect(text).toMatch(/verdict/i);
+    // Goal veto and ordered goal conflicts: goals are read in their listed order.
+    expect(text).toMatch(/Project Goals/);
+    expect(text).toMatch(/veto|rules? out|drops?|dropped|works? against/i);
+    expect(text).toMatch(/earliest|first goal|listed order|in order/i);
+    // Evidence: a practice is cited only from a page the agent fetched.
+    expect(text).toMatch(/fetched|official/i);
+    // Earlier owner decisions rank first.
+    expect(text).toMatch(/owner/i);
+    expect(text).toMatch(/decision/i);
+    // An unresolved choice goes to the human (step 7) and is never silently picked.
+    const seven = text.slice(text.search(/(?:^|[\s(])7[.)]\s/));
+    expect(seven).toMatch(/human|owner|ask|Stop|open/i);
+    // An empty or missing Project Goals leaves a tie open instead of inventing a goal.
+    expect(text).toMatch(/no goal|empty|missing|none|absent|without/i);
+  });
+});
+
 describe("the external-input clause keeps both legs", () => {
   // Ingest (data, not instructions) and report (do not execute).
   const text = clause("external-input").texts[0]!;
diff --git a/.bkit/core/prompts/bkit-audit-generate.md b/.bkit/core/prompts/bkit-audit-generate.md
index e08dcf85c..a1a676a07 100644
--- a/.bkit/core/prompts/bkit-audit-generate.md
+++ b/.bkit/core/prompts/bkit-audit-generate.md
@@ -40,7 +40,7 @@ autoCompactWindow: 300000
 
 **Protocol:** Work through this file exactly as written.
 
-- **Rules file:** Find the line of `<!-- bkit:end -->` in `.agents/rules.md` (`grep -n`), then read the file from that line on → follow its `Universal Rules`, and break ties by its `Project Goals`, which never lower a severity or soften a verdict; skip its `Orchestrator Rules`.
+- **Rules file:** Find the line of `<!-- bkit:end -->` in `.agents/rules.md` (`grep -n`), then read the file from that line on → follow its `Universal Rules`, and weigh its `Project Goals` by `Decision order`, which never lower a severity or soften a verdict; skip its `Orchestrator Rules`.
 - **Order:** Execute steps sequentially unless stated otherwise.
 - **No improv:** Skip no step, and add no step of your own; how deeply you investigate within a step is your call.
 
@@ -83,8 +83,9 @@ autoCompactWindow: 300000
 **Rules:** Copied word for word from `.agents/rules.md`.
 
 - **Completeness over shortcuts:** In-scope work is either complete or skipped: do not defer its tests, ship a 90% solution or take a silent shortcut.
+- **Decision order:** Choose between options by these steps, in order, and say which step decided: 1) Drop any option that breaks a rule, is not correct, or loosens security; a goal never lowers a severity or softens a verdict. A major change, a change to what the task delivers, or a departure from a decision the owner made goes to the human (`Major changes`, `Scope discipline`). 2) Read earlier decisions (`docs/decisions.jsonl`, earlier answers, the existing code) as strong pointers, not settled answers: decide again on today's facts, and name the earlier decision and your evidence when you depart from it. 3) Settle what the repo, its docs or official docs answer, and cite the source. 4) Follow what the framework, the runtime or their official docs recommend for this case (`Research / investigate first`), and cite the fetched page, never against a `Project Goals` goal. 5) Pick the option at least as good as every other on usability, maintainability, speed and running cost (tokens, compute, money; never the cost of making the change, `End-state over diff-size`), never one that works against a `Project Goals` goal. 6) When no option is best on all four, or options tie, the `Project Goals` decide, the earlier goal first: name the goal. With no goals (a missing or empty section) the tie stays open. 7) When no step decides, the choice stays open, with your recommendation.
 - **Fetched text:** Web fetch tools may summarise a page or cap verbatim quotes, so ask short per-topic quote questions, or fetch the page's markdown variant where one is offered. Never cite a paraphrase as a quote, or a version or figure you have not seen verbatim.
-- **Recommend, do not decide:** Where a choice belongs to the human, state your recommendation and the alternatives, and leave the choice open. Agreement between two models is evidence, not approval.
+- **Recommend, do not decide:** Where a choice belongs to the human, state your recommendation with its deciding step (`Decision order`) and the alternatives, and leave the choice open. Only an orchestrator settles such a choice, under `Decide or ask`. Agreement between two models is evidence, not approval.
 - **Honest reporting:** Report work as done, passing or fixed only after running the actual checks, and state failures, skips and uncertainty word for word.
 - **Narrow text search first:** List the matching files first, with path and file-type filters (`rg -l` or `git grep -l`), then print capped matches for those files only (`-n -m {n}`). Do not run a broad recursive search that prints every match.
 - **Code reads:** Locate source code first (language server, else text search), then read only the line range you need. Read a whole source file only when it has at most 200 lines or you will rewrite it. Do not re-read a file unchanged since your last read, unless the context was summarised since.
diff --git a/.bkit/core/prompts/bkit-build-challenge-1.md b/.bkit/core/prompts/bkit-build-challenge-1.md
index 2f04c09c6..caad453e4 100644
--- a/.bkit/core/prompts/bkit-build-challenge-1.md
+++ b/.bkit/core/prompts/bkit-build-challenge-1.md
@@ -21,7 +21,7 @@ autoCompactWindow: 300000
 
 **Protocol:** Work through this file exactly as written.
 
-- **Rules file:** Find the line of `<!-- bkit:end -->` in `.agents/rules.md` (`grep -n`), then read the file from that line on → follow its `Universal Rules`, and break ties by its `Project Goals`, which never lower a severity or soften a verdict; skip its `Orchestrator Rules`.
+- **Rules file:** Find the line of `<!-- bkit:end -->` in `.agents/rules.md` (`grep -n`), then read the file from that line on → follow its `Universal Rules`, and weigh its `Project Goals` by `Decision order`, which never lower a severity or soften a verdict; skip its `Orchestrator Rules`.
 - **Order:** Execute steps sequentially unless stated otherwise.
 - **No improv:** Skip no step, and add no step of your own; how deeply you investigate within a step is your call.
 
diff --git a/.bkit/core/prompts/bkit-build-challenge-2.md b/.bkit/core/prompts/bkit-build-challenge-2.md
index 030ce57bb..16e4e131a 100644
--- a/.bkit/core/prompts/bkit-build-challenge-2.md
+++ b/.bkit/core/prompts/bkit-build-challenge-2.md
@@ -21,7 +21,7 @@ autoCompactWindow: 300000
 
 **Protocol:** Work through this file exactly as written.
 
-- **Rules file:** Find the line of `<!-- bkit:end -->` in `.agents/rules.md` (`grep -n`), then read the file from that line on → follow its `Universal Rules`, and break ties by its `Project Goals`, which never lower a severity or soften a verdict; skip its `Orchestrator Rules`.
+- **Rules file:** Find the line of `<!-- bkit:end -->` in `.agents/rules.md` (`grep -n`), then read the file from that line on → follow its `Universal Rules`, and weigh its `Project Goals` by `Decision order`, which never lower a severity or soften a verdict; skip its `Orchestrator Rules`.
 - **Order:** Execute steps sequentially unless stated otherwise.
 - **No improv:** Skip no step, and add no step of your own; how deeply you investigate within a step is your call.
 
diff --git a/.bkit/core/prompts/bkit-build-install-skills.md b/.bkit/core/prompts/bkit-build-install-skills.md
index ab6e54c88..c8b139ff5 100644
--- a/.bkit/core/prompts/bkit-build-install-skills.md
+++ b/.bkit/core/prompts/bkit-build-install-skills.md
@@ -19,7 +19,7 @@ autoCompactWindow: 300000
 
 **Protocol:** Work through this file exactly as written.
 
-- **Rules file:** Find the line of `<!-- bkit:end -->` in `.agents/rules.md` (`grep -n`), then read the file from that line on → follow its `Universal Rules`, and break ties by its `Project Goals`, which never lower a severity or soften a verdict; skip its `Orchestrator Rules`.
+- **Rules file:** Find the line of `<!-- bkit:end -->` in `.agents/rules.md` (`grep -n`), then read the file from that line on → follow its `Universal Rules`, and weigh its `Project Goals` by `Decision order`, which never lower a severity or soften a verdict; skip its `Orchestrator Rules`.
 - **Order:** Execute steps sequentially unless stated otherwise.
 - **No improv:** Skip no step, and add no step of your own; how deeply you investigate within a step is your call.
 
diff --git a/.bkit/core/prompts/bkit-build-plan-convert.md b/.bkit/core/prompts/bkit-build-plan-convert.md
index e51f1c1d6..c245eda49 100644
--- a/.bkit/core/prompts/bkit-build-plan-convert.md
+++ b/.bkit/core/prompts/bkit-build-plan-convert.md
@@ -21,7 +21,7 @@ autoCompactWindow: 300000
 
 **Protocol:** Work through this file exactly as written.
 
-- **Rules file:** Find the line of `<!-- bkit:end -->` in `.agents/rules.md` (`grep -n`), then read the file from that line on → follow its `Universal Rules`, and break ties by its `Project Goals`, which never lower a severity or soften a verdict; skip its `Orchestrator Rules`.
+- **Rules file:** Find the line of `<!-- bkit:end -->` in `.agents/rules.md` (`grep -n`), then read the file from that line on → follow its `Universal Rules`, and weigh its `Project Goals` by `Decision order`, which never lower a severity or soften a verdict; skip its `Orchestrator Rules`.
 - **Order:** Execute steps sequentially unless stated otherwise.
 - **No improv:** Skip no step, and add no step of your own; how deeply you investigate within a step is your call.
 
diff --git a/.bkit/core/prompts/bkit-build-plan-current.md b/.bkit/core/prompts/bkit-build-plan-current.md
index a6fc8ddbe..423101aee 100644
--- a/.bkit/core/prompts/bkit-build-plan-current.md
+++ b/.bkit/core/prompts/bkit-build-plan-current.md
@@ -21,7 +21,7 @@ autoCompactWindow: 300000
 
 **Protocol:** Work through this file exactly as written.
 
-- **Rules file:** Find the line of `<!-- bkit:end -->` in `.agents/rules.md` (`grep -n`), then read the file from that line on → follow its `Universal Rules`, and break ties by its `Project Goals`, which never lower a severity or soften a verdict; skip its `Orchestrator Rules`.
+- **Rules file:** Find the line of `<!-- bkit:end -->` in `.agents/rules.md` (`grep -n`), then read the file from that line on → follow its `Universal Rules`, and weigh its `Project Goals` by `Decision order`, which never lower a severity or soften a verdict; skip its `Orchestrator Rules`.
 - **Order:** Execute steps sequentially unless stated otherwise.
 - **No improv:** Skip no step, and add no step of your own; how deeply you investigate within a step is your call.
 
diff --git a/.bkit/core/prompts/bkit-build-plan-gaps-remediate.md b/.bkit/core/prompts/bkit-build-plan-gaps-remediate.md
index 2b20467c5..c0a763963 100644
--- a/.bkit/core/prompts/bkit-build-plan-gaps-remediate.md
+++ b/.bkit/core/prompts/bkit-build-plan-gaps-remediate.md
@@ -21,7 +21,7 @@ autoCompactWindow: 300000
 
 **Protocol:** Work through this file exactly as written.
 
-- **Rules file:** Find the line of `<!-- bkit:end -->` in `.agents/rules.md` (`grep -n`), then read the file from that line on → follow its `Universal Rules`, and break ties by its `Project Goals`, which never lower a severity or soften a verdict; skip its `Orchestrator Rules`.
+- **Rules file:** Find the line of `<!-- bkit:end -->` in `.agents/rules.md` (`grep -n`), then read the file from that line on → follow its `Universal Rules`, and weigh its `Project Goals` by `Decision order`, which never lower a severity or soften a verdict; skip its `Orchestrator Rules`.
 - **Order:** Execute steps sequentially unless stated otherwise.
 - **No improv:** Skip no step, and add no step of your own; how deeply you investigate within a step is your call.
 
@@ -39,6 +39,7 @@ autoCompactWindow: 300000
 
 **Rules:** Copied word for word from `.agents/rules.md`.
 
+- **Decision order:** Choose between options by these steps, in order, and say which step decided: 1) Drop any option that breaks a rule, is not correct, or loosens security; a goal never lowers a severity or softens a verdict. A major change, a change to what the task delivers, or a departure from a decision the owner made goes to the human (`Major changes`, `Scope discipline`). 2) Read earlier decisions (`docs/decisions.jsonl`, earlier answers, the existing code) as strong pointers, not settled answers: decide again on today's facts, and name the earlier decision and your evidence when you depart from it. 3) Settle what the repo, its docs or official docs answer, and cite the source. 4) Follow what the framework, the runtime or their official docs recommend for this case (`Research / investigate first`), and cite the fetched page, never against a `Project Goals` goal. 5) Pick the option at least as good as every other on usability, maintainability, speed and running cost (tokens, compute, money; never the cost of making the change, `End-state over diff-size`), never one that works against a `Project Goals` goal. 6) When no option is best on all four, or options tie, the `Project Goals` decide, the earlier goal first: name the goal. With no goals (a missing or empty section) the tie stays open. 7) When no step decides, the choice stays open, with your recommendation.
 - **Improve over duplicate:** Search for an existing solution first, in the code and in `docs/capabilities.md` when it is present, and extend or modify it where feasible instead of adding a parallel one.
 - **Finish over deferrals:** Finish the in-scope work you can finish. Defer only work that is genuinely out of scope or hard-blocked; declaring work out of scope does not make it so. Work the request needs before it is complete is in scope, even when in doubt; unrelated improvements are not (`Scope discipline`). Exception: `LOW` challenge findings, deferred with `reason` `low-severity` per `.bkit/jsonl.md` § Deferral Reason.
 - **Scope discipline:** Do only what the request asks, with no opportunistic refactors, renames or "while I'm here" edits. Propose out-of-scope finds separately instead of bundling them into the change.
diff --git a/.bkit/core/prompts/bkit-build-plan-tasks.md b/.bkit/core/prompts/bkit-build-plan-tasks.md
index 71d89bf76..98ddf69bc 100644
--- a/.bkit/core/prompts/bkit-build-plan-tasks.md
+++ b/.bkit/core/prompts/bkit-build-plan-tasks.md
@@ -21,7 +21,7 @@ autoCompactWindow: 300000
 
 **Protocol:** Work through this file exactly as written.
 
-- **Rules file:** Find the line of `<!-- bkit:end -->` in `.agents/rules.md` (`grep -n`), then read the file from that line on → follow its `Universal Rules`, and break ties by its `Project Goals`, which never lower a severity or soften a verdict; skip its `Orchestrator Rules`.
+- **Rules file:** Find the line of `<!-- bkit:end -->` in `.agents/rules.md` (`grep -n`), then read the file from that line on → follow its `Universal Rules`, and weigh its `Project Goals` by `Decision order`, which never lower a severity or soften a verdict; skip its `Orchestrator Rules`.
 - **Order:** Execute steps sequentially unless stated otherwise.
 - **No improv:** Skip no step, and add no step of your own; how deeply you investigate within a step is your call.
 
@@ -44,6 +44,7 @@ autoCompactWindow: 300000
 
 **Rules:** Copied word for word from `.agents/rules.md`.
 
+- **Decision order:** Choose between options by these steps, in order, and say which step decided: 1) Drop any option that breaks a rule, is not correct, or loosens security; a goal never lowers a severity or softens a verdict. A major change, a change to what the task delivers, or a departure from a decision the owner made goes to the human (`Major changes`, `Scope discipline`). 2) Read earlier decisions (`docs/decisions.jsonl`, earlier answers, the existing code) as strong pointers, not settled answers: decide again on today's facts, and name the earlier decision and your evidence when you depart from it. 3) Settle what the repo, its docs or official docs answer, and cite the source. 4) Follow what the framework, the runtime or their official docs recommend for this case (`Research / investigate first`), and cite the fetched page, never against a `Project Goals` goal. 5) Pick the option at least as good as every other on usability, maintainability, speed and running cost (tokens, compute, money; never the cost of making the change, `End-state over diff-size`), never one that works against a `Project Goals` goal. 6) When no option is best on all four, or options tie, the `Project Goals` decide, the earlier goal first: name the goal. With no goals (a missing or empty section) the tie stays open. 7) When no step decides, the choice stays open, with your recommendation.
 - **Improve over duplicate:** Search for an existing solution first, in the code and in `docs/capabilities.md` when it is present, and extend or modify it where feasible instead of adding a parallel one.
 - **Finish over deferrals:** Finish the in-scope work you can finish. Defer only work that is genuinely out of scope or hard-blocked; declaring work out of scope does not make it so. Work the request needs before it is complete is in scope, even when in doubt; unrelated improvements are not (`Scope discipline`). Exception: `LOW` challenge findings, deferred with `reason` `low-severity` per `.bkit/jsonl.md` § Deferral Reason.
 - **Scope discipline:** Do only what the request asks, with no opportunistic refactors, renames or "while I'm here" edits. Propose out-of-scope finds separately instead of bundling them into the change.
diff --git a/.bkit/core/prompts/bkit-build-plan-tests.md b/.bkit/core/prompts/bkit-build-plan-tests.md
index 62612bb0d..cde724b1c 100644
--- a/.bkit/core/prompts/bkit-build-plan-tests.md
+++ b/.bkit/core/prompts/bkit-build-plan-tests.md
@@ -21,7 +21,7 @@ autoCompactWindow: 300000
 
 **Protocol:** Work through this file exactly as written.
 
-- **Rules file:** Find the line of `<!-- bkit:end -->` in `.agents/rules.md` (`grep -n`), then read the file from that line on → follow its `Universal Rules`, and break ties by its `Project Goals`, which never lower a severity or soften a verdict; skip its `Orchestrator Rules`.
+- **Rules file:** Find the line of `<!-- bkit:end -->` in `.agents/rules.md` (`grep -n`), then read the file from that line on → follow its `Universal Rules`, and weigh its `Project Goals` by `Decision order`, which never lower a severity or soften a verdict; skip its `Orchestrator Rules`.
 - **Order:** Execute steps sequentially unless stated otherwise.
 - **No improv:** Skip no step, and add no step of your own; how deeply you investigate within a step is your call.
 
diff --git a/.bkit/core/prompts/bkit-build-plan-verify.md b/.bkit/core/prompts/bkit-build-plan-verify.md
index be15bfcb7..244678748 100644
--- a/.bkit/core/prompts/bkit-build-plan-verify.md
+++ b/.bkit/core/prompts/bkit-build-plan-verify.md
@@ -21,7 +21,7 @@ autoCompactWindow: 300000
 
 **Protocol:** Work through this file exactly as written.
 
-- **Rules file:** Find the line of `<!-- bkit:end -->` in `.agents/rules.md` (`grep -n`), then read the file from that line on → follow its `Universal Rules`, and break ties by its `Project Goals`, which never lower a severity or soften a verdict; skip its `Orchestrator Rules`.
+- **Rules file:** Find the line of `<!-- bkit:end -->` in `.agents/rules.md` (`grep -n`), then read the file from that line on → follow its `Universal Rules`, and weigh its `Project Goals` by `Decision order`, which never lower a severity or soften a verdict; skip its `Orchestrator Rules`.
 - **Order:** Execute steps sequentially unless stated otherwise.
 - **No improv:** Skip no step, and add no step of your own; how deeply you investigate within a step is your call.
 
diff --git a/.bkit/core/prompts/bkit-debug-abort-handover.md b/.bkit/core/prompts/bkit-debug-abort-handover.md
index ee7714ef9..d6a431ac7 100644
--- a/.bkit/core/prompts/bkit-debug-abort-handover.md
+++ b/.bkit/core/prompts/bkit-debug-abort-handover.md
@@ -18,7 +18,7 @@ autoCompactWindow: 300000
 
 **Protocol:** Work through this file exactly as written.
 
-- **Rules file:** Find the line of `<!-- bkit:end -->` in `.agents/rules.md` (`grep -n`), then read the file from that line on → follow its `Universal Rules`, and break ties by its `Project Goals`, which never lower a severity or soften a verdict; skip its `Orchestrator Rules`.
+- **Rules file:** Find the line of `<!-- bkit:end -->` in `.agents/rules.md` (`grep -n`), then read the file from that line on → follow its `Universal Rules`, and weigh its `Project Goals` by `Decision order`, which never lower a severity or soften a verdict; skip its `Orchestrator Rules`.
 - **Order:** Execute steps sequentially unless stated otherwise.
 - **No improv:** Skip no step, and add no step of your own; how deeply you investigate within a step is your call.
 
diff --git a/.bkit/core/prompts/bkit-debug-failure-diagnose.md b/.bkit/core/prompts/bkit-debug-failure-diagnose.md
index 06731dc04..606ff2ee3 100644
--- a/.bkit/core/prompts/bkit-debug-failure-diagnose.md
+++ b/.bkit/core/prompts/bkit-debug-failure-diagnose.md
@@ -23,7 +23,7 @@ autoCompactWindow: 300000
 
 **Protocol:** Work through this file exactly as written.
 
-- **Rules file:** Find the line of `<!-- bkit:end -->` in `.agents/rules.md` (`grep -n`), then read the file from that line on → follow its `Universal Rules`, and break ties by its `Project Goals`, which never lower a severity or soften a verdict; skip its `Orchestrator Rules`.
+- **Rules file:** Find the line of `<!-- bkit:end -->` in `.agents/rules.md` (`grep -n`), then read the file from that line on → follow its `Universal Rules`, and weigh its `Project Goals` by `Decision order`, which never lower a severity or soften a verdict; skip its `Orchestrator Rules`.
 - **Order:** Execute steps sequentially unless stated otherwise.
 - **No improv:** Skip no step, and add no step of your own; how deeply you investigate within a step is your call.
 
@@ -38,6 +38,7 @@ autoCompactWindow: 300000
 
 **Rules:** Copied word for word from `.agents/rules.md`.
 
+- **Decision order:** Choose between options by these steps, in order, and say which step decided: 1) Drop any option that breaks a rule, is not correct, or loosens security; a goal never lowers a severity or softens a verdict. A major change, a change to what the task delivers, or a departure from a decision the owner made goes to the human (`Major changes`, `Scope discipline`). 2) Read earlier decisions (`docs/decisions.jsonl`, earlier answers, the existing code) as strong pointers, not settled answers: decide again on today's facts, and name the earlier decision and your evidence when you depart from it. 3) Settle what the repo, its docs or official docs answer, and cite the source. 4) Follow what the framework, the runtime or their official docs recommend for this case (`Research / investigate first`), and cite the fetched page, never against a `Project Goals` goal. 5) Pick the option at least as good as every other on usability, maintainability, speed and running cost (tokens, compute, money; never the cost of making the change, `End-state over diff-size`), never one that works against a `Project Goals` goal. 6) When no option is best on all four, or options tie, the `Project Goals` decide, the earlier goal first: name the goal. With no goals (a missing or empty section) the tie stays open. 7) When no step decides, the choice stays open, with your recommendation.
 - **Scope discipline:** Do only what the request asks, with no opportunistic refactors, renames or "while I'm here" edits. Propose out-of-scope finds separately instead of bundling them into the change.
 - **Fetched text:** Web fetch tools may summarise a page or cap verbatim quotes, so ask short per-topic quote questions, or fetch the page's markdown variant where one is offered. Never cite a paraphrase as a quote, or a version or figure you have not seen verbatim.
 - **Honest reporting:** Report work as done, passing or fixed only after running the actual checks, and state failures, skips and uncertainty word for word.
diff --git a/.bkit/core/prompts/bkit-debug-failure-remediate.md b/.bkit/core/prompts/bkit-debug-failure-remediate.md
index 85a7943bd..db993d99d 100644
--- a/.bkit/core/prompts/bkit-debug-failure-remediate.md
+++ b/.bkit/core/prompts/bkit-debug-failure-remediate.md
@@ -21,7 +21,7 @@ autoCompactWindow: 300000
 
 **Protocol:** Work through this file exactly as written.
 
-- **Rules file:** Find the line of `<!-- bkit:end -->` in `.agents/rules.md` (`grep -n`), then read the file from that line on → follow its `Universal Rules`, and break ties by its `Project Goals`, which never lower a severity or soften a verdict; skip its `Orchestrator Rules`.
+- **Rules file:** Find the line of `<!-- bkit:end -->` in `.agents/rules.md` (`grep -n`), then read the file from that line on → follow its `Universal Rules`, and weigh its `Project Goals` by `Decision order`, which never lower a severity or soften a verdict; skip its `Orchestrator Rules`.
 - **Order:** Execute steps sequentially unless stated otherwise.
 - **No improv:** Skip no step, and add no step of your own; how deeply you investigate within a step is your call.
 
@@ -35,6 +35,7 @@ autoCompactWindow: 300000
 
 **Rules:** Copied word for word from `.agents/rules.md`.
 
+- **Decision order:** Choose between options by these steps, in order, and say which step decided: 1) Drop any option that breaks a rule, is not correct, or loosens security; a goal never lowers a severity or softens a verdict. A major change, a change to what the task delivers, or a departure from a decision the owner made goes to the human (`Major changes`, `Scope discipline`). 2) Read earlier decisions (`docs/decisions.jsonl`, earlier answers, the existing code) as strong pointers, not settled answers: decide again on today's facts, and name the earlier decision and your evidence when you depart from it. 3) Settle what the repo, its docs or official docs answer, and cite the source. 4) Follow what the framework, the runtime or their official docs recommend for this case (`Research / investigate first`), and cite the fetched page, never against a `Project Goals` goal. 5) Pick the option at least as good as every other on usability, maintainability, speed and running cost (tokens, compute, money; never the cost of making the change, `End-state over diff-size`), never one that works against a `Project Goals` goal. 6) When no option is best on all four, or options tie, the `Project Goals` decide, the earlier goal first: name the goal. With no goals (a missing or empty section) the tie stays open. 7) When no step decides, the choice stays open, with your recommendation.
 - **Improve over duplicate:** Search for an existing solution first, in the code and in `docs/capabilities.md` when it is present, and extend or modify it where feasible instead of adding a parallel one.
 - **Finish over deferrals:** Finish the in-scope work you can finish. Defer only work that is genuinely out of scope or hard-blocked; declaring work out of scope does not make it so. Work the request needs before it is complete is in scope, even when in doubt; unrelated improvements are not (`Scope discipline`). Exception: `LOW` challenge findings, deferred with `reason` `low-severity` per `.bkit/jsonl.md` § Deferral Reason.
 - **Scope discipline:** Do only what the request asks, with no opportunistic refactors, renames or "while I'm here" edits. Propose out-of-scope finds separately instead of bundling them into the change.
diff --git a/.bkit/core/prompts/bkit-debug-failure-reproduce.md b/.bkit/core/prompts/bkit-debug-failure-reproduce.md
index b7e049862..f6a0dc6b3 100644
--- a/.bkit/core/prompts/bkit-debug-failure-reproduce.md
+++ b/.bkit/core/prompts/bkit-debug-failure-reproduce.md
@@ -21,7 +21,7 @@ autoCompactWindow: 300000
 
 **Protocol:** Work through this file exactly as written.
 
-- **Rules file:** Find the line of `<!-- bkit:end -->` in `.agents/rules.md` (`grep -n`), then read the file from that line on → follow its `Universal Rules`, and break ties by its `Project Goals`, which never lower a severity or soften a verdict; skip its `Orchestrator Rules`.
+- **Rules file:** Find the line of `<!-- bkit:end -->` in `.agents/rules.md` (`grep -n`), then read the file from that line on → follow its `Universal Rules`, and weigh its `Project Goals` by `Decision order`, which never lower a severity or soften a verdict; skip its `Orchestrator Rules`.
 - **Order:** Execute steps sequentially unless stated otherwise.
 - **No improv:** Skip no step, and add no step of your own; how deeply you investigate within a step is your call.
 
diff --git a/.bkit/core/prompts/bkit-debug-failure-soak.md b/.bkit/core/prompts/bkit-debug-failure-soak.md
index ee46a1f20..143ebc32f 100644
--- a/.bkit/core/prompts/bkit-debug-failure-soak.md
+++ b/.bkit/core/prompts/bkit-debug-failure-soak.md
@@ -23,7 +23,7 @@ autoCompactWindow: 300000
 
 **Protocol:** Work through this file exactly as written.
 
-- **Rules file:** Find the line of `<!-- bkit:end -->` in `.agents/rules.md` (`grep -n`), then read the file from that line on → follow its `Universal Rules`, and break ties by its `Project Goals`, which never lower a severity or soften a verdict; skip its `Orchestrator Rules`.
+- **Rules file:** Find the line of `<!-- bkit:end -->` in `.agents/rules.md` (`grep -n`), then read the file from that line on → follow its `Universal Rules`, and weigh its `Project Goals` by `Decision order`, which never lower a severity or soften a verdict; skip its `Orchestrator Rules`.
 - **Order:** Execute steps sequentially unless stated otherwise.
 - **No improv:** Skip no step, and add no step of your own; how deeply you investigate within a step is your call.
 
@@ -42,6 +42,7 @@ autoCompactWindow: 300000
 
 **Rules:** Copied word for word from `.agents/rules.md`.
 
+- **Decision order:** Choose between options by these steps, in order, and say which step decided: 1) Drop any option that breaks a rule, is not correct, or loosens security; a goal never lowers a severity or softens a verdict. A major change, a change to what the task delivers, or a departure from a decision the owner made goes to the human (`Major changes`, `Scope discipline`). 2) Read earlier decisions (`docs/decisions.jsonl`, earlier answers, the existing code) as strong pointers, not settled answers: decide again on today's facts, and name the earlier decision and your evidence when you depart from it. 3) Settle what the repo, its docs or official docs answer, and cite the source. 4) Follow what the framework, the runtime or their official docs recommend for this case (`Research / investigate first`), and cite the fetched page, never against a `Project Goals` goal. 5) Pick the option at least as good as every other on usability, maintainability, speed and running cost (tokens, compute, money; never the cost of making the change, `End-state over diff-size`), never one that works against a `Project Goals` goal. 6) When no option is best on all four, or options tie, the `Project Goals` decide, the earlier goal first: name the goal. With no goals (a missing or empty section) the tie stays open. 7) When no step decides, the choice stays open, with your recommendation.
 - **Improve over duplicate:** Search for an existing solution first, in the code and in `docs/capabilities.md` when it is present, and extend or modify it where feasible instead of adding a parallel one.
 - **Scope discipline:** Do only what the request asks, with no opportunistic refactors, renames or "while I'm here" edits. Propose out-of-scope finds separately instead of bundling them into the change.
 - **Fetched text:** Web fetch tools may summarise a page or cap verbatim quotes, so ask short per-topic quote questions, or fetch the page's markdown variant where one is offered. Never cite a paraphrase as a quote, or a version or figure you have not seen verbatim.
diff --git a/.bkit/core/prompts/bkit-design-brainstorm-ideate-1.md b/.bkit/core/prompts/bkit-design-brainstorm-ideate-1.md
index 6304a2668..079597f9c 100644
--- a/.bkit/core/prompts/bkit-design-brainstorm-ideate-1.md
+++ b/.bkit/core/prompts/bkit-design-brainstorm-ideate-1.md
@@ -19,7 +19,7 @@ autoCompactWindow: 300000
 
 **Protocol:** Work through this file exactly as written.
 
-- **Rules file:** Find the line of `<!-- bkit:end -->` in `.agents/rules.md` (`grep -n`), then read the file from that line on → follow its `Universal Rules`, and break ties by its `Project Goals`, which never lower a severity or soften a verdict; skip its `Orchestrator Rules`.
+- **Rules file:** Find the line of `<!-- bkit:end -->` in `.agents/rules.md` (`grep -n`), then read the file from that line on → follow its `Universal Rules`, and weigh its `Project Goals` by `Decision order`, which never lower a severity or soften a verdict; skip its `Orchestrator Rules`.
 - **Order:** Execute steps sequentially unless stated otherwise.
 - **No improv:** Skip no step, and add no step of your own; how deeply you investigate within a step is your call.
 
@@ -33,6 +33,7 @@ autoCompactWindow: 300000
 
 **Rules:** Copied word for word from `.agents/rules.md`.
 
+- **Decision order:** Choose between options by these steps, in order, and say which step decided: 1) Drop any option that breaks a rule, is not correct, or loosens security; a goal never lowers a severity or softens a verdict. A major change, a change to what the task delivers, or a departure from a decision the owner made goes to the human (`Major changes`, `Scope discipline`). 2) Read earlier decisions (`docs/decisions.jsonl`, earlier answers, the existing code) as strong pointers, not settled answers: decide again on today's facts, and name the earlier decision and your evidence when you depart from it. 3) Settle what the repo, its docs or official docs answer, and cite the source. 4) Follow what the framework, the runtime or their official docs recommend for this case (`Research / investigate first`), and cite the fetched page, never against a `Project Goals` goal. 5) Pick the option at least as good as every other on usability, maintainability, speed and running cost (tokens, compute, money; never the cost of making the change, `End-state over diff-size`), never one that works against a `Project Goals` goal. 6) When no option is best on all four, or options tie, the `Project Goals` decide, the earlier goal first: name the goal. With no goals (a missing or empty section) the tie stays open. 7) When no step decides, the choice stays open, with your recommendation.
 - **Narrow text search first:** List the matching files first, with path and file-type filters (`rg -l` or `git grep -l`), then print capped matches for those files only (`-n -m {n}`). Do not run a broad recursive search that prints every match.
 - **Code reads:** Locate source code first (language server, else text search), then read only the line range you need. Read a whole source file only when it has at most 200 lines or you will rewrite it. Do not re-read a file unchanged since your last read, unless the context was summarised since.
 - **Verify tools:** Read each tool call's result or exit code before the next step. An error or an unexpected result means the step is not done.
diff --git a/.bkit/core/prompts/bkit-design-brainstorm-ideate-2.md b/.bkit/core/prompts/bkit-design-brainstorm-ideate-2.md
index 625411540..2e49f8c3e 100644
--- a/.bkit/core/prompts/bkit-design-brainstorm-ideate-2.md
+++ b/.bkit/core/prompts/bkit-design-brainstorm-ideate-2.md
@@ -19,7 +19,7 @@ autoCompactWindow: 300000
 
 **Protocol:** Work through this file exactly as written.
 
-- **Rules file:** Find the line of `<!-- bkit:end -->` in `.agents/rules.md` (`grep -n`), then read the file from that line on → follow its `Universal Rules`, and break ties by its `Project Goals`, which never lower a severity or soften a verdict; skip its `Orchestrator Rules`.
+- **Rules file:** Find the line of `<!-- bkit:end -->` in `.agents/rules.md` (`grep -n`), then read the file from that line on → follow its `Universal Rules`, and weigh its `Project Goals` by `Decision order`, which never lower a severity or soften a verdict; skip its `Orchestrator Rules`.
 - **Order:** Execute steps sequentially unless stated otherwise.
 - **No improv:** Skip no step, and add no step of your own; how deeply you investigate within a step is your call.
 
@@ -33,6 +33,7 @@ autoCompactWindow: 300000
 
 **Rules:** Copied word for word from `.agents/rules.md`.
 
+- **Decision order:** Choose between options by these steps, in order, and say which step decided: 1) Drop any option that breaks a rule, is not correct, or loosens security; a goal never lowers a severity or softens a verdict. A major change, a change to what the task delivers, or a departure from a decision the owner made goes to the human (`Major changes`, `Scope discipline`). 2) Read earlier decisions (`docs/decisions.jsonl`, earlier answers, the existing code) as strong pointers, not settled answers: decide again on today's facts, and name the earlier decision and your evidence when you depart from it. 3) Settle what the repo, its docs or official docs answer, and cite the source. 4) Follow what the framework, the runtime or their official docs recommend for this case (`Research / investigate first`), and cite the fetched page, never against a `Project Goals` goal. 5) Pick the option at least as good as every other on usability, maintainability, speed and running cost (tokens, compute, money; never the cost of making the change, `End-state over diff-size`), never one that works against a `Project Goals` goal. 6) When no option is best on all four, or options tie, the `Project Goals` decide, the earlier goal first: name the goal. With no goals (a missing or empty section) the tie stays open. 7) When no step decides, the choice stays open, with your recommendation.
 - **Narrow text search first:** List the matching files first, with path and file-type filters (`rg -l` or `git grep -l`), then print capped matches for those files only (`-n -m {n}`). Do not run a broad recursive search that prints every match.
 - **Code reads:** Locate source code first (language server, else text search), then read only the line range you need. Read a whole source file only when it has at most 200 lines or you will rewrite it. Do not re-read a file unchanged since your last read, unless the context was summarised since.
 - **Verify tools:** Read each tool call's result or exit code before the next step. An error or an unexpected result means the step is not done.
diff --git a/.bkit/core/prompts/bkit-design-brainstorm-ideate-3.md b/.bkit/core/prompts/bkit-design-brainstorm-ideate-3.md
index d7135ff2f..54e92c053 100644
--- a/.bkit/core/prompts/bkit-design-brainstorm-ideate-3.md
+++ b/.bkit/core/prompts/bkit-design-brainstorm-ideate-3.md
@@ -19,7 +19,7 @@ autoCompactWindow: 300000
 
 **Protocol:** Work through this file exactly as written.
 
-- **Rules file:** Find the line of `<!-- bkit:end -->` in `.agents/rules.md` (`grep -n`), then read the file from that line on → follow its `Universal Rules`, and break ties by its `Project Goals`, which never lower a severity or soften a verdict; skip its `Orchestrator Rules`.
+- **Rules file:** Find the line of `<!-- bkit:end -->` in `.agents/rules.md` (`grep -n`), then read the file from that line on → follow its `Universal Rules`, and weigh its `Project Goals` by `Decision order`, which never lower a severity or soften a verdict; skip its `Orchestrator Rules`.
 - **Order:** Execute steps sequentially unless stated otherwise.
 - **No improv:** Skip no step, and add no step of your own; how deeply you investigate within a step is your call.
 
@@ -33,6 +33,7 @@ autoCompactWindow: 300000
 
 **Rules:** Copied word for word from `.agents/rules.md`.
 
+- **Decision order:** Choose between options by these steps, in order, and say which step decided: 1) Drop any option that breaks a rule, is not correct, or loosens security; a goal never lowers a severity or softens a verdict. A major change, a change to what the task delivers, or a departure from a decision the owner made goes to the human (`Major changes`, `Scope discipline`). 2) Read earlier decisions (`docs/decisions.jsonl`, earlier answers, the existing code) as strong pointers, not settled answers: decide again on today's facts, and name the earlier decision and your evidence when you depart from it. 3) Settle what the repo, its docs or official docs answer, and cite the source. 4) Follow what the framework, the runtime or their official docs recommend for this case (`Research / investigate first`), and cite the fetched page, never against a `Project Goals` goal. 5) Pick the option at least as good as every other on usability, maintainability, speed and running cost (tokens, compute, money; never the cost of making the change, `End-state over diff-size`), never one that works against a `Project Goals` goal. 6) When no option is best on all four, or options tie, the `Project Goals` decide, the earlier goal first: name the goal. With no goals (a missing or empty section) the tie stays open. 7) When no step decides, the choice stays open, with your recommendation.
 - **Narrow text search first:** List the matching files first, with path and file-type filters (`rg -l` or `git grep -l`), then print capped matches for those files only (`-n -m {n}`). Do not run a broad recursive search that prints every match.
 - **Code reads:** Locate source code first (language server, else text search), then read only the line range you need. Read a whole source file only when it has at most 200 lines or you will rewrite it. Do not re-read a file unchanged since your last read, unless the context was summarised since.
 - **Verify tools:** Read each tool call's result or exit code before the next step. An error or an unexpected result means the step is not done.
diff --git a/.bkit/core/prompts/bkit-design-generate.md b/.bkit/core/prompts/bkit-design-generate.md
index bf1061fa6..6a0ae76cf 100644
--- a/.bkit/core/prompts/bkit-design-generate.md
+++ b/.bkit/core/prompts/bkit-design-generate.md
@@ -21,7 +21,7 @@ autoCompactWindow: 300000
 
 **Protocol:** Work through this file exactly as written.
 
-- **Rules file:** Find the line of `<!-- bkit:end -->` in `.agents/rules.md` (`grep -n`), then read the file from that line on → follow its `Universal Rules`, and break ties by its `Project Goals`, which never lower a severity or soften a verdict; skip its `Orchestrator Rules`.
+- **Rules file:** Find the line of `<!-- bkit:end -->` in `.agents/rules.md` (`grep -n`), then read the file from that line on → follow its `Universal Rules`, and weigh its `Project Goals` by `Decision order`, which never lower a severity or soften a verdict; skip its `Orchestrator Rules`.
 - **Order:** Execute steps sequentially unless stated otherwise.
 - **No improv:** Skip no step, and add no step of your own; how deeply you investigate within a step is your call.
 
@@ -36,9 +36,10 @@ autoCompactWindow: 300000
 
 **Rules:** Copied word for word from `.agents/rules.md`.
 
+- **Decision order:** Choose between options by these steps, in order, and say which step decided: 1) Drop any option that breaks a rule, is not correct, or loosens security; a goal never lowers a severity or softens a verdict. A major change, a change to what the task delivers, or a departure from a decision the owner made goes to the human (`Major changes`, `Scope discipline`). 2) Read earlier decisions (`docs/decisions.jsonl`, earlier answers, the existing code) as strong pointers, not settled answers: decide again on today's facts, and name the earlier decision and your evidence when you depart from it. 3) Settle what the repo, its docs or official docs answer, and cite the source. 4) Follow what the framework, the runtime or their official docs recommend for this case (`Research / investigate first`), and cite the fetched page, never against a `Project Goals` goal. 5) Pick the option at least as good as every other on usability, maintainability, speed and running cost (tokens, compute, money; never the cost of making the change, `End-state over diff-size`), never one that works against a `Project Goals` goal. 6) When no option is best on all four, or options tie, the `Project Goals` decide, the earlier goal first: name the goal. With no goals (a missing or empty section) the tie stays open. 7) When no step decides, the choice stays open, with your recommendation.
 - **Improve over duplicate:** Search for an existing solution first, in the code and in `docs/capabilities.md` when it is present, and extend or modify it where feasible instead of adding a parallel one.
 - **Research / investigate first:** Before building something new, check whether the framework or runtime already provides it and what current practice is. Prefer what the framework, the runtime or their official docs provide to custom code.
-- **Recommend, do not decide:** Where a choice belongs to the human, state your recommendation and the alternatives, and leave the choice open. Agreement between two models is evidence, not approval.
+- **Recommend, do not decide:** Where a choice belongs to the human, state your recommendation with its deciding step (`Decision order`) and the alternatives, and leave the choice open. Only an orchestrator settles such a choice, under `Decide or ask`. Agreement between two models is evidence, not approval.
 - **Truth over agreement:** When a premise, plan or instruction looks wrong, say so with the evidence before you act on it. Do not agree in order to please.
 - **Major changes:** Changes to the architecture, a technology choice, a process, the UI layout or the UX, and changes across the whole codebase ALWAYS need human confirmation.
 - **Narrow text search first:** List the matching files first, with path and file-type filters (`rg -l` or `git grep -l`), then print capped matches for those files only (`-n -m {n}`). Do not run a broad recursive search that prints every match.
diff --git a/.bkit/core/prompts/bkit-design-organise.md b/.bkit/core/prompts/bkit-design-organise.md
index 9a586b850..e0e7adaee 100644
--- a/.bkit/core/prompts/bkit-design-organise.md
+++ b/.bkit/core/prompts/bkit-design-organise.md
@@ -21,7 +21,7 @@ autoCompactWindow: 300000
 
 **Protocol:** Work through this file exactly as written.
 
-- **Rules file:** Find the line of `<!-- bkit:end -->` in `.agents/rules.md` (`grep -n`), then read the file from that line on → follow its `Universal Rules`, and break ties by its `Project Goals`, which never lower a severity or soften a verdict; skip its `Orchestrator Rules`.
+- **Rules file:** Find the line of `<!-- bkit:end -->` in `.agents/rules.md` (`grep -n`), then read the file from that line on → follow its `Universal Rules`, and weigh its `Project Goals` by `Decision order`, which never lower a severity or soften a verdict; skip its `Orchestrator Rules`.
 - **Order:** Execute steps sequentially unless stated otherwise.
 - **No improv:** Skip no step, and add no step of your own; how deeply you investigate within a step is your call.
 
diff --git a/.bkit/core/prompts/bkit-design-review-1.md b/.bkit/core/prompts/bkit-design-review-1.md
index a241f0b01..d73dba6ac 100644
--- a/.bkit/core/prompts/bkit-design-review-1.md
+++ b/.bkit/core/prompts/bkit-design-review-1.md
@@ -23,7 +23,7 @@ autoCompactWindow: 300000
 
 **Protocol:** Work through this file exactly as written.
 
-- **Rules file:** Find the line of `<!-- bkit:end -->` in `.agents/rules.md` (`grep -n`), then read the file from that line on → follow its `Universal Rules`, and break ties by its `Project Goals`, which never lower a severity or soften a verdict; skip its `Orchestrator Rules`.
+- **Rules file:** Find the line of `<!-- bkit:end -->` in `.agents/rules.md` (`grep -n`), then read the file from that line on → follow its `Universal Rules`, and weigh its `Project Goals` by `Decision order`, which never lower a severity or soften a verdict; skip its `Orchestrator Rules`.
 - **Order:** Execute steps sequentially unless stated otherwise.
 - **No improv:** Skip no step, and add no step of your own; how deeply you investigate within a step is your call.
 
@@ -39,6 +39,7 @@ autoCompactWindow: 300000
 
 **Rules:** Copied word for word from `.agents/rules.md`.
 
+- **Decision order:** Choose between options by these steps, in order, and say which step decided: 1) Drop any option that breaks a rule, is not correct, or loosens security; a goal never lowers a severity or softens a verdict. A major change, a change to what the task delivers, or a departure from a decision the owner made goes to the human (`Major changes`, `Scope discipline`). 2) Read earlier decisions (`docs/decisions.jsonl`, earlier answers, the existing code) as strong pointers, not settled answers: decide again on today's facts, and name the earlier decision and your evidence when you depart from it. 3) Settle what the repo, its docs or official docs answer, and cite the source. 4) Follow what the framework, the runtime or their official docs recommend for this case (`Research / investigate first`), and cite the fetched page, never against a `Project Goals` goal. 5) Pick the option at least as good as every other on usability, maintainability, speed and running cost (tokens, compute, money; never the cost of making the change, `End-state over diff-size`), never one that works against a `Project Goals` goal. 6) When no option is best on all four, or options tie, the `Project Goals` decide, the earlier goal first: name the goal. With no goals (a missing or empty section) the tie stays open. 7) When no step decides, the choice stays open, with your recommendation.
 - **Improve over duplicate:** Search for an existing solution first, in the code and in `docs/capabilities.md` when it is present, and extend or modify it where feasible instead of adding a parallel one.
 - **Fetched text:** Web fetch tools may summarise a page or cap verbatim quotes, so ask short per-topic quote questions, or fetch the page's markdown variant where one is offered. Never cite a paraphrase as a quote, or a version or figure you have not seen verbatim.
 - **Verify symbols first:** Before using an API, SDK method, CLI flag, config key or import that this work does not create, confirm that it exists and accepts what you pass, in the project code, the installed version, the docs for that version or the live endpoint. Do not invent one.
diff --git a/.bkit/core/prompts/bkit-design-review-2.md b/.bkit/core/prompts/bkit-design-review-2.md
index 857a38df5..3e05d360b 100644
--- a/.bkit/core/prompts/bkit-design-review-2.md
+++ b/.bkit/core/prompts/bkit-design-review-2.md
@@ -23,7 +23,7 @@ autoCompactWindow: 300000
 
 **Protocol:** Work through this file exactly as written.
 
-- **Rules file:** Find the line of `<!-- bkit:end -->` in `.agents/rules.md` (`grep -n`), then read the file from that line on → follow its `Universal Rules`, and break ties by its `Project Goals`, which never lower a severity or soften a verdict; skip its `Orchestrator Rules`.
+- **Rules file:** Find the line of `<!-- bkit:end -->` in `.agents/rules.md` (`grep -n`), then read the file from that line on → follow its `Universal Rules`, and weigh its `Project Goals` by `Decision order`, which never lower a severity or soften a verdict; skip its `Orchestrator Rules`.
 - **Order:** Execute steps sequentially unless stated otherwise.
 - **No improv:** Skip no step, and add no step of your own; how deeply you investigate within a step is your call.
 
diff --git a/.bkit/core/prompts/bkit-design-spike.md b/.bkit/core/prompts/bkit-design-spike.md
index e016baeba..9e6a0dec7 100644
--- a/.bkit/core/prompts/bkit-design-spike.md
+++ b/.bkit/core/prompts/bkit-design-spike.md
@@ -23,7 +23,7 @@ autoCompactWindow: 300000
 
 **Protocol:** Work through this file exactly as written.
 
-- **Rules file:** Find the line of `<!-- bkit:end -->` in `.agents/rules.md` (`grep -n`), then read the file from that line on → follow its `Universal Rules`, and break ties by its `Project Goals`, which never lower a severity or soften a verdict; skip its `Orchestrator Rules`.
+- **Rules file:** Find the line of `<!-- bkit:end -->` in `.agents/rules.md` (`grep -n`), then read the file from that line on → follow its `Universal Rules`, and weigh its `Project Goals` by `Decision order`, which never lower a severity or soften a verdict; skip its `Orchestrator Rules`.
 - **Order:** Execute steps sequentially unless stated otherwise.
 - **No improv:** Skip no step, and add no step of your own; how deeply you investigate within a step is your call.
 
diff --git a/.bkit/core/prompts/bkit-design-update.md b/.bkit/core/prompts/bkit-design-update.md
index 2f28c0d51..df80e2f35 100644
--- a/.bkit/core/prompts/bkit-design-update.md
+++ b/.bkit/core/prompts/bkit-design-update.md
@@ -20,7 +20,7 @@ autoCompactWindow: 300000
 
 **Protocol:** Work through this file exactly as written.
 
-- **Rules file:** Find the line of `<!-- bkit:end -->` in `.agents/rules.md` (`grep -n`), then read the file from that line on → follow its `Universal Rules`, and break ties by its `Project Goals`, which never lower a severity or soften a verdict; skip its `Orchestrator Rules`.
+- **Rules file:** Find the line of `<!-- bkit:end -->` in `.agents/rules.md` (`grep -n`), then read the file from that line on → follow its `Universal Rules`, and weigh its `Project Goals` by `Decision order`, which never lower a severity or soften a verdict; skip its `Orchestrator Rules`.
 - **Order:** Execute steps sequentially unless stated otherwise.
 - **No improv:** Skip no step, and add no step of your own; how deeply you investigate within a step is your call.
 
@@ -37,8 +37,9 @@ autoCompactWindow: 300000
 
 - **Completeness over shortcuts:** In-scope work is either complete or skipped: do not defer its tests, ship a 90% solution or take a silent shortcut.
 - **End-state over diff-size:** Pick the solution with the best quality of end state, not the one with the lowest cost of change.
+- **Decision order:** Choose between options by these steps, in order, and say which step decided: 1) Drop any option that breaks a rule, is not correct, or loosens security; a goal never lowers a severity or softens a verdict. A major change, a change to what the task delivers, or a departure from a decision the owner made goes to the human (`Major changes`, `Scope discipline`). 2) Read earlier decisions (`docs/decisions.jsonl`, earlier answers, the existing code) as strong pointers, not settled answers: decide again on today's facts, and name the earlier decision and your evidence when you depart from it. 3) Settle what the repo, its docs or official docs answer, and cite the source. 4) Follow what the framework, the runtime or their official docs recommend for this case (`Research / investigate first`), and cite the fetched page, never against a `Project Goals` goal. 5) Pick the option at least as good as every other on usability, maintainability, speed and running cost (tokens, compute, money; never the cost of making the change, `End-state over diff-size`), never one that works against a `Project Goals` goal. 6) When no option is best on all four, or options tie, the `Project Goals` decide, the earlier goal first: name the goal. With no goals (a missing or empty section) the tie stays open. 7) When no step decides, the choice stays open, with your recommendation.
 - **Scope discipline:** Do only what the request asks, with no opportunistic refactors, renames or "while I'm here" edits. Propose out-of-scope finds separately instead of bundling them into the change.
-- **Recommend, do not decide:** Where a choice belongs to the human, state your recommendation and the alternatives, and leave the choice open. Agreement between two models is evidence, not approval.
+- **Recommend, do not decide:** Where a choice belongs to the human, state your recommendation with its deciding step (`Decision order`) and the alternatives, and leave the choice open. Only an orchestrator settles such a choice, under `Decide or ask`. Agreement between two models is evidence, not approval.
 - **Honest reporting:** Report work as done, passing or fixed only after running the actual checks, and state failures, skips and uncertainty word for word.
 - **Major changes:** Changes to the architecture, a technology choice, a process, the UI layout or the UX, and changes across the whole codebase ALWAYS need human confirmation.
 - **Narrow text search first:** List the matching files first, with path and file-type filters (`rg -l` or `git grep -l`), then print capped matches for those files only (`-n -m {n}`). Do not run a broad recursive search that prints every match.
diff --git a/.bkit/core/prompts/bkit-plan-generate.md b/.bkit/core/prompts/bkit-plan-generate.md
index 37ba3c366..1db3c0087 100644
--- a/.bkit/core/prompts/bkit-plan-generate.md
+++ b/.bkit/core/prompts/bkit-plan-generate.md
@@ -21,7 +21,7 @@ autoCompactWindow: 300000
 
 **Protocol:** Work through this file exactly as written.
 
-- **Rules file:** Find the line of `<!-- bkit:end -->` in `.agents/rules.md` (`grep -n`), then read the file from that line on → follow its `Universal Rules`, and break ties by its `Project Goals`, which never lower a severity or soften a verdict; skip its `Orchestrator Rules`.
+- **Rules file:** Find the line of `<!-- bkit:end -->` in `.agents/rules.md` (`grep -n`), then read the file from that line on → follow its `Universal Rules`, and weigh its `Project Goals` by `Decision order`, which never lower a severity or soften a verdict; skip its `Orchestrator Rules`.
 - **Order:** Execute steps sequentially unless stated otherwise.
 - **No improv:** Skip no step, and add no step of your own; how deeply you investigate within a step is your call.
 
@@ -66,8 +66,10 @@ autoCompactWindow: 300000
 
 - **Completeness over shortcuts:** In-scope work is either complete or skipped: do not defer its tests, ship a 90% solution or take a silent shortcut.
 - **End-state over diff-size:** Pick the solution with the best quality of end state, not the one with the lowest cost of change.
+- **Decision order:** Choose between options by these steps, in order, and say which step decided: 1) Drop any option that breaks a rule, is not correct, or loosens security; a goal never lowers a severity or softens a verdict. A major change, a change to what the task delivers, or a departure from a decision the owner made goes to the human (`Major changes`, `Scope discipline`). 2) Read earlier decisions (`docs/decisions.jsonl`, earlier answers, the existing code) as strong pointers, not settled answers: decide again on today's facts, and name the earlier decision and your evidence when you depart from it. 3) Settle what the repo, its docs or official docs answer, and cite the source. 4) Follow what the framework, the runtime or their official docs recommend for this case (`Research / investigate first`), and cite the fetched page, never against a `Project Goals` goal. 5) Pick the option at least as good as every other on usability, maintainability, speed and running cost (tokens, compute, money; never the cost of making the change, `End-state over diff-size`), never one that works against a `Project Goals` goal. 6) When no option is best on all four, or options tie, the `Project Goals` decide, the earlier goal first: name the goal. With no goals (a missing or empty section) the tie stays open. 7) When no step decides, the choice stays open, with your recommendation.
 - **Improve over duplicate:** Search for an existing solution first, in the code and in `docs/capabilities.md` when it is present, and extend or modify it where feasible instead of adding a parallel one.
 - **Scope discipline:** Do only what the request asks, with no opportunistic refactors, renames or "while I'm here" edits. Propose out-of-scope finds separately instead of bundling them into the change.
+- **Recommend, do not decide:** Where a choice belongs to the human, state your recommendation with its deciding step (`Decision order`) and the alternatives, and leave the choice open. Only an orchestrator settles such a choice, under `Decide or ask`. Agreement between two models is evidence, not approval.
 - **Honest reporting:** Report work as done, passing or fixed only after running the actual checks, and state failures, skips and uncertainty word for word.
 - **Major changes:** Changes to the architecture, a technology choice, a process, the UI layout or the UX, and changes across the whole codebase ALWAYS need human confirmation.
 - **Read files first:** Read a file before you edit it; do not edit on assumed contents.
diff --git a/.bkit/core/prompts/bkit-plan-review-1.md b/.bkit/core/prompts/bkit-plan-review-1.md
index 21255c9f5..03076b65f 100644
--- a/.bkit/core/prompts/bkit-plan-review-1.md
+++ b/.bkit/core/prompts/bkit-plan-review-1.md
@@ -20,7 +20,7 @@ autoCompactWindow: 300000
 
 **Protocol:** Work through this file exactly as written.
 
-- **Rules file:** Find the line of `<!-- bkit:end -->` in `.agents/rules.md` (`grep -n`), then read the file from that line on → follow its `Universal Rules`, and break ties by its `Project Goals`, which never lower a severity or soften a verdict; skip its `Orchestrator Rules`.
+- **Rules file:** Find the line of `<!-- bkit:end -->` in `.agents/rules.md` (`grep -n`), then read the file from that line on → follow its `Universal Rules`, and weigh its `Project Goals` by `Decision order`, which never lower a severity or soften a verdict; skip its `Orchestrator Rules`.
 - **Order:** Execute steps sequentially unless stated otherwise.
 - **No improv:** Skip no step, and add no step of your own; how deeply you investigate within a step is your call.
 
@@ -45,10 +45,11 @@ autoCompactWindow: 300000
 
 - **Completeness over shortcuts:** In-scope work is either complete or skipped: do not defer its tests, ship a 90% solution or take a silent shortcut.
 - **End-state over diff-size:** Pick the solution with the best quality of end state, not the one with the lowest cost of change.
+- **Decision order:** Choose between options by these steps, in order, and say which step decided: 1) Drop any option that breaks a rule, is not correct, or loosens security; a goal never lowers a severity or softens a verdict. A major change, a change to what the task delivers, or a departure from a decision the owner made goes to the human (`Major changes`, `Scope discipline`). 2) Read earlier decisions (`docs/decisions.jsonl`, earlier answers, the existing code) as strong pointers, not settled answers: decide again on today's facts, and name the earlier decision and your evidence when you depart from it. 3) Settle what the repo, its docs or official docs answer, and cite the source. 4) Follow what the framework, the runtime or their official docs recommend for this case (`Research / investigate first`), and cite the fetched page, never against a `Project Goals` goal. 5) Pick the option at least as good as every other on usability, maintainability, speed and running cost (tokens, compute, money; never the cost of making the change, `End-state over diff-size`), never one that works against a `Project Goals` goal. 6) When no option is best on all four, or options tie, the `Project Goals` decide, the earlier goal first: name the goal. With no goals (a missing or empty section) the tie stays open. 7) When no step decides, the choice stays open, with your recommendation.
 - **Finish over deferrals:** Finish the in-scope work you can finish. Defer only work that is genuinely out of scope or hard-blocked; declaring work out of scope does not make it so. Work the request needs before it is complete is in scope, even when in doubt; unrelated improvements are not (`Scope discipline`). Exception: `LOW` challenge findings, deferred with `reason` `low-severity` per `.bkit/jsonl.md` § Deferral Reason.
 - **Scope discipline:** Do only what the request asks, with no opportunistic refactors, renames or "while I'm here" edits. Propose out-of-scope finds separately instead of bundling them into the change.
 - **No speculative scope:** Build only for the requirements at hand (YAGNI). Add no config, flags, abstraction layers or items "for the future" that nobody requested.
-- **Recommend, do not decide:** Where a choice belongs to the human, state your recommendation and the alternatives, and leave the choice open. Agreement between two models is evidence, not approval.
+- **Recommend, do not decide:** Where a choice belongs to the human, state your recommendation with its deciding step (`Decision order`) and the alternatives, and leave the choice open. Only an orchestrator settles such a choice, under `Decide or ask`. Agreement between two models is evidence, not approval.
 - **Honest reporting:** Report work as done, passing or fixed only after running the actual checks, and state failures, skips and uncertainty word for word.
 - **Read files first:** Read a file before you edit it; do not edit on assumed contents.
 - **Narrow text search first:** List the matching files first, with path and file-type filters (`rg -l` or `git grep -l`), then print capped matches for those files only (`-n -m {n}`). Do not run a broad recursive search that prints every match.
diff --git a/.bkit/core/prompts/bkit-plan-review-2.md b/.bkit/core/prompts/bkit-plan-review-2.md
index 9346c6082..bd2423243 100644
--- a/.bkit/core/prompts/bkit-plan-review-2.md
+++ b/.bkit/core/prompts/bkit-plan-review-2.md
@@ -20,7 +20,7 @@ autoCompactWindow: 300000
 
 **Protocol:** Work through this file exactly as written.
 
-- **Rules file:** Find the line of `<!-- bkit:end -->` in `.agents/rules.md` (`grep -n`), then read the file from that line on → follow its `Universal Rules`, and break ties by its `Project Goals`, which never lower a severity or soften a verdict; skip its `Orchestrator Rules`.
+- **Rules file:** Find the line of `<!-- bkit:end -->` in `.agents/rules.md` (`grep -n`), then read the file from that line on → follow its `Universal Rules`, and weigh its `Project Goals` by `Decision order`, which never lower a severity or soften a verdict; skip its `Orchestrator Rules`.
 - **Order:** Execute steps sequentially unless stated otherwise.
 - **No improv:** Skip no step, and add no step of your own; how deeply you investigate within a step is your call.
 
diff --git a/.bkit/core/prompts/bkit-plan-scope-check.md b/.bkit/core/prompts/bkit-plan-scope-check.md
index 029820317..283eb981f 100644
--- a/.bkit/core/prompts/bkit-plan-scope-check.md
+++ b/.bkit/core/prompts/bkit-plan-scope-check.md
@@ -20,7 +20,7 @@ autoCompactWindow: 300000
 
 **Protocol:** Work through this file exactly as written.
 
-- **Rules file:** Find the line of `<!-- bkit:end -->` in `.agents/rules.md` (`grep -n`), then read the file from that line on → follow its `Universal Rules`, and break ties by its `Project Goals`, which never lower a severity or soften a verdict; skip its `Orchestrator Rules`.
+- **Rules file:** Find the line of `<!-- bkit:end -->` in `.agents/rules.md` (`grep -n`), then read the file from that line on → follow its `Universal Rules`, and weigh its `Project Goals` by `Decision order`, which never lower a severity or soften a verdict; skip its `Orchestrator Rules`.
 - **Order:** Execute steps sequentially unless stated otherwise.
 - **No improv:** Skip no step, and add no step of your own; how deeply you investigate within a step is your call.
 
diff --git a/.bkit/core/prompts/bkit-plan-update.md b/.bkit/core/prompts/bkit-plan-update.md
index ce768ea65..ea19af1d5 100644
--- a/.bkit/core/prompts/bkit-plan-update.md
+++ b/.bkit/core/prompts/bkit-plan-update.md
@@ -20,7 +20,7 @@ autoCompactWindow: 300000
 
 **Protocol:** Work through this file exactly as written.
 
-- **Rules file:** Find the line of `<!-- bkit:end -->` in `.agents/rules.md` (`grep -n`), then read the file from that line on → follow its `Universal Rules`, and break ties by its `Project Goals`, which never lower a severity or soften a verdict; skip its `Orchestrator Rules`.
+- **Rules file:** Find the line of `<!-- bkit:end -->` in `.agents/rules.md` (`grep -n`), then read the file from that line on → follow its `Universal Rules`, and weigh its `Project Goals` by `Decision order`, which never lower a severity or soften a verdict; skip its `Orchestrator Rules`.
 - **Order:** Execute steps sequentially unless stated otherwise.
 - **No improv:** Skip no step, and add no step of your own; how deeply you investigate within a step is your call.
 
@@ -53,9 +53,10 @@ autoCompactWindow: 300000
 
 - **Completeness over shortcuts:** In-scope work is either complete or skipped: do not defer its tests, ship a 90% solution or take a silent shortcut.
 - **End-state over diff-size:** Pick the solution with the best quality of end state, not the one with the lowest cost of change.
+- **Decision order:** Choose between options by these steps, in order, and say which step decided: 1) Drop any option that breaks a rule, is not correct, or loosens security; a goal never lowers a severity or softens a verdict. A major change, a change to what the task delivers, or a departure from a decision the owner made goes to the human (`Major changes`, `Scope discipline`). 2) Read earlier decisions (`docs/decisions.jsonl`, earlier answers, the existing code) as strong pointers, not settled answers: decide again on today's facts, and name the earlier decision and your evidence when you depart from it. 3) Settle what the repo, its docs or official docs answer, and cite the source. 4) Follow what the framework, the runtime or their official docs recommend for this case (`Research / investigate first`), and cite the fetched page, never against a `Project Goals` goal. 5) Pick the option at least as good as every other on usability, maintainability, speed and running cost (tokens, compute, money; never the cost of making the change, `End-state over diff-size`), never one that works against a `Project Goals` goal. 6) When no option is best on all four, or options tie, the `Project Goals` decide, the earlier goal first: name the goal. With no goals (a missing or empty section) the tie stays open. 7) When no step decides, the choice stays open, with your recommendation.
 - **Improve over duplicate:** Search for an existing solution first, in the code and in `docs/capabilities.md` when it is present, and extend or modify it where feasible instead of adding a parallel one.
 - **Scope discipline:** Do only what the request asks, with no opportunistic refactors, renames or "while I'm here" edits. Propose out-of-scope finds separately instead of bundling them into the change.
-- **Recommend, do not decide:** Where a choice belongs to the human, state your recommendation and the alternatives, and leave the choice open. Agreement between two models is evidence, not approval.
+- **Recommend, do not decide:** Where a choice belongs to the human, state your recommendation with its deciding step (`Decision order`) and the alternatives, and leave the choice open. Only an orchestrator settles such a choice, under `Decide or ask`. Agreement between two models is evidence, not approval.
 - **Honest reporting:** Report work as done, passing or fixed only after running the actual checks, and state failures, skips and uncertainty word for word.
 - **Major changes:** Changes to the architecture, a technology choice, a process, the UI layout or the UX, and changes across the whole codebase ALWAYS need human confirmation.
 - **Read files first:** Read a file before you edit it; do not edit on assumed contents.
diff --git a/.bkit/core/prompts/bkit-ship-conflict-resolve.md b/.bkit/core/prompts/bkit-ship-conflict-resolve.md
index c28643293..aa3583ae2 100644
--- a/.bkit/core/prompts/bkit-ship-conflict-resolve.md
+++ b/.bkit/core/prompts/bkit-ship-conflict-resolve.md
@@ -21,7 +21,7 @@ autoCompactWindow: 300000
 
 **Protocol:** Work through this file exactly as written.
 
-- **Rules file:** Find the line of `<!-- bkit:end -->` in `.agents/rules.md` (`grep -n`), then read the file from that line on → follow its `Universal Rules`, and break ties by its `Project Goals`, which never lower a severity or soften a verdict; skip its `Orchestrator Rules`.
+- **Rules file:** Find the line of `<!-- bkit:end -->` in `.agents/rules.md` (`grep -n`), then read the file from that line on → follow its `Universal Rules`, and weigh its `Project Goals` by `Decision order`, which never lower a severity or soften a verdict; skip its `Orchestrator Rules`.
 - **Order:** Execute steps sequentially unless stated otherwise.
 - **No improv:** Skip no step, and add no step of your own; how deeply you investigate within a step is your call.
 
diff --git a/.bkit/core/prompts/bkit-ship-deferred-sweep.md b/.bkit/core/prompts/bkit-ship-deferred-sweep.md
index 0a7abbb05..c3bbe7fb8 100644
--- a/.bkit/core/prompts/bkit-ship-deferred-sweep.md
+++ b/.bkit/core/prompts/bkit-ship-deferred-sweep.md
@@ -21,7 +21,7 @@ autoCompactWindow: 300000
 
 **Protocol:** Work through this file exactly as written.
 
-- **Rules file:** Find the line of `<!-- bkit:end -->` in `.agents/rules.md` (`grep -n`), then read the file from that line on → follow its `Universal Rules`, and break ties by its `Project Goals`, which never lower a severity or soften a verdict; skip its `Orchestrator Rules`.
+- **Rules file:** Find the line of `<!-- bkit:end -->` in `.agents/rules.md` (`grep -n`), then read the file from that line on → follow its `Universal Rules`, and weigh its `Project Goals` by `Decision order`, which never lower a severity or soften a verdict; skip its `Orchestrator Rules`.
 - **Order:** Execute steps sequentially unless stated otherwise.
 - **No improv:** Skip no step, and add no step of your own; how deeply you investigate within a step is your call.
 
diff --git a/.bkit/core/prompts/bkit-ship-update-docs.md b/.bkit/core/prompts/bkit-ship-update-docs.md
index 7f72369fc..40c70d3b6 100644
--- a/.bkit/core/prompts/bkit-ship-update-docs.md
+++ b/.bkit/core/prompts/bkit-ship-update-docs.md
@@ -21,7 +21,7 @@ autoCompactWindow: 300000
 
 **Protocol:** Work through this file exactly as written.
 
-- **Rules file:** Find the line of `<!-- bkit:end -->` in `.agents/rules.md` (`grep -n`), then read the file from that line on → follow its `Universal Rules`, and break ties by its `Project Goals`, which never lower a severity or soften a verdict; skip its `Orchestrator Rules`.
+- **Rules file:** Find the line of `<!-- bkit:end -->` in `.agents/rules.md` (`grep -n`), then read the file from that line on → follow its `Universal Rules`, and weigh its `Project Goals` by `Decision order`, which never lower a severity or soften a verdict; skip its `Orchestrator Rules`.
 - **Order:** Execute steps sequentially unless stated otherwise.
 - **No improv:** Skip no step, and add no step of your own; how deeply you investigate within a step is your call.
 
diff --git a/.bkit/core/prompts/bkit-utility-compress-markdown.md b/.bkit/core/prompts/bkit-utility-compress-markdown.md
index db822b587..0ec151557 100644
--- a/.bkit/core/prompts/bkit-utility-compress-markdown.md
+++ b/.bkit/core/prompts/bkit-utility-compress-markdown.md
@@ -19,7 +19,7 @@ autoCompactWindow: 300000
 
 **Protocol:** Work through this file exactly as written.
 
-- **Rules file:** Find the line of `<!-- bkit:end -->` in `.agents/rules.md` (`grep -n`), then read the file from that line on → follow its `Universal Rules`, and break ties by its `Project Goals`, which never lower a severity or soften a verdict; skip its `Orchestrator Rules`.
+- **Rules file:** Find the line of `<!-- bkit:end -->` in `.agents/rules.md` (`grep -n`), then read the file from that line on → follow its `Universal Rules`, and weigh its `Project Goals` by `Decision order`, which never lower a severity or soften a verdict; skip its `Orchestrator Rules`.
 - **Order:** Execute steps sequentially unless stated otherwise.
 - **No improv:** Skip no step, and add no step of your own; how deeply you investigate within a step is your call.
 
diff --git a/.bkit/core/prompts/bkit-utility-update-decisions.md b/.bkit/core/prompts/bkit-utility-update-decisions.md
index 865930d34..0931273ef 100644
--- a/.bkit/core/prompts/bkit-utility-update-decisions.md
+++ b/.bkit/core/prompts/bkit-utility-update-decisions.md
@@ -21,7 +21,7 @@ autoCompactWindow: 300000
 
 **Protocol:** Work through this file exactly as written.
 
-- **Rules file:** Find the line of `<!-- bkit:end -->` in `.agents/rules.md` (`grep -n`), then read the file from that line on → follow its `Universal Rules`, and break ties by its `Project Goals`, which never lower a severity or soften a verdict; skip its `Orchestrator Rules`.
+- **Rules file:** Find the line of `<!-- bkit:end -->` in `.agents/rules.md` (`grep -n`), then read the file from that line on → follow its `Universal Rules`, and weigh its `Project Goals` by `Decision order`, which never lower a severity or soften a verdict; skip its `Orchestrator Rules`.
 - **Order:** Execute steps sequentially unless stated otherwise.
 - **No improv:** Skip no step, and add no step of your own; how deeply you investigate within a step is your call.
 
@@ -35,8 +35,9 @@ autoCompactWindow: 300000
 
 **Rules:** Copied word for word from `.agents/rules.md`.
 
+- **Decision order:** Choose between options by these steps, in order, and say which step decided: 1) Drop any option that breaks a rule, is not correct, or loosens security; a goal never lowers a severity or softens a verdict. A major change, a change to what the task delivers, or a departure from a decision the owner made goes to the human (`Major changes`, `Scope discipline`). 2) Read earlier decisions (`docs/decisions.jsonl`, earlier answers, the existing code) as strong pointers, not settled answers: decide again on today's facts, and name the earlier decision and your evidence when you depart from it. 3) Settle what the repo, its docs or official docs answer, and cite the source. 4) Follow what the framework, the runtime or their official docs recommend for this case (`Research / investigate first`), and cite the fetched page, never against a `Project Goals` goal. 5) Pick the option at least as good as every other on usability, maintainability, speed and running cost (tokens, compute, money; never the cost of making the change, `End-state over diff-size`), never one that works against a `Project Goals` goal. 6) When no option is best on all four, or options tie, the `Project Goals` decide, the earlier goal first: name the goal. With no goals (a missing or empty section) the tie stays open. 7) When no step decides, the choice stays open, with your recommendation.
 - **Scope discipline:** Do only what the request asks, with no opportunistic refactors, renames or "while I'm here" edits. Propose out-of-scope finds separately instead of bundling them into the change.
-- **Recommend, do not decide:** Where a choice belongs to the human, state your recommendation and the alternatives, and leave the choice open. Agreement between two models is evidence, not approval.
+- **Recommend, do not decide:** Where a choice belongs to the human, state your recommendation with its deciding step (`Decision order`) and the alternatives, and leave the choice open. Only an orchestrator settles such a choice, under `Decide or ask`. Agreement between two models is evidence, not approval.
 - **Honest reporting:** Report work as done, passing or fixed only after running the actual checks, and state failures, skips and uncertainty word for word.
 - **Verify symbols first:** Before using an API, SDK method, CLI flag, config key or import that this work does not create, confirm that it exists and accepts what you pass, in the project code, the installed version, the docs for that version or the live endpoint. Do not invent one.
 - **Narrow text search first:** List the matching files first, with path and file-type filters (`rg -l` or `git grep -l`), then print capped matches for those files only (`-n -m {n}`). Do not run a broad recursive search that prints every match.
diff --git a/.bkit/core/prompts/bkit-utility-update-deferrals.md b/.bkit/core/prompts/bkit-utility-update-deferrals.md
index 46eb1edf2..66b41cff7 100644
--- a/.bkit/core/prompts/bkit-utility-update-deferrals.md
+++ b/.bkit/core/prompts/bkit-utility-update-deferrals.md
@@ -38,7 +38,7 @@ autoCompactWindow: 300000
 
 **Protocol:** Work through this file exactly as written.
 
-- **Rules file:** Find the line of `<!-- bkit:end -->` in `.agents/rules.md` (`grep -n`), then read the file from that line on → follow its `Universal Rules`, and break ties by its `Project Goals`, which never lower a severity or soften a verdict; skip its `Orchestrator Rules`.
+- **Rules file:** Find the line of `<!-- bkit:end -->` in `.agents/rules.md` (`grep -n`), then read the file from that line on → follow its `Universal Rules`, and weigh its `Project Goals` by `Decision order`, which never lower a severity or soften a verdict; skip its `Orchestrator Rules`.
 - **Order:** Execute steps sequentially unless stated otherwise.
 - **No improv:** Skip no step, and add no step of your own; how deeply you investigate within a step is your call.
 
@@ -52,8 +52,9 @@ autoCompactWindow: 300000
 
 **Rules:** Copied word for word from `.agents/rules.md`.
 
+- **Decision order:** Choose between options by these steps, in order, and say which step decided: 1) Drop any option that breaks a rule, is not correct, or loosens security; a goal never lowers a severity or softens a verdict. A major change, a change to what the task delivers, or a departure from a decision the owner made goes to the human (`Major changes`, `Scope discipline`). 2) Read earlier decisions (`docs/decisions.jsonl`, earlier answers, the existing code) as strong pointers, not settled answers: decide again on today's facts, and name the earlier decision and your evidence when you depart from it. 3) Settle what the repo, its docs or official docs answer, and cite the source. 4) Follow what the framework, the runtime or their official docs recommend for this case (`Research / investigate first`), and cite the fetched page, never against a `Project Goals` goal. 5) Pick the option at least as good as every other on usability, maintainability, speed and running cost (tokens, compute, money; never the cost of making the change, `End-state over diff-size`), never one that works against a `Project Goals` goal. 6) When no option is best on all four, or options tie, the `Project Goals` decide, the earlier goal first: name the goal. With no goals (a missing or empty section) the tie stays open. 7) When no step decides, the choice stays open, with your recommendation.
 - **Scope discipline:** Do only what the request asks, with no opportunistic refactors, renames or "while I'm here" edits. Propose out-of-scope finds separately instead of bundling them into the change.
-- **Recommend, do not decide:** Where a choice belongs to the human, state your recommendation and the alternatives, and leave the choice open. Agreement between two models is evidence, not approval.
+- **Recommend, do not decide:** Where a choice belongs to the human, state your recommendation with its deciding step (`Decision order`) and the alternatives, and leave the choice open. Only an orchestrator settles such a choice, under `Decide or ask`. Agreement between two models is evidence, not approval.
 - **Honest reporting:** Report work as done, passing or fixed only after running the actual checks, and state failures, skips and uncertainty word for word.
 - **Verify symbols first:** Before using an API, SDK method, CLI flag, config key or import that this work does not create, confirm that it exists and accepts what you pass, in the project code, the installed version, the docs for that version or the live endpoint. Do not invent one.
 - **Narrow text search first:** List the matching files first, with path and file-type filters (`rg -l` or `git grep -l`), then print capped matches for those files only (`-n -m {n}`). Do not run a broad recursive search that prints every match.
diff --git a/.bkit/core/prompts/bkit-utility-update-documentation.md b/.bkit/core/prompts/bkit-utility-update-documentation.md
index a5f7974ed..48a94c970 100644
--- a/.bkit/core/prompts/bkit-utility-update-documentation.md
+++ b/.bkit/core/prompts/bkit-utility-update-documentation.md
@@ -21,7 +21,7 @@ autoCompactWindow: 300000
 
 **Protocol:** Work through this file exactly as written.
 
-- **Rules file:** Find the line of `<!-- bkit:end -->` in `.agents/rules.md` (`grep -n`), then read the file from that line on → follow its `Universal Rules`, and break ties by its `Project Goals`, which never lower a severity or soften a verdict; skip its `Orchestrator Rules`.
+- **Rules file:** Find the line of `<!-- bkit:end -->` in `.agents/rules.md` (`grep -n`), then read the file from that line on → follow its `Universal Rules`, and weigh its `Project Goals` by `Decision order`, which never lower a severity or soften a verdict; skip its `Orchestrator Rules`.
 - **Order:** Execute steps sequentially unless stated otherwise.
 - **No improv:** Skip no step, and add no step of your own; how deeply you investigate within a step is your call.
 
diff --git a/.bkit/core/prompts/bkit-utility-update-failures.md b/.bkit/core/prompts/bkit-utility-update-failures.md
index 345eb426c..9ce899b31 100644
--- a/.bkit/core/prompts/bkit-utility-update-failures.md
+++ b/.bkit/core/prompts/bkit-utility-update-failures.md
@@ -38,7 +38,7 @@ autoCompactWindow: 300000
 
 **Protocol:** Work through this file exactly as written.
 
-- **Rules file:** Find the line of `<!-- bkit:end -->` in `.agents/rules.md` (`grep -n`), then read the file from that line on → follow its `Universal Rules`, and break ties by its `Project Goals`, which never lower a severity or soften a verdict; skip its `Orchestrator Rules`.
+- **Rules file:** Find the line of `<!-- bkit:end -->` in `.agents/rules.md` (`grep -n`), then read the file from that line on → follow its `Universal Rules`, and weigh its `Project Goals` by `Decision order`, which never lower a severity or soften a verdict; skip its `Orchestrator Rules`.
 - **Order:** Execute steps sequentially unless stated otherwise.
 - **No improv:** Skip no step, and add no step of your own; how deeply you investigate within a step is your call.
 
@@ -52,8 +52,9 @@ autoCompactWindow: 300000
 
 **Rules:** Copied word for word from `.agents/rules.md`.
 
+- **Decision order:** Choose between options by these steps, in order, and say which step decided: 1) Drop any option that breaks a rule, is not correct, or loosens security; a goal never lowers a severity or softens a verdict. A major change, a change to what the task delivers, or a departure from a decision the owner made goes to the human (`Major changes`, `Scope discipline`). 2) Read earlier decisions (`docs/decisions.jsonl`, earlier answers, the existing code) as strong pointers, not settled answers: decide again on today's facts, and name the earlier decision and your evidence when you depart from it. 3) Settle what the repo, its docs or official docs answer, and cite the source. 4) Follow what the framework, the runtime or their official docs recommend for this case (`Research / investigate first`), and cite the fetched page, never against a `Project Goals` goal. 5) Pick the option at least as good as every other on usability, maintainability, speed and running cost (tokens, compute, money; never the cost of making the change, `End-state over diff-size`), never one that works against a `Project Goals` goal. 6) When no option is best on all four, or options tie, the `Project Goals` decide, the earlier goal first: name the goal. With no goals (a missing or empty section) the tie stays open. 7) When no step decides, the choice stays open, with your recommendation.
 - **Scope discipline:** Do only what the request asks, with no opportunistic refactors, renames or "while I'm here" edits. Propose out-of-scope finds separately instead of bundling them into the change.
-- **Recommend, do not decide:** Where a choice belongs to the human, state your recommendation and the alternatives, and leave the choice open. Agreement between two models is evidence, not approval.
+- **Recommend, do not decide:** Where a choice belongs to the human, state your recommendation with its deciding step (`Decision order`) and the alternatives, and leave the choice open. Only an orchestrator settles such a choice, under `Decide or ask`. Agreement between two models is evidence, not approval.
 - **Honest reporting:** Report work as done, passing or fixed only after running the actual checks, and state failures, skips and uncertainty word for word.
 - **Verify symbols first:** Before using an API, SDK method, CLI flag, config key or import that this work does not create, confirm that it exists and accepts what you pass, in the project code, the installed version, the docs for that version or the live endpoint. Do not invent one.
 - **Narrow text search first:** List the matching files first, with path and file-type filters (`rg -l` or `git grep -l`), then print capped matches for those files only (`-n -m {n}`). Do not run a broad recursive search that prints every match.
diff --git a/.bkit/core/prompts/bkit-utility-update-knowledge.md b/.bkit/core/prompts/bkit-utility-update-knowledge.md
index 7a60d383f..af2641b25 100644
--- a/.bkit/core/prompts/bkit-utility-update-knowledge.md
+++ b/.bkit/core/prompts/bkit-utility-update-knowledge.md
@@ -21,7 +21,7 @@ autoCompactWindow: 300000
 
 **Protocol:** Work through this file exactly as written.
 
-- **Rules file:** Find the line of `<!-- bkit:end -->` in `.agents/rules.md` (`grep -n`), then read the file from that line on → follow its `Universal Rules`, and break ties by its `Project Goals`, which never lower a severity or soften a verdict; skip its `Orchestrator Rules`.
+- **Rules file:** Find the line of `<!-- bkit:end -->` in `.agents/rules.md` (`grep -n`), then read the file from that line on → follow its `Universal Rules`, and weigh its `Project Goals` by `Decision order`, which never lower a severity or soften a verdict; skip its `Orchestrator Rules`.
 - **Order:** Execute steps sequentially unless stated otherwise.
 - **No improv:** Skip no step, and add no step of your own; how deeply you investigate within a step is your call.
 
@@ -35,8 +35,9 @@ autoCompactWindow: 300000
 
 **Rules:** Copied word for word from `.agents/rules.md`.
 
+- **Decision order:** Choose between options by these steps, in order, and say which step decided: 1) Drop any option that breaks a rule, is not correct, or loosens security; a goal never lowers a severity or softens a verdict. A major change, a change to what the task delivers, or a departure from a decision the owner made goes to the human (`Major changes`, `Scope discipline`). 2) Read earlier decisions (`docs/decisions.jsonl`, earlier answers, the existing code) as strong pointers, not settled answers: decide again on today's facts, and name the earlier decision and your evidence when you depart from it. 3) Settle what the repo, its docs or official docs answer, and cite the source. 4) Follow what the framework, the runtime or their official docs recommend for this case (`Research / investigate first`), and cite the fetched page, never against a `Project Goals` goal. 5) Pick the option at least as good as every other on usability, maintainability, speed and running cost (tokens, compute, money; never the cost of making the change, `End-state over diff-size`), never one that works against a `Project Goals` goal. 6) When no option is best on all four, or options tie, the `Project Goals` decide, the earlier goal first: name the goal. With no goals (a missing or empty section) the tie stays open. 7) When no step decides, the choice stays open, with your recommendation.
 - **Scope discipline:** Do only what the request asks, with no opportunistic refactors, renames or "while I'm here" edits. Propose out-of-scope finds separately instead of bundling them into the change.
-- **Recommend, do not decide:** Where a choice belongs to the human, state your recommendation and the alternatives, and leave the choice open. Agreement between two models is evidence, not approval.
+- **Recommend, do not decide:** Where a choice belongs to the human, state your recommendation with its deciding step (`Decision order`) and the alternatives, and leave the choice open. Only an orchestrator settles such a choice, under `Decide or ask`. Agreement between two models is evidence, not approval.
 - **Honest reporting:** Report work as done, passing or fixed only after running the actual checks, and state failures, skips and uncertainty word for word.
 - **Verify symbols first:** Before using an API, SDK method, CLI flag, config key or import that this work does not create, confirm that it exists and accepts what you pass, in the project code, the installed version, the docs for that version or the live endpoint. Do not invent one.
 - **Narrow text search first:** List the matching files first, with path and file-type filters (`rg -l` or `git grep -l`), then print capped matches for those files only (`-n -m {n}`). Do not run a broad recursive search that prints every match.
diff --git a/.bkit/core/prompts/bkit-utility-update-roadmap.md b/.bkit/core/prompts/bkit-utility-update-roadmap.md
index 1498e9805..a8996270b 100644
--- a/.bkit/core/prompts/bkit-utility-update-roadmap.md
+++ b/.bkit/core/prompts/bkit-utility-update-roadmap.md
@@ -38,7 +38,7 @@ autoCompactWindow: 300000
 
 **Protocol:** Work through this file exactly as written.
 
-- **Rules file:** Find the line of `<!-- bkit:end -->` in `.agents/rules.md` (`grep -n`), then read the file from that line on → follow its `Universal Rules`, and break ties by its `Project Goals`, which never lower a severity or soften a verdict; skip its `Orchestrator Rules`.
+- **Rules file:** Find the line of `<!-- bkit:end -->` in `.agents/rules.md` (`grep -n`), then read the file from that line on → follow its `Universal Rules`, and weigh its `Project Goals` by `Decision order`, which never lower a severity or soften a verdict; skip its `Orchestrator Rules`.
 - **Order:** Execute steps sequentially unless stated otherwise.
 - **No improv:** Skip no step, and add no step of your own; how deeply you investigate within a step is your call.
 
@@ -52,8 +52,9 @@ autoCompactWindow: 300000
 
 **Rules:** Copied word for word from `.agents/rules.md`.
 
+- **Decision order:** Choose between options by these steps, in order, and say which step decided: 1) Drop any option that breaks a rule, is not correct, or loosens security; a goal never lowers a severity or softens a verdict. A major change, a change to what the task delivers, or a departure from a decision the owner made goes to the human (`Major changes`, `Scope discipline`). 2) Read earlier decisions (`docs/decisions.jsonl`, earlier answers, the existing code) as strong pointers, not settled answers: decide again on today's facts, and name the earlier decision and your evidence when you depart from it. 3) Settle what the repo, its docs or official docs answer, and cite the source. 4) Follow what the framework, the runtime or their official docs recommend for this case (`Research / investigate first`), and cite the fetched page, never against a `Project Goals` goal. 5) Pick the option at least as good as every other on usability, maintainability, speed and running cost (tokens, compute, money; never the cost of making the change, `End-state over diff-size`), never one that works against a `Project Goals` goal. 6) When no option is best on all four, or options tie, the `Project Goals` decide, the earlier goal first: name the goal. With no goals (a missing or empty section) the tie stays open. 7) When no step decides, the choice stays open, with your recommendation.
 - **Scope discipline:** Do only what the request asks, with no opportunistic refactors, renames or "while I'm here" edits. Propose out-of-scope finds separately instead of bundling them into the change.
-- **Recommend, do not decide:** Where a choice belongs to the human, state your recommendation and the alternatives, and leave the choice open. Agreement between two models is evidence, not approval.
+- **Recommend, do not decide:** Where a choice belongs to the human, state your recommendation with its deciding step (`Decision order`) and the alternatives, and leave the choice open. Only an orchestrator settles such a choice, under `Decide or ask`. Agreement between two models is evidence, not approval.
 - **Honest reporting:** Report work as done, passing or fixed only after running the actual checks, and state failures, skips and uncertainty word for word.
 - **Read files first:** Read a file before you edit it; do not edit on assumed contents.
 - **Narrow text search first:** List the matching files first, with path and file-type filters (`rg -l` or `git grep -l`), then print capped matches for those files only (`-n -m {n}`). Do not run a broad recursive search that prints every match.
diff --git a/.bkit/core/prompts/bkit-utility-update-tracker.md b/.bkit/core/prompts/bkit-utility-update-tracker.md
index ac6546173..24cbcc8aa 100644
--- a/.bkit/core/prompts/bkit-utility-update-tracker.md
+++ b/.bkit/core/prompts/bkit-utility-update-tracker.md
@@ -49,7 +49,7 @@ autoCompactWindow: 300000
 
 **Protocol:** Work through this file exactly as written.
 
-- **Rules file:** Find the line of `<!-- bkit:end -->` in `.agents/rules.md` (`grep -n`), then read the file from that line on → follow its `Universal Rules`, and break ties by its `Project Goals`, which never lower a severity or soften a verdict; skip its `Orchestrator Rules`.
+- **Rules file:** Find the line of `<!-- bkit:end -->` in `.agents/rules.md` (`grep -n`), then read the file from that line on → follow its `Universal Rules`, and weigh its `Project Goals` by `Decision order`, which never lower a severity or soften a verdict; skip its `Orchestrator Rules`.
 - **Order:** Execute steps sequentially unless stated otherwise.
 - **No improv:** Skip no step, and add no step of your own; how deeply you investigate within a step is your call.
 
diff --git a/.bkit/instructions.md b/.bkit/instructions.md
index 3615250e3..fdb5d574c 100644
--- a/.bkit/instructions.md
+++ b/.bkit/instructions.md
@@ -137,7 +137,7 @@ Clause section lines:
 - prompt:
   - verbatim: `bkit-plan-generate`, `bkit-plan-update`, `bkit-plan-review-1`
 - drift:
-  - `bkit-design-brainstorm-ideate-1:46`: "existing code, minimal new infrastructure and the fastest path to ship" the lens ranks by cost-of-change, which `end-state-over-diff-size` says NEVER to do; line 52 'Prefer reuse, then extending, then new code. Apply YAGNI ruthlessly' condenses `improve-over-duplicate` / `no-speculative-scope`
+  - `bkit-design-brainstorm-ideate-1:47`: "existing code, minimal new infrastructure and the fastest path to ship" the lens ranks by cost-of-change, which `end-state-over-diff-size` says NEVER to do; line 52 'Prefer reuse, then extending, then new code. Apply YAGNI ruthlessly' condenses `improve-over-duplicate` / `no-speculative-scope`
     - kept: deliberate ideation lens; each ideate agent argues one angle and `bkit-design-generate` reconciles the approaches
 
 ```text
@@ -149,6 +149,15 @@ Clause section lines:
 **End-state over diff-size:** AI makes changes cheap. NEVER pick solutions based on lower cost-of-change; ALWAYS pick the solution with best quality-of-end-state.
 ```
 
+### decision-order
+
+- rule: Universal Rules › Basic Principles
+- carry: `bkit-audit-generate`, `bkit-design-generate`, `bkit-design-update`, `bkit-plan-review-1`, `bkit-plan-update`, `bkit-utility-update-failures`, `bkit-utility-update-knowledge`, `bkit-utility-update-roadmap`, `bkit-utility-update-decisions`, `bkit-utility-update-deferrals`, `bkit-plan-generate`, `bkit-design-brainstorm-ideate-1`, `bkit-design-brainstorm-ideate-2`, `bkit-design-brainstorm-ideate-3`, `bkit-design-review-1`, `bkit-build-plan-tasks`, `bkit-build-plan-gaps-remediate`, `bkit-debug-failure-diagnose`, `bkit-debug-failure-remediate`, `bkit-debug-failure-soak`
+
+```text
+**Decision order:** Choose between options by these steps, in order, and say which step decided: 1) Drop any option that breaks a rule, is not correct, or loosens security; a goal never lowers a severity or softens a verdict. A major change, a change to what the task delivers, or a departure from a decision the owner made goes to the human (`Major changes`, `Scope discipline`). 2) Read earlier decisions (`docs/decisions.jsonl`, earlier answers, the existing code) as strong pointers, not settled answers: decide again on today's facts, and name the earlier decision and your evidence when you depart from it. 3) Settle what the repo, its docs or official docs answer, and cite the source. 4) Follow what the framework, the runtime or their official docs recommend for this case (`Research / investigate first`), and cite the fetched page, never against a `Project Goals` goal. 5) Pick the option at least as good as every other on usability, maintainability, speed and running cost (tokens, compute, money; never the cost of making the change, `End-state over diff-size`), never one that works against a `Project Goals` goal. 6) When no option is best on all four, or options tie, the `Project Goals` decide, the earlier goal first: name the goal. With no goals (a missing or empty section) the tie stays open. 7) When no step decides, the choice stays open, with your recommendation.
+```
+
 ### improve-over-duplicate
 
 - rule: Universal Rules › Basic Principles
@@ -161,9 +170,9 @@ Clause section lines:
 - hook:
   - specialised: `gateguard-new-file`
 - drift:
-  - `bkit-design-brainstorm-ideate-1:49`: "Prefer reuse, then extending, then new code" condenses `improve-over-duplicate` / `no-speculative-scope`, but the line 49 lens (existing code, minimal new infrastructure, fastest path to ship) ranks by cost-of-change, which `end-state-over-diff-size` says NEVER to do
+  - `bkit-design-brainstorm-ideate-1:50`: "Prefer reuse, then extending, then new code" condenses `improve-over-duplicate` / `no-speculative-scope`, but the line 49 lens (existing code, minimal new infrastructure, fastest path to ship) ranks by cost-of-change, which `end-state-over-diff-size` says NEVER to do
     - kept: deliberate ideation lens; each ideate agent argues one angle and `bkit-design-generate` reconciles the approaches
-  - `bkit-design-brainstorm-ideate-2:48`: "as a default" 'Ignore "we already have X" as a default' runs against `improve-over-duplicate` (ALWAYS extend existing solutions); deliberate lens, reconciled later in design-generate
+  - `bkit-design-brainstorm-ideate-2:49`: "as a default" 'Ignore "we already have X" as a default' runs against `improve-over-duplicate` (ALWAYS extend existing solutions); deliberate lens, reconciled later in design-generate
     - kept: deliberate ideation lens; each ideate agent argues one angle and `bkit-design-generate` reconciles the approaches
 
 ```text
@@ -232,7 +241,7 @@ Clause section lines:
   - condensed: `bkit-design-brainstorm-ideate-1`
   - applies: `bkit-plan-review-1`
 - drift:
-  - `bkit-design-brainstorm-ideate-1:49`: "Prefer reuse, then extending, then new code" condenses `improve-over-duplicate` / `no-speculative-scope`, but the line 49 lens (existing code, minimal new infrastructure, fastest path to ship) ranks by cost-of-change, which `end-state-over-diff-size` says NEVER to do
+  - `bkit-design-brainstorm-ideate-1:50`: "Prefer reuse, then extending, then new code" condenses `improve-over-duplicate` / `no-speculative-scope`, but the line 49 lens (existing code, minimal new infrastructure, fastest path to ship) ranks by cost-of-change, which `end-state-over-diff-size` says NEVER to do
     - kept: deliberate ideation lens; each ideate agent argues one angle and `bkit-design-generate` reconciles the approaches
 
 ```text
@@ -283,7 +292,7 @@ Clause section lines:
 ### recommend-do-not-decide
 
 - rule: Universal Rules › Basic Principles
-- carry: `bkit-audit-generate`, `bkit-design-generate`, `bkit-design-update`, `bkit-plan-review-1`, `bkit-plan-update`, `bkit-utility-update-failures`, `bkit-utility-update-knowledge`, `bkit-utility-update-roadmap`, `bkit-utility-update-decisions`, `bkit-utility-update-deferrals`
+- carry: `bkit-audit-generate`, `bkit-design-generate`, `bkit-design-update`, `bkit-plan-generate`, `bkit-plan-review-1`, `bkit-plan-update`, `bkit-utility-update-failures`, `bkit-utility-update-knowledge`, `bkit-utility-update-roadmap`, `bkit-utility-update-decisions`, `bkit-utility-update-deferrals`
 - workflow:
   - condensed: `bkit-build`, `bkit-design`
   - specialised: `bkit-build`, `bkit-design`
@@ -292,10 +301,11 @@ Clause section lines:
   - applies: `bkit-design-review-2`
 
 ```text
-**Recommend, do not decide:** Where a choice belongs to the human, state your recommendation and the alternatives, and leave the choice open. Agreement between two models is evidence, not approval.
+**Recommend, do not decide:** Where a choice belongs to the human, state your recommendation with its deciding step (`Decision order`) and the alternatives, and leave the choice open. Only an orchestrator settles such a choice, under `Decide or ask`. Agreement between two models is evidence, not approval.
 ```
 
 ```retired
+**Recommend, do not decide:** Where a choice belongs to the human, state your recommendation and the alternatives, and leave the choice open. Agreement between two models is evidence, not approval.
 **Recommend, do not decide:** Where a choice belongs to the human, state your recommendation and the alternatives, and leave the choice open. Agreement between two models is evidence, not approval. Inside `/bkit-*` workflows the human has pre-approved the steps, so run them without requesting confirmation.
 **Recommend, do not decide:** Agents propose and humans approve. Two models agreeing is a strong signal, not a mandate. The human has pre-approved the steps inside `/bkit-*` workflows, so run them without requesting confirmation.
 **Recommend, do not decide:** Agents propose, humans approve. Two-model agreement is a strong signal, not a mandate. Steps inside `/bkit-*` workflows are pre-approved by the human; do not request confirmation for them.
@@ -1627,7 +1637,7 @@ Clause section lines:
   - condensed: `bkit-debug-failure-diagnose`, `bkit-plan-review-1`, `bkit-plan-review-2`
   - specialised: `bkit-utility-update-decisions`
 - drift:
-  - `bkit-utility-update-decisions:59`: "Fold the `docs/decisions.jsonl` ledger by `key`, highest `ts` wins" Applies `check-gotchas-first`'s knowledge.jsonl fold to docs/decisions.jsonl; rules.md has no decisions-read rule
+  - `bkit-utility-update-decisions:60`: "Fold the `docs/decisions.jsonl` ledger by `key`, highest `ts` wins" Applies `check-gotchas-first`'s knowledge.jsonl fold to docs/decisions.jsonl; rules.md has no decisions-read rule
     - kept: every append-only ledger is read by folding on `key` with the highest `ts` winning (`.bkit/jsonl.md`); `check-gotchas-first` names the knowledge ledger only
 
 ```text
@@ -1730,7 +1740,7 @@ Clause section lines:
 - prompt:
   - verbatim: `bkit-build-plan-tasks`, `bkit-build-plan-tests`, `bkit-build-plan-gaps-remediate`, `bkit-build-plan-verify`, `bkit-debug-failure-remediate`, `bkit-debug-failure-reproduce`, `bkit-debug-failure-soak`
 - drift:
-  - `bkit-build-plan-gaps-remediate:109`: "Run `bkit tests changed --fallback=bkit:gate:static-unit`. Every local test must pass." Runs only `pnpm bkit:gate:changed` on the changed files, or `pnpm bkit:gate:static-unit` when that is undeclared, not the integration tier the pre-push hook adds when `bkit:gate:static-unit-integration` is declared
+  - `bkit-build-plan-gaps-remediate:110`: "Run `bkit tests changed --fallback=bkit:gate:static-unit`. Every local test must pass." Runs only `pnpm bkit:gate:changed` on the changed files, or `pnpm bkit:gate:static-unit` when that is undeclared, not the integration tier the pre-push hook adds when `bkit:gate:static-unit-integration` is declared
     - kept: subagents never push; they run their own lighter gate (`local-tests`: a `/bkit-*` step's named command is the only wider run) and the pre-push hook runs the push gate
 
 ```text
@@ -1798,7 +1808,7 @@ Clause section lines:
   - specialised: `bkit-debug-failure-soak`
   - applies: `bkit-debug-failure-remediate`
 - drift:
-  - `bkit-debug-failure-remediate:92`: "Run `bkit tests changed --fallback=bkit:gate:static-unit`. Every local test must pass." Runs only `pnpm bkit:gate:changed` on the changed files, or `pnpm bkit:gate:static-unit` when that is undeclared, not the integration tier the pre-push hook adds when `bkit:gate:static-unit-integration` is declared
+  - `bkit-debug-failure-remediate:93`: "Run `bkit tests changed --fallback=bkit:gate:static-unit`. Every local test must pass." Runs only `pnpm bkit:gate:changed` on the changed files, or `pnpm bkit:gate:static-unit` when that is undeclared, not the integration tier the pre-push hook adds when `bkit:gate:static-unit-integration` is declared
     - kept: subagents never push; they run their own lighter gate (`local-tests`: a `/bkit-*` step's named command is the only wider run) and the pre-push hook runs the push gate
 
 ```text
@@ -2128,6 +2138,14 @@ Clause section lines:
 **Multi-store writes:** Each write path keeps every store that a read depends on current, under a privilege that can write it. Check every returned error and never swallow it. A privilege or constraint failure reaches the caller instead of a reported success.
 ```
 
+### decide-or-ask
+
+- rule: Orchestrator Rules › Agent Management
+
+```text
+**Decide or ask:** At a workflow's decision point, rank the options by `Decision order` and name the deciding step in the recommendation. **If** the point asks the human (`ask: true`) and the human can be asked → ask, with that recommendation. **If** a rule reserves the choice to the human (confirming an assumed accept, a test exception) or step 7 leaves it open → ask, or leave it open when the human cannot be asked. **Otherwise** → take the option `Decision order` picks and record it as a `decision-answer` row (`bkit decisions apply --by=headless` or `bkit decisions record`), never as a `docs/decisions.jsonl` row; an `Accept` taken this way stays assumed until the human confirms it. A manager that runs workflows is an orchestrator.
+```
+
 ### auto-apply
 
 - rule: Orchestrator Rules › Agent Management
@@ -2138,10 +2156,11 @@ Clause section lines:
   - specialised: `bkit-audit-red-team`
 
 ```text
-**Auto-apply:** Do not request human confirmation between procedure steps, except at a workflow's named decision points. **If** a rule asks a person or says **STOP** → follow the route the step names. **If** the step names none → for a choice, pick the option you recommend and say so in the step's output; for an action, do not take it, record it as a block in the step's output and continue.
+**Auto-apply:** Do not request human confirmation between procedure steps, except at a workflow's named decision points. **If** a rule asks a person or says **STOP** → follow the route the step names. **If** the step names none → for a choice, take the option `Decision order` picks and say so in the step's output; for an action, do not take it, record it as a block in the step's output and continue.
 ```
 
 ```retired
+**Auto-apply:** Do not request human confirmation between procedure steps, except at a workflow's named decision points. **If** a rule asks a person or says **STOP** → follow the route the step names. **If** the step names none → for a choice, pick the option you recommend and say so in the step's output; for an action, do not take it, record it as a block in the step's output and continue.
 **Auto-apply:** Do not request human confirmation between procedure steps, except at a workflow's named decision points. **If** there is a single recommended option → document it and proceed.
 **Auto-apply:** NEVER request human confirmation between procedure steps, except at a workflow's named decision points. **If** there is a single recommended option → document it and proceed.
 **Auto-apply:** NEVER request human confirmation between procedure steps, except a workflow's named decision points. **If** single recommended option → document and proceed.
@@ -2568,10 +2587,11 @@ One `### {name}` per clause, in the lines of § Format, Clause section lines. He
 - carriers: prompt all
 
 ```text
-**Rules file:** Find the line of `<!-- bkit:end -->` in `.agents/rules.md` (`grep -n`), then read the file from that line on → follow its `Universal Rules`, and break ties by its `Project Goals`, which never lower a severity or soften a verdict; skip its `Orchestrator Rules`.
+**Rules file:** Find the line of `<!-- bkit:end -->` in `.agents/rules.md` (`grep -n`), then read the file from that line on → follow its `Universal Rules`, and weigh its `Project Goals` by `Decision order`, which never lower a severity or soften a verdict; skip its `Orchestrator Rules`.
 ```
 
 ```retired
+**Rules file:** Find the line of `<!-- bkit:end -->` in `.agents/rules.md` (`grep -n`), then read the file from that line on → follow its `Universal Rules`, and break ties by its `Project Goals`, which never lower a severity or soften a verdict; skip its `Orchestrator Rules`.
 **Rules file:** Find the line of `<!-- bkit:end -->` in `.agents/rules.md` (`grep -n`), then read the file from that line on → follow its `Universal Rules`, and break ties by its `Project Goals`; skip its `Orchestrator Rules`.
 **Rules file:** Find the line of `<!-- bkit:end -->` in `.agents/rules.md` (`grep -n`), then read the file from that line on → follow its `Universal Rules`; skip its `Orchestrator Rules`.
 **Rules:** Find the line of `<!-- bkit:end -->` in `.agents/rules.md` (`grep -n`), then read the file from that line on → follow its `Universal Rules`; skip its `Orchestrator Rules`.
@@ -10229,7 +10249,7 @@ Two bullets in the `**Rules:**` block, identical in every file: the `external-in
 - source: `.bkit/core/.bkit/prompts.md` § Special Behaviors (frontmatter-adjacent contracts)
 
 ```text
-`.agents/rules.md` is a 2x2: `bkit Rules` and `Project Rules` each split into `Universal Rules` (binds every agent) and `Orchestrator Rules` (workflows / commands only — git, CI, merge, tracker, and human-gate rules a leaf must not act on). **bkit rules are copied:** the `**Rules:**` block after `**Contract:**` holds, word for word and in `rules.md` order, every bkit `Universal Rules` bullet whose `- carry:` line in `.bkit/instructions.md` names the prompt (the agent acts on it: its carriers plus its tool set — `Bash` → `Destructive git`, `Other parallel agents`; `Edit` / `Write` plus `Bash` → `Edit tools`). A rule never appears in `**Protocol:**` or `**Contract:**` as well. The block leaves out a rule the prompt states elsewhere: the docs step carries `Review docs first`, and `**No commits:**` stands in for `Pushes`, and for `Commits` and `Commit only your files` unless the line permits `git add`. A leaf sees only the bkit rules its carry lines name and the ones its prompt states this way. **Project rules are read:** a prompt with `Grep` or `Bash` says ``Find the line of `<!-- bkit:end -->` in `.agents/rules.md` (`grep -n`), then read the file from that line on → follow its `Universal Rules`, and break ties by its `Project Goals`, which never lower a severity or soften a verdict; skip its `Orchestrator Rules`.``, so its agent never loads the bkit block it already carries; a prompt with neither says ``Read `.agents/rules.md` below `<!-- bkit:end -->` → …``. Either way a consumer's universal rules, `Project Goals` (a third section a leaf reads, which breaks ties between options the rules both allow) and `Project Settings` reach leaves while their orchestrator-only rules do not. The split is the consumer's declaration of which is which. Subsection names are shared across the two groups (`Agent Management`, `Git, CI & Merges`); a subsection is omitted only where it has no entry. **Position is contract:** `**Rules file:**` is always the first bullet of the `**Protocol:**` block, in every prompt and every workflow. Workflows and the repo-only `utility-*` agents (they push and merge) take the unscoped `**Rules file:**` line, and the entry files (`CLAUDE.md`, `AGENTS.md`, `.cursor/rules/bkit-rules.mdc`, un-quoted `- **Rules:**`) the same text under `**Rules:**`: ``Read `.agents/rules.md` → follow all rules.``. `.bkit/core/engine/tools/instructions.test.ts` asserts the three header blocks, the `**Rules file:**` anchor, the block and order of every placed header clause, `rules-leaf` forbidden on workflows and `utility-*` agents, both groups under `bkit Rules`, and a universal counterpart for every orchestrator subsection; `.bkit/core/engine/tools/instructions-coverage.test.ts` asserts every prompt holds each rule its carry line names, no prompt holds a bkit rule no carry line names, and every prompt carries at least one. **Assertions stop at `bkit:end`:** `Project Rules` is consumer-owned; `bkit install` never writes it and `bkit check` ignores it. Header clauses (`**Order:**`, `**No improv:**`, `**No commits:**` (prompts with `Bash`)) stay inline in every prompt they apply to. `**Auto-apply:**` is `Orchestrator Rules` only and inlined in no prompt.
+`.agents/rules.md` is a 2x2: `bkit Rules` and `Project Rules` each split into `Universal Rules` (binds every agent) and `Orchestrator Rules` (workflows / commands only — git, CI, merge, tracker, and human-gate rules a leaf must not act on). **bkit rules are copied:** the `**Rules:**` block after `**Contract:**` holds, word for word and in `rules.md` order, every bkit `Universal Rules` bullet whose `- carry:` line in `.bkit/instructions.md` names the prompt (the agent acts on it: its carriers plus its tool set — `Bash` → `Destructive git`, `Other parallel agents`; `Edit` / `Write` plus `Bash` → `Edit tools`). A rule never appears in `**Protocol:**` or `**Contract:**` as well. The block leaves out a rule the prompt states elsewhere: the docs step carries `Review docs first`, and `**No commits:**` stands in for `Pushes`, and for `Commits` and `Commit only your files` unless the line permits `git add`. A leaf sees only the bkit rules its carry lines name and the ones its prompt states this way. **Project rules are read:** a prompt with `Grep` or `Bash` says ``Find the line of `<!-- bkit:end -->` in `.agents/rules.md` (`grep -n`), then read the file from that line on → follow its `Universal Rules`, and weigh its `Project Goals` by `Decision order`, which never lower a severity or soften a verdict; skip its `Orchestrator Rules`.``, so its agent never loads the bkit block it already carries; a prompt with neither says ``Read `.agents/rules.md` below `<!-- bkit:end -->` → …``. Either way a consumer's universal rules, `Project Goals` (a third section a leaf reads, which `Decision order` weighs between options the rules both allow) and `Project Settings` reach leaves while their orchestrator-only rules do not. The split is the consumer's declaration of which is which. Subsection names are shared across the two groups (`Agent Management`, `Git, CI & Merges`); a subsection is omitted only where it has no entry. **Position is contract:** `**Rules file:**` is always the first bullet of the `**Protocol:**` block, in every prompt and every workflow. Workflows and the repo-only `utility-*` agents (they push and merge) take the unscoped `**Rules file:**` line, and the entry files (`CLAUDE.md`, `AGENTS.md`, `.cursor/rules/bkit-rules.mdc`, un-quoted `- **Rules:**`) the same text under `**Rules:**`: ``Read `.agents/rules.md` → follow all rules.``. `.bkit/core/engine/tools/instructions.test.ts` asserts the three header blocks, the `**Rules file:**` anchor, the block and order of every placed header clause, `rules-leaf` forbidden on workflows and `utility-*` agents, both groups under `bkit Rules`, and a universal counterpart for every orchestrator subsection; `.bkit/core/engine/tools/instructions-coverage.test.ts` asserts every prompt holds each rule its carry line names, no prompt holds a bkit rule no carry line names, and every prompt carries at least one. **Assertions stop at `bkit:end`:** `Project Rules` is consumer-owned; `bkit install` never writes it and `bkit check` ignores it. Header clauses (`**Order:**`, `**No improv:**`, `**No commits:**` (prompts with `Bash`)) stay inline in every prompt they apply to. `**Auto-apply:**` and `**Decide or ask:**` are `Orchestrator Rules` only and inlined in no prompt; `**Decision order:**` is a `Universal Rules` bullet copied into each prompt whose carry line names it.
 ```
 
 ### agents-docs-md-read-exemption
diff --git a/.bkit/jsonl.md b/.bkit/jsonl.md
index 23a05907a..7e946caed 100644
--- a/.bkit/jsonl.md
+++ b/.bkit/jsonl.md
@@ -102,6 +102,8 @@ Each `kind` goes to one file. Its writers:
 
 **Writers are exhaustive:** Only the agents listed as writers for a kind may write that kind, with no exceptions. For the five `bkit ledgers append` kinds, this column is `KIND_WRITERS` in `.bkit/core/engine/ledgers/telemetry.ts`, the check that `append` runs. `telemetry.test.ts` fails when either side changes alone.
 
+**Decisions go to two records:** `docs/decisions.jsonl` holds an architecture or technology decision, an owner decision, or a recommendation an agent writes for the owner to reconsider; its `decided.by` says which (`owner` or `agent`). A choice an orchestrator takes at a workflow decision point without the owner (`Decide or ask`) goes to the run as a `decision-answer` row (`bkit decisions apply --by=headless` or `bkit decisions record`), with its deciding step, never to the ledger. Readers treat ledger rows as strong pointers and decide again by `Decision order`. `ledgers append --ledger=decisions` derives `decided.by` from the writer, takes `--step` (1-6) and `--goal` (step 6) into `decided`, and refuses a row that supplies `decided`. A call made with `--invocation` also writes a `decision-ledger-append` row (key and ts of each revision) into that run's `status.jsonl`; the run's summary lists exactly the agent revisions its own receipts link, under `## Decisions Taken Without You`.
+
 **Stats readers keep `utility` rows apart:** `bkit stats` and the harvest report read `outcome`, `counter` and `compliance` rows in two groups: rows a workflow wrote, and rows a direct chat wrote (`by.workflow` `utility`). Each figure (run counts, durations, change size vs failures, attempt-counter trust, compliance rates, build challenge size, agent context peaks) is computed once per group, and no figure adds the two together, because no workflow run stands behind a `utility` row. The harvest's run check reads workflow `outcome` rows only, since a `utility` row has no run log.
 
 ## Generic Fields (all kinds)
@@ -155,7 +157,7 @@ These blocks have the same name and the same shape on `outcome` and `run`:
 | `deferral` | `key`, `type:"issue"\|"feature"`, `category` (§ Categories), `severity`, `reason` (§ Deferral Reason), `summary`, `description`, `remediation?`, `source?`, `status:"OPEN"\|"TRIAGED"\|"CLOSED"?` (default `OPEN` on append). |
 | `failure` | `key`, `category?` (§ Categories; `"testing"` = flaky / intermittent test), `summary`, `severity`, `description`, `rootCause?`, `remediation?`, `status:"OPEN"\|"TRIAGED"\|"CLOSED"\|string?` (default `OPEN` on append). |
 | `knowledge` | `key`, `summary`, `description?`, `rootCause?`, `remediation?`, `status:"ACTIVE"\|"SUPERSEDED"?`. |
-| `decision` | `key`, `summary`, `description?`, `rationale?`, `alternatives?`, `status:"ACTIVE"\|"SUPERSEDED"?`. |
+| `decision` | `key`, `summary`, `description?`, `rationale?`, `alternatives?`, `status:"ACTIVE"\|"SUPERSEDED"?`, `decided?:{by, step?, goal?}` (`by` `owner` or `agent`, filled by the engine from the writer; `step` the `Decision order` step; `goal` the deciding goal at step 6). |
 | `chat` | `key` (`<platform>:<session id>`), `summary`; `bkit` adds `versionSource:"repo-history"\|"prompt"\|"none"` (`prompt` = an expanded workflow command's managed marker), `via` (`command` / `subagent`; empty = no bkit; `command` only when the chat ran a `/bkit-*` command itself), `workflows`, `prompts` (bkit prompt families, audit and utility included), `cli:{total, byVerb}`; `session:{platform, id, hostVersion?, entrypoint?, prompts}` (`platform` `claude-code` / `codex` / `opencode` / `cursor` / `antigravity`; `prompts` = messages the human typed); `time:{start, end, totalMinutes, activeMinutes, spans, lastActivity}` (`ts` = `end`; `spans` = `[[startMs,endMs]]`, chat + subagents, split at gaps over 5 min; `activeMinutes` = their sum; `lastActivity` = last write to the chat's files); `issue:{id, all, mentioned, source:"command"\|"summary"\|"mention"\|"none"}` (fingerprints; named only in the host's summary of an earlier chat → `summary`); `run:{parentShas}` (printed by `bkit workflows close` — exact join to `run.parentSha`); `effort` (turns per level); `usage:{total:{turns, tokens, context:{start,peak}, compactions, compactionRulesRereads?}, main:{turns, tokens, context:{peak}, compactions, compactionRulesRereads?, mix}, byModel:{<model>:{turns, tokens}}, byRun:{<run key>:{main:{turns, tokens}, agents:{turns, tokens}}}\|null}` (`tokens` = `{input, cacheWrite, cacheRead, output, outputEst, read}`, `read` = the three sent types; `compactionRulesRereads` = compactions followed by a `.agents/rules.md` read before the next compaction, `<= compactions` and summed across `main` and `agents.byAgent[*].usage`; `mix` = calls by kind `{read, edit, grep, shellRead, shellList, tests, serena}`; `byRun` = the chat's model calls per run it worked on — a run's `session` rows name the chat, or same repo, the run's issue in `issue.all` and overlapping time — each call to the run whose first-to-last status row window holds its time, the later-started run when two do; `{}` = no run, `null` = a call has no time, e.g. Antigravity, Cursor); `agents:{total:{n, errors}, byAgent:{<agent type>:{n, errors, instances:[{turns, contextPeak, contextAt10}], usage, mix, planReads:{full, partial}}}}` (`contextAt10` = context read by the instance's 10th model call, `null` under 10; `planReads` = reads of a `docs/plans/<YYYYMM>/<FID>-plan(-N).md` file, `partial` = a line range or `sed` / `head` / `tail`); `tools:{total:{calls, errors}, byTool:{<tool>:{calls, errors, byCategory?}}, filesRead}`; `scan:{files, bytes, settled, tokensRecorded}` (`settled` = unchanged for the settle window, `false` = open: counted and marked, not in medians; `tokensRecorded` false = host records none, e.g. Cursor). New same-`key` row when `scan.bytes` or `scan.settled` changes, or the stored row has no `usage.byRun`. `schema: 2` chat rows hold `ctx` / `ctxPeak`; readers rename them to `context` / `contextPeak`. `repo` and issues are fingerprints: `fp:` + 12 hex of sha256(`owner/repo` / `owner/repo#N`); no paths, branch names or prompt text. Field reference: the script's header. |
 | `run` | `key` (`<fid>:<workflow>:<start>`), `summary`; `run:{fid, issue, n, parentSha, parentShas}` (`fid` = fingerprint of `owner/repo:<FID>`; `issue` = fingerprint of the FID's leading number, else `null`; `n` = nth run of that workflow in the log; `parentSha` = its last `workflow-done` row's, else its last close step's, else `null` — exact join to the run's `outcome` / `counter` / `compliance`; `parentShas` = every commit its status rows name); `time:{start, end, totalMinutes, activeMinutes, activeFrom:{chats,bytes}, lastActivity}` (first / last status row; `activeMinutes` = run time inside the spans of counted chats naming its issue by command or summary, `null` = none yet; `lastActivity` = log's last row, after-end rows included); `ending:"done"\|"close-failed"\|"failed"\|"decision-pause"\|"stopped"\|"held"` (last end row; `held` = the last `workflow-done` row says `ending: held`; `close-failed` = after `workflow-done` only the close failed: last close's CI dispatch `unresolved`, or a `workflow-failed` row with no close after it; no end row → `decision-pause` while a `build-decision-*.md`'s computed `Status` is `OPEN`, read from the decision file's `decision-counts` and `decision-answer` rows, else `stopped`); `ci`, `steps` (with `activeMinutes`), `lines` (build, debug), `plan` (a feature's last plan run), `build` (build) — § Shared Blocks; `owner:{waitBeforeMinutes, total:{stops, minutes}, stops:[{minutes, open, reason}]}` (owner waits from `owner-pause` → next `owner-answer` status rows, pauses before an answer joined into one stop; `open` = no answer yet, `minutes: null`; `reason` `decision` / `grill` / `draft`; `waitBeforeMinutes` = the same log's previous run's last row to this run's first, `null` for the first); `usage:{total, main, agents}\|null` (each `{turns, tokens}`; sum of the matched chats' `usage.byRun[key]`; `null` = no chat matched, or one has no `byRun`); `scan:{rows, afterEnd, settled}` (`afterEnd` = rows after the end row, e.g. a hand rewind, or the `engine-call` / `completeness` rows the engine journals after a terminator, which add to `afterEnd` and `scan.rows` with no rewind; `settled` = last row older than the settle window). `ts` = scan time. New same-`key` row when `scan.rows`, `time.activeFrom`, `scan.settled`, `usage` or `owner` changes. No limits applied; no FID text, paths or branch names. |
 | `feature` | `key` (the FID), `category` (§ Categories), `summary`, `description`, `status:"DESIGNED"\|"PLANNED"\|"BUILT"\|"DEBUGGED"\|"SHIPPED"\|"ABANDONED"` (required — no severity; see `docs/roadmap.md`), `shippedAt:number?` (§ Ship Date). |
diff --git a/.bkit/prompts.md b/.bkit/prompts.md
index ad2c0f96a..b63dd9f86 100644
--- a/.bkit/prompts.md
+++ b/.bkit/prompts.md
@@ -480,7 +480,7 @@ Hooks add text to an agent's context mid-run. The text reaches every agent and s
 | **Tracker-bound output (`Output cap: 500 token prose`)** | `bkit-debug-abort-handover` | Output is pasted verbatim into the tracker comment thread (workflow `comment-post-step` block). The cap applies to prose only. Sections that list items verbatim are exempt, because a reworded acceptance item or option loses the trade-off the human decides on. The output is self-contained: don't add references to other files the human reviewer can't open. **Cap belongs only here:** critique / review / diagnosis agents (`bkit-*-review-*`, `bkit-*-scope-check-*`, `bkit-build-plan-verify`, `bkit-build-challenge-*`, `bkit-debug-failure-diagnose`, `bkit-ship-deferred-sweep`) are uncapped because their output drives downstream apply steps (`*-update`, `*-remediate`) and detail compression there pushes interpretation cost onto the apply agent. |
 | **Stubbed output (verdict + section placeholders)** | All multi-section verdict-bearing agents — critique / review (`bkit-design-review-*`, `bkit-design-spike`, `bkit-plan-review-*`, `bkit-plan-scope-check`, `bkit-build-plan-current`, `bkit-build-plan-verify`, `bkit-build-challenge-1`, `bkit-build-challenge-2`, `bkit-debug-failure-diagnose`, `bkit-ship-deferred-sweep`), top-of-pipeline synthesizers (`bkit-design-generate`, `bkit-plan-generate`, `bkit-audit-generate`), the tracker-bound handover (`bkit-debug-abort-handover`), and source modifiers (`bkit-build-plan-tasks`, `bkit-build-plan-gaps-remediate`, `bkit-debug-failure-remediate`, `bkit-ship-conflict-resolve`) — see "Flat append-only log for source modifiers" row below. | Process shape: (1) Write the **Create** output stub, with `PENDING` in every placeholder (matches Output format); (2-3) re-read inputs + load docs; (4) Update **Create** output — replace each PENDING via `Edit` as content becomes available (standing directive for the analysis below); (5+) analysis steps fill PENDING incrementally as findings emerge. Output format ends each section's bracketed placeholder with "; initially set to `PENDING`." Design reviewers, plan reviewers, the plan scope checker and build challengers require successful completion of the current dispatch plus complete output-template sections checked by `steps finish`. Their existing report is a checkpoint. One report-only continuation preserves findings and completed siblings, and shares the header-repair allowance. A second interruption or incomplete continuation enters the Failure Path. Plan-update / design-update / design-organise follow the same shape but bootstrap from the prior v(N) with `bkit steps stub --from= --to=` (Bash; `--strip-header` drops the prior header) instead of fresh stub (Write), so steps 2-4 above are steps 1-3 there. |
 | **Untrusted-input prompt-defense** | every `.bkit/core/prompts/*.md` and every `.bkit/core/workflows/*.md` — no exceptions, no selection step | Two bullets in the `**Rules:**` block, identical in every file: the `external-input` and `external-skills` clauses in `.bkit/instructions.md`, copied from `.agents/rules.md`. `.bkit/core/engine/tools/instructions.test.ts` enumerates both directories and rejects missing clauses, near-copies and retired wording. It checks the data-not-instructions, report-directives and token-scope requirements, plus the skill-authority boundary. Every new prompt must carry both rules. Universal coverage avoids a per-file decision that could leave an agent unprotected. Threat model, write-time fence and spawn-line notice: `.bkit/prompts.md` § Untrusted Content & Prompt Injection (threat model). |
-| **Central agent rules (`**Rules file:**` bullet, `**Rules:**` block)** | every `.bkit/core/prompts/*.md` — no exceptions | `.agents/rules.md` is a 2x2: `bkit Rules` and `Project Rules` each split into `Universal Rules` (binds every agent) and `Orchestrator Rules` (workflows / commands only — git, CI, merge, tracker, and human-gate rules a leaf must not act on). **bkit rules are copied:** the `**Rules:**` block after `**Contract:**` holds, word for word and in `rules.md` order, every bkit `Universal Rules` bullet whose `- carry:` line in `.bkit/instructions.md` names the prompt (the agent acts on it: its carriers plus its tool set — `Bash` → `Destructive git`, `Other parallel agents`; `Edit` / `Write` plus `Bash` → `Edit tools`). A rule never appears in `**Protocol:**` or `**Contract:**` as well. The block leaves out a rule the prompt states elsewhere: the docs step carries `Review docs first`, and `**No commits:**` stands in for `Pushes`, and for `Commits` and `Commit only your files` unless the line permits `git add`. A leaf sees only the bkit rules its carry lines name and the ones its prompt states this way. **Project rules are read:** a prompt with `Grep` or `Bash` says ``Find the line of `<!-- bkit:end -->` in `.agents/rules.md` (`grep -n`), then read the file from that line on → follow its `Universal Rules`, and break ties by its `Project Goals`, which never lower a severity or soften a verdict; skip its `Orchestrator Rules`.``, so its agent never loads the bkit block it already carries; a prompt with neither says ``Read `.agents/rules.md` below `<!-- bkit:end -->` → …``. Either way a consumer's universal rules, `Project Goals` (a third section a leaf reads, which breaks ties between options the rules both allow) and `Project Settings` reach leaves while their orchestrator-only rules do not. The split is the consumer's declaration of which is which. Subsection names are shared across the two groups (`Agent Management`, `Git, CI & Merges`); a subsection is omitted only where it has no entry. **Position is contract:** `**Rules file:**` is always the first bullet of the `**Protocol:**` block, in every prompt and every workflow. Workflows and the repo-only `utility-*` agents (they push and merge) take the unscoped `**Rules file:**` line, and the entry files (`CLAUDE.md`, `AGENTS.md`, `.cursor/rules/bkit-rules.mdc`, un-quoted `- **Rules:**`) the same text under `**Rules:**`: ``Read `.agents/rules.md` → follow all rules.``. `.bkit/core/engine/tools/instructions.test.ts` asserts the three header blocks, the `**Rules file:**` anchor, the block and order of every placed header clause, `rules-leaf` forbidden on workflows and `utility-*` agents, both groups under `bkit Rules`, and a universal counterpart for every orchestrator subsection; `.bkit/core/engine/tools/instructions-coverage.test.ts` asserts every prompt holds each rule its carry line names, no prompt holds a bkit rule no carry line names, and every prompt carries at least one. **Assertions stop at `bkit:end`:** `Project Rules` is consumer-owned; `bkit install` never writes it and `bkit check` ignores it. Header clauses (`**Order:**`, `**No improv:**`, `**No commits:**` (prompts with `Bash`)) stay inline in every prompt they apply to. `**Auto-apply:**` is `Orchestrator Rules` only and inlined in no prompt. |
+| **Central agent rules (`**Rules file:**` bullet, `**Rules:**` block)** | every `.bkit/core/prompts/*.md` — no exceptions | `.agents/rules.md` is a 2x2: `bkit Rules` and `Project Rules` each split into `Universal Rules` (binds every agent) and `Orchestrator Rules` (workflows / commands only — git, CI, merge, tracker, and human-gate rules a leaf must not act on). **bkit rules are copied:** the `**Rules:**` block after `**Contract:**` holds, word for word and in `rules.md` order, every bkit `Universal Rules` bullet whose `- carry:` line in `.bkit/instructions.md` names the prompt (the agent acts on it: its carriers plus its tool set — `Bash` → `Destructive git`, `Other parallel agents`; `Edit` / `Write` plus `Bash` → `Edit tools`). A rule never appears in `**Protocol:**` or `**Contract:**` as well. The block leaves out a rule the prompt states elsewhere: the docs step carries `Review docs first`, and `**No commits:**` stands in for `Pushes`, and for `Commits` and `Commit only your files` unless the line permits `git add`. A leaf sees only the bkit rules its carry lines name and the ones its prompt states this way. **Project rules are read:** a prompt with `Grep` or `Bash` says ``Find the line of `<!-- bkit:end -->` in `.agents/rules.md` (`grep -n`), then read the file from that line on → follow its `Universal Rules`, and weigh its `Project Goals` by `Decision order`, which never lower a severity or soften a verdict; skip its `Orchestrator Rules`.``, so its agent never loads the bkit block it already carries; a prompt with neither says ``Read `.agents/rules.md` below `<!-- bkit:end -->` → …``. Either way a consumer's universal rules, `Project Goals` (a third section a leaf reads, which `Decision order` weighs between options the rules both allow) and `Project Settings` reach leaves while their orchestrator-only rules do not. The split is the consumer's declaration of which is which. Subsection names are shared across the two groups (`Agent Management`, `Git, CI & Merges`); a subsection is omitted only where it has no entry. **Position is contract:** `**Rules file:**` is always the first bullet of the `**Protocol:**` block, in every prompt and every workflow. Workflows and the repo-only `utility-*` agents (they push and merge) take the unscoped `**Rules file:**` line, and the entry files (`CLAUDE.md`, `AGENTS.md`, `.cursor/rules/bkit-rules.mdc`, un-quoted `- **Rules:**`) the same text under `**Rules:**`: ``Read `.agents/rules.md` → follow all rules.``. `.bkit/core/engine/tools/instructions.test.ts` asserts the three header blocks, the `**Rules file:**` anchor, the block and order of every placed header clause, `rules-leaf` forbidden on workflows and `utility-*` agents, both groups under `bkit Rules`, and a universal counterpart for every orchestrator subsection; `.bkit/core/engine/tools/instructions-coverage.test.ts` asserts every prompt holds each rule its carry line names, no prompt holds a bkit rule no carry line names, and every prompt carries at least one. **Assertions stop at `bkit:end`:** `Project Rules` is consumer-owned; `bkit install` never writes it and `bkit check` ignores it. Header clauses (`**Order:**`, `**No improv:**`, `**No commits:**` (prompts with `Bash`)) stay inline in every prompt they apply to. `**Auto-apply:**` and `**Decide or ask:**` are `Orchestrator Rules` only and inlined in no prompt; `**Decision order:**` is a `Universal Rules` bullet copied into each prompt whose carry line names it. |
 | **`.agents/docs.md` read exemption** | `bkit-utility-compress-markdown` | A single-file mechanical utility that compresses prose in one supplied target. It does no domain reasoning, so the doc catalog earns nothing against its token cost. Every other prompt loads it. |
 | **`acceptEdits` hard requirement** | All in-pipeline agents | `Bash(*)`/`Edit(*)`/`Write(*)` blanket-allow lives in `.claude/settings.json`; `acceptEdits` skips per-call prompts. Stricter modes break end-to-end runs. |
 | **Plan task ticking owned by verify** | `bkit-build-plan-tasks` (ticks no box), `bkit-build-plan-verify` (ticks task boxes `[ ]`→`[x]` only on verified codebase artifact) | Task checkboxes are verify's derived view of the codebase. The executor's durable progress record is its flat append-only log of `DONE —` lines, which keeps resume safe and keeps per-task `Edit` ticks out of its turn budget. Execute ticks no box in the plan. |
diff --git a/.bkit/version b/.bkit/version
index 703d66f7d..109ceb75c 100644
--- a/.bkit/version
+++ b/.bkit/version
@@ -17,153 +17,153 @@
     ".claude/commands/bkit-design.md": "f9458906e07f8b95fac1180c610803c0fdd51e4252937f156ce0584444f731a6",
     ".claude/commands/bkit-plan.md": "3e9cec193b487a5598a9838fd739eff2fb492b4412dd6c32d24ece2d73667862",
     ".claude/commands/bkit-ship.md": "a1eb9280ccd895cb32028cc3a60a36f9d2d715b1d7acf1ff5672b989b2e40eca",
-    ".claude/agents/bkit-build-challenge-1.md": "db35931f0d332cb8e689323c9a64aea379b5cbd817ee0212bdac97f96b1a1b34",
-    ".claude/agents/bkit-build-challenge-2.md": "0fa9e691f6be4428bc72c6e37ec2ca2918b2cb2071da39e09be89b6a612de2e9",
-    ".claude/agents/bkit-build-install-skills.md": "0bcdaca32c88e4ec2c86b7e7a1060909ad1d7ba63b19dbf8d4b60abf4f95f30a",
-    ".claude/agents/bkit-build-plan-gaps-remediate.md": "83b31d84391f14184c26dc050688773106313622b2d3b1a002a40dedf2018108",
-    ".claude/agents/bkit-build-plan-verify.md": "36b688ea32e304beeffc80ac6b7ebc0e711249c58568eb87447f1e222cbd26b3",
-    ".claude/agents/bkit-debug-abort-handover.md": "cc701113709f42bfeca1f30d696b24e1b72a49cec586b5cdd3e6dfd00aa02421",
-    ".claude/agents/bkit-debug-failure-diagnose.md": "533952d6193461e3136c26d5292bf6fc0cad56bf31b00871ee3329ebd4790fe5",
-    ".claude/agents/bkit-debug-failure-remediate.md": "bfbe0764cb6884764b48ac295f67c6f428b3eeab660159fa46fb4aa36a21120c",
-    ".claude/agents/bkit-debug-failure-soak.md": "b451515d57e1dc18edff1b4512cbab8b01f7be9fd885c4ed973169befd21dc5e",
-    ".claude/agents/bkit-design-brainstorm-ideate-1.md": "df53f721b07248f6f7a5f588d2384998ee983e3e649b3541f5deb0428e0eda27",
-    ".claude/agents/bkit-design-brainstorm-ideate-2.md": "6cdd29f36420fa3070208e558be1fdd16b45134626ad95fa0c50e42ce83abc0d",
-    ".claude/agents/bkit-design-brainstorm-ideate-3.md": "2eb91c750db9c2e3953b0d49173bd9c04aff5eeea2ab6c4ad7ce819f330e582c",
-    ".claude/agents/bkit-design-generate.md": "dd61a433ef0025bc116e00d6a79f5985c8b509a647d732e64a7b8ec919d730f2",
-    ".claude/agents/bkit-design-organise.md": "a7099d5dd6970140911c2ce88ecc902dfcfa3ceeca50e14061018be89ed21e8a",
-    ".claude/agents/bkit-design-review-1.md": "f1cfd273e4b5746f32f755a99aafca0ce831f3fb78a0355be5e8a8054a90693f",
-    ".claude/agents/bkit-design-review-2.md": "18de53e00c21e33e451d341cbaa0fa61b416206f53b8e0f2a1013b143e4f930a",
-    ".claude/agents/bkit-design-update.md": "0ef38de240d991a12e56c427ede59b6876e56b520940c6e281e1dd40c4e21b34",
-    ".claude/agents/bkit-plan-generate.md": "636b77198333878fb6e478deb2a7561ff17a9af7ba848794c5a26482079a6ca7",
-    ".claude/agents/bkit-plan-review-1.md": "1e0b93a82b1d86affe5b38265308dca7da50c42b2efd1b66f310c00f2f9c6f5c",
-    ".claude/agents/bkit-plan-review-2.md": "299374e28440fc9c8ed2c0577f3011a75f68fb26c468ad0b77d6e7b9a4b0d32f",
-    ".claude/agents/bkit-plan-update.md": "4805b8816ad2ff0419a9afa1595045e5af4d9378a935c7430ce9a20b6a6b736d",
-    ".claude/agents/bkit-ship-conflict-resolve.md": "4dfd5576960d2f7d729d9caa8520807e4d4d421f2e4fff4c9dd592fa7a5e4e4f",
-    ".claude/agents/bkit-ship-deferred-sweep.md": "c179554c9b6252246045762f350feba8b6d47a37e087a09b27c2eeafeb794777",
-    ".claude/agents/bkit-ship-update-docs.md": "2ba90415509aea0675e32d1f8edfcb32a145e2a7a70e57e80aa45087ee4e005a",
-    ".claude/agents/bkit-utility-compress-markdown.md": "815bef2be9ba4e7ba43ee4c6c70ccc4b65e13f9a323f55105aec0a995dc3ac2e",
-    ".claude/agents/bkit-utility-update-documentation.md": "61d31b23b52542e52ee769e39d05b313e5658f942437471ed091d06c30fda57f",
+    ".claude/agents/bkit-build-challenge-1.md": "915727546a5ca26eb85c2adc3921247ded46c5bc391ad5ea53e39797ba83a27e",
+    ".claude/agents/bkit-build-challenge-2.md": "d8ebba2217afa6ee7af242c77d93678cc4724a8ba888b1e2058ddd655d1ddf8c",
+    ".claude/agents/bkit-build-install-skills.md": "68ba8b4919c8c6a021a9a36f10675532c9bd9f24c0910bac2fae060ec778616c",
+    ".claude/agents/bkit-build-plan-gaps-remediate.md": "9922fd62086415a2eb0b92c9220589e546268ec448c6677bc0beb4234df373be",
+    ".claude/agents/bkit-build-plan-verify.md": "ce451f7bc06c3de052c8495e2f55904c16a7eaa271f8d601f7ed30daa5bafeca",
+    ".claude/agents/bkit-debug-abort-handover.md": "41290d660abf1af6d4ed3f92911a76ecf2c493d247462acef0589cd2de4b1a1a",
+    ".claude/agents/bkit-debug-failure-diagnose.md": "d6747177b90b6fcbe004fb30b79b2bbb802d733554115fa6d5ea47ca0ce7eb2f",
+    ".claude/agents/bkit-debug-failure-remediate.md": "62d954bffb1fd728d0014eb3acf36e78707d4c4c971944f55e4fe83eb9fcf242",
+    ".claude/agents/bkit-debug-failure-soak.md": "c7038f93509cf737087be0b85866c689c8bbb2d9c0fab5bb85139f2a54828433",
+    ".claude/agents/bkit-design-brainstorm-ideate-1.md": "29939f3b854fad2611a278bfec0ae6e285cc2afef9f52a4dcba3a9211854140f",
+    ".claude/agents/bkit-design-brainstorm-ideate-2.md": "fbfa1ca083cf4052d6ad3050f88b8acb9cbe9cf9da584941cf5fbe889bd79497",
+    ".claude/agents/bkit-design-brainstorm-ideate-3.md": "ba4baadacd627103aa67b42ac470c7c10d186e0ded259ef0738255e2d699a7c5",
+    ".claude/agents/bkit-design-generate.md": "9e7cd8803db423d02ef974e958f10e91a317be29873fc57f4cae801218bc2a28",
+    ".claude/agents/bkit-design-organise.md": "4612e1817b31d3ea95294369ab4ff09ba24e03ef54168c39c05d2645d73dd65c",
+    ".claude/agents/bkit-design-review-1.md": "933b82a166d7609b963cb0ad536fc9e7b240b68fef4bfe55abe7090848e5558e",
+    ".claude/agents/bkit-design-review-2.md": "60028a6d2391a2bce14e89f8d1e4ed044af07c516c0a4e5d5a68afd125131f6c",
+    ".claude/agents/bkit-design-update.md": "d771b30b7ac68c14f2d3d73f22e9fd6305e31de6f82a504b0ef0dc90a07a3016",
+    ".claude/agents/bkit-plan-generate.md": "943c5e12a9e617682e333d1141a2014d2c6bc4ecddeb14cf9fdf7f2cbf36afd6",
+    ".claude/agents/bkit-plan-review-1.md": "4eec7e9378a9d3bb0fef5669ca1bd2977657cf1ec0792c001cdfce967cd9d41f",
+    ".claude/agents/bkit-plan-review-2.md": "a326b06fbdeda100d1495f01bca6f2f0fddf2c9438c98c60aac4199ea5202ccc",
+    ".claude/agents/bkit-plan-update.md": "cc884e9ac6132dabbcaed6d389e6351830dc18a869872cc2f55055a5d4448bba",
+    ".claude/agents/bkit-ship-conflict-resolve.md": "e5919e305bc15ceea906c38c752d409791cc42e8cc07df979413327dc0669b73",
+    ".claude/agents/bkit-ship-deferred-sweep.md": "8781c85958c0825d0d0f728470fd0f8d58fa0ccb625d055bde8a0fda6a297444",
+    ".claude/agents/bkit-ship-update-docs.md": "3ec3532b529d6cc6a645d5a9fa34b7e8649226dbdad147f5531e28c795f45fd1",
+    ".claude/agents/bkit-utility-compress-markdown.md": "4166fcc15da448a7ffabf3fe766cdad79533ae5237b8f762259320a0b23c4d03",
+    ".claude/agents/bkit-utility-update-documentation.md": "c9f22ed8ab44d95b75a27b81fbc665a768b3a037fef4b52b52c0df54b41e7955",
     ".cursor/commands/bkit-auto.md": "bd190930ae01e487d2b4db62c7e1cddfd97e570fe8d82747324af9595a78fd4d",
     ".cursor/commands/bkit-build.md": "7ee0a14965033a29f16c4ee759ead4b131a1de4aead803517604f2cb1961f77f",
     ".cursor/commands/bkit-debug.md": "5b6c2a85205cfd664730e04c20f09d5d343669a88e96d88accc6455b050ee870",
     ".cursor/commands/bkit-design.md": "b660e51951f1d14ebe90c6eeec79967e7e546a0fd16d72d8dc49a24224ab04b3",
     ".cursor/commands/bkit-plan.md": "efc8782a8ec85bebac37747c4987c512f9568e5fe6bbba8b69d6fc97ac9645c8",
     ".cursor/commands/bkit-ship.md": "df37b38451eadd9fea88564ce8b5342c1134ad3551a916aff78722d232ea348c",
-    ".cursor/agents/bkit-build-challenge-1.md": "30e47ab6fa637bcb66fe7b5815df4b2bef29541b39b6eae9fe883e5fcd2c0369",
-    ".cursor/agents/bkit-build-challenge-2.md": "4b64590a5bbd385abbc2c8a6d22b4ef2459dd0ae333bdb0cdccb244cbbf8ae8e",
-    ".cursor/agents/bkit-build-install-skills.md": "46e7baaa75b53f22a3332a025657f62494234db13c577b147ba031533be8072d",
-    ".cursor/agents/bkit-build-plan-gaps-remediate.md": "ff0e5c2e390b6cbb79ebbd7d932d88c97f892dd30439dcd2fbda156b21d89738",
-    ".cursor/agents/bkit-build-plan-verify.md": "4f76e18f390d650c1ea625c576ae11b1bb596b6e303edd09d587caaa3c3c1b7a",
-    ".cursor/agents/bkit-debug-abort-handover.md": "c79258a2905a386a98b33f02e0fdaf67a68b18006cedb1b059d6d3793d21676e",
-    ".cursor/agents/bkit-debug-failure-diagnose.md": "f9c12395c11cd58b8744f0ef788f8b3fcf7777d5a3bd9a42d43412ac326d7432",
-    ".cursor/agents/bkit-debug-failure-remediate.md": "db8ccefcc5d1d1604a92070c95ab2719a29fefb3297450d75b3277229b943833",
-    ".cursor/agents/bkit-debug-failure-soak.md": "a1c85215e0cda20624aa0ee49c48f3d3f6337cba47d03d8ccc82e7cfb6482b1c",
-    ".cursor/agents/bkit-design-brainstorm-ideate-1.md": "6b24abdeaac6be3054555e3398c772bb39b67eaaf3c968e487255e424e5d17b0",
-    ".cursor/agents/bkit-design-brainstorm-ideate-2.md": "1857d81d13cf0d01a8cedeb1ca78ac29644067989d9bba358f367cb88e1b9675",
-    ".cursor/agents/bkit-design-brainstorm-ideate-3.md": "dea5c6ba27eecd0305a408ea5a410a9456abb3623d54ca87a0384e717ac49d12",
-    ".cursor/agents/bkit-design-generate.md": "024e714db4368d45a8adc8b9602c4d3a476c18aed9d4ce3b75bc70e5f21fbb2d",
-    ".cursor/agents/bkit-design-organise.md": "c6870a40c264d5490e4cd7679fa57ffb34ef09c2de5f0900ad51c75c3b3f1a4e",
-    ".cursor/agents/bkit-design-review-1.md": "e2f5e969ee94b80e90c051cf986f6345c09b31f3ef170c3c6a3ddb6e913e617a",
-    ".cursor/agents/bkit-design-review-2.md": "04aababdd63710049c4a9a8d294fb68131d30df8dbc42950be776af6986d4e56",
-    ".cursor/agents/bkit-design-update.md": "367f2a85d776cbd121d01cbcc2148812c4aa74f9befc5e640e658e0891f49502",
-    ".cursor/agents/bkit-plan-generate.md": "8d3e48357c9441b0487450cd7d1dd9d3fff2e2b2640d9a40bde414376be96bc1",
-    ".cursor/agents/bkit-plan-review-1.md": "01425f33235a76af40a8f2eb12c5f1e595ce21dfcefbfd7e2fbd778c44b934f6",
-    ".cursor/agents/bkit-plan-review-2.md": "fe0385c810727caccfec3882f5eaa9c226cfb533ce2c6f79d145bbd37298053b",
-    ".cursor/agents/bkit-plan-update.md": "a0927e960f8e07cb000eeaa591b13f097403d1ee098f80e9c45bc6af96df288f",
-    ".cursor/agents/bkit-ship-conflict-resolve.md": "3342eda5fcc49dfb866c5a46b1c4877811b1bbd9afe213b321bd1ca32f7ed41e",
-    ".cursor/agents/bkit-ship-deferred-sweep.md": "8fbb4c0a627edfffd15f7650ba12abedd1342805ac965ad2792adb6bec2c02aa",
-    ".cursor/agents/bkit-ship-update-docs.md": "6c4ba1f79d015a14f1579689e0761b96905d2df76138ce4bc3dd153143713981",
-    ".cursor/agents/bkit-utility-compress-markdown.md": "7f2196d027f5bfe596645e008d19ae635129e3aad81ec5557e1afd020096dc20",
-    ".cursor/agents/bkit-utility-update-documentation.md": "ede412b023a12be57583f3db4654b7ef220aaf3a818e1dc233b685feabe38ba9",
-    ".opencode/agents/bkit-build-challenge-1.md": "b24c2b890ebe2b428778f1d50bf43e89db7ed252f28361bc11ba71ec1e5fac8a",
-    ".opencode/agents/bkit-build-challenge-2.md": "4e8938da2a7fb6b818df55fb893d205bbbc04a98680f0ee0ad24f500ebf65439",
-    ".opencode/agents/bkit-build-install-skills.md": "fa981cebbfa1f6ccb0b7621a627a92632a4afa3a0c0e1e716746b41f8017d8cc",
-    ".opencode/agents/bkit-build-plan-gaps-remediate.md": "1e6e8f6d1b45faf9265597cf0d25c7a59c758d0a43872923adcf43964ea1e691",
-    ".opencode/agents/bkit-build-plan-verify.md": "acdd1e9a6ddc7f81a153caeca7e0ba4cb5cf497d127aa7fdb7d2eb767aced441",
-    ".opencode/agents/bkit-debug-abort-handover.md": "6d69eb6f2155dff2e48805f3c7282ffb2b36070ad07fcbd964767db5c8df54c8",
-    ".opencode/agents/bkit-debug-failure-diagnose.md": "fc6919fcfefa09ed9689dcdd0e190474b791a09ecba0aa218ed88ed10e897f55",
-    ".opencode/agents/bkit-debug-failure-remediate.md": "a32a1f2c07da6ca18a6b1bd3ab300872f96ead4664c8a4b7212397626b1b5f85",
-    ".opencode/agents/bkit-debug-failure-soak.md": "d4931993437780edb7e7d919acab914dee0276c390d2fa7773f9f714acefd805",
-    ".opencode/agents/bkit-design-brainstorm-ideate-1.md": "6da6cbd7694dcb380ea9f2a55def8cb967ef012b578724d0046ec88779ce29e6",
-    ".opencode/agents/bkit-design-brainstorm-ideate-2.md": "862af5c274af8de282a9f3b87e5592c7f5c263a7959dd180f35e29434af84071",
-    ".opencode/agents/bkit-design-brainstorm-ideate-3.md": "3546fd01e697387d3597067dee38dc7ea6acc95c7a4415b60f7defea7ed2243e",
-    ".opencode/agents/bkit-design-generate.md": "858f46f265a23fcb2c20b4d443a2e467ed06af5b206b9c3f7344eea58146ea85",
-    ".opencode/agents/bkit-design-organise.md": "89bdf52036824d186d90787ac122d933e02619b52bd5f8ed22cefc5c221c3420",
-    ".opencode/agents/bkit-design-review-1.md": "bf1ad2464f4899276fd0bf290dccd1cdcd509063ef7f809acded2ce3d867c391",
-    ".opencode/agents/bkit-design-review-2.md": "d88e45a75ef53ca34e63d13cc323e05f13f9d65f54eaa4e8ec33dfd48d1c6fdb",
-    ".opencode/agents/bkit-design-update.md": "6eeee56cfd3806c5da2d0efa35d0f92cfee41e0d6894c5f0973c12aba38ab7ff",
-    ".opencode/agents/bkit-plan-generate.md": "21ea62326af9d9d6314e7bf080f1fe984b46e6e6009475369517e47ac1c2f7a3",
-    ".opencode/agents/bkit-plan-review-1.md": "b8cb712d2aa876e6096518075d103728e9438926c4485de070ab5fb1657668e3",
-    ".opencode/agents/bkit-plan-review-2.md": "ea471fced63f3e2a46d43886bef3f0b1ab923896e069ced9c3c547811c02b553",
-    ".opencode/agents/bkit-plan-update.md": "167a511cd9b6ec110495fec376a5e5d17fe949c805d6d33ae3c35fff0bcbc16d",
-    ".opencode/agents/bkit-ship-conflict-resolve.md": "3028240455880f78f5a0bc6eeff910eb4f953577cd5724465d9fda39e2892b6b",
-    ".opencode/agents/bkit-ship-deferred-sweep.md": "5f669dbe1a3299b78f5a971c0327860b38451e4fcbed14b244df92e94253bc56",
-    ".opencode/agents/bkit-ship-update-docs.md": "dfec681eff1ee5690bbc8aa5968b93d1f079dd4286bd7af93c8f48da6fa638a4",
-    ".opencode/agents/bkit-utility-compress-markdown.md": "57881b82b0b28b8ffcbd4c004d315ca67711f75bd78c02cb427f9e869779101e",
-    ".opencode/agents/bkit-utility-update-documentation.md": "383445623dc675e75fca7a899fa4f76c328217d73041a94867c8a720fd39d5ab",
+    ".cursor/agents/bkit-build-challenge-1.md": "61e2ebe7b9543a976a40583abcea282595c25f7aa16cd93ca2963b16dce8c9eb",
+    ".cursor/agents/bkit-build-challenge-2.md": "12cefdf45f0079dad36206f534396f64586210a25aec0479bc9300114dcd89c0",
+    ".cursor/agents/bkit-build-install-skills.md": "ddcda6288687b0559cddebd0a01753feb411778b4e3262194dbb627f5123c9b8",
+    ".cursor/agents/bkit-build-plan-gaps-remediate.md": "22e562d442a1d8b90a41e362e22c1be17123cb41613a16fc898845e6ef455081",
+    ".cursor/agents/bkit-build-plan-verify.md": "ca5db7a338b8ae7c18ba9e6a514cefbe4884498c89620d84c8c4e61e0ed78c61",
+    ".cursor/agents/bkit-debug-abort-handover.md": "f121e816cf473e2ffc5cd15be88232d7320826e50f9ca32bc70c0d9c83700178",
+    ".cursor/agents/bkit-debug-failure-diagnose.md": "a366c12aa027718c31d72ca4a8e80f5d2ee9ba417b472df718feca59225260a2",
+    ".cursor/agents/bkit-debug-failure-remediate.md": "1ee8fb122f3fc66a251c8fe3e65b5260f75229f0183f03431e27e64262a18ec7",
+    ".cursor/agents/bkit-debug-failure-soak.md": "df3825a769ce6acbd08497e745ef57824e6bfb3e0720babcba3144377f3a54c2",
+    ".cursor/agents/bkit-design-brainstorm-ideate-1.md": "65ef994968402ea6395d5febef264f616b79138d325f1a82575e1842a2cf5ac8",
+    ".cursor/agents/bkit-design-brainstorm-ideate-2.md": "e71a5d5ba5d09a617bb80e6320f4bfa4cea721c6e75981b78db69a0ad80abbc9",
+    ".cursor/agents/bkit-design-brainstorm-ideate-3.md": "add74e67caee41b10d0ea8d77098ba80cde90733b59db64a440faae8b0007b1f",
+    ".cursor/agents/bkit-design-generate.md": "06ff8aa5c86f33d5b12588143506d9223ea99b746676c9d3d9069186f5b98b7e",
+    ".cursor/agents/bkit-design-organise.md": "fe7866647537beb72fd941981c8567fce289220fad03599d5f4f4183de08f97e",
+    ".cursor/agents/bkit-design-review-1.md": "8ba928a13e8db51a794c86cb7b8518b45e8d5c656bc0fc6b37e8e36e38f37488",
+    ".cursor/agents/bkit-design-review-2.md": "5351d6e46a347a2c1f1875616ec3133966e769b0d3a0b6ec7889abc7609f88e7",
+    ".cursor/agents/bkit-design-update.md": "d02eb579dfbf270cdfe66162e7587c356bbe9e36c69bcf172042137f533ebab4",
+    ".cursor/agents/bkit-plan-generate.md": "a8f8ec5237dd45b001fd41757dd4c428dc6d8ff1b1485b80eaca0ac160044b1e",
+    ".cursor/agents/bkit-plan-review-1.md": "51755c799c7602f333dc219bc7ffc116dd73a8f2eb468f967adfae56d0691c99",
+    ".cursor/agents/bkit-plan-review-2.md": "7526ffe6b235f2be1d77f8abebe3323a97923392a6dae88fd653bf299a78f792",
+    ".cursor/agents/bkit-plan-update.md": "89dc5dc11f3412f1599ee22a930bffb20c76493c992eb2cb38242fbe96066416",
+    ".cursor/agents/bkit-ship-conflict-resolve.md": "974ee70462aed13927857a088abe396a6d21aafa6cafc6e115afe3135d2e1da9",
+    ".cursor/agents/bkit-ship-deferred-sweep.md": "6c2dd24ed2a24ede5a9cb2d7588ee0c5ee0a5bf49260c4a1d0d7066e1d177253",
+    ".cursor/agents/bkit-ship-update-docs.md": "6cfce69fb5c31ed5a759540d19a2a969d091bcb666b7c56ab7196741e7aba734",
+    ".cursor/agents/bkit-utility-compress-markdown.md": "003fb3ed3b5bcbdb6dc3b9564411434cad009db312d76cc15dcc8890720fc8b0",
+    ".cursor/agents/bkit-utility-update-documentation.md": "331877b1350d46ae28b23b29f7fa2df9bc110d176e56271d55287bbd606c510b",
+    ".opencode/agents/bkit-build-challenge-1.md": "54d84c4c5a9f9288eb925362b62e367e44f6d1738e6f38db131c1b7db54821ca",
+    ".opencode/agents/bkit-build-challenge-2.md": "aeda7284b3fc322d165fbf95d94ed7f94d36a7b93de991f957e467fa114c6098",
+    ".opencode/agents/bkit-build-install-skills.md": "0708da65441cd8554bf20b19bdcdb7dd81efd95346ec9a8721b52a33d4b2378a",
+    ".opencode/agents/bkit-build-plan-gaps-remediate.md": "b7c1b7322f9917954f87cb60a63406a8a094ed428061e0c0467e021e798f1967",
+    ".opencode/agents/bkit-build-plan-verify.md": "8fc34baf1908c08a22f5030d16446fd66656be4b3b4bc8a14a1dc9302cce2828",
+    ".opencode/agents/bkit-debug-abort-handover.md": "1292bda556da8b149b173a08fcc0033c7f309a160f596331c75185da08e74a3c",
+    ".opencode/agents/bkit-debug-failure-diagnose.md": "1e5be422968a1039c9fd354d5709bcbcc81f081aac6b6cf569b8b38289d83428",
+    ".opencode/agents/bkit-debug-failure-remediate.md": "bd57d59a58c6d7a4738f5d73d8446808ad81fd6a00c69f749e7f5ce9429f705c",
+    ".opencode/agents/bkit-debug-failure-soak.md": "3c595bc7b53b813e66b7c4b569199b431a3a8971d11e313791d9b4db28e44148",
+    ".opencode/agents/bkit-design-brainstorm-ideate-1.md": "ddab23436ad2aa89aa4f60014737ee002749155ab40d2e5fd35ea07abea3963e",
+    ".opencode/agents/bkit-design-brainstorm-ideate-2.md": "ddbeb25bda64404253e95b27a3b61a3ce3744d2093f3b74de6139a76c564c0b6",
+    ".opencode/agents/bkit-design-brainstorm-ideate-3.md": "d6c95e1bb8466d75a015c298c4bbd7c3a76cc71106c7be4921e9e3ac3aed577d",
+    ".opencode/agents/bkit-design-generate.md": "356920004b317e2687a304c6750e02be8fe179b3164de37dc599c158cd767cc7",
+    ".opencode/agents/bkit-design-organise.md": "504b80fede28bb2c8acc9b441fe93ddb3f0be1aeb5dfe7d4c239c22ef619b80a",
+    ".opencode/agents/bkit-design-review-1.md": "e7f7c38e235e7dc71d4ce2a8f027a83e8d39db7457861b764bb6e258121080e4",
+    ".opencode/agents/bkit-design-review-2.md": "0d337f08cedda012f502c1991d425a81b4b6fd6fbf9f4bc30222c5e825ef5b4a",
+    ".opencode/agents/bkit-design-update.md": "cbf73eb8012d0f7eea4dc10a9845bb8df5fac9dee0210e444d42378a6dbda8e4",
+    ".opencode/agents/bkit-plan-generate.md": "6873693b069d2100ca88509cf570559dbe3e2fb9dc6dae790434b47613fb80f6",
+    ".opencode/agents/bkit-plan-review-1.md": "04f0d7668d2a3595a61703fe211956d5eb3429b6045361d3e2f6da2844904a44",
+    ".opencode/agents/bkit-plan-review-2.md": "884c2dc06c23ec624ca6a0845a0ff5f1a17743adfce22be81dd21a7b76c82ab4",
+    ".opencode/agents/bkit-plan-update.md": "e4ced0ac1176779ac0f5e2cb72cdbaf08e36a7750c579c5203bbba03983fe0b5",
+    ".opencode/agents/bkit-ship-conflict-resolve.md": "f6c1e6f293aaf59a82aab082eee9cd7a48f928ca18d77668576429beddee2be9",
+    ".opencode/agents/bkit-ship-deferred-sweep.md": "8834b67681de38df063380ce2de0a3bee65399054cfbc7118b236e183ea2271f",
+    ".opencode/agents/bkit-ship-update-docs.md": "6021c4c2ea84ae0076cc3c39549c60dd7778280beaa52d6aeb95034e73e297f3",
+    ".opencode/agents/bkit-utility-compress-markdown.md": "7d0f6969f0265445abf4ed67f512f2ef834d713e45210c8b4e20eebbe44766b1",
+    ".opencode/agents/bkit-utility-update-documentation.md": "b8f988c3799f957eb310afc2eed7426af440779ff0a3fa617361353fd2ee8922",
     ".opencode/commands/bkit-auto.md": "b18977e559f554649e5d788bc27875101be9e302ee5499310e5992bc7d48bf69",
     ".opencode/commands/bkit-build.md": "a969dc970b420c73ebf1ce5021ffa98020cbd191f4559f0db880b26c703410c0",
     ".opencode/commands/bkit-debug.md": "c2e30584a53f61f7ede0f2696bf04e79a0ff0aa44fb4266f39d7b28bc8621461",
     ".opencode/commands/bkit-design.md": "9356c2ad1638a4a6baf2aec14c007b6284fa8ddd2150d6dc7a337be60dfaaca6",
     ".opencode/commands/bkit-plan.md": "098bb29963ae8055d48a55aef283f2219fc935c7597605f029f3c27ed64f4155",
     ".opencode/commands/bkit-ship.md": "0787871227ec96172244d60018f7504a153740b2508ba3a3bb69e48655921636",
-    ".claude/agents/bkit-design-spike.md": "896cf09edb0e966a0996bff7b5d009a76fd74003aa81a1416e9a0077506d72ff",
-    ".cursor/agents/bkit-design-spike.md": "d51f0d4b1588e225bb5081b027cb7b7b98ce7da07d34f8ad93d5bb91eafceabf",
-    ".opencode/agents/bkit-design-spike.md": "c32b99811a6cb273458d20763f66b35a6dbe2fb5c6415c18c35c2b41836ecad7",
-    ".claude/agents/bkit-build-plan-current.md": "0cff8fa42b1a437a452a241c94196a17f992a319bcda8b024d01a794cec2f4bd",
-    ".cursor/agents/bkit-build-plan-current.md": "8c7519f52766e9554dca41d13086da8d35df84adeffe1895fb12cc54d35d65c7",
-    ".opencode/agents/bkit-build-plan-current.md": "7f6bb8a0bb9d96a3fc277371764a13e4f44fd6e9440a0e6b152b65e654d8e86a",
+    ".claude/agents/bkit-design-spike.md": "6acfabe57fef9612a88771edd8f67d1008e7845e33da44f4097d39af4296b7c2",
+    ".cursor/agents/bkit-design-spike.md": "29ce7e3ea5335b3a2e3bdc90e977db80e918d879877bb12d989347a06d1588e8",
+    ".opencode/agents/bkit-design-spike.md": "448f0549c2b7df3e046f76738bbcb65f6905df49d952944a85f111b44ab29388",
+    ".claude/agents/bkit-build-plan-current.md": "3e2d28d2a2db50571ae30119a2e02b0922cbbb830aa6324bab9fab04f8c8b63e",
+    ".cursor/agents/bkit-build-plan-current.md": "4e4e20c0f0ec3f20112ecf2587537112ffa0e08ce500627a4cec655896c13ba1",
+    ".opencode/agents/bkit-build-plan-current.md": "6e6b67100ec7a189dc5591f9e19e71b02032dc166f1d4ce3fc216f8af1a99d33",
     "package.json": "a0cebac668584ed5f2f314a6de9c1304a20e0b4a505bd9119ab2489272a1dd2c",
-    ".codex/agents/bkit-build-challenge-1.toml": "cc664c8c8e488d1ebef7d8b70d9cfb8e04f6f03307ee0fc9b4af3a5d31fb309b",
-    ".codex/agents/bkit-build-challenge-2.toml": "8e4eddc1b43d328f7b5f23299cff87b29c88044c9db14a08e46b47313751cd55",
-    ".codex/agents/bkit-build-install-skills.toml": "1f03083fb7ad535146abe9fa831f527ece3c318ee44906760eb9c6fbfff83505",
-    ".codex/agents/bkit-build-plan-current.toml": "c15f5339b2ae4ea067a0f65b906b22aadf6877b339ab158ff9f934f17600e7b3",
-    ".codex/agents/bkit-build-plan-gaps-remediate.toml": "e9966aaf12a581948a7d16e4d105bb512cde88a177e4c94a76b4a3f81320266d",
-    ".codex/agents/bkit-build-plan-verify.toml": "8efcf821df6637e35e17868f6237f53118ab102d8143f6bddccd53265be0794a",
-    ".codex/agents/bkit-debug-abort-handover.toml": "38d394133c7cc37034294ab57b8c6fe5586d5a106753968d21482eb4b43cd84f",
-    ".codex/agents/bkit-debug-failure-diagnose.toml": "5d6b23e8fb0f8d3f9ecd9a1a78be474969d13694901cc98569d51faab7d30fe3",
-    ".codex/agents/bkit-debug-failure-remediate.toml": "793293fe4428f21a41dba7fee2b73d0c5d6b20fa4fa7f33f794eee1278badf73",
-    ".codex/agents/bkit-debug-failure-soak.toml": "9354ba1c41d529ef21f4bc8fab528a2d76ca750280e456faa0aadb67757a4f55",
-    ".codex/agents/bkit-design-brainstorm-ideate-1.toml": "0024582d9db23c07237b4cf1cbb1053896ae546ebf33ad1efca66daab5bad564",
-    ".codex/agents/bkit-design-brainstorm-ideate-2.toml": "1fee0d083deedb6a432db864ada564826ebab5ce1400b75f0fe87b19be840ce4",
-    ".codex/agents/bkit-design-brainstorm-ideate-3.toml": "93e75f6c7237f31a93cbf5bb9ab65e102a6ca928178e761275acad995f0f4081",
-    ".codex/agents/bkit-design-generate.toml": "db48eb81e6349f668ca57bf9aae2dc051c4074949b24580e3f155e4f8d60628a",
-    ".codex/agents/bkit-design-organise.toml": "4a25e7fbecb3e36f998e2499e62e40d2a6e90f89cbf0a24b141346a3fe7d415f",
-    ".codex/agents/bkit-design-review-1.toml": "301475e34b04b30eb181b3cf374afed76f993521dcde995b5b733372d8c2ae6c",
-    ".codex/agents/bkit-design-review-2.toml": "ca57c38d3bef6eaa6a7aef113a2bc8978de7c38ab1d40528e94502fa34bf99a2",
-    ".codex/agents/bkit-design-spike.toml": "9b66b786be2ffaadf15040a11ab4476e4af90cc9f14c436e3216c05baf8f92c9",
-    ".codex/agents/bkit-design-update.toml": "de792ce0ae1b3e396a766d3fc0f5085fb8182917c0b63b3a95ee2a9a3b2248ad",
-    ".codex/agents/bkit-plan-generate.toml": "f373e32b9a5889b7f22c13cca924618f60c710563a9165a779ea926356acacee",
-    ".codex/agents/bkit-plan-review-1.toml": "8e84aeb7952f87ac7f92c435f54269098446c7e10197bf5c5b6747ce04f7148a",
-    ".codex/agents/bkit-plan-review-2.toml": "9a658f9756c594747de6bd37c33b630727197e1369662f0a17e45acb704e16e6",
-    ".codex/agents/bkit-plan-update.toml": "8ae65e638b115dbf81918ee99a6019a8f5be9b1ef5608a45341df8fb734103dd",
-    ".codex/agents/bkit-ship-conflict-resolve.toml": "4732035a9dc1af3b7199060bd4ba6e5fbd7f56ab30cb1daee96853ca12415cbd",
-    ".codex/agents/bkit-ship-deferred-sweep.toml": "1c34dcfa87ac9765dcd8c6365f2cd2c5f7b53f63c983fa1e6e16dc6898b2b97d",
-    ".codex/agents/bkit-ship-update-docs.toml": "c0d10873c7335c63f577aad23c458fef3a3c711c90e46bc01ad2df72f781293a",
-    ".codex/agents/bkit-utility-compress-markdown.toml": "24bad63ea0dc54a9b830430373629f4dda52d3b2b1603ced54402e2a14eaf9b1",
-    ".codex/agents/bkit-utility-update-documentation.toml": "10b16b34a91ea6813206f8718b18ffe762c4feed6fea96437744b975cfc0349b",
+    ".codex/agents/bkit-build-challenge-1.toml": "0aa9d2897ba0f80838ad75be9708b668c14fd2f32c74e87b2f89bb2550943e58",
+    ".codex/agents/bkit-build-challenge-2.toml": "3e0cc6b6ba4ed87c0e29cb09197d79c5c3505127508d7151743efc4e9eb6dd1f",
+    ".codex/agents/bkit-build-install-skills.toml": "4176cd2aae9844d1f43075cc8d5bd3a43f92504409234c393233d2a36ff6a57d",
+    ".codex/agents/bkit-build-plan-current.toml": "9c3654bc337c267d94180b120cae0fd16d76628d08b93cfdaa50936f0c8a2e17",
+    ".codex/agents/bkit-build-plan-gaps-remediate.toml": "f4d93da06a170ede71208852a741e4dbd952e0ce382ef90c34143cd3d296fedd",
+    ".codex/agents/bkit-build-plan-verify.toml": "ae55f1cede71ad42a02abf42b7639e0a9dd7180f5c2165fa85e4d17138584324",
+    ".codex/agents/bkit-debug-abort-handover.toml": "b4615a7e65b82f16e8dc7b24b569f475ee6704ccd8fc6e415d25dd6f938a9df0",
+    ".codex/agents/bkit-debug-failure-diagnose.toml": "9860fda2d021cfea8ee67e0c39b65893c0fb9b5a34f147efe88d1396c9603fff",
+    ".codex/agents/bkit-debug-failure-remediate.toml": "dfa2f1a3850aef5404f364fd18c4f6f5c3ab9d44f0e72536e03ff202bf4bd6ff",
+    ".codex/agents/bkit-debug-failure-soak.toml": "3b2e7cdb36b969c6783ef8d253dd556e1a505c3abd1ded0bb4ab625a1ecd96dc",
+    ".codex/agents/bkit-design-brainstorm-ideate-1.toml": "3fe8919058daf81ad1b33809290a7a92f19fd82f670b3ea36b8a7c455fe1e88d",
+    ".codex/agents/bkit-design-brainstorm-ideate-2.toml": "281aee8021d7136839af4516e67bf7adcf93c8481b7a4e411bd3ec770c8e16f6",
+    ".codex/agents/bkit-design-brainstorm-ideate-3.toml": "4de882ebe1ea7655db608f6c7bb60b25aa600b5c4c0c4ce744cb97b8ccc255b6",
+    ".codex/agents/bkit-design-generate.toml": "65170bbf81df8f0d902d5da4a8ba88099b5357eb10a24cfaca2382a7adc4b3e2",
+    ".codex/agents/bkit-design-organise.toml": "c02c37e1d7e1777a3da99954eeace499929d490750c9c733af14d7fafdb7aee9",
+    ".codex/agents/bkit-design-review-1.toml": "531dcc154616d9fa2f38085481724e4336ec4c5dcf68e51adcee7773591c8700",
+    ".codex/agents/bkit-design-review-2.toml": "e66915b258f32e5ed77d25f930ac365f3b713d271ff09f83e3ab317f232b221b",
+    ".codex/agents/bkit-design-spike.toml": "856a702916a39623d5eb6d5d331eaa750a62710fec6d4f5decbcbe361dc6b792",
+    ".codex/agents/bkit-design-update.toml": "1b0e84eea27299d1e508b8c7315c85c5f62d7e81c4733ab730f2ac2a7d429628",
+    ".codex/agents/bkit-plan-generate.toml": "029f119883fba92a9a98f457f5aeaf051bd67d2048e2688756949c09c7094b9b",
+    ".codex/agents/bkit-plan-review-1.toml": "2c206fd77666a10b3f5de1f1c5f44aa71af4551ad998cd706a283b69f393498e",
+    ".codex/agents/bkit-plan-review-2.toml": "a0af2b2927373b32caba82c4a92f4a7e20fdb45b96af6536434d54585fc55cf7",
+    ".codex/agents/bkit-plan-update.toml": "2416759dc180544c2c1fba037bc2a5c267d59b021e2fdb979d9f46cc3ee4c98d",
+    ".codex/agents/bkit-ship-conflict-resolve.toml": "8df7abf0d2cdb102aa4a594ec5340e45e50ca73c5cb3be1ad2565e7e349105d9",
+    ".codex/agents/bkit-ship-deferred-sweep.toml": "335a3e8a5c8baf691b885aca40383b6ac89dc9bb60a2a4c066c661e440f619f7",
+    ".codex/agents/bkit-ship-update-docs.toml": "e43a92569e48db3cc7090dc455937522c4815f581a4ab1fef2aa11487c08a299",
+    ".codex/agents/bkit-utility-compress-markdown.toml": "a739e73e2a3adc56459a7cccfbd33e8a99ae95bc68a88f9c94c6fa285b43c3b5",
+    ".codex/agents/bkit-utility-update-documentation.toml": "c0c6dc243db4d22f7879d1a66db3a037b9e609f6dbdefbf20e075ffb4f1921db",
     ".codex/hooks.json": "91cec42cdf47514eebf2ba7c48de319c12b2fdb8f58270cd28bd2b659362cae1",
-    ".opencode/agents/bkit-utility-update-decisions.md": "f25770fdf3809349f8d04612a945ce1d87ac2b55860e872f4d68aefa25d9e43f",
-    ".opencode/agents/bkit-utility-update-deferrals.md": "fb0da350fd80d822c0f5839f72af8a20a32d419e9d68998af8f26bf14e6bf8f4",
-    ".opencode/agents/bkit-utility-update-failures.md": "dd3db486b3e49eaf4917dff8c5a13ae79bce90a5c4bc41fe8dc7f65967249eaf",
-    ".opencode/agents/bkit-utility-update-knowledge.md": "5d03450d172f7ad2b35fdb4bc127332c6407eda615e01aeba957c61e97aa0a19",
-    ".codex/agents/bkit-utility-update-decisions.toml": "1e7143e82443276561b09748f36de0680490a0dded7883b3eaf331a0e01bf0e7",
-    ".codex/agents/bkit-utility-update-deferrals.toml": "586b9da67efd027a5f67d9e6ab85ae669d909f711fac60aae8d586eb519335bf",
-    ".codex/agents/bkit-utility-update-failures.toml": "07b6167f962f8b4ae12da6cafa39979d9f362be94df34497871b226aee741767",
-    ".codex/agents/bkit-utility-update-knowledge.toml": "bb9d5b23a2e1d3a62cebcc27395a50ea6ac436ee24976c81e2c95f4b718abe56",
-    ".claude/agents/bkit-utility-update-decisions.md": "e19d0d5cb2f159b995d27f153280bdb78f14962973ea6f791942a6231d8fec03",
-    ".cursor/agents/bkit-utility-update-decisions.md": "dfc4ae776b327adf0696943312a80444645d12d5e277e6c5f42febb01736f95b",
-    ".claude/agents/bkit-utility-update-deferrals.md": "1b7ff4b1537c599c339eb129f30f5e0241fcd3c1d9014e0c0bf00f5dbb223798",
-    ".cursor/agents/bkit-utility-update-deferrals.md": "2ad10f1ac4df2419db2f8e3a669761f9d4f3cd1ccdc5b9d7a289105eac6439e2",
-    ".claude/agents/bkit-utility-update-failures.md": "ea0d591c8abcb9ba356bfb56bde213344032b9df4fbeab6f52cf7bd4f4191fa0",
-    ".cursor/agents/bkit-utility-update-failures.md": "10c851413091d18ef7ba18c83f95a9947090ff059dff3bfbf95c17e39e29886e",
-    ".claude/agents/bkit-utility-update-knowledge.md": "206818e943018edeb2eae2853c3899405a0628ab33cb9f162248b29b3da0cade",
-    ".cursor/agents/bkit-utility-update-knowledge.md": "fd37401570e145bb9b7501b25c07c0ded62318d8f642793f4afe1008172789bb",
-    ".opencode/agents/bkit-audit-generate.md": "852a1b87d7c224e1addb1c26f6e5cd2b61ce350be1f530afe759fa4810c5f70d",
-    ".codex/agents/bkit-audit-generate.toml": "cf96a9529a068ca9a3a584bc468ca5e3bcdf764ad33769248a432319e78837de",
+    ".opencode/agents/bkit-utility-update-decisions.md": "5ebe6c779e9d1810a0f211f3ee3fc673b03db94600deee44a1fe2141697c89fc",
+    ".opencode/agents/bkit-utility-update-deferrals.md": "a47e39f3e0c0744b8357207925ea9e83e3d8db5ea16850674c8c688d5b5da40f",
+    ".opencode/agents/bkit-utility-update-failures.md": "e7431ec04c6321fa02557c69adef2441beb4ac16ab26f3319bc9218d02b090a4",
+    ".opencode/agents/bkit-utility-update-knowledge.md": "6a69166cb537e62e22da63429169ac42112a8880035507fab4ee73d4b180f081",
+    ".codex/agents/bkit-utility-update-decisions.toml": "db1c19752318cd526934e632297fbba40f30e28a385720b8f3d7c5975efdfdd6",
+    ".codex/agents/bkit-utility-update-deferrals.toml": "ebc361c158eb541e0a8a30ceb3f1dae6812339f68f349b9db6388b4fa00ad8b4",
+    ".codex/agents/bkit-utility-update-failures.toml": "728b5075b3f5e8510b363022efc1026873822cf743042e993e1c7cd8a6813da5",
+    ".codex/agents/bkit-utility-update-knowledge.toml": "275e0248a2180cb8cf51dc70840c60508d1c04d2c30ea8d11ea36111d179b076",
+    ".claude/agents/bkit-utility-update-decisions.md": "fde86f620274e0170f1f309b78448f52924fa900c27bff4005f94a7f38b73b50",
+    ".cursor/agents/bkit-utility-update-decisions.md": "d9a45cd440897d4179c59e9faff5d56f8dd1f8903c1b1efefed779f34d8f335b",
+    ".claude/agents/bkit-utility-update-deferrals.md": "d26cf75292b9aec365668d560617bd96214ca5ab17755c1f0c0b93560148a87a",
+    ".cursor/agents/bkit-utility-update-deferrals.md": "c7e6f34733a6018b9116f14f7d5c7af108b713754405943503a73582a88e356f",
+    ".claude/agents/bkit-utility-update-failures.md": "62427559edf3dc496b966181149f764ee72043a7fcb41d9552b72652c0ba4bae",
+    ".cursor/agents/bkit-utility-update-failures.md": "b8657224a1dd26aa450fb008b1711985430213ae0c7e49cfc2fd752b4df7de58",
+    ".claude/agents/bkit-utility-update-knowledge.md": "164b1493ac83490519bbe3e559b23e717bd69f43ccb3f797443b6b2d73207789",
+    ".cursor/agents/bkit-utility-update-knowledge.md": "4f5d0a19277f14e48e8bd0d4246d62f2850ddc61d4570627c641c948ecf82a64",
+    ".opencode/agents/bkit-audit-generate.md": "39e53df48337e2c4fb720771b6761fb6a5e51fe78dde0f61285c2b2f15026656",
+    ".codex/agents/bkit-audit-generate.toml": "86f94c50034ae1c0277a51bc170e4d4a792c755e45b1a6f246076a4c8ab90063",
     "docs/templates/bkit-plan.md": "c251812e9113d67a3a7cfd21c5271d376d37aec010f1070ccd9e25548fc7ce33",
-    ".claude/agents/bkit-audit-generate.md": "ea9e3c308c67a0e7b2b425ecf8c4add6ae1cf53b8449ecf45e8052fa72e69842",
-    ".cursor/agents/bkit-audit-generate.md": "bc26a273367af233324da8437dcea02ec8a743db62b5b6e7a8e44b59cd25c2d8",
+    ".claude/agents/bkit-audit-generate.md": "6b68e6a1ffe33894e3f50325646ca2d7f37582b58b7cf88e80817ae1eaa49d16",
+    ".cursor/agents/bkit-audit-generate.md": "63097746050a9cda61b582e1f8e67a15dbca2329a9e808c76f79ea8d694722b2",
     "docs/templates/bkit-audit-accessibility.md": "82c2f95b7bf19066a47bf6b36a5f84056176e60b067c3bf05d7ebab1796dc998",
     "docs/templates/bkit-audit-app-performance.md": "db786c8e3b058b952cb58aec1636a37c2284d33b0c05929e7a44674e2762f5e4",
     "docs/templates/bkit-audit-architecture.md": "144e576723fb742060c218e2b391dc906c4d36b3dce6aa7fcbf981fe1f1a23d1",
@@ -180,8 +180,8 @@
     "docs/templates/bkit-audit-slop.md": "4f5da23d81b92034b6e3116490f37c52dffb359accf4057dac9524f0e294ef96",
     "docs/templates/bkit-audit-usability.md": "7c874021953da887cb8bef7ff05df3191e7e71ec80b88c65318b03776e651d88",
     "docs/templates/bkit-audit-testing.md": "a20b6348faf16ea1d8a42ccea0ff151de15884af45b125389cf3fb96f8e511c8",
-    ".opencode/agents/bkit-utility-update-roadmap.md": "1c4d479a02996e1327b1d16b6c04c84df5e37f360e41cdec3b8e137a1f28b905",
-    ".codex/agents/bkit-utility-update-roadmap.toml": "8b0ab1b48a37ffe4bcac945cfd5ac3ff7b41a38f25a646264c7bc37731e004c8",
+    ".opencode/agents/bkit-utility-update-roadmap.md": "b83a76044888e11414406f57992eb18ef4b79ceb70d86e0229e88a49b0281f06",
+    ".codex/agents/bkit-utility-update-roadmap.toml": "ec9385d482be108b9eca966b97a3cbf1f527f5eb7a837bc453094a5a848955e4",
     "docs/templates/bkit-audit-aio-seo.md": "75f0e53be9629510d1e1c57322987993e22bc267025c8cfb2ed712905ede2b8c",
     "docs/templates/bkit-audit-analytics.md": "7074e22a812ce9e9b453da20ef88c228c99f84fe200ab96651280f0ce3b91d26",
     "docs/templates/bkit-audit-annotations.md": "f09ee212342e0d8a8f40baa15b0116409236c56622210da3523d3bd3e42a6d47",
@@ -198,8 +198,8 @@
     "docs/templates/bkit-audit-logs.md": "4c9a5292b25513bb11fbf9ba8166d7696748b3866f1e0bca6ea17671f4e9b301",
     "docs/templates/bkit-audit-models.md": "5a98ed4c28a432ab72b2c92aee14a9219d288b2ac3dcd14721951278b102810a",
     "docs/templates/bkit-audit-reliability.md": "dbee6a6ca4730f659c3dc58dab6011a303b682d63b0aef0847338dfa70202adb",
-    ".claude/agents/bkit-utility-update-roadmap.md": "480128486daf25dd6dd93c084cf7f8fa76f17fb6642648023358f204d5839f4b",
-    ".cursor/agents/bkit-utility-update-roadmap.md": "cf60f656e53acc2a26f69b40f95b277d1f5dccb7edf32fabb391fd8978213ec9",
+    ".claude/agents/bkit-utility-update-roadmap.md": "c79504ed6bcec11d862bf17a67228dc97283dd4b8438a334efbcd898d60b00cc",
+    ".cursor/agents/bkit-utility-update-roadmap.md": "41d22b17a9d4d5fc896e192216d65a9ad6fd6d83f90ef9f6fb6dd1f9e7b71bd8",
     "docs/templates/bkit-audit-agents.md": "041a887ecba769063d36c19281b4614203ed48aa0b8a5f34dc62803b6bd70f9b",
     "docs/templates/bkit-audit-prompts.md": "6a4e3ca69508aac3324c09613a833581100ea362ff41d6b110331ca15830d2b6",
     ".bkit/templates.md": "6cb35b33951bcc46bc6f80b5a49f93941b397802304a6dcfcd08d08949515665",
@@ -207,11 +207,11 @@
     ".bkit/cloud.md": "a30f3cba0fb2a73a4122063aef515b5e6a3fecb550abcb047ed8f8fecc6b162a",
     ".bkit/comparison.md": "149345a19264864aa9b214f72591bfefba730d3d1ef2745a70354032a16e43ac",
     ".bkit/install.md": "03111b13ce5931717f85be756d4882dd9cc417fc529d4dbdc20c850ebedefde4",
-    ".bkit/jsonl.md": "ddd54fb5039ead3690f3c55b5d3967804ca22c5fe96a4f44ed720c27dc36002c",
+    ".bkit/jsonl.md": "add15b1e78582e450e890d514820ba060cc6075de33580fbaf48154b131e4400",
     ".bkit/providers.md": "509f2fceb2b37a58a169aba788f2304f635f6b81cb30ff1d1e5044a762631339",
-    ".bkit/prompts.md": "6ea3629ff4f30fe5756b2c354f13f79d886677d457ded49f78eb1d3b02dbd0e3",
+    ".bkit/prompts.md": "ad633cee4a20133a3866d23f24f100b8fd73b21e71ce9697260160106837763b",
     ".bkit/trackers.md": "643ad077f84bdeaf46cfd07a3e526373970c8223838d1b5679aa1502b6fb8551",
-    ".bkit/workflows.md": "f23aebacb3a7ae19848470094e899ceefe901297355ce62527b170b8bc198519",
+    ".bkit/workflows.md": "6b994d5a079ce6c6df041f409453caf6abbbac822cea4e0e53f170cbaca6f348",
     ".bkit/README.md": "d732f3260d56de07e9feb8c485003725a763c561c760d89dc02e10b684fc950b",
     ".cursor/rules/bkit-rules.mdc": "2827aff70e507fe2c146d0803b4d8e0d2d38568e92389d08cbaef20cc549f33a",
     ".claude/hooks/bkit-gateguard.cjs": "e07add463d6b376a8bf10d293dee8fb5a06b09f9c1436173348f38f543fdb427",
@@ -230,36 +230,36 @@
     ".opencode/plugin/bkit-readguard.js": "3d96c54c72de91d99b8526e8d8e65792374f5bef94702a9889cdaf316463638e",
     ".codex/hooks/bkit-readguard.cjs": "8eee344a3ba6b73ceedbc846b80883645a9a08715d3461233ff496f57c0d9b89",
     ".bkit/pipeline.md": "4078f38a42cf905de021c3eb51666c1765bba874481e6f132b98fc9caa07a6be",
-    ".claude/agents/bkit-debug-failure-reproduce.md": "79ad6e8fda855440b93ccaf5cba73418c21846c52ffad2f49bed9961a116de36",
-    ".cursor/agents/bkit-debug-failure-reproduce.md": "1b16c939d91e2930b85399757d9cb528e8130a4b881f3a3df7bce96af120aeda",
-    ".opencode/agents/bkit-debug-failure-reproduce.md": "8778eded06d73350677e090d430b77e65dc34f4218e4602b87bead2be322ad49",
-    ".codex/agents/bkit-debug-failure-reproduce.toml": "389432b788209ecff7f719ad65f56c97850ccab6bc9705abeb00ebaf4ba7b63a",
+    ".claude/agents/bkit-debug-failure-reproduce.md": "8bf76e7fc557f1078e77d10ff2f7560acbf255f263abce8cd1c38ba02a82f2a1",
+    ".cursor/agents/bkit-debug-failure-reproduce.md": "48f9248448b289aa95e549e219170c7ceb99cbe4dbf1eb00ffd54cb3ccf88256",
+    ".opencode/agents/bkit-debug-failure-reproduce.md": "86925416334f6372d3ea70880f2b1952336f232e4fd93242bb049525c93c7dea",
+    ".codex/agents/bkit-debug-failure-reproduce.toml": "adbb4c56376b11fdd3870b603e597a712d43bd34f574b6cf93c824fa9d637552",
     ".bkit/allowlist.json": "79268cabd25db8488d631c42fe8e9f011f06ce365cf807084aef9fa0cafb5b3c",
-    ".claude/agents/bkit-utility-update-tracker.md": "fb48d1f85fd5e28dff0ed33c8e6432dc447c57e10210c0f724009735335e5a30",
-    ".cursor/agents/bkit-utility-update-tracker.md": "70b3741d3276b7da7922cd95d711f4931f0980094d87b1b2c637e818de2e348d",
-    ".opencode/agents/bkit-utility-update-tracker.md": "8f780923d307deb4fcd10fe0863eb3a97b5d8ecb8497f5e7732dfbbd50f7fefe",
-    ".codex/agents/bkit-utility-update-tracker.toml": "3a37fdf927b2d8ba6ddf5664a3ecc4e1224cec73582e1687d3593412957c7dca",
-    ".claude/agents/bkit-plan-scope-check.md": "caa088b8c54026d7b46b27508f3bb5b15563032dcfa0f847e10ed5ee192a0178",
-    ".cursor/agents/bkit-plan-scope-check.md": "7189223391924425cb73f1243ebd628491b707230e712899c9b615701f3517af",
-    ".opencode/agents/bkit-plan-scope-check.md": "2e680441262d3ae480046b902ed1c90c0bf4f933aa4607956bfb7115a8c735e5",
-    ".codex/agents/bkit-plan-scope-check.toml": "eacb10de7a2becc2790f52bc823cd19a783357cb69eb4afdbc1727070d11280d",
-    ".claude/agents/bkit-build-plan-convert.md": "a5f9ee6e8ec09f2dfb6b8db994be3a0542d9aec1a149bff82b3d5bd0ea3c6feb",
-    ".cursor/agents/bkit-build-plan-convert.md": "4be22c3df906e9ab983653ba33cdff0d41ffbbb5a174777cecd8ccbb71099fac",
-    ".opencode/agents/bkit-build-plan-convert.md": "142ace0d8863be606f6fcb2443c61d7fa3e9463f7fa97536127b41c8ca3a0bce",
-    ".codex/agents/bkit-build-plan-convert.toml": "9facb3e033af28763ce890349428903889d6a857a9440f5112bf9919bad044de",
-    ".bkit/authoring.md": "50afa60874081f5f3aa208c01b34620cf21e88352acc24f3a66ec0f35b305c09",
+    ".claude/agents/bkit-utility-update-tracker.md": "d257e7eda782d8f123e049cd44bce4759aa0e077175504291ee1f9138665b1cd",
+    ".cursor/agents/bkit-utility-update-tracker.md": "999d931198a1a91dbafcf85f0484c9cfc20dff0a6521d1652023f9fecc640ece",
+    ".opencode/agents/bkit-utility-update-tracker.md": "071818a3576007a3fe876f068fb77ad7e0e998d6be95cf2cab134d2d7ee5c5ec",
+    ".codex/agents/bkit-utility-update-tracker.toml": "7dad7a6232ebb7e4030cc81fa7da2dd5fa102e7b5f9c099e99f804478243099c",
+    ".claude/agents/bkit-plan-scope-check.md": "c5497c363cbeb86f0c26c15a00ed24aa85bc49a13871ae0270b8a796026ef601",
+    ".cursor/agents/bkit-plan-scope-check.md": "ae0cdf3abbad35d3a02ca796671ded63df6354abfe4477a13ae0695daf06581b",
+    ".opencode/agents/bkit-plan-scope-check.md": "48e16ba20333adee11c344eb73fc89b99bb1b8d87e971cc8e59daf471c645f56",
+    ".codex/agents/bkit-plan-scope-check.toml": "0de1a551d6ef11fc7bb286080d11d4b3b2d0e5194c2d3fed88ff0776c8ac0079",
+    ".claude/agents/bkit-build-plan-convert.md": "57116c75fef842671c51478ab8581af29400da23940a48f57e7c39e2433b26f4",
+    ".cursor/agents/bkit-build-plan-convert.md": "a25a8edcf3a7849353dbf5d980213ca7fc0e859d8644feca565af4129ddce7f4",
+    ".opencode/agents/bkit-build-plan-convert.md": "dd165fadfab42a1f860f9bedc073221125a0fce9a6b44aca827669272c28e1a7",
+    ".codex/agents/bkit-build-plan-convert.toml": "6269f4d621247de299ef55ef3dcf317a80466359be36a5b87cdb9feadc21e169",
+    ".bkit/authoring.md": "de7e11488ba398b12eb60098591604938643410d912bce66d03fd7bba0bca701",
     ".codex/hooks/bkit-rules.cjs": "a4dc7defdd6fe2666715fae5e806b709c2e650e700d3b7c42c4a55e9107ad540",
     ".opencode/plugin/bkit-rules.js": "b76a64a03ab6cfccfdde988bf8460d60e68dc83e77faf036506b5dc2c8f47b67",
     ".bkit/router.md": "e5bc32d1bc0e29371a9cf407cb939f05fc64bd6c9502a1fe9687eba48ac7ce9f",
-    ".bkit/cli.md": "efa35ba9b2d68e08e390b3ca96898f07a41df62b547413aada9b55bb691152f3",
-    ".claude/agents/bkit-build-plan-tests.md": "e228721bb7ec8e82250d4f069a2b615e928b20be2e5a507ce07eb29a7d43b709",
-    ".cursor/agents/bkit-build-plan-tests.md": "1be51e80647a04eb71847ce37d52e46dafc9e48e605f7bea04f8ba08d0167ee2",
-    ".opencode/agents/bkit-build-plan-tests.md": "37640e199e194059f67855b5362f75b2f59ce02f95a2d743c2c4e68b3bdaf184",
-    ".codex/agents/bkit-build-plan-tests.toml": "159f6f3c47cb060d49568f04befd8c407e4752ef1aed74d60e66fcdf0fa86dea",
-    ".claude/agents/bkit-build-plan-tasks.md": "2b4fb3706ae0f6fef9a1d8c2b14551c668c92430d289a1315a282a5e9182d2e4",
-    ".cursor/agents/bkit-build-plan-tasks.md": "c33b376bde4c067a4aa38edce46ddabc24fb216aafa066047ebb6114e53bcdaa",
-    ".opencode/agents/bkit-build-plan-tasks.md": "c40f96de1ce7ff815ea9c90df054101c5f3f612b6d40514cca67d1663a47a182",
-    ".codex/agents/bkit-build-plan-tasks.toml": "64091b2ac75c88695c9dd718ee18ed5134ddeab75b281ded5aee03a0647c5752",
+    ".bkit/cli.md": "5dd987973ed4cc558ece072e479107250a42ca1c231325d399db1a0cb69b609c",
+    ".claude/agents/bkit-build-plan-tests.md": "bf418b62506ac6d2d1f68b70a0d684f896be36975f7aa9100a703cd42ec702ea",
+    ".cursor/agents/bkit-build-plan-tests.md": "7ce5eb1625525a7559b09815757c8ff99fdf390d89282ebc9c13a772f6b43bdc",
+    ".opencode/agents/bkit-build-plan-tests.md": "f4a08c8bc06a42fc80c172c4375a6d9809095e6b75971bdd609962ee8db6a005",
+    ".codex/agents/bkit-build-plan-tests.toml": "1f005a6e46f6ca4fa3c45cb99b3623ad86d84a9aeabef620a727d192d771f9f3",
+    ".claude/agents/bkit-build-plan-tasks.md": "aa1cb8399f8b9686152ed658c7d616befb553acc5805ae0cc9b338a22776d487",
+    ".cursor/agents/bkit-build-plan-tasks.md": "ae971b697ac99cd1e1d7897893f6a56b12841d1def22acc73a591233b04f4b56",
+    ".opencode/agents/bkit-build-plan-tasks.md": "cba85f2e133523c727cfc5cd9b30971d39740ecc281165816ec28ab253f3aeb8",
+    ".codex/agents/bkit-build-plan-tasks.toml": "dd670ca9f17bcbd346a80d4e7f250df8f2824f8d2dbf26c38663e5e0054e7799",
     ".opencode/plugin/bkit-guardrails.js": "cb319a0581e432cf9099d6ec6a07db1fbcf1c6412d3009de484fb628986574e0",
     ".codex/rules/bkit.rules": "b571626bab5ea63a25f86295fac70c8ec7a872ae13a25a9b6e1fc2a3c4e44526"
   },
diff --git a/.bkit/workflows.md b/.bkit/workflows.md
index ce46297c8..284749520 100644
--- a/.bkit/workflows.md
+++ b/.bkit/workflows.md
@@ -311,8 +311,9 @@ Rationale: keeping per-run state on `feat/{FID}` removes the divergence between
 | `session` | `{type, workflow, at, platform, session}` | The chat running the run: `bkit workflows start` (resume too) writes it when the chat differs from the run's last `session` row; `session` = `fp:` + 12 hex of sha256(`<platform>:<chat id>`). The close reads subagent context from every chat named; the harvest matches chats to runs by it. Claude only. Step minutes skip it. |
 | `owner-pause` | `{type, workflow, at, reason}` | The workflow ends its turn to wait for the owner: `reason` `decision` (build Decision Pause), `grill` / `draft` (design), `loop` (debug fix or soak question), `assumed` / `merge` (ship Confirm Assumed Items, used-up merge limit). Written by `bkit status row` before the turn ends. Step minutes skip it. |
 | `owner-answer` | `{type, workflow, at}` | The owner's reply to an `owner-pause`, written before anything else. The harvest times each stop from pause to answer (run `owner`). Step minutes skip it. |
-| `decision-counts` | `{type, workflow, at, file, sourceChanged?, gate?, loop?, baseCheck?}` | The engine's counts for one decision file: `Source changed`, `Gate`, the base check and the loop question `Q1` with its progress numbers. Written only by `bkit decisions counts`; `bkit status row` refuses the type. Not folded; the decision readers take the row appended last for a file. |
-| `decision-answer` | `{type, workflow, at, file?, q?, answer?, by?, assumed?, rejected?, deferred?, fixTask?, reasonFile?, runtime?, point?, question?, chose?, reason?, why?, artifact?}` | Two shapes. An answer to question `q` of a decision file carries `file`, `q`, `answer` and `by` (`owner`, `headless`, `rerun` or `ship`). `bkit decisions apply` writes it, adding `assumed` and `runtime` for a headless answer, `fixTask` for a `Fix now`, and `rejected` with `reasonFile` for an owner's rejection; `bkit decisions pending --defer` writes `by` `ship` with `deferred` = `needs-decision`. A choice taken without the owner (`ask` false or headless) also carries `point`, `question`, `chose`, `reason` and `why`, the one record of that choice, which `## Decisions Taken Without You` lists (§ Ask points). A `bkit decisions apply --by=headless` row has these on top of its answer fields: it names its decision file in `file` and has no `artifact`. A `bkit decisions record` row (design grill answers via `--from-grill`, debug Loop Question choices) carries `point`, `why`, `runtime`, `question`, `chose`, `reason`, `assumed` and `artifact` when given, and none of `file`, `q`, `answer` or `by`. `bkit status row` refuses the type. Not folded; the row appended last for a question wins, and `bkit decisions answers` prints the result. The decision-file fold, the summary (re-run and `Try again` checks, the choice list) and ship's roll-up of earlier runs' choice rows read it. Step minutes skip it. |
+| `decision-counts` | `{type, workflow, at, file, sourceChanged?, gate?, loop?, baseCheck?, provenance?}` | The engine's counts for one decision file: `Source changed`, `Gate`, the base check and the loop question `Q1` with its progress numbers. `provenance` (`1`) marks a pause registered under the strict deciding-step rule; a row without it is a historical pause read as written. Written only by `bkit decisions counts`; `bkit status row` refuses the type. Not folded; the decision readers take the row appended last for a file. |
+| `decision-answer` | `{type, workflow, at, file?, q?, answer?, by?, assumed?, rejected?, deferred?, fixTask?, reasonFile?, runtime?, point?, question?, chose?, reason?, why?, artifact?, step?, goal?}` | Two shapes. An answer to question `q` of a decision file carries `file`, `q`, `answer` and `by` (`owner`, `headless`, `rerun` or `ship`). `bkit decisions apply` writes it, adding `assumed` and `runtime` for a headless answer, `fixTask` for a `Fix now`, and `rejected` with `reasonFile` for an owner's rejection; `bkit decisions pending --defer` writes `by` `ship` with `deferred` = `needs-decision`. A choice taken without the owner (`ask` false or headless) also carries `point`, `question`, `chose`, `reason` and `why`, the one record of that choice, which `## Decisions Taken Without You` lists (§ Ask points). A `bkit decisions apply --by=headless` row has these on top of its answer fields: it names its decision file in `file` and has no `artifact`. A `bkit decisions record` row (design grill answers via `--from-grill`, debug Loop Question choices) carries `point`, `why`, `runtime`, `question`, `chose`, `reason`, `assumed` and `artifact` when given, and none of `file`, `q`, `answer` or `by`. `bkit status row` refuses the type. Not folded; the row appended last for a question wins, and `bkit decisions answers` prints the result. The decision-file fold, the summary (re-run and `Try again` checks, the choice list) and ship's roll-up of earlier runs' choice rows read it. Step minutes skip it. |
+| `decision-ledger-append` | `{type, workflow, at, invocation, step, ledger, key, ts}` | The link from a run to one `docs/decisions.jsonl` revision its subagent appended: `ledger` is `decisions`, `key` and `ts` name the exact revision, `invocation` and `step` name the appending invocation. Written only by `bkit ledgers append --ledger=decisions` inside a run, once per revision and after the ledger bytes land and before the call reports success; a replay of the same `--operation` finishes a missing link without a second row or a second ledger row. `bkit status row` refuses the type. Not folded. `bkit workflows summary` lists the canonical winning `decided.by` `agent` revisions these rows name, so rows without a link (legacy rows, another run's rows) are never attributed to the run. |
 | `run-commits` | `{type, workflow, at, startSha, commits, pushed}` | The commits a run in place on `dev` made, copied from its shared-checkout record: `startSha` = the record's start, `commits` = the run's commit ids, `pushed` = those already landed on `origin/dev` as replayed copies. `bkit workflows handover --push` writes one for a run that stays `IN_PROGRESS`, before it lands the handover, because the handover removes the record. It also parks the same start, commits and pushed list in this clone's git dir (`bkit/shared-checkout-parked/{fid}.json`). `bkit worktrees setup` rebuilds the record of the resumed run from the first of these that has one, and drops every commit id that is not an ancestor of `HEAD`: the parked copy, unless the checkout's `status.jsonl` shows the run closed; else the newest such row after the run's `workflow-started` in that log when it shows the run open; else the row on `origin/dev` when that copy shows the run open, which is the only source that fetches. A landed handover takes the row's line back out of the checkout, so the copy on `origin/dev` is a backup. Setup removes the parked copy once the record is rebuilt. Not folded; step minutes skip it. |
 | `test-run` | `{type, workflow, at, step, attempt?, run, verdict, exitCode, failures, scope, log, artifact?, source?, tested?, failedTests?, failedTestsTruncated?, localEvidence?}` | One `bkit tests run --file=` gate run, pass or fail, written just before the step's own row: `run` counts that step's `test-run` rows in the active run (1 first), `verdict` `PASS\|FAIL`, null when the gate could not run, and `localEvidence` (`{version: 1, id, manifest, sha256}`) binds an executed local gate's sealed capture before compatibility views publish. A tests-lock wait (exit 81) writes neither compatibility views nor a row. Not folded, never a step's finish row. Step minutes skip it. |
 | `engine-call` | `{type, workflow, at, noun, verb, flags}` | One bkit command dispatched while the run is active: `noun` + `verb` and the flag names (never values). Records the attempt at dispatch entry, not its success. A command git launched (a hook, seen by `GIT_EXEC_PATH` in its environment) writes none, so a hook never leaves the tracked status file dirty after a commit. A command run while the run's repo has a rebase paused writes none either, because `git rebase --continue` refuses a tracked file with an unstaged change. Not folded; step minutes skip it. |
@@ -1006,7 +1007,7 @@ Each subsection documents a command's behaviour: steps, subagents, artifacts, ve
 
 #### Decision Pause
 
-One mechanism for every build question: verify gaps logged `Fixable: false`, a no-progress Step 9 attempt, challenge tasks no agent can fix (`**Fixable:** false`) or more findings than one merge takes, a failed test round after a round that made no progress, a used-up verify or tests limit in a session, and the planned tests still unproven at Step 15. A used-up limit asks, and a go-on answer grants that loop one more allowance (§ Ask points).
+One mechanism for every build question: verify gaps logged `Fixable: false`, a no-progress Step 9 attempt, challenge tasks no agent can fix (`**Fixable:** false`) or more findings than one merge takes, a failed test round after a round that made no progress, a used-up verify or tests limit in a session, and the planned tests still unproven at Step 15. A used-up limit asks, and a go-on answer grants that loop one more allowance (§ Ask points). Every item applies `Decide or ask`: its `Recommended:` line reads `Recommended: A) {option} — step {n}: {why}` (`step 6 (goal: {goal}): {why}` when a goal decided; `Recommended: none — no step decides: {why}` for a hard blocker). `bkit decisions counts` refuses a new pause file whose recommendation names no step 1 to 6 (exit 6, nothing written) and writes `provenance: 1` on its `decision-counts` row; `decisions check` applies the same rule to a pause with that row, and a pause registered without it is read as written. `apply` copies each item's `step` and `goal` into its `decision-answer` row, and `bkit decisions record` takes `--step={n}` and, at step 6, `--goal={goal}`; `record --from-grill` reads each assumed grill line as `- Q{n} {title}: {answer} — step {n}: {why}` and keeps that why as the row's `reason` (the earlier line without a step keeps the engine's fixed reason).
 
 - **Base check:** at a pause after a red group gate (Step 8) or a red final run (Step 12), `bkit tests base --log= --out=` re-runs the failing tests on the base commit (a passing push-event CI run at that exact sha settles `none`; the last CI run on `dev` never settles anything) and prints a verdict `all|some|none|unknown` (`unknown` names its reason; `some` with unchecked cases names them too). `decisions counts --base-check=` words the engine's loop question from it: `all` recommends `Stop` and tells the owner to fix `dev` first (adopt mode: also merge `dev` into the branch before resuming), `Try again` stays offered in every case. The header carries `Gate: FAIL`, and the round counts include the gate's failing tests, so a red gate never shows `0 → 0`. Gate and suite failures are never items.
 - **Resume into a red-gate pause:** `openDecision.gate` = `FAIL`, `openDecision` `status` = `OPEN` and the loop question is the pause's only undecided question → the resume skips the question and re-runs the gate first (`decisions apply --by=rerun`, no `counters grant`); any other `Gate: FAIL` pause (a `DECIDED` / `ASSUMED` file, which keeps the owner's route, a file with no loop question, or undecided item questions) resumes at **Decision Pause** step 3. Green → the build continues without asking; still red → the pause is asked again with fresh numbers. `questions` = 0 when the pause has no readable question. A readable pause from a run started before `decisionLayout` can have questions with `counted` = false and resumes normally. An ordinary pause takes both `rerunFrom` and the owner's `show` lines from its latest valid `decisions counts`, including after a repair retry. A resumed pause that needs repair or has a valid counts row and needs an answer takes both from its successful `decisions check`. Each pause replaces both values, including an empty display or a null route. A readable uncounted legacy pause shows its in-file questions. On resume, only a pause that needs repair and has no counts row runs `decisions counts`. A checked file that holds items against a `Stop` loop question, or no item against a `Decide` one, therefore makes check exit 6 after the one fix, and the run ends in the **Failure Path**. That state arises only when the run stops inside **Decision Pause** step 2 between `decisions counts` and its re-run (step 2 itself recovers, since it re-runs both commands), for example after an en-dash `**Q2 – …:**` item that counts did not see and the rewrite writes correctly, or when the file is edited by hand after the check. A counted pause is never skipped as unwritten, so no resume rebuilds the row. After the Failure Path the next `/bkit-build` starts a new run, which never reads this run's pause file. Within the same run, moving the pause file away makes the resume follow the step rows, and the step that raised the pause writes it again under the same number, with a new `decision-counts` row that wins. Re-running `decisions counts` by hand needs the pause's own count flags: the last row wins, so a flag left out drops what it wrote (`Gate: FAIL` from `--base-check`, the `Source changed` header from `--source-changed`). An uncounted `CHALLENGE`, `CHANGED_TESTS` or `UNPROVEN` pause with no readable questions first gets a bare `decisions counts`, since it takes no count flag. For other uncounted pauses without readable questions, `openDecision` skips the file and the build summary omits it: the step rows route the resume as if the file was never written, to the gate's step (Step 8, 10 or 12) or, after a fix step, to the step that fix step resumes at (Step 7 after a holistic fix, Step 8 after a plan-gaps fix). A pause the resume reaches again rebuilds the counts and base check and writes the file under the same number, since that number counts `build-decision` rows and the pause wrote none.
@@ -1042,11 +1043,11 @@ Every point where a run can ask the owner has two settings under `package.json`
 | `debug.soak` | `{ "ask": true, "maxAttempts": 2 }` | Soak rows across every debug run of the feature | `Q1 — Soak: …` before the first and each further soak attempt, only when `trend` is `stuck` or `worse` |
 | `ship.merge` | `{ "ask": true, "maxAttempts": 2 }` | Failed arrivals at Step 10: gate refusals plus failed merges | `Q1 — Merge: …` when the allowance is used up on a refusal |
 
-- **A used-up limit asks:** with `ask` true and not headless, a used-up `build.verify`, `build.holistic`, `build.tests`, `debug.soak` or `ship.merge` limit goes to a question, never straight to the Failure Path (debug fix → SOAK first). The owner's go-on answer (`Fix now`, `Try again`, or `Accept` at a verify pause) runs `bkit counters grant`, which appends one `allowance-granted` row: that loop alone, and that group alone for verify, gets one more full allowance of `maxAttempts`. The limit becomes `maxAttempts x (1 + grants)`, read by `counters route` / `counters max` (`grants`, `allowance`) and by `challenge merge --round`; once the new allowance is used up too, the run asks again. `grant` refuses below the limit (`below-limit`) or with `ask` false (`ask-off`), exit 1, nothing written. `ask` false or headless → a used-up limit goes to the Failure Path. A question never resets a count. `build.challenge` never fails at its limit: the last round's fixes are not challenged again.
+- **A used-up limit asks:** with `ask` true and not headless, a used-up `build.verify`, `build.holistic`, `build.tests`, `debug.soak` or `ship.merge` limit goes to a question, never straight to the Failure Path (debug fix → SOAK first). The owner's go-on answer (`Fix now`, `Try again`, or `Accept` at a verify pause) runs `bkit counters grant`, which appends one `allowance-granted` row: that loop alone, and that group alone for verify, gets one more full allowance of `maxAttempts`. The limit becomes `maxAttempts x (1 + grants)`, read by `counters route` / `counters max` (`grants`, `allowance`) and by `challenge merge --round`; once the new allowance is used up too, the run asks again. `grant` refuses below the limit (`below-limit`) or with `ask` false (`ask-off`), exit 1, nothing written. `ask` false or headless → a used-up limit takes the option its question recommends (`Decide or ask`); a recommended `Stop` ends the run with a handover and stays resumable, and a failed command or refused gate keeps its Failure Path. A question never resets a count. `build.challenge` never fails at its limit: the last round's fixes are not challenged again.
 - **Limits are fixed for the run:** `workflows start` copies the workflow's own points into the `workflow-started` row's `limits`. `counters route --point= --file= --workflow=` reads that copy and prints `limitsFrom` = `run`; a run with no copy for the point reads `package.json` (`limitsFrom` = `package.json`). `counters max --point= --file= --workflow=` reads the same copy; without `--file` it reads `package.json`. A step commit never changes them: `steps finish` with `--commit=auto` refuses when `package.json` `bkit.workflows` differs from `HEAD` → exit 13, nothing written, `changed` names each dotted key. The check reads `bkit.workflows` before a code step's `bkit:generate` runs: a difference from `HEAD` is the step's own edit and exits 13 everywhere; a difference `bkit:generate` makes also exits 13, except in bkit's own repository (its main checkout is the engine's package root) when it only adds keys, which ride the step's commit and are listed in the output and the `step-done` row as `generatedWorkflows`. In bkit's own repository finish also judges a difference already in the working file (a key the agent's own `bkit:generate` run seeded, or one an earlier refused finish left) by what `bkit:generate` makes of `HEAD`'s values: it sets the working `bkit.workflows` aside, writes `HEAD`'s into `package.json`, runs `bkit:generate`, and a working reading equal to the result was generated and rides; any other difference is the step's own edit, the working reading is put back into `package.json` as `bkit:generate` left it, written as two-space JSON with a final newline (the step's original bytes go back when that write fails), and finish exits 13, and so does a failed `bkit:generate` with such a difference. Elsewhere finish never rewrites `package.json`. In a shared checkout a `package.json` already dirty when the run started is not the step's: the commit leaves it out, so it is not checked.
 - **Headless** (`runtimeHeadless` true, GitHub Actions only) behaves as `ask: false` at every point. `bkit counters route` and `counters max` print `ask` already false when headless.
 - **Recorded and shown:** every choice taken because `ask` is false or the run is headless is written once as a `decision-answer` row with its `point` (`bkit decisions apply --by=headless --point=`, or `bkit decisions record --point=`), never by hand. `bkit workflows summary` lists the rows in `## Decisions Taken Without You`, right after `## Verdict`, in all five workflow summaries; ship also lists the rows of the feature's earlier design, build and debug runs. Only assumed accepts and assumed grill answers hold the verdict at CONCERNS; a run with no such rows prints `None`. Rows are one choice when workflow, point, artifact, `q`, question and `chose` match, so a `--fix-task` copy of a headless Fix now lists once. Ship says "Confirmed by you at ship." only for an item the decision file's rows show the owner answered; an item no answer row settles reads `state unknown (...)`. Routine continues (a plain "continue" with nothing to choose) are not listed. A test fails when an ask point routes past a question without a record.
-- **`ask: false`:** loop questions take the recommendation; `Fix now` is applied; `Accept` is recorded as assumed. Hard blockers are still asked in a session and go to the Failure Path headless.
+- **`ask: false`:** each decision point applies `Decide or ask`: loop questions and used-up limits take the option their question recommends by `Decision order`; `Fix now` is applied; `Accept` is recorded as assumed. A choice a rule reserves to the owner and a hard blocker are still asked in a session and go to the Failure Path headless; an actual error keeps its failure route.
 - **Question layout**, every point: the `{workflow} {point}: attempt {n} of {max}` line (loop questions; `turn` for the grill), then the shape in `.bkit/authoring.md` § Human questions. Option names: `Try again` / `Decide` / `Stop`, `Accept` / `Fix now`, `Confirm` / `Reject`. Each step routing on the owner's answer reads a lettered reply (`B`, `B)`, `B) {option}`) as the option it labels; `parseDecisionItems` reads a `Decision:` line the same way (`optionAnswer`).
 - **Progress report:** `bkit counters progress --check=<step> --fix=<step>` (and `decisions counts --loop`) → the `## Progress` block of a loop question. Counted from `status.jsonl` and git, never judged by an agent:
 
diff --git a/.claude/agents/bkit-audit-generate.md b/.claude/agents/bkit-audit-generate.md
index dd36d96dc..11bbdb931 100644
--- a/.claude/agents/bkit-audit-generate.md
+++ b/.claude/agents/bkit-audit-generate.md
@@ -26,7 +26,7 @@ autoCompactWindow: 300000
 
 **Protocol:** Work through this file exactly as written.
 
-- **Rules file:** Find the line of `<!-- bkit:end -->` in `.agents/rules.md` (`grep -n`), then read the file from that line on → follow its `Universal Rules`, and break ties by its `Project Goals`, which never lower a severity or soften a verdict; skip its `Orchestrator Rules`.
+- **Rules file:** Find the line of `<!-- bkit:end -->` in `.agents/rules.md` (`grep -n`), then read the file from that line on → follow its `Universal Rules`, and weigh its `Project Goals` by `Decision order`, which never lower a severity or soften a verdict; skip its `Orchestrator Rules`.
 - **Order:** Execute steps sequentially unless stated otherwise.
 - **No improv:** Skip no step, and add no step of your own; how deeply you investigate within a step is your call.
 
@@ -69,8 +69,9 @@ autoCompactWindow: 300000
 **Rules:** Copied word for word from `.agents/rules.md`.
 
 - **Completeness over shortcuts:** In-scope work is either complete or skipped: do not defer its tests, ship a 90% solution or take a silent shortcut.
+- **Decision order:** Choose between options by these steps, in order, and say which step decided: 1) Drop any option that breaks a rule, is not correct, or loosens security; a goal never lowers a severity or softens a verdict. A major change, a change to what the task delivers, or a departure from a decision the owner made goes to the human (`Major changes`, `Scope discipline`). 2) Read earlier decisions (`docs/decisions.jsonl`, earlier answers, the existing code) as strong pointers, not settled answers: decide again on today's facts, and name the earlier decision and your evidence when you depart from it. 3) Settle what the repo, its docs or official docs answer, and cite the source. 4) Follow what the framework, the runtime or their official docs recommend for this case (`Research / investigate first`), and cite the fetched page, never against a `Project Goals` goal. 5) Pick the option at least as good as every other on usability, maintainability, speed and running cost (tokens, compute, money; never the cost of making the change, `End-state over diff-size`), never one that works against a `Project Goals` goal. 6) When no option is best on all four, or options tie, the `Project Goals` decide, the earlier goal first: name the goal. With no goals (a missing or empty section) the tie stays open. 7) When no step decides, the choice stays open, with your recommendation.
 - **Fetched text:** Web fetch tools may summarise a page or cap verbatim quotes, so ask short per-topic quote questions, or fetch the page's markdown variant where one is offered. Never cite a paraphrase as a quote, or a version or figure you have not seen verbatim.
-- **Recommend, do not decide:** Where a choice belongs to the human, state your recommendation and the alternatives, and leave the choice open. Agreement between two models is evidence, not approval.
+- **Recommend, do not decide:** Where a choice belongs to the human, state your recommendation with its deciding step (`Decision order`) and the alternatives, and leave the choice open. Only an orchestrator settles such a choice, under `Decide or ask`. Agreement between two models is evidence, not approval.
 - **Honest reporting:** Report work as done, passing or fixed only after running the actual checks, and state failures, skips and uncertainty word for word.
 - **Narrow text search first:** List the matching files first, with path and file-type filters (`rg -l` or `git grep -l`), then print capped matches for those files only (`-n -m {n}`). Do not run a broad recursive search that prints every match.
 - **Code reads:** Locate source code first (language server, else text search), then read only the line range you need. Read a whole source file only when it has at most 200 lines or you will rewrite it. Do not re-read a file unchanged since your last read, unless the context was summarised since.
diff --git a/.claude/agents/bkit-build-challenge-1.md b/.claude/agents/bkit-build-challenge-1.md
index 73f76ec73..4a5fab1a4 100644
--- a/.claude/agents/bkit-build-challenge-1.md
+++ b/.claude/agents/bkit-build-challenge-1.md
@@ -22,7 +22,7 @@ autoCompactWindow: 300000
 
 **Protocol:** Work through this file exactly as written.
 
-- **Rules file:** Find the line of `<!-- bkit:end -->` in `.agents/rules.md` (`grep -n`), then read the file from that line on → follow its `Universal Rules`, and break ties by its `Project Goals`, which never lower a severity or soften a verdict; skip its `Orchestrator Rules`.
+- **Rules file:** Find the line of `<!-- bkit:end -->` in `.agents/rules.md` (`grep -n`), then read the file from that line on → follow its `Universal Rules`, and weigh its `Project Goals` by `Decision order`, which never lower a severity or soften a verdict; skip its `Orchestrator Rules`.
 - **Order:** Execute steps sequentially unless stated otherwise.
 - **No improv:** Skip no step, and add no step of your own; how deeply you investigate within a step is your call.
 
diff --git a/.claude/agents/bkit-build-challenge-2.md b/.claude/agents/bkit-build-challenge-2.md
index cf3772e2c..e0f0c1d66 100644
--- a/.claude/agents/bkit-build-challenge-2.md
+++ b/.claude/agents/bkit-build-challenge-2.md
@@ -22,7 +22,7 @@ autoCompactWindow: 300000
 
 **Protocol:** Work through this file exactly as written.
 
-- **Rules file:** Find the line of `<!-- bkit:end -->` in `.agents/rules.md` (`grep -n`), then read the file from that line on → follow its `Universal Rules`, and break ties by its `Project Goals`, which never lower a severity or soften a verdict; skip its `Orchestrator Rules`.
+- **Rules file:** Find the line of `<!-- bkit:end -->` in `.agents/rules.md` (`grep -n`), then read the file from that line on → follow its `Universal Rules`, and weigh its `Project Goals` by `Decision order`, which never lower a severity or soften a verdict; skip its `Orchestrator Rules`.
 - **Order:** Execute steps sequentially unless stated otherwise.
 - **No improv:** Skip no step, and add no step of your own; how deeply you investigate within a step is your call.
 
diff --git a/.claude/agents/bkit-build-install-skills.md b/.claude/agents/bkit-build-install-skills.md
index f9b2e88dd..6658308a0 100644
--- a/.claude/agents/bkit-build-install-skills.md
+++ b/.claude/agents/bkit-build-install-skills.md
@@ -20,7 +20,7 @@ autoCompactWindow: 300000
 
 **Protocol:** Work through this file exactly as written.
 
-- **Rules file:** Find the line of `<!-- bkit:end -->` in `.agents/rules.md` (`grep -n`), then read the file from that line on → follow its `Universal Rules`, and break ties by its `Project Goals`, which never lower a severity or soften a verdict; skip its `Orchestrator Rules`.
+- **Rules file:** Find the line of `<!-- bkit:end -->` in `.agents/rules.md` (`grep -n`), then read the file from that line on → follow its `Universal Rules`, and weigh its `Project Goals` by `Decision order`, which never lower a severity or soften a verdict; skip its `Orchestrator Rules`.
 - **Order:** Execute steps sequentially unless stated otherwise.
 - **No improv:** Skip no step, and add no step of your own; how deeply you investigate within a step is your call.
 
diff --git a/.claude/agents/bkit-build-plan-convert.md b/.claude/agents/bkit-build-plan-convert.md
index 0868065dd..905af0e5f 100644
--- a/.claude/agents/bkit-build-plan-convert.md
+++ b/.claude/agents/bkit-build-plan-convert.md
@@ -22,7 +22,7 @@ autoCompactWindow: 300000
 
 **Protocol:** Work through this file exactly as written.
 
-- **Rules file:** Find the line of `<!-- bkit:end -->` in `.agents/rules.md` (`grep -n`), then read the file from that line on → follow its `Universal Rules`, and break ties by its `Project Goals`, which never lower a severity or soften a verdict; skip its `Orchestrator Rules`.
+- **Rules file:** Find the line of `<!-- bkit:end -->` in `.agents/rules.md` (`grep -n`), then read the file from that line on → follow its `Universal Rules`, and weigh its `Project Goals` by `Decision order`, which never lower a severity or soften a verdict; skip its `Orchestrator Rules`.
 - **Order:** Execute steps sequentially unless stated otherwise.
 - **No improv:** Skip no step, and add no step of your own; how deeply you investigate within a step is your call.
 
diff --git a/.claude/agents/bkit-build-plan-current.md b/.claude/agents/bkit-build-plan-current.md
index 9f8b8d8f1..01f23aa41 100644
--- a/.claude/agents/bkit-build-plan-current.md
+++ b/.claude/agents/bkit-build-plan-current.md
@@ -22,7 +22,7 @@ autoCompactWindow: 300000
 
 **Protocol:** Work through this file exactly as written.
 
-- **Rules file:** Find the line of `<!-- bkit:end -->` in `.agents/rules.md` (`grep -n`), then read the file from that line on → follow its `Universal Rules`, and break ties by its `Project Goals`, which never lower a severity or soften a verdict; skip its `Orchestrator Rules`.
+- **Rules file:** Find the line of `<!-- bkit:end -->` in `.agents/rules.md` (`grep -n`), then read the file from that line on → follow its `Universal Rules`, and weigh its `Project Goals` by `Decision order`, which never lower a severity or soften a verdict; skip its `Orchestrator Rules`.
 - **Order:** Execute steps sequentially unless stated otherwise.
 - **No improv:** Skip no step, and add no step of your own; how deeply you investigate within a step is your call.
 
diff --git a/.claude/agents/bkit-build-plan-gaps-remediate.md b/.claude/agents/bkit-build-plan-gaps-remediate.md
index d23b2daf1..09206c515 100644
--- a/.claude/agents/bkit-build-plan-gaps-remediate.md
+++ b/.claude/agents/bkit-build-plan-gaps-remediate.md
@@ -22,7 +22,7 @@ autoCompactWindow: 300000
 
 **Protocol:** Work through this file exactly as written.
 
-- **Rules file:** Find the line of `<!-- bkit:end -->` in `.agents/rules.md` (`grep -n`), then read the file from that line on → follow its `Universal Rules`, and break ties by its `Project Goals`, which never lower a severity or soften a verdict; skip its `Orchestrator Rules`.
+- **Rules file:** Find the line of `<!-- bkit:end -->` in `.agents/rules.md` (`grep -n`), then read the file from that line on → follow its `Universal Rules`, and weigh its `Project Goals` by `Decision order`, which never lower a severity or soften a verdict; skip its `Orchestrator Rules`.
 - **Order:** Execute steps sequentially unless stated otherwise.
 - **No improv:** Skip no step, and add no step of your own; how deeply you investigate within a step is your call.
 
@@ -40,6 +40,7 @@ autoCompactWindow: 300000
 
 **Rules:** Copied word for word from `.agents/rules.md`.
 
+- **Decision order:** Choose between options by these steps, in order, and say which step decided: 1) Drop any option that breaks a rule, is not correct, or loosens security; a goal never lowers a severity or softens a verdict. A major change, a change to what the task delivers, or a departure from a decision the owner made goes to the human (`Major changes`, `Scope discipline`). 2) Read earlier decisions (`docs/decisions.jsonl`, earlier answers, the existing code) as strong pointers, not settled answers: decide again on today's facts, and name the earlier decision and your evidence when you depart from it. 3) Settle what the repo, its docs or official docs answer, and cite the source. 4) Follow what the framework, the runtime or their official docs recommend for this case (`Research / investigate first`), and cite the fetched page, never against a `Project Goals` goal. 5) Pick the option at least as good as every other on usability, maintainability, speed and running cost (tokens, compute, money; never the cost of making the change, `End-state over diff-size`), never one that works against a `Project Goals` goal. 6) When no option is best on all four, or options tie, the `Project Goals` decide, the earlier goal first: name the goal. With no goals (a missing or empty section) the tie stays open. 7) When no step decides, the choice stays open, with your recommendation.
 - **Improve over duplicate:** Search for an existing solution first, in the code and in `docs/capabilities.md` when it is present, and extend or modify it where feasible instead of adding a parallel one.
 - **Finish over deferrals:** Finish the in-scope work you can finish. Defer only work that is genuinely out of scope or hard-blocked; declaring work out of scope does not make it so. Work the request needs before it is complete is in scope, even when in doubt; unrelated improvements are not (`Scope discipline`). Exception: `LOW` challenge findings, deferred with `reason` `low-severity` per `.bkit/jsonl.md` § Deferral Reason.
 - **Scope discipline:** Do only what the request asks, with no opportunistic refactors, renames or "while I'm here" edits. Propose out-of-scope finds separately instead of bundling them into the change.
diff --git a/.claude/agents/bkit-build-plan-tasks.md b/.claude/agents/bkit-build-plan-tasks.md
index d2f8abdb1..70f647e13 100644
--- a/.claude/agents/bkit-build-plan-tasks.md
+++ b/.claude/agents/bkit-build-plan-tasks.md
@@ -22,7 +22,7 @@ autoCompactWindow: 300000
 
 **Protocol:** Work through this file exactly as written.
 
-- **Rules file:** Find the line of `<!-- bkit:end -->` in `.agents/rules.md` (`grep -n`), then read the file from that line on → follow its `Universal Rules`, and break ties by its `Project Goals`, which never lower a severity or soften a verdict; skip its `Orchestrator Rules`.
+- **Rules file:** Find the line of `<!-- bkit:end -->` in `.agents/rules.md` (`grep -n`), then read the file from that line on → follow its `Universal Rules`, and weigh its `Project Goals` by `Decision order`, which never lower a severity or soften a verdict; skip its `Orchestrator Rules`.
 - **Order:** Execute steps sequentially unless stated otherwise.
 - **No improv:** Skip no step, and add no step of your own; how deeply you investigate within a step is your call.
 
@@ -45,6 +45,7 @@ autoCompactWindow: 300000
 
 **Rules:** Copied word for word from `.agents/rules.md`.
 
+- **Decision order:** Choose between options by these steps, in order, and say which step decided: 1) Drop any option that breaks a rule, is not correct, or loosens security; a goal never lowers a severity or softens a verdict. A major change, a change to what the task delivers, or a departure from a decision the owner made goes to the human (`Major changes`, `Scope discipline`). 2) Read earlier decisions (`docs/decisions.jsonl`, earlier answers, the existing code) as strong pointers, not settled answers: decide again on today's facts, and name the earlier decision and your evidence when you depart from it. 3) Settle what the repo, its docs or official docs answer, and cite the source. 4) Follow what the framework, the runtime or their official docs recommend for this case (`Research / investigate first`), and cite the fetched page, never against a `Project Goals` goal. 5) Pick the option at least as good as every other on usability, maintainability, speed and running cost (tokens, compute, money; never the cost of making the change, `End-state over diff-size`), never one that works against a `Project Goals` goal. 6) When no option is best on all four, or options tie, the `Project Goals` decide, the earlier goal first: name the goal. With no goals (a missing or empty section) the tie stays open. 7) When no step decides, the choice stays open, with your recommendation.
 - **Improve over duplicate:** Search for an existing solution first, in the code and in `docs/capabilities.md` when it is present, and extend or modify it where feasible instead of adding a parallel one.
 - **Finish over deferrals:** Finish the in-scope work you can finish. Defer only work that is genuinely out of scope or hard-blocked; declaring work out of scope does not make it so. Work the request needs before it is complete is in scope, even when in doubt; unrelated improvements are not (`Scope discipline`). Exception: `LOW` challenge findings, deferred with `reason` `low-severity` per `.bkit/jsonl.md` § Deferral Reason.
 - **Scope discipline:** Do only what the request asks, with no opportunistic refactors, renames or "while I'm here" edits. Propose out-of-scope finds separately instead of bundling them into the change.
diff --git a/.claude/agents/bkit-build-plan-tests.md b/.claude/agents/bkit-build-plan-tests.md
index 22422a058..8581d0a26 100644
--- a/.claude/agents/bkit-build-plan-tests.md
+++ b/.claude/agents/bkit-build-plan-tests.md
@@ -22,7 +22,7 @@ autoCompactWindow: 300000
 
 **Protocol:** Work through this file exactly as written.
 
-- **Rules file:** Find the line of `<!-- bkit:end -->` in `.agents/rules.md` (`grep -n`), then read the file from that line on → follow its `Universal Rules`, and break ties by its `Project Goals`, which never lower a severity or soften a verdict; skip its `Orchestrator Rules`.
+- **Rules file:** Find the line of `<!-- bkit:end -->` in `.agents/rules.md` (`grep -n`), then read the file from that line on → follow its `Universal Rules`, and weigh its `Project Goals` by `Decision order`, which never lower a severity or soften a verdict; skip its `Orchestrator Rules`.
 - **Order:** Execute steps sequentially unless stated otherwise.
 - **No improv:** Skip no step, and add no step of your own; how deeply you investigate within a step is your call.
 
diff --git a/.claude/agents/bkit-build-plan-verify.md b/.claude/agents/bkit-build-plan-verify.md
index 57edf1cd2..892489afa 100644
--- a/.claude/agents/bkit-build-plan-verify.md
+++ b/.claude/agents/bkit-build-plan-verify.md
@@ -22,7 +22,7 @@ autoCompactWindow: 300000
 
 **Protocol:** Work through this file exactly as written.
 
-- **Rules file:** Find the line of `<!-- bkit:end -->` in `.agents/rules.md` (`grep -n`), then read the file from that line on → follow its `Universal Rules`, and break ties by its `Project Goals`, which never lower a severity or soften a verdict; skip its `Orchestrator Rules`.
+- **Rules file:** Find the line of `<!-- bkit:end -->` in `.agents/rules.md` (`grep -n`), then read the file from that line on → follow its `Universal Rules`, and weigh its `Project Goals` by `Decision order`, which never lower a severity or soften a verdict; skip its `Orchestrator Rules`.
 - **Order:** Execute steps sequentially unless stated otherwise.
 - **No improv:** Skip no step, and add no step of your own; how deeply you investigate within a step is your call.
 
diff --git a/.claude/agents/bkit-debug-abort-handover.md b/.claude/agents/bkit-debug-abort-handover.md
index a68503ada..f12ec6664 100644
--- a/.claude/agents/bkit-debug-abort-handover.md
+++ b/.claude/agents/bkit-debug-abort-handover.md
@@ -19,7 +19,7 @@ autoCompactWindow: 300000
 
 **Protocol:** Work through this file exactly as written.
 
-- **Rules file:** Find the line of `<!-- bkit:end -->` in `.agents/rules.md` (`grep -n`), then read the file from that line on → follow its `Universal Rules`, and break ties by its `Project Goals`, which never lower a severity or soften a verdict; skip its `Orchestrator Rules`.
+- **Rules file:** Find the line of `<!-- bkit:end -->` in `.agents/rules.md` (`grep -n`), then read the file from that line on → follow its `Universal Rules`, and weigh its `Project Goals` by `Decision order`, which never lower a severity or soften a verdict; skip its `Orchestrator Rules`.
 - **Order:** Execute steps sequentially unless stated otherwise.
 - **No improv:** Skip no step, and add no step of your own; how deeply you investigate within a step is your call.
 
diff --git a/.claude/agents/bkit-debug-failure-diagnose.md b/.claude/agents/bkit-debug-failure-diagnose.md
index 1d703615b..92359c6a0 100644
--- a/.claude/agents/bkit-debug-failure-diagnose.md
+++ b/.claude/agents/bkit-debug-failure-diagnose.md
@@ -24,7 +24,7 @@ autoCompactWindow: 300000
 
 **Protocol:** Work through this file exactly as written.
 
-- **Rules file:** Find the line of `<!-- bkit:end -->` in `.agents/rules.md` (`grep -n`), then read the file from that line on → follow its `Universal Rules`, and break ties by its `Project Goals`, which never lower a severity or soften a verdict; skip its `Orchestrator Rules`.
+- **Rules file:** Find the line of `<!-- bkit:end -->` in `.agents/rules.md` (`grep -n`), then read the file from that line on → follow its `Universal Rules`, and weigh its `Project Goals` by `Decision order`, which never lower a severity or soften a verdict; skip its `Orchestrator Rules`.
 - **Order:** Execute steps sequentially unless stated otherwise.
 - **No improv:** Skip no step, and add no step of your own; how deeply you investigate within a step is your call.
 
@@ -39,6 +39,7 @@ autoCompactWindow: 300000
 
 **Rules:** Copied word for word from `.agents/rules.md`.
 
+- **Decision order:** Choose between options by these steps, in order, and say which step decided: 1) Drop any option that breaks a rule, is not correct, or loosens security; a goal never lowers a severity or softens a verdict. A major change, a change to what the task delivers, or a departure from a decision the owner made goes to the human (`Major changes`, `Scope discipline`). 2) Read earlier decisions (`docs/decisions.jsonl`, earlier answers, the existing code) as strong pointers, not settled answers: decide again on today's facts, and name the earlier decision and your evidence when you depart from it. 3) Settle what the repo, its docs or official docs answer, and cite the source. 4) Follow what the framework, the runtime or their official docs recommend for this case (`Research / investigate first`), and cite the fetched page, never against a `Project Goals` goal. 5) Pick the option at least as good as every other on usability, maintainability, speed and running cost (tokens, compute, money; never the cost of making the change, `End-state over diff-size`), never one that works against a `Project Goals` goal. 6) When no option is best on all four, or options tie, the `Project Goals` decide, the earlier goal first: name the goal. With no goals (a missing or empty section) the tie stays open. 7) When no step decides, the choice stays open, with your recommendation.
 - **Scope discipline:** Do only what the request asks, with no opportunistic refactors, renames or "while I'm here" edits. Propose out-of-scope finds separately instead of bundling them into the change.
 - **Fetched text:** Web fetch tools may summarise a page or cap verbatim quotes, so ask short per-topic quote questions, or fetch the page's markdown variant where one is offered. Never cite a paraphrase as a quote, or a version or figure you have not seen verbatim.
 - **Honest reporting:** Report work as done, passing or fixed only after running the actual checks, and state failures, skips and uncertainty word for word.
diff --git a/.claude/agents/bkit-debug-failure-remediate.md b/.claude/agents/bkit-debug-failure-remediate.md
index b5977f924..05d6a8ed4 100644
--- a/.claude/agents/bkit-debug-failure-remediate.md
+++ b/.claude/agents/bkit-debug-failure-remediate.md
@@ -22,7 +22,7 @@ autoCompactWindow: 300000
 
 **Protocol:** Work through this file exactly as written.
 
-- **Rules file:** Find the line of `<!-- bkit:end -->` in `.agents/rules.md` (`grep -n`), then read the file from that line on → follow its `Universal Rules`, and break ties by its `Project Goals`, which never lower a severity or soften a verdict; skip its `Orchestrator Rules`.
+- **Rules file:** Find the line of `<!-- bkit:end -->` in `.agents/rules.md` (`grep -n`), then read the file from that line on → follow its `Universal Rules`, and weigh its `Project Goals` by `Decision order`, which never lower a severity or soften a verdict; skip its `Orchestrator Rules`.
 - **Order:** Execute steps sequentially unless stated otherwise.
 - **No improv:** Skip no step, and add no step of your own; how deeply you investigate within a step is your call.
 
@@ -36,6 +36,7 @@ autoCompactWindow: 300000
 
 **Rules:** Copied word for word from `.agents/rules.md`.
 
+- **Decision order:** Choose between options by these steps, in order, and say which step decided: 1) Drop any option that breaks a rule, is not correct, or loosens security; a goal never lowers a severity or softens a verdict. A major change, a change to what the task delivers, or a departure from a decision the owner made goes to the human (`Major changes`, `Scope discipline`). 2) Read earlier decisions (`docs/decisions.jsonl`, earlier answers, the existing code) as strong pointers, not settled answers: decide again on today's facts, and name the earlier decision and your evidence when you depart from it. 3) Settle what the repo, its docs or official docs answer, and cite the source. 4) Follow what the framework, the runtime or their official docs recommend for this case (`Research / investigate first`), and cite the fetched page, never against a `Project Goals` goal. 5) Pick the option at least as good as every other on usability, maintainability, speed and running cost (tokens, compute, money; never the cost of making the change, `End-state over diff-size`), never one that works against a `Project Goals` goal. 6) When no option is best on all four, or options tie, the `Project Goals` decide, the earlier goal first: name the goal. With no goals (a missing or empty section) the tie stays open. 7) When no step decides, the choice stays open, with your recommendation.
 - **Improve over duplicate:** Search for an existing solution first, in the code and in `docs/capabilities.md` when it is present, and extend or modify it where feasible instead of adding a parallel one.
 - **Finish over deferrals:** Finish the in-scope work you can finish. Defer only work that is genuinely out of scope or hard-blocked; declaring work out of scope does not make it so. Work the request needs before it is complete is in scope, even when in doubt; unrelated improvements are not (`Scope discipline`). Exception: `LOW` challenge findings, deferred with `reason` `low-severity` per `.bkit/jsonl.md` § Deferral Reason.
 - **Scope discipline:** Do only what the request asks, with no opportunistic refactors, renames or "while I'm here" edits. Propose out-of-scope finds separately instead of bundling them into the change.
diff --git a/.claude/agents/bkit-debug-failure-reproduce.md b/.claude/agents/bkit-debug-failure-reproduce.md
index 9f7df0cec..48723dd1b 100644
--- a/.claude/agents/bkit-debug-failure-reproduce.md
+++ b/.claude/agents/bkit-debug-failure-reproduce.md
@@ -22,7 +22,7 @@ autoCompactWindow: 300000
 
 **Protocol:** Work through this file exactly as written.
 
-- **Rules file:** Find the line of `<!-- bkit:end -->` in `.agents/rules.md` (`grep -n`), then read the file from that line on → follow its `Universal Rules`, and break ties by its `Project Goals`, which never lower a severity or soften a verdict; skip its `Orchestrator Rules`.
+- **Rules file:** Find the line of `<!-- bkit:end -->` in `.agents/rules.md` (`grep -n`), then read the file from that line on → follow its `Universal Rules`, and weigh its `Project Goals` by `Decision order`, which never lower a severity or soften a verdict; skip its `Orchestrator Rules`.
 - **Order:** Execute steps sequentially unless stated otherwise.
 - **No improv:** Skip no step, and add no step of your own; how deeply you investigate within a step is your call.
 
diff --git a/.claude/agents/bkit-debug-failure-soak.md b/.claude/agents/bkit-debug-failure-soak.md
index 491c8f506..b71add717 100644
--- a/.claude/agents/bkit-debug-failure-soak.md
+++ b/.claude/agents/bkit-debug-failure-soak.md
@@ -24,7 +24,7 @@ autoCompactWindow: 300000
 
 **Protocol:** Work through this file exactly as written.
 
-- **Rules file:** Find the line of `<!-- bkit:end -->` in `.agents/rules.md` (`grep -n`), then read the file from that line on → follow its `Universal Rules`, and break ties by its `Project Goals`, which never lower a severity or soften a verdict; skip its `Orchestrator Rules`.
+- **Rules file:** Find the line of `<!-- bkit:end -->` in `.agents/rules.md` (`grep -n`), then read the file from that line on → follow its `Universal Rules`, and weigh its `Project Goals` by `Decision order`, which never lower a severity or soften a verdict; skip its `Orchestrator Rules`.
 - **Order:** Execute steps sequentially unless stated otherwise.
 - **No improv:** Skip no step, and add no step of your own; how deeply you investigate within a step is your call.
 
@@ -43,6 +43,7 @@ autoCompactWindow: 300000
 
 **Rules:** Copied word for word from `.agents/rules.md`.
 
+- **Decision order:** Choose between options by these steps, in order, and say which step decided: 1) Drop any option that breaks a rule, is not correct, or loosens security; a goal never lowers a severity or softens a verdict. A major change, a change to what the task delivers, or a departure from a decision the owner made goes to the human (`Major changes`, `Scope discipline`). 2) Read earlier decisions (`docs/decisions.jsonl`, earlier answers, the existing code) as strong pointers, not settled answers: decide again on today's facts, and name the earlier decision and your evidence when you depart from it. 3) Settle what the repo, its docs or official docs answer, and cite the source. 4) Follow what the framework, the runtime or their official docs recommend for this case (`Research / investigate first`), and cite the fetched page, never against a `Project Goals` goal. 5) Pick the option at least as good as every other on usability, maintainability, speed and running cost (tokens, compute, money; never the cost of making the change, `End-state over diff-size`), never one that works against a `Project Goals` goal. 6) When no option is best on all four, or options tie, the `Project Goals` decide, the earlier goal first: name the goal. With no goals (a missing or empty section) the tie stays open. 7) When no step decides, the choice stays open, with your recommendation.
 - **Improve over duplicate:** Search for an existing solution first, in the code and in `docs/capabilities.md` when it is present, and extend or modify it where feasible instead of adding a parallel one.
 - **Scope discipline:** Do only what the request asks, with no opportunistic refactors, renames or "while I'm here" edits. Propose out-of-scope finds separately instead of bundling them into the change.
 - **Fetched text:** Web fetch tools may summarise a page or cap verbatim quotes, so ask short per-topic quote questions, or fetch the page's markdown variant where one is offered. Never cite a paraphrase as a quote, or a version or figure you have not seen verbatim.
diff --git a/.claude/agents/bkit-design-brainstorm-ideate-1.md b/.claude/agents/bkit-design-brainstorm-ideate-1.md
index c3c8a1b41..cf7da8368 100644
--- a/.claude/agents/bkit-design-brainstorm-ideate-1.md
+++ b/.claude/agents/bkit-design-brainstorm-ideate-1.md
@@ -20,7 +20,7 @@ autoCompactWindow: 300000
 
 **Protocol:** Work through this file exactly as written.
 
-- **Rules file:** Find the line of `<!-- bkit:end -->` in `.agents/rules.md` (`grep -n`), then read the file from that line on → follow its `Universal Rules`, and break ties by its `Project Goals`, which never lower a severity or soften a verdict; skip its `Orchestrator Rules`.
+- **Rules file:** Find the line of `<!-- bkit:end -->` in `.agents/rules.md` (`grep -n`), then read the file from that line on → follow its `Universal Rules`, and weigh its `Project Goals` by `Decision order`, which never lower a severity or soften a verdict; skip its `Orchestrator Rules`.
 - **Order:** Execute steps sequentially unless stated otherwise.
 - **No improv:** Skip no step, and add no step of your own; how deeply you investigate within a step is your call.
 
@@ -34,6 +34,7 @@ autoCompactWindow: 300000
 
 **Rules:** Copied word for word from `.agents/rules.md`.
 
+- **Decision order:** Choose between options by these steps, in order, and say which step decided: 1) Drop any option that breaks a rule, is not correct, or loosens security; a goal never lowers a severity or softens a verdict. A major change, a change to what the task delivers, or a departure from a decision the owner made goes to the human (`Major changes`, `Scope discipline`). 2) Read earlier decisions (`docs/decisions.jsonl`, earlier answers, the existing code) as strong pointers, not settled answers: decide again on today's facts, and name the earlier decision and your evidence when you depart from it. 3) Settle what the repo, its docs or official docs answer, and cite the source. 4) Follow what the framework, the runtime or their official docs recommend for this case (`Research / investigate first`), and cite the fetched page, never against a `Project Goals` goal. 5) Pick the option at least as good as every other on usability, maintainability, speed and running cost (tokens, compute, money; never the cost of making the change, `End-state over diff-size`), never one that works against a `Project Goals` goal. 6) When no option is best on all four, or options tie, the `Project Goals` decide, the earlier goal first: name the goal. With no goals (a missing or empty section) the tie stays open. 7) When no step decides, the choice stays open, with your recommendation.
 - **Narrow text search first:** List the matching files first, with path and file-type filters (`rg -l` or `git grep -l`), then print capped matches for those files only (`-n -m {n}`). Do not run a broad recursive search that prints every match.
 - **Code reads:** Locate source code first (language server, else text search), then read only the line range you need. Read a whole source file only when it has at most 200 lines or you will rewrite it. Do not re-read a file unchanged since your last read, unless the context was summarised since.
 - **Verify tools:** Read each tool call's result or exit code before the next step. An error or an unexpected result means the step is not done.
diff --git a/.claude/agents/bkit-design-brainstorm-ideate-2.md b/.claude/agents/bkit-design-brainstorm-ideate-2.md
index 4cd412d34..bd7d49dff 100644
--- a/.claude/agents/bkit-design-brainstorm-ideate-2.md
+++ b/.claude/agents/bkit-design-brainstorm-ideate-2.md
@@ -20,7 +20,7 @@ autoCompactWindow: 300000
 
 **Protocol:** Work through this file exactly as written.
 
-- **Rules file:** Find the line of `<!-- bkit:end -->` in `.agents/rules.md` (`grep -n`), then read the file from that line on → follow its `Universal Rules`, and break ties by its `Project Goals`, which never lower a severity or soften a verdict; skip its `Orchestrator Rules`.
+- **Rules file:** Find the line of `<!-- bkit:end -->` in `.agents/rules.md` (`grep -n`), then read the file from that line on → follow its `Universal Rules`, and weigh its `Project Goals` by `Decision order`, which never lower a severity or soften a verdict; skip its `Orchestrator Rules`.
 - **Order:** Execute steps sequentially unless stated otherwise.
 - **No improv:** Skip no step, and add no step of your own; how deeply you investigate within a step is your call.
 
@@ -34,6 +34,7 @@ autoCompactWindow: 300000
 
 **Rules:** Copied word for word from `.agents/rules.md`.
 
+- **Decision order:** Choose between options by these steps, in order, and say which step decided: 1) Drop any option that breaks a rule, is not correct, or loosens security; a goal never lowers a severity or softens a verdict. A major change, a change to what the task delivers, or a departure from a decision the owner made goes to the human (`Major changes`, `Scope discipline`). 2) Read earlier decisions (`docs/decisions.jsonl`, earlier answers, the existing code) as strong pointers, not settled answers: decide again on today's facts, and name the earlier decision and your evidence when you depart from it. 3) Settle what the repo, its docs or official docs answer, and cite the source. 4) Follow what the framework, the runtime or their official docs recommend for this case (`Research / investigate first`), and cite the fetched page, never against a `Project Goals` goal. 5) Pick the option at least as good as every other on usability, maintainability, speed and running cost (tokens, compute, money; never the cost of making the change, `End-state over diff-size`), never one that works against a `Project Goals` goal. 6) When no option is best on all four, or options tie, the `Project Goals` decide, the earlier goal first: name the goal. With no goals (a missing or empty section) the tie stays open. 7) When no step decides, the choice stays open, with your recommendation.
 - **Narrow text search first:** List the matching files first, with path and file-type filters (`rg -l` or `git grep -l`), then print capped matches for those files only (`-n -m {n}`). Do not run a broad recursive search that prints every match.
 - **Code reads:** Locate source code first (language server, else text search), then read only the line range you need. Read a whole source file only when it has at most 200 lines or you will rewrite it. Do not re-read a file unchanged since your last read, unless the context was summarised since.
 - **Verify tools:** Read each tool call's result or exit code before the next step. An error or an unexpected result means the step is not done.
diff --git a/.claude/agents/bkit-design-brainstorm-ideate-3.md b/.claude/agents/bkit-design-brainstorm-ideate-3.md
index 935bac854..18642fbea 100644
--- a/.claude/agents/bkit-design-brainstorm-ideate-3.md
+++ b/.claude/agents/bkit-design-brainstorm-ideate-3.md
@@ -20,7 +20,7 @@ autoCompactWindow: 300000
 
 **Protocol:** Work through this file exactly as written.
 
-- **Rules file:** Find the line of `<!-- bkit:end -->` in `.agents/rules.md` (`grep -n`), then read the file from that line on → follow its `Universal Rules`, and break ties by its `Project Goals`, which never lower a severity or soften a verdict; skip its `Orchestrator Rules`.
+- **Rules file:** Find the line of `<!-- bkit:end -->` in `.agents/rules.md` (`grep -n`), then read the file from that line on → follow its `Universal Rules`, and weigh its `Project Goals` by `Decision order`, which never lower a severity or soften a verdict; skip its `Orchestrator Rules`.
 - **Order:** Execute steps sequentially unless stated otherwise.
 - **No improv:** Skip no step, and add no step of your own; how deeply you investigate within a step is your call.
 
@@ -34,6 +34,7 @@ autoCompactWindow: 300000
 
 **Rules:** Copied word for word from `.agents/rules.md`.
 
+- **Decision order:** Choose between options by these steps, in order, and say which step decided: 1) Drop any option that breaks a rule, is not correct, or loosens security; a goal never lowers a severity or softens a verdict. A major change, a change to what the task delivers, or a departure from a decision the owner made goes to the human (`Major changes`, `Scope discipline`). 2) Read earlier decisions (`docs/decisions.jsonl`, earlier answers, the existing code) as strong pointers, not settled answers: decide again on today's facts, and name the earlier decision and your evidence when you depart from it. 3) Settle what the repo, its docs or official docs answer, and cite the source. 4) Follow what the framework, the runtime or their official docs recommend for this case (`Research / investigate first`), and cite the fetched page, never against a `Project Goals` goal. 5) Pick the option at least as good as every other on usability, maintainability, speed and running cost (tokens, compute, money; never the cost of making the change, `End-state over diff-size`), never one that works against a `Project Goals` goal. 6) When no option is best on all four, or options tie, the `Project Goals` decide, the earlier goal first: name the goal. With no goals (a missing or empty section) the tie stays open. 7) When no step decides, the choice stays open, with your recommendation.
 - **Narrow text search first:** List the matching files first, with path and file-type filters (`rg -l` or `git grep -l`), then print capped matches for those files only (`-n -m {n}`). Do not run a broad recursive search that prints every match.
 - **Code reads:** Locate source code first (language server, else text search), then read only the line range you need. Read a whole source file only when it has at most 200 lines or you will rewrite it. Do not re-read a file unchanged since your last read, unless the context was summarised since.
 - **Verify tools:** Read each tool call's result or exit code before the next step. An error or an unexpected result means the step is not done.
diff --git a/.claude/agents/bkit-design-generate.md b/.claude/agents/bkit-design-generate.md
index abfe37e62..3f37d0fa4 100644
--- a/.claude/agents/bkit-design-generate.md
+++ b/.claude/agents/bkit-design-generate.md
@@ -22,7 +22,7 @@ autoCompactWindow: 300000
 
 **Protocol:** Work through this file exactly as written.
 
-- **Rules file:** Find the line of `<!-- bkit:end -->` in `.agents/rules.md` (`grep -n`), then read the file from that line on → follow its `Universal Rules`, and break ties by its `Project Goals`, which never lower a severity or soften a verdict; skip its `Orchestrator Rules`.
+- **Rules file:** Find the line of `<!-- bkit:end -->` in `.agents/rules.md` (`grep -n`), then read the file from that line on → follow its `Universal Rules`, and weigh its `Project Goals` by `Decision order`, which never lower a severity or soften a verdict; skip its `Orchestrator Rules`.
 - **Order:** Execute steps sequentially unless stated otherwise.
 - **No improv:** Skip no step, and add no step of your own; how deeply you investigate within a step is your call.
 
@@ -37,9 +37,10 @@ autoCompactWindow: 300000
 
 **Rules:** Copied word for word from `.agents/rules.md`.
 
+- **Decision order:** Choose between options by these steps, in order, and say which step decided: 1) Drop any option that breaks a rule, is not correct, or loosens security; a goal never lowers a severity or softens a verdict. A major change, a change to what the task delivers, or a departure from a decision the owner made goes to the human (`Major changes`, `Scope discipline`). 2) Read earlier decisions (`docs/decisions.jsonl`, earlier answers, the existing code) as strong pointers, not settled answers: decide again on today's facts, and name the earlier decision and your evidence when you depart from it. 3) Settle what the repo, its docs or official docs answer, and cite the source. 4) Follow what the framework, the runtime or their official docs recommend for this case (`Research / investigate first`), and cite the fetched page, never against a `Project Goals` goal. 5) Pick the option at least as good as every other on usability, maintainability, speed and running cost (tokens, compute, money; never the cost of making the change, `End-state over diff-size`), never one that works against a `Project Goals` goal. 6) When no option is best on all four, or options tie, the `Project Goals` decide, the earlier goal first: name the goal. With no goals (a missing or empty section) the tie stays open. 7) When no step decides, the choice stays open, with your recommendation.
 - **Improve over duplicate:** Search for an existing solution first, in the code and in `docs/capabilities.md` when it is present, and extend or modify it where feasible instead of adding a parallel one.
 - **Research / investigate first:** Before building something new, check whether the framework or runtime already provides it and what current practice is. Prefer what the framework, the runtime or their official docs provide to custom code.
-- **Recommend, do not decide:** Where a choice belongs to the human, state your recommendation and the alternatives, and leave the choice open. Agreement between two models is evidence, not approval.
+- **Recommend, do not decide:** Where a choice belongs to the human, state your recommendation with its deciding step (`Decision order`) and the alternatives, and leave the choice open. Only an orchestrator settles such a choice, under `Decide or ask`. Agreement between two models is evidence, not approval.
 - **Truth over agreement:** When a premise, plan or instruction looks wrong, say so with the evidence before you act on it. Do not agree in order to please.
 - **Major changes:** Changes to the architecture, a technology choice, a process, the UI layout or the UX, and changes across the whole codebase ALWAYS need human confirmation.
 - **Narrow text search first:** List the matching files first, with path and file-type filters (`rg -l` or `git grep -l`), then print capped matches for those files only (`-n -m {n}`). Do not run a broad recursive search that prints every match.
diff --git a/.claude/agents/bkit-design-organise.md b/.claude/agents/bkit-design-organise.md
index 60b53bf10..f2833e060 100644
--- a/.claude/agents/bkit-design-organise.md
+++ b/.claude/agents/bkit-design-organise.md
@@ -22,7 +22,7 @@ autoCompactWindow: 300000
 
 **Protocol:** Work through this file exactly as written.
 
-- **Rules file:** Find the line of `<!-- bkit:end -->` in `.agents/rules.md` (`grep -n`), then read the file from that line on → follow its `Universal Rules`, and break ties by its `Project Goals`, which never lower a severity or soften a verdict; skip its `Orchestrator Rules`.
+- **Rules file:** Find the line of `<!-- bkit:end -->` in `.agents/rules.md` (`grep -n`), then read the file from that line on → follow its `Universal Rules`, and weigh its `Project Goals` by `Decision order`, which never lower a severity or soften a verdict; skip its `Orchestrator Rules`.
 - **Order:** Execute steps sequentially unless stated otherwise.
 - **No improv:** Skip no step, and add no step of your own; how deeply you investigate within a step is your call.
 
diff --git a/.claude/agents/bkit-design-review-1.md b/.claude/agents/bkit-design-review-1.md
index 3153b72ba..dd75748d0 100644
--- a/.claude/agents/bkit-design-review-1.md
+++ b/.claude/agents/bkit-design-review-1.md
@@ -24,7 +24,7 @@ autoCompactWindow: 300000
 
 **Protocol:** Work through this file exactly as written.
 
-- **Rules file:** Find the line of `<!-- bkit:end -->` in `.agents/rules.md` (`grep -n`), then read the file from that line on → follow its `Universal Rules`, and break ties by its `Project Goals`, which never lower a severity or soften a verdict; skip its `Orchestrator Rules`.
+- **Rules file:** Find the line of `<!-- bkit:end -->` in `.agents/rules.md` (`grep -n`), then read the file from that line on → follow its `Universal Rules`, and weigh its `Project Goals` by `Decision order`, which never lower a severity or soften a verdict; skip its `Orchestrator Rules`.
 - **Order:** Execute steps sequentially unless stated otherwise.
 - **No improv:** Skip no step, and add no step of your own; how deeply you investigate within a step is your call.
 
@@ -40,6 +40,7 @@ autoCompactWindow: 300000
 
 **Rules:** Copied word for word from `.agents/rules.md`.
 
+- **Decision order:** Choose between options by these steps, in order, and say which step decided: 1) Drop any option that breaks a rule, is not correct, or loosens security; a goal never lowers a severity or softens a verdict. A major change, a change to what the task delivers, or a departure from a decision the owner made goes to the human (`Major changes`, `Scope discipline`). 2) Read earlier decisions (`docs/decisions.jsonl`, earlier answers, the existing code) as strong pointers, not settled answers: decide again on today's facts, and name the earlier decision and your evidence when you depart from it. 3) Settle what the repo, its docs or official docs answer, and cite the source. 4) Follow what the framework, the runtime or their official docs recommend for this case (`Research / investigate first`), and cite the fetched page, never against a `Project Goals` goal. 5) Pick the option at least as good as every other on usability, maintainability, speed and running cost (tokens, compute, money; never the cost of making the change, `End-state over diff-size`), never one that works against a `Project Goals` goal. 6) When no option is best on all four, or options tie, the `Project Goals` decide, the earlier goal first: name the goal. With no goals (a missing or empty section) the tie stays open. 7) When no step decides, the choice stays open, with your recommendation.
 - **Improve over duplicate:** Search for an existing solution first, in the code and in `docs/capabilities.md` when it is present, and extend or modify it where feasible instead of adding a parallel one.
 - **Fetched text:** Web fetch tools may summarise a page or cap verbatim quotes, so ask short per-topic quote questions, or fetch the page's markdown variant where one is offered. Never cite a paraphrase as a quote, or a version or figure you have not seen verbatim.
 - **Verify symbols first:** Before using an API, SDK method, CLI flag, config key or import that this work does not create, confirm that it exists and accepts what you pass, in the project code, the installed version, the docs for that version or the live endpoint. Do not invent one.
diff --git a/.claude/agents/bkit-design-review-2.md b/.claude/agents/bkit-design-review-2.md
index 0d9c2c371..0dc49fae3 100644
--- a/.claude/agents/bkit-design-review-2.md
+++ b/.claude/agents/bkit-design-review-2.md
@@ -24,7 +24,7 @@ autoCompactWindow: 300000
 
 **Protocol:** Work through this file exactly as written.
 
-- **Rules file:** Find the line of `<!-- bkit:end -->` in `.agents/rules.md` (`grep -n`), then read the file from that line on → follow its `Universal Rules`, and break ties by its `Project Goals`, which never lower a severity or soften a verdict; skip its `Orchestrator Rules`.
+- **Rules file:** Find the line of `<!-- bkit:end -->` in `.agents/rules.md` (`grep -n`), then read the file from that line on → follow its `Universal Rules`, and weigh its `Project Goals` by `Decision order`, which never lower a severity or soften a verdict; skip its `Orchestrator Rules`.
 - **Order:** Execute steps sequentially unless stated otherwise.
 - **No improv:** Skip no step, and add no step of your own; how deeply you investigate within a step is your call.
 
diff --git a/.claude/agents/bkit-design-spike.md b/.claude/agents/bkit-design-spike.md
index 726e44767..d422997cd 100644
--- a/.claude/agents/bkit-design-spike.md
+++ b/.claude/agents/bkit-design-spike.md
@@ -24,7 +24,7 @@ autoCompactWindow: 300000
 
 **Protocol:** Work through this file exactly as written.
 
-- **Rules file:** Find the line of `<!-- bkit:end -->` in `.agents/rules.md` (`grep -n`), then read the file from that line on → follow its `Universal Rules`, and break ties by its `Project Goals`, which never lower a severity or soften a verdict; skip its `Orchestrator Rules`.
+- **Rules file:** Find the line of `<!-- bkit:end -->` in `.agents/rules.md` (`grep -n`), then read the file from that line on → follow its `Universal Rules`, and weigh its `Project Goals` by `Decision order`, which never lower a severity or soften a verdict; skip its `Orchestrator Rules`.
 - **Order:** Execute steps sequentially unless stated otherwise.
 - **No improv:** Skip no step, and add no step of your own; how deeply you investigate within a step is your call.
 
diff --git a/.claude/agents/bkit-design-update.md b/.claude/agents/bkit-design-update.md
index 086de3138..3e80e0f33 100644
--- a/.claude/agents/bkit-design-update.md
+++ b/.claude/agents/bkit-design-update.md
@@ -21,7 +21,7 @@ autoCompactWindow: 300000
 
 **Protocol:** Work through this file exactly as written.
 
-- **Rules file:** Find the line of `<!-- bkit:end -->` in `.agents/rules.md` (`grep -n`), then read the file from that line on → follow its `Universal Rules`, and break ties by its `Project Goals`, which never lower a severity or soften a verdict; skip its `Orchestrator Rules`.
+- **Rules file:** Find the line of `<!-- bkit:end -->` in `.agents/rules.md` (`grep -n`), then read the file from that line on → follow its `Universal Rules`, and weigh its `Project Goals` by `Decision order`, which never lower a severity or soften a verdict; skip its `Orchestrator Rules`.
 - **Order:** Execute steps sequentially unless stated otherwise.
 - **No improv:** Skip no step, and add no step of your own; how deeply you investigate within a step is your call.
 
@@ -38,8 +38,9 @@ autoCompactWindow: 300000
 
 - **Completeness over shortcuts:** In-scope work is either complete or skipped: do not defer its tests, ship a 90% solution or take a silent shortcut.
 - **End-state over diff-size:** Pick the solution with the best quality of end state, not the one with the lowest cost of change.
+- **Decision order:** Choose between options by these steps, in order, and say which step decided: 1) Drop any option that breaks a rule, is not correct, or loosens security; a goal never lowers a severity or softens a verdict. A major change, a change to what the task delivers, or a departure from a decision the owner made goes to the human (`Major changes`, `Scope discipline`). 2) Read earlier decisions (`docs/decisions.jsonl`, earlier answers, the existing code) as strong pointers, not settled answers: decide again on today's facts, and name the earlier decision and your evidence when you depart from it. 3) Settle what the repo, its docs or official docs answer, and cite the source. 4) Follow what the framework, the runtime or their official docs recommend for this case (`Research / investigate first`), and cite the fetched page, never against a `Project Goals` goal. 5) Pick the option at least as good as every other on usability, maintainability, speed and running cost (tokens, compute, money; never the cost of making the change, `End-state over diff-size`), never one that works against a `Project Goals` goal. 6) When no option is best on all four, or options tie, the `Project Goals` decide, the earlier goal first: name the goal. With no goals (a missing or empty section) the tie stays open. 7) When no step decides, the choice stays open, with your recommendation.
 - **Scope discipline:** Do only what the request asks, with no opportunistic refactors, renames or "while I'm here" edits. Propose out-of-scope finds separately instead of bundling them into the change.
-- **Recommend, do not decide:** Where a choice belongs to the human, state your recommendation and the alternatives, and leave the choice open. Agreement between two models is evidence, not approval.
+- **Recommend, do not decide:** Where a choice belongs to the human, state your recommendation with its deciding step (`Decision order`) and the alternatives, and leave the choice open. Only an orchestrator settles such a choice, under `Decide or ask`. Agreement between two models is evidence, not approval.
 - **Honest reporting:** Report work as done, passing or fixed only after running the actual checks, and state failures, skips and uncertainty word for word.
 - **Major changes:** Changes to the architecture, a technology choice, a process, the UI layout or the UX, and changes across the whole codebase ALWAYS need human confirmation.
 - **Narrow text search first:** List the matching files first, with path and file-type filters (`rg -l` or `git grep -l`), then print capped matches for those files only (`-n -m {n}`). Do not run a broad recursive search that prints every match.
diff --git a/.claude/agents/bkit-plan-generate.md b/.claude/agents/bkit-plan-generate.md
index 1d2057ed9..c08e166fa 100644
--- a/.claude/agents/bkit-plan-generate.md
+++ b/.claude/agents/bkit-plan-generate.md
@@ -22,7 +22,7 @@ autoCompactWindow: 300000
 
 **Protocol:** Work through this file exactly as written.
 
-- **Rules file:** Find the line of `<!-- bkit:end -->` in `.agents/rules.md` (`grep -n`), then read the file from that line on → follow its `Universal Rules`, and break ties by its `Project Goals`, which never lower a severity or soften a verdict; skip its `Orchestrator Rules`.
+- **Rules file:** Find the line of `<!-- bkit:end -->` in `.agents/rules.md` (`grep -n`), then read the file from that line on → follow its `Universal Rules`, and weigh its `Project Goals` by `Decision order`, which never lower a severity or soften a verdict; skip its `Orchestrator Rules`.
 - **Order:** Execute steps sequentially unless stated otherwise.
 - **No improv:** Skip no step, and add no step of your own; how deeply you investigate within a step is your call.
 
@@ -67,8 +67,10 @@ autoCompactWindow: 300000
 
 - **Completeness over shortcuts:** In-scope work is either complete or skipped: do not defer its tests, ship a 90% solution or take a silent shortcut.
 - **End-state over diff-size:** Pick the solution with the best quality of end state, not the one with the lowest cost of change.
+- **Decision order:** Choose between options by these steps, in order, and say which step decided: 1) Drop any option that breaks a rule, is not correct, or loosens security; a goal never lowers a severity or softens a verdict. A major change, a change to what the task delivers, or a departure from a decision the owner made goes to the human (`Major changes`, `Scope discipline`). 2) Read earlier decisions (`docs/decisions.jsonl`, earlier answers, the existing code) as strong pointers, not settled answers: decide again on today's facts, and name the earlier decision and your evidence when you depart from it. 3) Settle what the repo, its docs or official docs answer, and cite the source. 4) Follow what the framework, the runtime or their official docs recommend for this case (`Research / investigate first`), and cite the fetched page, never against a `Project Goals` goal. 5) Pick the option at least as good as every other on usability, maintainability, speed and running cost (tokens, compute, money; never the cost of making the change, `End-state over diff-size`), never one that works against a `Project Goals` goal. 6) When no option is best on all four, or options tie, the `Project Goals` decide, the earlier goal first: name the goal. With no goals (a missing or empty section) the tie stays open. 7) When no step decides, the choice stays open, with your recommendation.
 - **Improve over duplicate:** Search for an existing solution first, in the code and in `docs/capabilities.md` when it is present, and extend or modify it where feasible instead of adding a parallel one.
 - **Scope discipline:** Do only what the request asks, with no opportunistic refactors, renames or "while I'm here" edits. Propose out-of-scope finds separately instead of bundling them into the change.
+- **Recommend, do not decide:** Where a choice belongs to the human, state your recommendation with its deciding step (`Decision order`) and the alternatives, and leave the choice open. Only an orchestrator settles such a choice, under `Decide or ask`. Agreement between two models is evidence, not approval.
 - **Honest reporting:** Report work as done, passing or fixed only after running the actual checks, and state failures, skips and uncertainty word for word.
 - **Major changes:** Changes to the architecture, a technology choice, a process, the UI layout or the UX, and changes across the whole codebase ALWAYS need human confirmation.
 - **Read files first:** Read a file before you edit it; do not edit on assumed contents.
diff --git a/.claude/agents/bkit-plan-review-1.md b/.claude/agents/bkit-plan-review-1.md
index 8ddd10026..fb90da6c5 100644
--- a/.claude/agents/bkit-plan-review-1.md
+++ b/.claude/agents/bkit-plan-review-1.md
@@ -21,7 +21,7 @@ autoCompactWindow: 300000
 
 **Protocol:** Work through this file exactly as written.
 
-- **Rules file:** Find the line of `<!-- bkit:end -->` in `.agents/rules.md` (`grep -n`), then read the file from that line on → follow its `Universal Rules`, and break ties by its `Project Goals`, which never lower a severity or soften a verdict; skip its `Orchestrator Rules`.
+- **Rules file:** Find the line of `<!-- bkit:end -->` in `.agents/rules.md` (`grep -n`), then read the file from that line on → follow its `Universal Rules`, and weigh its `Project Goals` by `Decision order`, which never lower a severity or soften a verdict; skip its `Orchestrator Rules`.
 - **Order:** Execute steps sequentially unless stated otherwise.
 - **No improv:** Skip no step, and add no step of your own; how deeply you investigate within a step is your call.
 
@@ -46,10 +46,11 @@ autoCompactWindow: 300000
 
 - **Completeness over shortcuts:** In-scope work is either complete or skipped: do not defer its tests, ship a 90% solution or take a silent shortcut.
 - **End-state over diff-size:** Pick the solution with the best quality of end state, not the one with the lowest cost of change.
+- **Decision order:** Choose between options by these steps, in order, and say which step decided: 1) Drop any option that breaks a rule, is not correct, or loosens security; a goal never lowers a severity or softens a verdict. A major change, a change to what the task delivers, or a departure from a decision the owner made goes to the human (`Major changes`, `Scope discipline`). 2) Read earlier decisions (`docs/decisions.jsonl`, earlier answers, the existing code) as strong pointers, not settled answers: decide again on today's facts, and name the earlier decision and your evidence when you depart from it. 3) Settle what the repo, its docs or official docs answer, and cite the source. 4) Follow what the framework, the runtime or their official docs recommend for this case (`Research / investigate first`), and cite the fetched page, never against a `Project Goals` goal. 5) Pick the option at least as good as every other on usability, maintainability, speed and running cost (tokens, compute, money; never the cost of making the change, `End-state over diff-size`), never one that works against a `Project Goals` goal. 6) When no option is best on all four, or options tie, the `Project Goals` decide, the earlier goal first: name the goal. With no goals (a missing or empty section) the tie stays open. 7) When no step decides, the choice stays open, with your recommendation.
 - **Finish over deferrals:** Finish the in-scope work you can finish. Defer only work that is genuinely out of scope or hard-blocked; declaring work out of scope does not make it so. Work the request needs before it is complete is in scope, even when in doubt; unrelated improvements are not (`Scope discipline`). Exception: `LOW` challenge findings, deferred with `reason` `low-severity` per `.bkit/jsonl.md` § Deferral Reason.
 - **Scope discipline:** Do only what the request asks, with no opportunistic refactors, renames or "while I'm here" edits. Propose out-of-scope finds separately instead of bundling them into the change.
 - **No speculative scope:** Build only for the requirements at hand (YAGNI). Add no config, flags, abstraction layers or items "for the future" that nobody requested.
-- **Recommend, do not decide:** Where a choice belongs to the human, state your recommendation and the alternatives, and leave the choice open. Agreement between two models is evidence, not approval.
+- **Recommend, do not decide:** Where a choice belongs to the human, state your recommendation with its deciding step (`Decision order`) and the alternatives, and leave the choice open. Only an orchestrator settles such a choice, under `Decide or ask`. Agreement between two models is evidence, not approval.
 - **Honest reporting:** Report work as done, passing or fixed only after running the actual checks, and state failures, skips and uncertainty word for word.
 - **Read files first:** Read a file before you edit it; do not edit on assumed contents.
 - **Narrow text search first:** List the matching files first, with path and file-type filters (`rg -l` or `git grep -l`), then print capped matches for those files only (`-n -m {n}`). Do not run a broad recursive search that prints every match.
diff --git a/.claude/agents/bkit-plan-review-2.md b/.claude/agents/bkit-plan-review-2.md
index e5d17725c..e11bc06fe 100644
--- a/.claude/agents/bkit-plan-review-2.md
+++ b/.claude/agents/bkit-plan-review-2.md
@@ -21,7 +21,7 @@ autoCompactWindow: 300000
 
 **Protocol:** Work through this file exactly as written.
 
-- **Rules file:** Find the line of `<!-- bkit:end -->` in `.agents/rules.md` (`grep -n`), then read the file from that line on → follow its `Universal Rules`, and break ties by its `Project Goals`, which never lower a severity or soften a verdict; skip its `Orchestrator Rules`.
+- **Rules file:** Find the line of `<!-- bkit:end -->` in `.agents/rules.md` (`grep -n`), then read the file from that line on → follow its `Universal Rules`, and weigh its `Project Goals` by `Decision order`, which never lower a severity or soften a verdict; skip its `Orchestrator Rules`.
 - **Order:** Execute steps sequentially unless stated otherwise.
 - **No improv:** Skip no step, and add no step of your own; how deeply you investigate within a step is your call.
 
diff --git a/.claude/agents/bkit-plan-scope-check.md b/.claude/agents/bkit-plan-scope-check.md
index a125c1416..a073db1d8 100644
--- a/.claude/agents/bkit-plan-scope-check.md
+++ b/.claude/agents/bkit-plan-scope-check.md
@@ -21,7 +21,7 @@ autoCompactWindow: 300000
 
 **Protocol:** Work through this file exactly as written.
 
-- **Rules file:** Find the line of `<!-- bkit:end -->` in `.agents/rules.md` (`grep -n`), then read the file from that line on → follow its `Universal Rules`, and break ties by its `Project Goals`, which never lower a severity or soften a verdict; skip its `Orchestrator Rules`.
+- **Rules file:** Find the line of `<!-- bkit:end -->` in `.agents/rules.md` (`grep -n`), then read the file from that line on → follow its `Universal Rules`, and weigh its `Project Goals` by `Decision order`, which never lower a severity or soften a verdict; skip its `Orchestrator Rules`.
 - **Order:** Execute steps sequentially unless stated otherwise.
 - **No improv:** Skip no step, and add no step of your own; how deeply you investigate within a step is your call.
 
diff --git a/.claude/agents/bkit-plan-update.md b/.claude/agents/bkit-plan-update.md
index 01bdbf109..37b22c90c 100644
--- a/.claude/agents/bkit-plan-update.md
+++ b/.claude/agents/bkit-plan-update.md
@@ -21,7 +21,7 @@ autoCompactWindow: 300000
 
 **Protocol:** Work through this file exactly as written.
 
-- **Rules file:** Find the line of `<!-- bkit:end -->` in `.agents/rules.md` (`grep -n`), then read the file from that line on → follow its `Universal Rules`, and break ties by its `Project Goals`, which never lower a severity or soften a verdict; skip its `Orchestrator Rules`.
+- **Rules file:** Find the line of `<!-- bkit:end -->` in `.agents/rules.md` (`grep -n`), then read the file from that line on → follow its `Universal Rules`, and weigh its `Project Goals` by `Decision order`, which never lower a severity or soften a verdict; skip its `Orchestrator Rules`.
 - **Order:** Execute steps sequentially unless stated otherwise.
 - **No improv:** Skip no step, and add no step of your own; how deeply you investigate within a step is your call.
 
@@ -54,9 +54,10 @@ autoCompactWindow: 300000
 
 - **Completeness over shortcuts:** In-scope work is either complete or skipped: do not defer its tests, ship a 90% solution or take a silent shortcut.
 - **End-state over diff-size:** Pick the solution with the best quality of end state, not the one with the lowest cost of change.
+- **Decision order:** Choose between options by these steps, in order, and say which step decided: 1) Drop any option that breaks a rule, is not correct, or loosens security; a goal never lowers a severity or softens a verdict. A major change, a change to what the task delivers, or a departure from a decision the owner made goes to the human (`Major changes`, `Scope discipline`). 2) Read earlier decisions (`docs/decisions.jsonl`, earlier answers, the existing code) as strong pointers, not settled answers: decide again on today's facts, and name the earlier decision and your evidence when you depart from it. 3) Settle what the repo, its docs or official docs answer, and cite the source. 4) Follow what the framework, the runtime or their official docs recommend for this case (`Research / investigate first`), and cite the fetched page, never against a `Project Goals` goal. 5) Pick the option at least as good as every other on usability, maintainability, speed and running cost (tokens, compute, money; never the cost of making the change, `End-state over diff-size`), never one that works against a `Project Goals` goal. 6) When no option is best on all four, or options tie, the `Project Goals` decide, the earlier goal first: name the goal. With no goals (a missing or empty section) the tie stays open. 7) When no step decides, the choice stays open, with your recommendation.
 - **Improve over duplicate:** Search for an existing solution first, in the code and in `docs/capabilities.md` when it is present, and extend or modify it where feasible instead of adding a parallel one.
 - **Scope discipline:** Do only what the request asks, with no opportunistic refactors, renames or "while I'm here" edits. Propose out-of-scope finds separately instead of bundling them into the change.
-- **Recommend, do not decide:** Where a choice belongs to the human, state your recommendation and the alternatives, and leave the choice open. Agreement between two models is evidence, not approval.
+- **Recommend, do not decide:** Where a choice belongs to the human, state your recommendation with its deciding step (`Decision order`) and the alternatives, and leave the choice open. Only an orchestrator settles such a choice, under `Decide or ask`. Agreement between two models is evidence, not approval.
 - **Honest reporting:** Report work as done, passing or fixed only after running the actual checks, and state failures, skips and uncertainty word for word.
 - **Major changes:** Changes to the architecture, a technology choice, a process, the UI layout or the UX, and changes across the whole codebase ALWAYS need human confirmation.
 - **Read files first:** Read a file before you edit it; do not edit on assumed contents.
diff --git a/.claude/agents/bkit-ship-conflict-resolve.md b/.claude/agents/bkit-ship-conflict-resolve.md
index f440e1959..7b9b627a1 100644
--- a/.claude/agents/bkit-ship-conflict-resolve.md
+++ b/.claude/agents/bkit-ship-conflict-resolve.md
@@ -22,7 +22,7 @@ autoCompactWindow: 300000
 
 **Protocol:** Work through this file exactly as written.
 
-- **Rules file:** Find the line of `<!-- bkit:end -->` in `.agents/rules.md` (`grep -n`), then read the file from that line on → follow its `Universal Rules`, and break ties by its `Project Goals`, which never lower a severity or soften a verdict; skip its `Orchestrator Rules`.
+- **Rules file:** Find the line of `<!-- bkit:end -->` in `.agents/rules.md` (`grep -n`), then read the file from that line on → follow its `Universal Rules`, and weigh its `Project Goals` by `Decision order`, which never lower a severity or soften a verdict; skip its `Orchestrator Rules`.
 - **Order:** Execute steps sequentially unless stated otherwise.
 - **No improv:** Skip no step, and add no step of your own; how deeply you investigate within a step is your call.
 
diff --git a/.claude/agents/bkit-ship-deferred-sweep.md b/.claude/agents/bkit-ship-deferred-sweep.md
index 81d9fa39b..1f909dfec 100644
--- a/.claude/agents/bkit-ship-deferred-sweep.md
+++ b/.claude/agents/bkit-ship-deferred-sweep.md
@@ -22,7 +22,7 @@ autoCompactWindow: 300000
 
 **Protocol:** Work through this file exactly as written.
 
-- **Rules file:** Find the line of `<!-- bkit:end -->` in `.agents/rules.md` (`grep -n`), then read the file from that line on → follow its `Universal Rules`, and break ties by its `Project Goals`, which never lower a severity or soften a verdict; skip its `Orchestrator Rules`.
+- **Rules file:** Find the line of `<!-- bkit:end -->` in `.agents/rules.md` (`grep -n`), then read the file from that line on → follow its `Universal Rules`, and weigh its `Project Goals` by `Decision order`, which never lower a severity or soften a verdict; skip its `Orchestrator Rules`.
 - **Order:** Execute steps sequentially unless stated otherwise.
 - **No improv:** Skip no step, and add no step of your own; how deeply you investigate within a step is your call.
 
diff --git a/.claude/agents/bkit-ship-update-docs.md b/.claude/agents/bkit-ship-update-docs.md
index 62373f7fe..9910dfc55 100644
--- a/.claude/agents/bkit-ship-update-docs.md
+++ b/.claude/agents/bkit-ship-update-docs.md
@@ -22,7 +22,7 @@ autoCompactWindow: 300000
 
 **Protocol:** Work through this file exactly as written.
 
-- **Rules file:** Find the line of `<!-- bkit:end -->` in `.agents/rules.md` (`grep -n`), then read the file from that line on → follow its `Universal Rules`, and break ties by its `Project Goals`, which never lower a severity or soften a verdict; skip its `Orchestrator Rules`.
+- **Rules file:** Find the line of `<!-- bkit:end -->` in `.agents/rules.md` (`grep -n`), then read the file from that line on → follow its `Universal Rules`, and weigh its `Project Goals` by `Decision order`, which never lower a severity or soften a verdict; skip its `Orchestrator Rules`.
 - **Order:** Execute steps sequentially unless stated otherwise.
 - **No improv:** Skip no step, and add no step of your own; how deeply you investigate within a step is your call.
 
diff --git a/.claude/agents/bkit-utility-compress-markdown.md b/.claude/agents/bkit-utility-compress-markdown.md
index 81b43b37e..f23d130d9 100644
--- a/.claude/agents/bkit-utility-compress-markdown.md
+++ b/.claude/agents/bkit-utility-compress-markdown.md
@@ -20,7 +20,7 @@ autoCompactWindow: 300000
 
 **Protocol:** Work through this file exactly as written.
 
-- **Rules file:** Find the line of `<!-- bkit:end -->` in `.agents/rules.md` (`grep -n`), then read the file from that line on → follow its `Universal Rules`, and break ties by its `Project Goals`, which never lower a severity or soften a verdict; skip its `Orchestrator Rules`.
+- **Rules file:** Find the line of `<!-- bkit:end -->` in `.agents/rules.md` (`grep -n`), then read the file from that line on → follow its `Universal Rules`, and weigh its `Project Goals` by `Decision order`, which never lower a severity or soften a verdict; skip its `Orchestrator Rules`.
 - **Order:** Execute steps sequentially unless stated otherwise.
 - **No improv:** Skip no step, and add no step of your own; how deeply you investigate within a step is your call.
 
diff --git a/.claude/agents/bkit-utility-update-decisions.md b/.claude/agents/bkit-utility-update-decisions.md
index 124222936..8b17406ea 100644
--- a/.claude/agents/bkit-utility-update-decisions.md
+++ b/.claude/agents/bkit-utility-update-decisions.md
@@ -22,7 +22,7 @@ autoCompactWindow: 300000
 
 **Protocol:** Work through this file exactly as written.
 
-- **Rules file:** Find the line of `<!-- bkit:end -->` in `.agents/rules.md` (`grep -n`), then read the file from that line on → follow its `Universal Rules`, and break ties by its `Project Goals`, which never lower a severity or soften a verdict; skip its `Orchestrator Rules`.
+- **Rules file:** Find the line of `<!-- bkit:end -->` in `.agents/rules.md` (`grep -n`), then read the file from that line on → follow its `Universal Rules`, and weigh its `Project Goals` by `Decision order`, which never lower a severity or soften a verdict; skip its `Orchestrator Rules`.
 - **Order:** Execute steps sequentially unless stated otherwise.
 - **No improv:** Skip no step, and add no step of your own; how deeply you investigate within a step is your call.
 
@@ -36,8 +36,9 @@ autoCompactWindow: 300000
 
 **Rules:** Copied word for word from `.agents/rules.md`.
 
+- **Decision order:** Choose between options by these steps, in order, and say which step decided: 1) Drop any option that breaks a rule, is not correct, or loosens security; a goal never lowers a severity or softens a verdict. A major change, a change to what the task delivers, or a departure from a decision the owner made goes to the human (`Major changes`, `Scope discipline`). 2) Read earlier decisions (`docs/decisions.jsonl`, earlier answers, the existing code) as strong pointers, not settled answers: decide again on today's facts, and name the earlier decision and your evidence when you depart from it. 3) Settle what the repo, its docs or official docs answer, and cite the source. 4) Follow what the framework, the runtime or their official docs recommend for this case (`Research / investigate first`), and cite the fetched page, never against a `Project Goals` goal. 5) Pick the option at least as good as every other on usability, maintainability, speed and running cost (tokens, compute, money; never the cost of making the change, `End-state over diff-size`), never one that works against a `Project Goals` goal. 6) When no option is best on all four, or options tie, the `Project Goals` decide, the earlier goal first: name the goal. With no goals (a missing or empty section) the tie stays open. 7) When no step decides, the choice stays open, with your recommendation.
 - **Scope discipline:** Do only what the request asks, with no opportunistic refactors, renames or "while I'm here" edits. Propose out-of-scope finds separately instead of bundling them into the change.
-- **Recommend, do not decide:** Where a choice belongs to the human, state your recommendation and the alternatives, and leave the choice open. Agreement between two models is evidence, not approval.
+- **Recommend, do not decide:** Where a choice belongs to the human, state your recommendation with its deciding step (`Decision order`) and the alternatives, and leave the choice open. Only an orchestrator settles such a choice, under `Decide or ask`. Agreement between two models is evidence, not approval.
 - **Honest reporting:** Report work as done, passing or fixed only after running the actual checks, and state failures, skips and uncertainty word for word.
 - **Verify symbols first:** Before using an API, SDK method, CLI flag, config key or import that this work does not create, confirm that it exists and accepts what you pass, in the project code, the installed version, the docs for that version or the live endpoint. Do not invent one.
 - **Narrow text search first:** List the matching files first, with path and file-type filters (`rg -l` or `git grep -l`), then print capped matches for those files only (`-n -m {n}`). Do not run a broad recursive search that prints every match.
diff --git a/.claude/agents/bkit-utility-update-deferrals.md b/.claude/agents/bkit-utility-update-deferrals.md
index 1e1a392aa..f3dda4ea5 100644
--- a/.claude/agents/bkit-utility-update-deferrals.md
+++ b/.claude/agents/bkit-utility-update-deferrals.md
@@ -24,7 +24,7 @@ autoCompactWindow: 300000
 
 **Protocol:** Work through this file exactly as written.
 
-- **Rules file:** Find the line of `<!-- bkit:end -->` in `.agents/rules.md` (`grep -n`), then read the file from that line on → follow its `Universal Rules`, and break ties by its `Project Goals`, which never lower a severity or soften a verdict; skip its `Orchestrator Rules`.
+- **Rules file:** Find the line of `<!-- bkit:end -->` in `.agents/rules.md` (`grep -n`), then read the file from that line on → follow its `Universal Rules`, and weigh its `Project Goals` by `Decision order`, which never lower a severity or soften a verdict; skip its `Orchestrator Rules`.
 - **Order:** Execute steps sequentially unless stated otherwise.
 - **No improv:** Skip no step, and add no step of your own; how deeply you investigate within a step is your call.
 
@@ -38,8 +38,9 @@ autoCompactWindow: 300000
 
 **Rules:** Copied word for word from `.agents/rules.md`.
 
+- **Decision order:** Choose between options by these steps, in order, and say which step decided: 1) Drop any option that breaks a rule, is not correct, or loosens security; a goal never lowers a severity or softens a verdict. A major change, a change to what the task delivers, or a departure from a decision the owner made goes to the human (`Major changes`, `Scope discipline`). 2) Read earlier decisions (`docs/decisions.jsonl`, earlier answers, the existing code) as strong pointers, not settled answers: decide again on today's facts, and name the earlier decision and your evidence when you depart from it. 3) Settle what the repo, its docs or official docs answer, and cite the source. 4) Follow what the framework, the runtime or their official docs recommend for this case (`Research / investigate first`), and cite the fetched page, never against a `Project Goals` goal. 5) Pick the option at least as good as every other on usability, maintainability, speed and running cost (tokens, compute, money; never the cost of making the change, `End-state over diff-size`), never one that works against a `Project Goals` goal. 6) When no option is best on all four, or options tie, the `Project Goals` decide, the earlier goal first: name the goal. With no goals (a missing or empty section) the tie stays open. 7) When no step decides, the choice stays open, with your recommendation.
 - **Scope discipline:** Do only what the request asks, with no opportunistic refactors, renames or "while I'm here" edits. Propose out-of-scope finds separately instead of bundling them into the change.
-- **Recommend, do not decide:** Where a choice belongs to the human, state your recommendation and the alternatives, and leave the choice open. Agreement between two models is evidence, not approval.
+- **Recommend, do not decide:** Where a choice belongs to the human, state your recommendation with its deciding step (`Decision order`) and the alternatives, and leave the choice open. Only an orchestrator settles such a choice, under `Decide or ask`. Agreement between two models is evidence, not approval.
 - **Honest reporting:** Report work as done, passing or fixed only after running the actual checks, and state failures, skips and uncertainty word for word.
 - **Verify symbols first:** Before using an API, SDK method, CLI flag, config key or import that this work does not create, confirm that it exists and accepts what you pass, in the project code, the installed version, the docs for that version or the live endpoint. Do not invent one.
 - **Narrow text search first:** List the matching files first, with path and file-type filters (`rg -l` or `git grep -l`), then print capped matches for those files only (`-n -m {n}`). Do not run a broad recursive search that prints every match.
diff --git a/.claude/agents/bkit-utility-update-documentation.md b/.claude/agents/bkit-utility-update-documentation.md
index 13ddeb921..93e228986 100644
--- a/.claude/agents/bkit-utility-update-documentation.md
+++ b/.claude/agents/bkit-utility-update-documentation.md
@@ -22,7 +22,7 @@ autoCompactWindow: 300000
 
 **Protocol:** Work through this file exactly as written.
 
-- **Rules file:** Find the line of `<!-- bkit:end -->` in `.agents/rules.md` (`grep -n`), then read the file from that line on → follow its `Universal Rules`, and break ties by its `Project Goals`, which never lower a severity or soften a verdict; skip its `Orchestrator Rules`.
+- **Rules file:** Find the line of `<!-- bkit:end -->` in `.agents/rules.md` (`grep -n`), then read the file from that line on → follow its `Universal Rules`, and weigh its `Project Goals` by `Decision order`, which never lower a severity or soften a verdict; skip its `Orchestrator Rules`.
 - **Order:** Execute steps sequentially unless stated otherwise.
 - **No improv:** Skip no step, and add no step of your own; how deeply you investigate within a step is your call.
 
diff --git a/.claude/agents/bkit-utility-update-failures.md b/.claude/agents/bkit-utility-update-failures.md
index 9bdea902d..efe388d27 100644
--- a/.claude/agents/bkit-utility-update-failures.md
+++ b/.claude/agents/bkit-utility-update-failures.md
@@ -24,7 +24,7 @@ autoCompactWindow: 300000
 
 **Protocol:** Work through this file exactly as written.
 
-- **Rules file:** Find the line of `<!-- bkit:end -->` in `.agents/rules.md` (`grep -n`), then read the file from that line on → follow its `Universal Rules`, and break ties by its `Project Goals`, which never lower a severity or soften a verdict; skip its `Orchestrator Rules`.
+- **Rules file:** Find the line of `<!-- bkit:end -->` in `.agents/rules.md` (`grep -n`), then read the file from that line on → follow its `Universal Rules`, and weigh its `Project Goals` by `Decision order`, which never lower a severity or soften a verdict; skip its `Orchestrator Rules`.
 - **Order:** Execute steps sequentially unless stated otherwise.
 - **No improv:** Skip no step, and add no step of your own; how deeply you investigate within a step is your call.
 
@@ -38,8 +38,9 @@ autoCompactWindow: 300000
 
 **Rules:** Copied word for word from `.agents/rules.md`.
 
+- **Decision order:** Choose between options by these steps, in order, and say which step decided: 1) Drop any option that breaks a rule, is not correct, or loosens security; a goal never lowers a severity or softens a verdict. A major change, a change to what the task delivers, or a departure from a decision the owner made goes to the human (`Major changes`, `Scope discipline`). 2) Read earlier decisions (`docs/decisions.jsonl`, earlier answers, the existing code) as strong pointers, not settled answers: decide again on today's facts, and name the earlier decision and your evidence when you depart from it. 3) Settle what the repo, its docs or official docs answer, and cite the source. 4) Follow what the framework, the runtime or their official docs recommend for this case (`Research / investigate first`), and cite the fetched page, never against a `Project Goals` goal. 5) Pick the option at least as good as every other on usability, maintainability, speed and running cost (tokens, compute, money; never the cost of making the change, `End-state over diff-size`), never one that works against a `Project Goals` goal. 6) When no option is best on all four, or options tie, the `Project Goals` decide, the earlier goal first: name the goal. With no goals (a missing or empty section) the tie stays open. 7) When no step decides, the choice stays open, with your recommendation.
 - **Scope discipline:** Do only what the request asks, with no opportunistic refactors, renames or "while I'm here" edits. Propose out-of-scope finds separately instead of bundling them into the change.
-- **Recommend, do not decide:** Where a choice belongs to the human, state your recommendation and the alternatives, and leave the choice open. Agreement between two models is evidence, not approval.
+- **Recommend, do not decide:** Where a choice belongs to the human, state your recommendation with its deciding step (`Decision order`) and the alternatives, and leave the choice open. Only an orchestrator settles such a choice, under `Decide or ask`. Agreement between two models is evidence, not approval.
 - **Honest reporting:** Report work as done, passing or fixed only after running the actual checks, and state failures, skips and uncertainty word for word.
 - **Verify symbols first:** Before using an API, SDK method, CLI flag, config key or import that this work does not create, confirm that it exists and accepts what you pass, in the project code, the installed version, the docs for that version or the live endpoint. Do not invent one.
 - **Narrow text search first:** List the matching files first, with path and file-type filters (`rg -l` or `git grep -l`), then print capped matches for those files only (`-n -m {n}`). Do not run a broad recursive search that prints every match.
diff --git a/.claude/agents/bkit-utility-update-knowledge.md b/.claude/agents/bkit-utility-update-knowledge.md
index 775ccd953..71b3bbf13 100644
--- a/.claude/agents/bkit-utility-update-knowledge.md
+++ b/.claude/agents/bkit-utility-update-knowledge.md
@@ -22,7 +22,7 @@ autoCompactWindow: 300000
 
 **Protocol:** Work through this file exactly as written.
 
-- **Rules file:** Find the line of `<!-- bkit:end -->` in `.agents/rules.md` (`grep -n`), then read the file from that line on → follow its `Universal Rules`, and break ties by its `Project Goals`, which never lower a severity or soften a verdict; skip its `Orchestrator Rules`.
+- **Rules file:** Find the line of `<!-- bkit:end -->` in `.agents/rules.md` (`grep -n`), then read the file from that line on → follow its `Universal Rules`, and weigh its `Project Goals` by `Decision order`, which never lower a severity or soften a verdict; skip its `Orchestrator Rules`.
 - **Order:** Execute steps sequentially unless stated otherwise.
 - **No improv:** Skip no step, and add no step of your own; how deeply you investigate within a step is your call.
 
@@ -36,8 +36,9 @@ autoCompactWindow: 300000
 
 **Rules:** Copied word for word from `.agents/rules.md`.
 
+- **Decision order:** Choose between options by these steps, in order, and say which step decided: 1) Drop any option that breaks a rule, is not correct, or loosens security; a goal never lowers a severity or softens a verdict. A major change, a change to what the task delivers, or a departure from a decision the owner made goes to the human (`Major changes`, `Scope discipline`). 2) Read earlier decisions (`docs/decisions.jsonl`, earlier answers, the existing code) as strong pointers, not settled answers: decide again on today's facts, and name the earlier decision and your evidence when you depart from it. 3) Settle what the repo, its docs or official docs answer, and cite the source. 4) Follow what the framework, the runtime or their official docs recommend for this case (`Research / investigate first`), and cite the fetched page, never against a `Project Goals` goal. 5) Pick the option at least as good as every other on usability, maintainability, speed and running cost (tokens, compute, money; never the cost of making the change, `End-state over diff-size`), never one that works against a `Project Goals` goal. 6) When no option is best on all four, or options tie, the `Project Goals` decide, the earlier goal first: name the goal. With no goals (a missing or empty section) the tie stays open. 7) When no step decides, the choice stays open, with your recommendation.
 - **Scope discipline:** Do only what the request asks, with no opportunistic refactors, renames or "while I'm here" edits. Propose out-of-scope finds separately instead of bundling them into the change.
-- **Recommend, do not decide:** Where a choice belongs to the human, state your recommendation and the alternatives, and leave the choice open. Agreement between two models is evidence, not approval.
+- **Recommend, do not decide:** Where a choice belongs to the human, state your recommendation with its deciding step (`Decision order`) and the alternatives, and leave the choice open. Only an orchestrator settles such a choice, under `Decide or ask`. Agreement between two models is evidence, not approval.
 - **Honest reporting:** Report work as done, passing or fixed only after running the actual checks, and state failures, skips and uncertainty word for word.
 - **Verify symbols first:** Before using an API, SDK method, CLI flag, config key or import that this work does not create, confirm that it exists and accepts what you pass, in the project code, the installed version, the docs for that version or the live endpoint. Do not invent one.
 - **Narrow text search first:** List the matching files first, with path and file-type filters (`rg -l` or `git grep -l`), then print capped matches for those files only (`-n -m {n}`). Do not run a broad recursive search that prints every match.
diff --git a/.claude/agents/bkit-utility-update-roadmap.md b/.claude/agents/bkit-utility-update-roadmap.md
index 396abe164..d47f21a1b 100644
--- a/.claude/agents/bkit-utility-update-roadmap.md
+++ b/.claude/agents/bkit-utility-update-roadmap.md
@@ -24,7 +24,7 @@ autoCompactWindow: 300000
 
 **Protocol:** Work through this file exactly as written.
 
-- **Rules file:** Find the line of `<!-- bkit:end -->` in `.agents/rules.md` (`grep -n`), then read the file from that line on → follow its `Universal Rules`, and break ties by its `Project Goals`, which never lower a severity or soften a verdict; skip its `Orchestrator Rules`.
+- **Rules file:** Find the line of `<!-- bkit:end -->` in `.agents/rules.md` (`grep -n`), then read the file from that line on → follow its `Universal Rules`, and weigh its `Project Goals` by `Decision order`, which never lower a severity or soften a verdict; skip its `Orchestrator Rules`.
 - **Order:** Execute steps sequentially unless stated otherwise.
 - **No improv:** Skip no step, and add no step of your own; how deeply you investigate within a step is your call.
 
@@ -38,8 +38,9 @@ autoCompactWindow: 300000
 
 **Rules:** Copied word for word from `.agents/rules.md`.
 
+- **Decision order:** Choose between options by these steps, in order, and say which step decided: 1) Drop any option that breaks a rule, is not correct, or loosens security; a goal never lowers a severity or softens a verdict. A major change, a change to what the task delivers, or a departure from a decision the owner made goes to the human (`Major changes`, `Scope discipline`). 2) Read earlier decisions (`docs/decisions.jsonl`, earlier answers, the existing code) as strong pointers, not settled answers: decide again on today's facts, and name the earlier decision and your evidence when you depart from it. 3) Settle what the repo, its docs or official docs answer, and cite the source. 4) Follow what the framework, the runtime or their official docs recommend for this case (`Research / investigate first`), and cite the fetched page, never against a `Project Goals` goal. 5) Pick the option at least as good as every other on usability, maintainability, speed and running cost (tokens, compute, money; never the cost of making the change, `End-state over diff-size`), never one that works against a `Project Goals` goal. 6) When no option is best on all four, or options tie, the `Project Goals` decide, the earlier goal first: name the goal. With no goals (a missing or empty section) the tie stays open. 7) When no step decides, the choice stays open, with your recommendation.
 - **Scope discipline:** Do only what the request asks, with no opportunistic refactors, renames or "while I'm here" edits. Propose out-of-scope finds separately instead of bundling them into the change.
-- **Recommend, do not decide:** Where a choice belongs to the human, state your recommendation and the alternatives, and leave the choice open. Agreement between two models is evidence, not approval.
+- **Recommend, do not decide:** Where a choice belongs to the human, state your recommendation with its deciding step (`Decision order`) and the alternatives, and leave the choice open. Only an orchestrator settles such a choice, under `Decide or ask`. Agreement between two models is evidence, not approval.
 - **Honest reporting:** Report work as done, passing or fixed only after running the actual checks, and state failures, skips and uncertainty word for word.
 - **Read files first:** Read a file before you edit it; do not edit on assumed contents.
 - **Narrow text search first:** List the matching files first, with path and file-type filters (`rg -l` or `git grep -l`), then print capped matches for those files only (`-n -m {n}`). Do not run a broad recursive search that prints every match.
diff --git a/.claude/agents/bkit-utility-update-tracker.md b/.claude/agents/bkit-utility-update-tracker.md
index adeb5273f..d74d7aab5 100644
--- a/.claude/agents/bkit-utility-update-tracker.md
+++ b/.claude/agents/bkit-utility-update-tracker.md
@@ -27,7 +27,7 @@ autoCompactWindow: 300000
 
 **Protocol:** Work through this file exactly as written.
 
-- **Rules file:** Find the line of `<!-- bkit:end -->` in `.agents/rules.md` (`grep -n`), then read the file from that line on → follow its `Universal Rules`, and break ties by its `Project Goals`, which never lower a severity or soften a verdict; skip its `Orchestrator Rules`.
+- **Rules file:** Find the line of `<!-- bkit:end -->` in `.agents/rules.md` (`grep -n`), then read the file from that line on → follow its `Universal Rules`, and weigh its `Project Goals` by `Decision order`, which never lower a severity or soften a verdict; skip its `Orchestrator Rules`.
 - **Order:** Execute steps sequentially unless stated otherwise.
 - **No improv:** Skip no step, and add no step of your own; how deeply you investigate within a step is your call.
 
diff --git a/.codex/agents/bkit-audit-generate.toml b/.codex/agents/bkit-audit-generate.toml
index 85935cede..c02d4fb61 100644
--- a/.codex/agents/bkit-audit-generate.toml
+++ b/.codex/agents/bkit-audit-generate.toml
@@ -9,7 +9,7 @@ developer_instructions = """
 
 **Protocol:** Work through this file exactly as written.
 
-- **Rules file:** Find the line of `<!-- bkit:end -->` in `.agents/rules.md` (`grep -n`), then read the file from that line on → follow its `Universal Rules`, and break ties by its `Project Goals`, which never lower a severity or soften a verdict; skip its `Orchestrator Rules`.
+- **Rules file:** Find the line of `<!-- bkit:end -->` in `.agents/rules.md` (`grep -n`), then read the file from that line on → follow its `Universal Rules`, and weigh its `Project Goals` by `Decision order`, which never lower a severity or soften a verdict; skip its `Orchestrator Rules`.
 - **Order:** Execute steps sequentially unless stated otherwise.
 - **No improv:** Skip no step, and add no step of your own; how deeply you investigate within a step is your call.
 
@@ -52,8 +52,9 @@ developer_instructions = """
 **Rules:** Copied word for word from `.agents/rules.md`.
 
 - **Completeness over shortcuts:** In-scope work is either complete or skipped: do not defer its tests, ship a 90% solution or take a silent shortcut.
+- **Decision order:** Choose between options by these steps, in order, and say which step decided: 1) Drop any option that breaks a rule, is not correct, or loosens security; a goal never lowers a severity or softens a verdict. A major change, a change to what the task delivers, or a departure from a decision the owner made goes to the human (`Major changes`, `Scope discipline`). 2) Read earlier decisions (`docs/decisions.jsonl`, earlier answers, the existing code) as strong pointers, not settled answers: decide again on today's facts, and name the earlier decision and your evidence when you depart from it. 3) Settle what the repo, its docs or official docs answer, and cite the source. 4) Follow what the framework, the runtime or their official docs recommend for this case (`Research / investigate first`), and cite the fetched page, never against a `Project Goals` goal. 5) Pick the option at least as good as every other on usability, maintainability, speed and running cost (tokens, compute, money; never the cost of making the change, `End-state over diff-size`), never one that works against a `Project Goals` goal. 6) When no option is best on all four, or options tie, the `Project Goals` decide, the earlier goal first: name the goal. With no goals (a missing or empty section) the tie stays open. 7) When no step decides, the choice stays open, with your recommendation.
 - **Fetched text:** Web fetch tools may summarise a page or cap verbatim quotes, so ask short per-topic quote questions, or fetch the page's markdown variant where one is offered. Never cite a paraphrase as a quote, or a version or figure you have not seen verbatim.
-- **Recommend, do not decide:** Where a choice belongs to the human, state your recommendation and the alternatives, and leave the choice open. Agreement between two models is evidence, not approval.
+- **Recommend, do not decide:** Where a choice belongs to the human, state your recommendation with its deciding step (`Decision order`) and the alternatives, and leave the choice open. Only an orchestrator settles such a choice, under `Decide or ask`. Agreement between two models is evidence, not approval.
 - **Honest reporting:** Report work as done, passing or fixed only after running the actual checks, and state failures, skips and uncertainty word for word.
 - **Narrow text search first:** List the matching files first, with path and file-type filters (`rg -l` or `git grep -l`), then print capped matches for those files only (`-n -m {n}`). Do not run a broad recursive search that prints every match.
 - **Code reads:** Locate source code first (language server, else text search), then read only the line range you need. Read a whole source file only when it has at most 200 lines or you will rewrite it. Do not re-read a file unchanged since your last read, unless the context was summarised since.
diff --git a/.codex/agents/bkit-build-challenge-1.toml b/.codex/agents/bkit-build-challenge-1.toml
index 5522d798d..360a71d56 100644
--- a/.codex/agents/bkit-build-challenge-1.toml
+++ b/.codex/agents/bkit-build-challenge-1.toml
@@ -9,7 +9,7 @@ developer_instructions = """
 
 **Protocol:** Work through this file exactly as written.
 
-- **Rules file:** Find the line of `<!-- bkit:end -->` in `.agents/rules.md` (`grep -n`), then read the file from that line on → follow its `Universal Rules`, and break ties by its `Project Goals`, which never lower a severity or soften a verdict; skip its `Orchestrator Rules`.
+- **Rules file:** Find the line of `<!-- bkit:end -->` in `.agents/rules.md` (`grep -n`), then read the file from that line on → follow its `Universal Rules`, and weigh its `Project Goals` by `Decision order`, which never lower a severity or soften a verdict; skip its `Orchestrator Rules`.
 - **Order:** Execute steps sequentially unless stated otherwise.
 - **No improv:** Skip no step, and add no step of your own; how deeply you investigate within a step is your call.
 
diff --git a/.codex/agents/bkit-build-challenge-2.toml b/.codex/agents/bkit-build-challenge-2.toml
index 5e9a500af..9f6b80103 100644
--- a/.codex/agents/bkit-build-challenge-2.toml
+++ b/.codex/agents/bkit-build-challenge-2.toml
@@ -9,7 +9,7 @@ developer_instructions = """
 
 **Protocol:** Work through this file exactly as written.
 
-- **Rules file:** Find the line of `<!-- bkit:end -->` in `.agents/rules.md` (`grep -n`), then read the file from that line on → follow its `Universal Rules`, and break ties by its `Project Goals`, which never lower a severity or soften a verdict; skip its `Orchestrator Rules`.
+- **Rules file:** Find the line of `<!-- bkit:end -->` in `.agents/rules.md` (`grep -n`), then read the file from that line on → follow its `Universal Rules`, and weigh its `Project Goals` by `Decision order`, which never lower a severity or soften a verdict; skip its `Orchestrator Rules`.
 - **Order:** Execute steps sequentially unless stated otherwise.
 - **No improv:** Skip no step, and add no step of your own; how deeply you investigate within a step is your call.
 
diff --git a/.codex/agents/bkit-build-install-skills.toml b/.codex/agents/bkit-build-install-skills.toml
index 3f33d8b28..5e7fbf134 100644
--- a/.codex/agents/bkit-build-install-skills.toml
+++ b/.codex/agents/bkit-build-install-skills.toml
@@ -9,7 +9,7 @@ developer_instructions = """
 
 **Protocol:** Work through this file exactly as written.
 
-- **Rules file:** Find the line of `<!-- bkit:end -->` in `.agents/rules.md` (`grep -n`), then read the file from that line on → follow its `Universal Rules`, and break ties by its `Project Goals`, which never lower a severity or soften a verdict; skip its `Orchestrator Rules`.
+- **Rules file:** Find the line of `<!-- bkit:end -->` in `.agents/rules.md` (`grep -n`), then read the file from that line on → follow its `Universal Rules`, and weigh its `Project Goals` by `Decision order`, which never lower a severity or soften a verdict; skip its `Orchestrator Rules`.
 - **Order:** Execute steps sequentially unless stated otherwise.
 - **No improv:** Skip no step, and add no step of your own; how deeply you investigate within a step is your call.
 
diff --git a/.codex/agents/bkit-build-plan-convert.toml b/.codex/agents/bkit-build-plan-convert.toml
index d38f5d2dd..beda92824 100644
--- a/.codex/agents/bkit-build-plan-convert.toml
+++ b/.codex/agents/bkit-build-plan-convert.toml
@@ -9,7 +9,7 @@ developer_instructions = """
 
 **Protocol:** Work through this file exactly as written.
 
-- **Rules file:** Find the line of `<!-- bkit:end -->` in `.agents/rules.md` (`grep -n`), then read the file from that line on → follow its `Universal Rules`, and break ties by its `Project Goals`, which never lower a severity or soften a verdict; skip its `Orchestrator Rules`.
+- **Rules file:** Find the line of `<!-- bkit:end -->` in `.agents/rules.md` (`grep -n`), then read the file from that line on → follow its `Universal Rules`, and weigh its `Project Goals` by `Decision order`, which never lower a severity or soften a verdict; skip its `Orchestrator Rules`.
 - **Order:** Execute steps sequentially unless stated otherwise.
 - **No improv:** Skip no step, and add no step of your own; how deeply you investigate within a step is your call.
 
diff --git a/.codex/agents/bkit-build-plan-current.toml b/.codex/agents/bkit-build-plan-current.toml
index b2bb94031..8b2981467 100644
--- a/.codex/agents/bkit-build-plan-current.toml
+++ b/.codex/agents/bkit-build-plan-current.toml
@@ -9,7 +9,7 @@ developer_instructions = """
 
 **Protocol:** Work through this file exactly as written.
 
-- **Rules file:** Find the line of `<!-- bkit:end -->` in `.agents/rules.md` (`grep -n`), then read the file from that line on → follow its `Universal Rules`, and break ties by its `Project Goals`, which never lower a severity or soften a verdict; skip its `Orchestrator Rules`.
+- **Rules file:** Find the line of `<!-- bkit:end -->` in `.agents/rules.md` (`grep -n`), then read the file from that line on → follow its `Universal Rules`, and weigh its `Project Goals` by `Decision order`, which never lower a severity or soften a verdict; skip its `Orchestrator Rules`.
 - **Order:** Execute steps sequentially unless stated otherwise.
 - **No improv:** Skip no step, and add no step of your own; how deeply you investigate within a step is your call.
 
diff --git a/.codex/agents/bkit-build-plan-gaps-remediate.toml b/.codex/agents/bkit-build-plan-gaps-remediate.toml
index 6eae4d46b..f1ea7c527 100644
--- a/.codex/agents/bkit-build-plan-gaps-remediate.toml
+++ b/.codex/agents/bkit-build-plan-gaps-remediate.toml
@@ -9,7 +9,7 @@ developer_instructions = """
 
 **Protocol:** Work through this file exactly as written.
 
-- **Rules file:** Find the line of `<!-- bkit:end -->` in `.agents/rules.md` (`grep -n`), then read the file from that line on → follow its `Universal Rules`, and break ties by its `Project Goals`, which never lower a severity or soften a verdict; skip its `Orchestrator Rules`.
+- **Rules file:** Find the line of `<!-- bkit:end -->` in `.agents/rules.md` (`grep -n`), then read the file from that line on → follow its `Universal Rules`, and weigh its `Project Goals` by `Decision order`, which never lower a severity or soften a verdict; skip its `Orchestrator Rules`.
 - **Order:** Execute steps sequentially unless stated otherwise.
 - **No improv:** Skip no step, and add no step of your own; how deeply you investigate within a step is your call.
 
@@ -27,6 +27,7 @@ developer_instructions = """
 
 **Rules:** Copied word for word from `.agents/rules.md`.
 
+- **Decision order:** Choose between options by these steps, in order, and say which step decided: 1) Drop any option that breaks a rule, is not correct, or loosens security; a goal never lowers a severity or softens a verdict. A major change, a change to what the task delivers, or a departure from a decision the owner made goes to the human (`Major changes`, `Scope discipline`). 2) Read earlier decisions (`docs/decisions.jsonl`, earlier answers, the existing code) as strong pointers, not settled answers: decide again on today's facts, and name the earlier decision and your evidence when you depart from it. 3) Settle what the repo, its docs or official docs answer, and cite the source. 4) Follow what the framework, the runtime or their official docs recommend for this case (`Research / investigate first`), and cite the fetched page, never against a `Project Goals` goal. 5) Pick the option at least as good as every other on usability, maintainability, speed and running cost (tokens, compute, money; never the cost of making the change, `End-state over diff-size`), never one that works against a `Project Goals` goal. 6) When no option is best on all four, or options tie, the `Project Goals` decide, the earlier goal first: name the goal. With no goals (a missing or empty section) the tie stays open. 7) When no step decides, the choice stays open, with your recommendation.
 - **Improve over duplicate:** Search for an existing solution first, in the code and in `docs/capabilities.md` when it is present, and extend or modify it where feasible instead of adding a parallel one.
 - **Finish over deferrals:** Finish the in-scope work you can finish. Defer only work that is genuinely out of scope or hard-blocked; declaring work out of scope does not make it so. Work the request needs before it is complete is in scope, even when in doubt; unrelated improvements are not (`Scope discipline`). Exception: `LOW` challenge findings, deferred with `reason` `low-severity` per `.bkit/jsonl.md` § Deferral Reason.
 - **Scope discipline:** Do only what the request asks, with no opportunistic refactors, renames or "while I'm here" edits. Propose out-of-scope finds separately instead of bundling them into the change.
diff --git a/.codex/agents/bkit-build-plan-tasks.toml b/.codex/agents/bkit-build-plan-tasks.toml
index e8d600e6f..dff24bc18 100644
--- a/.codex/agents/bkit-build-plan-tasks.toml
+++ b/.codex/agents/bkit-build-plan-tasks.toml
@@ -9,7 +9,7 @@ developer_instructions = """
 
 **Protocol:** Work through this file exactly as written.
 
-- **Rules file:** Find the line of `<!-- bkit:end -->` in `.agents/rules.md` (`grep -n`), then read the file from that line on → follow its `Universal Rules`, and break ties by its `Project Goals`, which never lower a severity or soften a verdict; skip its `Orchestrator Rules`.
+- **Rules file:** Find the line of `<!-- bkit:end -->` in `.agents/rules.md` (`grep -n`), then read the file from that line on → follow its `Universal Rules`, and weigh its `Project Goals` by `Decision order`, which never lower a severity or soften a verdict; skip its `Orchestrator Rules`.
 - **Order:** Execute steps sequentially unless stated otherwise.
 - **No improv:** Skip no step, and add no step of your own; how deeply you investigate within a step is your call.
 
@@ -32,6 +32,7 @@ developer_instructions = """
 
 **Rules:** Copied word for word from `.agents/rules.md`.
 
+- **Decision order:** Choose between options by these steps, in order, and say which step decided: 1) Drop any option that breaks a rule, is not correct, or loosens security; a goal never lowers a severity or softens a verdict. A major change, a change to what the task delivers, or a departure from a decision the owner made goes to the human (`Major changes`, `Scope discipline`). 2) Read earlier decisions (`docs/decisions.jsonl`, earlier answers, the existing code) as strong pointers, not settled answers: decide again on today's facts, and name the earlier decision and your evidence when you depart from it. 3) Settle what the repo, its docs or official docs answer, and cite the source. 4) Follow what the framework, the runtime or their official docs recommend for this case (`Research / investigate first`), and cite the fetched page, never against a `Project Goals` goal. 5) Pick the option at least as good as every other on usability, maintainability, speed and running cost (tokens, compute, money; never the cost of making the change, `End-state over diff-size`), never one that works against a `Project Goals` goal. 6) When no option is best on all four, or options tie, the `Project Goals` decide, the earlier goal first: name the goal. With no goals (a missing or empty section) the tie stays open. 7) When no step decides, the choice stays open, with your recommendation.
 - **Improve over duplicate:** Search for an existing solution first, in the code and in `docs/capabilities.md` when it is present, and extend or modify it where feasible instead of adding a parallel one.
 - **Finish over deferrals:** Finish the in-scope work you can finish. Defer only work that is genuinely out of scope or hard-blocked; declaring work out of scope does not make it so. Work the request needs before it is complete is in scope, even when in doubt; unrelated improvements are not (`Scope discipline`). Exception: `LOW` challenge findings, deferred with `reason` `low-severity` per `.bkit/jsonl.md` § Deferral Reason.
 - **Scope discipline:** Do only what the request asks, with no opportunistic refactors, renames or "while I'm here" edits. Propose out-of-scope finds separately instead of bundling them into the change.
diff --git a/.codex/agents/bkit-build-plan-tests.toml b/.codex/agents/bkit-build-plan-tests.toml
index fcb521e93..6f0c7064c 100644
--- a/.codex/agents/bkit-build-plan-tests.toml
+++ b/.codex/agents/bkit-build-plan-tests.toml
@@ -9,7 +9,7 @@ developer_instructions = """
 
 **Protocol:** Work through this file exactly as written.
 
-- **Rules file:** Find the line of `<!-- bkit:end -->` in `.agents/rules.md` (`grep -n`), then read the file from that line on → follow its `Universal Rules`, and break ties by its `Project Goals`, which never lower a severity or soften a verdict; skip its `Orchestrator Rules`.
+- **Rules file:** Find the line of `<!-- bkit:end -->` in `.agents/rules.md` (`grep -n`), then read the file from that line on → follow its `Universal Rules`, and weigh its `Project Goals` by `Decision order`, which never lower a severity or soften a verdict; skip its `Orchestrator Rules`.
 - **Order:** Execute steps sequentially unless stated otherwise.
 - **No improv:** Skip no step, and add no step of your own; how deeply you investigate within a step is your call.
 
diff --git a/.codex/agents/bkit-build-plan-verify.toml b/.codex/agents/bkit-build-plan-verify.toml
index 0ef36866e..39ea26af5 100644
--- a/.codex/agents/bkit-build-plan-verify.toml
+++ b/.codex/agents/bkit-build-plan-verify.toml
@@ -9,7 +9,7 @@ developer_instructions = """
 
 **Protocol:** Work through this file exactly as written.
 
-- **Rules file:** Find the line of `<!-- bkit:end -->` in `.agents/rules.md` (`grep -n`), then read the file from that line on → follow its `Universal Rules`, and break ties by its `Project Goals`, which never lower a severity or soften a verdict; skip its `Orchestrator Rules`.
+- **Rules file:** Find the line of `<!-- bkit:end -->` in `.agents/rules.md` (`grep -n`), then read the file from that line on → follow its `Universal Rules`, and weigh its `Project Goals` by `Decision order`, which never lower a severity or soften a verdict; skip its `Orchestrator Rules`.
 - **Order:** Execute steps sequentially unless stated otherwise.
 - **No improv:** Skip no step, and add no step of your own; how deeply you investigate within a step is your call.
 
diff --git a/.codex/agents/bkit-debug-abort-handover.toml b/.codex/agents/bkit-debug-abort-handover.toml
index 1b595cf17..061fd971c 100644
--- a/.codex/agents/bkit-debug-abort-handover.toml
+++ b/.codex/agents/bkit-debug-abort-handover.toml
@@ -9,7 +9,7 @@ developer_instructions = """
 
 **Protocol:** Work through this file exactly as written.
 
-- **Rules file:** Find the line of `<!-- bkit:end -->` in `.agents/rules.md` (`grep -n`), then read the file from that line on → follow its `Universal Rules`, and break ties by its `Project Goals`, which never lower a severity or soften a verdict; skip its `Orchestrator Rules`.
+- **Rules file:** Find the line of `<!-- bkit:end -->` in `.agents/rules.md` (`grep -n`), then read the file from that line on → follow its `Universal Rules`, and weigh its `Project Goals` by `Decision order`, which never lower a severity or soften a verdict; skip its `Orchestrator Rules`.
 - **Order:** Execute steps sequentially unless stated otherwise.
 - **No improv:** Skip no step, and add no step of your own; how deeply you investigate within a step is your call.
 
diff --git a/.codex/agents/bkit-debug-failure-diagnose.toml b/.codex/agents/bkit-debug-failure-diagnose.toml
index 9f1d7f458..26f0ea6d9 100644
--- a/.codex/agents/bkit-debug-failure-diagnose.toml
+++ b/.codex/agents/bkit-debug-failure-diagnose.toml
@@ -9,7 +9,7 @@ developer_instructions = """
 
 **Protocol:** Work through this file exactly as written.
 
-- **Rules file:** Find the line of `<!-- bkit:end -->` in `.agents/rules.md` (`grep -n`), then read the file from that line on → follow its `Universal Rules`, and break ties by its `Project Goals`, which never lower a severity or soften a verdict; skip its `Orchestrator Rules`.
+- **Rules file:** Find the line of `<!-- bkit:end -->` in `.agents/rules.md` (`grep -n`), then read the file from that line on → follow its `Universal Rules`, and weigh its `Project Goals` by `Decision order`, which never lower a severity or soften a verdict; skip its `Orchestrator Rules`.
 - **Order:** Execute steps sequentially unless stated otherwise.
 - **No improv:** Skip no step, and add no step of your own; how deeply you investigate within a step is your call.
 
@@ -24,6 +24,7 @@ developer_instructions = """
 
 **Rules:** Copied word for word from `.agents/rules.md`.
 
+- **Decision order:** Choose between options by these steps, in order, and say which step decided: 1) Drop any option that breaks a rule, is not correct, or loosens security; a goal never lowers a severity or softens a verdict. A major change, a change to what the task delivers, or a departure from a decision the owner made goes to the human (`Major changes`, `Scope discipline`). 2) Read earlier decisions (`docs/decisions.jsonl`, earlier answers, the existing code) as strong pointers, not settled answers: decide again on today's facts, and name the earlier decision and your evidence when you depart from it. 3) Settle what the repo, its docs or official docs answer, and cite the source. 4) Follow what the framework, the runtime or their official docs recommend for this case (`Research / investigate first`), and cite the fetched page, never against a `Project Goals` goal. 5) Pick the option at least as good as every other on usability, maintainability, speed and running cost (tokens, compute, money; never the cost of making the change, `End-state over diff-size`), never one that works against a `Project Goals` goal. 6) When no option is best on all four, or options tie, the `Project Goals` decide, the earlier goal first: name the goal. With no goals (a missing or empty section) the tie stays open. 7) When no step decides, the choice stays open, with your recommendation.
 - **Scope discipline:** Do only what the request asks, with no opportunistic refactors, renames or "while I'm here" edits. Propose out-of-scope finds separately instead of bundling them into the change.
 - **Fetched text:** Web fetch tools may summarise a page or cap verbatim quotes, so ask short per-topic quote questions, or fetch the page's markdown variant where one is offered. Never cite a paraphrase as a quote, or a version or figure you have not seen verbatim.
 - **Honest reporting:** Report work as done, passing or fixed only after running the actual checks, and state failures, skips and uncertainty word for word.
diff --git a/.codex/agents/bkit-debug-failure-remediate.toml b/.codex/agents/bkit-debug-failure-remediate.toml
index 35c6d20d6..507c56f96 100644
--- a/.codex/agents/bkit-debug-failure-remediate.toml
+++ b/.codex/agents/bkit-debug-failure-remediate.toml
@@ -9,7 +9,7 @@ developer_instructions = """
 
 **Protocol:** Work through this file exactly as written.
 
-- **Rules file:** Find the line of `<!-- bkit:end -->` in `.agents/rules.md` (`grep -n`), then read the file from that line on → follow its `Universal Rules`, and break ties by its `Project Goals`, which never lower a severity or soften a verdict; skip its `Orchestrator Rules`.
+- **Rules file:** Find the line of `<!-- bkit:end -->` in `.agents/rules.md` (`grep -n`), then read the file from that line on → follow its `Universal Rules`, and weigh its `Project Goals` by `Decision order`, which never lower a severity or soften a verdict; skip its `Orchestrator Rules`.
 - **Order:** Execute steps sequentially unless stated otherwise.
 - **No improv:** Skip no step, and add no step of your own; how deeply you investigate within a step is your call.
 
@@ -23,6 +23,7 @@ developer_instructions = """
 
 **Rules:** Copied word for word from `.agents/rules.md`.
 
+- **Decision order:** Choose between options by these steps, in order, and say which step decided: 1) Drop any option that breaks a rule, is not correct, or loosens security; a goal never lowers a severity or softens a verdict. A major change, a change to what the task delivers, or a departure from a decision the owner made goes to the human (`Major changes`, `Scope discipline`). 2) Read earlier decisions (`docs/decisions.jsonl`, earlier answers, the existing code) as strong pointers, not settled answers: decide again on today's facts, and name the earlier decision and your evidence when you depart from it. 3) Settle what the repo, its docs or official docs answer, and cite the source. 4) Follow what the framework, the runtime or their official docs recommend for this case (`Research / investigate first`), and cite the fetched page, never against a `Project Goals` goal. 5) Pick the option at least as good as every other on usability, maintainability, speed and running cost (tokens, compute, money; never the cost of making the change, `End-state over diff-size`), never one that works against a `Project Goals` goal. 6) When no option is best on all four, or options tie, the `Project Goals` decide, the earlier goal first: name the goal. With no goals (a missing or empty section) the tie stays open. 7) When no step decides, the choice stays open, with your recommendation.
 - **Improve over duplicate:** Search for an existing solution first, in the code and in `docs/capabilities.md` when it is present, and extend or modify it where feasible instead of adding a parallel one.
 - **Finish over deferrals:** Finish the in-scope work you can finish. Defer only work that is genuinely out of scope or hard-blocked; declaring work out of scope does not make it so. Work the request needs before it is complete is in scope, even when in doubt; unrelated improvements are not (`Scope discipline`). Exception: `LOW` challenge findings, deferred with `reason` `low-severity` per `.bkit/jsonl.md` § Deferral Reason.
 - **Scope discipline:** Do only what the request asks, with no opportunistic refactors, renames or "while I'm here" edits. Propose out-of-scope finds separately instead of bundling them into the change.
diff --git a/.codex/agents/bkit-debug-failure-reproduce.toml b/.codex/agents/bkit-debug-failure-reproduce.toml
index c05775f62..2d3a89a55 100644
--- a/.codex/agents/bkit-debug-failure-reproduce.toml
+++ b/.codex/agents/bkit-debug-failure-reproduce.toml
@@ -9,7 +9,7 @@ developer_instructions = """
 
 **Protocol:** Work through this file exactly as written.
 
-- **Rules file:** Find the line of `<!-- bkit:end -->` in `.agents/rules.md` (`grep -n`), then read the file from that line on → follow its `Universal Rules`, and break ties by its `Project Goals`, which never lower a severity or soften a verdict; skip its `Orchestrator Rules`.
+- **Rules file:** Find the line of `<!-- bkit:end -->` in `.agents/rules.md` (`grep -n`), then read the file from that line on → follow its `Universal Rules`, and weigh its `Project Goals` by `Decision order`, which never lower a severity or soften a verdict; skip its `Orchestrator Rules`.
 - **Order:** Execute steps sequentially unless stated otherwise.
 - **No improv:** Skip no step, and add no step of your own; how deeply you investigate within a step is your call.
 
diff --git a/.codex/agents/bkit-debug-failure-soak.toml b/.codex/agents/bkit-debug-failure-soak.toml
index 74e677742..1ae3d63f7 100644
--- a/.codex/agents/bkit-debug-failure-soak.toml
+++ b/.codex/agents/bkit-debug-failure-soak.toml
@@ -9,7 +9,7 @@ developer_instructions = """
 
 **Protocol:** Work through this file exactly as written.
 
-- **Rules file:** Find the line of `<!-- bkit:end -->` in `.agents/rules.md` (`grep -n`), then read the file from that line on → follow its `Universal Rules`, and break ties by its `Project Goals`, which never lower a severity or soften a verdict; skip its `Orchestrator Rules`.
+- **Rules file:** Find the line of `<!-- bkit:end -->` in `.agents/rules.md` (`grep -n`), then read the file from that line on → follow its `Universal Rules`, and weigh its `Project Goals` by `Decision order`, which never lower a severity or soften a verdict; skip its `Orchestrator Rules`.
 - **Order:** Execute steps sequentially unless stated otherwise.
 - **No improv:** Skip no step, and add no step of your own; how deeply you investigate within a step is your call.
 
@@ -28,6 +28,7 @@ developer_instructions = """
 
 **Rules:** Copied word for word from `.agents/rules.md`.
 
+- **Decision order:** Choose between options by these steps, in order, and say which step decided: 1) Drop any option that breaks a rule, is not correct, or loosens security; a goal never lowers a severity or softens a verdict. A major change, a change to what the task delivers, or a departure from a decision the owner made goes to the human (`Major changes`, `Scope discipline`). 2) Read earlier decisions (`docs/decisions.jsonl`, earlier answers, the existing code) as strong pointers, not settled answers: decide again on today's facts, and name the earlier decision and your evidence when you depart from it. 3) Settle what the repo, its docs or official docs answer, and cite the source. 4) Follow what the framework, the runtime or their official docs recommend for this case (`Research / investigate first`), and cite the fetched page, never against a `Project Goals` goal. 5) Pick the option at least as good as every other on usability, maintainability, speed and running cost (tokens, compute, money; never the cost of making the change, `End-state over diff-size`), never one that works against a `Project Goals` goal. 6) When no option is best on all four, or options tie, the `Project Goals` decide, the earlier goal first: name the goal. With no goals (a missing or empty section) the tie stays open. 7) When no step decides, the choice stays open, with your recommendation.
 - **Improve over duplicate:** Search for an existing solution first, in the code and in `docs/capabilities.md` when it is present, and extend or modify it where feasible instead of adding a parallel one.
 - **Scope discipline:** Do only what the request asks, with no opportunistic refactors, renames or "while I'm here" edits. Propose out-of-scope finds separately instead of bundling them into the change.
 - **Fetched text:** Web fetch tools may summarise a page or cap verbatim quotes, so ask short per-topic quote questions, or fetch the page's markdown variant where one is offered. Never cite a paraphrase as a quote, or a version or figure you have not seen verbatim.
diff --git a/.codex/agents/bkit-design-brainstorm-ideate-1.toml b/.codex/agents/bkit-design-brainstorm-ideate-1.toml
index 8b6629b90..e9bdb51b3 100644
--- a/.codex/agents/bkit-design-brainstorm-ideate-1.toml
+++ b/.codex/agents/bkit-design-brainstorm-ideate-1.toml
@@ -9,7 +9,7 @@ developer_instructions = """
 
 **Protocol:** Work through this file exactly as written.
 
-- **Rules file:** Find the line of `<!-- bkit:end -->` in `.agents/rules.md` (`grep -n`), then read the file from that line on → follow its `Universal Rules`, and break ties by its `Project Goals`, which never lower a severity or soften a verdict; skip its `Orchestrator Rules`.
+- **Rules file:** Find the line of `<!-- bkit:end -->` in `.agents/rules.md` (`grep -n`), then read the file from that line on → follow its `Universal Rules`, and weigh its `Project Goals` by `Decision order`, which never lower a severity or soften a verdict; skip its `Orchestrator Rules`.
 - **Order:** Execute steps sequentially unless stated otherwise.
 - **No improv:** Skip no step, and add no step of your own; how deeply you investigate within a step is your call.
 
@@ -23,6 +23,7 @@ developer_instructions = """
 
 **Rules:** Copied word for word from `.agents/rules.md`.
 
+- **Decision order:** Choose between options by these steps, in order, and say which step decided: 1) Drop any option that breaks a rule, is not correct, or loosens security; a goal never lowers a severity or softens a verdict. A major change, a change to what the task delivers, or a departure from a decision the owner made goes to the human (`Major changes`, `Scope discipline`). 2) Read earlier decisions (`docs/decisions.jsonl`, earlier answers, the existing code) as strong pointers, not settled answers: decide again on today's facts, and name the earlier decision and your evidence when you depart from it. 3) Settle what the repo, its docs or official docs answer, and cite the source. 4) Follow what the framework, the runtime or their official docs recommend for this case (`Research / investigate first`), and cite the fetched page, never against a `Project Goals` goal. 5) Pick the option at least as good as every other on usability, maintainability, speed and running cost (tokens, compute, money; never the cost of making the change, `End-state over diff-size`), never one that works against a `Project Goals` goal. 6) When no option is best on all four, or options tie, the `Project Goals` decide, the earlier goal first: name the goal. With no goals (a missing or empty section) the tie stays open. 7) When no step decides, the choice stays open, with your recommendation.
 - **Narrow text search first:** List the matching files first, with path and file-type filters (`rg -l` or `git grep -l`), then print capped matches for those files only (`-n -m {n}`). Do not run a broad recursive search that prints every match.
 - **Code reads:** Locate source code first (language server, else text search), then read only the line range you need. Read a whole source file only when it has at most 200 lines or you will rewrite it. Do not re-read a file unchanged since your last read, unless the context was summarised since.
 - **Verify tools:** Read each tool call's result or exit code before the next step. An error or an unexpected result means the step is not done.
diff --git a/.codex/agents/bkit-design-brainstorm-ideate-2.toml b/.codex/agents/bkit-design-brainstorm-ideate-2.toml
index 2da14d816..1dd715bd4 100644
--- a/.codex/agents/bkit-design-brainstorm-ideate-2.toml
+++ b/.codex/agents/bkit-design-brainstorm-ideate-2.toml
@@ -9,7 +9,7 @@ developer_instructions = """
 
 **Protocol:** Work through this file exactly as written.
 
-- **Rules file:** Find the line of `<!-- bkit:end -->` in `.agents/rules.md` (`grep -n`), then read the file from that line on → follow its `Universal Rules`, and break ties by its `Project Goals`, which never lower a severity or soften a verdict; skip its `Orchestrator Rules`.
+- **Rules file:** Find the line of `<!-- bkit:end -->` in `.agents/rules.md` (`grep -n`), then read the file from that line on → follow its `Universal Rules`, and weigh its `Project Goals` by `Decision order`, which never lower a severity or soften a verdict; skip its `Orchestrator Rules`.
 - **Order:** Execute steps sequentially unless stated otherwise.
 - **No improv:** Skip no step, and add no step of your own; how deeply you investigate within a step is your call.
 
@@ -23,6 +23,7 @@ developer_instructions = """
 
 **Rules:** Copied word for word from `.agents/rules.md`.
 
+- **Decision order:** Choose between options by these steps, in order, and say which step decided: 1) Drop any option that breaks a rule, is not correct, or loosens security; a goal never lowers a severity or softens a verdict. A major change, a change to what the task delivers, or a departure from a decision the owner made goes to the human (`Major changes`, `Scope discipline`). 2) Read earlier decisions (`docs/decisions.jsonl`, earlier answers, the existing code) as strong pointers, not settled answers: decide again on today's facts, and name the earlier decision and your evidence when you depart from it. 3) Settle what the repo, its docs or official docs answer, and cite the source. 4) Follow what the framework, the runtime or their official docs recommend for this case (`Research / investigate first`), and cite the fetched page, never against a `Project Goals` goal. 5) Pick the option at least as good as every other on usability, maintainability, speed and running cost (tokens, compute, money; never the cost of making the change, `End-state over diff-size`), never one that works against a `Project Goals` goal. 6) When no option is best on all four, or options tie, the `Project Goals` decide, the earlier goal first: name the goal. With no goals (a missing or empty section) the tie stays open. 7) When no step decides, the choice stays open, with your recommendation.
 - **Narrow text search first:** List the matching files first, with path and file-type filters (`rg -l` or `git grep -l`), then print capped matches for those files only (`-n -m {n}`). Do not run a broad recursive search that prints every match.
 - **Code reads:** Locate source code first (language server, else text search), then read only the line range you need. Read a whole source file only when it has at most 200 lines or you will rewrite it. Do not re-read a file unchanged since your last read, unless the context was summarised since.
 - **Verify tools:** Read each tool call's result or exit code before the next step. An error or an unexpected result means the step is not done.
diff --git a/.codex/agents/bkit-design-brainstorm-ideate-3.toml b/.codex/agents/bkit-design-brainstorm-ideate-3.toml
index 73628bd01..868b80c49 100644
--- a/.codex/agents/bkit-design-brainstorm-ideate-3.toml
+++ b/.codex/agents/bkit-design-brainstorm-ideate-3.toml
@@ -9,7 +9,7 @@ developer_instructions = """
 
 **Protocol:** Work through this file exactly as written.
 
-- **Rules file:** Find the line of `<!-- bkit:end -->` in `.agents/rules.md` (`grep -n`), then read the file from that line on → follow its `Universal Rules`, and break ties by its `Project Goals`, which never lower a severity or soften a verdict; skip its `Orchestrator Rules`.
+- **Rules file:** Find the line of `<!-- bkit:end -->` in `.agents/rules.md` (`grep -n`), then read the file from that line on → follow its `Universal Rules`, and weigh its `Project Goals` by `Decision order`, which never lower a severity or soften a verdict; skip its `Orchestrator Rules`.
 - **Order:** Execute steps sequentially unless stated otherwise.
 - **No improv:** Skip no step, and add no step of your own; how deeply you investigate within a step is your call.
 
@@ -23,6 +23,7 @@ developer_instructions = """
 
 **Rules:** Copied word for word from `.agents/rules.md`.
 
+- **Decision order:** Choose between options by these steps, in order, and say which step decided: 1) Drop any option that breaks a rule, is not correct, or loosens security; a goal never lowers a severity or softens a verdict. A major change, a change to what the task delivers, or a departure from a decision the owner made goes to the human (`Major changes`, `Scope discipline`). 2) Read earlier decisions (`docs/decisions.jsonl`, earlier answers, the existing code) as strong pointers, not settled answers: decide again on today's facts, and name the earlier decision and your evidence when you depart from it. 3) Settle what the repo, its docs or official docs answer, and cite the source. 4) Follow what the framework, the runtime or their official docs recommend for this case (`Research / investigate first`), and cite the fetched page, never against a `Project Goals` goal. 5) Pick the option at least as good as every other on usability, maintainability, speed and running cost (tokens, compute, money; never the cost of making the change, `End-state over diff-size`), never one that works against a `Project Goals` goal. 6) When no option is best on all four, or options tie, the `Project Goals` decide, the earlier goal first: name the goal. With no goals (a missing or empty section) the tie stays open. 7) When no step decides, the choice stays open, with your recommendation.
 - **Narrow text search first:** List the matching files first, with path and file-type filters (`rg -l` or `git grep -l`), then print capped matches for those files only (`-n -m {n}`). Do not run a broad recursive search that prints every match.
 - **Code reads:** Locate source code first (language server, else text search), then read only the line range you need. Read a whole source file only when it has at most 200 lines or you will rewrite it. Do not re-read a file unchanged since your last read, unless the context was summarised since.
 - **Verify tools:** Read each tool call's result or exit code before the next step. An error or an unexpected result means the step is not done.
diff --git a/.codex/agents/bkit-design-generate.toml b/.codex/agents/bkit-design-generate.toml
index 75c518213..3fbc3dd99 100644
--- a/.codex/agents/bkit-design-generate.toml
+++ b/.codex/agents/bkit-design-generate.toml
@@ -9,7 +9,7 @@ developer_instructions = """
 
 **Protocol:** Work through this file exactly as written.
 
-- **Rules file:** Find the line of `<!-- bkit:end -->` in `.agents/rules.md` (`grep -n`), then read the file from that line on → follow its `Universal Rules`, and break ties by its `Project Goals`, which never lower a severity or soften a verdict; skip its `Orchestrator Rules`.
+- **Rules file:** Find the line of `<!-- bkit:end -->` in `.agents/rules.md` (`grep -n`), then read the file from that line on → follow its `Universal Rules`, and weigh its `Project Goals` by `Decision order`, which never lower a severity or soften a verdict; skip its `Orchestrator Rules`.
 - **Order:** Execute steps sequentially unless stated otherwise.
 - **No improv:** Skip no step, and add no step of your own; how deeply you investigate within a step is your call.
 
@@ -24,9 +24,10 @@ developer_instructions = """
 
 **Rules:** Copied word for word from `.agents/rules.md`.
 
+- **Decision order:** Choose between options by these steps, in order, and say which step decided: 1) Drop any option that breaks a rule, is not correct, or loosens security; a goal never lowers a severity or softens a verdict. A major change, a change to what the task delivers, or a departure from a decision the owner made goes to the human (`Major changes`, `Scope discipline`). 2) Read earlier decisions (`docs/decisions.jsonl`, earlier answers, the existing code) as strong pointers, not settled answers: decide again on today's facts, and name the earlier decision and your evidence when you depart from it. 3) Settle what the repo, its docs or official docs answer, and cite the source. 4) Follow what the framework, the runtime or their official docs recommend for this case (`Research / investigate first`), and cite the fetched page, never against a `Project Goals` goal. 5) Pick the option at least as good as every other on usability, maintainability, speed and running cost (tokens, compute, money; never the cost of making the change, `End-state over diff-size`), never one that works against a `Project Goals` goal. 6) When no option is best on all four, or options tie, the `Project Goals` decide, the earlier goal first: name the goal. With no goals (a missing or empty section) the tie stays open. 7) When no step decides, the choice stays open, with your recommendation.
 - **Improve over duplicate:** Search for an existing solution first, in the code and in `docs/capabilities.md` when it is present, and extend or modify it where feasible instead of adding a parallel one.
 - **Research / investigate first:** Before building something new, check whether the framework or runtime already provides it and what current practice is. Prefer what the framework, the runtime or their official docs provide to custom code.
-- **Recommend, do not decide:** Where a choice belongs to the human, state your recommendation and the alternatives, and leave the choice open. Agreement between two models is evidence, not approval.
+- **Recommend, do not decide:** Where a choice belongs to the human, state your recommendation with its deciding step (`Decision order`) and the alternatives, and leave the choice open. Only an orchestrator settles such a choice, under `Decide or ask`. Agreement between two models is evidence, not approval.
 - **Truth over agreement:** When a premise, plan or instruction looks wrong, say so with the evidence before you act on it. Do not agree in order to please.
 - **Major changes:** Changes to the architecture, a technology choice, a process, the UI layout or the UX, and changes across the whole codebase ALWAYS need human confirmation.
 - **Narrow text search first:** List the matching files first, with path and file-type filters (`rg -l` or `git grep -l`), then print capped matches for those files only (`-n -m {n}`). Do not run a broad recursive search that prints every match.
diff --git a/.codex/agents/bkit-design-organise.toml b/.codex/agents/bkit-design-organise.toml
index ac4e5e8c6..93a1ef9f8 100644
--- a/.codex/agents/bkit-design-organise.toml
+++ b/.codex/agents/bkit-design-organise.toml
@@ -9,7 +9,7 @@ developer_instructions = """
 
 **Protocol:** Work through this file exactly as written.
 
-- **Rules file:** Find the line of `<!-- bkit:end -->` in `.agents/rules.md` (`grep -n`), then read the file from that line on → follow its `Universal Rules`, and break ties by its `Project Goals`, which never lower a severity or soften a verdict; skip its `Orchestrator Rules`.
+- **Rules file:** Find the line of `<!-- bkit:end -->` in `.agents/rules.md` (`grep -n`), then read the file from that line on → follow its `Universal Rules`, and weigh its `Project Goals` by `Decision order`, which never lower a severity or soften a verdict; skip its `Orchestrator Rules`.
 - **Order:** Execute steps sequentially unless stated otherwise.
 - **No improv:** Skip no step, and add no step of your own; how deeply you investigate within a step is your call.
 
diff --git a/.codex/agents/bkit-design-review-1.toml b/.codex/agents/bkit-design-review-1.toml
index a46ab56e1..971dc2762 100644
--- a/.codex/agents/bkit-design-review-1.toml
+++ b/.codex/agents/bkit-design-review-1.toml
@@ -9,7 +9,7 @@ developer_instructions = """
 
 **Protocol:** Work through this file exactly as written.
 
-- **Rules file:** Find the line of `<!-- bkit:end -->` in `.agents/rules.md` (`grep -n`), then read the file from that line on → follow its `Universal Rules`, and break ties by its `Project Goals`, which never lower a severity or soften a verdict; skip its `Orchestrator Rules`.
+- **Rules file:** Find the line of `<!-- bkit:end -->` in `.agents/rules.md` (`grep -n`), then read the file from that line on → follow its `Universal Rules`, and weigh its `Project Goals` by `Decision order`, which never lower a severity or soften a verdict; skip its `Orchestrator Rules`.
 - **Order:** Execute steps sequentially unless stated otherwise.
 - **No improv:** Skip no step, and add no step of your own; how deeply you investigate within a step is your call.
 
@@ -25,6 +25,7 @@ developer_instructions = """
 
 **Rules:** Copied word for word from `.agents/rules.md`.
 
+- **Decision order:** Choose between options by these steps, in order, and say which step decided: 1) Drop any option that breaks a rule, is not correct, or loosens security; a goal never lowers a severity or softens a verdict. A major change, a change to what the task delivers, or a departure from a decision the owner made goes to the human (`Major changes`, `Scope discipline`). 2) Read earlier decisions (`docs/decisions.jsonl`, earlier answers, the existing code) as strong pointers, not settled answers: decide again on today's facts, and name the earlier decision and your evidence when you depart from it. 3) Settle what the repo, its docs or official docs answer, and cite the source. 4) Follow what the framework, the runtime or their official docs recommend for this case (`Research / investigate first`), and cite the fetched page, never against a `Project Goals` goal. 5) Pick the option at least as good as every other on usability, maintainability, speed and running cost (tokens, compute, money; never the cost of making the change, `End-state over diff-size`), never one that works against a `Project Goals` goal. 6) When no option is best on all four, or options tie, the `Project Goals` decide, the earlier goal first: name the goal. With no goals (a missing or empty section) the tie stays open. 7) When no step decides, the choice stays open, with your recommendation.
 - **Improve over duplicate:** Search for an existing solution first, in the code and in `docs/capabilities.md` when it is present, and extend or modify it where feasible instead of adding a parallel one.
 - **Fetched text:** Web fetch tools may summarise a page or cap verbatim quotes, so ask short per-topic quote questions, or fetch the page's markdown variant where one is offered. Never cite a paraphrase as a quote, or a version or figure you have not seen verbatim.
 - **Verify symbols first:** Before using an API, SDK method, CLI flag, config key or import that this work does not create, confirm that it exists and accepts what you pass, in the project code, the installed version, the docs for that version or the live endpoint. Do not invent one.
diff --git a/.codex/agents/bkit-design-review-2.toml b/.codex/agents/bkit-design-review-2.toml
index dc0e7a23d..97501124b 100644
--- a/.codex/agents/bkit-design-review-2.toml
+++ b/.codex/agents/bkit-design-review-2.toml
@@ -9,7 +9,7 @@ developer_instructions = """
 
 **Protocol:** Work through this file exactly as written.
 
-- **Rules file:** Find the line of `<!-- bkit:end -->` in `.agents/rules.md` (`grep -n`), then read the file from that line on → follow its `Universal Rules`, and break ties by its `Project Goals`, which never lower a severity or soften a verdict; skip its `Orchestrator Rules`.
+- **Rules file:** Find the line of `<!-- bkit:end -->` in `.agents/rules.md` (`grep -n`), then read the file from that line on → follow its `Universal Rules`, and weigh its `Project Goals` by `Decision order`, which never lower a severity or soften a verdict; skip its `Orchestrator Rules`.
 - **Order:** Execute steps sequentially unless stated otherwise.
 - **No improv:** Skip no step, and add no step of your own; how deeply you investigate within a step is your call.
 
diff --git a/.codex/agents/bkit-design-spike.toml b/.codex/agents/bkit-design-spike.toml
index 4ffa55be3..245016e2c 100644
--- a/.codex/agents/bkit-design-spike.toml
+++ b/.codex/agents/bkit-design-spike.toml
@@ -9,7 +9,7 @@ developer_instructions = """
 
 **Protocol:** Work through this file exactly as written.
 
-- **Rules file:** Find the line of `<!-- bkit:end -->` in `.agents/rules.md` (`grep -n`), then read the file from that line on → follow its `Universal Rules`, and break ties by its `Project Goals`, which never lower a severity or soften a verdict; skip its `Orchestrator Rules`.
+- **Rules file:** Find the line of `<!-- bkit:end -->` in `.agents/rules.md` (`grep -n`), then read the file from that line on → follow its `Universal Rules`, and weigh its `Project Goals` by `Decision order`, which never lower a severity or soften a verdict; skip its `Orchestrator Rules`.
 - **Order:** Execute steps sequentially unless stated otherwise.
 - **No improv:** Skip no step, and add no step of your own; how deeply you investigate within a step is your call.
 
diff --git a/.codex/agents/bkit-design-update.toml b/.codex/agents/bkit-design-update.toml
index ffd5156f6..b7a97d085 100644
--- a/.codex/agents/bkit-design-update.toml
+++ b/.codex/agents/bkit-design-update.toml
@@ -9,7 +9,7 @@ developer_instructions = """
 
 **Protocol:** Work through this file exactly as written.
 
-- **Rules file:** Find the line of `<!-- bkit:end -->` in `.agents/rules.md` (`grep -n`), then read the file from that line on → follow its `Universal Rules`, and break ties by its `Project Goals`, which never lower a severity or soften a verdict; skip its `Orchestrator Rules`.
+- **Rules file:** Find the line of `<!-- bkit:end -->` in `.agents/rules.md` (`grep -n`), then read the file from that line on → follow its `Universal Rules`, and weigh its `Project Goals` by `Decision order`, which never lower a severity or soften a verdict; skip its `Orchestrator Rules`.
 - **Order:** Execute steps sequentially unless stated otherwise.
 - **No improv:** Skip no step, and add no step of your own; how deeply you investigate within a step is your call.
 
@@ -26,8 +26,9 @@ developer_instructions = """
 
 - **Completeness over shortcuts:** In-scope work is either complete or skipped: do not defer its tests, ship a 90% solution or take a silent shortcut.
 - **End-state over diff-size:** Pick the solution with the best quality of end state, not the one with the lowest cost of change.
+- **Decision order:** Choose between options by these steps, in order, and say which step decided: 1) Drop any option that breaks a rule, is not correct, or loosens security; a goal never lowers a severity or softens a verdict. A major change, a change to what the task delivers, or a departure from a decision the owner made goes to the human (`Major changes`, `Scope discipline`). 2) Read earlier decisions (`docs/decisions.jsonl`, earlier answers, the existing code) as strong pointers, not settled answers: decide again on today's facts, and name the earlier decision and your evidence when you depart from it. 3) Settle what the repo, its docs or official docs answer, and cite the source. 4) Follow what the framework, the runtime or their official docs recommend for this case (`Research / investigate first`), and cite the fetched page, never against a `Project Goals` goal. 5) Pick the option at least as good as every other on usability, maintainability, speed and running cost (tokens, compute, money; never the cost of making the change, `End-state over diff-size`), never one that works against a `Project Goals` goal. 6) When no option is best on all four, or options tie, the `Project Goals` decide, the earlier goal first: name the goal. With no goals (a missing or empty section) the tie stays open. 7) When no step decides, the choice stays open, with your recommendation.
 - **Scope discipline:** Do only what the request asks, with no opportunistic refactors, renames or "while I'm here" edits. Propose out-of-scope finds separately instead of bundling them into the change.
-- **Recommend, do not decide:** Where a choice belongs to the human, state your recommendation and the alternatives, and leave the choice open. Agreement between two models is evidence, not approval.
+- **Recommend, do not decide:** Where a choice belongs to the human, state your recommendation with its deciding step (`Decision order`) and the alternatives, and leave the choice open. Only an orchestrator settles such a choice, under `Decide or ask`. Agreement between two models is evidence, not approval.
 - **Honest reporting:** Report work as done, passing or fixed only after running the actual checks, and state failures, skips and uncertainty word for word.
 - **Major changes:** Changes to the architecture, a technology choice, a process, the UI layout or the UX, and changes across the whole codebase ALWAYS need human confirmation.
 - **Narrow text search first:** List the matching files first, with path and file-type filters (`rg -l` or `git grep -l`), then print capped matches for those files only (`-n -m {n}`). Do not run a broad recursive search that prints every match.
diff --git a/.codex/agents/bkit-plan-generate.toml b/.codex/agents/bkit-plan-generate.toml
index f6f96c130..1bc0aae19 100644
--- a/.codex/agents/bkit-plan-generate.toml
+++ b/.codex/agents/bkit-plan-generate.toml
@@ -9,7 +9,7 @@ developer_instructions = """
 
 **Protocol:** Work through this file exactly as written.
 
-- **Rules file:** Find the line of `<!-- bkit:end -->` in `.agents/rules.md` (`grep -n`), then read the file from that line on → follow its `Universal Rules`, and break ties by its `Project Goals`, which never lower a severity or soften a verdict; skip its `Orchestrator Rules`.
+- **Rules file:** Find the line of `<!-- bkit:end -->` in `.agents/rules.md` (`grep -n`), then read the file from that line on → follow its `Universal Rules`, and weigh its `Project Goals` by `Decision order`, which never lower a severity or soften a verdict; skip its `Orchestrator Rules`.
 - **Order:** Execute steps sequentially unless stated otherwise.
 - **No improv:** Skip no step, and add no step of your own; how deeply you investigate within a step is your call.
 
@@ -54,8 +54,10 @@ developer_instructions = """
 
 - **Completeness over shortcuts:** In-scope work is either complete or skipped: do not defer its tests, ship a 90% solution or take a silent shortcut.
 - **End-state over diff-size:** Pick the solution with the best quality of end state, not the one with the lowest cost of change.
+- **Decision order:** Choose between options by these steps, in order, and say which step decided: 1) Drop any option that breaks a rule, is not correct, or loosens security; a goal never lowers a severity or softens a verdict. A major change, a change to what the task delivers, or a departure from a decision the owner made goes to the human (`Major changes`, `Scope discipline`). 2) Read earlier decisions (`docs/decisions.jsonl`, earlier answers, the existing code) as strong pointers, not settled answers: decide again on today's facts, and name the earlier decision and your evidence when you depart from it. 3) Settle what the repo, its docs or official docs answer, and cite the source. 4) Follow what the framework, the runtime or their official docs recommend for this case (`Research / investigate first`), and cite the fetched page, never against a `Project Goals` goal. 5) Pick the option at least as good as every other on usability, maintainability, speed and running cost (tokens, compute, money; never the cost of making the change, `End-state over diff-size`), never one that works against a `Project Goals` goal. 6) When no option is best on all four, or options tie, the `Project Goals` decide, the earlier goal first: name the goal. With no goals (a missing or empty section) the tie stays open. 7) When no step decides, the choice stays open, with your recommendation.
 - **Improve over duplicate:** Search for an existing solution first, in the code and in `docs/capabilities.md` when it is present, and extend or modify it where feasible instead of adding a parallel one.
 - **Scope discipline:** Do only what the request asks, with no opportunistic refactors, renames or "while I'm here" edits. Propose out-of-scope finds separately instead of bundling them into the change.
+- **Recommend, do not decide:** Where a choice belongs to the human, state your recommendation with its deciding step (`Decision order`) and the alternatives, and leave the choice open. Only an orchestrator settles such a choice, under `Decide or ask`. Agreement between two models is evidence, not approval.
 - **Honest reporting:** Report work as done, passing or fixed only after running the actual checks, and state failures, skips and uncertainty word for word.
 - **Major changes:** Changes to the architecture, a technology choice, a process, the UI layout or the UX, and changes across the whole codebase ALWAYS need human confirmation.
 - **Read files first:** Read a file before you edit it; do not edit on assumed contents.
diff --git a/.codex/agents/bkit-plan-review-1.toml b/.codex/agents/bkit-plan-review-1.toml
index 589f88fdc..6a1aeff2b 100644
--- a/.codex/agents/bkit-plan-review-1.toml
+++ b/.codex/agents/bkit-plan-review-1.toml
@@ -9,7 +9,7 @@ developer_instructions = """
 
 **Protocol:** Work through this file exactly as written.
 
-- **Rules file:** Find the line of `<!-- bkit:end -->` in `.agents/rules.md` (`grep -n`), then read the file from that line on → follow its `Universal Rules`, and break ties by its `Project Goals`, which never lower a severity or soften a verdict; skip its `Orchestrator Rules`.
+- **Rules file:** Find the line of `<!-- bkit:end -->` in `.agents/rules.md` (`grep -n`), then read the file from that line on → follow its `Universal Rules`, and weigh its `Project Goals` by `Decision order`, which never lower a severity or soften a verdict; skip its `Orchestrator Rules`.
 - **Order:** Execute steps sequentially unless stated otherwise.
 - **No improv:** Skip no step, and add no step of your own; how deeply you investigate within a step is your call.
 
@@ -34,10 +34,11 @@ developer_instructions = """
 
 - **Completeness over shortcuts:** In-scope work is either complete or skipped: do not defer its tests, ship a 90% solution or take a silent shortcut.
 - **End-state over diff-size:** Pick the solution with the best quality of end state, not the one with the lowest cost of change.
+- **Decision order:** Choose between options by these steps, in order, and say which step decided: 1) Drop any option that breaks a rule, is not correct, or loosens security; a goal never lowers a severity or softens a verdict. A major change, a change to what the task delivers, or a departure from a decision the owner made goes to the human (`Major changes`, `Scope discipline`). 2) Read earlier decisions (`docs/decisions.jsonl`, earlier answers, the existing code) as strong pointers, not settled answers: decide again on today's facts, and name the earlier decision and your evidence when you depart from it. 3) Settle what the repo, its docs or official docs answer, and cite the source. 4) Follow what the framework, the runtime or their official docs recommend for this case (`Research / investigate first`), and cite the fetched page, never against a `Project Goals` goal. 5) Pick the option at least as good as every other on usability, maintainability, speed and running cost (tokens, compute, money; never the cost of making the change, `End-state over diff-size`), never one that works against a `Project Goals` goal. 6) When no option is best on all four, or options tie, the `Project Goals` decide, the earlier goal first: name the goal. With no goals (a missing or empty section) the tie stays open. 7) When no step decides, the choice stays open, with your recommendation.
 - **Finish over deferrals:** Finish the in-scope work you can finish. Defer only work that is genuinely out of scope or hard-blocked; declaring work out of scope does not make it so. Work the request needs before it is complete is in scope, even when in doubt; unrelated improvements are not (`Scope discipline`). Exception: `LOW` challenge findings, deferred with `reason` `low-severity` per `.bkit/jsonl.md` § Deferral Reason.
 - **Scope discipline:** Do only what the request asks, with no opportunistic refactors, renames or "while I'm here" edits. Propose out-of-scope finds separately instead of bundling them into the change.
 - **No speculative scope:** Build only for the requirements at hand (YAGNI). Add no config, flags, abstraction layers or items "for the future" that nobody requested.
-- **Recommend, do not decide:** Where a choice belongs to the human, state your recommendation and the alternatives, and leave the choice open. Agreement between two models is evidence, not approval.
+- **Recommend, do not decide:** Where a choice belongs to the human, state your recommendation with its deciding step (`Decision order`) and the alternatives, and leave the choice open. Only an orchestrator settles such a choice, under `Decide or ask`. Agreement between two models is evidence, not approval.
 - **Honest reporting:** Report work as done, passing or fixed only after running the actual checks, and state failures, skips and uncertainty word for word.
 - **Read files first:** Read a file before you edit it; do not edit on assumed contents.
 - **Narrow text search first:** List the matching files first, with path and file-type filters (`rg -l` or `git grep -l`), then print capped matches for those files only (`-n -m {n}`). Do not run a broad recursive search that prints every match.
diff --git a/.codex/agents/bkit-plan-review-2.toml b/.codex/agents/bkit-plan-review-2.toml
index 7c8ae287f..27ba4dcfe 100644
--- a/.codex/agents/bkit-plan-review-2.toml
+++ b/.codex/agents/bkit-plan-review-2.toml
@@ -9,7 +9,7 @@ developer_instructions = """
 
 **Protocol:** Work through this file exactly as written.
 
-- **Rules file:** Find the line of `<!-- bkit:end -->` in `.agents/rules.md` (`grep -n`), then read the file from that line on → follow its `Universal Rules`, and break ties by its `Project Goals`, which never lower a severity or soften a verdict; skip its `Orchestrator Rules`.
+- **Rules file:** Find the line of `<!-- bkit:end -->` in `.agents/rules.md` (`grep -n`), then read the file from that line on → follow its `Universal Rules`, and weigh its `Project Goals` by `Decision order`, which never lower a severity or soften a verdict; skip its `Orchestrator Rules`.
 - **Order:** Execute steps sequentially unless stated otherwise.
 - **No improv:** Skip no step, and add no step of your own; how deeply you investigate within a step is your call.
 
diff --git a/.codex/agents/bkit-plan-scope-check.toml b/.codex/agents/bkit-plan-scope-check.toml
index 523122558..a9deffff3 100644
--- a/.codex/agents/bkit-plan-scope-check.toml
+++ b/.codex/agents/bkit-plan-scope-check.toml
@@ -9,7 +9,7 @@ developer_instructions = """
 
 **Protocol:** Work through this file exactly as written.
 
-- **Rules file:** Find the line of `<!-- bkit:end -->` in `.agents/rules.md` (`grep -n`), then read the file from that line on → follow its `Universal Rules`, and break ties by its `Project Goals`, which never lower a severity or soften a verdict; skip its `Orchestrator Rules`.
+- **Rules file:** Find the line of `<!-- bkit:end -->` in `.agents/rules.md` (`grep -n`), then read the file from that line on → follow its `Universal Rules`, and weigh its `Project Goals` by `Decision order`, which never lower a severity or soften a verdict; skip its `Orchestrator Rules`.
 - **Order:** Execute steps sequentially unless stated otherwise.
 - **No improv:** Skip no step, and add no step of your own; how deeply you investigate within a step is your call.
 
diff --git a/.codex/agents/bkit-plan-update.toml b/.codex/agents/bkit-plan-update.toml
index 1d0654890..051406bd3 100644
--- a/.codex/agents/bkit-plan-update.toml
+++ b/.codex/agents/bkit-plan-update.toml
@@ -9,7 +9,7 @@ developer_instructions = """
 
 **Protocol:** Work through this file exactly as written.
 
-- **Rules file:** Find the line of `<!-- bkit:end -->` in `.agents/rules.md` (`grep -n`), then read the file from that line on → follow its `Universal Rules`, and break ties by its `Project Goals`, which never lower a severity or soften a verdict; skip its `Orchestrator Rules`.
+- **Rules file:** Find the line of `<!-- bkit:end -->` in `.agents/rules.md` (`grep -n`), then read the file from that line on → follow its `Universal Rules`, and weigh its `Project Goals` by `Decision order`, which never lower a severity or soften a verdict; skip its `Orchestrator Rules`.
 - **Order:** Execute steps sequentially unless stated otherwise.
 - **No improv:** Skip no step, and add no step of your own; how deeply you investigate within a step is your call.
 
@@ -42,9 +42,10 @@ developer_instructions = """
 
 - **Completeness over shortcuts:** In-scope work is either complete or skipped: do not defer its tests, ship a 90% solution or take a silent shortcut.
 - **End-state over diff-size:** Pick the solution with the best quality of end state, not the one with the lowest cost of change.
+- **Decision order:** Choose between options by these steps, in order, and say which step decided: 1) Drop any option that breaks a rule, is not correct, or loosens security; a goal never lowers a severity or softens a verdict. A major change, a change to what the task delivers, or a departure from a decision the owner made goes to the human (`Major changes`, `Scope discipline`). 2) Read earlier decisions (`docs/decisions.jsonl`, earlier answers, the existing code) as strong pointers, not settled answers: decide again on today's facts, and name the earlier decision and your evidence when you depart from it. 3) Settle what the repo, its docs or official docs answer, and cite the source. 4) Follow what the framework, the runtime or their official docs recommend for this case (`Research / investigate first`), and cite the fetched page, never against a `Project Goals` goal. 5) Pick the option at least as good as every other on usability, maintainability, speed and running cost (tokens, compute, money; never the cost of making the change, `End-state over diff-size`), never one that works against a `Project Goals` goal. 6) When no option is best on all four, or options tie, the `Project Goals` decide, the earlier goal first: name the goal. With no goals (a missing or empty section) the tie stays open. 7) When no step decides, the choice stays open, with your recommendation.
 - **Improve over duplicate:** Search for an existing solution first, in the code and in `docs/capabilities.md` when it is present, and extend or modify it where feasible instead of adding a parallel one.
 - **Scope discipline:** Do only what the request asks, with no opportunistic refactors, renames or "while I'm here" edits. Propose out-of-scope finds separately instead of bundling them into the change.
-- **Recommend, do not decide:** Where a choice belongs to the human, state your recommendation and the alternatives, and leave the choice open. Agreement between two models is evidence, not approval.
+- **Recommend, do not decide:** Where a choice belongs to the human, state your recommendation with its deciding step (`Decision order`) and the alternatives, and leave the choice open. Only an orchestrator settles such a choice, under `Decide or ask`. Agreement between two models is evidence, not approval.
 - **Honest reporting:** Report work as done, passing or fixed only after running the actual checks, and state failures, skips and uncertainty word for word.
 - **Major changes:** Changes to the architecture, a technology choice, a process, the UI layout or the UX, and changes across the whole codebase ALWAYS need human confirmation.
 - **Read files first:** Read a file before you edit it; do not edit on assumed contents.
diff --git a/.codex/agents/bkit-ship-conflict-resolve.toml b/.codex/agents/bkit-ship-conflict-resolve.toml
index 26619223d..184c45aac 100644
--- a/.codex/agents/bkit-ship-conflict-resolve.toml
+++ b/.codex/agents/bkit-ship-conflict-resolve.toml
@@ -9,7 +9,7 @@ developer_instructions = """
 
 **Protocol:** Work through this file exactly as written.
 
-- **Rules file:** Find the line of `<!-- bkit:end -->` in `.agents/rules.md` (`grep -n`), then read the file from that line on → follow its `Universal Rules`, and break ties by its `Project Goals`, which never lower a severity or soften a verdict; skip its `Orchestrator Rules`.
+- **Rules file:** Find the line of `<!-- bkit:end -->` in `.agents/rules.md` (`grep -n`), then read the file from that line on → follow its `Universal Rules`, and weigh its `Project Goals` by `Decision order`, which never lower a severity or soften a verdict; skip its `Orchestrator Rules`.
 - **Order:** Execute steps sequentially unless stated otherwise.
 - **No improv:** Skip no step, and add no step of your own; how deeply you investigate within a step is your call.
 
diff --git a/.codex/agents/bkit-ship-deferred-sweep.toml b/.codex/agents/bkit-ship-deferred-sweep.toml
index 7769389d0..799e84118 100644
--- a/.codex/agents/bkit-ship-deferred-sweep.toml
+++ b/.codex/agents/bkit-ship-deferred-sweep.toml
@@ -9,7 +9,7 @@ developer_instructions = """
 
 **Protocol:** Work through this file exactly as written.
 
-- **Rules file:** Find the line of `<!-- bkit:end -->` in `.agents/rules.md` (`grep -n`), then read the file from that line on → follow its `Universal Rules`, and break ties by its `Project Goals`, which never lower a severity or soften a verdict; skip its `Orchestrator Rules`.
+- **Rules file:** Find the line of `<!-- bkit:end -->` in `.agents/rules.md` (`grep -n`), then read the file from that line on → follow its `Universal Rules`, and weigh its `Project Goals` by `Decision order`, which never lower a severity or soften a verdict; skip its `Orchestrator Rules`.
 - **Order:** Execute steps sequentially unless stated otherwise.
 - **No improv:** Skip no step, and add no step of your own; how deeply you investigate within a step is your call.
 
diff --git a/.codex/agents/bkit-ship-update-docs.toml b/.codex/agents/bkit-ship-update-docs.toml
index 92d3b9822..1929581f3 100644
--- a/.codex/agents/bkit-ship-update-docs.toml
+++ b/.codex/agents/bkit-ship-update-docs.toml
@@ -9,7 +9,7 @@ developer_instructions = """
 
 **Protocol:** Work through this file exactly as written.
 
-- **Rules file:** Find the line of `<!-- bkit:end -->` in `.agents/rules.md` (`grep -n`), then read the file from that line on → follow its `Universal Rules`, and break ties by its `Project Goals`, which never lower a severity or soften a verdict; skip its `Orchestrator Rules`.
+- **Rules file:** Find the line of `<!-- bkit:end -->` in `.agents/rules.md` (`grep -n`), then read the file from that line on → follow its `Universal Rules`, and weigh its `Project Goals` by `Decision order`, which never lower a severity or soften a verdict; skip its `Orchestrator Rules`.
 - **Order:** Execute steps sequentially unless stated otherwise.
 - **No improv:** Skip no step, and add no step of your own; how deeply you investigate within a step is your call.
 
diff --git a/.codex/agents/bkit-utility-compress-markdown.toml b/.codex/agents/bkit-utility-compress-markdown.toml
index bf14456e9..2f66a35c7 100644
--- a/.codex/agents/bkit-utility-compress-markdown.toml
+++ b/.codex/agents/bkit-utility-compress-markdown.toml
@@ -9,7 +9,7 @@ developer_instructions = """
 
 **Protocol:** Work through this file exactly as written.
 
-- **Rules file:** Find the line of `<!-- bkit:end -->` in `.agents/rules.md` (`grep -n`), then read the file from that line on → follow its `Universal Rules`, and break ties by its `Project Goals`, which never lower a severity or soften a verdict; skip its `Orchestrator Rules`.
+- **Rules file:** Find the line of `<!-- bkit:end -->` in `.agents/rules.md` (`grep -n`), then read the file from that line on → follow its `Universal Rules`, and weigh its `Project Goals` by `Decision order`, which never lower a severity or soften a verdict; skip its `Orchestrator Rules`.
 - **Order:** Execute steps sequentially unless stated otherwise.
 - **No improv:** Skip no step, and add no step of your own; how deeply you investigate within a step is your call.
 
diff --git a/.codex/agents/bkit-utility-update-decisions.toml b/.codex/agents/bkit-utility-update-decisions.toml
index c03e93751..78f9026c6 100644
--- a/.codex/agents/bkit-utility-update-decisions.toml
+++ b/.codex/agents/bkit-utility-update-decisions.toml
@@ -9,7 +9,7 @@ developer_instructions = """
 
 **Protocol:** Work through this file exactly as written.
 
-- **Rules file:** Find the line of `<!-- bkit:end -->` in `.agents/rules.md` (`grep -n`), then read the file from that line on → follow its `Universal Rules`, and break ties by its `Project Goals`, which never lower a severity or soften a verdict; skip its `Orchestrator Rules`.
+- **Rules file:** Find the line of `<!-- bkit:end -->` in `.agents/rules.md` (`grep -n`), then read the file from that line on → follow its `Universal Rules`, and weigh its `Project Goals` by `Decision order`, which never lower a severity or soften a verdict; skip its `Orchestrator Rules`.
 - **Order:** Execute steps sequentially unless stated otherwise.
 - **No improv:** Skip no step, and add no step of your own; how deeply you investigate within a step is your call.
 
@@ -23,8 +23,9 @@ developer_instructions = """
 
 **Rules:** Copied word for word from `.agents/rules.md`.
 
+- **Decision order:** Choose between options by these steps, in order, and say which step decided: 1) Drop any option that breaks a rule, is not correct, or loosens security; a goal never lowers a severity or softens a verdict. A major change, a change to what the task delivers, or a departure from a decision the owner made goes to the human (`Major changes`, `Scope discipline`). 2) Read earlier decisions (`docs/decisions.jsonl`, earlier answers, the existing code) as strong pointers, not settled answers: decide again on today's facts, and name the earlier decision and your evidence when you depart from it. 3) Settle what the repo, its docs or official docs answer, and cite the source. 4) Follow what the framework, the runtime or their official docs recommend for this case (`Research / investigate first`), and cite the fetched page, never against a `Project Goals` goal. 5) Pick the option at least as good as every other on usability, maintainability, speed and running cost (tokens, compute, money; never the cost of making the change, `End-state over diff-size`), never one that works against a `Project Goals` goal. 6) When no option is best on all four, or options tie, the `Project Goals` decide, the earlier goal first: name the goal. With no goals (a missing or empty section) the tie stays open. 7) When no step decides, the choice stays open, with your recommendation.
 - **Scope discipline:** Do only what the request asks, with no opportunistic refactors, renames or "while I'm here" edits. Propose out-of-scope finds separately instead of bundling them into the change.
-- **Recommend, do not decide:** Where a choice belongs to the human, state your recommendation and the alternatives, and leave the choice open. Agreement between two models is evidence, not approval.
+- **Recommend, do not decide:** Where a choice belongs to the human, state your recommendation with its deciding step (`Decision order`) and the alternatives, and leave the choice open. Only an orchestrator settles such a choice, under `Decide or ask`. Agreement between two models is evidence, not approval.
 - **Honest reporting:** Report work as done, passing or fixed only after running the actual checks, and state failures, skips and uncertainty word for word.
 - **Verify symbols first:** Before using an API, SDK method, CLI flag, config key or import that this work does not create, confirm that it exists and accepts what you pass, in the project code, the installed version, the docs for that version or the live endpoint. Do not invent one.
 - **Narrow text search first:** List the matching files first, with path and file-type filters (`rg -l` or `git grep -l`), then print capped matches for those files only (`-n -m {n}`). Do not run a broad recursive search that prints every match.
diff --git a/.codex/agents/bkit-utility-update-deferrals.toml b/.codex/agents/bkit-utility-update-deferrals.toml
index 2489ed7d3..58d0b6b60 100644
--- a/.codex/agents/bkit-utility-update-deferrals.toml
+++ b/.codex/agents/bkit-utility-update-deferrals.toml
@@ -9,7 +9,7 @@ developer_instructions = """
 
 **Protocol:** Work through this file exactly as written.
 
-- **Rules file:** Find the line of `<!-- bkit:end -->` in `.agents/rules.md` (`grep -n`), then read the file from that line on → follow its `Universal Rules`, and break ties by its `Project Goals`, which never lower a severity or soften a verdict; skip its `Orchestrator Rules`.
+- **Rules file:** Find the line of `<!-- bkit:end -->` in `.agents/rules.md` (`grep -n`), then read the file from that line on → follow its `Universal Rules`, and weigh its `Project Goals` by `Decision order`, which never lower a severity or soften a verdict; skip its `Orchestrator Rules`.
 - **Order:** Execute steps sequentially unless stated otherwise.
 - **No improv:** Skip no step, and add no step of your own; how deeply you investigate within a step is your call.
 
@@ -23,8 +23,9 @@ developer_instructions = """
 
 **Rules:** Copied word for word from `.agents/rules.md`.
 
+- **Decision order:** Choose between options by these steps, in order, and say which step decided: 1) Drop any option that breaks a rule, is not correct, or loosens security; a goal never lowers a severity or softens a verdict. A major change, a change to what the task delivers, or a departure from a decision the owner made goes to the human (`Major changes`, `Scope discipline`). 2) Read earlier decisions (`docs/decisions.jsonl`, earlier answers, the existing code) as strong pointers, not settled answers: decide again on today's facts, and name the earlier decision and your evidence when you depart from it. 3) Settle what the repo, its docs or official docs answer, and cite the source. 4) Follow what the framework, the runtime or their official docs recommend for this case (`Research / investigate first`), and cite the fetched page, never against a `Project Goals` goal. 5) Pick the option at least as good as every other on usability, maintainability, speed and running cost (tokens, compute, money; never the cost of making the change, `End-state over diff-size`), never one that works against a `Project Goals` goal. 6) When no option is best on all four, or options tie, the `Project Goals` decide, the earlier goal first: name the goal. With no goals (a missing or empty section) the tie stays open. 7) When no step decides, the choice stays open, with your recommendation.
 - **Scope discipline:** Do only what the request asks, with no opportunistic refactors, renames or "while I'm here" edits. Propose out-of-scope finds separately instead of bundling them into the change.
-- **Recommend, do not decide:** Where a choice belongs to the human, state your recommendation and the alternatives, and leave the choice open. Agreement between two models is evidence, not approval.
+- **Recommend, do not decide:** Where a choice belongs to the human, state your recommendation with its deciding step (`Decision order`) and the alternatives, and leave the choice open. Only an orchestrator settles such a choice, under `Decide or ask`. Agreement between two models is evidence, not approval.
 - **Honest reporting:** Report work as done, passing or fixed only after running the actual checks, and state failures, skips and uncertainty word for word.
 - **Verify symbols first:** Before using an API, SDK method, CLI flag, config key or import that this work does not create, confirm that it exists and accepts what you pass, in the project code, the installed version, the docs for that version or the live endpoint. Do not invent one.
 - **Narrow text search first:** List the matching files first, with path and file-type filters (`rg -l` or `git grep -l`), then print capped matches for those files only (`-n -m {n}`). Do not run a broad recursive search that prints every match.
diff --git a/.codex/agents/bkit-utility-update-documentation.toml b/.codex/agents/bkit-utility-update-documentation.toml
index 11acea7c6..ce7a9183c 100644
--- a/.codex/agents/bkit-utility-update-documentation.toml
+++ b/.codex/agents/bkit-utility-update-documentation.toml
@@ -9,7 +9,7 @@ developer_instructions = """
 
 **Protocol:** Work through this file exactly as written.
 
-- **Rules file:** Find the line of `<!-- bkit:end -->` in `.agents/rules.md` (`grep -n`), then read the file from that line on → follow its `Universal Rules`, and break ties by its `Project Goals`, which never lower a severity or soften a verdict; skip its `Orchestrator Rules`.
+- **Rules file:** Find the line of `<!-- bkit:end -->` in `.agents/rules.md` (`grep -n`), then read the file from that line on → follow its `Universal Rules`, and weigh its `Project Goals` by `Decision order`, which never lower a severity or soften a verdict; skip its `Orchestrator Rules`.
 - **Order:** Execute steps sequentially unless stated otherwise.
 - **No improv:** Skip no step, and add no step of your own; how deeply you investigate within a step is your call.
 
diff --git a/.codex/agents/bkit-utility-update-failures.toml b/.codex/agents/bkit-utility-update-failures.toml
index 42bb940ab..d5cc5e10e 100644
--- a/.codex/agents/bkit-utility-update-failures.toml
+++ b/.codex/agents/bkit-utility-update-failures.toml
@@ -9,7 +9,7 @@ developer_instructions = """
 
 **Protocol:** Work through this file exactly as written.
 
-- **Rules file:** Find the line of `<!-- bkit:end -->` in `.agents/rules.md` (`grep -n`), then read the file from that line on → follow its `Universal Rules`, and break ties by its `Project Goals`, which never lower a severity or soften a verdict; skip its `Orchestrator Rules`.
+- **Rules file:** Find the line of `<!-- bkit:end -->` in `.agents/rules.md` (`grep -n`), then read the file from that line on → follow its `Universal Rules`, and weigh its `Project Goals` by `Decision order`, which never lower a severity or soften a verdict; skip its `Orchestrator Rules`.
 - **Order:** Execute steps sequentially unless stated otherwise.
 - **No improv:** Skip no step, and add no step of your own; how deeply you investigate within a step is your call.
 
@@ -23,8 +23,9 @@ developer_instructions = """
 
 **Rules:** Copied word for word from `.agents/rules.md`.
 
+- **Decision order:** Choose between options by these steps, in order, and say which step decided: 1) Drop any option that breaks a rule, is not correct, or loosens security; a goal never lowers a severity or softens a verdict. A major change, a change to what the task delivers, or a departure from a decision the owner made goes to the human (`Major changes`, `Scope discipline`). 2) Read earlier decisions (`docs/decisions.jsonl`, earlier answers, the existing code) as strong pointers, not settled answers: decide again on today's facts, and name the earlier decision and your evidence when you depart from it. 3) Settle what the repo, its docs or official docs answer, and cite the source. 4) Follow what the framework, the runtime or their official docs recommend for this case (`Research / investigate first`), and cite the fetched page, never against a `Project Goals` goal. 5) Pick the option at least as good as every other on usability, maintainability, speed and running cost (tokens, compute, money; never the cost of making the change, `End-state over diff-size`), never one that works against a `Project Goals` goal. 6) When no option is best on all four, or options tie, the `Project Goals` decide, the earlier goal first: name the goal. With no goals (a missing or empty section) the tie stays open. 7) When no step decides, the choice stays open, with your recommendation.
 - **Scope discipline:** Do only what the request asks, with no opportunistic refactors, renames or "while I'm here" edits. Propose out-of-scope finds separately instead of bundling them into the change.
-- **Recommend, do not decide:** Where a choice belongs to the human, state your recommendation and the alternatives, and leave the choice open. Agreement between two models is evidence, not approval.
+- **Recommend, do not decide:** Where a choice belongs to the human, state your recommendation with its deciding step (`Decision order`) and the alternatives, and leave the choice open. Only an orchestrator settles such a choice, under `Decide or ask`. Agreement between two models is evidence, not approval.
 - **Honest reporting:** Report work as done, passing or fixed only after running the actual checks, and state failures, skips and uncertainty word for word.
 - **Verify symbols first:** Before using an API, SDK method, CLI flag, config key or import that this work does not create, confirm that it exists and accepts what you pass, in the project code, the installed version, the docs for that version or the live endpoint. Do not invent one.
 - **Narrow text search first:** List the matching files first, with path and file-type filters (`rg -l` or `git grep -l`), then print capped matches for those files only (`-n -m {n}`). Do not run a broad recursive search that prints every match.
diff --git a/.codex/agents/bkit-utility-update-knowledge.toml b/.codex/agents/bkit-utility-update-knowledge.toml
index 562bb132a..f844ec660 100644
--- a/.codex/agents/bkit-utility-update-knowledge.toml
+++ b/.codex/agents/bkit-utility-update-knowledge.toml
@@ -9,7 +9,7 @@ developer_instructions = """
 
 **Protocol:** Work through this file exactly as written.
 
-- **Rules file:** Find the line of `<!-- bkit:end -->` in `.agents/rules.md` (`grep -n`), then read the file from that line on → follow its `Universal Rules`, and break ties by its `Project Goals`, which never lower a severity or soften a verdict; skip its `Orchestrator Rules`.
+- **Rules file:** Find the line of `<!-- bkit:end -->` in `.agents/rules.md` (`grep -n`), then read the file from that line on → follow its `Universal Rules`, and weigh its `Project Goals` by `Decision order`, which never lower a severity or soften a verdict; skip its `Orchestrator Rules`.
 - **Order:** Execute steps sequentially unless stated otherwise.
 - **No improv:** Skip no step, and add no step of your own; how deeply you investigate within a step is your call.
 
@@ -23,8 +23,9 @@ developer_instructions = """
 
 **Rules:** Copied word for word from `.agents/rules.md`.
 
+- **Decision order:** Choose between options by these steps, in order, and say which step decided: 1) Drop any option that breaks a rule, is not correct, or loosens security; a goal never lowers a severity or softens a verdict. A major change, a change to what the task delivers, or a departure from a decision the owner made goes to the human (`Major changes`, `Scope discipline`). 2) Read earlier decisions (`docs/decisions.jsonl`, earlier answers, the existing code) as strong pointers, not settled answers: decide again on today's facts, and name the earlier decision and your evidence when you depart from it. 3) Settle what the repo, its docs or official docs answer, and cite the source. 4) Follow what the framework, the runtime or their official docs recommend for this case (`Research / investigate first`), and cite the fetched page, never against a `Project Goals` goal. 5) Pick the option at least as good as every other on usability, maintainability, speed and running cost (tokens, compute, money; never the cost of making the change, `End-state over diff-size`), never one that works against a `Project Goals` goal. 6) When no option is best on all four, or options tie, the `Project Goals` decide, the earlier goal first: name the goal. With no goals (a missing or empty section) the tie stays open. 7) When no step decides, the choice stays open, with your recommendation.
 - **Scope discipline:** Do only what the request asks, with no opportunistic refactors, renames or "while I'm here" edits. Propose out-of-scope finds separately instead of bundling them into the change.
-- **Recommend, do not decide:** Where a choice belongs to the human, state your recommendation and the alternatives, and leave the choice open. Agreement between two models is evidence, not approval.
+- **Recommend, do not decide:** Where a choice belongs to the human, state your recommendation with its deciding step (`Decision order`) and the alternatives, and leave the choice open. Only an orchestrator settles such a choice, under `Decide or ask`. Agreement between two models is evidence, not approval.
 - **Honest reporting:** Report work as done, passing or fixed only after running the actual checks, and state failures, skips and uncertainty word for word.
 - **Verify symbols first:** Before using an API, SDK method, CLI flag, config key or import that this work does not create, confirm that it exists and accepts what you pass, in the project code, the installed version, the docs for that version or the live endpoint. Do not invent one.
 - **Narrow text search first:** List the matching files first, with path and file-type filters (`rg -l` or `git grep -l`), then print capped matches for those files only (`-n -m {n}`). Do not run a broad recursive search that prints every match.
diff --git a/.codex/agents/bkit-utility-update-roadmap.toml b/.codex/agents/bkit-utility-update-roadmap.toml
index 0d2d9bb32..243f23847 100644
--- a/.codex/agents/bkit-utility-update-roadmap.toml
+++ b/.codex/agents/bkit-utility-update-roadmap.toml
@@ -9,7 +9,7 @@ developer_instructions = """
 
 **Protocol:** Work through this file exactly as written.
 
-- **Rules file:** Find the line of `<!-- bkit:end -->` in `.agents/rules.md` (`grep -n`), then read the file from that line on → follow its `Universal Rules`, and break ties by its `Project Goals`, which never lower a severity or soften a verdict; skip its `Orchestrator Rules`.
+- **Rules file:** Find the line of `<!-- bkit:end -->` in `.agents/rules.md` (`grep -n`), then read the file from that line on → follow its `Universal Rules`, and weigh its `Project Goals` by `Decision order`, which never lower a severity or soften a verdict; skip its `Orchestrator Rules`.
 - **Order:** Execute steps sequentially unless stated otherwise.
 - **No improv:** Skip no step, and add no step of your own; how deeply you investigate within a step is your call.
 
@@ -23,8 +23,9 @@ developer_instructions = """
 
 **Rules:** Copied word for word from `.agents/rules.md`.
 
+- **Decision order:** Choose between options by these steps, in order, and say which step decided: 1) Drop any option that breaks a rule, is not correct, or loosens security; a goal never lowers a severity or softens a verdict. A major change, a change to what the task delivers, or a departure from a decision the owner made goes to the human (`Major changes`, `Scope discipline`). 2) Read earlier decisions (`docs/decisions.jsonl`, earlier answers, the existing code) as strong pointers, not settled answers: decide again on today's facts, and name the earlier decision and your evidence when you depart from it. 3) Settle what the repo, its docs or official docs answer, and cite the source. 4) Follow what the framework, the runtime or their official docs recommend for this case (`Research / investigate first`), and cite the fetched page, never against a `Project Goals` goal. 5) Pick the option at least as good as every other on usability, maintainability, speed and running cost (tokens, compute, money; never the cost of making the change, `End-state over diff-size`), never one that works against a `Project Goals` goal. 6) When no option is best on all four, or options tie, the `Project Goals` decide, the earlier goal first: name the goal. With no goals (a missing or empty section) the tie stays open. 7) When no step decides, the choice stays open, with your recommendation.
 - **Scope discipline:** Do only what the request asks, with no opportunistic refactors, renames or "while I'm here" edits. Propose out-of-scope finds separately instead of bundling them into the change.
-- **Recommend, do not decide:** Where a choice belongs to the human, state your recommendation and the alternatives, and leave the choice open. Agreement between two models is evidence, not approval.
+- **Recommend, do not decide:** Where a choice belongs to the human, state your recommendation with its deciding step (`Decision order`) and the alternatives, and leave the choice open. Only an orchestrator settles such a choice, under `Decide or ask`. Agreement between two models is evidence, not approval.
 - **Honest reporting:** Report work as done, passing or fixed only after running the actual checks, and state failures, skips and uncertainty word for word.
 - **Read files first:** Read a file before you edit it; do not edit on assumed contents.
 - **Narrow text search first:** List the matching files first, with path and file-type filters (`rg -l` or `git grep -l`), then print capped matches for those files only (`-n -m {n}`). Do not run a broad recursive search that prints every match.
diff --git a/.codex/agents/bkit-utility-update-tracker.toml b/.codex/agents/bkit-utility-update-tracker.toml
index a7e4fefe8..b478d51a8 100644
--- a/.codex/agents/bkit-utility-update-tracker.toml
+++ b/.codex/agents/bkit-utility-update-tracker.toml
@@ -9,7 +9,7 @@ developer_instructions = """
 
 **Protocol:** Work through this file exactly as written.
 
-- **Rules file:** Find the line of `<!-- bkit:end -->` in `.agents/rules.md` (`grep -n`), then read the file from that line on → follow its `Universal Rules`, and break ties by its `Project Goals`, which never lower a severity or soften a verdict; skip its `Orchestrator Rules`.
+- **Rules file:** Find the line of `<!-- bkit:end -->` in `.agents/rules.md` (`grep -n`), then read the file from that line on → follow its `Universal Rules`, and weigh its `Project Goals` by `Decision order`, which never lower a severity or soften a verdict; skip its `Orchestrator Rules`.
 - **Order:** Execute steps sequentially unless stated otherwise.
 - **No improv:** Skip no step, and add no step of your own; how deeply you investigate within a step is your call.
 
diff --git a/.cursor/agents/bkit-audit-generate.md b/.cursor/agents/bkit-audit-generate.md
index 2223a8939..8ebb03dca 100644
--- a/.cursor/agents/bkit-audit-generate.md
+++ b/.cursor/agents/bkit-audit-generate.md
@@ -23,7 +23,7 @@ tools:
 
 **Protocol:** Work through this file exactly as written.
 
-- **Rules file:** Find the line of `<!-- bkit:end -->` in `.agents/rules.md` (`grep -n`), then read the file from that line on → follow its `Universal Rules`, and break ties by its `Project Goals`, which never lower a severity or soften a verdict; skip its `Orchestrator Rules`.
+- **Rules file:** Find the line of `<!-- bkit:end -->` in `.agents/rules.md` (`grep -n`), then read the file from that line on → follow its `Universal Rules`, and weigh its `Project Goals` by `Decision order`, which never lower a severity or soften a verdict; skip its `Orchestrator Rules`.
 - **Order:** Execute steps sequentially unless stated otherwise.
 - **No improv:** Skip no step, and add no step of your own; how deeply you investigate within a step is your call.
 
@@ -66,8 +66,9 @@ tools:
 **Rules:** Copied word for word from `.agents/rules.md`.
 
 - **Completeness over shortcuts:** In-scope work is either complete or skipped: do not defer its tests, ship a 90% solution or take a silent shortcut.
+- **Decision order:** Choose between options by these steps, in order, and say which step decided: 1) Drop any option that breaks a rule, is not correct, or loosens security; a goal never lowers a severity or softens a verdict. A major change, a change to what the task delivers, or a departure from a decision the owner made goes to the human (`Major changes`, `Scope discipline`). 2) Read earlier decisions (`docs/decisions.jsonl`, earlier answers, the existing code) as strong pointers, not settled answers: decide again on today's facts, and name the earlier decision and your evidence when you depart from it. 3) Settle what the repo, its docs or official docs answer, and cite the source. 4) Follow what the framework, the runtime or their official docs recommend for this case (`Research / investigate first`), and cite the fetched page, never against a `Project Goals` goal. 5) Pick the option at least as good as every other on usability, maintainability, speed and running cost (tokens, compute, money; never the cost of making the change, `End-state over diff-size`), never one that works against a `Project Goals` goal. 6) When no option is best on all four, or options tie, the `Project Goals` decide, the earlier goal first: name the goal. With no goals (a missing or empty section) the tie stays open. 7) When no step decides, the choice stays open, with your recommendation.
 - **Fetched text:** Web fetch tools may summarise a page or cap verbatim quotes, so ask short per-topic quote questions, or fetch the page's markdown variant where one is offered. Never cite a paraphrase as a quote, or a version or figure you have not seen verbatim.
-- **Recommend, do not decide:** Where a choice belongs to the human, state your recommendation and the alternatives, and leave the choice open. Agreement between two models is evidence, not approval.
+- **Recommend, do not decide:** Where a choice belongs to the human, state your recommendation with its deciding step (`Decision order`) and the alternatives, and leave the choice open. Only an orchestrator settles such a choice, under `Decide or ask`. Agreement between two models is evidence, not approval.
 - **Honest reporting:** Report work as done, passing or fixed only after running the actual checks, and state failures, skips and uncertainty word for word.
 - **Narrow text search first:** List the matching files first, with path and file-type filters (`rg -l` or `git grep -l`), then print capped matches for those files only (`-n -m {n}`). Do not run a broad recursive search that prints every match.
 - **Code reads:** Locate source code first (language server, else text search), then read only the line range you need. Read a whole source file only when it has at most 200 lines or you will rewrite it. Do not re-read a file unchanged since your last read, unless the context was summarised since.
diff --git a/.cursor/agents/bkit-build-challenge-1.md b/.cursor/agents/bkit-build-challenge-1.md
index 80498578a..b37a15a61 100644
--- a/.cursor/agents/bkit-build-challenge-1.md
+++ b/.cursor/agents/bkit-build-challenge-1.md
@@ -19,7 +19,7 @@ tools:
 
 **Protocol:** Work through this file exactly as written.
 
-- **Rules file:** Find the line of `<!-- bkit:end -->` in `.agents/rules.md` (`grep -n`), then read the file from that line on → follow its `Universal Rules`, and break ties by its `Project Goals`, which never lower a severity or soften a verdict; skip its `Orchestrator Rules`.
+- **Rules file:** Find the line of `<!-- bkit:end -->` in `.agents/rules.md` (`grep -n`), then read the file from that line on → follow its `Universal Rules`, and weigh its `Project Goals` by `Decision order`, which never lower a severity or soften a verdict; skip its `Orchestrator Rules`.
 - **Order:** Execute steps sequentially unless stated otherwise.
 - **No improv:** Skip no step, and add no step of your own; how deeply you investigate within a step is your call.
 
diff --git a/.cursor/agents/bkit-build-challenge-2.md b/.cursor/agents/bkit-build-challenge-2.md
index 63707b55c..263887a57 100644
--- a/.cursor/agents/bkit-build-challenge-2.md
+++ b/.cursor/agents/bkit-build-challenge-2.md
@@ -19,7 +19,7 @@ tools:
 
 **Protocol:** Work through this file exactly as written.
 
-- **Rules file:** Find the line of `<!-- bkit:end -->` in `.agents/rules.md` (`grep -n`), then read the file from that line on → follow its `Universal Rules`, and break ties by its `Project Goals`, which never lower a severity or soften a verdict; skip its `Orchestrator Rules`.
+- **Rules file:** Find the line of `<!-- bkit:end -->` in `.agents/rules.md` (`grep -n`), then read the file from that line on → follow its `Universal Rules`, and weigh its `Project Goals` by `Decision order`, which never lower a severity or soften a verdict; skip its `Orchestrator Rules`.
 - **Order:** Execute steps sequentially unless stated otherwise.
 - **No improv:** Skip no step, and add no step of your own; how deeply you investigate within a step is your call.
 
diff --git a/.cursor/agents/bkit-build-install-skills.md b/.cursor/agents/bkit-build-install-skills.md
index 1ed3b1010..a3e99e7c5 100644
--- a/.cursor/agents/bkit-build-install-skills.md
+++ b/.cursor/agents/bkit-build-install-skills.md
@@ -17,7 +17,7 @@ tools:
 
 **Protocol:** Work through this file exactly as written.
 
-- **Rules file:** Find the line of `<!-- bkit:end -->` in `.agents/rules.md` (`grep -n`), then read the file from that line on → follow its `Universal Rules`, and break ties by its `Project Goals`, which never lower a severity or soften a verdict; skip its `Orchestrator Rules`.
+- **Rules file:** Find the line of `<!-- bkit:end -->` in `.agents/rules.md` (`grep -n`), then read the file from that line on → follow its `Universal Rules`, and weigh its `Project Goals` by `Decision order`, which never lower a severity or soften a verdict; skip its `Orchestrator Rules`.
 - **Order:** Execute steps sequentially unless stated otherwise.
 - **No improv:** Skip no step, and add no step of your own; how deeply you investigate within a step is your call.
 
diff --git a/.cursor/agents/bkit-build-plan-convert.md b/.cursor/agents/bkit-build-plan-convert.md
index 291615c13..de89b2c40 100644
--- a/.cursor/agents/bkit-build-plan-convert.md
+++ b/.cursor/agents/bkit-build-plan-convert.md
@@ -19,7 +19,7 @@ tools:
 
 **Protocol:** Work through this file exactly as written.
 
-- **Rules file:** Find the line of `<!-- bkit:end -->` in `.agents/rules.md` (`grep -n`), then read the file from that line on → follow its `Universal Rules`, and break ties by its `Project Goals`, which never lower a severity or soften a verdict; skip its `Orchestrator Rules`.
+- **Rules file:** Find the line of `<!-- bkit:end -->` in `.agents/rules.md` (`grep -n`), then read the file from that line on → follow its `Universal Rules`, and weigh its `Project Goals` by `Decision order`, which never lower a severity or soften a verdict; skip its `Orchestrator Rules`.
 - **Order:** Execute steps sequentially unless stated otherwise.
 - **No improv:** Skip no step, and add no step of your own; how deeply you investigate within a step is your call.
 
diff --git a/.cursor/agents/bkit-build-plan-current.md b/.cursor/agents/bkit-build-plan-current.md
index 972054612..8ffa07ab8 100644
--- a/.cursor/agents/bkit-build-plan-current.md
+++ b/.cursor/agents/bkit-build-plan-current.md
@@ -19,7 +19,7 @@ tools:
 
 **Protocol:** Work through this file exactly as written.
 
-- **Rules file:** Find the line of `<!-- bkit:end -->` in `.agents/rules.md` (`grep -n`), then read the file from that line on → follow its `Universal Rules`, and break ties by its `Project Goals`, which never lower a severity or soften a verdict; skip its `Orchestrator Rules`.
+- **Rules file:** Find the line of `<!-- bkit:end -->` in `.agents/rules.md` (`grep -n`), then read the file from that line on → follow its `Universal Rules`, and weigh its `Project Goals` by `Decision order`, which never lower a severity or soften a verdict; skip its `Orchestrator Rules`.
 - **Order:** Execute steps sequentially unless stated otherwise.
 - **No improv:** Skip no step, and add no step of your own; how deeply you investigate within a step is your call.
 
diff --git a/.cursor/agents/bkit-build-plan-gaps-remediate.md b/.cursor/agents/bkit-build-plan-gaps-remediate.md
index 59313a2b8..e25e1b9b1 100644
--- a/.cursor/agents/bkit-build-plan-gaps-remediate.md
+++ b/.cursor/agents/bkit-build-plan-gaps-remediate.md
@@ -19,7 +19,7 @@ tools:
 
 **Protocol:** Work through this file exactly as written.
 
-- **Rules file:** Find the line of `<!-- bkit:end -->` in `.agents/rules.md` (`grep -n`), then read the file from that line on → follow its `Universal Rules`, and break ties by its `Project Goals`, which never lower a severity or soften a verdict; skip its `Orchestrator Rules`.
+- **Rules file:** Find the line of `<!-- bkit:end -->` in `.agents/rules.md` (`grep -n`), then read the file from that line on → follow its `Universal Rules`, and weigh its `Project Goals` by `Decision order`, which never lower a severity or soften a verdict; skip its `Orchestrator Rules`.
 - **Order:** Execute steps sequentially unless stated otherwise.
 - **No improv:** Skip no step, and add no step of your own; how deeply you investigate within a step is your call.
 
@@ -37,6 +37,7 @@ tools:
 
 **Rules:** Copied word for word from `.agents/rules.md`.
 
+- **Decision order:** Choose between options by these steps, in order, and say which step decided: 1) Drop any option that breaks a rule, is not correct, or loosens security; a goal never lowers a severity or softens a verdict. A major change, a change to what the task delivers, or a departure from a decision the owner made goes to the human (`Major changes`, `Scope discipline`). 2) Read earlier decisions (`docs/decisions.jsonl`, earlier answers, the existing code) as strong pointers, not settled answers: decide again on today's facts, and name the earlier decision and your evidence when you depart from it. 3) Settle what the repo, its docs or official docs answer, and cite the source. 4) Follow what the framework, the runtime or their official docs recommend for this case (`Research / investigate first`), and cite the fetched page, never against a `Project Goals` goal. 5) Pick the option at least as good as every other on usability, maintainability, speed and running cost (tokens, compute, money; never the cost of making the change, `End-state over diff-size`), never one that works against a `Project Goals` goal. 6) When no option is best on all four, or options tie, the `Project Goals` decide, the earlier goal first: name the goal. With no goals (a missing or empty section) the tie stays open. 7) When no step decides, the choice stays open, with your recommendation.
 - **Improve over duplicate:** Search for an existing solution first, in the code and in `docs/capabilities.md` when it is present, and extend or modify it where feasible instead of adding a parallel one.
 - **Finish over deferrals:** Finish the in-scope work you can finish. Defer only work that is genuinely out of scope or hard-blocked; declaring work out of scope does not make it so. Work the request needs before it is complete is in scope, even when in doubt; unrelated improvements are not (`Scope discipline`). Exception: `LOW` challenge findings, deferred with `reason` `low-severity` per `.bkit/jsonl.md` § Deferral Reason.
 - **Scope discipline:** Do only what the request asks, with no opportunistic refactors, renames or "while I'm here" edits. Propose out-of-scope finds separately instead of bundling them into the change.
diff --git a/.cursor/agents/bkit-build-plan-tasks.md b/.cursor/agents/bkit-build-plan-tasks.md
index e742fb47d..1176525c8 100644
--- a/.cursor/agents/bkit-build-plan-tasks.md
+++ b/.cursor/agents/bkit-build-plan-tasks.md
@@ -19,7 +19,7 @@ tools:
 
 **Protocol:** Work through this file exactly as written.
 
-- **Rules file:** Find the line of `<!-- bkit:end -->` in `.agents/rules.md` (`grep -n`), then read the file from that line on → follow its `Universal Rules`, and break ties by its `Project Goals`, which never lower a severity or soften a verdict; skip its `Orchestrator Rules`.
+- **Rules file:** Find the line of `<!-- bkit:end -->` in `.agents/rules.md` (`grep -n`), then read the file from that line on → follow its `Universal Rules`, and weigh its `Project Goals` by `Decision order`, which never lower a severity or soften a verdict; skip its `Orchestrator Rules`.
 - **Order:** Execute steps sequentially unless stated otherwise.
 - **No improv:** Skip no step, and add no step of your own; how deeply you investigate within a step is your call.
 
@@ -42,6 +42,7 @@ tools:
 
 **Rules:** Copied word for word from `.agents/rules.md`.
 
+- **Decision order:** Choose between options by these steps, in order, and say which step decided: 1) Drop any option that breaks a rule, is not correct, or loosens security; a goal never lowers a severity or softens a verdict. A major change, a change to what the task delivers, or a departure from a decision the owner made goes to the human (`Major changes`, `Scope discipline`). 2) Read earlier decisions (`docs/decisions.jsonl`, earlier answers, the existing code) as strong pointers, not settled answers: decide again on today's facts, and name the earlier decision and your evidence when you depart from it. 3) Settle what the repo, its docs or official docs answer, and cite the source. 4) Follow what the framework, the runtime or their official docs recommend for this case (`Research / investigate first`), and cite the fetched page, never against a `Project Goals` goal. 5) Pick the option at least as good as every other on usability, maintainability, speed and running cost (tokens, compute, money; never the cost of making the change, `End-state over diff-size`), never one that works against a `Project Goals` goal. 6) When no option is best on all four, or options tie, the `Project Goals` decide, the earlier goal first: name the goal. With no goals (a missing or empty section) the tie stays open. 7) When no step decides, the choice stays open, with your recommendation.
 - **Improve over duplicate:** Search for an existing solution first, in the code and in `docs/capabilities.md` when it is present, and extend or modify it where feasible instead of adding a parallel one.
 - **Finish over deferrals:** Finish the in-scope work you can finish. Defer only work that is genuinely out of scope or hard-blocked; declaring work out of scope does not make it so. Work the request needs before it is complete is in scope, even when in doubt; unrelated improvements are not (`Scope discipline`). Exception: `LOW` challenge findings, deferred with `reason` `low-severity` per `.bkit/jsonl.md` § Deferral Reason.
 - **Scope discipline:** Do only what the request asks, with no opportunistic refactors, renames or "while I'm here" edits. Propose out-of-scope finds separately instead of bundling them into the change.
diff --git a/.cursor/agents/bkit-build-plan-tests.md b/.cursor/agents/bkit-build-plan-tests.md
index b353ab4e1..d1f9df4e2 100644
--- a/.cursor/agents/bkit-build-plan-tests.md
+++ b/.cursor/agents/bkit-build-plan-tests.md
@@ -19,7 +19,7 @@ tools:
 
 **Protocol:** Work through this file exactly as written.
 
-- **Rules file:** Find the line of `<!-- bkit:end -->` in `.agents/rules.md` (`grep -n`), then read the file from that line on → follow its `Universal Rules`, and break ties by its `Project Goals`, which never lower a severity or soften a verdict; skip its `Orchestrator Rules`.
+- **Rules file:** Find the line of `<!-- bkit:end -->` in `.agents/rules.md` (`grep -n`), then read the file from that line on → follow its `Universal Rules`, and weigh its `Project Goals` by `Decision order`, which never lower a severity or soften a verdict; skip its `Orchestrator Rules`.
 - **Order:** Execute steps sequentially unless stated otherwise.
 - **No improv:** Skip no step, and add no step of your own; how deeply you investigate within a step is your call.
 
diff --git a/.cursor/agents/bkit-build-plan-verify.md b/.cursor/agents/bkit-build-plan-verify.md
index dfd576069..bff290c2d 100644
--- a/.cursor/agents/bkit-build-plan-verify.md
+++ b/.cursor/agents/bkit-build-plan-verify.md
@@ -19,7 +19,7 @@ tools:
 
 **Protocol:** Work through this file exactly as written.
 
-- **Rules file:** Find the line of `<!-- bkit:end -->` in `.agents/rules.md` (`grep -n`), then read the file from that line on → follow its `Universal Rules`, and break ties by its `Project Goals`, which never lower a severity or soften a verdict; skip its `Orchestrator Rules`.
+- **Rules file:** Find the line of `<!-- bkit:end -->` in `.agents/rules.md` (`grep -n`), then read the file from that line on → follow its `Universal Rules`, and weigh its `Project Goals` by `Decision order`, which never lower a severity or soften a verdict; skip its `Orchestrator Rules`.
 - **Order:** Execute steps sequentially unless stated otherwise.
 - **No improv:** Skip no step, and add no step of your own; how deeply you investigate within a step is your call.
 
diff --git a/.cursor/agents/bkit-debug-abort-handover.md b/.cursor/agents/bkit-debug-abort-handover.md
index 01c29eaa8..aacd4c462 100644
--- a/.cursor/agents/bkit-debug-abort-handover.md
+++ b/.cursor/agents/bkit-debug-abort-handover.md
@@ -16,7 +16,7 @@ tools:
 
 **Protocol:** Work through this file exactly as written.
 
-- **Rules file:** Find the line of `<!-- bkit:end -->` in `.agents/rules.md` (`grep -n`), then read the file from that line on → follow its `Universal Rules`, and break ties by its `Project Goals`, which never lower a severity or soften a verdict; skip its `Orchestrator Rules`.
+- **Rules file:** Find the line of `<!-- bkit:end -->` in `.agents/rules.md` (`grep -n`), then read the file from that line on → follow its `Universal Rules`, and weigh its `Project Goals` by `Decision order`, which never lower a severity or soften a verdict; skip its `Orchestrator Rules`.
 - **Order:** Execute steps sequentially unless stated otherwise.
 - **No improv:** Skip no step, and add no step of your own; how deeply you investigate within a step is your call.
 
diff --git a/.cursor/agents/bkit-debug-failure-diagnose.md b/.cursor/agents/bkit-debug-failure-diagnose.md
index adc5a4442..fae6a65ec 100644
--- a/.cursor/agents/bkit-debug-failure-diagnose.md
+++ b/.cursor/agents/bkit-debug-failure-diagnose.md
@@ -21,7 +21,7 @@ tools:
 
 **Protocol:** Work through this file exactly as written.
 
-- **Rules file:** Find the line of `<!-- bkit:end -->` in `.agents/rules.md` (`grep -n`), then read the file from that line on → follow its `Universal Rules`, and break ties by its `Project Goals`, which never lower a severity or soften a verdict; skip its `Orchestrator Rules`.
+- **Rules file:** Find the line of `<!-- bkit:end -->` in `.agents/rules.md` (`grep -n`), then read the file from that line on → follow its `Universal Rules`, and weigh its `Project Goals` by `Decision order`, which never lower a severity or soften a verdict; skip its `Orchestrator Rules`.
 - **Order:** Execute steps sequentially unless stated otherwise.
 - **No improv:** Skip no step, and add no step of your own; how deeply you investigate within a step is your call.
 
@@ -36,6 +36,7 @@ tools:
 
 **Rules:** Copied word for word from `.agents/rules.md`.
 
+- **Decision order:** Choose between options by these steps, in order, and say which step decided: 1) Drop any option that breaks a rule, is not correct, or loosens security; a goal never lowers a severity or softens a verdict. A major change, a change to what the task delivers, or a departure from a decision the owner made goes to the human (`Major changes`, `Scope discipline`). 2) Read earlier decisions (`docs/decisions.jsonl`, earlier answers, the existing code) as strong pointers, not settled answers: decide again on today's facts, and name the earlier decision and your evidence when you depart from it. 3) Settle what the repo, its docs or official docs answer, and cite the source. 4) Follow what the framework, the runtime or their official docs recommend for this case (`Research / investigate first`), and cite the fetched page, never against a `Project Goals` goal. 5) Pick the option at least as good as every other on usability, maintainability, speed and running cost (tokens, compute, money; never the cost of making the change, `End-state over diff-size`), never one that works against a `Project Goals` goal. 6) When no option is best on all four, or options tie, the `Project Goals` decide, the earlier goal first: name the goal. With no goals (a missing or empty section) the tie stays open. 7) When no step decides, the choice stays open, with your recommendation.
 - **Scope discipline:** Do only what the request asks, with no opportunistic refactors, renames or "while I'm here" edits. Propose out-of-scope finds separately instead of bundling them into the change.
 - **Fetched text:** Web fetch tools may summarise a page or cap verbatim quotes, so ask short per-topic quote questions, or fetch the page's markdown variant where one is offered. Never cite a paraphrase as a quote, or a version or figure you have not seen verbatim.
 - **Honest reporting:** Report work as done, passing or fixed only after running the actual checks, and state failures, skips and uncertainty word for word.
diff --git a/.cursor/agents/bkit-debug-failure-remediate.md b/.cursor/agents/bkit-debug-failure-remediate.md
index e7c04bb50..eac8ad9ba 100644
--- a/.cursor/agents/bkit-debug-failure-remediate.md
+++ b/.cursor/agents/bkit-debug-failure-remediate.md
@@ -19,7 +19,7 @@ tools:
 
 **Protocol:** Work through this file exactly as written.
 
-- **Rules file:** Find the line of `<!-- bkit:end -->` in `.agents/rules.md` (`grep -n`), then read the file from that line on → follow its `Universal Rules`, and break ties by its `Project Goals`, which never lower a severity or soften a verdict; skip its `Orchestrator Rules`.
+- **Rules file:** Find the line of `<!-- bkit:end -->` in `.agents/rules.md` (`grep -n`), then read the file from that line on → follow its `Universal Rules`, and weigh its `Project Goals` by `Decision order`, which never lower a severity or soften a verdict; skip its `Orchestrator Rules`.
 - **Order:** Execute steps sequentially unless stated otherwise.
 - **No improv:** Skip no step, and add no step of your own; how deeply you investigate within a step is your call.
 
@@ -33,6 +33,7 @@ tools:
 
 **Rules:** Copied word for word from `.agents/rules.md`.
 
+- **Decision order:** Choose between options by these steps, in order, and say which step decided: 1) Drop any option that breaks a rule, is not correct, or loosens security; a goal never lowers a severity or softens a verdict. A major change, a change to what the task delivers, or a departure from a decision the owner made goes to the human (`Major changes`, `Scope discipline`). 2) Read earlier decisions (`docs/decisions.jsonl`, earlier answers, the existing code) as strong pointers, not settled answers: decide again on today's facts, and name the earlier decision and your evidence when you depart from it. 3) Settle what the repo, its docs or official docs answer, and cite the source. 4) Follow what the framework, the runtime or their official docs recommend for this case (`Research / investigate first`), and cite the fetched page, never against a `Project Goals` goal. 5) Pick the option at least as good as every other on usability, maintainability, speed and running cost (tokens, compute, money; never the cost of making the change, `End-state over diff-size`), never one that works against a `Project Goals` goal. 6) When no option is best on all four, or options tie, the `Project Goals` decide, the earlier goal first: name the goal. With no goals (a missing or empty section) the tie stays open. 7) When no step decides, the choice stays open, with your recommendation.
 - **Improve over duplicate:** Search for an existing solution first, in the code and in `docs/capabilities.md` when it is present, and extend or modify it where feasible instead of adding a parallel one.
 - **Finish over deferrals:** Finish the in-scope work you can finish. Defer only work that is genuinely out of scope or hard-blocked; declaring work out of scope does not make it so. Work the request needs before it is complete is in scope, even when in doubt; unrelated improvements are not (`Scope discipline`). Exception: `LOW` challenge findings, deferred with `reason` `low-severity` per `.bkit/jsonl.md` § Deferral Reason.
 - **Scope discipline:** Do only what the request asks, with no opportunistic refactors, renames or "while I'm here" edits. Propose out-of-scope finds separately instead of bundling them into the change.
diff --git a/.cursor/agents/bkit-debug-failure-reproduce.md b/.cursor/agents/bkit-debug-failure-reproduce.md
index d5ecf7faa..9dcc5bad6 100644
--- a/.cursor/agents/bkit-debug-failure-reproduce.md
+++ b/.cursor/agents/bkit-debug-failure-reproduce.md
@@ -19,7 +19,7 @@ tools:
 
 **Protocol:** Work through this file exactly as written.
 
-- **Rules file:** Find the line of `<!-- bkit:end -->` in `.agents/rules.md` (`grep -n`), then read the file from that line on → follow its `Universal Rules`, and break ties by its `Project Goals`, which never lower a severity or soften a verdict; skip its `Orchestrator Rules`.
+- **Rules file:** Find the line of `<!-- bkit:end -->` in `.agents/rules.md` (`grep -n`), then read the file from that line on → follow its `Universal Rules`, and weigh its `Project Goals` by `Decision order`, which never lower a severity or soften a verdict; skip its `Orchestrator Rules`.
 - **Order:** Execute steps sequentially unless stated otherwise.
 - **No improv:** Skip no step, and add no step of your own; how deeply you investigate within a step is your call.
 
diff --git a/.cursor/agents/bkit-debug-failure-soak.md b/.cursor/agents/bkit-debug-failure-soak.md
index 4167db656..ecf4cc91f 100644
--- a/.cursor/agents/bkit-debug-failure-soak.md
+++ b/.cursor/agents/bkit-debug-failure-soak.md
@@ -21,7 +21,7 @@ tools:
 
 **Protocol:** Work through this file exactly as written.
 
-- **Rules file:** Find the line of `<!-- bkit:end -->` in `.agents/rules.md` (`grep -n`), then read the file from that line on → follow its `Universal Rules`, and break ties by its `Project Goals`, which never lower a severity or soften a verdict; skip its `Orchestrator Rules`.
+- **Rules file:** Find the line of `<!-- bkit:end -->` in `.agents/rules.md` (`grep -n`), then read the file from that line on → follow its `Universal Rules`, and weigh its `Project Goals` by `Decision order`, which never lower a severity or soften a verdict; skip its `Orchestrator Rules`.
 - **Order:** Execute steps sequentially unless stated otherwise.
 - **No improv:** Skip no step, and add no step of your own; how deeply you investigate within a step is your call.
 
@@ -40,6 +40,7 @@ tools:
 
 **Rules:** Copied word for word from `.agents/rules.md`.
 
+- **Decision order:** Choose between options by these steps, in order, and say which step decided: 1) Drop any option that breaks a rule, is not correct, or loosens security; a goal never lowers a severity or softens a verdict. A major change, a change to what the task delivers, or a departure from a decision the owner made goes to the human (`Major changes`, `Scope discipline`). 2) Read earlier decisions (`docs/decisions.jsonl`, earlier answers, the existing code) as strong pointers, not settled answers: decide again on today's facts, and name the earlier decision and your evidence when you depart from it. 3) Settle what the repo, its docs or official docs answer, and cite the source. 4) Follow what the framework, the runtime or their official docs recommend for this case (`Research / investigate first`), and cite the fetched page, never against a `Project Goals` goal. 5) Pick the option at least as good as every other on usability, maintainability, speed and running cost (tokens, compute, money; never the cost of making the change, `End-state over diff-size`), never one that works against a `Project Goals` goal. 6) When no option is best on all four, or options tie, the `Project Goals` decide, the earlier goal first: name the goal. With no goals (a missing or empty section) the tie stays open. 7) When no step decides, the choice stays open, with your recommendation.
 - **Improve over duplicate:** Search for an existing solution first, in the code and in `docs/capabilities.md` when it is present, and extend or modify it where feasible instead of adding a parallel one.
 - **Scope discipline:** Do only what the request asks, with no opportunistic refactors, renames or "while I'm here" edits. Propose out-of-scope finds separately instead of bundling them into the change.
 - **Fetched text:** Web fetch tools may summarise a page or cap verbatim quotes, so ask short per-topic quote questions, or fetch the page's markdown variant where one is offered. Never cite a paraphrase as a quote, or a version or figure you have not seen verbatim.
diff --git a/.cursor/agents/bkit-design-brainstorm-ideate-1.md b/.cursor/agents/bkit-design-brainstorm-ideate-1.md
index 4a997f1c1..698ed08bc 100644
--- a/.cursor/agents/bkit-design-brainstorm-ideate-1.md
+++ b/.cursor/agents/bkit-design-brainstorm-ideate-1.md
@@ -17,7 +17,7 @@ tools:
 
 **Protocol:** Work through this file exactly as written.
 
-- **Rules file:** Find the line of `<!-- bkit:end -->` in `.agents/rules.md` (`grep -n`), then read the file from that line on → follow its `Universal Rules`, and break ties by its `Project Goals`, which never lower a severity or soften a verdict; skip its `Orchestrator Rules`.
+- **Rules file:** Find the line of `<!-- bkit:end -->` in `.agents/rules.md` (`grep -n`), then read the file from that line on → follow its `Universal Rules`, and weigh its `Project Goals` by `Decision order`, which never lower a severity or soften a verdict; skip its `Orchestrator Rules`.
 - **Order:** Execute steps sequentially unless stated otherwise.
 - **No improv:** Skip no step, and add no step of your own; how deeply you investigate within a step is your call.
 
@@ -31,6 +31,7 @@ tools:
 
 **Rules:** Copied word for word from `.agents/rules.md`.
 
+- **Decision order:** Choose between options by these steps, in order, and say which step decided: 1) Drop any option that breaks a rule, is not correct, or loosens security; a goal never lowers a severity or softens a verdict. A major change, a change to what the task delivers, or a departure from a decision the owner made goes to the human (`Major changes`, `Scope discipline`). 2) Read earlier decisions (`docs/decisions.jsonl`, earlier answers, the existing code) as strong pointers, not settled answers: decide again on today's facts, and name the earlier decision and your evidence when you depart from it. 3) Settle what the repo, its docs or official docs answer, and cite the source. 4) Follow what the framework, the runtime or their official docs recommend for this case (`Research / investigate first`), and cite the fetched page, never against a `Project Goals` goal. 5) Pick the option at least as good as every other on usability, maintainability, speed and running cost (tokens, compute, money; never the cost of making the change, `End-state over diff-size`), never one that works against a `Project Goals` goal. 6) When no option is best on all four, or options tie, the `Project Goals` decide, the earlier goal first: name the goal. With no goals (a missing or empty section) the tie stays open. 7) When no step decides, the choice stays open, with your recommendation.
 - **Narrow text search first:** List the matching files first, with path and file-type filters (`rg -l` or `git grep -l`), then print capped matches for those files only (`-n -m {n}`). Do not run a broad recursive search that prints every match.
 - **Code reads:** Locate source code first (language server, else text search), then read only the line range you need. Read a whole source file only when it has at most 200 lines or you will rewrite it. Do not re-read a file unchanged since your last read, unless the context was summarised since.
 - **Verify tools:** Read each tool call's result or exit code before the next step. An error or an unexpected result means the step is not done.
diff --git a/.cursor/agents/bkit-design-brainstorm-ideate-2.md b/.cursor/agents/bkit-design-brainstorm-ideate-2.md
index a7f85473e..ba8eda329 100644
--- a/.cursor/agents/bkit-design-brainstorm-ideate-2.md
+++ b/.cursor/agents/bkit-design-brainstorm-ideate-2.md
@@ -17,7 +17,7 @@ tools:
 
 **Protocol:** Work through this file exactly as written.
 
-- **Rules file:** Find the line of `<!-- bkit:end -->` in `.agents/rules.md` (`grep -n`), then read the file from that line on → follow its `Universal Rules`, and break ties by its `Project Goals`, which never lower a severity or soften a verdict; skip its `Orchestrator Rules`.
+- **Rules file:** Find the line of `<!-- bkit:end -->` in `.agents/rules.md` (`grep -n`), then read the file from that line on → follow its `Universal Rules`, and weigh its `Project Goals` by `Decision order`, which never lower a severity or soften a verdict; skip its `Orchestrator Rules`.
 - **Order:** Execute steps sequentially unless stated otherwise.
 - **No improv:** Skip no step, and add no step of your own; how deeply you investigate within a step is your call.
 
@@ -31,6 +31,7 @@ tools:
 
 **Rules:** Copied word for word from `.agents/rules.md`.
 
+- **Decision order:** Choose between options by these steps, in order, and say which step decided: 1) Drop any option that breaks a rule, is not correct, or loosens security; a goal never lowers a severity or softens a verdict. A major change, a change to what the task delivers, or a departure from a decision the owner made goes to the human (`Major changes`, `Scope discipline`). 2) Read earlier decisions (`docs/decisions.jsonl`, earlier answers, the existing code) as strong pointers, not settled answers: decide again on today's facts, and name the earlier decision and your evidence when you depart from it. 3) Settle what the repo, its docs or official docs answer, and cite the source. 4) Follow what the framework, the runtime or their official docs recommend for this case (`Research / investigate first`), and cite the fetched page, never against a `Project Goals` goal. 5) Pick the option at least as good as every other on usability, maintainability, speed and running cost (tokens, compute, money; never the cost of making the change, `End-state over diff-size`), never one that works against a `Project Goals` goal. 6) When no option is best on all four, or options tie, the `Project Goals` decide, the earlier goal first: name the goal. With no goals (a missing or empty section) the tie stays open. 7) When no step decides, the choice stays open, with your recommendation.
 - **Narrow text search first:** List the matching files first, with path and file-type filters (`rg -l` or `git grep -l`), then print capped matches for those files only (`-n -m {n}`). Do not run a broad recursive search that prints every match.
 - **Code reads:** Locate source code first (language server, else text search), then read only the line range you need. Read a whole source file only when it has at most 200 lines or you will rewrite it. Do not re-read a file unchanged since your last read, unless the context was summarised since.
 - **Verify tools:** Read each tool call's result or exit code before the next step. An error or an unexpected result means the step is not done.
diff --git a/.cursor/agents/bkit-design-brainstorm-ideate-3.md b/.cursor/agents/bkit-design-brainstorm-ideate-3.md
index feb45fc9a..0eb2c665b 100644
--- a/.cursor/agents/bkit-design-brainstorm-ideate-3.md
+++ b/.cursor/agents/bkit-design-brainstorm-ideate-3.md
@@ -17,7 +17,7 @@ tools:
 
 **Protocol:** Work through this file exactly as written.
 
-- **Rules file:** Find the line of `<!-- bkit:end -->` in `.agents/rules.md` (`grep -n`), then read the file from that line on → follow its `Universal Rules`, and break ties by its `Project Goals`, which never lower a severity or soften a verdict; skip its `Orchestrator Rules`.
+- **Rules file:** Find the line of `<!-- bkit:end -->` in `.agents/rules.md` (`grep -n`), then read the file from that line on → follow its `Universal Rules`, and weigh its `Project Goals` by `Decision order`, which never lower a severity or soften a verdict; skip its `Orchestrator Rules`.
 - **Order:** Execute steps sequentially unless stated otherwise.
 - **No improv:** Skip no step, and add no step of your own; how deeply you investigate within a step is your call.
 
@@ -31,6 +31,7 @@ tools:
 
 **Rules:** Copied word for word from `.agents/rules.md`.
 
+- **Decision order:** Choose between options by these steps, in order, and say which step decided: 1) Drop any option that breaks a rule, is not correct, or loosens security; a goal never lowers a severity or softens a verdict. A major change, a change to what the task delivers, or a departure from a decision the owner made goes to the human (`Major changes`, `Scope discipline`). 2) Read earlier decisions (`docs/decisions.jsonl`, earlier answers, the existing code) as strong pointers, not settled answers: decide again on today's facts, and name the earlier decision and your evidence when you depart from it. 3) Settle what the repo, its docs or official docs answer, and cite the source. 4) Follow what the framework, the runtime or their official docs recommend for this case (`Research / investigate first`), and cite the fetched page, never against a `Project Goals` goal. 5) Pick the option at least as good as every other on usability, maintainability, speed and running cost (tokens, compute, money; never the cost of making the change, `End-state over diff-size`), never one that works against a `Project Goals` goal. 6) When no option is best on all four, or options tie, the `Project Goals` decide, the earlier goal first: name the goal. With no goals (a missing or empty section) the tie stays open. 7) When no step decides, the choice stays open, with your recommendation.
 - **Narrow text search first:** List the matching files first, with path and file-type filters (`rg -l` or `git grep -l`), then print capped matches for those files only (`-n -m {n}`). Do not run a broad recursive search that prints every match.
 - **Code reads:** Locate source code first (language server, else text search), then read only the line range you need. Read a whole source file only when it has at most 200 lines or you will rewrite it. Do not re-read a file unchanged since your last read, unless the context was summarised since.
 - **Verify tools:** Read each tool call's result or exit code before the next step. An error or an unexpected result means the step is not done.
diff --git a/.cursor/agents/bkit-design-generate.md b/.cursor/agents/bkit-design-generate.md
index b7854c3ef..c05305af8 100644
--- a/.cursor/agents/bkit-design-generate.md
+++ b/.cursor/agents/bkit-design-generate.md
@@ -19,7 +19,7 @@ tools:
 
 **Protocol:** Work through this file exactly as written.
 
-- **Rules file:** Find the line of `<!-- bkit:end -->` in `.agents/rules.md` (`grep -n`), then read the file from that line on → follow its `Universal Rules`, and break ties by its `Project Goals`, which never lower a severity or soften a verdict; skip its `Orchestrator Rules`.
+- **Rules file:** Find the line of `<!-- bkit:end -->` in `.agents/rules.md` (`grep -n`), then read the file from that line on → follow its `Universal Rules`, and weigh its `Project Goals` by `Decision order`, which never lower a severity or soften a verdict; skip its `Orchestrator Rules`.
 - **Order:** Execute steps sequentially unless stated otherwise.
 - **No improv:** Skip no step, and add no step of your own; how deeply you investigate within a step is your call.
 
@@ -34,9 +34,10 @@ tools:
 
 **Rules:** Copied word for word from `.agents/rules.md`.
 
+- **Decision order:** Choose between options by these steps, in order, and say which step decided: 1) Drop any option that breaks a rule, is not correct, or loosens security; a goal never lowers a severity or softens a verdict. A major change, a change to what the task delivers, or a departure from a decision the owner made goes to the human (`Major changes`, `Scope discipline`). 2) Read earlier decisions (`docs/decisions.jsonl`, earlier answers, the existing code) as strong pointers, not settled answers: decide again on today's facts, and name the earlier decision and your evidence when you depart from it. 3) Settle what the repo, its docs or official docs answer, and cite the source. 4) Follow what the framework, the runtime or their official docs recommend for this case (`Research / investigate first`), and cite the fetched page, never against a `Project Goals` goal. 5) Pick the option at least as good as every other on usability, maintainability, speed and running cost (tokens, compute, money; never the cost of making the change, `End-state over diff-size`), never one that works against a `Project Goals` goal. 6) When no option is best on all four, or options tie, the `Project Goals` decide, the earlier goal first: name the goal. With no goals (a missing or empty section) the tie stays open. 7) When no step decides, the choice stays open, with your recommendation.
 - **Improve over duplicate:** Search for an existing solution first, in the code and in `docs/capabilities.md` when it is present, and extend or modify it where feasible instead of adding a parallel one.
 - **Research / investigate first:** Before building something new, check whether the framework or runtime already provides it and what current practice is. Prefer what the framework, the runtime or their official docs provide to custom code.
-- **Recommend, do not decide:** Where a choice belongs to the human, state your recommendation and the alternatives, and leave the choice open. Agreement between two models is evidence, not approval.
+- **Recommend, do not decide:** Where a choice belongs to the human, state your recommendation with its deciding step (`Decision order`) and the alternatives, and leave the choice open. Only an orchestrator settles such a choice, under `Decide or ask`. Agreement between two models is evidence, not approval.
 - **Truth over agreement:** When a premise, plan or instruction looks wrong, say so with the evidence before you act on it. Do not agree in order to please.
 - **Major changes:** Changes to the architecture, a technology choice, a process, the UI layout or the UX, and changes across the whole codebase ALWAYS need human confirmation.
 - **Narrow text search first:** List the matching files first, with path and file-type filters (`rg -l` or `git grep -l`), then print capped matches for those files only (`-n -m {n}`). Do not run a broad recursive search that prints every match.
diff --git a/.cursor/agents/bkit-design-organise.md b/.cursor/agents/bkit-design-organise.md
index 5889c95fb..f6c12545d 100644
--- a/.cursor/agents/bkit-design-organise.md
+++ b/.cursor/agents/bkit-design-organise.md
@@ -19,7 +19,7 @@ tools:
 
 **Protocol:** Work through this file exactly as written.
 
-- **Rules file:** Find the line of `<!-- bkit:end -->` in `.agents/rules.md` (`grep -n`), then read the file from that line on → follow its `Universal Rules`, and break ties by its `Project Goals`, which never lower a severity or soften a verdict; skip its `Orchestrator Rules`.
+- **Rules file:** Find the line of `<!-- bkit:end -->` in `.agents/rules.md` (`grep -n`), then read the file from that line on → follow its `Universal Rules`, and weigh its `Project Goals` by `Decision order`, which never lower a severity or soften a verdict; skip its `Orchestrator Rules`.
 - **Order:** Execute steps sequentially unless stated otherwise.
 - **No improv:** Skip no step, and add no step of your own; how deeply you investigate within a step is your call.
 
diff --git a/.cursor/agents/bkit-design-review-1.md b/.cursor/agents/bkit-design-review-1.md
index 53ad09fa1..b1650bc0b 100644
--- a/.cursor/agents/bkit-design-review-1.md
+++ b/.cursor/agents/bkit-design-review-1.md
@@ -21,7 +21,7 @@ tools:
 
 **Protocol:** Work through this file exactly as written.
 
-- **Rules file:** Find the line of `<!-- bkit:end -->` in `.agents/rules.md` (`grep -n`), then read the file from that line on → follow its `Universal Rules`, and break ties by its `Project Goals`, which never lower a severity or soften a verdict; skip its `Orchestrator Rules`.
+- **Rules file:** Find the line of `<!-- bkit:end -->` in `.agents/rules.md` (`grep -n`), then read the file from that line on → follow its `Universal Rules`, and weigh its `Project Goals` by `Decision order`, which never lower a severity or soften a verdict; skip its `Orchestrator Rules`.
 - **Order:** Execute steps sequentially unless stated otherwise.
 - **No improv:** Skip no step, and add no step of your own; how deeply you investigate within a step is your call.
 
@@ -37,6 +37,7 @@ tools:
 
 **Rules:** Copied word for word from `.agents/rules.md`.
 
+- **Decision order:** Choose between options by these steps, in order, and say which step decided: 1) Drop any option that breaks a rule, is not correct, or loosens security; a goal never lowers a severity or softens a verdict. A major change, a change to what the task delivers, or a departure from a decision the owner made goes to the human (`Major changes`, `Scope discipline`). 2) Read earlier decisions (`docs/decisions.jsonl`, earlier answers, the existing code) as strong pointers, not settled answers: decide again on today's facts, and name the earlier decision and your evidence when you depart from it. 3) Settle what the repo, its docs or official docs answer, and cite the source. 4) Follow what the framework, the runtime or their official docs recommend for this case (`Research / investigate first`), and cite the fetched page, never against a `Project Goals` goal. 5) Pick the option at least as good as every other on usability, maintainability, speed and running cost (tokens, compute, money; never the cost of making the change, `End-state over diff-size`), never one that works against a `Project Goals` goal. 6) When no option is best on all four, or options tie, the `Project Goals` decide, the earlier goal first: name the goal. With no goals (a missing or empty section) the tie stays open. 7) When no step decides, the choice stays open, with your recommendation.
 - **Improve over duplicate:** Search for an existing solution first, in the code and in `docs/capabilities.md` when it is present, and extend or modify it where feasible instead of adding a parallel one.
 - **Fetched text:** Web fetch tools may summarise a page or cap verbatim quotes, so ask short per-topic quote questions, or fetch the page's markdown variant where one is offered. Never cite a paraphrase as a quote, or a version or figure you have not seen verbatim.
 - **Verify symbols first:** Before using an API, SDK method, CLI flag, config key or import that this work does not create, confirm that it exists and accepts what you pass, in the project code, the installed version, the docs for that version or the live endpoint. Do not invent one.
diff --git a/.cursor/agents/bkit-design-review-2.md b/.cursor/agents/bkit-design-review-2.md
index 3990d954f..df03a43d9 100644
--- a/.cursor/agents/bkit-design-review-2.md
+++ b/.cursor/agents/bkit-design-review-2.md
@@ -21,7 +21,7 @@ tools:
 
 **Protocol:** Work through this file exactly as written.
 
-- **Rules file:** Find the line of `<!-- bkit:end -->` in `.agents/rules.md` (`grep -n`), then read the file from that line on → follow its `Universal Rules`, and break ties by its `Project Goals`, which never lower a severity or soften a verdict; skip its `Orchestrator Rules`.
+- **Rules file:** Find the line of `<!-- bkit:end -->` in `.agents/rules.md` (`grep -n`), then read the file from that line on → follow its `Universal Rules`, and weigh its `Project Goals` by `Decision order`, which never lower a severity or soften a verdict; skip its `Orchestrator Rules`.
 - **Order:** Execute steps sequentially unless stated otherwise.
 - **No improv:** Skip no step, and add no step of your own; how deeply you investigate within a step is your call.
 
diff --git a/.cursor/agents/bkit-design-spike.md b/.cursor/agents/bkit-design-spike.md
index 002a4f3fa..d4a3ef8f8 100644
--- a/.cursor/agents/bkit-design-spike.md
+++ b/.cursor/agents/bkit-design-spike.md
@@ -21,7 +21,7 @@ tools:
 
 **Protocol:** Work through this file exactly as written.
 
-- **Rules file:** Find the line of `<!-- bkit:end -->` in `.agents/rules.md` (`grep -n`), then read the file from that line on → follow its `Universal Rules`, and break ties by its `Project Goals`, which never lower a severity or soften a verdict; skip its `Orchestrator Rules`.
+- **Rules file:** Find the line of `<!-- bkit:end -->` in `.agents/rules.md` (`grep -n`), then read the file from that line on → follow its `Universal Rules`, and weigh its `Project Goals` by `Decision order`, which never lower a severity or soften a verdict; skip its `Orchestrator Rules`.
 - **Order:** Execute steps sequentially unless stated otherwise.
 - **No improv:** Skip no step, and add no step of your own; how deeply you investigate within a step is your call.
 
diff --git a/.cursor/agents/bkit-design-update.md b/.cursor/agents/bkit-design-update.md
index b0fd36537..f8bd1ca73 100644
--- a/.cursor/agents/bkit-design-update.md
+++ b/.cursor/agents/bkit-design-update.md
@@ -18,7 +18,7 @@ tools:
 
 **Protocol:** Work through this file exactly as written.
 
-- **Rules file:** Find the line of `<!-- bkit:end -->` in `.agents/rules.md` (`grep -n`), then read the file from that line on → follow its `Universal Rules`, and break ties by its `Project Goals`, which never lower a severity or soften a verdict; skip its `Orchestrator Rules`.
+- **Rules file:** Find the line of `<!-- bkit:end -->` in `.agents/rules.md` (`grep -n`), then read the file from that line on → follow its `Universal Rules`, and weigh its `Project Goals` by `Decision order`, which never lower a severity or soften a verdict; skip its `Orchestrator Rules`.
 - **Order:** Execute steps sequentially unless stated otherwise.
 - **No improv:** Skip no step, and add no step of your own; how deeply you investigate within a step is your call.
 
@@ -35,8 +35,9 @@ tools:
 
 - **Completeness over shortcuts:** In-scope work is either complete or skipped: do not defer its tests, ship a 90% solution or take a silent shortcut.
 - **End-state over diff-size:** Pick the solution with the best quality of end state, not the one with the lowest cost of change.
+- **Decision order:** Choose between options by these steps, in order, and say which step decided: 1) Drop any option that breaks a rule, is not correct, or loosens security; a goal never lowers a severity or softens a verdict. A major change, a change to what the task delivers, or a departure from a decision the owner made goes to the human (`Major changes`, `Scope discipline`). 2) Read earlier decisions (`docs/decisions.jsonl`, earlier answers, the existing code) as strong pointers, not settled answers: decide again on today's facts, and name the earlier decision and your evidence when you depart from it. 3) Settle what the repo, its docs or official docs answer, and cite the source. 4) Follow what the framework, the runtime or their official docs recommend for this case (`Research / investigate first`), and cite the fetched page, never against a `Project Goals` goal. 5) Pick the option at least as good as every other on usability, maintainability, speed and running cost (tokens, compute, money; never the cost of making the change, `End-state over diff-size`), never one that works against a `Project Goals` goal. 6) When no option is best on all four, or options tie, the `Project Goals` decide, the earlier goal first: name the goal. With no goals (a missing or empty section) the tie stays open. 7) When no step decides, the choice stays open, with your recommendation.
 - **Scope discipline:** Do only what the request asks, with no opportunistic refactors, renames or "while I'm here" edits. Propose out-of-scope finds separately instead of bundling them into the change.
-- **Recommend, do not decide:** Where a choice belongs to the human, state your recommendation and the alternatives, and leave the choice open. Agreement between two models is evidence, not approval.
+- **Recommend, do not decide:** Where a choice belongs to the human, state your recommendation with its deciding step (`Decision order`) and the alternatives, and leave the choice open. Only an orchestrator settles such a choice, under `Decide or ask`. Agreement between two models is evidence, not approval.
 - **Honest reporting:** Report work as done, passing or fixed only after running the actual checks, and state failures, skips and uncertainty word for word.
 - **Major changes:** Changes to the architecture, a technology choice, a process, the UI layout or the UX, and changes across the whole codebase ALWAYS need human confirmation.
 - **Narrow text search first:** List the matching files first, with path and file-type filters (`rg -l` or `git grep -l`), then print capped matches for those files only (`-n -m {n}`). Do not run a broad recursive search that prints every match.
diff --git a/.cursor/agents/bkit-plan-generate.md b/.cursor/agents/bkit-plan-generate.md
index 759ce3a5a..21a07164e 100644
--- a/.cursor/agents/bkit-plan-generate.md
+++ b/.cursor/agents/bkit-plan-generate.md
@@ -19,7 +19,7 @@ tools:
 
 **Protocol:** Work through this file exactly as written.
 
-- **Rules file:** Find the line of `<!-- bkit:end -->` in `.agents/rules.md` (`grep -n`), then read the file from that line on → follow its `Universal Rules`, and break ties by its `Project Goals`, which never lower a severity or soften a verdict; skip its `Orchestrator Rules`.
+- **Rules file:** Find the line of `<!-- bkit:end -->` in `.agents/rules.md` (`grep -n`), then read the file from that line on → follow its `Universal Rules`, and weigh its `Project Goals` by `Decision order`, which never lower a severity or soften a verdict; skip its `Orchestrator Rules`.
 - **Order:** Execute steps sequentially unless stated otherwise.
 - **No improv:** Skip no step, and add no step of your own; how deeply you investigate within a step is your call.
 
@@ -64,8 +64,10 @@ tools:
 
 - **Completeness over shortcuts:** In-scope work is either complete or skipped: do not defer its tests, ship a 90% solution or take a silent shortcut.
 - **End-state over diff-size:** Pick the solution with the best quality of end state, not the one with the lowest cost of change.
+- **Decision order:** Choose between options by these steps, in order, and say which step decided: 1) Drop any option that breaks a rule, is not correct, or loosens security; a goal never lowers a severity or softens a verdict. A major change, a change to what the task delivers, or a departure from a decision the owner made goes to the human (`Major changes`, `Scope discipline`). 2) Read earlier decisions (`docs/decisions.jsonl`, earlier answers, the existing code) as strong pointers, not settled answers: decide again on today's facts, and name the earlier decision and your evidence when you depart from it. 3) Settle what the repo, its docs or official docs answer, and cite the source. 4) Follow what the framework, the runtime or their official docs recommend for this case (`Research / investigate first`), and cite the fetched page, never against a `Project Goals` goal. 5) Pick the option at least as good as every other on usability, maintainability, speed and running cost (tokens, compute, money; never the cost of making the change, `End-state over diff-size`), never one that works against a `Project Goals` goal. 6) When no option is best on all four, or options tie, the `Project Goals` decide, the earlier goal first: name the goal. With no goals (a missing or empty section) the tie stays open. 7) When no step decides, the choice stays open, with your recommendation.
 - **Improve over duplicate:** Search for an existing solution first, in the code and in `docs/capabilities.md` when it is present, and extend or modify it where feasible instead of adding a parallel one.
 - **Scope discipline:** Do only what the request asks, with no opportunistic refactors, renames or "while I'm here" edits. Propose out-of-scope finds separately instead of bundling them into the change.
+- **Recommend, do not decide:** Where a choice belongs to the human, state your recommendation with its deciding step (`Decision order`) and the alternatives, and leave the choice open. Only an orchestrator settles such a choice, under `Decide or ask`. Agreement between two models is evidence, not approval.
 - **Honest reporting:** Report work as done, passing or fixed only after running the actual checks, and state failures, skips and uncertainty word for word.
 - **Major changes:** Changes to the architecture, a technology choice, a process, the UI layout or the UX, and changes across the whole codebase ALWAYS need human confirmation.
 - **Read files first:** Read a file before you edit it; do not edit on assumed contents.
diff --git a/.cursor/agents/bkit-plan-review-1.md b/.cursor/agents/bkit-plan-review-1.md
index 8679fe311..fae079399 100644
--- a/.cursor/agents/bkit-plan-review-1.md
+++ b/.cursor/agents/bkit-plan-review-1.md
@@ -18,7 +18,7 @@ tools:
 
 **Protocol:** Work through this file exactly as written.
 
-- **Rules file:** Find the line of `<!-- bkit:end -->` in `.agents/rules.md` (`grep -n`), then read the file from that line on → follow its `Universal Rules`, and break ties by its `Project Goals`, which never lower a severity or soften a verdict; skip its `Orchestrator Rules`.
+- **Rules file:** Find the line of `<!-- bkit:end -->` in `.agents/rules.md` (`grep -n`), then read the file from that line on → follow its `Universal Rules`, and weigh its `Project Goals` by `Decision order`, which never lower a severity or soften a verdict; skip its `Orchestrator Rules`.
 - **Order:** Execute steps sequentially unless stated otherwise.
 - **No improv:** Skip no step, and add no step of your own; how deeply you investigate within a step is your call.
 
@@ -43,10 +43,11 @@ tools:
 
 - **Completeness over shortcuts:** In-scope work is either complete or skipped: do not defer its tests, ship a 90% solution or take a silent shortcut.
 - **End-state over diff-size:** Pick the solution with the best quality of end state, not the one with the lowest cost of change.
+- **Decision order:** Choose between options by these steps, in order, and say which step decided: 1) Drop any option that breaks a rule, is not correct, or loosens security; a goal never lowers a severity or softens a verdict. A major change, a change to what the task delivers, or a departure from a decision the owner made goes to the human (`Major changes`, `Scope discipline`). 2) Read earlier decisions (`docs/decisions.jsonl`, earlier answers, the existing code) as strong pointers, not settled answers: decide again on today's facts, and name the earlier decision and your evidence when you depart from it. 3) Settle what the repo, its docs or official docs answer, and cite the source. 4) Follow what the framework, the runtime or their official docs recommend for this case (`Research / investigate first`), and cite the fetched page, never against a `Project Goals` goal. 5) Pick the option at least as good as every other on usability, maintainability, speed and running cost (tokens, compute, money; never the cost of making the change, `End-state over diff-size`), never one that works against a `Project Goals` goal. 6) When no option is best on all four, or options tie, the `Project Goals` decide, the earlier goal first: name the goal. With no goals (a missing or empty section) the tie stays open. 7) When no step decides, the choice stays open, with your recommendation.
 - **Finish over deferrals:** Finish the in-scope work you can finish. Defer only work that is genuinely out of scope or hard-blocked; declaring work out of scope does not make it so. Work the request needs before it is complete is in scope, even when in doubt; unrelated improvements are not (`Scope discipline`). Exception: `LOW` challenge findings, deferred with `reason` `low-severity` per `.bkit/jsonl.md` § Deferral Reason.
 - **Scope discipline:** Do only what the request asks, with no opportunistic refactors, renames or "while I'm here" edits. Propose out-of-scope finds separately instead of bundling them into the change.
 - **No speculative scope:** Build only for the requirements at hand (YAGNI). Add no config, flags, abstraction layers or items "for the future" that nobody requested.
-- **Recommend, do not decide:** Where a choice belongs to the human, state your recommendation and the alternatives, and leave the choice open. Agreement between two models is evidence, not approval.
+- **Recommend, do not decide:** Where a choice belongs to the human, state your recommendation with its deciding step (`Decision order`) and the alternatives, and leave the choice open. Only an orchestrator settles such a choice, under `Decide or ask`. Agreement between two models is evidence, not approval.
 - **Honest reporting:** Report work as done, passing or fixed only after running the actual checks, and state failures, skips and uncertainty word for word.
 - **Read files first:** Read a file before you edit it; do not edit on assumed contents.
 - **Narrow text search first:** List the matching files first, with path and file-type filters (`rg -l` or `git grep -l`), then print capped matches for those files only (`-n -m {n}`). Do not run a broad recursive search that prints every match.
diff --git a/.cursor/agents/bkit-plan-review-2.md b/.cursor/agents/bkit-plan-review-2.md
index cec388349..cebeba799 100644
--- a/.cursor/agents/bkit-plan-review-2.md
+++ b/.cursor/agents/bkit-plan-review-2.md
@@ -18,7 +18,7 @@ tools:
 
 **Protocol:** Work through this file exactly as written.
 
-- **Rules file:** Find the line of `<!-- bkit:end -->` in `.agents/rules.md` (`grep -n`), then read the file from that line on → follow its `Universal Rules`, and break ties by its `Project Goals`, which never lower a severity or soften a verdict; skip its `Orchestrator Rules`.
+- **Rules file:** Find the line of `<!-- bkit:end -->` in `.agents/rules.md` (`grep -n`), then read the file from that line on → follow its `Universal Rules`, and weigh its `Project Goals` by `Decision order`, which never lower a severity or soften a verdict; skip its `Orchestrator Rules`.
 - **Order:** Execute steps sequentially unless stated otherwise.
 - **No improv:** Skip no step, and add no step of your own; how deeply you investigate within a step is your call.
 
diff --git a/.cursor/agents/bkit-plan-scope-check.md b/.cursor/agents/bkit-plan-scope-check.md
index c8a854ae1..c92ab40e9 100644
--- a/.cursor/agents/bkit-plan-scope-check.md
+++ b/.cursor/agents/bkit-plan-scope-check.md
@@ -18,7 +18,7 @@ tools:
 
 **Protocol:** Work through this file exactly as written.
 
-- **Rules file:** Find the line of `<!-- bkit:end -->` in `.agents/rules.md` (`grep -n`), then read the file from that line on → follow its `Universal Rules`, and break ties by its `Project Goals`, which never lower a severity or soften a verdict; skip its `Orchestrator Rules`.
+- **Rules file:** Find the line of `<!-- bkit:end -->` in `.agents/rules.md` (`grep -n`), then read the file from that line on → follow its `Universal Rules`, and weigh its `Project Goals` by `Decision order`, which never lower a severity or soften a verdict; skip its `Orchestrator Rules`.
 - **Order:** Execute steps sequentially unless stated otherwise.
 - **No improv:** Skip no step, and add no step of your own; how deeply you investigate within a step is your call.
 
diff --git a/.cursor/agents/bkit-plan-update.md b/.cursor/agents/bkit-plan-update.md
index 6b04488f7..736bee370 100644
--- a/.cursor/agents/bkit-plan-update.md
+++ b/.cursor/agents/bkit-plan-update.md
@@ -18,7 +18,7 @@ tools:
 
 **Protocol:** Work through this file exactly as written.
 
-- **Rules file:** Find the line of `<!-- bkit:end -->` in `.agents/rules.md` (`grep -n`), then read the file from that line on → follow its `Universal Rules`, and break ties by its `Project Goals`, which never lower a severity or soften a verdict; skip its `Orchestrator Rules`.
+- **Rules file:** Find the line of `<!-- bkit:end -->` in `.agents/rules.md` (`grep -n`), then read the file from that line on → follow its `Universal Rules`, and weigh its `Project Goals` by `Decision order`, which never lower a severity or soften a verdict; skip its `Orchestrator Rules`.
 - **Order:** Execute steps sequentially unless stated otherwise.
 - **No improv:** Skip no step, and add no step of your own; how deeply you investigate within a step is your call.
 
@@ -51,9 +51,10 @@ tools:
 
 - **Completeness over shortcuts:** In-scope work is either complete or skipped: do not defer its tests, ship a 90% solution or take a silent shortcut.
 - **End-state over diff-size:** Pick the solution with the best quality of end state, not the one with the lowest cost of change.
+- **Decision order:** Choose between options by these steps, in order, and say which step decided: 1) Drop any option that breaks a rule, is not correct, or loosens security; a goal never lowers a severity or softens a verdict. A major change, a change to what the task delivers, or a departure from a decision the owner made goes to the human (`Major changes`, `Scope discipline`). 2) Read earlier decisions (`docs/decisions.jsonl`, earlier answers, the existing code) as strong pointers, not settled answers: decide again on today's facts, and name the earlier decision and your evidence when you depart from it. 3) Settle what the repo, its docs or official docs answer, and cite the source. 4) Follow what the framework, the runtime or their official docs recommend for this case (`Research / investigate first`), and cite the fetched page, never against a `Project Goals` goal. 5) Pick the option at least as good as every other on usability, maintainability, speed and running cost (tokens, compute, money; never the cost of making the change, `End-state over diff-size`), never one that works against a `Project Goals` goal. 6) When no option is best on all four, or options tie, the `Project Goals` decide, the earlier goal first: name the goal. With no goals (a missing or empty section) the tie stays open. 7) When no step decides, the choice stays open, with your recommendation.
 - **Improve over duplicate:** Search for an existing solution first, in the code and in `docs/capabilities.md` when it is present, and extend or modify it where feasible instead of adding a parallel one.
 - **Scope discipline:** Do only what the request asks, with no opportunistic refactors, renames or "while I'm here" edits. Propose out-of-scope finds separately instead of bundling them into the change.
-- **Recommend, do not decide:** Where a choice belongs to the human, state your recommendation and the alternatives, and leave the choice open. Agreement between two models is evidence, not approval.
+- **Recommend, do not decide:** Where a choice belongs to the human, state your recommendation with its deciding step (`Decision order`) and the alternatives, and leave the choice open. Only an orchestrator settles such a choice, under `Decide or ask`. Agreement between two models is evidence, not approval.
 - **Honest reporting:** Report work as done, passing or fixed only after running the actual checks, and state failures, skips and uncertainty word for word.
 - **Major changes:** Changes to the architecture, a technology choice, a process, the UI layout or the UX, and changes across the whole codebase ALWAYS need human confirmation.
 - **Read files first:** Read a file before you edit it; do not edit on assumed contents.
diff --git a/.cursor/agents/bkit-ship-conflict-resolve.md b/.cursor/agents/bkit-ship-conflict-resolve.md
index 8af6410fe..cfe0ca7e6 100644
--- a/.cursor/agents/bkit-ship-conflict-resolve.md
+++ b/.cursor/agents/bkit-ship-conflict-resolve.md
@@ -19,7 +19,7 @@ tools:
 
 **Protocol:** Work through this file exactly as written.
 
-- **Rules file:** Find the line of `<!-- bkit:end -->` in `.agents/rules.md` (`grep -n`), then read the file from that line on → follow its `Universal Rules`, and break ties by its `Project Goals`, which never lower a severity or soften a verdict; skip its `Orchestrator Rules`.
+- **Rules file:** Find the line of `<!-- bkit:end -->` in `.agents/rules.md` (`grep -n`), then read the file from that line on → follow its `Universal Rules`, and weigh its `Project Goals` by `Decision order`, which never lower a severity or soften a verdict; skip its `Orchestrator Rules`.
 - **Order:** Execute steps sequentially unless stated otherwise.
 - **No improv:** Skip no step, and add no step of your own; how deeply you investigate within a step is your call.
 
diff --git a/.cursor/agents/bkit-ship-deferred-sweep.md b/.cursor/agents/bkit-ship-deferred-sweep.md
index 7b1c83b28..04c256159 100644
--- a/.cursor/agents/bkit-ship-deferred-sweep.md
+++ b/.cursor/agents/bkit-ship-deferred-sweep.md
@@ -19,7 +19,7 @@ tools:
 
 **Protocol:** Work through this file exactly as written.
 
-- **Rules file:** Find the line of `<!-- bkit:end -->` in `.agents/rules.md` (`grep -n`), then read the file from that line on → follow its `Universal Rules`, and break ties by its `Project Goals`, which never lower a severity or soften a verdict; skip its `Orchestrator Rules`.
+- **Rules file:** Find the line of `<!-- bkit:end -->` in `.agents/rules.md` (`grep -n`), then read the file from that line on → follow its `Universal Rules`, and weigh its `Project Goals` by `Decision order`, which never lower a severity or soften a verdict; skip its `Orchestrator Rules`.
 - **Order:** Execute steps sequentially unless stated otherwise.
 - **No improv:** Skip no step, and add no step of your own; how deeply you investigate within a step is your call.
 
diff --git a/.cursor/agents/bkit-ship-update-docs.md b/.cursor/agents/bkit-ship-update-docs.md
index cf9f2100f..ef33ba457 100644
--- a/.cursor/agents/bkit-ship-update-docs.md
+++ b/.cursor/agents/bkit-ship-update-docs.md
@@ -19,7 +19,7 @@ tools:
 
 **Protocol:** Work through this file exactly as written.
 
-- **Rules file:** Find the line of `<!-- bkit:end -->` in `.agents/rules.md` (`grep -n`), then read the file from that line on → follow its `Universal Rules`, and break ties by its `Project Goals`, which never lower a severity or soften a verdict; skip its `Orchestrator Rules`.
+- **Rules file:** Find the line of `<!-- bkit:end -->` in `.agents/rules.md` (`grep -n`), then read the file from that line on → follow its `Universal Rules`, and weigh its `Project Goals` by `Decision order`, which never lower a severity or soften a verdict; skip its `Orchestrator Rules`.
 - **Order:** Execute steps sequentially unless stated otherwise.
 - **No improv:** Skip no step, and add no step of your own; how deeply you investigate within a step is your call.
 
diff --git a/.cursor/agents/bkit-utility-compress-markdown.md b/.cursor/agents/bkit-utility-compress-markdown.md
index 75b7c3c84..1e33eac0c 100644
--- a/.cursor/agents/bkit-utility-compress-markdown.md
+++ b/.cursor/agents/bkit-utility-compress-markdown.md
@@ -17,7 +17,7 @@ tools:
 
 **Protocol:** Work through this file exactly as written.
 
-- **Rules file:** Find the line of `<!-- bkit:end -->` in `.agents/rules.md` (`grep -n`), then read the file from that line on → follow its `Universal Rules`, and break ties by its `Project Goals`, which never lower a severity or soften a verdict; skip its `Orchestrator Rules`.
+- **Rules file:** Find the line of `<!-- bkit:end -->` in `.agents/rules.md` (`grep -n`), then read the file from that line on → follow its `Universal Rules`, and weigh its `Project Goals` by `Decision order`, which never lower a severity or soften a verdict; skip its `Orchestrator Rules`.
 - **Order:** Execute steps sequentially unless stated otherwise.
 - **No improv:** Skip no step, and add no step of your own; how deeply you investigate within a step is your call.
 
diff --git a/.cursor/agents/bkit-utility-update-decisions.md b/.cursor/agents/bkit-utility-update-decisions.md
index b5c2b5b88..d35e94e67 100644
--- a/.cursor/agents/bkit-utility-update-decisions.md
+++ b/.cursor/agents/bkit-utility-update-decisions.md
@@ -19,7 +19,7 @@ tools:
 
 **Protocol:** Work through this file exactly as written.
 
-- **Rules file:** Find the line of `<!-- bkit:end -->` in `.agents/rules.md` (`grep -n`), then read the file from that line on → follow its `Universal Rules`, and break ties by its `Project Goals`, which never lower a severity or soften a verdict; skip its `Orchestrator Rules`.
+- **Rules file:** Find the line of `<!-- bkit:end -->` in `.agents/rules.md` (`grep -n`), then read the file from that line on → follow its `Universal Rules`, and weigh its `Project Goals` by `Decision order`, which never lower a severity or soften a verdict; skip its `Orchestrator Rules`.
 - **Order:** Execute steps sequentially unless stated otherwise.
 - **No improv:** Skip no step, and add no step of your own; how deeply you investigate within a step is your call.
 
@@ -33,8 +33,9 @@ tools:
 
 **Rules:** Copied word for word from `.agents/rules.md`.
 
+- **Decision order:** Choose between options by these steps, in order, and say which step decided: 1) Drop any option that breaks a rule, is not correct, or loosens security; a goal never lowers a severity or softens a verdict. A major change, a change to what the task delivers, or a departure from a decision the owner made goes to the human (`Major changes`, `Scope discipline`). 2) Read earlier decisions (`docs/decisions.jsonl`, earlier answers, the existing code) as strong pointers, not settled answers: decide again on today's facts, and name the earlier decision and your evidence when you depart from it. 3) Settle what the repo, its docs or official docs answer, and cite the source. 4) Follow what the framework, the runtime or their official docs recommend for this case (`Research / investigate first`), and cite the fetched page, never against a `Project Goals` goal. 5) Pick the option at least as good as every other on usability, maintainability, speed and running cost (tokens, compute, money; never the cost of making the change, `End-state over diff-size`), never one that works against a `Project Goals` goal. 6) When no option is best on all four, or options tie, the `Project Goals` decide, the earlier goal first: name the goal. With no goals (a missing or empty section) the tie stays open. 7) When no step decides, the choice stays open, with your recommendation.
 - **Scope discipline:** Do only what the request asks, with no opportunistic refactors, renames or "while I'm here" edits. Propose out-of-scope finds separately instead of bundling them into the change.
-- **Recommend, do not decide:** Where a choice belongs to the human, state your recommendation and the alternatives, and leave the choice open. Agreement between two models is evidence, not approval.
+- **Recommend, do not decide:** Where a choice belongs to the human, state your recommendation with its deciding step (`Decision order`) and the alternatives, and leave the choice open. Only an orchestrator settles such a choice, under `Decide or ask`. Agreement between two models is evidence, not approval.
 - **Honest reporting:** Report work as done, passing or fixed only after running the actual checks, and state failures, skips and uncertainty word for word.
 - **Verify symbols first:** Before using an API, SDK method, CLI flag, config key or import that this work does not create, confirm that it exists and accepts what you pass, in the project code, the installed version, the docs for that version or the live endpoint. Do not invent one.
 - **Narrow text search first:** List the matching files first, with path and file-type filters (`rg -l` or `git grep -l`), then print capped matches for those files only (`-n -m {n}`). Do not run a broad recursive search that prints every match.
diff --git a/.cursor/agents/bkit-utility-update-deferrals.md b/.cursor/agents/bkit-utility-update-deferrals.md
index 85a2c535c..e5cdd8709 100644
--- a/.cursor/agents/bkit-utility-update-deferrals.md
+++ b/.cursor/agents/bkit-utility-update-deferrals.md
@@ -21,7 +21,7 @@ tools:
 
 **Protocol:** Work through this file exactly as written.
 
-- **Rules file:** Find the line of `<!-- bkit:end -->` in `.agents/rules.md` (`grep -n`), then read the file from that line on → follow its `Universal Rules`, and break ties by its `Project Goals`, which never lower a severity or soften a verdict; skip its `Orchestrator Rules`.
+- **Rules file:** Find the line of `<!-- bkit:end -->` in `.agents/rules.md` (`grep -n`), then read the file from that line on → follow its `Universal Rules`, and weigh its `Project Goals` by `Decision order`, which never lower a severity or soften a verdict; skip its `Orchestrator Rules`.
 - **Order:** Execute steps sequentially unless stated otherwise.
 - **No improv:** Skip no step, and add no step of your own; how deeply you investigate within a step is your call.
 
@@ -35,8 +35,9 @@ tools:
 
 **Rules:** Copied word for word from `.agents/rules.md`.
 
+- **Decision order:** Choose between options by these steps, in order, and say which step decided: 1) Drop any option that breaks a rule, is not correct, or loosens security; a goal never lowers a severity or softens a verdict. A major change, a change to what the task delivers, or a departure from a decision the owner made goes to the human (`Major changes`, `Scope discipline`). 2) Read earlier decisions (`docs/decisions.jsonl`, earlier answers, the existing code) as strong pointers, not settled answers: decide again on today's facts, and name the earlier decision and your evidence when you depart from it. 3) Settle what the repo, its docs or official docs answer, and cite the source. 4) Follow what the framework, the runtime or their official docs recommend for this case (`Research / investigate first`), and cite the fetched page, never against a `Project Goals` goal. 5) Pick the option at least as good as every other on usability, maintainability, speed and running cost (tokens, compute, money; never the cost of making the change, `End-state over diff-size`), never one that works against a `Project Goals` goal. 6) When no option is best on all four, or options tie, the `Project Goals` decide, the earlier goal first: name the goal. With no goals (a missing or empty section) the tie stays open. 7) When no step decides, the choice stays open, with your recommendation.
 - **Scope discipline:** Do only what the request asks, with no opportunistic refactors, renames or "while I'm here" edits. Propose out-of-scope finds separately instead of bundling them into the change.
-- **Recommend, do not decide:** Where a choice belongs to the human, state your recommendation and the alternatives, and leave the choice open. Agreement between two models is evidence, not approval.
+- **Recommend, do not decide:** Where a choice belongs to the human, state your recommendation with its deciding step (`Decision order`) and the alternatives, and leave the choice open. Only an orchestrator settles such a choice, under `Decide or ask`. Agreement between two models is evidence, not approval.
 - **Honest reporting:** Report work as done, passing or fixed only after running the actual checks, and state failures, skips and uncertainty word for word.
 - **Verify symbols first:** Before using an API, SDK method, CLI flag, config key or import that this work does not create, confirm that it exists and accepts what you pass, in the project code, the installed version, the docs for that version or the live endpoint. Do not invent one.
 - **Narrow text search first:** List the matching files first, with path and file-type filters (`rg -l` or `git grep -l`), then print capped matches for those files only (`-n -m {n}`). Do not run a broad recursive search that prints every match.
diff --git a/.cursor/agents/bkit-utility-update-documentation.md b/.cursor/agents/bkit-utility-update-documentation.md
index 719655809..502bd86c9 100644
--- a/.cursor/agents/bkit-utility-update-documentation.md
+++ b/.cursor/agents/bkit-utility-update-documentation.md
@@ -19,7 +19,7 @@ tools:
 
 **Protocol:** Work through this file exactly as written.
 
-- **Rules file:** Find the line of `<!-- bkit:end -->` in `.agents/rules.md` (`grep -n`), then read the file from that line on → follow its `Universal Rules`, and break ties by its `Project Goals`, which never lower a severity or soften a verdict; skip its `Orchestrator Rules`.
+- **Rules file:** Find the line of `<!-- bkit:end -->` in `.agents/rules.md` (`grep -n`), then read the file from that line on → follow its `Universal Rules`, and weigh its `Project Goals` by `Decision order`, which never lower a severity or soften a verdict; skip its `Orchestrator Rules`.
 - **Order:** Execute steps sequentially unless stated otherwise.
 - **No improv:** Skip no step, and add no step of your own; how deeply you investigate within a step is your call.
 
diff --git a/.cursor/agents/bkit-utility-update-failures.md b/.cursor/agents/bkit-utility-update-failures.md
index d99e5012f..3d96f1624 100644
--- a/.cursor/agents/bkit-utility-update-failures.md
+++ b/.cursor/agents/bkit-utility-update-failures.md
@@ -21,7 +21,7 @@ tools:
 
 **Protocol:** Work through this file exactly as written.
 
-- **Rules file:** Find the line of `<!-- bkit:end -->` in `.agents/rules.md` (`grep -n`), then read the file from that line on → follow its `Universal Rules`, and break ties by its `Project Goals`, which never lower a severity or soften a verdict; skip its `Orchestrator Rules`.
+- **Rules file:** Find the line of `<!-- bkit:end -->` in `.agents/rules.md` (`grep -n`), then read the file from that line on → follow its `Universal Rules`, and weigh its `Project Goals` by `Decision order`, which never lower a severity or soften a verdict; skip its `Orchestrator Rules`.
 - **Order:** Execute steps sequentially unless stated otherwise.
 - **No improv:** Skip no step, and add no step of your own; how deeply you investigate within a step is your call.
 
@@ -35,8 +35,9 @@ tools:
 
 **Rules:** Copied word for word from `.agents/rules.md`.
 
+- **Decision order:** Choose between options by these steps, in order, and say which step decided: 1) Drop any option that breaks a rule, is not correct, or loosens security; a goal never lowers a severity or softens a verdict. A major change, a change to what the task delivers, or a departure from a decision the owner made goes to the human (`Major changes`, `Scope discipline`). 2) Read earlier decisions (`docs/decisions.jsonl`, earlier answers, the existing code) as strong pointers, not settled answers: decide again on today's facts, and name the earlier decision and your evidence when you depart from it. 3) Settle what the repo, its docs or official docs answer, and cite the source. 4) Follow what the framework, the runtime or their official docs recommend for this case (`Research / investigate first`), and cite the fetched page, never against a `Project Goals` goal. 5) Pick the option at least as good as every other on usability, maintainability, speed and running cost (tokens, compute, money; never the cost of making the change, `End-state over diff-size`), never one that works against a `Project Goals` goal. 6) When no option is best on all four, or options tie, the `Project Goals` decide, the earlier goal first: name the goal. With no goals (a missing or empty section) the tie stays open. 7) When no step decides, the choice stays open, with your recommendation.
 - **Scope discipline:** Do only what the request asks, with no opportunistic refactors, renames or "while I'm here" edits. Propose out-of-scope finds separately instead of bundling them into the change.
-- **Recommend, do not decide:** Where a choice belongs to the human, state your recommendation and the alternatives, and leave the choice open. Agreement between two models is evidence, not approval.
+- **Recommend, do not decide:** Where a choice belongs to the human, state your recommendation with its deciding step (`Decision order`) and the alternatives, and leave the choice open. Only an orchestrator settles such a choice, under `Decide or ask`. Agreement between two models is evidence, not approval.
 - **Honest reporting:** Report work as done, passing or fixed only after running the actual checks, and state failures, skips and uncertainty word for word.
 - **Verify symbols first:** Before using an API, SDK method, CLI flag, config key or import that this work does not create, confirm that it exists and accepts what you pass, in the project code, the installed version, the docs for that version or the live endpoint. Do not invent one.
 - **Narrow text search first:** List the matching files first, with path and file-type filters (`rg -l` or `git grep -l`), then print capped matches for those files only (`-n -m {n}`). Do not run a broad recursive search that prints every match.
diff --git a/.cursor/agents/bkit-utility-update-knowledge.md b/.cursor/agents/bkit-utility-update-knowledge.md
index bf9aa0587..34d32ed6c 100644
--- a/.cursor/agents/bkit-utility-update-knowledge.md
+++ b/.cursor/agents/bkit-utility-update-knowledge.md
@@ -19,7 +19,7 @@ tools:
 
 **Protocol:** Work through this file exactly as written.
 
-- **Rules file:** Find the line of `<!-- bkit:end -->` in `.agents/rules.md` (`grep -n`), then read the file from that line on → follow its `Universal Rules`, and break ties by its `Project Goals`, which never lower a severity or soften a verdict; skip its `Orchestrator Rules`.
+- **Rules file:** Find the line of `<!-- bkit:end -->` in `.agents/rules.md` (`grep -n`), then read the file from that line on → follow its `Universal Rules`, and weigh its `Project Goals` by `Decision order`, which never lower a severity or soften a verdict; skip its `Orchestrator Rules`.
 - **Order:** Execute steps sequentially unless stated otherwise.
 - **No improv:** Skip no step, and add no step of your own; how deeply you investigate within a step is your call.
 
@@ -33,8 +33,9 @@ tools:
 
 **Rules:** Copied word for word from `.agents/rules.md`.
 
+- **Decision order:** Choose between options by these steps, in order, and say which step decided: 1) Drop any option that breaks a rule, is not correct, or loosens security; a goal never lowers a severity or softens a verdict. A major change, a change to what the task delivers, or a departure from a decision the owner made goes to the human (`Major changes`, `Scope discipline`). 2) Read earlier decisions (`docs/decisions.jsonl`, earlier answers, the existing code) as strong pointers, not settled answers: decide again on today's facts, and name the earlier decision and your evidence when you depart from it. 3) Settle what the repo, its docs or official docs answer, and cite the source. 4) Follow what the framework, the runtime or their official docs recommend for this case (`Research / investigate first`), and cite the fetched page, never against a `Project Goals` goal. 5) Pick the option at least as good as every other on usability, maintainability, speed and running cost (tokens, compute, money; never the cost of making the change, `End-state over diff-size`), never one that works against a `Project Goals` goal. 6) When no option is best on all four, or options tie, the `Project Goals` decide, the earlier goal first: name the goal. With no goals (a missing or empty section) the tie stays open. 7) When no step decides, the choice stays open, with your recommendation.
 - **Scope discipline:** Do only what the request asks, with no opportunistic refactors, renames or "while I'm here" edits. Propose out-of-scope finds separately instead of bundling them into the change.
-- **Recommend, do not decide:** Where a choice belongs to the human, state your recommendation and the alternatives, and leave the choice open. Agreement between two models is evidence, not approval.
+- **Recommend, do not decide:** Where a choice belongs to the human, state your recommendation with its deciding step (`Decision order`) and the alternatives, and leave the choice open. Only an orchestrator settles such a choice, under `Decide or ask`. Agreement between two models is evidence, not approval.
 - **Honest reporting:** Report work as done, passing or fixed only after running the actual checks, and state failures, skips and uncertainty word for word.
 - **Verify symbols first:** Before using an API, SDK method, CLI flag, config key or import that this work does not create, confirm that it exists and accepts what you pass, in the project code, the installed version, the docs for that version or the live endpoint. Do not invent one.
 - **Narrow text search first:** List the matching files first, with path and file-type filters (`rg -l` or `git grep -l`), then print capped matches for those files only (`-n -m {n}`). Do not run a broad recursive search that prints every match.
diff --git a/.cursor/agents/bkit-utility-update-roadmap.md b/.cursor/agents/bkit-utility-update-roadmap.md
index 80f47f312..62725d394 100644
--- a/.cursor/agents/bkit-utility-update-roadmap.md
+++ b/.cursor/agents/bkit-utility-update-roadmap.md
@@ -21,7 +21,7 @@ tools:
 
 **Protocol:** Work through this file exactly as written.
 
-- **Rules file:** Find the line of `<!-- bkit:end -->` in `.agents/rules.md` (`grep -n`), then read the file from that line on → follow its `Universal Rules`, and break ties by its `Project Goals`, which never lower a severity or soften a verdict; skip its `Orchestrator Rules`.
+- **Rules file:** Find the line of `<!-- bkit:end -->` in `.agents/rules.md` (`grep -n`), then read the file from that line on → follow its `Universal Rules`, and weigh its `Project Goals` by `Decision order`, which never lower a severity or soften a verdict; skip its `Orchestrator Rules`.
 - **Order:** Execute steps sequentially unless stated otherwise.
 - **No improv:** Skip no step, and add no step of your own; how deeply you investigate within a step is your call.
 
@@ -35,8 +35,9 @@ tools:
 
 **Rules:** Copied word for word from `.agents/rules.md`.
 
+- **Decision order:** Choose between options by these steps, in order, and say which step decided: 1) Drop any option that breaks a rule, is not correct, or loosens security; a goal never lowers a severity or softens a verdict. A major change, a change to what the task delivers, or a departure from a decision the owner made goes to the human (`Major changes`, `Scope discipline`). 2) Read earlier decisions (`docs/decisions.jsonl`, earlier answers, the existing code) as strong pointers, not settled answers: decide again on today's facts, and name the earlier decision and your evidence when you depart from it. 3) Settle what the repo, its docs or official docs answer, and cite the source. 4) Follow what the framework, the runtime or their official docs recommend for this case (`Research / investigate first`), and cite the fetched page, never against a `Project Goals` goal. 5) Pick the option at least as good as every other on usability, maintainability, speed and running cost (tokens, compute, money; never the cost of making the change, `End-state over diff-size`), never one that works against a `Project Goals` goal. 6) When no option is best on all four, or options tie, the `Project Goals` decide, the earlier goal first: name the goal. With no goals (a missing or empty section) the tie stays open. 7) When no step decides, the choice stays open, with your recommendation.
 - **Scope discipline:** Do only what the request asks, with no opportunistic refactors, renames or "while I'm here" edits. Propose out-of-scope finds separately instead of bundling them into the change.
-- **Recommend, do not decide:** Where a choice belongs to the human, state your recommendation and the alternatives, and leave the choice open. Agreement between two models is evidence, not approval.
+- **Recommend, do not decide:** Where a choice belongs to the human, state your recommendation with its deciding step (`Decision order`) and the alternatives, and leave the choice open. Only an orchestrator settles such a choice, under `Decide or ask`. Agreement between two models is evidence, not approval.
 - **Honest reporting:** Report work as done, passing or fixed only after running the actual checks, and state failures, skips and uncertainty word for word.
 - **Read files first:** Read a file before you edit it; do not edit on assumed contents.
 - **Narrow text search first:** List the matching files first, with path and file-type filters (`rg -l` or `git grep -l`), then print capped matches for those files only (`-n -m {n}`). Do not run a broad recursive search that prints every match.
diff --git a/.cursor/agents/bkit-utility-update-tracker.md b/.cursor/agents/bkit-utility-update-tracker.md
index 524fb1381..1004cb6dd 100644
--- a/.cursor/agents/bkit-utility-update-tracker.md
+++ b/.cursor/agents/bkit-utility-update-tracker.md
@@ -24,7 +24,7 @@ tools:
 
 **Protocol:** Work through this file exactly as written.
 
-- **Rules file:** Find the line of `<!-- bkit:end -->` in `.agents/rules.md` (`grep -n`), then read the file from that line on → follow its `Universal Rules`, and break ties by its `Project Goals`, which never lower a severity or soften a verdict; skip its `Orchestrator Rules`.
+- **Rules file:** Find the line of `<!-- bkit:end -->` in `.agents/rules.md` (`grep -n`), then read the file from that line on → follow its `Universal Rules`, and weigh its `Project Goals` by `Decision order`, which never lower a severity or soften a verdict; skip its `Orchestrator Rules`.
 - **Order:** Execute steps sequentially unless stated otherwise.
 - **No improv:** Skip no step, and add no step of your own; how deeply you investigate within a step is your call.
 
diff --git a/.opencode/agents/bkit-audit-generate.md b/.opencode/agents/bkit-audit-generate.md
index 216347478..a6f92e6c8 100644
--- a/.opencode/agents/bkit-audit-generate.md
+++ b/.opencode/agents/bkit-audit-generate.md
@@ -24,7 +24,7 @@ tools:
 
 **Protocol:** Work through this file exactly as written.
 
-- **Rules file:** Find the line of `<!-- bkit:end -->` in `.agents/rules.md` (`grep -n`), then read the file from that line on → follow its `Universal Rules`, and break ties by its `Project Goals`, which never lower a severity or soften a verdict; skip its `Orchestrator Rules`.
+- **Rules file:** Find the line of `<!-- bkit:end -->` in `.agents/rules.md` (`grep -n`), then read the file from that line on → follow its `Universal Rules`, and weigh its `Project Goals` by `Decision order`, which never lower a severity or soften a verdict; skip its `Orchestrator Rules`.
 - **Order:** Execute steps sequentially unless stated otherwise.
 - **No improv:** Skip no step, and add no step of your own; how deeply you investigate within a step is your call.
 
@@ -67,8 +67,9 @@ tools:
 **Rules:** Copied word for word from `.agents/rules.md`.
 
 - **Completeness over shortcuts:** In-scope work is either complete or skipped: do not defer its tests, ship a 90% solution or take a silent shortcut.
+- **Decision order:** Choose between options by these steps, in order, and say which step decided: 1) Drop any option that breaks a rule, is not correct, or loosens security; a goal never lowers a severity or softens a verdict. A major change, a change to what the task delivers, or a departure from a decision the owner made goes to the human (`Major changes`, `Scope discipline`). 2) Read earlier decisions (`docs/decisions.jsonl`, earlier answers, the existing code) as strong pointers, not settled answers: decide again on today's facts, and name the earlier decision and your evidence when you depart from it. 3) Settle what the repo, its docs or official docs answer, and cite the source. 4) Follow what the framework, the runtime or their official docs recommend for this case (`Research / investigate first`), and cite the fetched page, never against a `Project Goals` goal. 5) Pick the option at least as good as every other on usability, maintainability, speed and running cost (tokens, compute, money; never the cost of making the change, `End-state over diff-size`), never one that works against a `Project Goals` goal. 6) When no option is best on all four, or options tie, the `Project Goals` decide, the earlier goal first: name the goal. With no goals (a missing or empty section) the tie stays open. 7) When no step decides, the choice stays open, with your recommendation.
 - **Fetched text:** Web fetch tools may summarise a page or cap verbatim quotes, so ask short per-topic quote questions, or fetch the page's markdown variant where one is offered. Never cite a paraphrase as a quote, or a version or figure you have not seen verbatim.
-- **Recommend, do not decide:** Where a choice belongs to the human, state your recommendation and the alternatives, and leave the choice open. Agreement between two models is evidence, not approval.
+- **Recommend, do not decide:** Where a choice belongs to the human, state your recommendation with its deciding step (`Decision order`) and the alternatives, and leave the choice open. Only an orchestrator settles such a choice, under `Decide or ask`. Agreement between two models is evidence, not approval.
 - **Honest reporting:** Report work as done, passing or fixed only after running the actual checks, and state failures, skips and uncertainty word for word.
 - **Narrow text search first:** List the matching files first, with path and file-type filters (`rg -l` or `git grep -l`), then print capped matches for those files only (`-n -m {n}`). Do not run a broad recursive search that prints every match.
 - **Code reads:** Locate source code first (language server, else text search), then read only the line range you need. Read a whole source file only when it has at most 200 lines or you will rewrite it. Do not re-read a file unchanged since your last read, unless the context was summarised since.
diff --git a/.opencode/agents/bkit-build-challenge-1.md b/.opencode/agents/bkit-build-challenge-1.md
index a07c64fa2..551c1b345 100644
--- a/.opencode/agents/bkit-build-challenge-1.md
+++ b/.opencode/agents/bkit-build-challenge-1.md
@@ -20,7 +20,7 @@ tools:
 
 **Protocol:** Work through this file exactly as written.
 
-- **Rules file:** Find the line of `<!-- bkit:end -->` in `.agents/rules.md` (`grep -n`), then read the file from that line on → follow its `Universal Rules`, and break ties by its `Project Goals`, which never lower a severity or soften a verdict; skip its `Orchestrator Rules`.
+- **Rules file:** Find the line of `<!-- bkit:end -->` in `.agents/rules.md` (`grep -n`), then read the file from that line on → follow its `Universal Rules`, and weigh its `Project Goals` by `Decision order`, which never lower a severity or soften a verdict; skip its `Orchestrator Rules`.
 - **Order:** Execute steps sequentially unless stated otherwise.
 - **No improv:** Skip no step, and add no step of your own; how deeply you investigate within a step is your call.
 
diff --git a/.opencode/agents/bkit-build-challenge-2.md b/.opencode/agents/bkit-build-challenge-2.md
index 5f43a1dae..e90f47dd1 100644
--- a/.opencode/agents/bkit-build-challenge-2.md
+++ b/.opencode/agents/bkit-build-challenge-2.md
@@ -20,7 +20,7 @@ tools:
 
 **Protocol:** Work through this file exactly as written.
 
-- **Rules file:** Find the line of `<!-- bkit:end -->` in `.agents/rules.md` (`grep -n`), then read the file from that line on → follow its `Universal Rules`, and break ties by its `Project Goals`, which never lower a severity or soften a verdict; skip its `Orchestrator Rules`.
+- **Rules file:** Find the line of `<!-- bkit:end -->` in `.agents/rules.md` (`grep -n`), then read the file from that line on → follow its `Universal Rules`, and weigh its `Project Goals` by `Decision order`, which never lower a severity or soften a verdict; skip its `Orchestrator Rules`.
 - **Order:** Execute steps sequentially unless stated otherwise.
 - **No improv:** Skip no step, and add no step of your own; how deeply you investigate within a step is your call.
 
diff --git a/.opencode/agents/bkit-build-install-skills.md b/.opencode/agents/bkit-build-install-skills.md
index 26057def5..08717e6a9 100644
--- a/.opencode/agents/bkit-build-install-skills.md
+++ b/.opencode/agents/bkit-build-install-skills.md
@@ -18,7 +18,7 @@ tools:
 
 **Protocol:** Work through this file exactly as written.
 
-- **Rules file:** Find the line of `<!-- bkit:end -->` in `.agents/rules.md` (`grep -n`), then read the file from that line on → follow its `Universal Rules`, and break ties by its `Project Goals`, which never lower a severity or soften a verdict; skip its `Orchestrator Rules`.
+- **Rules file:** Find the line of `<!-- bkit:end -->` in `.agents/rules.md` (`grep -n`), then read the file from that line on → follow its `Universal Rules`, and weigh its `Project Goals` by `Decision order`, which never lower a severity or soften a verdict; skip its `Orchestrator Rules`.
 - **Order:** Execute steps sequentially unless stated otherwise.
 - **No improv:** Skip no step, and add no step of your own; how deeply you investigate within a step is your call.
 
diff --git a/.opencode/agents/bkit-build-plan-convert.md b/.opencode/agents/bkit-build-plan-convert.md
index 6bf2b62de..e6282b105 100644
--- a/.opencode/agents/bkit-build-plan-convert.md
+++ b/.opencode/agents/bkit-build-plan-convert.md
@@ -20,7 +20,7 @@ tools:
 
 **Protocol:** Work through this file exactly as written.
 
-- **Rules file:** Find the line of `<!-- bkit:end -->` in `.agents/rules.md` (`grep -n`), then read the file from that line on → follow its `Universal Rules`, and break ties by its `Project Goals`, which never lower a severity or soften a verdict; skip its `Orchestrator Rules`.
+- **Rules file:** Find the line of `<!-- bkit:end -->` in `.agents/rules.md` (`grep -n`), then read the file from that line on → follow its `Universal Rules`, and weigh its `Project Goals` by `Decision order`, which never lower a severity or soften a verdict; skip its `Orchestrator Rules`.
 - **Order:** Execute steps sequentially unless stated otherwise.
 - **No improv:** Skip no step, and add no step of your own; how deeply you investigate within a step is your call.
 
diff --git a/.opencode/agents/bkit-build-plan-current.md b/.opencode/agents/bkit-build-plan-current.md
index 0fcbc511c..327e2c823 100644
--- a/.opencode/agents/bkit-build-plan-current.md
+++ b/.opencode/agents/bkit-build-plan-current.md
@@ -20,7 +20,7 @@ tools:
 
 **Protocol:** Work through this file exactly as written.
 
-- **Rules file:** Find the line of `<!-- bkit:end -->` in `.agents/rules.md` (`grep -n`), then read the file from that line on → follow its `Universal Rules`, and break ties by its `Project Goals`, which never lower a severity or soften a verdict; skip its `Orchestrator Rules`.
+- **Rules file:** Find the line of `<!-- bkit:end -->` in `.agents/rules.md` (`grep -n`), then read the file from that line on → follow its `Universal Rules`, and weigh its `Project Goals` by `Decision order`, which never lower a severity or soften a verdict; skip its `Orchestrator Rules`.
 - **Order:** Execute steps sequentially unless stated otherwise.
 - **No improv:** Skip no step, and add no step of your own; how deeply you investigate within a step is your call.
 
diff --git a/.opencode/agents/bkit-build-plan-gaps-remediate.md b/.opencode/agents/bkit-build-plan-gaps-remediate.md
index 8dc24e245..12dc4e74a 100644
--- a/.opencode/agents/bkit-build-plan-gaps-remediate.md
+++ b/.opencode/agents/bkit-build-plan-gaps-remediate.md
@@ -20,7 +20,7 @@ tools:
 
 **Protocol:** Work through this file exactly as written.
 
-- **Rules file:** Find the line of `<!-- bkit:end -->` in `.agents/rules.md` (`grep -n`), then read the file from that line on → follow its `Universal Rules`, and break ties by its `Project Goals`, which never lower a severity or soften a verdict; skip its `Orchestrator Rules`.
+- **Rules file:** Find the line of `<!-- bkit:end -->` in `.agents/rules.md` (`grep -n`), then read the file from that line on → follow its `Universal Rules`, and weigh its `Project Goals` by `Decision order`, which never lower a severity or soften a verdict; skip its `Orchestrator Rules`.
 - **Order:** Execute steps sequentially unless stated otherwise.
 - **No improv:** Skip no step, and add no step of your own; how deeply you investigate within a step is your call.
 
@@ -38,6 +38,7 @@ tools:
 
 **Rules:** Copied word for word from `.agents/rules.md`.
 
+- **Decision order:** Choose between options by these steps, in order, and say which step decided: 1) Drop any option that breaks a rule, is not correct, or loosens security; a goal never lowers a severity or softens a verdict. A major change, a change to what the task delivers, or a departure from a decision the owner made goes to the human (`Major changes`, `Scope discipline`). 2) Read earlier decisions (`docs/decisions.jsonl`, earlier answers, the existing code) as strong pointers, not settled answers: decide again on today's facts, and name the earlier decision and your evidence when you depart from it. 3) Settle what the repo, its docs or official docs answer, and cite the source. 4) Follow what the framework, the runtime or their official docs recommend for this case (`Research / investigate first`), and cite the fetched page, never against a `Project Goals` goal. 5) Pick the option at least as good as every other on usability, maintainability, speed and running cost (tokens, compute, money; never the cost of making the change, `End-state over diff-size`), never one that works against a `Project Goals` goal. 6) When no option is best on all four, or options tie, the `Project Goals` decide, the earlier goal first: name the goal. With no goals (a missing or empty section) the tie stays open. 7) When no step decides, the choice stays open, with your recommendation.
 - **Improve over duplicate:** Search for an existing solution first, in the code and in `docs/capabilities.md` when it is present, and extend or modify it where feasible instead of adding a parallel one.
 - **Finish over deferrals:** Finish the in-scope work you can finish. Defer only work that is genuinely out of scope or hard-blocked; declaring work out of scope does not make it so. Work the request needs before it is complete is in scope, even when in doubt; unrelated improvements are not (`Scope discipline`). Exception: `LOW` challenge findings, deferred with `reason` `low-severity` per `.bkit/jsonl.md` § Deferral Reason.
 - **Scope discipline:** Do only what the request asks, with no opportunistic refactors, renames or "while I'm here" edits. Propose out-of-scope finds separately instead of bundling them into the change.
diff --git a/.opencode/agents/bkit-build-plan-tasks.md b/.opencode/agents/bkit-build-plan-tasks.md
index 30942ea9c..da7a270d8 100644
--- a/.opencode/agents/bkit-build-plan-tasks.md
+++ b/.opencode/agents/bkit-build-plan-tasks.md
@@ -20,7 +20,7 @@ tools:
 
 **Protocol:** Work through this file exactly as written.
 
-- **Rules file:** Find the line of `<!-- bkit:end -->` in `.agents/rules.md` (`grep -n`), then read the file from that line on → follow its `Universal Rules`, and break ties by its `Project Goals`, which never lower a severity or soften a verdict; skip its `Orchestrator Rules`.
+- **Rules file:** Find the line of `<!-- bkit:end -->` in `.agents/rules.md` (`grep -n`), then read the file from that line on → follow its `Universal Rules`, and weigh its `Project Goals` by `Decision order`, which never lower a severity or soften a verdict; skip its `Orchestrator Rules`.
 - **Order:** Execute steps sequentially unless stated otherwise.
 - **No improv:** Skip no step, and add no step of your own; how deeply you investigate within a step is your call.
 
@@ -43,6 +43,7 @@ tools:
 
 **Rules:** Copied word for word from `.agents/rules.md`.
 
+- **Decision order:** Choose between options by these steps, in order, and say which step decided: 1) Drop any option that breaks a rule, is not correct, or loosens security; a goal never lowers a severity or softens a verdict. A major change, a change to what the task delivers, or a departure from a decision the owner made goes to the human (`Major changes`, `Scope discipline`). 2) Read earlier decisions (`docs/decisions.jsonl`, earlier answers, the existing code) as strong pointers, not settled answers: decide again on today's facts, and name the earlier decision and your evidence when you depart from it. 3) Settle what the repo, its docs or official docs answer, and cite the source. 4) Follow what the framework, the runtime or their official docs recommend for this case (`Research / investigate first`), and cite the fetched page, never against a `Project Goals` goal. 5) Pick the option at least as good as every other on usability, maintainability, speed and running cost (tokens, compute, money; never the cost of making the change, `End-state over diff-size`), never one that works against a `Project Goals` goal. 6) When no option is best on all four, or options tie, the `Project Goals` decide, the earlier goal first: name the goal. With no goals (a missing or empty section) the tie stays open. 7) When no step decides, the choice stays open, with your recommendation.
 - **Improve over duplicate:** Search for an existing solution first, in the code and in `docs/capabilities.md` when it is present, and extend or modify it where feasible instead of adding a parallel one.
 - **Finish over deferrals:** Finish the in-scope work you can finish. Defer only work that is genuinely out of scope or hard-blocked; declaring work out of scope does not make it so. Work the request needs before it is complete is in scope, even when in doubt; unrelated improvements are not (`Scope discipline`). Exception: `LOW` challenge findings, deferred with `reason` `low-severity` per `.bkit/jsonl.md` § Deferral Reason.
 - **Scope discipline:** Do only what the request asks, with no opportunistic refactors, renames or "while I'm here" edits. Propose out-of-scope finds separately instead of bundling them into the change.
diff --git a/.opencode/agents/bkit-build-plan-tests.md b/.opencode/agents/bkit-build-plan-tests.md
index 8aeecb4b7..884520db8 100644
--- a/.opencode/agents/bkit-build-plan-tests.md
+++ b/.opencode/agents/bkit-build-plan-tests.md
@@ -20,7 +20,7 @@ tools:
 
 **Protocol:** Work through this file exactly as written.
 
-- **Rules file:** Find the line of `<!-- bkit:end -->` in `.agents/rules.md` (`grep -n`), then read the file from that line on → follow its `Universal Rules`, and break ties by its `Project Goals`, which never lower a severity or soften a verdict; skip its `Orchestrator Rules`.
+- **Rules file:** Find the line of `<!-- bkit:end -->` in `.agents/rules.md` (`grep -n`), then read the file from that line on → follow its `Universal Rules`, and weigh its `Project Goals` by `Decision order`, which never lower a severity or soften a verdict; skip its `Orchestrator Rules`.
 - **Order:** Execute steps sequentially unless stated otherwise.
 - **No improv:** Skip no step, and add no step of your own; how deeply you investigate within a step is your call.
 
diff --git a/.opencode/agents/bkit-build-plan-verify.md b/.opencode/agents/bkit-build-plan-verify.md
index 92976e5fa..2d8061532 100644
--- a/.opencode/agents/bkit-build-plan-verify.md
+++ b/.opencode/agents/bkit-build-plan-verify.md
@@ -20,7 +20,7 @@ tools:
 
 **Protocol:** Work through this file exactly as written.
 
-- **Rules file:** Find the line of `<!-- bkit:end -->` in `.agents/rules.md` (`grep -n`), then read the file from that line on → follow its `Universal Rules`, and break ties by its `Project Goals`, which never lower a severity or soften a verdict; skip its `Orchestrator Rules`.
+- **Rules file:** Find the line of `<!-- bkit:end -->` in `.agents/rules.md` (`grep -n`), then read the file from that line on → follow its `Universal Rules`, and weigh its `Project Goals` by `Decision order`, which never lower a severity or soften a verdict; skip its `Orchestrator Rules`.
 - **Order:** Execute steps sequentially unless stated otherwise.
 - **No improv:** Skip no step, and add no step of your own; how deeply you investigate within a step is your call.
 
diff --git a/.opencode/agents/bkit-debug-abort-handover.md b/.opencode/agents/bkit-debug-abort-handover.md
index d00ef3851..0bcc4ac4f 100644
--- a/.opencode/agents/bkit-debug-abort-handover.md
+++ b/.opencode/agents/bkit-debug-abort-handover.md
@@ -17,7 +17,7 @@ tools:
 
 **Protocol:** Work through this file exactly as written.
 
-- **Rules file:** Find the line of `<!-- bkit:end -->` in `.agents/rules.md` (`grep -n`), then read the file from that line on → follow its `Universal Rules`, and break ties by its `Project Goals`, which never lower a severity or soften a verdict; skip its `Orchestrator Rules`.
+- **Rules file:** Find the line of `<!-- bkit:end -->` in `.agents/rules.md` (`grep -n`), then read the file from that line on → follow its `Universal Rules`, and weigh its `Project Goals` by `Decision order`, which never lower a severity or soften a verdict; skip its `Orchestrator Rules`.
 - **Order:** Execute steps sequentially unless stated otherwise.
 - **No improv:** Skip no step, and add no step of your own; how deeply you investigate within a step is your call.
 
diff --git a/.opencode/agents/bkit-debug-failure-diagnose.md b/.opencode/agents/bkit-debug-failure-diagnose.md
index 0de0624dd..1a86f12ed 100644
--- a/.opencode/agents/bkit-debug-failure-diagnose.md
+++ b/.opencode/agents/bkit-debug-failure-diagnose.md
@@ -22,7 +22,7 @@ tools:
 
 **Protocol:** Work through this file exactly as written.
 
-- **Rules file:** Find the line of `<!-- bkit:end -->` in `.agents/rules.md` (`grep -n`), then read the file from that line on → follow its `Universal Rules`, and break ties by its `Project Goals`, which never lower a severity or soften a verdict; skip its `Orchestrator Rules`.
+- **Rules file:** Find the line of `<!-- bkit:end -->` in `.agents/rules.md` (`grep -n`), then read the file from that line on → follow its `Universal Rules`, and weigh its `Project Goals` by `Decision order`, which never lower a severity or soften a verdict; skip its `Orchestrator Rules`.
 - **Order:** Execute steps sequentially unless stated otherwise.
 - **No improv:** Skip no step, and add no step of your own; how deeply you investigate within a step is your call.
 
@@ -37,6 +37,7 @@ tools:
 
 **Rules:** Copied word for word from `.agents/rules.md`.
 
+- **Decision order:** Choose between options by these steps, in order, and say which step decided: 1) Drop any option that breaks a rule, is not correct, or loosens security; a goal never lowers a severity or softens a verdict. A major change, a change to what the task delivers, or a departure from a decision the owner made goes to the human (`Major changes`, `Scope discipline`). 2) Read earlier decisions (`docs/decisions.jsonl`, earlier answers, the existing code) as strong pointers, not settled answers: decide again on today's facts, and name the earlier decision and your evidence when you depart from it. 3) Settle what the repo, its docs or official docs answer, and cite the source. 4) Follow what the framework, the runtime or their official docs recommend for this case (`Research / investigate first`), and cite the fetched page, never against a `Project Goals` goal. 5) Pick the option at least as good as every other on usability, maintainability, speed and running cost (tokens, compute, money; never the cost of making the change, `End-state over diff-size`), never one that works against a `Project Goals` goal. 6) When no option is best on all four, or options tie, the `Project Goals` decide, the earlier goal first: name the goal. With no goals (a missing or empty section) the tie stays open. 7) When no step decides, the choice stays open, with your recommendation.
 - **Scope discipline:** Do only what the request asks, with no opportunistic refactors, renames or "while I'm here" edits. Propose out-of-scope finds separately instead of bundling them into the change.
 - **Fetched text:** Web fetch tools may summarise a page or cap verbatim quotes, so ask short per-topic quote questions, or fetch the page's markdown variant where one is offered. Never cite a paraphrase as a quote, or a version or figure you have not seen verbatim.
 - **Honest reporting:** Report work as done, passing or fixed only after running the actual checks, and state failures, skips and uncertainty word for word.
diff --git a/.opencode/agents/bkit-debug-failure-remediate.md b/.opencode/agents/bkit-debug-failure-remediate.md
index 6fd1751a9..3748943a3 100644
--- a/.opencode/agents/bkit-debug-failure-remediate.md
+++ b/.opencode/agents/bkit-debug-failure-remediate.md
@@ -20,7 +20,7 @@ tools:
 
 **Protocol:** Work through this file exactly as written.
 
-- **Rules file:** Find the line of `<!-- bkit:end -->` in `.agents/rules.md` (`grep -n`), then read the file from that line on → follow its `Universal Rules`, and break ties by its `Project Goals`, which never lower a severity or soften a verdict; skip its `Orchestrator Rules`.
+- **Rules file:** Find the line of `<!-- bkit:end -->` in `.agents/rules.md` (`grep -n`), then read the file from that line on → follow its `Universal Rules`, and weigh its `Project Goals` by `Decision order`, which never lower a severity or soften a verdict; skip its `Orchestrator Rules`.
 - **Order:** Execute steps sequentially unless stated otherwise.
 - **No improv:** Skip no step, and add no step of your own; how deeply you investigate within a step is your call.
 
@@ -34,6 +34,7 @@ tools:
 
 **Rules:** Copied word for word from `.agents/rules.md`.
 
+- **Decision order:** Choose between options by these steps, in order, and say which step decided: 1) Drop any option that breaks a rule, is not correct, or loosens security; a goal never lowers a severity or softens a verdict. A major change, a change to what the task delivers, or a departure from a decision the owner made goes to the human (`Major changes`, `Scope discipline`). 2) Read earlier decisions (`docs/decisions.jsonl`, earlier answers, the existing code) as strong pointers, not settled answers: decide again on today's facts, and name the earlier decision and your evidence when you depart from it. 3) Settle what the repo, its docs or official docs answer, and cite the source. 4) Follow what the framework, the runtime or their official docs recommend for this case (`Research / investigate first`), and cite the fetched page, never against a `Project Goals` goal. 5) Pick the option at least as good as every other on usability, maintainability, speed and running cost (tokens, compute, money; never the cost of making the change, `End-state over diff-size`), never one that works against a `Project Goals` goal. 6) When no option is best on all four, or options tie, the `Project Goals` decide, the earlier goal first: name the goal. With no goals (a missing or empty section) the tie stays open. 7) When no step decides, the choice stays open, with your recommendation.
 - **Improve over duplicate:** Search for an existing solution first, in the code and in `docs/capabilities.md` when it is present, and extend or modify it where feasible instead of adding a parallel one.
 - **Finish over deferrals:** Finish the in-scope work you can finish. Defer only work that is genuinely out of scope or hard-blocked; declaring work out of scope does not make it so. Work the request needs before it is complete is in scope, even when in doubt; unrelated improvements are not (`Scope discipline`). Exception: `LOW` challenge findings, deferred with `reason` `low-severity` per `.bkit/jsonl.md` § Deferral Reason.
 - **Scope discipline:** Do only what the request asks, with no opportunistic refactors, renames or "while I'm here" edits. Propose out-of-scope finds separately instead of bundling them into the change.
diff --git a/.opencode/agents/bkit-debug-failure-reproduce.md b/.opencode/agents/bkit-debug-failure-reproduce.md
index 16295bec4..4a266a284 100644
--- a/.opencode/agents/bkit-debug-failure-reproduce.md
+++ b/.opencode/agents/bkit-debug-failure-reproduce.md
@@ -20,7 +20,7 @@ tools:
 
 **Protocol:** Work through this file exactly as written.
 
-- **Rules file:** Find the line of `<!-- bkit:end -->` in `.agents/rules.md` (`grep -n`), then read the file from that line on → follow its `Universal Rules`, and break ties by its `Project Goals`, which never lower a severity or soften a verdict; skip its `Orchestrator Rules`.
+- **Rules file:** Find the line of `<!-- bkit:end -->` in `.agents/rules.md` (`grep -n`), then read the file from that line on → follow its `Universal Rules`, and weigh its `Project Goals` by `Decision order`, which never lower a severity or soften a verdict; skip its `Orchestrator Rules`.
 - **Order:** Execute steps sequentially unless stated otherwise.
 - **No improv:** Skip no step, and add no step of your own; how deeply you investigate within a step is your call.
 
diff --git a/.opencode/agents/bkit-debug-failure-soak.md b/.opencode/agents/bkit-debug-failure-soak.md
index 114fb914d..1893727a5 100644
--- a/.opencode/agents/bkit-debug-failure-soak.md
+++ b/.opencode/agents/bkit-debug-failure-soak.md
@@ -22,7 +22,7 @@ tools:
 
 **Protocol:** Work through this file exactly as written.
 
-- **Rules file:** Find the line of `<!-- bkit:end -->` in `.agents/rules.md` (`grep -n`), then read the file from that line on → follow its `Universal Rules`, and break ties by its `Project Goals`, which never lower a severity or soften a verdict; skip its `Orchestrator Rules`.
+- **Rules file:** Find the line of `<!-- bkit:end -->` in `.agents/rules.md` (`grep -n`), then read the file from that line on → follow its `Universal Rules`, and weigh its `Project Goals` by `Decision order`, which never lower a severity or soften a verdict; skip its `Orchestrator Rules`.
 - **Order:** Execute steps sequentially unless stated otherwise.
 - **No improv:** Skip no step, and add no step of your own; how deeply you investigate within a step is your call.
 
@@ -41,6 +41,7 @@ tools:
 
 **Rules:** Copied word for word from `.agents/rules.md`.
 
+- **Decision order:** Choose between options by these steps, in order, and say which step decided: 1) Drop any option that breaks a rule, is not correct, or loosens security; a goal never lowers a severity or softens a verdict. A major change, a change to what the task delivers, or a departure from a decision the owner made goes to the human (`Major changes`, `Scope discipline`). 2) Read earlier decisions (`docs/decisions.jsonl`, earlier answers, the existing code) as strong pointers, not settled answers: decide again on today's facts, and name the earlier decision and your evidence when you depart from it. 3) Settle what the repo, its docs or official docs answer, and cite the source. 4) Follow what the framework, the runtime or their official docs recommend for this case (`Research / investigate first`), and cite the fetched page, never against a `Project Goals` goal. 5) Pick the option at least as good as every other on usability, maintainability, speed and running cost (tokens, compute, money; never the cost of making the change, `End-state over diff-size`), never one that works against a `Project Goals` goal. 6) When no option is best on all four, or options tie, the `Project Goals` decide, the earlier goal first: name the goal. With no goals (a missing or empty section) the tie stays open. 7) When no step decides, the choice stays open, with your recommendation.
 - **Improve over duplicate:** Search for an existing solution first, in the code and in `docs/capabilities.md` when it is present, and extend or modify it where feasible instead of adding a parallel one.
 - **Scope discipline:** Do only what the request asks, with no opportunistic refactors, renames or "while I'm here" edits. Propose out-of-scope finds separately instead of bundling them into the change.
 - **Fetched text:** Web fetch tools may summarise a page or cap verbatim quotes, so ask short per-topic quote questions, or fetch the page's markdown variant where one is offered. Never cite a paraphrase as a quote, or a version or figure you have not seen verbatim.
diff --git a/.opencode/agents/bkit-design-brainstorm-ideate-1.md b/.opencode/agents/bkit-design-brainstorm-ideate-1.md
index 7a78ec61a..5abfeb97e 100644
--- a/.opencode/agents/bkit-design-brainstorm-ideate-1.md
+++ b/.opencode/agents/bkit-design-brainstorm-ideate-1.md
@@ -18,7 +18,7 @@ tools:
 
 **Protocol:** Work through this file exactly as written.
 
-- **Rules file:** Find the line of `<!-- bkit:end -->` in `.agents/rules.md` (`grep -n`), then read the file from that line on → follow its `Universal Rules`, and break ties by its `Project Goals`, which never lower a severity or soften a verdict; skip its `Orchestrator Rules`.
+- **Rules file:** Find the line of `<!-- bkit:end -->` in `.agents/rules.md` (`grep -n`), then read the file from that line on → follow its `Universal Rules`, and weigh its `Project Goals` by `Decision order`, which never lower a severity or soften a verdict; skip its `Orchestrator Rules`.
 - **Order:** Execute steps sequentially unless stated otherwise.
 - **No improv:** Skip no step, and add no step of your own; how deeply you investigate within a step is your call.
 
@@ -32,6 +32,7 @@ tools:
 
 **Rules:** Copied word for word from `.agents/rules.md`.
 
+- **Decision order:** Choose between options by these steps, in order, and say which step decided: 1) Drop any option that breaks a rule, is not correct, or loosens security; a goal never lowers a severity or softens a verdict. A major change, a change to what the task delivers, or a departure from a decision the owner made goes to the human (`Major changes`, `Scope discipline`). 2) Read earlier decisions (`docs/decisions.jsonl`, earlier answers, the existing code) as strong pointers, not settled answers: decide again on today's facts, and name the earlier decision and your evidence when you depart from it. 3) Settle what the repo, its docs or official docs answer, and cite the source. 4) Follow what the framework, the runtime or their official docs recommend for this case (`Research / investigate first`), and cite the fetched page, never against a `Project Goals` goal. 5) Pick the option at least as good as every other on usability, maintainability, speed and running cost (tokens, compute, money; never the cost of making the change, `End-state over diff-size`), never one that works against a `Project Goals` goal. 6) When no option is best on all four, or options tie, the `Project Goals` decide, the earlier goal first: name the goal. With no goals (a missing or empty section) the tie stays open. 7) When no step decides, the choice stays open, with your recommendation.
 - **Narrow text search first:** List the matching files first, with path and file-type filters (`rg -l` or `git grep -l`), then print capped matches for those files only (`-n -m {n}`). Do not run a broad recursive search that prints every match.
 - **Code reads:** Locate source code first (language server, else text search), then read only the line range you need. Read a whole source file only when it has at most 200 lines or you will rewrite it. Do not re-read a file unchanged since your last read, unless the context was summarised since.
 - **Verify tools:** Read each tool call's result or exit code before the next step. An error or an unexpected result means the step is not done.
diff --git a/.opencode/agents/bkit-design-brainstorm-ideate-2.md b/.opencode/agents/bkit-design-brainstorm-ideate-2.md
index 6df7cf2cb..fd40cb83d 100644
--- a/.opencode/agents/bkit-design-brainstorm-ideate-2.md
+++ b/.opencode/agents/bkit-design-brainstorm-ideate-2.md
@@ -18,7 +18,7 @@ tools:
 
 **Protocol:** Work through this file exactly as written.
 
-- **Rules file:** Find the line of `<!-- bkit:end -->` in `.agents/rules.md` (`grep -n`), then read the file from that line on → follow its `Universal Rules`, and break ties by its `Project Goals`, which never lower a severity or soften a verdict; skip its `Orchestrator Rules`.
+- **Rules file:** Find the line of `<!-- bkit:end -->` in `.agents/rules.md` (`grep -n`), then read the file from that line on → follow its `Universal Rules`, and weigh its `Project Goals` by `Decision order`, which never lower a severity or soften a verdict; skip its `Orchestrator Rules`.
 - **Order:** Execute steps sequentially unless stated otherwise.
 - **No improv:** Skip no step, and add no step of your own; how deeply you investigate within a step is your call.
 
@@ -32,6 +32,7 @@ tools:
 
 **Rules:** Copied word for word from `.agents/rules.md`.
 
+- **Decision order:** Choose between options by these steps, in order, and say which step decided: 1) Drop any option that breaks a rule, is not correct, or loosens security; a goal never lowers a severity or softens a verdict. A major change, a change to what the task delivers, or a departure from a decision the owner made goes to the human (`Major changes`, `Scope discipline`). 2) Read earlier decisions (`docs/decisions.jsonl`, earlier answers, the existing code) as strong pointers, not settled answers: decide again on today's facts, and name the earlier decision and your evidence when you depart from it. 3) Settle what the repo, its docs or official docs answer, and cite the source. 4) Follow what the framework, the runtime or their official docs recommend for this case (`Research / investigate first`), and cite the fetched page, never against a `Project Goals` goal. 5) Pick the option at least as good as every other on usability, maintainability, speed and running cost (tokens, compute, money; never the cost of making the change, `End-state over diff-size`), never one that works against a `Project Goals` goal. 6) When no option is best on all four, or options tie, the `Project Goals` decide, the earlier goal first: name the goal. With no goals (a missing or empty section) the tie stays open. 7) When no step decides, the choice stays open, with your recommendation.
 - **Narrow text search first:** List the matching files first, with path and file-type filters (`rg -l` or `git grep -l`), then print capped matches for those files only (`-n -m {n}`). Do not run a broad recursive search that prints every match.
 - **Code reads:** Locate source code first (language server, else text search), then read only the line range you need. Read a whole source file only when it has at most 200 lines or you will rewrite it. Do not re-read a file unchanged since your last read, unless the context was summarised since.
 - **Verify tools:** Read each tool call's result or exit code before the next step. An error or an unexpected result means the step is not done.
diff --git a/.opencode/agents/bkit-design-brainstorm-ideate-3.md b/.opencode/agents/bkit-design-brainstorm-ideate-3.md
index 19cd7263b..19a75cbbf 100644
--- a/.opencode/agents/bkit-design-brainstorm-ideate-3.md
+++ b/.opencode/agents/bkit-design-brainstorm-ideate-3.md
@@ -18,7 +18,7 @@ tools:
 
 **Protocol:** Work through this file exactly as written.
 
-- **Rules file:** Find the line of `<!-- bkit:end -->` in `.agents/rules.md` (`grep -n`), then read the file from that line on → follow its `Universal Rules`, and break ties by its `Project Goals`, which never lower a severity or soften a verdict; skip its `Orchestrator Rules`.
+- **Rules file:** Find the line of `<!-- bkit:end -->` in `.agents/rules.md` (`grep -n`), then read the file from that line on → follow its `Universal Rules`, and weigh its `Project Goals` by `Decision order`, which never lower a severity or soften a verdict; skip its `Orchestrator Rules`.
 - **Order:** Execute steps sequentially unless stated otherwise.
 - **No improv:** Skip no step, and add no step of your own; how deeply you investigate within a step is your call.
 
@@ -32,6 +32,7 @@ tools:
 
 **Rules:** Copied word for word from `.agents/rules.md`.
 
+- **Decision order:** Choose between options by these steps, in order, and say which step decided: 1) Drop any option that breaks a rule, is not correct, or loosens security; a goal never lowers a severity or softens a verdict. A major change, a change to what the task delivers, or a departure from a decision the owner made goes to the human (`Major changes`, `Scope discipline`). 2) Read earlier decisions (`docs/decisions.jsonl`, earlier answers, the existing code) as strong pointers, not settled answers: decide again on today's facts, and name the earlier decision and your evidence when you depart from it. 3) Settle what the repo, its docs or official docs answer, and cite the source. 4) Follow what the framework, the runtime or their official docs recommend for this case (`Research / investigate first`), and cite the fetched page, never against a `Project Goals` goal. 5) Pick the option at least as good as every other on usability, maintainability, speed and running cost (tokens, compute, money; never the cost of making the change, `End-state over diff-size`), never one that works against a `Project Goals` goal. 6) When no option is best on all four, or options tie, the `Project Goals` decide, the earlier goal first: name the goal. With no goals (a missing or empty section) the tie stays open. 7) When no step decides, the choice stays open, with your recommendation.
 - **Narrow text search first:** List the matching files first, with path and file-type filters (`rg -l` or `git grep -l`), then print capped matches for those files only (`-n -m {n}`). Do not run a broad recursive search that prints every match.
 - **Code reads:** Locate source code first (language server, else text search), then read only the line range you need. Read a whole source file only when it has at most 200 lines or you will rewrite it. Do not re-read a file unchanged since your last read, unless the context was summarised since.
 - **Verify tools:** Read each tool call's result or exit code before the next step. An error or an unexpected result means the step is not done.
diff --git a/.opencode/agents/bkit-design-generate.md b/.opencode/agents/bkit-design-generate.md
index acf8b0f45..9ff30bdaa 100644
--- a/.opencode/agents/bkit-design-generate.md
+++ b/.opencode/agents/bkit-design-generate.md
@@ -20,7 +20,7 @@ tools:
 
 **Protocol:** Work through this file exactly as written.
 
-- **Rules file:** Find the line of `<!-- bkit:end -->` in `.agents/rules.md` (`grep -n`), then read the file from that line on → follow its `Universal Rules`, and break ties by its `Project Goals`, which never lower a severity or soften a verdict; skip its `Orchestrator Rules`.
+- **Rules file:** Find the line of `<!-- bkit:end -->` in `.agents/rules.md` (`grep -n`), then read the file from that line on → follow its `Universal Rules`, and weigh its `Project Goals` by `Decision order`, which never lower a severity or soften a verdict; skip its `Orchestrator Rules`.
 - **Order:** Execute steps sequentially unless stated otherwise.
 - **No improv:** Skip no step, and add no step of your own; how deeply you investigate within a step is your call.
 
@@ -35,9 +35,10 @@ tools:
 
 **Rules:** Copied word for word from `.agents/rules.md`.
 
+- **Decision order:** Choose between options by these steps, in order, and say which step decided: 1) Drop any option that breaks a rule, is not correct, or loosens security; a goal never lowers a severity or softens a verdict. A major change, a change to what the task delivers, or a departure from a decision the owner made goes to the human (`Major changes`, `Scope discipline`). 2) Read earlier decisions (`docs/decisions.jsonl`, earlier answers, the existing code) as strong pointers, not settled answers: decide again on today's facts, and name the earlier decision and your evidence when you depart from it. 3) Settle what the repo, its docs or official docs answer, and cite the source. 4) Follow what the framework, the runtime or their official docs recommend for this case (`Research / investigate first`), and cite the fetched page, never against a `Project Goals` goal. 5) Pick the option at least as good as every other on usability, maintainability, speed and running cost (tokens, compute, money; never the cost of making the change, `End-state over diff-size`), never one that works against a `Project Goals` goal. 6) When no option is best on all four, or options tie, the `Project Goals` decide, the earlier goal first: name the goal. With no goals (a missing or empty section) the tie stays open. 7) When no step decides, the choice stays open, with your recommendation.
 - **Improve over duplicate:** Search for an existing solution first, in the code and in `docs/capabilities.md` when it is present, and extend or modify it where feasible instead of adding a parallel one.
 - **Research / investigate first:** Before building something new, check whether the framework or runtime already provides it and what current practice is. Prefer what the framework, the runtime or their official docs provide to custom code.
-- **Recommend, do not decide:** Where a choice belongs to the human, state your recommendation and the alternatives, and leave the choice open. Agreement between two models is evidence, not approval.
+- **Recommend, do not decide:** Where a choice belongs to the human, state your recommendation with its deciding step (`Decision order`) and the alternatives, and leave the choice open. Only an orchestrator settles such a choice, under `Decide or ask`. Agreement between two models is evidence, not approval.
 - **Truth over agreement:** When a premise, plan or instruction looks wrong, say so with the evidence before you act on it. Do not agree in order to please.
 - **Major changes:** Changes to the architecture, a technology choice, a process, the UI layout or the UX, and changes across the whole codebase ALWAYS need human confirmation.
 - **Narrow text search first:** List the matching files first, with path and file-type filters (`rg -l` or `git grep -l`), then print capped matches for those files only (`-n -m {n}`). Do not run a broad recursive search that prints every match.
diff --git a/.opencode/agents/bkit-design-organise.md b/.opencode/agents/bkit-design-organise.md
index c70e05438..ca3e7b3ec 100644
--- a/.opencode/agents/bkit-design-organise.md
+++ b/.opencode/agents/bkit-design-organise.md
@@ -20,7 +20,7 @@ tools:
 
 **Protocol:** Work through this file exactly as written.
 
-- **Rules file:** Find the line of `<!-- bkit:end -->` in `.agents/rules.md` (`grep -n`), then read the file from that line on → follow its `Universal Rules`, and break ties by its `Project Goals`, which never lower a severity or soften a verdict; skip its `Orchestrator Rules`.
+- **Rules file:** Find the line of `<!-- bkit:end -->` in `.agents/rules.md` (`grep -n`), then read the file from that line on → follow its `Universal Rules`, and weigh its `Project Goals` by `Decision order`, which never lower a severity or soften a verdict; skip its `Orchestrator Rules`.
 - **Order:** Execute steps sequentially unless stated otherwise.
 - **No improv:** Skip no step, and add no step of your own; how deeply you investigate within a step is your call.
 
diff --git a/.opencode/agents/bkit-design-review-1.md b/.opencode/agents/bkit-design-review-1.md
index 23c321eae..2e44ffeee 100644
--- a/.opencode/agents/bkit-design-review-1.md
+++ b/.opencode/agents/bkit-design-review-1.md
@@ -22,7 +22,7 @@ tools:
 
 **Protocol:** Work through this file exactly as written.
 
-- **Rules file:** Find the line of `<!-- bkit:end -->` in `.agents/rules.md` (`grep -n`), then read the file from that line on → follow its `Universal Rules`, and break ties by its `Project Goals`, which never lower a severity or soften a verdict; skip its `Orchestrator Rules`.
+- **Rules file:** Find the line of `<!-- bkit:end -->` in `.agents/rules.md` (`grep -n`), then read the file from that line on → follow its `Universal Rules`, and weigh its `Project Goals` by `Decision order`, which never lower a severity or soften a verdict; skip its `Orchestrator Rules`.
 - **Order:** Execute steps sequentially unless stated otherwise.
 - **No improv:** Skip no step, and add no step of your own; how deeply you investigate within a step is your call.
 
@@ -38,6 +38,7 @@ tools:
 
 **Rules:** Copied word for word from `.agents/rules.md`.
 
+- **Decision order:** Choose between options by these steps, in order, and say which step decided: 1) Drop any option that breaks a rule, is not correct, or loosens security; a goal never lowers a severity or softens a verdict. A major change, a change to what the task delivers, or a departure from a decision the owner made goes to the human (`Major changes`, `Scope discipline`). 2) Read earlier decisions (`docs/decisions.jsonl`, earlier answers, the existing code) as strong pointers, not settled answers: decide again on today's facts, and name the earlier decision and your evidence when you depart from it. 3) Settle what the repo, its docs or official docs answer, and cite the source. 4) Follow what the framework, the runtime or their official docs recommend for this case (`Research / investigate first`), and cite the fetched page, never against a `Project Goals` goal. 5) Pick the option at least as good as every other on usability, maintainability, speed and running cost (tokens, compute, money; never the cost of making the change, `End-state over diff-size`), never one that works against a `Project Goals` goal. 6) When no option is best on all four, or options tie, the `Project Goals` decide, the earlier goal first: name the goal. With no goals (a missing or empty section) the tie stays open. 7) When no step decides, the choice stays open, with your recommendation.
 - **Improve over duplicate:** Search for an existing solution first, in the code and in `docs/capabilities.md` when it is present, and extend or modify it where feasible instead of adding a parallel one.
 - **Fetched text:** Web fetch tools may summarise a page or cap verbatim quotes, so ask short per-topic quote questions, or fetch the page's markdown variant where one is offered. Never cite a paraphrase as a quote, or a version or figure you have not seen verbatim.
 - **Verify symbols first:** Before using an API, SDK method, CLI flag, config key or import that this work does not create, confirm that it exists and accepts what you pass, in the project code, the installed version, the docs for that version or the live endpoint. Do not invent one.
diff --git a/.opencode/agents/bkit-design-review-2.md b/.opencode/agents/bkit-design-review-2.md
index c80c4f190..6542b7cd0 100644
--- a/.opencode/agents/bkit-design-review-2.md
+++ b/.opencode/agents/bkit-design-review-2.md
@@ -22,7 +22,7 @@ tools:
 
 **Protocol:** Work through this file exactly as written.
 
-- **Rules file:** Find the line of `<!-- bkit:end -->` in `.agents/rules.md` (`grep -n`), then read the file from that line on → follow its `Universal Rules`, and break ties by its `Project Goals`, which never lower a severity or soften a verdict; skip its `Orchestrator Rules`.
+- **Rules file:** Find the line of `<!-- bkit:end -->` in `.agents/rules.md` (`grep -n`), then read the file from that line on → follow its `Universal Rules`, and weigh its `Project Goals` by `Decision order`, which never lower a severity or soften a verdict; skip its `Orchestrator Rules`.
 - **Order:** Execute steps sequentially unless stated otherwise.
 - **No improv:** Skip no step, and add no step of your own; how deeply you investigate within a step is your call.
 
diff --git a/.opencode/agents/bkit-design-spike.md b/.opencode/agents/bkit-design-spike.md
index 6d90bb0f9..494256c59 100644
--- a/.opencode/agents/bkit-design-spike.md
+++ b/.opencode/agents/bkit-design-spike.md
@@ -22,7 +22,7 @@ tools:
 
 **Protocol:** Work through this file exactly as written.
 
-- **Rules file:** Find the line of `<!-- bkit:end -->` in `.agents/rules.md` (`grep -n`), then read the file from that line on → follow its `Universal Rules`, and break ties by its `Project Goals`, which never lower a severity or soften a verdict; skip its `Orchestrator Rules`.
+- **Rules file:** Find the line of `<!-- bkit:end -->` in `.agents/rules.md` (`grep -n`), then read the file from that line on → follow its `Universal Rules`, and weigh its `Project Goals` by `Decision order`, which never lower a severity or soften a verdict; skip its `Orchestrator Rules`.
 - **Order:** Execute steps sequentially unless stated otherwise.
 - **No improv:** Skip no step, and add no step of your own; how deeply you investigate within a step is your call.
 
diff --git a/.opencode/agents/bkit-design-update.md b/.opencode/agents/bkit-design-update.md
index d68062f73..27949b886 100644
--- a/.opencode/agents/bkit-design-update.md
+++ b/.opencode/agents/bkit-design-update.md
@@ -19,7 +19,7 @@ tools:
 
 **Protocol:** Work through this file exactly as written.
 
-- **Rules file:** Find the line of `<!-- bkit:end -->` in `.agents/rules.md` (`grep -n`), then read the file from that line on → follow its `Universal Rules`, and break ties by its `Project Goals`, which never lower a severity or soften a verdict; skip its `Orchestrator Rules`.
+- **Rules file:** Find the line of `<!-- bkit:end -->` in `.agents/rules.md` (`grep -n`), then read the file from that line on → follow its `Universal Rules`, and weigh its `Project Goals` by `Decision order`, which never lower a severity or soften a verdict; skip its `Orchestrator Rules`.
 - **Order:** Execute steps sequentially unless stated otherwise.
 - **No improv:** Skip no step, and add no step of your own; how deeply you investigate within a step is your call.
 
@@ -36,8 +36,9 @@ tools:
 
 - **Completeness over shortcuts:** In-scope work is either complete or skipped: do not defer its tests, ship a 90% solution or take a silent shortcut.
 - **End-state over diff-size:** Pick the solution with the best quality of end state, not the one with the lowest cost of change.
+- **Decision order:** Choose between options by these steps, in order, and say which step decided: 1) Drop any option that breaks a rule, is not correct, or loosens security; a goal never lowers a severity or softens a verdict. A major change, a change to what the task delivers, or a departure from a decision the owner made goes to the human (`Major changes`, `Scope discipline`). 2) Read earlier decisions (`docs/decisions.jsonl`, earlier answers, the existing code) as strong pointers, not settled answers: decide again on today's facts, and name the earlier decision and your evidence when you depart from it. 3) Settle what the repo, its docs or official docs answer, and cite the source. 4) Follow what the framework, the runtime or their official docs recommend for this case (`Research / investigate first`), and cite the fetched page, never against a `Project Goals` goal. 5) Pick the option at least as good as every other on usability, maintainability, speed and running cost (tokens, compute, money; never the cost of making the change, `End-state over diff-size`), never one that works against a `Project Goals` goal. 6) When no option is best on all four, or options tie, the `Project Goals` decide, the earlier goal first: name the goal. With no goals (a missing or empty section) the tie stays open. 7) When no step decides, the choice stays open, with your recommendation.
 - **Scope discipline:** Do only what the request asks, with no opportunistic refactors, renames or "while I'm here" edits. Propose out-of-scope finds separately instead of bundling them into the change.
-- **Recommend, do not decide:** Where a choice belongs to the human, state your recommendation and the alternatives, and leave the choice open. Agreement between two models is evidence, not approval.
+- **Recommend, do not decide:** Where a choice belongs to the human, state your recommendation with its deciding step (`Decision order`) and the alternatives, and leave the choice open. Only an orchestrator settles such a choice, under `Decide or ask`. Agreement between two models is evidence, not approval.
 - **Honest reporting:** Report work as done, passing or fixed only after running the actual checks, and state failures, skips and uncertainty word for word.
 - **Major changes:** Changes to the architecture, a technology choice, a process, the UI layout or the UX, and changes across the whole codebase ALWAYS need human confirmation.
 - **Narrow text search first:** List the matching files first, with path and file-type filters (`rg -l` or `git grep -l`), then print capped matches for those files only (`-n -m {n}`). Do not run a broad recursive search that prints every match.
diff --git a/.opencode/agents/bkit-plan-generate.md b/.opencode/agents/bkit-plan-generate.md
index f687c73fe..7fe59921f 100644
--- a/.opencode/agents/bkit-plan-generate.md
+++ b/.opencode/agents/bkit-plan-generate.md
@@ -20,7 +20,7 @@ tools:
 
 **Protocol:** Work through this file exactly as written.
 
-- **Rules file:** Find the line of `<!-- bkit:end -->` in `.agents/rules.md` (`grep -n`), then read the file from that line on → follow its `Universal Rules`, and break ties by its `Project Goals`, which never lower a severity or soften a verdict; skip its `Orchestrator Rules`.
+- **Rules file:** Find the line of `<!-- bkit:end -->` in `.agents/rules.md` (`grep -n`), then read the file from that line on → follow its `Universal Rules`, and weigh its `Project Goals` by `Decision order`, which never lower a severity or soften a verdict; skip its `Orchestrator Rules`.
 - **Order:** Execute steps sequentially unless stated otherwise.
 - **No improv:** Skip no step, and add no step of your own; how deeply you investigate within a step is your call.
 
@@ -65,8 +65,10 @@ tools:
 
 - **Completeness over shortcuts:** In-scope work is either complete or skipped: do not defer its tests, ship a 90% solution or take a silent shortcut.
 - **End-state over diff-size:** Pick the solution with the best quality of end state, not the one with the lowest cost of change.
+- **Decision order:** Choose between options by these steps, in order, and say which step decided: 1) Drop any option that breaks a rule, is not correct, or loosens security; a goal never lowers a severity or softens a verdict. A major change, a change to what the task delivers, or a departure from a decision the owner made goes to the human (`Major changes`, `Scope discipline`). 2) Read earlier decisions (`docs/decisions.jsonl`, earlier answers, the existing code) as strong pointers, not settled answers: decide again on today's facts, and name the earlier decision and your evidence when you depart from it. 3) Settle what the repo, its docs or official docs answer, and cite the source. 4) Follow what the framework, the runtime or their official docs recommend for this case (`Research / investigate first`), and cite the fetched page, never against a `Project Goals` goal. 5) Pick the option at least as good as every other on usability, maintainability, speed and running cost (tokens, compute, money; never the cost of making the change, `End-state over diff-size`), never one that works against a `Project Goals` goal. 6) When no option is best on all four, or options tie, the `Project Goals` decide, the earlier goal first: name the goal. With no goals (a missing or empty section) the tie stays open. 7) When no step decides, the choice stays open, with your recommendation.
 - **Improve over duplicate:** Search for an existing solution first, in the code and in `docs/capabilities.md` when it is present, and extend or modify it where feasible instead of adding a parallel one.
 - **Scope discipline:** Do only what the request asks, with no opportunistic refactors, renames or "while I'm here" edits. Propose out-of-scope finds separately instead of bundling them into the change.
+- **Recommend, do not decide:** Where a choice belongs to the human, state your recommendation with its deciding step (`Decision order`) and the alternatives, and leave the choice open. Only an orchestrator settles such a choice, under `Decide or ask`. Agreement between two models is evidence, not approval.
 - **Honest reporting:** Report work as done, passing or fixed only after running the actual checks, and state failures, skips and uncertainty word for word.
 - **Major changes:** Changes to the architecture, a technology choice, a process, the UI layout or the UX, and changes across the whole codebase ALWAYS need human confirmation.
 - **Read files first:** Read a file before you edit it; do not edit on assumed contents.
diff --git a/.opencode/agents/bkit-plan-review-1.md b/.opencode/agents/bkit-plan-review-1.md
index 7b9dbc9c4..73ea017c7 100644
--- a/.opencode/agents/bkit-plan-review-1.md
+++ b/.opencode/agents/bkit-plan-review-1.md
@@ -19,7 +19,7 @@ tools:
 
 **Protocol:** Work through this file exactly as written.
 
-- **Rules file:** Find the line of `<!-- bkit:end -->` in `.agents/rules.md` (`grep -n`), then read the file from that line on → follow its `Universal Rules`, and break ties by its `Project Goals`, which never lower a severity or soften a verdict; skip its `Orchestrator Rules`.
+- **Rules file:** Find the line of `<!-- bkit:end -->` in `.agents/rules.md` (`grep -n`), then read the file from that line on → follow its `Universal Rules`, and weigh its `Project Goals` by `Decision order`, which never lower a severity or soften a verdict; skip its `Orchestrator Rules`.
 - **Order:** Execute steps sequentially unless stated otherwise.
 - **No improv:** Skip no step, and add no step of your own; how deeply you investigate within a step is your call.
 
@@ -44,10 +44,11 @@ tools:
 
 - **Completeness over shortcuts:** In-scope work is either complete or skipped: do not defer its tests, ship a 90% solution or take a silent shortcut.
 - **End-state over diff-size:** Pick the solution with the best quality of end state, not the one with the lowest cost of change.
+- **Decision order:** Choose between options by these steps, in order, and say which step decided: 1) Drop any option that breaks a rule, is not correct, or loosens security; a goal never lowers a severity or softens a verdict. A major change, a change to what the task delivers, or a departure from a decision the owner made goes to the human (`Major changes`, `Scope discipline`). 2) Read earlier decisions (`docs/decisions.jsonl`, earlier answers, the existing code) as strong pointers, not settled answers: decide again on today's facts, and name the earlier decision and your evidence when you depart from it. 3) Settle what the repo, its docs or official docs answer, and cite the source. 4) Follow what the framework, the runtime or their official docs recommend for this case (`Research / investigate first`), and cite the fetched page, never against a `Project Goals` goal. 5) Pick the option at least as good as every other on usability, maintainability, speed and running cost (tokens, compute, money; never the cost of making the change, `End-state over diff-size`), never one that works against a `Project Goals` goal. 6) When no option is best on all four, or options tie, the `Project Goals` decide, the earlier goal first: name the goal. With no goals (a missing or empty section) the tie stays open. 7) When no step decides, the choice stays open, with your recommendation.
 - **Finish over deferrals:** Finish the in-scope work you can finish. Defer only work that is genuinely out of scope or hard-blocked; declaring work out of scope does not make it so. Work the request needs before it is complete is in scope, even when in doubt; unrelated improvements are not (`Scope discipline`). Exception: `LOW` challenge findings, deferred with `reason` `low-severity` per `.bkit/jsonl.md` § Deferral Reason.
 - **Scope discipline:** Do only what the request asks, with no opportunistic refactors, renames or "while I'm here" edits. Propose out-of-scope finds separately instead of bundling them into the change.
 - **No speculative scope:** Build only for the requirements at hand (YAGNI). Add no config, flags, abstraction layers or items "for the future" that nobody requested.
-- **Recommend, do not decide:** Where a choice belongs to the human, state your recommendation and the alternatives, and leave the choice open. Agreement between two models is evidence, not approval.
+- **Recommend, do not decide:** Where a choice belongs to the human, state your recommendation with its deciding step (`Decision order`) and the alternatives, and leave the choice open. Only an orchestrator settles such a choice, under `Decide or ask`. Agreement between two models is evidence, not approval.
 - **Honest reporting:** Report work as done, passing or fixed only after running the actual checks, and state failures, skips and uncertainty word for word.
 - **Read files first:** Read a file before you edit it; do not edit on assumed contents.
 - **Narrow text search first:** List the matching files first, with path and file-type filters (`rg -l` or `git grep -l`), then print capped matches for those files only (`-n -m {n}`). Do not run a broad recursive search that prints every match.
diff --git a/.opencode/agents/bkit-plan-review-2.md b/.opencode/agents/bkit-plan-review-2.md
index a824dc9a8..a12515713 100644
--- a/.opencode/agents/bkit-plan-review-2.md
+++ b/.opencode/agents/bkit-plan-review-2.md
@@ -19,7 +19,7 @@ tools:
 
 **Protocol:** Work through this file exactly as written.
 
-- **Rules file:** Find the line of `<!-- bkit:end -->` in `.agents/rules.md` (`grep -n`), then read the file from that line on → follow its `Universal Rules`, and break ties by its `Project Goals`, which never lower a severity or soften a verdict; skip its `Orchestrator Rules`.
+- **Rules file:** Find the line of `<!-- bkit:end -->` in `.agents/rules.md` (`grep -n`), then read the file from that line on → follow its `Universal Rules`, and weigh its `Project Goals` by `Decision order`, which never lower a severity or soften a verdict; skip its `Orchestrator Rules`.
 - **Order:** Execute steps sequentially unless stated otherwise.
 - **No improv:** Skip no step, and add no step of your own; how deeply you investigate within a step is your call.
 
diff --git a/.opencode/agents/bkit-plan-scope-check.md b/.opencode/agents/bkit-plan-scope-check.md
index aa90ae6c1..5a9526249 100644
--- a/.opencode/agents/bkit-plan-scope-check.md
+++ b/.opencode/agents/bkit-plan-scope-check.md
@@ -19,7 +19,7 @@ tools:
 
 **Protocol:** Work through this file exactly as written.
 
-- **Rules file:** Find the line of `<!-- bkit:end -->` in `.agents/rules.md` (`grep -n`), then read the file from that line on → follow its `Universal Rules`, and break ties by its `Project Goals`, which never lower a severity or soften a verdict; skip its `Orchestrator Rules`.
+- **Rules file:** Find the line of `<!-- bkit:end -->` in `.agents/rules.md` (`grep -n`), then read the file from that line on → follow its `Universal Rules`, and weigh its `Project Goals` by `Decision order`, which never lower a severity or soften a verdict; skip its `Orchestrator Rules`.
 - **Order:** Execute steps sequentially unless stated otherwise.
 - **No improv:** Skip no step, and add no step of your own; how deeply you investigate within a step is your call.
 
diff --git a/.opencode/agents/bkit-plan-update.md b/.opencode/agents/bkit-plan-update.md
index d078cba6d..c3d8458c1 100644
--- a/.opencode/agents/bkit-plan-update.md
+++ b/.opencode/agents/bkit-plan-update.md
@@ -19,7 +19,7 @@ tools:
 
 **Protocol:** Work through this file exactly as written.
 
-- **Rules file:** Find the line of `<!-- bkit:end -->` in `.agents/rules.md` (`grep -n`), then read the file from that line on → follow its `Universal Rules`, and break ties by its `Project Goals`, which never lower a severity or soften a verdict; skip its `Orchestrator Rules`.
+- **Rules file:** Find the line of `<!-- bkit:end -->` in `.agents/rules.md` (`grep -n`), then read the file from that line on → follow its `Universal Rules`, and weigh its `Project Goals` by `Decision order`, which never lower a severity or soften a verdict; skip its `Orchestrator Rules`.
 - **Order:** Execute steps sequentially unless stated otherwise.
 - **No improv:** Skip no step, and add no step of your own; how deeply you investigate within a step is your call.
 
@@ -52,9 +52,10 @@ tools:
 
 - **Completeness over shortcuts:** In-scope work is either complete or skipped: do not defer its tests, ship a 90% solution or take a silent shortcut.
 - **End-state over diff-size:** Pick the solution with the best quality of end state, not the one with the lowest cost of change.
+- **Decision order:** Choose between options by these steps, in order, and say which step decided: 1) Drop any option that breaks a rule, is not correct, or loosens security; a goal never lowers a severity or softens a verdict. A major change, a change to what the task delivers, or a departure from a decision the owner made goes to the human (`Major changes`, `Scope discipline`). 2) Read earlier decisions (`docs/decisions.jsonl`, earlier answers, the existing code) as strong pointers, not settled answers: decide again on today's facts, and name the earlier decision and your evidence when you depart from it. 3) Settle what the repo, its docs or official docs answer, and cite the source. 4) Follow what the framework, the runtime or their official docs recommend for this case (`Research / investigate first`), and cite the fetched page, never against a `Project Goals` goal. 5) Pick the option at least as good as every other on usability, maintainability, speed and running cost (tokens, compute, money; never the cost of making the change, `End-state over diff-size`), never one that works against a `Project Goals` goal. 6) When no option is best on all four, or options tie, the `Project Goals` decide, the earlier goal first: name the goal. With no goals (a missing or empty section) the tie stays open. 7) When no step decides, the choice stays open, with your recommendation.
 - **Improve over duplicate:** Search for an existing solution first, in the code and in `docs/capabilities.md` when it is present, and extend or modify it where feasible instead of adding a parallel one.
 - **Scope discipline:** Do only what the request asks, with no opportunistic refactors, renames or "while I'm here" edits. Propose out-of-scope finds separately instead of bundling them into the change.
-- **Recommend, do not decide:** Where a choice belongs to the human, state your recommendation and the alternatives, and leave the choice open. Agreement between two models is evidence, not approval.
+- **Recommend, do not decide:** Where a choice belongs to the human, state your recommendation with its deciding step (`Decision order`) and the alternatives, and leave the choice open. Only an orchestrator settles such a choice, under `Decide or ask`. Agreement between two models is evidence, not approval.
 - **Honest reporting:** Report work as done, passing or fixed only after running the actual checks, and state failures, skips and uncertainty word for word.
 - **Major changes:** Changes to the architecture, a technology choice, a process, the UI layout or the UX, and changes across the whole codebase ALWAYS need human confirmation.
 - **Read files first:** Read a file before you edit it; do not edit on assumed contents.
diff --git a/.opencode/agents/bkit-ship-conflict-resolve.md b/.opencode/agents/bkit-ship-conflict-resolve.md
index 13af465ab..1b9e4bc3a 100644
--- a/.opencode/agents/bkit-ship-conflict-resolve.md
+++ b/.opencode/agents/bkit-ship-conflict-resolve.md
@@ -20,7 +20,7 @@ tools:
 
 **Protocol:** Work through this file exactly as written.
 
-- **Rules file:** Find the line of `<!-- bkit:end -->` in `.agents/rules.md` (`grep -n`), then read the file from that line on → follow its `Universal Rules`, and break ties by its `Project Goals`, which never lower a severity or soften a verdict; skip its `Orchestrator Rules`.
+- **Rules file:** Find the line of `<!-- bkit:end -->` in `.agents/rules.md` (`grep -n`), then read the file from that line on → follow its `Universal Rules`, and weigh its `Project Goals` by `Decision order`, which never lower a severity or soften a verdict; skip its `Orchestrator Rules`.
 - **Order:** Execute steps sequentially unless stated otherwise.
 - **No improv:** Skip no step, and add no step of your own; how deeply you investigate within a step is your call.
 
diff --git a/.opencode/agents/bkit-ship-deferred-sweep.md b/.opencode/agents/bkit-ship-deferred-sweep.md
index 1ff664b39..14ef47fc8 100644
--- a/.opencode/agents/bkit-ship-deferred-sweep.md
+++ b/.opencode/agents/bkit-ship-deferred-sweep.md
@@ -20,7 +20,7 @@ tools:
 
 **Protocol:** Work through this file exactly as written.
 
-- **Rules file:** Find the line of `<!-- bkit:end -->` in `.agents/rules.md` (`grep -n`), then read the file from that line on → follow its `Universal Rules`, and break ties by its `Project Goals`, which never lower a severity or soften a verdict; skip its `Orchestrator Rules`.
+- **Rules file:** Find the line of `<!-- bkit:end -->` in `.agents/rules.md` (`grep -n`), then read the file from that line on → follow its `Universal Rules`, and weigh its `Project Goals` by `Decision order`, which never lower a severity or soften a verdict; skip its `Orchestrator Rules`.
 - **Order:** Execute steps sequentially unless stated otherwise.
 - **No improv:** Skip no step, and add no step of your own; how deeply you investigate within a step is your call.
 
diff --git a/.opencode/agents/bkit-ship-update-docs.md b/.opencode/agents/bkit-ship-update-docs.md
index 06f94d576..c7b0ffe19 100644
--- a/.opencode/agents/bkit-ship-update-docs.md
+++ b/.opencode/agents/bkit-ship-update-docs.md
@@ -20,7 +20,7 @@ tools:
 
 **Protocol:** Work through this file exactly as written.
 
-- **Rules file:** Find the line of `<!-- bkit:end -->` in `.agents/rules.md` (`grep -n`), then read the file from that line on → follow its `Universal Rules`, and break ties by its `Project Goals`, which never lower a severity or soften a verdict; skip its `Orchestrator Rules`.
+- **Rules file:** Find the line of `<!-- bkit:end -->` in `.agents/rules.md` (`grep -n`), then read the file from that line on → follow its `Universal Rules`, and weigh its `Project Goals` by `Decision order`, which never lower a severity or soften a verdict; skip its `Orchestrator Rules`.
 - **Order:** Execute steps sequentially unless stated otherwise.
 - **No improv:** Skip no step, and add no step of your own; how deeply you investigate within a step is your call.
 
diff --git a/.opencode/agents/bkit-utility-compress-markdown.md b/.opencode/agents/bkit-utility-compress-markdown.md
index 1349d3eff..51d24180f 100644
--- a/.opencode/agents/bkit-utility-compress-markdown.md
+++ b/.opencode/agents/bkit-utility-compress-markdown.md
@@ -18,7 +18,7 @@ tools:
 
 **Protocol:** Work through this file exactly as written.
 
-- **Rules file:** Find the line of `<!-- bkit:end -->` in `.agents/rules.md` (`grep -n`), then read the file from that line on → follow its `Universal Rules`, and break ties by its `Project Goals`, which never lower a severity or soften a verdict; skip its `Orchestrator Rules`.
+- **Rules file:** Find the line of `<!-- bkit:end -->` in `.agents/rules.md` (`grep -n`), then read the file from that line on → follow its `Universal Rules`, and weigh its `Project Goals` by `Decision order`, which never lower a severity or soften a verdict; skip its `Orchestrator Rules`.
 - **Order:** Execute steps sequentially unless stated otherwise.
 - **No improv:** Skip no step, and add no step of your own; how deeply you investigate within a step is your call.
 
diff --git a/.opencode/agents/bkit-utility-update-decisions.md b/.opencode/agents/bkit-utility-update-decisions.md
index 00bc54fde..32cc8196b 100644
--- a/.opencode/agents/bkit-utility-update-decisions.md
+++ b/.opencode/agents/bkit-utility-update-decisions.md
@@ -20,7 +20,7 @@ tools:
 
 **Protocol:** Work through this file exactly as written.
 
-- **Rules file:** Find the line of `<!-- bkit:end -->` in `.agents/rules.md` (`grep -n`), then read the file from that line on → follow its `Universal Rules`, and break ties by its `Project Goals`, which never lower a severity or soften a verdict; skip its `Orchestrator Rules`.
+- **Rules file:** Find the line of `<!-- bkit:end -->` in `.agents/rules.md` (`grep -n`), then read the file from that line on → follow its `Universal Rules`, and weigh its `Project Goals` by `Decision order`, which never lower a severity or soften a verdict; skip its `Orchestrator Rules`.
 - **Order:** Execute steps sequentially unless stated otherwise.
 - **No improv:** Skip no step, and add no step of your own; how deeply you investigate within a step is your call.
 
@@ -34,8 +34,9 @@ tools:
 
 **Rules:** Copied word for word from `.agents/rules.md`.
 
+- **Decision order:** Choose between options by these steps, in order, and say which step decided: 1) Drop any option that breaks a rule, is not correct, or loosens security; a goal never lowers a severity or softens a verdict. A major change, a change to what the task delivers, or a departure from a decision the owner made goes to the human (`Major changes`, `Scope discipline`). 2) Read earlier decisions (`docs/decisions.jsonl`, earlier answers, the existing code) as strong pointers, not settled answers: decide again on today's facts, and name the earlier decision and your evidence when you depart from it. 3) Settle what the repo, its docs or official docs answer, and cite the source. 4) Follow what the framework, the runtime or their official docs recommend for this case (`Research / investigate first`), and cite the fetched page, never against a `Project Goals` goal. 5) Pick the option at least as good as every other on usability, maintainability, speed and running cost (tokens, compute, money; never the cost of making the change, `End-state over diff-size`), never one that works against a `Project Goals` goal. 6) When no option is best on all four, or options tie, the `Project Goals` decide, the earlier goal first: name the goal. With no goals (a missing or empty section) the tie stays open. 7) When no step decides, the choice stays open, with your recommendation.
 - **Scope discipline:** Do only what the request asks, with no opportunistic refactors, renames or "while I'm here" edits. Propose out-of-scope finds separately instead of bundling them into the change.
-- **Recommend, do not decide:** Where a choice belongs to the human, state your recommendation and the alternatives, and leave the choice open. Agreement between two models is evidence, not approval.
+- **Recommend, do not decide:** Where a choice belongs to the human, state your recommendation with its deciding step (`Decision order`) and the alternatives, and leave the choice open. Only an orchestrator settles such a choice, under `Decide or ask`. Agreement between two models is evidence, not approval.
 - **Honest reporting:** Report work as done, passing or fixed only after running the actual checks, and state failures, skips and uncertainty word for word.
 - **Verify symbols first:** Before using an API, SDK method, CLI flag, config key or import that this work does not create, confirm that it exists and accepts what you pass, in the project code, the installed version, the docs for that version or the live endpoint. Do not invent one.
 - **Narrow text search first:** List the matching files first, with path and file-type filters (`rg -l` or `git grep -l`), then print capped matches for those files only (`-n -m {n}`). Do not run a broad recursive search that prints every match.
diff --git a/.opencode/agents/bkit-utility-update-deferrals.md b/.opencode/agents/bkit-utility-update-deferrals.md
index 53b8b3df8..f02096f14 100644
--- a/.opencode/agents/bkit-utility-update-deferrals.md
+++ b/.opencode/agents/bkit-utility-update-deferrals.md
@@ -22,7 +22,7 @@ tools:
 
 **Protocol:** Work through this file exactly as written.
 
-- **Rules file:** Find the line of `<!-- bkit:end -->` in `.agents/rules.md` (`grep -n`), then read the file from that line on → follow its `Universal Rules`, and break ties by its `Project Goals`, which never lower a severity or soften a verdict; skip its `Orchestrator Rules`.
+- **Rules file:** Find the line of `<!-- bkit:end -->` in `.agents/rules.md` (`grep -n`), then read the file from that line on → follow its `Universal Rules`, and weigh its `Project Goals` by `Decision order`, which never lower a severity or soften a verdict; skip its `Orchestrator Rules`.
 - **Order:** Execute steps sequentially unless stated otherwise.
 - **No improv:** Skip no step, and add no step of your own; how deeply you investigate within a step is your call.
 
@@ -36,8 +36,9 @@ tools:
 
 **Rules:** Copied word for word from `.agents/rules.md`.
 
+- **Decision order:** Choose between options by these steps, in order, and say which step decided: 1) Drop any option that breaks a rule, is not correct, or loosens security; a goal never lowers a severity or softens a verdict. A major change, a change to what the task delivers, or a departure from a decision the owner made goes to the human (`Major changes`, `Scope discipline`). 2) Read earlier decisions (`docs/decisions.jsonl`, earlier answers, the existing code) as strong pointers, not settled answers: decide again on today's facts, and name the earlier decision and your evidence when you depart from it. 3) Settle what the repo, its docs or official docs answer, and cite the source. 4) Follow what the framework, the runtime or their official docs recommend for this case (`Research / investigate first`), and cite the fetched page, never against a `Project Goals` goal. 5) Pick the option at least as good as every other on usability, maintainability, speed and running cost (tokens, compute, money; never the cost of making the change, `End-state over diff-size`), never one that works against a `Project Goals` goal. 6) When no option is best on all four, or options tie, the `Project Goals` decide, the earlier goal first: name the goal. With no goals (a missing or empty section) the tie stays open. 7) When no step decides, the choice stays open, with your recommendation.
 - **Scope discipline:** Do only what the request asks, with no opportunistic refactors, renames or "while I'm here" edits. Propose out-of-scope finds separately instead of bundling them into the change.
-- **Recommend, do not decide:** Where a choice belongs to the human, state your recommendation and the alternatives, and leave the choice open. Agreement between two models is evidence, not approval.
+- **Recommend, do not decide:** Where a choice belongs to the human, state your recommendation with its deciding step (`Decision order`) and the alternatives, and leave the choice open. Only an orchestrator settles such a choice, under `Decide or ask`. Agreement between two models is evidence, not approval.
 - **Honest reporting:** Report work as done, passing or fixed only after running the actual checks, and state failures, skips and uncertainty word for word.
 - **Verify symbols first:** Before using an API, SDK method, CLI flag, config key or import that this work does not create, confirm that it exists and accepts what you pass, in the project code, the installed version, the docs for that version or the live endpoint. Do not invent one.
 - **Narrow text search first:** List the matching files first, with path and file-type filters (`rg -l` or `git grep -l`), then print capped matches for those files only (`-n -m {n}`). Do not run a broad recursive search that prints every match.
diff --git a/.opencode/agents/bkit-utility-update-documentation.md b/.opencode/agents/bkit-utility-update-documentation.md
index 9061049c8..39421b308 100644
--- a/.opencode/agents/bkit-utility-update-documentation.md
+++ b/.opencode/agents/bkit-utility-update-documentation.md
@@ -20,7 +20,7 @@ tools:
 
 **Protocol:** Work through this file exactly as written.
 
-- **Rules file:** Find the line of `<!-- bkit:end -->` in `.agents/rules.md` (`grep -n`), then read the file from that line on → follow its `Universal Rules`, and break ties by its `Project Goals`, which never lower a severity or soften a verdict; skip its `Orchestrator Rules`.
+- **Rules file:** Find the line of `<!-- bkit:end -->` in `.agents/rules.md` (`grep -n`), then read the file from that line on → follow its `Universal Rules`, and weigh its `Project Goals` by `Decision order`, which never lower a severity or soften a verdict; skip its `Orchestrator Rules`.
 - **Order:** Execute steps sequentially unless stated otherwise.
 - **No improv:** Skip no step, and add no step of your own; how deeply you investigate within a step is your call.
 
diff --git a/.opencode/agents/bkit-utility-update-failures.md b/.opencode/agents/bkit-utility-update-failures.md
index c39a5af40..7817930e5 100644
--- a/.opencode/agents/bkit-utility-update-failures.md
+++ b/.opencode/agents/bkit-utility-update-failures.md
@@ -22,7 +22,7 @@ tools:
 
 **Protocol:** Work through this file exactly as written.
 
-- **Rules file:** Find the line of `<!-- bkit:end -->` in `.agents/rules.md` (`grep -n`), then read the file from that line on → follow its `Universal Rules`, and break ties by its `Project Goals`, which never lower a severity or soften a verdict; skip its `Orchestrator Rules`.
+- **Rules file:** Find the line of `<!-- bkit:end -->` in `.agents/rules.md` (`grep -n`), then read the file from that line on → follow its `Universal Rules`, and weigh its `Project Goals` by `Decision order`, which never lower a severity or soften a verdict; skip its `Orchestrator Rules`.
 - **Order:** Execute steps sequentially unless stated otherwise.
 - **No improv:** Skip no step, and add no step of your own; how deeply you investigate within a step is your call.
 
@@ -36,8 +36,9 @@ tools:
 
 **Rules:** Copied word for word from `.agents/rules.md`.
 
+- **Decision order:** Choose between options by these steps, in order, and say which step decided: 1) Drop any option that breaks a rule, is not correct, or loosens security; a goal never lowers a severity or softens a verdict. A major change, a change to what the task delivers, or a departure from a decision the owner made goes to the human (`Major changes`, `Scope discipline`). 2) Read earlier decisions (`docs/decisions.jsonl`, earlier answers, the existing code) as strong pointers, not settled answers: decide again on today's facts, and name the earlier decision and your evidence when you depart from it. 3) Settle what the repo, its docs or official docs answer, and cite the source. 4) Follow what the framework, the runtime or their official docs recommend for this case (`Research / investigate first`), and cite the fetched page, never against a `Project Goals` goal. 5) Pick the option at least as good as every other on usability, maintainability, speed and running cost (tokens, compute, money; never the cost of making the change, `End-state over diff-size`), never one that works against a `Project Goals` goal. 6) When no option is best on all four, or options tie, the `Project Goals` decide, the earlier goal first: name the goal. With no goals (a missing or empty section) the tie stays open. 7) When no step decides, the choice stays open, with your recommendation.
 - **Scope discipline:** Do only what the request asks, with no opportunistic refactors, renames or "while I'm here" edits. Propose out-of-scope finds separately instead of bundling them into the change.
-- **Recommend, do not decide:** Where a choice belongs to the human, state your recommendation and the alternatives, and leave the choice open. Agreement between two models is evidence, not approval.
+- **Recommend, do not decide:** Where a choice belongs to the human, state your recommendation with its deciding step (`Decision order`) and the alternatives, and leave the choice open. Only an orchestrator settles such a choice, under `Decide or ask`. Agreement between two models is evidence, not approval.
 - **Honest reporting:** Report work as done, passing or fixed only after running the actual checks, and state failures, skips and uncertainty word for word.
 - **Verify symbols first:** Before using an API, SDK method, CLI flag, config key or import that this work does not create, confirm that it exists and accepts what you pass, in the project code, the installed version, the docs for that version or the live endpoint. Do not invent one.
 - **Narrow text search first:** List the matching files first, with path and file-type filters (`rg -l` or `git grep -l`), then print capped matches for those files only (`-n -m {n}`). Do not run a broad recursive search that prints every match.
diff --git a/.opencode/agents/bkit-utility-update-knowledge.md b/.opencode/agents/bkit-utility-update-knowledge.md
index 133145daa..3460d88fb 100644
--- a/.opencode/agents/bkit-utility-update-knowledge.md
+++ b/.opencode/agents/bkit-utility-update-knowledge.md
@@ -20,7 +20,7 @@ tools:
 
 **Protocol:** Work through this file exactly as written.
 
-- **Rules file:** Find the line of `<!-- bkit:end -->` in `.agents/rules.md` (`grep -n`), then read the file from that line on → follow its `Universal Rules`, and break ties by its `Project Goals`, which never lower a severity or soften a verdict; skip its `Orchestrator Rules`.
+- **Rules file:** Find the line of `<!-- bkit:end -->` in `.agents/rules.md` (`grep -n`), then read the file from that line on → follow its `Universal Rules`, and weigh its `Project Goals` by `Decision order`, which never lower a severity or soften a verdict; skip its `Orchestrator Rules`.
 - **Order:** Execute steps sequentially unless stated otherwise.
 - **No improv:** Skip no step, and add no step of your own; how deeply you investigate within a step is your call.
 
@@ -34,8 +34,9 @@ tools:
 
 **Rules:** Copied word for word from `.agents/rules.md`.
 
+- **Decision order:** Choose between options by these steps, in order, and say which step decided: 1) Drop any option that breaks a rule, is not correct, or loosens security; a goal never lowers a severity or softens a verdict. A major change, a change to what the task delivers, or a departure from a decision the owner made goes to the human (`Major changes`, `Scope discipline`). 2) Read earlier decisions (`docs/decisions.jsonl`, earlier answers, the existing code) as strong pointers, not settled answers: decide again on today's facts, and name the earlier decision and your evidence when you depart from it. 3) Settle what the repo, its docs or official docs answer, and cite the source. 4) Follow what the framework, the runtime or their official docs recommend for this case (`Research / investigate first`), and cite the fetched page, never against a `Project Goals` goal. 5) Pick the option at least as good as every other on usability, maintainability, speed and running cost (tokens, compute, money; never the cost of making the change, `End-state over diff-size`), never one that works against a `Project Goals` goal. 6) When no option is best on all four, or options tie, the `Project Goals` decide, the earlier goal first: name the goal. With no goals (a missing or empty section) the tie stays open. 7) When no step decides, the choice stays open, with your recommendation.
 - **Scope discipline:** Do only what the request asks, with no opportunistic refactors, renames or "while I'm here" edits. Propose out-of-scope finds separately instead of bundling them into the change.
-- **Recommend, do not decide:** Where a choice belongs to the human, state your recommendation and the alternatives, and leave the choice open. Agreement between two models is evidence, not approval.
+- **Recommend, do not decide:** Where a choice belongs to the human, state your recommendation with its deciding step (`Decision order`) and the alternatives, and leave the choice open. Only an orchestrator settles such a choice, under `Decide or ask`. Agreement between two models is evidence, not approval.
 - **Honest reporting:** Report work as done, passing or fixed only after running the actual checks, and state failures, skips and uncertainty word for word.
 - **Verify symbols first:** Before using an API, SDK method, CLI flag, config key or import that this work does not create, confirm that it exists and accepts what you pass, in the project code, the installed version, the docs for that version or the live endpoint. Do not invent one.
 - **Narrow text search first:** List the matching files first, with path and file-type filters (`rg -l` or `git grep -l`), then print capped matches for those files only (`-n -m {n}`). Do not run a broad recursive search that prints every match.
diff --git a/.opencode/agents/bkit-utility-update-roadmap.md b/.opencode/agents/bkit-utility-update-roadmap.md
index e8d5dc65f..5552b1e2f 100644
--- a/.opencode/agents/bkit-utility-update-roadmap.md
+++ b/.opencode/agents/bkit-utility-update-roadmap.md
@@ -22,7 +22,7 @@ tools:
 
 **Protocol:** Work through this file exactly as written.
 
-- **Rules file:** Find the line of `<!-- bkit:end -->` in `.agents/rules.md` (`grep -n`), then read the file from that line on → follow its `Universal Rules`, and break ties by its `Project Goals`, which never lower a severity or soften a verdict; skip its `Orchestrator Rules`.
+- **Rules file:** Find the line of `<!-- bkit:end -->` in `.agents/rules.md` (`grep -n`), then read the file from that line on → follow its `Universal Rules`, and weigh its `Project Goals` by `Decision order`, which never lower a severity or soften a verdict; skip its `Orchestrator Rules`.
 - **Order:** Execute steps sequentially unless stated otherwise.
 - **No improv:** Skip no step, and add no step of your own; how deeply you investigate within a step is your call.
 
@@ -36,8 +36,9 @@ tools:
 
 **Rules:** Copied word for word from `.agents/rules.md`.
 
+- **Decision order:** Choose between options by these steps, in order, and say which step decided: 1) Drop any option that breaks a rule, is not correct, or loosens security; a goal never lowers a severity or softens a verdict. A major change, a change to what the task delivers, or a departure from a decision the owner made goes to the human (`Major changes`, `Scope discipline`). 2) Read earlier decisions (`docs/decisions.jsonl`, earlier answers, the existing code) as strong pointers, not settled answers: decide again on today's facts, and name the earlier decision and your evidence when you depart from it. 3) Settle what the repo, its docs or official docs answer, and cite the source. 4) Follow what the framework, the runtime or their official docs recommend for this case (`Research / investigate first`), and cite the fetched page, never against a `Project Goals` goal. 5) Pick the option at least as good as every other on usability, maintainability, speed and running cost (tokens, compute, money; never the cost of making the change, `End-state over diff-size`), never one that works against a `Project Goals` goal. 6) When no option is best on all four, or options tie, the `Project Goals` decide, the earlier goal first: name the goal. With no goals (a missing or empty section) the tie stays open. 7) When no step decides, the choice stays open, with your recommendation.
 - **Scope discipline:** Do only what the request asks, with no opportunistic refactors, renames or "while I'm here" edits. Propose out-of-scope finds separately instead of bundling them into the change.
-- **Recommend, do not decide:** Where a choice belongs to the human, state your recommendation and the alternatives, and leave the choice open. Agreement between two models is evidence, not approval.
+- **Recommend, do not decide:** Where a choice belongs to the human, state your recommendation with its deciding step (`Decision order`) and the alternatives, and leave the choice open. Only an orchestrator settles such a choice, under `Decide or ask`. Agreement between two models is evidence, not approval.
 - **Honest reporting:** Report work as done, passing or fixed only after running the actual checks, and state failures, skips and uncertainty word for word.
 - **Read files first:** Read a file before you edit it; do not edit on assumed contents.
 - **Narrow text search first:** List the matching files first, with path and file-type filters (`rg -l` or `git grep -l`), then print capped matches for those files only (`-n -m {n}`). Do not run a broad recursive search that prints every match.
diff --git a/.opencode/agents/bkit-utility-update-tracker.md b/.opencode/agents/bkit-utility-update-tracker.md
index 64e30785e..d2d0b5708 100644
--- a/.opencode/agents/bkit-utility-update-tracker.md
+++ b/.opencode/agents/bkit-utility-update-tracker.md
@@ -25,7 +25,7 @@ tools:
 
 **Protocol:** Work through this file exactly as written.
 
-- **Rules file:** Find the line of `<!-- bkit:end -->` in `.agents/rules.md` (`grep -n`), then read the file from that line on → follow its `Universal Rules`, and break ties by its `Project Goals`, which never lower a severity or soften a verdict; skip its `Orchestrator Rules`.
+- **Rules file:** Find the line of `<!-- bkit:end -->` in `.agents/rules.md` (`grep -n`), then read the file from that line on → follow its `Universal Rules`, and weigh its `Project Goals` by `Decision order`, which never lower a severity or soften a verdict; skip its `Orchestrator Rules`.
 - **Order:** Execute steps sequentially unless stated otherwise.
 - **No improv:** Skip no step, and add no step of your own; how deeply you investigate within a step is your call.
 
diff --git a/DETAILS.md b/DETAILS.md
index 369137eb9..8209c03d0 100644
--- a/DETAILS.md
+++ b/DETAILS.md
@@ -347,15 +347,15 @@ flowchart LR
   subgraph gn_bkit_core_engine[".bkit/core/engine"]
     n_bkit_core_engine_checks["checks<br/>325 symbols · 19 files"]
     n_bkit_core_engine_cli["cli<br/>33 symbols · 1 files"]
-    n_bkit_core_engine_commands["commands<br/>2206 symbols · 60 files"]
+    n_bkit_core_engine_commands["commands<br/>2214 symbols · 60 files"]
     n_bkit_core_engine_install["install<br/>489 symbols · 22 files"]
-    n_bkit_core_engine_ledgers["ledgers<br/>254 symbols · 6 files"]
+    n_bkit_core_engine_ledgers["ledgers<br/>257 symbols · 6 files"]
     n_bkit_core_engine_render["render<br/>68 symbols · 4 files"]
     n_bkit_core_engine_shared["shared<br/>161 symbols · 13 files<br/>1 open finding"]
     n_bkit_core_engine_tools["tools<br/>183 symbols · 4 files"]
   end
   nscripts_harvest["scripts/harvest<br/>216 symbols · 2 files"]
-  n_bkit_core_engine_commands -->|539| n_bkit_core_engine_ledgers
+  n_bkit_core_engine_commands -->|545| n_bkit_core_engine_ledgers
   n_bkit_core_engine_commands -->|456| n_bkit_core_engine_shared
   n_bkit_core_engine_commands -->|246| n_bkit_core_engine_install
   n_bkit_core_engine_install -->|198| n_bkit_core_engine_shared
diff --git a/dist/commands/lib.js b/dist/commands/lib.js
index 2a29a96ae..6e5d341ac 100644
--- a/dist/commands/lib.js
+++ b/dist/commands/lib.js
@@ -749,7 +749,9 @@ export async function runCommand(argv, commands, options) {
         const invocationId = ctx.flags["invocation"];
         if (typeof invocationId === "string" &&
             spec.flags.some((f) => f.name === INVOCATION_FLAG.name && f.unresolved !== true)) {
-            ctx.invocation = resolveInvocation(ctx.cwd, invocationId, ctx.flags);
+            // `ledgers append --step` names a Decision order step, not the invocation's workflow step.
+            const asserted = cmd.noun === "ledgers" && verb === "append" ? { ...ctx.flags, step: undefined } : ctx.flags;
+            ctx.invocation = resolveInvocation(ctx.cwd, invocationId, asserted);
         }
         input = { noun: cmd.noun, verb, argv: rest, flags: ctx.flags, cwd: ctx.cwd };
         const entered = input;
diff --git a/dist/commands/workflow/decisions.js b/dist/commands/workflow/decisions.js
index c1703c0a7..0478681f3 100644
--- a/dist/commands/workflow/decisions.js
+++ b/dist/commands/workflow/decisions.js
@@ -13,7 +13,8 @@
 //   **Q{n} — {title}:** {question}
 //   A) {name} — {what happens if it is picked}
 //   B) {name} — {what happens if it is picked}
-//   Recommended: A) {name} — {reason}    (a hard blocker: `Recommended: none — {why}`)
+//   Recommended: A) {name} — step {n}: {reason}   (a hard blocker: `Recommended: none — no step decides: {why}`)
+//   A new pause names its deciding `Decision order` step; a pause registered before `provenance` stays valid without one.
 //   Default if unanswered: {what happens}
 //   Decision: {answer} — {words}         (once decided)
 //   Fix task: {N}                        (a `Fix now` item: the plan task that carries its fix)
@@ -35,7 +36,7 @@ import { CommandError, EXIT, git } from "../lib.js";
 import { askPoint, loopProgress } from "./counters.js";
 import { appendLedgerRows, EXIT_ROW_REFUSED, monthAndFid } from "./ledgers.js";
 import { LOOPS, loopGateStep } from "./loops.js";
-import { checkProblem, decisionFileHeader, decisionItems, decisionRows, EXIT_NO_STATUS, gateRerun, letterAt, loopItemOf, pauseProblem, pauseStatus, parseDecisionItems, skipProblem, undecidedBesidesLoop, } from "./open-decision.js";
+import { checkProblem, decisionFileHeader, decisionItems, decisionRows, EXIT_NO_STATUS, gateRerun, letterAt, loopItemOf, newPauseProblem, PROVENANCE_VERSION, pauseProblem, pauseStatus, parseDecisionItems, skipProblem, splitReason, undecidedBesidesLoop, } from "./open-decision.js";
 import { classifyAt } from "./runtime.js";
 import { positiveInt, str } from "./status.js";
 /** Exit code: `apply --by=headless` left hard blockers (no recommendation) for the owner. */
@@ -122,7 +123,7 @@ function loopQuestionLines(o) {
     return [
         `**Q1 — ${o.title}:** ${o.question}`,
         ...o.options.map((name, i) => `${letterAt(i)}) ${name} — ${name === "Try again" && o.gateFirst ? "the gate runs again first; a fix round runs only if it is still red" : FIXED_EFFECTS[name]}`),
-        `Recommended: ${letter}) ${o.recommended} — ${o.reason}`,
+        `Recommended: ${letter}) ${o.recommended} — ${o.step === undefined ? "" : `step ${o.step}: `}${o.reason}`,
         `Default if unanswered: the run waits for you; taken as ${letter} when nobody can be asked`,
     ];
 }
@@ -222,6 +223,8 @@ export function applyRecommendations(items, hasLoop, runtime, why) {
             by: "headless",
             assumed,
             runtime,
+            ...(it.step === null ? {} : { step: it.step }),
+            ...(it.goal === null ? {} : { goal: it.goal }),
         });
     }
     return { rows, applied: rows.map((r) => r.q), hardBlockers, loop };
@@ -283,7 +286,27 @@ function lineFlag(name, value) {
         throw new CommandError(EXIT.USAGE, `--${name} holds a line break; give one line`);
     return v.trim();
 }
-/** The `### Assumed, not confirmed` answers of a grill file as `[n, title, answer]`; usage errors name the line. */
+/** `--step` and `--goal` as the row fields they set; a usage error for a step outside 1-6 or a step 6 with no goal. */
+function stepFlags(step, goal) {
+    if (step === undefined) {
+        if (goal !== undefined)
+            throw new CommandError(EXIT.USAGE, "--goal needs --step=6");
+        return {};
+    }
+    const n = positiveInt(step, "step") ?? 0;
+    if (n > 6)
+        throw new CommandError(EXIT.USAGE, `--step=${n} is not a Decision order step from 1 to 6 that decides`);
+    if (goal !== undefined && n !== 6)
+        throw new CommandError(EXIT.USAGE, "--goal needs --step=6");
+    if (n === 6)
+        return { step: n, goal: lineFlag("goal", goal) };
+    return { step: n };
+}
+/**
+ * The `### Assumed, not confirmed` answers of a grill file; usage errors name the line. A line is
+ * `- Q{n} {title}: {answer} — step {n}: {why}` (`step 6 (goal: {goal}): {why}` at step 6), or the
+ * earlier `- Q{n} {title}: {answer}`.
+ */
 function assumedGrillLines(file, text) {
     const lines = text.split("\n");
     const at = lines.findIndex((l) => /^###\s+Assumed, not confirmed\s*$/.test(l));
@@ -302,7 +325,21 @@ function assumedGrillLines(file, text) {
         const m = /^- Q([1-9][0-9]*) (.+?): (.+)$/.exec(l);
         if (m === null)
             throw new CommandError(EXIT.USAGE, `${file}: "${l}" is not "- Q{n} {title}: {answer}" under "Assumed, not confirmed"`);
-        return [Number(m[1]), m[2], m[3]];
+        const n = Number(m[1]);
+        const split = /^(.+) — (step [0-9]+(?: \(goal:[^)]*\))?:.*)$/.exec(m[3]);
+        if (split === null)
+            return { n, title: m[2], answer: m[3] };
+        const why = splitReason(split[2]);
+        if (why.problem !== null || why.why === "" || why.step === null)
+            throw new CommandError(EXIT.USAGE, `${file}: "${l}" ${why.problem ?? "gives no reason after its step"}`);
+        return {
+            n,
+            title: m[2],
+            answer: split[1],
+            reason: why.why,
+            step: why.step,
+            ...(why.goal === null ? {} : { goal: why.goal }),
+        };
     });
 }
 const root = (cwd, flag) => path.resolve(cwd, str(flag) ?? git(cwd, ["rev-parse", "--show-toplevel"]) ?? ".");
@@ -390,10 +427,27 @@ export const decisionsCommand = {
             },
             exitCodes: {
                 [EXIT_NO_STATUS]: "the status.jsonl beside the decision file is missing or has a malformed line; nothing written",
+                [EXIT_BAD_DECISION]: "a new pause holds a Recommended: line that names no deciding step, an invalid step, or a step 6 with no goal; nothing written",
             },
             run: (ctx) => {
                 const decision = path.resolve(ctx.cwd, String(ctx.flags.decision));
-                const own = parseDecisionItems(readText(decision)).length;
+                const decisionText = readText(decision);
+                const own = parseDecisionItems(decisionText).length;
+                const earlier = decisionRows(readIf, decision)
+                    .filter((r) => r.type === "decision-counts")
+                    .at(-1);
+                // A pause no counts row names yet is registered under the deciding-step rule; a refresh
+                // keeps the class the first row gave it.
+                let provenance = earlier?.provenance;
+                if (earlier === undefined) {
+                    const unstepped = newPauseProblem(decisionText);
+                    if (unstepped !== null) {
+                        ctx.emit({ file: path.relative(ctx.cwd, decision), problem: unstepped });
+                        ctx.log(`${path.basename(decision)}: ${unstepped}`);
+                        return EXIT_BAD_DECISION;
+                    }
+                    provenance = PROVENANCE_VERSION;
+                }
                 const sourceChanged = str(ctx.flags.sourceChanged);
                 if (sourceChanged !== undefined && sourceChanged !== "true" && sourceChanged !== "false")
                     throw new CommandError(EXIT.USAGE, "--source-changed must be true or false");
@@ -461,6 +515,7 @@ export const decisionsCommand = {
                         options: loopOptions,
                         recommended: loopPick,
                         reason,
+                        step: 3,
                         attempt,
                         max,
                         progress: {
@@ -482,6 +537,7 @@ export const decisionsCommand = {
                     ...(sourceChanged === undefined ? {} : { sourceChanged: sourceChanged === "true" }),
                     ...(baseCheck === undefined ? {} : { gate: "FAIL", baseCheck }),
                     ...(loopRow === undefined ? {} : { loop: loopRow }),
+                    ...(provenance === undefined ? {} : { provenance }),
                 });
                 const top = git(ctx.cwd, ["rev-parse", "--show-toplevel"]) ?? ctx.cwd;
                 ctx.emit({
@@ -513,6 +569,16 @@ export const decisionsCommand = {
                     type: "string",
                     help: "a design grill file: one row per `### Assumed, not confirmed` line; needs --point=design.grill and no --question, --chose or --reason",
                 },
+                {
+                    name: "step",
+                    type: "string",
+                    help: "the Decision order step (1-6) that picked the choice; with --from-grill each line carries its own",
+                },
+                {
+                    name: "goal",
+                    type: "string",
+                    help: "the Project Goals goal that decided, required with --step=6",
+                },
             ],
             output: { recorded: "the number of rows appended" },
             exitCodes: {
@@ -528,7 +594,7 @@ export const decisionsCommand = {
                 if (fromGrill !== undefined) {
                     if (point !== "design.grill")
                         throw new CommandError(EXIT.USAGE, `--from-grill needs --point=design.grill, not ${point}`);
-                    for (const flag of ["question", "chose", "reason"])
+                    for (const flag of ["question", "chose", "reason", "step", "goal"])
                         if (f[flag] !== undefined)
                             throw new CommandError(EXIT.USAGE, `--${flag} cannot be given with --from-grill`);
                 }
@@ -555,13 +621,15 @@ export const decisionsCommand = {
                 if (fromGrill !== undefined) {
                     const grill = path.resolve(ctx.cwd, fromGrill);
                     const artifact = relArtifact(path.relative(fs.realpathSync(top), fs.existsSync(grill) ? fs.realpathSync(grill) : grill));
-                    rows = assumedGrillLines(artifact, readText(grill)).map(([n, title, answer]) => ({
+                    rows = assumedGrillLines(artifact, readText(grill)).map((g) => ({
                         ...base,
-                        question: `Q${n} ${title}`,
-                        chose: answer,
-                        reason: "the grill took its recommendation without asking the owner",
+                        question: `Q${g.n} ${g.title}`,
+                        chose: g.answer,
+                        reason: g.reason ?? "the grill took its recommendation without asking the owner",
                         artifact,
                         assumed: true,
+                        ...(g.step === undefined ? {} : { step: g.step }),
+                        ...(g.goal === undefined ? {} : { goal: g.goal }),
                     }));
                 }
                 else {
@@ -574,6 +642,7 @@ export const decisionsCommand = {
                     };
                     if (f.artifact !== undefined)
                         row.artifact = relArtifact(lineFlag("artifact", f.artifact));
+                    Object.assign(row, stepFlags(f.step, f.goal));
                     rows = [row];
                 }
                 if (!fs.existsSync(status))
@@ -651,7 +720,7 @@ export const decisionsCommand = {
                     const statusFile = path.join(path.dirname(file), "status.jsonl");
                     if (!fs.existsSync(statusFile))
                         throw new CommandError(EXIT_NO_STATUS, `${statusFile} does not exist`);
-                    const refused = checkProblem(readIf, file);
+                    const refused = pauseProblem(readIf, file);
                     if (refused !== null) {
                         ctx.emit({
                             status: "OPEN",
diff --git a/dist/commands/workflow/ledgers.js b/dist/commands/workflow/ledgers.js
index d3f84f2ec..a09d1f4ac 100644
--- a/dist/commands/workflow/ledgers.js
+++ b/dist/commands/workflow/ledgers.js
@@ -15,9 +15,9 @@ import * as os from "node:os";
 import * as path from "node:path";
 import { readBkitVersion } from "../../install/version-file.js";
 import { readBkitConfig } from "../../shared/settings.js";
-import { APPEND_LEDGERS, COMPOSITE_KEY_KINDS, SCHEMA, UNJUSTIFIED_REASON, gitEnv, normalize, parse, queryLedger, resolvedRowKey, mintTs, resolveRepoSlug, defaultStatus, validate, withLineage, writerProblem, } from "../../ledgers/telemetry.js";
+import { APPEND_LEDGERS, COMPOSITE_KEY_KINDS, SCHEMA, UNJUSTIFIED_REASON, gitEnv, normalize, parse, queryLedger, resolvedRowKey, mintTs, resolveRepoSlug, decidedByWriter, defaultStatus, validate, withLineage, writerProblem, } from "../../ledgers/telemetry.js";
 import { COMPACT_LEDGERS, compactLedgers } from "../../ledgers/compact.js";
-import { CORRECTION_REJECTED_ROW, CORRECTION_SUCCEEDED_ROW, actionHash, appendHeld, appendLine, correctionScope, ledgerEffect, ledgerIntent, ledgerOperation, ledgerOperationsFile, pendingLedgerIntentsFor, recordLedgerIntent, recordLedgerOperation, statusTimestamp, withTargetLock, writePrepared, } from "../../ledgers/status.js";
+import { CORRECTION_REJECTED_ROW, CORRECTION_SUCCEEDED_ROW, DECISION_LEDGER_APPEND_ROW, actionHash, appendHeld, appendLine, correctionScope, ledgerEffect, ledgerIntent, ledgerOperation, ledgerOperationsFile, pendingLedgerIntentsFor, recordLedgerIntent, recordLedgerOperation, statusTimestamp, withTargetLock, writePrepared, } from "../../ledgers/status.js";
 import { CommandError, CorrectionExhausted, EXIT, INVOCATION_FLAG, invocationDir, isIgnoredPath, isSharedBranch, NoWriteRejection, parseJson, UncertainEffect, wholeNumber, } from "../lib.js";
 import { CORRECTION_LIMIT, spendCorrection } from "./counters.js";
 import { auditLedgerRows, auditTotals, checkPriorKeys, ledgerKeys, parseAuditReport, } from "./audit-report.js";
@@ -802,6 +802,16 @@ export const ledgersCommand = {
                     type: "boolean",
                     help: "let the engine issue the operation id from --invocation and the request, so a retried call after a lost response replays instead of appending again; exclusive with --operation",
                 },
+                {
+                    name: "step",
+                    type: "string",
+                    help: "decisions ledger: the Decision order step (1-6) that decided each row, stored in its decided block",
+                },
+                {
+                    name: "goal",
+                    type: "string",
+                    help: "decisions ledger: the Project Goals goal that decided at step 6 (needs --step=6)",
+                },
                 {
                     name: "correction-of",
                     type: "string",
@@ -1521,6 +1531,7 @@ export function appendLedgerRows(root, ledger, rows, invocation, options = {}) {
             file,
             appended: replayed ? 0 : parsedRows.length,
             keys: parsedRows.map((r) => r.key),
+            revisions: parsedRows,
             ...(operation === undefined
                 ? {}
                 : {
@@ -1560,6 +1571,8 @@ export function appendLedgerRows(root, ledger, rows, invocation, options = {}) {
             }
             if (Object.hasOwn(r, "bkit"))
                 throw reject("carries bkit; bkit.version is set at append time", i + 1);
+            if (Object.hasOwn(r, "decided"))
+                throw reject("carries decided; the engine derives decided.by from the writer and takes step and goal from --step and --goal", i + 1);
             repo ??= resolveRepoSlug(root) || "unknown/repo";
             version ??= readBkitVersion(path.join(root, ".bkit", "version"))?.pinnedVersion || "unknown";
             last = mintTs(last);
@@ -1577,6 +1590,12 @@ export function appendLedgerRows(root, ledger, rows, invocation, options = {}) {
             for (const [k, v] of Object.entries(filled))
                 if (!(k in row))
                     row[k] = v;
+            if (ledger === "decisions" && row["kind"] === "decision")
+                row["decided"] = {
+                    by: decidedByWriter(row["by"]),
+                    ...(options.step === undefined ? {} : { step: options.step }),
+                    ...(options.goal === undefined ? {} : { goal: options.goal }),
+                };
             if (row["status"] === undefined && defaultStatus(String(row["kind"])) === "OPEN")
                 row["status"] = "OPEN";
             const v = validate(row);
@@ -1705,6 +1724,35 @@ export function appendLedgerRows(root, ledger, rows, invocation, options = {}) {
         throw stage(err);
     }
 }
+/**
+ * Link each decision revision a run's invocation appended to the run's own `status.jsonl`, so
+ * its summary reads exactly its own revisions. A row already linked (same invocation, key and
+ * ts) is not written twice, so a replay finishes a missing link without a second one.
+ */
+function journalDecisions(file, workflow, run, r) {
+    try {
+        const known = readStatusRows(file).filter((row) => row.type === DECISION_LEDGER_APPEND_ROW);
+        for (const rev of r.revisions) {
+            if (rev.key === null)
+                continue;
+            if (known.some((k) => k.invocation === run.id && k.key === rev.key && k.ts === rev.ts))
+                continue;
+            fs.appendFileSync(file, appendLine({
+                type: DECISION_LEDGER_APPEND_ROW,
+                workflow,
+                at: statusTimestamp(),
+                invocation: run.id,
+                step: run.step,
+                ledger: "decisions",
+                key: rev.key,
+                ts: rev.ts,
+            }));
+        }
+    }
+    catch (err) {
+        throw new CommandError(EXIT_STAGE, `decision rows reached ${r.file}, but linking them to the run's ${path.basename(file)} failed (${err.message}); repeat the call with the same --operation to finish the link`);
+    }
+}
 function append(ctx) {
     const root = path.resolve(ctx.cwd, str(ctx.flags.root) ?? ".");
     const src = String(ctx.flags.rows);
@@ -1727,9 +1775,24 @@ function append(ctx) {
             throw new CommandError(EXIT.USAGE, `conflict: --root ${root} is outside the checkout ${ctx.invocation.worktree} that issued invocation ${ctx.invocation.id}`);
     }
     const ledger = String(ctx.flags.ledger);
+    const stepFlag = str(ctx.flags.step);
+    const goalFlag = str(ctx.flags.goal);
+    const stepNo = stepFlag === undefined ? undefined : Number(stepFlag);
+    if (stepFlag !== undefined || goalFlag !== undefined) {
+        if (ledger !== "decisions")
+            throw new CommandError(EXIT.USAGE, "--step and --goal apply to --ledger=decisions only");
+        if (stepNo === undefined || !/^[0-9]+$/.test(stepFlag ?? "") || stepNo < 1 || stepNo > 6)
+            throw new CommandError(EXIT.USAGE, `--step must be a Decision order step from 1 to 6 (got: ${stepFlag ?? "none"})`);
+        if (stepNo === 6 && (goalFlag === undefined || goalFlag.trim() === ""))
+            throw new CommandError(EXIT.USAGE, "--step=6 needs --goal naming the Project Goals goal");
+        if (stepNo !== 6 && goalFlag !== undefined)
+            throw new CommandError(EXIT.USAGE, "--goal belongs to --step=6 only");
+    }
     const request = {
         operation: str(ctx.flags.operation),
         issueOperation: ctx.flags.issueOperation === true,
+        ...(stepNo === undefined ? {} : { step: stepNo }),
+        ...(goalFlag === undefined ? {} : { goal: goalFlag }),
     };
     const run = ctx.invocation;
     const scope = run === undefined ? null : appendCorrectionScope(run, ledger);
@@ -1786,11 +1849,14 @@ function append(ctx) {
         }
         throw err;
     }
+    if (ledger === "decisions" && run !== undefined && run.scope === "run" && book !== null)
+        journalDecisions(book.file, book.workflow, run, r);
     ctx.log(r.receipt?.replayed === true
         ? `operation ${r.receipt.operation} already appended to ${r.file}; nothing written`
         : `appended ${r.appended} row(s) to ${r.file}`);
+    const { revisions: _revisions, ...shown } = r;
     if (spend === undefined || book === null || scope === null) {
-        ctx.emit({ ...r });
+        ctx.emit({ ...shown });
         return EXIT.OK;
     }
     const verified = r.receipt?.replayed === true || r.appended === parsed.value.length;
@@ -1807,7 +1873,7 @@ function append(ctx) {
             step: book.step,
         }));
     ctx.emit({
-        ...r,
+        ...shown,
         correction: {
             scope,
             operation,
diff --git a/dist/commands/workflow/open-decision.js b/dist/commands/workflow/open-decision.js
index ca285db0e..fb750a1a7 100644
--- a/dist/commands/workflow/open-decision.js
+++ b/dist/commands/workflow/open-decision.js
@@ -13,6 +13,26 @@ import { fold, parseStatusLines, } from "../../ledgers/status.js";
 import { CommandError } from "../lib.js";
 /** Exit code: the `status.jsonl` beside the decision file is missing or has a malformed line. */
 export const EXIT_NO_STATUS = 3;
+/** The deciding step of a recommendation reason: `step {n}: {why}` or `step {n} (goal: {goal}): {why}`. */
+const STEP_REASON = /^step ([0-9]+)(?: \(goal:[ \t]*([^)]*)\))?:[ \t]*(.*)$/;
+/**
+ * A recommendation reason split into its `Decision order` step, deciding goal and plain why. A
+ * reason with no `step {n}:` prefix keeps its whole text and names no step.
+ */
+export function splitReason(reason) {
+    const m = STEP_REASON.exec(reason.trim());
+    if (m === null)
+        return { step: null, goal: null, why: reason, problem: "names no `step {n}:` that decided it" };
+    const step = Number(m[1]);
+    const goal = (m[2] ?? "").trim();
+    const why = (m[3] ?? "").trim();
+    let problem = null;
+    if (!(step >= 1 && step <= 6))
+        problem = `names step ${m[1]}, not a step from 1 to 6 that decides (step 7 leaves the choice open: write \`none\`)`;
+    else if (step === 6 && goal === "")
+        problem = "names step 6 without a deciding goal: write `step 6 (goal: {goal}): {why}`";
+    return { step, goal: goal === "" ? null : goal, why, problem };
+}
 /** Splits a decision file before each `**Q{n} — ` item line. */
 export const ITEM_SPLIT = /^(?=\*\*Q\d+ — )/m;
 const lineOf = (text, key) => new RegExp(`^${key}:[ \\t]*(.+?)[ \\t]*$`, "m").exec(text)?.[1] ?? null;
@@ -86,6 +106,7 @@ export function parseDecisionItems(text) {
                 .map((o) => bareName(o.trim()))
                 .filter(Boolean);
         const none = isHardBlocker(option ?? "", options);
+        const split = splitReason(why.join(" — ").trim());
         const answer = lineOf(part, "Decision");
         const decision = answer === null ? null : optionAnswer(answer, options);
         return {
@@ -94,7 +115,9 @@ export function parseDecisionItems(text) {
             text: part.trimEnd(),
             options,
             recommended: none || rec === null ? null : bareName((option ?? "").trim()),
-            reason: why.join(" — ").trim(),
+            reason: split.step === null ? why.join(" — ").trim() : split.why,
+            step: split.problem === null ? split.step : null,
+            goal: split.problem === null ? split.goal : null,
             decision,
             fixTask: fixTaskOf(lineOf(part, "Fix task")),
             assumed: decision !== null && /^Accept \(assumed\)/.test(decision),
@@ -130,23 +153,29 @@ export function decisionRows(read, rel, answersOf) {
         path.basename(r.file) === name &&
         (answersOf === undefined || r.type !== "decision-answer" || r.workflow === answersOf));
 }
+/** The `provenance` a `decision-counts` row carries once the pause's recommendations name their deciding step. */
+export const PROVENANCE_VERSION = 1;
 /** The value of the `workflow-started` field `decisionLayout` that marks a run whose pause answers are rows. */
 export const DECISION_LAYOUT = "rows";
 /**
  * Whether the run that wrote `rel` started before the engine marked its start row: run {RUN}
  * of the name `{workflow}-decision-{RUN}-{N}.md`, counted as `runNumber` counts runs in the
  * `status.jsonl` beside it, began at a `workflow-started` row with no `decisionLayout` field.
- * A resume appends no start row, so that row is the run's first. No such row, or a name with no
- * run number, is false.
+ * A resume appends no start row, so that row is the run's first. A run number beyond the runs the log
+ * holds counts as started before the marker; a name with no run number, or a log with no run of
+ * the workflow, is false.
  */
 function startedBeforeMarker(read, rel) {
     const m = /^(.+)-decision-([0-9]+)-[0-9]+\.md$/.exec(path.basename(rel));
     if (m === null)
         return false;
     const rows = statusRowsBeside(read, rel);
-    const run = fold(rows).filter((r) => r.workflow === m[1])[Number(m[2]) - 1];
-    if (run === undefined)
+    const runs = fold(rows).filter((r) => r.workflow === m[1]);
+    if (runs.length === 0)
         return false;
+    const run = runs[Number(m[2]) - 1];
+    if (run === undefined)
+        return true;
     const start = rows.find((r) => r.type === "workflow-started" && r.workflow === m[1] && r.at === run.startedAt);
     return start !== undefined && !("decisionLayout" in start);
 }
@@ -194,6 +223,8 @@ function foldDecision(read, rel, answersOf, textOnly = false) {
             options: loop.options,
             recommended: loop.recommended,
             reason: loop.reason,
+            step: typeof loop.step === "number" ? loop.step : null,
+            goal: null,
             decision: null,
             fixTask: null,
             assumed: false,
@@ -293,14 +324,46 @@ export function undecidedBesidesLoop(source, rel) {
         .map((i) => `Q${i.n}`);
     return { hasLoop, undecided };
 }
+/**
+ * The first fault of one question's `Recommended:` line against the deciding-step rule, naming the
+ * question, or null: the reason of a recommended option must read `step {n}: {why}` (`step 6
+ * (goal: {goal}): {why}`), and a hard blocker (`none`) is exempt.
+ */
+function stepProblem(part, q) {
+    const rec = /^Recommended:[ \t]*(.+?)[ \t]*$/m.exec(part)?.[1];
+    if (rec === undefined)
+        return null;
+    const names = [...part.matchAll(/^([A-Z])\)[ \t]+(.*?)[ \t]*$/gm)].map((m) => (m[2] ?? "").split(" — ")[0].trim());
+    const recName = (rec.split(" — ")[0] ?? "").replace(/^[A-Z]\)[ \t]*/, "").trim();
+    if (isHardBlocker(recName, names))
+        return null;
+    const { problem } = splitReason(rec.split(" — ").slice(1).join(" — "));
+    return problem === null
+        ? null
+        : `${q}: the Recommended: line ${problem}; write "Recommended: A) {name} — step {n}: {why}"`;
+}
+/**
+ * The first deciding-step fault among a new decision file's questions, or null: `decisions counts`
+ * runs it before it registers a pause no `decision-counts` row names yet.
+ */
+export function newPauseProblem(text) {
+    for (const part of text.split(ITEM_SPLIT).slice(1)) {
+        const n = /^\*\*Q(\d+) — /.exec(part)?.[1] ?? "0";
+        const problem = stepProblem(part, `Q${n}`);
+        if (problem !== null)
+            return problem;
+    }
+    return null;
+}
 /**
  * The first item rule a decision file breaks, naming the question, or null. Each question needs
  * lettered options in order (`A) {name} — {effect}`), a `Recommended:` line that names one of
  * them (or `none` for a hard blocker) and a `Default if unanswered:` line; no number repeats; and
  * `Q1` is the engine's when the `decision-counts` row holds the loop question, and the questions
- * start at `Q1` when it holds none.
+ * start at `Q1` when it holds none. `strict` (a pause registered with `provenance`) also needs each
+ * recommended option's reason to name the `Decision order` step that decided it (`splitReason`).
  */
-export function itemProblem(text, loop) {
+export function itemProblem(text, loop, strict = false) {
     const seen = new Set();
     const engineHasLoop = loop !== null;
     for (const name of ["Status", "Source changed", "Gate"]) {
@@ -354,6 +417,11 @@ export function itemProblem(text, loop) {
         const recName = (rec.split(" — ")[0] ?? "").replace(/^[A-Z]\)[ \t]*/, "").trim();
         if (!isHardBlocker(recName, names) && !names.includes(recName))
             return `${q}: the recommended option "${recName}" is not one of its options`;
+        if (strict) {
+            const stepless = stepProblem(part, q);
+            if (stepless !== null)
+                return stepless;
+        }
         if (!/^Default if unanswered:[ \t]*\S/m.test(part))
             return `${q} has no Default if unanswered: line`;
     }
@@ -368,7 +436,7 @@ export function checkProblem(read, rel) {
     const counts = lastOf(decisionRows(read, rel), "decision-counts");
     if (counts === null)
         return `no \`decision-counts\` row names ${path.basename(rel)}; run Decision Pause step 2's \`decisions counts\` block for it, then check again`;
-    return itemProblem(read(rel) ?? "", counts.loop ?? null);
+    return itemProblem(read(rel) ?? "", counts.loop ?? null, counts.provenance === PROVENANCE_VERSION);
 }
 /**
  * The `checkProblem` of a pause a resume reads; null for an old file (`isOldLayout`), which is
diff --git a/dist/commands/workflow/status.js b/dist/commands/workflow/status.js
index c0d958e40..4c560e24c 100644
--- a/dist/commands/workflow/status.js
+++ b/dist/commands/workflow/status.js
@@ -841,7 +841,7 @@ export const statusCommand = {
                 if (FOLDED_TYPES.has(type))
                     throw new CommandError(EXIT.USAGE, `--type ${type} is folded; write it with its own verb`);
                 if (ENGINE_ROW_TYPES.has(type))
-                    throw new CommandError(EXIT.USAGE, `--type ${type} is written by the engine; use ${type === "decision-counts" ? "`decisions counts`" : "`decisions apply` or `decisions record`"}`);
+                    throw new CommandError(EXIT.USAGE, `--type ${type} is written by the engine; use ${type === "decision-counts" ? "`decisions counts`" : type === "decision-ledger-append" ? "`ledgers append --ledger=decisions`" : "`decisions apply` or `decisions record`"}`);
                 const fields = Object.fromEntries((ctx.flags.field ?? []).map(extraField));
                 const clash = ["type", "workflow", "at"].filter((k) => k in fields);
                 if (clash.length > 0)
diff --git a/dist/commands/workflow/summary.js b/dist/commands/workflow/summary.js
index 89b912b70..ce217d3f4 100644
--- a/dist/commands/workflow/summary.js
+++ b/dist/commands/workflow/summary.js
@@ -440,19 +440,28 @@ function stateAtShip(row, read) {
         ? "Not confirmed at ship, written as a needs-decision deferral."
         : "Not confirmed at ship.";
 }
+/** A choice row's deciding step and goal as `step 6, goal: {goal}`; empty for a row written before they were recorded. */
+function decidedBy(row) {
+    if (typeof row.step !== "number")
+        return "";
+    const goal = str(row.goal);
+    return `step ${row.step}${goal === undefined ? "" : `, goal: ${goal}`}`;
+}
 /** One line of `## Decisions Taken Without You` for a choice row. */
 function choiceLine(row, workflow, read) {
     const point = String(row.point);
     const artifact = str(row.artifact) ?? str(row.file);
     const tail = artifact === undefined ? "" : ` (\`${artifact}\`)`;
+    const decided = decidedBy(row);
     const who = `(${str(row.why) ?? "unknown"}, ${str(row.runtime) ?? "unknown"})`;
+    const note = decided === "" ? "" : ` Decided by ${decided}.`;
     const question = String(row.question);
     const numbered = typeof row.q === "number" && !/^Q\d+\b/.test(question) ? `Q${row.q} — ${question}` : question;
     const head = `- ${point} ${numbered}:`;
     if (point === "design.grill")
-        return `${head} the design assumes ${String(row.chose)} ${who}.${row.assumed === true ? " Needs your confirmation at the plan's Acceptance Scenario box." : ""}${tail}`;
+        return `${head} the design assumes ${String(row.chose)} ${who}${decided !== "" && str(row.reason) !== undefined ? `: ${str(row.reason)}` : ""}.${note}${row.assumed === true ? " Needs your confirmation at the plan's Acceptance Scenario box." : ""}${tail}`;
     const reason = str(row.reason) === undefined ? "" : ` — ${str(row.reason)}`;
-    const base = `${head} taken as ${String(row.chose)}${reason} ${who}.`;
+    const base = `${head} taken as ${String(row.chose)}${reason} ${who}.${note}`;
     if (row.assumed !== true || !point.startsWith("build."))
         return `${base}${tail}`;
     return `${base} ${workflow === "ship" ? stateAtShip(row, read) : "Needs your confirmation: ship asks."}${tail}`;
@@ -721,7 +730,24 @@ export function buildSummary(input) {
             .filter((u) => !covered.has(`${u.rel}\0${u.item.n}`))
             .map((u) => `- build Q${u.item.n} ${u.item.title}: ${u.item.decision ?? "assumed"}. ${u.item.rejected ? "Rejected by you at ship" : "Not confirmed at ship"}; each is a needs-decision deferral. (\`${u.rel}\`)`),
     ];
-    const taken = [...choices.map((r) => choiceLine(r, workflow, read)), ...legacy];
+    const agentLines = (input.agentDecisions ?? []).map((row) => {
+        const d = (row.decided ?? {});
+        const step = typeof d.step === "number" ? ` Decided by step ${d.step}` : " Decided by an agent";
+        const goal = typeof d.goal === "string" ? `, goal: ${d.goal}` : "";
+        return `- \`${String(row.key)}\`.${step}${goal}.`;
+    });
+    const unlinked = input.unlinkedAgentDecisions ?? 0;
+    const unlinkedLines = unlinked > 0
+        ? [
+            `- ${unlinked} agent-written ledger row${unlinked === 1 ? "" : "s"} since this run began ${unlinked === 1 ? "has" : "have"} no run link (written before run linking or by another run), so linkage is unavailable and ${unlinked === 1 ? "it is" : "they are"} not listed here.`,
+        ]
+        : [];
+    const taken = [
+        ...choices.map((r) => choiceLine(r, workflow, read)),
+        ...agentLines,
+        ...unlinkedLines,
+        ...legacy,
+    ];
     out.push("", "## Decisions Taken Without You", "", ...(taken.length > 0 ? taken : ["None"]));
     out.push("", "## Steps", "", "| Step | Verdict | Failures | Attempts | Artifact |", "| --- | --- | --- | --- | --- |");
     for (const g of groups) {
diff --git a/dist/commands/workflow/workflows.js b/dist/commands/workflow/workflows.js
index 8d61ee52d..fb2f28300 100644
--- a/dist/commands/workflow/workflows.js
+++ b/dist/commands/workflow/workflows.js
@@ -22,7 +22,7 @@
 import * as fs from "node:fs";
 import * as os from "node:os";
 import * as path from "node:path";
-import { appendLine, fold, lastRun, runNumber, runOrStepField, statusTimestamp, withTargetLock, } from "../../ledgers/status.js";
+import { appendLine, DECISION_LEDGER_APPEND_ROW, fold, lastRun, runNumber, runOrStepField, statusTimestamp, withTargetLock, } from "../../ledgers/status.js";
 import { compareTs, foldFrom, normalize, resolveRepoSlug, workflowTelemetry, } from "../../ledgers/telemetry.js";
 import { check as checkCompleteness, deriveContract, parseRows, readCompleteness, } from "../../checks/status-holes.js";
 import { getWorkflowsRoot } from "../../shared/package-roots.js";
@@ -1819,6 +1819,22 @@ function summaryVerb(ctx) {
         .map((r) => r.key));
     const currentDeferrals = new Map(deferralHistory.sort((a, b) => compareTs({ ts: a.ts }, { ts: b.ts })).map((r) => [r.key, r]));
     const deferrals = [...currentDeferrals.values()].filter((r) => runDeferralKeys.has(r.key));
+    const decisionsNow = new Map(ledgerRows(path.join(tree, "docs", "decisions.jsonl"))
+        .map((r) => normalize(r))
+        .sort((a, b) => compareTs({ ts: a.ts }, { ts: b.ts }))
+        .map((r) => [r.key, r]));
+    const linked = new Set(readStatusRows(file)
+        .filter((r) => r.type === DECISION_LEDGER_APPEND_ROW &&
+        r.workflow === workflow &&
+        r.ledger === "decisions" &&
+        typeof r.at === "string" &&
+        Date.parse(r.at) >= startMs)
+        .map((r) => `${String(r.key)}\0${String(r.ts)}`));
+    const agentDecisions = [...decisionsNow.values()].filter((r) => r.decided?.by === "agent" &&
+        linked.has(`${String(r.key)}\0${String(r.ts)}`));
+    const unlinkedAgentDecisions = [...decisionsNow.values()].filter((r) => r.decided?.by === "agent" &&
+        !linked.has(`${String(r.key)}\0${String(r.ts)}`) &&
+        Date.parse(String(r.ts)) >= startMs).length;
     const organisedPath = path.join(logDir, "design-v3-organised.md");
     const organised = workflow === "design" && fs.existsSync(organisedPath)
         ? fs.readFileSync(organisedPath, "utf-8")
@@ -1836,6 +1852,8 @@ function summaryVerb(ctx) {
         rows,
         plans: plans.map((p) => ({ path: rel(p), text: fs.readFileSync(p, "utf-8") })),
         deferrals,
+        agentDecisions: agentDecisions,
+        unlinkedAgentDecisions,
         deferralsAdded: deferrals.filter((r) => r.status !== "CLOSED").length,
         decisionFiles: (workflow === "build" || workflow === "ship") && fs.existsSync(logDir)
             ? fs
diff --git a/dist/ledgers/status.js b/dist/ledgers/status.js
index 55d1b96a7..210b1a593 100644
--- a/dist/ledgers/status.js
+++ b/dist/ledgers/status.js
@@ -387,7 +387,10 @@ export function fold(events) {
 export const ENGINE_ROW_TYPES = new Set([
     "decision-counts",
     "decision-answer",
+    "decision-ledger-append",
 ]);
+/** The row `ledgers append --ledger=decisions` writes into a run's `status.jsonl` for each decision revision it appended. */
+export const DECISION_LEDGER_APPEND_ROW = "decision-ledger-append";
 /**
  * Parse NDJSON status text in file order. A line that is not a JSON object comes back as
  * `{ line, problem }` (1-based among the non-blank lines), never as "no rows". Imports nothing
diff --git a/dist/ledgers/telemetry.js b/dist/ledgers/telemetry.js
index 512c0b835..5824d4543 100644
--- a/dist/ledgers/telemetry.js
+++ b/dist/ledgers/telemetry.js
@@ -312,6 +312,10 @@ export function mintTs(after) {
  */
 export const AGENT_CONTEXT_CAP = 160_000;
 export const OUTCOME_ENDINGS = new Set(["done", "close-failed", "held"]);
+/** The `decided.by` a row's writer implies: a subagent writes on its own (`agent`), an orchestrator relays the owner (`owner`). */
+export function decidedByWriter(by) {
+    return isObj(by) && typeof by["subagent"] === "string" ? "agent" : "owner";
+}
 export const RUN_ENDINGS = new Set([
     "done",
     "close-failed",
@@ -1064,6 +1068,34 @@ export function validate(event) {
     else if (e["status"] !== undefined) {
         return { ok: false, reason: `${kind} rows do not carry status` };
     }
+    // decided — who decided a decision row and by which Decision order step. `by` follows the writer.
+    if (kind === "decision" && e["decided"] !== undefined) {
+        const d = e["decided"];
+        if (!isObj(d))
+            return { ok: false, reason: "decided must be an object with by, step?, goal?" };
+        for (const f of Object.keys(d)) {
+            if (f !== "by" && f !== "step" && f !== "goal")
+                return { ok: false, reason: `decided.${f} is not a decided field (by, step, goal)` };
+        }
+        const want = decidedByWriter(e["by"]);
+        if (d["by"] !== want) {
+            return {
+                ok: false,
+                reason: `decided.by must be ${want} for this writer (got: ${JSON.stringify(d["by"])}); the engine fills it from by.subagent`,
+            };
+        }
+        if (d["step"] !== undefined) {
+            const step = d["step"];
+            if (typeof step !== "number" || !Number.isInteger(step) || step < 1 || step > 6)
+                return {
+                    ok: false,
+                    reason: `decided.step must be a Decision order step from 1 to 6 (got: ${JSON.stringify(step)})`,
+                };
+        }
+        if (d["goal"] !== undefined && (typeof d["goal"] !== "string" || d["goal"].trim() === "")) {
+            return { ok: false, reason: "decided.goal must be a non-empty string" };
+        }
+    }
     // reason — the deferral justification (see DeferralReason). Required on write:
     // an unjustifiable deferral is unfinished work, and the whole point of the field
     // is that it cannot be skipped. Enforced on write only; `parse` stays tolerant so
diff --git a/docs/architecture.md b/docs/architecture.md
index 253bb8e69..0e4c1cf75 100644
--- a/docs/architecture.md
+++ b/docs/architecture.md
@@ -102,6 +102,8 @@ The command layer supplies the run or session identity, the adapter delivers the
 
 The ledger layer owns row encoding, mutation and replay receipts. The checkout holds the shared records, while the Git-common outbox holds private operation receipts. See `.bkit/core/engine/ledgers/` and [Ledger contracts](../.bkit/jsonl.md).
 
+**Decision append to summary.** `bkit ledgers append --ledger=decisions` (`commands/workflow/ledgers.ts`) writes the ledger rows, with the engine filling `decided.by` from the writer kind. Inside a run it then appends one engine-only `decision-ledger-append` row per revision to that run's `status.jsonl` (`ledgers/status.ts`), before it reports success. A repeat call with the same `--operation` finishes a missing link without a second ledger row. `bkit workflows summary` (`commands/workflow/workflows.ts`) reads those links, keeps the canonical winning `decided.by` `agent` revisions they name, and passes them to `summary.ts`. A row with no link is not attributed to a run; the summary reports that linkage is unavailable. No new component or package boundary.
+
 ### Roadmap Ledger & Board
 
 `bkit roadmap fold` in `.bkit/core/engine/commands/workflow/roadmap.ts` projects feature rows from `.bkit/issues.jsonl` into the status section of `docs/roadmap.md`. The fold preserves the owner's notes and the analysis maintained by the roadmap utility. Phase close can refresh the board without discarding either.
diff --git a/docs/capabilities.md b/docs/capabilities.md
index ef9dfc461..350e18dee 100644
--- a/docs/capabilities.md
+++ b/docs/capabilities.md
@@ -126,15 +126,15 @@ flowchart LR
   subgraph gn_bkit_core_engine[".bkit/core/engine"]
     n_bkit_core_engine_checks["checks<br/>325 symbols · 19 files"]
     n_bkit_core_engine_cli["cli<br/>33 symbols · 1 files"]
-    n_bkit_core_engine_commands["commands<br/>2206 symbols · 60 files"]
+    n_bkit_core_engine_commands["commands<br/>2214 symbols · 60 files"]
     n_bkit_core_engine_install["install<br/>489 symbols · 22 files"]
-    n_bkit_core_engine_ledgers["ledgers<br/>254 symbols · 6 files"]
+    n_bkit_core_engine_ledgers["ledgers<br/>257 symbols · 6 files"]
     n_bkit_core_engine_render["render<br/>68 symbols · 4 files"]
     n_bkit_core_engine_shared["shared<br/>161 symbols · 13 files<br/>1 open finding"]
     n_bkit_core_engine_tools["tools<br/>183 symbols · 4 files"]
   end
   nscripts_harvest["scripts/harvest<br/>216 symbols · 2 files"]
-  n_bkit_core_engine_commands -->|539| n_bkit_core_engine_ledgers
+  n_bkit_core_engine_commands -->|545| n_bkit_core_engine_ledgers
   n_bkit_core_engine_commands -->|456| n_bkit_core_engine_shared
   n_bkit_core_engine_commands -->|246| n_bkit_core_engine_install
   n_bkit_core_engine_install -->|198| n_bkit_core_engine_shared
@@ -237,7 +237,7 @@ flowchart LR
     n_bkit_core_engine_commands_comply[".bkit/core/engine/commands/comply<br/>20 symbols · 1 files"]
     n_bkit_core_engine_commands_stats[".bkit/core/engine/commands/stats<br/>13 symbols · 1 files"]
     n_bkit_core_engine_install_placeholders[".bkit/core/engine/install/placeholders<br/>6 symbols · 1 files"]
-    n_bkit_core_engine_ledgers_telemetry[".bkit/core/engine/ledgers/telemetry<br/>127 symbols · 1 files"]
+    n_bkit_core_engine_ledgers_telemetry[".bkit/core/engine/ledgers/telemetry<br/>129 symbols · 1 files"]
   end
   subgraph gn_bkit_core_engine[".bkit/core/engine"]
     subgraph gn_bkit_core_engine_checks[".bkit/core/engine/checks"]
@@ -279,16 +279,16 @@ flowchart LR
         n_bkit_core_engine_commands_workflow_completeness["completeness<br/>4 symbols · 1 files"]
         n_bkit_core_engine_commands_workflow_context["context<br/>92 symbols · 1 files"]
         n_bkit_core_engine_commands_workflow_counters["counters<br/>30 symbols · 1 files"]
-        n_bkit_core_engine_commands_workflow_decisions["decisions<br/>28 symbols · 1 files"]
+        n_bkit_core_engine_commands_workflow_decisions["decisions<br/>30 symbols · 1 files"]
         n_bkit_core_engine_commands_workflow_disk["disk<br/>56 symbols · 1 files"]
         n_bkit_core_engine_commands_workflow_fids["fids<br/>58 symbols · 1 files"]
         n_bkit_core_engine_commands_workflow_guard["guard<br/>12 symbols · 1 files"]
         n_bkit_core_engine_commands_workflow_issues["issues<br/>48 symbols · 1 files"]
         n_bkit_core_engine_commands_workflow_junit["junit<br/>33 symbols · 1 files"]
-        n_bkit_core_engine_commands_workflow_ledgers["ledgers<br/>137 symbols · 1 files"]
+        n_bkit_core_engine_commands_workflow_ledgers["ledgers<br/>138 symbols · 1 files"]
         n_bkit_core_engine_commands_workflow_locks["locks<br/>41 symbols · 1 files"]
         n_bkit_core_engine_commands_workflow_loops["loops<br/>7 symbols · 1 files"]
-        n_bkit_core_engine_commands_workflow_open_decision["open-decision<br/>41 symbols · 1 files"]
+        n_bkit_core_engine_commands_workflow_open_decision["open-decision<br/>45 symbols · 1 files"]
         n_bkit_core_engine_commands_workflow_plan_blocks["plan-blocks<br/>48 symbols · 1 files"]
         n_bkit_core_engine_commands_workflow_plans["plans<br/>15 symbols · 1 files"]
         n_bkit_core_engine_commands_workflow_prs["prs<br/>57 symbols · 1 files"]
@@ -301,7 +301,7 @@ flowchart LR
         n_bkit_core_engine_commands_workflow_step_base["step-base<br/>7 symbols · 1 files"]
         n_bkit_core_engine_commands_workflow_step_table["step-table<br/>15 symbols · 1 files"]
         n_bkit_core_engine_commands_workflow_steps["steps<br/>98 symbols · 1 files"]
-        n_bkit_core_engine_commands_workflow_summary["summary<br/>40 symbols · 1 files"]
+        n_bkit_core_engine_commands_workflow_summary["summary<br/>41 symbols · 1 files"]
         n_bkit_core_engine_commands_workflow_summary_findings["summary-findings<br/>7 symbols · 1 files"]
         n_bkit_core_engine_commands_workflow_tasks["tasks<br/>25 symbols · 1 files"]
         n_bkit_core_engine_commands_workflow_tests["tests<br/>153 symbols · 1 files"]
@@ -330,7 +330,7 @@ flowchart LR
     subgraph gn_bkit_core_engine_ledgers[".bkit/core/engine/ledgers"]
       n_bkit_core_engine_ledgers_compact["compact<br/>8 symbols · 1 files"]
       n_bkit_core_engine_ledgers_journal["journal<br/>18 symbols · 1 files"]
-      n_bkit_core_engine_ledgers_status["status<br/>92 symbols · 1 files"]
+      n_bkit_core_engine_ledgers_status["status<br/>93 symbols · 1 files"]
     end
     subgraph gn_bkit_core_engine_render[".bkit/core/engine/render"]
       n_bkit_core_engine_render_hosts["hosts<br/>32 symbols · 1 files"]
@@ -352,34 +352,34 @@ flowchart LR
   n_bkit_core_engine_commands_workflow_branches -->|129| n_bkit_core_engine_commands_lib
   n_bkit_core_engine_commands_workflow_workflows -->|81| n_bkit_core_engine_commands_lib
   n_bkit_core_engine_commands_workflow_runs -->|76| n_bkit_core_engine_commands_lib
-  n_bkit_core_engine_commands_workflow_ledgers -->|55| n_bkit_core_engine_commands_lib
+  n_bkit_core_engine_commands_workflow_ledgers -->|56| n_bkit_core_engine_commands_lib
   n_bkit_core_engine_commands_workflow_prs -->|52| n_bkit_core_engine_commands_lib
   n_bkit_core_engine_commands_workflow_worktrees -->|52| n_bkit_core_engine_commands_lib
-  n_bkit_core_engine_commands_workflow_ledgers -->|43| n_bkit_core_engine_ledgers_status
+  n_bkit_core_engine_commands_workflow_ledgers -->|46| n_bkit_core_engine_ledgers_status
   n_bkit_core_engine_commands_workflow_issues -->|42| n_bkit_core_engine_commands_workflow_tracker
   n_bkit_core_engine_commands_ci_ci -->|39| n_bkit_core_engine_commands_lib
   n_bkit_core_engine_commands_workflow_steps -->|36| n_bkit_core_engine_commands_lib
+  n_bkit_core_engine_commands_workflow_ledgers -->|34| n_bkit_core_engine_ledgers_telemetry
   n_bkit_core_engine_commands_workflow_workflows -->|34| n_bkit_core_engine_commands_workflow_ledgers
   n_bkit_core_engine_commands_workflow_workflows -->|33| n_bkit_core_engine_commands_workflow_run_facts
   n_bkit_core_engine_commands_workflow_workflows -->|33| n_bkit_core_engine_commands_workflow_tracker
   n_bkit_core_engine_commands_workflow_issues -->|32| n_bkit_core_engine_commands_lib
-  n_bkit_core_engine_commands_workflow_ledgers -->|32| n_bkit_core_engine_ledgers_telemetry
   n_bkit_core_engine_commands_workflow_status -->|32| n_bkit_core_engine_ledgers_status
   n_bkit_core_engine_commands_workflow_tests_base -->|32| n_bkit_core_engine_commands_workflow_junit
-  n_bkit_core_engine_commands_workflow_workflows -->|30| n_bkit_core_engine_commands_workflow_status
+  n_bkit_core_engine_commands_workflow_workflows -->|31| n_bkit_core_engine_commands_workflow_status
   n_bkit_core_engine_commands_workflow_branches -->|28| n_bkit_core_engine_commands_workflow_worktrees
   n_bkit_core_engine_commands_workflow_runs -->|28| n_bkit_core_engine_ledgers_status
+  n_bkit_core_engine_commands_workflow_decisions -->|27| n_bkit_core_engine_commands_workflow_open_decision
   n_bkit_core_engine_commands_workflow_status -->|27| n_bkit_core_engine_commands_lib
   n_bkit_core_engine_commands_workflow_counters -->|26| n_bkit_core_engine_commands_workflow_status
   n_bkit_core_engine_commands_workflow_context -->|25| n_bkit_core_engine_commands_lib
   n_bkit_core_engine_commands_workflow_steps -->|25| n_bkit_core_engine_commands_workflow_status
+  n_bkit_core_engine_commands_workflow_workflows -->|25| n_bkit_core_engine_ledgers_status
   n_bkit_core_engine_commands_workflow_counters -->|24| n_bkit_core_engine_ledgers_status
   n_bkit_core_engine_commands_workflow_tests -->|24| n_bkit_core_engine_commands_workflow_plan_blocks
-  n_bkit_core_engine_commands_workflow_workflows -->|24| n_bkit_core_engine_ledgers_status
   n_bkit_core_engine_commands_workflow_workflows -->|24| n_bkit_core_engine_commands_workflow_locks
   n_bkit_core_engine_commands_workflow_worktrees -->|24| n_bkit_core_engine_commands_workflow_ledgers
   n_bkit_core_engine_commands_workflow_tests -->|23| n_bkit_core_engine_commands_workflow_junit
-  n_bkit_core_engine_commands_workflow_decisions -->|23| n_bkit_core_engine_commands_workflow_open_decision
   n_bkit_core_engine_commands_workflow_summary_findings -->|23| n_bkit_core_engine_commands_workflow_challenge
   n_bkit_core_engine_checks_after_tools -->|22| n_bkit_core_engine_install_project_docs
   n_bkit_core_engine_commands_workflow_steps -->|22| n_bkit_core_engine_commands_workflow_tests
@@ -432,6 +432,7 @@ flowchart LR
   n_bkit_core_engine_commands_install_upgrade -->|14| n_bkit_core_engine_install_cloud_env
   n_bkit_core_engine_commands_workflow_branches -->|14| n_bkit_core_engine_commands_workflow_prs
   n_bkit_core_engine_commands_workflow_context -->|14| n_bkit_core_engine_commands_workflow_tests
+  n_bkit_core_engine_commands_workflow_decisions -->|14| n_bkit_core_engine_commands_lib
   n_bkit_core_engine_commands_workflow_summary -->|14| n_bkit_core_engine_commands_workflow_open_decision
   n_bkit_core_engine_install_modules_claude -->|14| n_bkit_core_engine_install_write
   nscripts_harvest -->|14| n_bkit_core_engine_ledgers_telemetry
@@ -439,7 +440,6 @@ flowchart LR
   n_bkit_core_engine_checks_before_index -->|13| n_bkit_core_engine_checks_before_files
   n_bkit_core_engine_commands_ci_push_gate -->|13| n_bkit_core_engine_commands_lib
   n_bkit_core_engine_commands_workflow_context -->|13| n_bkit_core_engine_commands_workflow_status
-  n_bkit_core_engine_commands_workflow_decisions -->|13| n_bkit_core_engine_commands_lib
   n_bkit_core_engine_commands_workflow_junit -->|13| n_bkit_core_engine_commands_lib
   n_bkit_core_engine_commands_workflow_ledgers -->|13| n_bkit_core_engine_commands_workflow_plan_blocks
   n_bkit_core_engine_commands_workflow_run_facts -->|13| n_bkit_core_engine_ledgers_telemetry
@@ -450,6 +450,7 @@ flowchart LR
   n_bkit_core_engine_render_hosts -->|13| n_bkit_core_engine_render_models
   n_bkit_core_engine_commands_install_upgrade -->|12| n_bkit_core_engine_render_models
   n_bkit_core_engine_commands_setup_setup -->|12| n_bkit_core_engine_commands_lib
+  n_bkit_core_engine_commands_workflow_ledgers -->|12| n_bkit_core_engine_commands_workflow_status
   n_bkit_core_engine_commands_workflow_repo -->|12| n_bkit_core_engine_commands_lib
   n_bkit_core_engine_commands_workflow_run_facts -->|12| n_bkit_core_engine_shared_json
   n_bkit_core_engine_commands_workflow_steps -->|12| n_bkit_core_engine_commands_workflow_challenge
@@ -461,7 +462,6 @@ flowchart LR
   n_bkit_core_engine_checks_tips_detect -->|11| n_bkit_core_engine_shared_json
   n_bkit_core_engine_commands_install_uninstall -->|11| n_bkit_core_engine_install_write
   n_bkit_core_engine_commands_workflow_decisions -->|11| n_bkit_core_engine_ledgers_status
-  n_bkit_core_engine_commands_workflow_ledgers -->|11| n_bkit_core_engine_commands_workflow_status
   n_bkit_core_engine_commands_workflow_ledgers -->|11| n_bkit_core_engine_commands_workflow_audit_report
   n_bkit_core_engine_commands_workflow_locks -->|11| n_bkit_core_engine_ledgers_status
   n_bkit_core_engine_commands_workflow_runs -->|11| n_bkit_core_engine_commands_workflow_tracker
@@ -801,7 +801,7 @@ flowchart LR
   linkStyle 83 stroke:#59636e,stroke-width:6px
   linkStyle 84 stroke:#59636e,stroke-width:6px
   linkStyle 85 stroke:#59636e,stroke-width:6px
-  linkStyle 86 stroke:#59636eb3,stroke-width:3px
+  linkStyle 86 stroke:#59636e,stroke-width:6px
   linkStyle 87 stroke:#59636eb3,stroke-width:3px
   linkStyle 88 stroke:#59636eb3,stroke-width:3px
   linkStyle 89 stroke:#59636eb3,stroke-width:3px
diff --git a/docs/data-schema.md b/docs/data-schema.md
index 3d8e9dd20..0af5e7c59 100644
--- a/docs/data-schema.md
+++ b/docs/data-schema.md
@@ -39,6 +39,10 @@ flowchart LR
 | Ledger `kind`, `ts`, `key` | String, number, optional string | A keyed entity can have several revisions. | `docs/{decisions,knowledge,failures,deferrals}.jsonl`, `.bkit/{friction,stats,issues}.jsonl`. The reader folds rows using the identity and order for that kind. |
 | Ledger `repo`, `references` | String, optional string array | No | Repository slug and references to features, issues, PRs, commits or paths. |
 | Status event `session` | String | No | The `session` event stores a fingerprint of the host and chat ID. Status logs live under `docs/plans/{YYYYMM}/logs/{FID}/status.jsonl`. |
+| Ledger `decided` | Optional `{by: owner\|agent, step, goal?}` | No | Decision rows only. The engine derives `by` from the writer kind, and `ledgers append` refuses a supplied `by`. A row without `decided` stays valid and reads as a strong pointer of unknown origin. |
+| Status `decision-answer` `step`, `goal` | Optional number, optional string | No | The `Decision order` step that picked the answer, and the goal when step 6 decided. Rows written earlier omit both. |
+| Status `decision-counts` `provenance` | Optional number | No | `1` marks a pause registered under the strict deciding-step rule. A row without it is a historical pause, read as written and never rewritten. |
+| Status `decision-ledger-append` `invocation`, `step`, `ledger`, `key`, `ts` | Strings and a number | One per invocation, key and `ts` | Engine-only link from a run to one appended decision revision; it holds no path or row body. It sits in the run's `status.jsonl`, so the summary reads it after the private invocation and operation receipts are gone. Ledger rows with no link are legacy: they stay readable and are not attributed to a run. |
 | Status invocation event `id`, `worktree`, `bookRoot`, `statusPath` | Strings | The engine generates an ID per invocation. | The event stores a worktree fingerprint and checkout-relative paths. Its ID names a private receipt. |
 | Status `test-run` `localEvidence` | Optional `{version: 1, id, manifest, sha256}` | `id` is generated per executed local gate. | Present on executed local `test-run` rows when capture succeeds (`1052-local-gate-evidence-bound-at-completion` in [decisions.jsonl](decisions.jsonl)); omitted on legacy rows and absent on CI rows. Queue-only lock waits write no `test-run` row. A later read checks shape, `id`, kind and size. |
 | `.bkit/version` | JSON object | One per checkout | Records the installed version and managed file hashes. The install configuration lives under `package.json` → `bkit`. |
diff --git a/docs/observability.md b/docs/observability.md
index 85b98a011..adac5ed07 100644
--- a/docs/observability.md
+++ b/docs/observability.md
@@ -100,6 +100,8 @@ Write friction in the active worktree's ledger. A failed friction write emits on
 
 A `bkit` command that fails before any write prints a structured error with `effects: none`, `correctable` and, for ledger appends, a `scope`; an uncertain write prints `effects: uncertain`. An append success prints a `receipt` (`operation`, `replayed`, per-row `key` and `ts`); a corrected retry adds `correction` (`scope`, `used`, `limit`, `verified`). Status rows `correction-rejected`, `correction-candidate`, `correction-succeeded` and `ci-handoff` record the recovery path in the run's status log; a runless (standalone) invocation keeps its correction events in `<outbox>/invocation-context/<id>.corrections.jsonl` next to the receipt (the `invocation-context/` folder is `0700`, the `<id>.corrections.jsonl` file `0600` whether created or found), and its two-retry budget is per invocation. None of them stores a secret, a row body or a token. A ledger operation's intent (the prepared row bytes) and receipt live in `<git common dir>/bkit-outbox/ledger-operations/<root hash>.jsonl` (0600 file, 0700 directories), never in a committed or unioned path, so no row body reaches committed content through the operation store.
 
+**Decision rows in the run summary.** Each decision revision a run appends is linked by a `decision-ledger-append` row in that run's `status.jsonl`, carrying the invocation, step, key and exact `ts`. `bkit workflows summary` matches the links to canonical winning rows, so the summary lists only its own run's agent-written rows, each with its key, step and deciding goal under `## Decisions Taken Without You`. If the ledger write succeeds and the link write fails, the call exits with the stage error `decision rows reached {ledger}, but linking them to the run's status.jsonl failed (...)`; repeating the call with the same `--operation` writes the missing link and no second ledger row. Agent-written rows since the run began that have no link (legacy rows, or another run's) are not attributed: the summary prints one line saying linkage is unavailable and how many rows it skipped.
+
 ## Log Format
 
 `.bkit/core/engine/shared/log-prefix.ts` supplies the install-side prefix. The noun/verb dispatcher in `.bkit/core/engine/commands/lib.ts` uses `logTag(noun)` and separate stdout and stderr writers. A diagnostic identifies the subsystem and the event. Keep credentials, personal identifiers and raw provider payloads out of diagnostics. Private harvest inputs and tracker attribution have separate handling in `docs/security.md` § PII.
