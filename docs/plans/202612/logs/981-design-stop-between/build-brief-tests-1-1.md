# Brief: group 1 — Landing exit codes and their routes (tests)

Plan: Design and Plan Landing Exit Routes Implementation Plan

## Why and what

### Narrative

When a design or plan is on `dev`, its run ends as landed: a loose end is shown as a warning and never puts `bkit:failed` on the issue. When the landing only waited for the tests lock, the workflow runs it again. When nothing landed, the run shows the exact command that repeats the landing.

### Success Criteria

- Exits `18` and `19` of `branches land` continue Close Workflow as landed, show the loose end as a warning, and never enter **Failure Path**, in both `bkit-design.md` and `bkit-plan.md`.
- `branches land` exits `81` when the landing gate or a PR-close push gave up waiting for the tests lock, and the workflow re-runs the block.
- Every other non-zero exit keeps its route: exit `80` goes to the GitHub MCP steps, and the rest enter **Failure Path**.
- When `branches land` stops without a landing, stderr holds the exact `branches land` command to repeat, and the workflow's final message shows it.
- A test proves each changed exit code and each changed route.

### Out of Scope

<!-- prettier-ignore -->
| Excluded item | Why `Exempt` | Where it belongs |
| --- | --- | --- |
| Detecting a run that closed but did not land, and resuming it at `branches land` | `Exempt`: no confirmed case exists, and the command finishes such a run by hand (owner, 2027-01-01) | A new issue, if a confirmed case appears |
| Returning exit `81` from the other callers of `pushToDev` (`workflows close --flush`, `workflows handover`, `roadmap mirror`, `branches push`) | `Exempt`: the goal covers `branches land` in `/bkit-design` and `/bkit-plan` only | A follow-up issue, if one of them should wait as well |
| Exit `17` when the PR merged but the fetch after it failed | `Exempt`: every exit other than `18`, `19` and `81` keeps its route | A follow-up issue, if it is seen in practice |

### Sensitive-file changes

**Sensitive-file changes:** The owner approved the changes listed here on 1 January 2027.

- `.bkit/core/engine/commands/land.ts`: a tests-lock wait in the landing gate is reported as its own error.
- `.bkit/core/engine/commands/workflow/branches.ts`: `branches land` exits `81` on that wait, exits `19` when the lock file cannot be removed, and prints the command to repeat.
- `.bkit/core/workflows/bkit-design.md` and `.bkit/core/workflows/bkit-plan.md`: the landing routes, the `Locks` bullet, the final message and the Close Workflow gate.
- `.bkit/instructions.md`: the entries that hold those workflow lines.
- `.bkit/core/engine/audits/workflows/workflow-shape.test.ts`: the three tests of TASK 6.
- `scripts/gate/bkit-text-ceiling.json`: only when cutting other wording is not enough, a rise of up to 250 words that the manager approves.

## Where it fits

- Group 1: Landing exit codes and their routes — this group
  - TASK 4: Report a tests-lock wait in the landing gate as its own error in `land.ts` — open
  - TASK 5: Return exits 81 and 19 from `branches land`, and print the command to repeat, in `branches.ts` — open
  - TASK 6: Route exits 18 and 19 as landed in `bkit-design.md` and `bkit-plan.md`, and update the docs and generated copies — open

### Skills to read

- `.agents/skills/test-driven-development/SKILL.md`
- `.agents/skills/vitest/SKILL.md`
  - `.agents/skills/vitest/references/core-config.md`
  - `.agents/skills/vitest/references/core-cli.md`
  - `.agents/skills/vitest/references/core-test-api.md`
  - `.agents/skills/vitest/references/core-describe.md`
  - `.agents/skills/vitest/references/core-expect.md`
  - `.agents/skills/vitest/references/core-hooks.md`
  - `.agents/skills/vitest/references/features-mocking.md`
  - `.agents/skills/vitest/references/features-snapshots.md`
  - `.agents/skills/vitest/references/features-coverage.md`
  - `.agents/skills/vitest/references/features-context.md`
  - `.agents/skills/vitest/references/features-concurrency.md`
  - `.agents/skills/vitest/references/features-filtering.md`
  - `.agents/skills/vitest/references/features-test-tags.md`
  - `.agents/skills/vitest/references/features-reporters.md`
  - `.agents/skills/vitest/references/features-benchmarking.md`
  - `.agents/skills/vitest/references/advanced-vi.md`
  - `.agents/skills/vitest/references/advanced-environments.md`
  - `.agents/skills/vitest/references/advanced-type-testing.md`
  - `.agents/skills/vitest/references/advanced-projects.md`
