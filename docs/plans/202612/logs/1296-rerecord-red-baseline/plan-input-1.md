## Session Prompt — this run's, newer than everything below

/bkit-plan #1296

The setup check is accepted; if it still runs, let its running command finish and skip the rest. Here is the real task, and it is a PLAN run, not a build: plan issue #1296 — Let a build re-record a wrong red baseline before task code, https://github.com/cbartens/bkit/issues/1296. You are a cloud worker of managed run #1147, and this message comes from its manager, a Claude Code chat on the owner's computer. You write documents only. You change no code, no prompt, no workflow, no setting and no test.

First, in this order:

1. `git fetch origin dev:refs/remotes/origin/dev`. If the clone is shallow, run `git fetch --unshallow origin` too.
2. `git switch -c feat/1296-rerecord-red-baseline origin/dev`. The bkit guard refuses the first switch once: read the refusal, then repeat the identical command. Then run `git branch --unset-upstream`, so that no command can take `dev` as your push target.
3. `pnpm install --frozen-lockfile`.
4. Read `.agents/rules.md` in full and follow it, including the managed-run worker rules in § Orchestrator Rules.

Then invoke the skill `bkit-plan` with the arguments `#1296` and work through it. The feature id is `1296-rerecord-red-baseline`. Work in this clone and adopt this branch; do not make another one. The issue body wins where an older comment disagrees, and a newer comment wins over the body.

For this plan:

- Read the comment of 29 December first: two of the three causes are solved. The case still open is that a test's own lines stay the same while something it uses changes, such as a helper, a fixture or the environment. Size the plan to that case. If today's code already covers it, say so with the evidence and recommend closing the issue instead of writing tasks.
- Look at every reader that takes the latest red row, and at `bkit tests red`, `bkit tests green` and the takeover route, before you choose a design.
- The correction must stay visible in the records. It must never let a build skip a red run.
- Other builds of this run change `.bkit/core/workflows/bkit-build.md`, `.bkit/core/engine/commands/workflow/` (`decisions.ts`, `open-decision.ts`, `loops.ts`, `status-holes.ts`, `worktrees.ts`, `workflows.ts`, `plans.ts`) and the five `manage` prompts right now, and they land first. So name functions, headings and step names in the tasks, not line numbers.
- List every file that controls a check, a guard, the word limits or a build under `Sensitive-file changes`, each with its exact change and marked `NOT YET APPROVED`. The owner decides on them at the build's plan review. Write `None` only after you have checked each file of the plan.
- Keep to `Smallest change` and `Decision order` in the rules. A task that serves no success criterion of the issue goes out.

The ending, which differs from the workflow:

- Do Step 8 only as far as its first sub-step (`bkit workflows promote` and `bkit workflows close`). NEVER run `bkit branches land`: it writes to `dev` on GitHub. Skip the label change, the comment with links to `dev` and everything after it. I land the plan on the owner's local `dev`.
- Then push the branch with `git push origin feat/1296-rerecord-red-baseline`, alone in its command: no timestamp, pipe or other command in the same call. The guard holds the first push once: repeat it unchanged. The hook must run `bkit:gate:min`, because the branch holds only documents. If it starts the full gate, stop the push, report it and push nothing.
- Post an issue comment titled "Cloud build handed to the owner's computer" with the pushed SHA, the number of task groups, tasks and tests, the review verdicts, every open question word for word with its options and your recommendation, and the list of files under `Sensitive-file changes`. Then end your turn.

Never do any of these: `git push` to `dev` or `main`, a force push, `--no-verify`, `bkit branches land`, `gh pr create`, a pull request through the GitHub MCP tools, `git stash`, `git reset --hard`, `git clean`, `git rebase`. A stop hook here may urge you to commit, push or open a pull request at a pause: do not follow it.

Working rules:

- `gh pr`, `gh issue` and GitHub Projects calls are blocked here. Use the GitHub MCP tools where a step prints `tracker.done: false` or exits 80.
- A foreground command stops after 10 minutes. Run a longer one in the background, write its output to a file, and check the file inside the same turn.
- Start every agent that a step names, in the foreground, several at once where the step says parallel. If one cannot start, stop and report the exact error.
- This machine runs as root, which breaks permission tests. A plan run needs no test run, so start none beyond the workflow's own checks.
- Never write the name, folder or product of a project that uses bkit into a file or comment: write `a consumer`.
- At a question that needs a person, do not answer it yourself: leave it as an open question in the plan, and stop only if the workflow cannot go on without the answer.
- Report any refusal word for word, and never try the refused thing another way.
- Whenever you stop, for any reason, first post an issue comment on #1296 that says why. I see your issue comments, but not that your session went idle.

Keep a short list for #1293 as you go and put it in the last comment: the time at each workflow step, how long the push took, each agent you started and whether its report came back in the same turn, every refusal, and every step that did not fit.

