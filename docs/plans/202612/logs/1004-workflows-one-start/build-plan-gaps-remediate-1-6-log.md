Verdict: CONCERNS
Fixed: 7

<!-- verdict:end -->

# Plan Gaps

## Remediation Log

DONE — Gap 1: workflows.md "Step 1 makes zero commits on `dev`" — now says Step 1 pushes nothing to `dev` and commits there only the design / plan / build carry-over; copy re-rendered (.bkit/core/.bkit/workflows.md § Common Workflow Anatomy, Worktree isolation; .bkit/workflows.md)
DONE — Gap 2: test `bookkeeping commits are wired through bkit ledgers` states the old call sites — red first (expected 2 to be >= 5), then green at >= 2; the two sites are bkit-build.md:373 and bkit-ship.md:586; comment updated, no other assertion changed (.bkit/core/engine/audits/workflows/workflow-book-paths.test.ts)
DONE — Gap 3: anatomy line "Step 1 — Start Workflow" and "Pre-worktree git scope" gave the carry-over commit to every phase — both now say design / plan / build; debug and ship make none (.bkit/core/.bkit/workflows.md, .bkit/workflows.md)
BLOCKED — Gap 4: § Failure Path "because the failure came before Step 1 took the lock" is untrue when `workflows start` took the lock and released it after its own failure — the section is copied into .bkit/instructions.md (§ Authoring Rules), which this run must not edit. Exact change, in .bkit/core/.bkit/workflows.md then `pnpm instructions:sync`: "because the failure came before Step 1 took the lock." -> "because the run holds no lock: it failed before Step 1 took one, or `workflows start` released it."
BLOCKED — Gap 5: § Header bullets / cross-step invariants **Locks** row "skipped when `{LOCK_TOKEN}` is empty — the run never took the lock" is untrue for the same case — copied into .bkit/instructions.md. Exact change, same route: "the run never took the lock" -> "the run holds no lock"
BLOCKED — Gap 6: the failure-label sentence "a failure before the lock keeps the waiting `next:*`" does not cover a start that took the lock and released it (it passes no `--token`, so it also keeps `next:*`) — shared wording whose copies are in .bkit/instructions.md (and .agents/rules.md § Tracker failure label). Exact change, in the masters then `pnpm instructions:sync`: "A failure of a run that took its lock otherwise clears `next:*`; a failure before the lock" -> "A failure of a run that holds its lock otherwise clears `next:*`; a failure that holds none" (.bkit/core/.bkit/workflows.md § Labels table, .bkit/core/.agents/rules.md § Tracker failure label); "a failure before the lock keeps" -> "a failure that holds no lock keeps" (`issue-update-failed` row)
SKILL — read: `.agents/skills/node/SKILL.md`
SKILL — read: `.agents/skills/typescript-advanced-types/SKILL.md`
SKILL — read: `.agents/skills/vitest/SKILL.md`
SKILL — read: `.agents/skills/test-driven-development/SKILL.md`
SKILL — read: `.agents/skills/verification-before-completion/SKILL.md`
DONE — Gap 4: § Failure Path sentence now says an empty token means the run holds no lock: it failed before Step 1 took one, or `workflows start` released it — checked against releaseStartLock and its two callers; the limit on .bkit/instructions.md was lifted by the caller and `pnpm instructions:sync` rewrote the `failure-path` copy (.bkit/core/.bkit/workflows.md, .bkit/workflows.md, .bkit/instructions.md)
DONE — Gap 5: **Locks** row now says "the run holds no lock"; `pnpm instructions:sync` rewrote the `cross-step-invariants` copy (.bkit/core/.bkit/workflows.md, .bkit/workflows.md, .bkit/instructions.md)
DONE — Gap 6: failure-label sentences in the Labels table and the `issue-update-failed` row now key on holding the lock — no .bkit/instructions.md entry or rules file changed (.bkit/core/.bkit/workflows.md, .bkit/workflows.md)
NOTE — outside this build's files, to report: .bkit/core/.agents/rules.md and .agents/rules.md § Tracker failure label say "a failure before the lock keeps the waiting `next:*`", which does not cover a start that released its own lock; suggested wording "a failure that holds no lock keeps the waiting `next:*`"
NOTE — to report: the comment above the `state` constant in failVerb (.bkit/core/engine/commands/workflow/workflows.ts) says a failure without a token "came before Step 1 locked"; left as is, because this round was limited to the doc sentences
DONE — Gap 7: engine comment above `const state` in failVerb and the `fail --token` help said a failure without a token means the run never locked — both now say it holds no lock, which covers a lock `start` released; text only, supersedes the NOTE about that comment; `pnpm build` rewrote dist; `.bkit/cli.md` does not carry the help text and no test holds it (.bkit/core/engine/commands/workflow/workflows.ts, dist/commands/workflow/workflows.js)
NOTE — left as they are: the comment "A run without its lock failed before its phase started" in failVerb is still true; the locks.ts lines about taking a lock make no such claim; the help words "nothing is written or released" stood at the base and are already untrue there if read to cover labels and the comment, which `fail` writes without a token; the test name and comment in workflows-close.test.ts are test text, outside the non-test search
