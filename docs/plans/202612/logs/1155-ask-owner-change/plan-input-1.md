## Session Prompt — this run's, newer than everything below

Read .agents/rules.md first, then tmp/manage-1094/worker-rules.md v6. Run bkit-plan #1155 publish=false for "Ask the owner when a change touches CI files or other set paths" (https://github.com/cbartens/bkit/issues/1155). Plan a configured diff check before publication in build/debug/ship, reusing the existing diff scanner and pause mechanics. Owner requires approval of each actual CI diff; a standing run grant does not cover it. Preserve revert and resumable routes. Removes an unstructured wait when protected files change. Do not edit CI files.

You are the Codex planning writer, gpt-6.2-astra medium. Return to manager chat 01a25824-4267-7262-a3a8-25729310f0ba, local host. Start from main checkout at the repository root on dev at d2873c15a. Board status In progress verified by manager. Use the issue worktree made by the workflow (or existing issue worktree for repair). Merge local dev with git merge dev --no-edit there before advancing. Abort conflicts and report. Follow the current .agents/skills/bkit-plan/SKILL.md via the router. Allowed changes: assigned issue plan/design, logs, necessary workflow ledger rows only. Preserve the existing foreign edits to both provider docs in the main checkout and any other writer's changes. Check incoming artifacts for private checkout names before commit. Local step commits and normal workflow step posts are authorized. No feature implementation, no machine test slot, no GitHub workflow edits, no main, no push and no PR. Stop before Close Workflow calls bkit branches land (or any earlier remote publication), send candidate SHA and checks. On a question or stop send the precise evidence/choices to the manager and wait. Owner policy key 1094-v64-codex-planning-dispatch-20261209. Respect host refusals.

## Issue description — oldest

From finding Q15 of [#1012 — Project goals audit](https://github.com/cbartens/bkit/issues/1012). Filed on the owner's go, 2026-12-04.

### Problem

The rule `CI edits` says a change to `.github/workflows/*` needs a person to confirm it. Nothing enforces that. The path appears in no workflow, no prompt and no hook. A code agent facing a red CI lane can delete or weaken the job, and CI goes green while checking less.

The shell guard won't catch this either. Code agents change files with their edit tools, not the shell. [#1143](https://github.com/cbartens/bkit/issues/1143) refuses a shell edit of these files once, and an edit-tool change passes untouched.

### Narrative

One mechanic, used for every path that needs a person: **if the diff touches a listed path, the workflow asks a question.** It doesn't fail or abort the run.

### Outcome

- A setting holds the list of path patterns. bkit ships `.github/workflows/` as the default. A project adds its own, for example infrastructure or deploy files. The list stays stack-agnostic, so bkit names no app stack.
- Before the PR or landing step, the engine scans the diff against the list. It already does this for migrations at `bkit-build.md:1393` (`bkit branches scan-diff --paths=…`).
- A hit sends the run to the existing Decision Pause. The question shows which listed files changed, the diff of each, and the task or finding that changed them. The answer is approve (keep the change), revert those files and continue, or stop.
- In a managed run, send the review to the manager. For `.github/workflows/*`, the manager forwards the proposed diff and recommendation to the owner for approval.
- The engine prints the route, so the workflow prose doesn't decide it.

### Success criteria

- A build whose diff touches `.github/workflows/` stops at the Decision Pause before the PR, with the files and diffs listed. It is not sent to the Failure Path.
- A diff that touches no listed path runs as today, with no extra step.
- A project can add patterns in settings without editing a workflow.
- The question names the changed files and gives revert as one of its answers.
- The same scan runs wherever a workflow publishes a diff: build, debug and ship.

### Decisions already made

- Owner, 9 December 2026: edits to `.github/workflows/*` require the owner's approval for the specific change. In a managed run the manager presents the diff, reason and recommendation to the owner. A run-start grant cannot delegate this approval.

- Owner, 2026-12-04: ask with the right details instead of relying on a rule, and do not abort or fail the workflow.

### Open questions

- The setting's name and where it lives in the bkit settings file.
- [#1151 — Rules: say what to do in a workflow when a rule asks a person](https://github.com/cbartens/bkit/issues/1151) routes `CI edits` inside a workflow as "the edit is not made and is recorded". Once this lands, that row should point here instead. Settle the order between the two.

### References

- [#1082 — Area: Workflow reviews, gates and checks](https://github.com/cbartens/bkit/issues/1082)
- [#1143 — Guard: refuse once instead of asking; manager reviews retries](https://github.com/cbartens/bkit/issues/1143)
- Owner memory "human sign-off gates: enforce, never remove": an owner approval that nothing checks gets a real check.