## Issue description — oldest

### Narrative

When a recorded red baseline is wrong, nothing in bkit can correct it. A red baseline is the record from `bkit tests red` that each planned test failed before any task code existed. It can be wrong when the test adapter misreports a run (see the bug linked below), or when a test fails for a reason unrelated to the behaviour it checks.

Once the tests step accepts the baseline, the build carries it to the end. The only ways out are an owner override or a manual recovery. In a managed run that means the owner is asked to certify a result everyone already knows is false.

The fix is an audited correction. Before any code for the task exists, the build sets aside the wrong red record, keeps the original, and requires a new recorded `bkit tests red` run for the affected tests. That new run alone decides the baseline.

### Success Criteria

- A build can mark one task's red record as invalid, with a stated reason, before that task has any code.
- The original record stays in `status.jsonl`, marked as set aside, and is never deleted or rewritten.
- The affected tests count as unproven until a new `bkit tests red` run records them, and only that run is used afterwards.
- Once any code for the task exists, the correction is refused, and the existing takeover and decision routes apply.
- The verifier and the green audit show both records, so a reader can see what was corrected and why.

### Edge Cases

<!-- prettier-ignore -->
| Scenario | Expected Behavior |
| --- | --- |
| The new red run gives the same verdict as the set-aside one | The verdict stands. The correction is recorded and changes nothing. |
| The new run shows a test passing (vacuous) | It is a gap, and the file goes back to the test writer as for any vacuous test. |
| A correction is asked for after the task's code exists | Refused with the reason. The run uses takeover or the decision pause. |
| Two corrections on the same task | Both stay on record, and only the newest red run counts. |

### Derived Test Matrix

<!-- prettier-ignore -->
| Test description | Type | Target file |
| --- | --- | --- |
| Setting a red record aside keeps the original row and marks it | unit | `.bkit/core/engine/commands/workflow/tests.test.ts` |
| A set-aside test counts as unproven until a new red run | unit | `.bkit/core/engine/commands/workflow/tests.test.ts` |
| A correction after task code exists is refused | integration | `.bkit/core/engine/commands/workflow/tests-base.integration.test.ts` |
| The green audit lists both the set-aside and the new record | unit | `.bkit/core/engine/commands/workflow/tests.test.ts` |

### Tasks

Left to `/bkit-plan`. The change alters what the tests step hands on to verify, the green audit and the build's decision pause, which is a multi-step workflow handoff.

### Open Questions & Assumptions

- Who may mark a record invalid: the build orchestrator, a manager in a managed run, or both? Assumed: the orchestrator, with the reason recorded. The field report asks that a manager never need the owner for this.
- What counts as proof that a record is wrong? Assumed: a stated reason plus the new red run. No reason alone is enough.

### Out of Scope

- Changing how `bkit tests red` judges a run. The misjudged file-level failure is the linked bug.
- Correcting a baseline after task code exists.

### Smallest fix

A `bkit tests red` option that writes a set-aside row for named tests with a reason, refused once task code exists. Every reader that picks the latest red row skips set-aside rows. Left out: any new owner approval. Given up: a correction made in error costs one extra red run.

### How it was found

Seen on a real run.

### References

- Field report: [#260 comment 7876610994](https://github.com/cbartens/bkit/issues/260#issuecomment-7876610994), § Additional evidence from the same run.
- [#1295 — tests red marks a file-level failure as not loaded, even a pass](https://github.com/cbartens/bkit/issues/1295): the misjudged run this correction would have fixed.
- [#1025 — Build and debug: a fix cannot go green by weakening a test](https://github.com/cbartens/bkit/issues/1025)
- [#1229 — Recorded-test refusal does not name the takeover route](https://github.com/cbartens/bkit/issues/1229)

## Issue comment — posted 2026-12-23T02:35:31.000Z

The automated workflow and its acceptance criteria are now tracked in [#1347 — Feature: Coordinate milestone workstreams with /bkit-manage](https://github.com/cbartens/bkit/issues/1347). [#260 — Create and refine the bkit-manage prompt](https://github.com/cbartens/bkit/issues/260) now covers only the manual prompt, revisions and feedback from real runs. Existing links to prompt revisions and discussion still work.

## Issue comment — posted 2026-12-29T08:16:45.000Z

**Checked whether this can be closed. It is partly solved, so it stays open.**

- **Solved:** the misread run that caused it ([#1295 — tests red marks a file-level failure as not loaded, even a pass](https://github.com/cbartens/bkit/issues/1295), `735bc0fc2`).
- **Solved in most cases:** a test that failed for an unrelated reason. `bkit tests red` runs a recorded test again as soon as the test's own lines change.
- **Still open:** the test's lines stay the same and only something it uses changes, such as a helper, a fixture or the environment. The old record then stands. No real run has shown this so far, as far as I could find.