- `.agents/skills/node/SKILL.md`
  - `.agents/skills/node/rules/typescript.md`
  - `.agents/skills/node/rules/graceful-shutdown.md`
  - `.agents/skills/node/rules/error-handling.md`
  - `.agents/skills/node/rules/flaky-tests.md`
  - `.agents/skills/node/rules/stuck-processes-and-tests.md`
  - `.agents/skills/node/rules/profiling.md`
  - `.agents/skills/node/rules/performance.md`
  - `.agents/skills/node/rules/streams.md`
  - `.agents/skills/node/rules/caching.md`
  - `.agents/skills/node/rules/async-patterns.md`
  - `.agents/skills/node/rules/modules.md`
  - `.agents/skills/node/rules/testing.md`
  - `.agents/skills/node/rules/node-modules-exploration.md`
  - `.agents/skills/node/rules/logging.md`
  - `.agents/skills/node/rules/environment.md`
- `.agents/skills/bash-scripting/SKILL.md`
- `.agents/skills/verification-before-completion/SKILL.md`

## The work

<!-- bkit:task 4 start -->

- [ ] **TASK 4:** Report a tests-lock wait in the landing gate as its own error in `land.ts`
  - **UPDATE:** `checkLanding` in `.bkit/core/engine/commands/land.ts`: run the gate inside `underTestsLock`, pass its environment to `runPushGate` in `env` beside `BKIT_ENGINE_JOURNAL` so the lock's status file is handed back, and throw the new exported `LandLockWait` (code `EXIT.NO`) on `lock-wait`
  - **UPDATE:** `.bkit/core/engine/commands/land.test.ts`: add the unit test below, with a fixture gate that writes `lock=tests` and `outcome=gave-up` to `LOCAL_STACK_LOCK_STATUS_FILE` and exits 75
  - **READ:** `underTestsLock` in `.bkit/core/engine/commands/workflow/junit.ts`: how a wait is told from a failed gate
  - **READ:** `runPushGate` in `.bkit/core/engine/commands/ci/push-gate.ts`: how `env` forwards the status file
  - **READ:** `docs/testing.md`: unit tests with temporary Git repositories
  - **DONE WHEN:** a tests-lock wait makes `pushToDev` throw `LandLockWait` after one attempt with `origin/dev` unchanged, a failed gate still throws the error it throws today, and `land.test.ts` passes via `pnpm bkit:test:file`
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/land.test.ts` `throws LandLockWait with exit code 1 after one attempt when the landing gate waits on the tests lock` fails on `pushToDev` throwing a plain gate-failure error

<!-- bkit:task 4 end -->

<!-- bkit:task 5 start -->

- [ ] **TASK 5:** Return exits 81 and 19 from `branches land`, and print the command to repeat, in `branches.ts`
  - **UPDATE:** `landDirect` in `.bkit/core/engine/commands/workflow/branches.ts`: turn `LandLockWait` into exit `81`
  - **UPDATE:** `mergeDevIntoPrBranch` in `.bkit/core/engine/commands/workflow/branches.ts`: pass on `EXIT.AGENT_WAIT` from `pushBranch`
  - **UPDATE:** `landPr` in `.bkit/core/engine/commands/workflow/branches.ts`: pass on `EXIT.AGENT_WAIT` from the first `pushBranch`
  - **UPDATE:** `landVerb` in `.bkit/core/engine/commands/workflow/branches.ts`: exit `19` when `releaseLock` throws, with a `Lock removal failed` line that names the lock file. Log the command to repeat when the landing stops with an error other than exit `18`, including the plain `CommandError` (exit `1`) that `checkLanding` throws and `landVerb` re-throws
  - **UPDATE:** `.bkit/core/engine/commands/workflow/branches-sync.test.ts`: add the four unit tests below to `describe("branches land")`. For the lock removal, make the log folder read-only and run the test for every user, without the `unlessRoot` helper, which skips as `root`; `bkit:test:file` drops the `root` permission powers, so the removal is refused there too. For a PR push wait, a `pre-push` hook writes the lock status file: one case waits on the first push, one on the push after merging `dev`, with a `gh` stub that refuses the first merge as the `PR merge refused` case does. The repeat-command test also covers exit `1` from a failed landing gate
  - **READ:** `resolveBkitBinary` in `.bkit/core/engine/commands/workflow/repo.ts`: the binary the printed command calls
  - **READ:** `EXIT` in `.bkit/core/engine/commands/lib.ts`: the shared exit codes, `AGENT_WAIT` among them
  - **READ:** `docs/architecture.md`: package boundaries and file placement
  - **READ:** `docs/security.md`: what reaches a tracker comment, because **Failure Path** posts stderr
  - **READ:** `docs/observability.md`: § Log Format
  - **READ:** `docs/deployments.md`: § Autonomous phase-close prerequisites, the direct and PR landings
  - **READ:** `docs/testing.md`: unit tests with temporary Git repositories and stubbed binaries, and test runs as `root`
  - **DEPENDS ON:** 4
  - **DONE WHEN:** `branches land` exits `81` on a tests-lock wait in the direct landing and in both PR-close pushes, and exits `19` when the lock removal throws. It prints the command to repeat, quoted so it runs as printed in a POSIX shell, on each stop without a landing, and not on exits `0`, `18`, `19` or `80`. A failed fetch after a direct landing still exits `0`, exit `18` still keeps the branch and worktree, and all tests in `branches-sync.test.ts` pass via `pnpm bkit:test:file`, the existing exit `8`, `17` and `18` cases included
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/branches-sync.test.ts` `returns exit 81 when the direct landing waits on the tests lock` fails on `branches land` exiting 1
    - `.bkit/core/engine/commands/workflow/branches-sync.test.ts` `returns exit 81 when a PR-close push waits on the tests lock` fails on `landPr` and `mergeDevIntoPrBranch` exiting 8
    - `.bkit/core/engine/commands/workflow/branches-sync.test.ts` `returns exit 19 when removing the workflow lock throws after the landing` fails on `branches land` stopping with an unhandled "EACCES" error
    - `.bkit/core/engine/commands/workflow/branches-sync.test.ts` `prints the command to repeat when nothing landed, and not on exit 18` fails on stderr holding no `branches land` command

<!-- bkit:task 5 end -->

<!-- bkit:task 6 start -->

- [ ] **TASK 6:** Route exits 18 and 19 as landed in `bkit-design.md` and `bkit-plan.md`, and update the docs and generated copies
  - **UPDATE:** `.bkit/core/workflows/bkit-design.md`: the Step 12 landing routes and final return, `**Locks:**` and Gate 12
  - **UPDATE:** `.bkit/core/workflows/bkit-plan.md`: the same changes in Step 8, `**Locks:**` and Gate 8
  - **UPDATE:** `.bkit/instructions.md`: the entries that hold those lines, then `pnpm instructions:sync`
  - **UPDATE:** `.bkit/core/.bkit/workflows.md`: the **Tests-lock wait** bullet, the landed exits and the command to finish a stopped run by hand, after which the issue's labels and closing comment are also done by hand
  - **UPDATE:** `.bkit/core/engine/render/__snapshots__/bkit-design.none.txt`: regenerate with `pnpm vitest run .bkit/core/engine/render/trackers.test.ts -u`
  - **UPDATE:** `.bkit/core/engine/render/__snapshots__/bkit-plan.none.txt`: regenerated by the same command; then run `pnpm build` and `pnpm tsx .bkit/core/engine/cli.ts upgrade`
  - **UPDATE:** `.bkit/core/engine/audits/workflows/workflow-shape.test.ts`: add the three tests below
  - **READ:** `.bkit/authoring.md`: § All Agent-Read Files, § Prompts and Workflows, § Output Formatting, § Workflows Only and § Docs
  - **READ:** `scripts/gate/bkit-text-ceiling.json`: the `workflows` word limit. Cut other wording first. If that is not enough, stop and report the old and the new count, because only the manager approves a rise, of at most 250 words
  - **READ:** `docs/technology.md`: `dist/` freshness and generated copies
  - **DEPENDS ON:** 5
  - **DONE WHEN:** both workflows carry the same landing routes, no step of either detects or resumes a stopped run (so a finished run still starts fresh), `pnpm instructions:sync`, `pnpm bkit:text:ceiling check`, `pnpm build`, `pnpm tsx .bkit/core/engine/cli.ts upgrade` and `node dist/cli.js check` exit 0, and `workflow-shape.test.ts`, `instructions.test.ts`, `instructions-coverage.test.ts`, `instructions-sources.test.ts`, `agent-text-ceiling.test.ts`, `trackers.test.ts` and `close-squash.integration.test.ts` pass via `pnpm bkit:test:file`
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` `design and plan route branches land exits 18 and 19 as landed with a warning` fails on both workflows sending exits 18 and 19 to **Failure Path**
    - `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` `design and plan carry the same landing routes and show the command to repeat on Failure Path` fails on the **Else** route naming no command
    - `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` `design and plan accept a lock or worktree left behind after the landing` fails on `Locks` sending every left-over lock to **Failure Path**

<!-- bkit:task 6 end -->

### Derived Test Matrix rows

<!-- prettier-ignore -->
| Test description | Type | Target file | Task |
| --- | --- | --- | --- |
| A tests-lock wait in the landing gate makes `pushToDev` throw `LandLockWait` after one attempt, with the exit code other callers get today | Unit | `.bkit/core/engine/commands/land.test.ts` | 4 |
| `branches land` exits `81` when the direct landing's gate waits on the tests lock | Unit | `.bkit/core/engine/commands/workflow/branches-sync.test.ts` | 5 |
| `branches land` exits `81` when the first PR-close push, or the push after merging `dev`, waits on the tests lock | Unit | `.bkit/core/engine/commands/workflow/branches-sync.test.ts` | 5 |
| `branches land` exits `19` when removing the lock file throws after the landing | Unit | `.bkit/core/engine/commands/workflow/branches-sync.test.ts` | 5 |
| `branches land` prints the command to repeat on exits `8`, `17` and `81`, and not on exit `18` | Unit | `.bkit/core/engine/commands/workflow/branches-sync.test.ts` | 5 |
| `bkit-design.md` and `bkit-plan.md` route exits `18` and `19` as landed, and show `LAND_WARNING` in the final message | Unit | `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` | 6 |
| `bkit-design.md` and `bkit-plan.md` carry the same landing routes: the **Commands** contract covers exit `81`, and the **Else** route shows the repeat command | Unit | `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` | 6 |
| The `Locks` bullet and the Close Workflow gate of both workflows accept a lock or worktree left behind by exit `18` or `19` | Unit | `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` | 6 |

## Deviations

**What to build.** The signed plan `docs/plans/202612/981-design-stop-between-plan.md`: one task group with Tasks 4, 5 and 6 (the numbers 1, 2, 3 and 7 were dropped). `bkit branches land`, the command that puts a finished design or plan on `dev`, gets clear results: exits 18 and 19 count as landed, a wait for the tests lock exits 81, and every stop without a landing prints the command to repeat.

- The newest text wins. Read this comment first: https://github.com/cbartens/bkit/issues/981#issuecomment-8276328492. It made the plan smaller. Older comments and plan logs describe an automatic resume of a stopped run. The owner decided against that on 1 January 2027 (decision `981-landed-exits-fixed-no-automatic-resume`), so build none of it.
- Keep these existing promises: a failed fetch after a direct landing stays exit 0 (`branches-sync.test.ts`), exit 18 keeps the branch and worktree, and finished runs still start fresh.
- Line numbers in the plan are older than `dev`. Find each place by its text.

**Already approved by the owner:**

- Pushes of this branch run the short checks, through four added lines in `.husky/pre-push` that are on the branch ("Q18 A", https://github.com/cbartens/bkit/issues/1383#issuecomment-8200351870). Do not change that file. I remove the lines before the code lands.
- Your own checks may add fix tasks, within limits (decision `1206-builds-may-add-fix-tasks-within-limits` in `docs/decisions.jsonl`, by the owner): only in files already approved for this issue, plus test checks tied to text that the plan removes, each replaced by an equal one. No check loosened, no exit code beyond the signed plan. Name every fix task in your closing comment.
- The plan: the owner confirmed it on 1 January 2027 ("1 yes", https://github.com/cbartens/bkit/issues/981#issuecomment-8280006767), with its list `Sensitive-file changes`. If the workflow still pauses at the plan review, follow **Questions** above, and I record the answer.
- The workflow word limit: only if cutting other wording first is not enough, up to 250 words. Do not raise it yourself: stop with the old and the new count, and I decide.

**Allowed files:** those in the plan's tasks, their tests, the installed copies and `dist/` that the repo's own commands rebuild, the ledgers in `docs/*.jsonl` and `.bkit/friction.jsonl` where a rule requires a row, and this run's own files under `docs/plans/`. Generated files may change exactly as the generators write them. Anything else: stop and report the file, the exact change and the reason. Never write the name or the checkout path of a project that uses bkit into a tracked file or a comment: write `a consumer`.

**This machine:** it runs as `root` and has no `direnv`. The repo's own test commands handle both through `scripts/ci/bkit-test-powers.mjs`, so put no prefix in front of them. Auto mode may refuse `pnpm bkit:generate`: then report it, and I run it on the owner's computer. If a gate is red only because of the machine, start no repair round: commit, push, name the tests in a comment and stop.

**Secrets and processes**, for you and every agent you start:

- Never run `env`, `printenv`, `set` or `export -p` in a way that prints values. Check a key only as `set` or `unset`.
- Inspect processes by name only (`ps -o pid,comm`), and stop only a process that your own script started.
- Delete only by a full literal path, never through a variable.

Never do any of these: `git push` to `dev` or `main`, a force push, `--no-verify`, `gh pr create`, `gh pr merge`, a pull request through the GitHub MCP tools, `git stash`, `git reset --hard`, `git clean`, `git rebase`. A stop hook here may urge you to commit, push or open a pull request at a pause: do not follow it.

**Working rules:**

- `gh pr`, `gh issue` and GitHub Projects calls are blocked here. Use the GitHub MCP tools where a step prints `tracker.done: false` or exits 80.
- A foreground command stops after 10 minutes. Run a longer one in the background, write its output to a file, and check the file inside the same turn.
- Start every agent that a step names, in the foreground, several at once where the step says parallel. If one cannot start, stop and report the exact error.
- Start each test run once. If a check is red only from timeouts, rerun it once before a fix round.
- Report any refusal word for word, and never try the refused thing another way.
- Before verify, read every doc sentence you added or changed once more against the code, whole. Another build lost four rounds to single wrong sentences.
- Whenever you stop, for any reason, first post an issue comment on #981 titled "Cloud build stopped" that says why. I see your pushes and comments, but not that your session went idle. At the end its title is "Cloud build handed to the owner's computer", with the pushed SHA.

Never extend an approved `Sensitive-file changes` list: that cancels the approval.

The two snapshot files `bkit-design.none.txt` and `bkit-plan.none.txt` are generated files. Regenerate them only with the command in Task 6, and do not extend the owner's list of protected files. Any other protected file: stop and ask.
