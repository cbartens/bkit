# Fresh checkouts fail their first gate because setup is incomplete Implementation Plan

## Context

[#1403 — Fresh checkouts fail their first gate because setup is incomplete](https://github.com/cbartens/bkit/issues/1403). Tasks 1, 3 and 4 are open, and task 2 is done (`ed08117af`, `0e6adebaa`, `af288d0d7`). The four short-check lines in `.husky/pre-push` on this branch stay unchanged (owner, ["Q18 A"](https://github.com/cbartens/bkit/issues/1383#issuecomment-8200351870)), and the manager removes them before the code lands.

## Narrative

A run in a new checkout can fail before any code is written, because something its first check needs is missing.

1. **Workspace packages are not built.** `bkit worktrees setup` installs dependencies and stops there. In a repo whose packages import each other's build output, the first type check or test fails.
2. **Gates do not load the env files.** The pre-push hook starts the gate through direnv (the tool that loads a folder's env files). A gate started from an agent's shell does not, so tests that check env values fail before they test anything.
3. **A secret that is set can be reported as missing.** The build's code prompt tells the agent to log BLOCKED for a missing secret, and does not name the direnv check that would find it.
4. **A run without worktrees refuses to start on `dev`.** Design, plan and build stop instead of switching to the feature branch. Ship already switches. This affects cloud sessions that start on `dev`.

## Success Criteria

- A project can name one setup script, and a new worktree runs it after the install. A failing script fails the setup with its output. In a debug run, and in a build resumed in its existing worktree, setup prints the script's last output lines, says that it failed, and goes on (owner, 2 January 2027: "Q159 B.1"). A script that could not start still fails every setup.
- A gate that bkit starts loads the same env files as the pre-push hook.
- The code prompt checks direnv before it reports a secret as missing.
- Design, plan and build without worktrees start on `dev` by switching to the feature branch when the checkout is clean.
- The files that bkit's own Step 1 writes do not make a clean `dev` unclean, also in a project whose ignore file does not cover `tmp/`.

## Edge Cases

<!-- prettier-ignore -->
| Scenario | Expected Behavior |
| --- | --- |
| The project declares no setup script | Setup behaves as today |
| The setup script fails in a debug run, or in a build resumed in its existing worktree | Setup prints the script's last lines, names the failure and exits 0. The next setup runs the script again |
| The setup script fails in a new worktree for design, plan, build or ship | Setup exits 5 with the output |
| The setup script cannot start, or its `.envrc` variables cannot be loaded | Setup exits 6 with the reason, in every run |
| Design, plan or build without worktrees starts on `dev` while another feature's run works in that checkout | Setup exits 13, names that feature, and the checkout stays on `dev` |
| `.envrc` exists and direnv is missing or has not been allowed | The gate stops and names the command to run |
| The checkout on `dev` has uncommitted changes | The run still refuses, and names the changed files |
| The checkout on `dev` holds only an untracked `tmp/bkit-comment-*.md` or `.bkit/friction.jsonl` | The run switches to the feature branch |
| The checkout on `dev` also holds another untracked file in `tmp/`, or a tracked `.bkit/friction.jsonl` with changes | The run refuses, and names only the files that caused it |

## Derived Test Matrix

<!-- prettier-ignore -->
| Test description | Type | Target file | Task |
| --- | --- | --- | --- |
| Setup runs the declared script after the install, and fails when the script fails | integration | `.bkit/core/engine/commands/workflow/worktrees.integration.test.ts` | 1 |
| A gate starts through `direnv exec` when `.envrc` exists | unit | `.bkit/core/engine/commands/workflow/tests.test.ts` | 2 |
| The push gate starts through `direnv exec` when `.envrc` exists | unit | `.bkit/core/engine/commands/ci/push-gate.test.ts` | 2 |
| A run without worktrees switches from a clean `dev` to the feature branch | integration | `.bkit/core/engine/commands/workflow/worktrees.integration.test.ts` | 4 |
| A run without worktrees on a `dev` with uncommitted changes refuses and names the changed files | integration | `.bkit/core/engine/commands/workflow/worktrees.integration.test.ts` | 4 |
| After the real `issues comment` step, a run without worktrees switches to the feature branch in a project that does not ignore `tmp/` | integration | `.bkit/core/engine/commands/workflow/worktrees.integration.test.ts` | 5 |
| One more untracked file in `tmp/` is refused, and only that file is named | integration | `.bkit/core/engine/commands/workflow/worktrees.integration.test.ts` | 5 |
| a debug setup goes on when the declared script fails and logs its output | Integration | `.bkit/core/engine/commands/workflow/worktrees.integration.test.ts` | 6 |
| a build resumed in its own worktree goes on when the declared script fails | Integration | `.bkit/core/engine/commands/workflow/worktrees.integration.test.ts` | 6 |
| setup runs the declared script with the variables of the project's .envrc | Integration | `.bkit/core/engine/commands/workflow/worktrees.integration.test.ts` | 7 |
| a run without worktrees does not leave a dev that another live run works on | Integration | `.bkit/core/engine/commands/workflow/worktrees.integration.test.ts` | 8 |

## Out of Scope

- `pnpm` asking to rebuild `node_modules` on a resumed run. #1367 covers it.

## Breaking Changes & Naming Review

- **New name:** the `package.json` script `bkit:worktree:setup`, which a project may declare.
- **Behaviour change:** design, plan and build without worktrees, on a clean `dev`, switch to `feat/{fid}` instead of refusing.

**Sensitive-file changes:**

- `.bkit/core/engine/commands/workflow/worktrees.ts`: Task 1, `worktrees setup` runs the declared `package.json` script `bkit:worktree:setup` after the install step and fails when it fails (exit 5, or 6 when it could not run). Task 4, design, plan and build in adopt mode on a clean `dev` switch to `feat/{fid}` instead of refusing, and on a `dev` with uncommitted changes refuse and name the files.
- `dist/commands/workflow/worktrees.js`: Tasks 1 and 4, the compiled copy of those two changes, written by `pnpm build`.
- `.bkit/core/.bkit/workflows.md`: Task 1, § Local gate scripts gains one paragraph on `bkit:worktree:setup`. Task 4, § Worktree Model and § Design Rationale say that a clean `dev` is left for `feat/{fid}` and an unclean one is refused.
- `.bkit/workflows.md`: Tasks 1 and 4, the re-rendered installed copy of those edits.
- `.bkit/core/prompts/bkit-build-plan-tasks.md`: Task 3, one bullet is added to the `**Rules:**` block: "- **Check secrets first:** Before asking for a secret, token or env var, probe direnv for its presence with `direnv exec . sh -c '[ -n "${VAR}" ] && echo set || echo unset'`, and ask only when it prints `unset`. Report names, NEVER values (`Secrets in output`)."
- `.claude/agents/bkit-build-plan-tasks.md`: Task 3, the same bullet in the re-rendered copy.
- `.cursor/agents/bkit-build-plan-tasks.md`: Task 3, the same bullet in the re-rendered copy.
- `.opencode/agents/bkit-build-plan-tasks.md`: Task 3, the same bullet in the re-rendered copy.
- `.codex/agents/bkit-build-plan-tasks.toml`: Task 3, the same bullet in the re-rendered copy.
- `.agents/plugins/bkit/agents/bkit-build-plan-tasks.md`: Task 3, the same bullet in the re-rendered copy.
- `.bkit/instructions.md`: Task 3, in `### check-secrets-first`, `bkit-build-plan-tasks` joins the `- carry:` line and the prompt `verbatim` line, as `pnpm instructions:sync` writes them.
- `.bkit/core/.bkit/prompts.md`: Task 3, the `bkit-build-plan-tasks` row of the subagent behaviour table gains the sentence "Probes direnv for a secret before it logs it as missing."
- `.bkit/prompts.md`: Task 3, the re-rendered installed copy of that sentence.
- `.bkit/version`: Tasks 1, 3 and 4, the `canonicalHashes` entries of `.bkit/workflows.md`, `.bkit/prompts.md` and the `.claude`, `.cursor`, `.opencode` and `.codex` copies of `bkit-build-plan-tasks` take the new hashes.
- `scripts/gate/bkit-text-ceiling.json`: Task 3, `prompts.ceiling` rises from 90062 to 90110 (48 words, the added bullet), with its `reason` naming #1403 and the approval. Under a manager's approval, `managerRaises` also gains `"1403": 48`.
- `.bkit/core/engine/commands/workflow/worktrees.ts`: Task 5, the check for a clean `dev` leaves out exactly `tmp/bkit-comment-*.md` and `.bkit/friction.jsonl`, and only when they are untracked; a refusal names only the files that caused it. Approved by the manager on 2 January 2027 for this task, beyond the list above.
- `dist/commands/workflow/worktrees.js`: Task 5, the compiled copy of that change, written by `pnpm build`. Approved by the manager on 2 January 2027 for this task, beyond the list above.
- `.bkit/core/.bkit/workflows.md`: Task 5, one sentence where a clean `dev` is described names the two files that do not count. Approved by the manager on 2 January 2027 for this task, beyond the list above.
- `.bkit/workflows.md`: Task 5, the re-rendered installed copy of that sentence. Approved by the manager on 2 January 2027 for this task, beyond the list above.
- `.bkit/core/.bkit/README.md`: Task 5, the list of what setup does gains one line on `bkit:worktree:setup` after the install line. Approved by the manager on 2 January 2027 for this task, beyond the list above.
- `.bkit/README.md`: Task 5, the re-rendered installed copy of that line. Approved by the manager on 2 January 2027 for this task, beyond the list above.
- `.bkit/version`: Task 5, the hashes of those two copies. Approved by the manager on 2 January 2027 for this task, beyond the list above.
- `.bkit/core/engine/commands/workflow/worktrees.ts`: Task 6, in a debug run and in a build resumed in its existing worktree, a failing `bkit:worktree:setup` no longer stops setup. Task 7, the script starts with the variables that `loadGateEnv` reads from `.envrc`, and setup exits 6 with the reason when they cannot be loaded. Task 8, design, plan and build check for another feature's live run before they leave `dev`, and exit 13 naming that feature. The help text of the exit codes follows. Approved by the owner on 2 January 2027 ("Q159 B.1"), beyond the list above.
- `dist/commands/workflow/worktrees.js`: Tasks 6, 7 and 8, the compiled copy of those changes, written by `pnpm build`. Approved by the owner on 2 January 2027 ("Q159 B.1"), beyond the list above.
- `.bkit/core/.bkit/workflows.md`: Tasks 6, 7 and 8, the matching sentences on the setup script and on leaving a clean `dev`. Approved by the owner on 2 January 2027 ("Q159 B.1"), beyond the list above.
- `.bkit/workflows.md`: Tasks 6, 7 and 8, the re-rendered installed copy of those sentences. Approved by the owner on 2 January 2027 ("Q159 B.1"), beyond the list above.
- `.bkit/version`: Tasks 6, 7 and 8, the hash of `.bkit/workflows.md`. Approved by the owner on 2 January 2027 ("Q159 B.1"), beyond the list above.

- [ ] **Breaking Changes confirmed:** I have reviewed every breaking change, naming decision and sensitive-file change above.

## Open Questions & Assumptions

- **Assumption:** the script is called `bkit:worktree:setup`, in line with the other `bkit:` scripts a project owns.
- **Sensitive files:** the gate change changes how gates start, so the owner approves the exact edit.
- **Assumption:** the script runs wherever setup's install step applies (a new or resumed worktree), after a successful install, and also when a project sets `bkit.workflows.worktrees.install` to false [check this first] → a project that turned the install off gets the script run without one.
- **Assumption:** the code prompt gains only the `Check secrets first` bullet, although its last words cite `Secrets in output`, a rule this prompt does not carry → the prompt names a rule its agent cannot read.

## Alternative Approaches & Recommendations

- **Smallest approach (taken):** one script call after the existing install step, one bullet in one prompt, and ship's existing switch opened to design, plan and build on `dev`. It leaves out any app-stack build logic in bkit, any new exit code and any change to ship. It gives up nothing the Success Criteria ask for. `Decision order` step 8, goal `Runs finish unattended`.
- **How it was found:** "The October and December 2026 friction audits, from recorded runs and reading the code."
- **Rejected:** a second switch block for design, plan and build (step 4, goal `Engine over agents`, and `Improve over duplicate`).
- **Rejected:** running the script inside `install()`. `tests-base.ts` also calls it, and the issue asks only for `bkit worktrees setup` (`Scope discipline`).
- **Overlap with #1004:** its branch `feat/1004-workflows-one-start` (read at `3de6f0e5d`) still refuses design, plan and build on `dev`, so it does not give task 4 its result. It also edits the `worktrees setup` exit-code help and calls setup from `workflows start`. Keep the edits in `worktrees.ts` to the adopt block, the install step and the two help lines.
- **Future (not in this plan):** `tests-base.ts` installs a scratch base worktree without running `bkit:worktree:setup`, so a repo with unbuilt packages can fail there too.

## Documentation Consultation

<!-- prettier-ignore -->
| Topic | Recommended path | Applies | Source used (path and section) | Coverage | Gap and action |
| --- | --- | --- | --- | --- | --- |
| Architecture | `docs/architecture.md` | yes | § Package boundaries, § File placement | covered | None. No new file. |
| Technology | `docs/technology.md` | yes | § Conventions (stack independence, canonical sources) | covered | None |
| Security | `docs/security.md` | yes | § Trust boundaries | partial | It does not name package scripts run at setup. The script comes from the checked-out branch, as the install's own lifecycle scripts do, so no new input source. None. |
| Testing | `docs/testing.md` | yes | § Test first, § Key test files (the `worktrees` row) | covered | Tasks 1 and 4 update the `worktrees` row. |
| Data schema | `docs/data-schema.md` | no — no stored data changes | none | none | None |
| Design | `docs/design.md` | no — no UI | none | none | None |
| Observability | `docs/observability.md` | no — CLI messages follow the file's `ctx.log` use | none | none | None |
| Deployments, noise, setup | `docs/deployments.md` | no — no release, signal or local setup change | none | none | None |

## Reuse Inventory

<!-- prettier-ignore -->
| Capability | File | Search performed | Existing candidates | Decision | Justification |
| --- | --- | --- | --- | --- | --- |
| Run a declared setup script after the install | `.bkit/core/engine/commands/workflow/worktrees.ts` | `grep -rn "scriptCommand"`, `grep -rn "readPackageJson"`, `git grep "install("`, `pnpm` lifecycle scripts (from memory) | `install()` and its inner runner; `scriptCommand` in `shared/package-manager.ts`; `readPackageJson` in `shared/package-json.ts`. A `pnpm` lifecycle script runs on every install, also outside worktrees | EXTEND | Setup reuses the two shared helpers and the runner that logs a failure's last lines |
| Check direnv before reporting a secret missing | `.bkit/core/prompts/bkit-build-plan-tasks.md` | `grep -n "Check secrets" .bkit/instructions.md .bkit/core/prompts/*.md .bkit/core/.agents/rules.md` | The `check-secrets-first` rule, carried by `bkit-audit-generate` and `bkit-design-spike` | EXTEND | The prompt joins the rule's carriers |
| Leave a clean `dev` for the feature branch | `.bkit/core/engine/commands/workflow/worktrees.ts` | `grep -n "switch\|refusing to work in place"` in the file and in #1004's branch | Ship's adopt-mode switch; `addWorktree` (branch source order); `worktreeBase` | EXTEND | Ship's switch also serves design, plan and build on `dev` |

## Architecture & Component Changes

**Ledger rows:** `1403-adopt-linked-worktree-switches-main-checkout`, `1403-adopted-cloud-clone-skips-setup-script`, `1403-untracked-friction-file-blocks-switch`

### Engine

#### [MODIFY] `.bkit/core/engine/commands/workflow/worktrees.ts`

- The setup script step (task 1) and the switch from `dev` (task 4).

### Agent instructions

#### [MODIFY] `.bkit/core/prompts/bkit-build-plan-tasks.md`

- The `Check secrets first` bullet (task 3).

## Documentation Updates

<!-- prettier-ignore -->
| Doc | Change required |
| --- | --- |
| `.bkit/core/.bkit/workflows.md` | The setup script (task 1) and the switch from `dev` (task 4) |
| `.bkit/core/.bkit/workflows.md` | One sentence on the files that do not count against a clean `dev` (task 5) |
| `.bkit/core/.bkit/README.md` | One line on the setup script in the list of what setup does (task 5) |
| `.bkit/core/.bkit/prompts.md` | One sentence on the code prompt's secret check (task 3) |
| `docs/testing.md` | The `worktrees` test row names the two behaviours (tasks 1 and 4) |

## Agent Execution Runbook

<!-- bkit:group 1 start -->

### TASK GROUP 1: A checkout that is ready for its first check

<!-- bkit:task 1 start -->

- [x] **TASK 1:** Run a declared setup script in a new worktree
  - **UPDATE:** `worktreesCommand` in `.bkit/core/engine/commands/workflow/worktrees.ts`: where setup's install step applies, after an install that did not fail, run `scriptCommand("bkit:worktree:setup")` in the worktree when `readPackageJson` shows that script with a non-empty value
  - **UPDATE:** `install` in `.bkit/core/engine/commands/workflow/worktrees.ts`: lift its inner runner so the script reuses it and a failure logs the last output lines; `install` keeps its signature and does not run the script
  - **UPDATE:** `.bkit/core/engine/commands/workflow/worktrees.ts`: a failing script exits 5, or 6 when it could not run, with a message naming `bkit:worktree:setup`; the exit-code help for 5 names the script
  - **READ:** `scriptCommand` in `.bkit/core/engine/shared/package-manager.ts`: the command that runs a script
  - **READ:** `readPackageJson` in `.bkit/core/engine/shared/package-json.ts`: how to read the scripts
  - **UPDATE:** `.bkit/core/.bkit/workflows.md`: § Local gate scripts describes the script in one plain paragraph (when it runs, that a failure fails setup with its output, that a project without it sees no change)
  - **UPDATE:** `.bkit/workflows.md`: re-rendered copy
  - **UPDATE:** `.bkit/version`: the hash of that copy
  - **UPDATE:** `dist/commands/workflow/worktrees.js`: rebuilt by `pnpm build`
  - **UPDATE:** `docs/testing.md`: the `worktrees` row of § Key test files names the setup script
  - **DONE WHEN:** a repo that builds its packages in that script passes its first type check; the test below shows the script running in the worktree after the install, and a failing script exiting 5 with its output; a failed install runs no script; the existing test `cuts feat/{fid} off a freshly fetched origin/dev` still records the install as the only package-manager call
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/worktrees.integration.test.ts` `setup runs the declared script and reports its failure` fails on the script not being run

<!-- bkit:task 1 end -->
<!-- bkit:task 2 start -->

- [x] **TASK 2:** Start gates through direnv
  - **UPDATE:** `.bkit/core/engine/commands/workflow/tests.ts`: use `direnv exec .` when `.envrc` exists
  - **UPDATE:** `.bkit/core/engine/commands/ci/push-gate.ts`: use `direnv exec .` when `.envrc` exists
  - **READ:** `.bkit/templates/.husky/pre-push`: how the hook does it
  - **DONE WHEN:** a gate sees the same variables from an agent's shell and from the hook
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/tests.test.ts` `a gate starts through direnv when .envrc exists` fails on the direct start
    - `.bkit/core/engine/commands/ci/push-gate.test.ts` `the push gate starts through direnv when .envrc exists` fails on the direct start

<!-- bkit:task 2 end -->
<!-- bkit:task 3 start -->

- [x] **TASK 3:** Check direnv before reporting a missing secret
  - **UPDATE:** `.bkit/core/prompts/bkit-build-plan-tasks.md`: carry the `Check secrets first` clause word for word, in the `**Rules:**` block between `Slop gate` and `Shared local stack`
  - **READ:** `.bkit/core/prompts/bkit-design-spike.md`: it already carries the clause
  - **UPDATE:** `.bkit/instructions.md`: add the prompt to `### check-secrets-first`, then run the instructions report and `pnpm instructions:sync` as `.agents/rules.md` § Repo Authoring says
  - **UPDATE:** `.bkit/core/.bkit/prompts.md`: the sentence under `Sensitive-file changes`, in this prompt's behaviour row
  - **UPDATE:** `.claude/agents/bkit-build-plan-tasks.md`: re-rendered copy
  - **UPDATE:** `.cursor/agents/bkit-build-plan-tasks.md`: re-rendered copy
  - **UPDATE:** `.opencode/agents/bkit-build-plan-tasks.md`: re-rendered copy
  - **UPDATE:** `.codex/agents/bkit-build-plan-tasks.toml`: re-rendered copy
  - **UPDATE:** `.agents/plugins/bkit/agents/bkit-build-plan-tasks.md`: re-rendered copy
  - **UPDATE:** `.bkit/prompts.md`: re-rendered copy
  - **UPDATE:** `.bkit/version`: the hashes of the re-rendered copies
  - **UPDATE:** `scripts/gate/bkit-text-ceiling.json`: raise `prompts` only after approval. If `pnpm bkit:text:ceiling check` refuses, do not run the command it prints; send the manager the old and new counts and the added sentences
  - **DONE WHEN:** both prompts hold the same clause; the five installed copies hold it; `.bkit/core/engine/tools/instructions.test.ts` passes; `pnpm bkit:text:ceiling check` passes after the approved raise
  - **TEST FIRST:** n/a — text only an agent reads

<!-- bkit:task 3 end -->
<!-- bkit:task 4 start -->

- [x] **TASK 4:** Switch from `dev` to the feature branch when there are no worktrees
  - **UPDATE:** `worktreesCommand` in `.bkit/core/engine/commands/workflow/worktrees.ts`: give design, plan and build the switch that ship has, in the same adopt-mode block, when the adopted checkout is on `dev`. Any `git status --porcelain` entry, or a failed status, exits 7 naming the files before any switch. The branch is the local `feat/{fid}`, else `origin`'s after a fetch, else a new one off `worktreeBase` after a fresh fetch of `dev`
  - **UPDATE:** `.bkit/core/engine/commands/workflow/worktrees.ts`: the exit-code help for 7 says that only a `dev` with uncommitted changes is refused for design, plan and build
  - **READ:** `addWorktree` in `.bkit/core/engine/commands/workflow/worktrees.ts`: the order that picks a branch source
  - **READ:** `worktreeBase` in `.bkit/core/engine/commands/workflow/worktrees.ts`: design and plan cut from `origin/dev`
  - **UPDATE:** `.bkit/core/engine/commands/workflow/worktrees.test.ts`: the title and comment of `%s refuses to work in place on dev` say that the `dev` there is not clean; assertions unchanged
  - **UPDATE:** `.bkit/core/.bkit/workflows.md`: § Worktree Model (the `adopted` row and the `Refused (exit 7)` paragraph) and the `Adopt mode does no git worktree add` bullet of § Design Rationale
  - **UPDATE:** `.bkit/workflows.md`: re-rendered copy, by one `pnpm tsx .bkit/core/engine/cli.ts upgrade` run after every source edit of the group
  - **UPDATE:** `.bkit/version`: the hash of that copy
  - **UPDATE:** `dist/commands/workflow/worktrees.js`: rebuilt by `pnpm build`
  - **UPDATE:** `docs/testing.md`: the `worktrees` row of § Key test files names the switch from `dev`
  - **DEPENDS ON:** 1
  - **DONE WHEN:** a cloud session that starts on a clean `dev` can run all three; on a `dev` with uncommitted changes setup exits 7, names the files and stays on `dev`; ship's tests pass unchanged and `worktrees.ts` gains no second switch block. The new tests sit in a block of their own, and remove the fixture's untracked `.env` where they need a clean checkout
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/worktrees.integration.test.ts` `a run without worktrees leaves a clean dev for its branch` fails on the refusal
    - `.bkit/core/engine/commands/workflow/worktrees.integration.test.ts` `a run without worktrees on a dev with uncommitted changes refuses and names the files` fails on the refusal naming no changed file
    - `.bkit/core/engine/commands/workflow/worktrees.integration.test.ts` `a run without worktrees takes the feature branch that origin holds` fails on the refusal
    - `.bkit/core/engine/commands/workflow/worktrees.integration.test.ts` `a design run without worktrees cuts its branch off origin/dev while local dev is ahead` fails on the refusal

<!-- bkit:task 4 end -->
<!-- bkit:group 1 end -->
<!-- bkit:group 2 start -->

### TASK GROUP 2: bkit's own files on a clean `dev`

<!-- bkit:task 5 start -->

- [x] **TASK 5:** Do not count bkit's own Step 1 files against a clean `dev`
  - **UPDATE:** `.bkit/core/engine/commands/workflow/worktrees.ts`: the `leavesDev` check of `worktreesCommand` asks git for every untracked file (`--untracked-files=all`, read with `-z`) and leaves out exactly `tmp/bkit-comment-*.md` and `.bkit/friction.jsonl`, only when they are untracked. Everything else stays refused, and the message names only the files that caused the refusal. Ship's own check, `main`, a detached checkout and debug stay as they are
  - **UPDATE:** `.bkit/core/.bkit/workflows.md`: one sentence where a clean `dev` is described
  - **UPDATE:** `.bkit/core/.bkit/README.md`: one line after the install line in the list of what setup does
  - **UPDATE:** `.bkit/workflows.md`: re-rendered copy
  - **UPDATE:** `.bkit/README.md`: re-rendered copy
  - **UPDATE:** `.bkit/version`: the hashes of those copies
  - **UPDATE:** `dist/commands/workflow/worktrees.js`: rebuilt by `pnpm build`
  - **DEPENDS ON:** 4
  - **DONE WHEN:** in a project whose ignore file does not cover `tmp/`, the real `issues comment` step followed by setup ends on `feat/{fid}`, also when the comment failed and wrote `.bkit/friction.jsonl`; one more untracked file in `tmp/` exits 7 and the message names only that file; a tracked `.bkit/friction.jsonl` with changes exits 7; no existing assertion changes
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/worktrees.integration.test.ts` `a run without worktrees leaves a dev that holds only the files of its own first step` fails on the refusal
    - `.bkit/core/engine/commands/workflow/worktrees.integration.test.ts` `a run without worktrees refuses one more untracked file in tmp and names only that file` fails on the refusal naming the folder and not the file

<!-- bkit:task 5 end -->
<!-- bkit:group 2 end -->

<!-- bkit:group 3 start -->

### TASK GROUP 3: Challenge round 1 findings

<!-- bkit:task 6 start -->

- [ ] **TASK 6:** A debug run can never start on a package that does not compile, because the failing setup script ends setup with exit 5
      **Severity:** HIGH · **Class:** architectural · **Fixable:** false · **Location:** `.bkit/core/engine/commands/workflow/worktrees.ts:2850` · **Round:** 1
  - **DONE WHEN:** the owner chose this on 2 January 2027 ("Q159 B.1"). In a debug run, and in a build resumed in its existing worktree, a declared script that fails no longer stops setup: setup logs the script's last output lines, says that `bkit:worktree:setup` failed, and exits 0. The next setup runs the script again. A new worktree for design, plan, build or ship still exits 5 with the output. A script that could not start still exits 6 in every run, which the debug test also asserts. The help text of exit 5 and the paragraph on `bkit:worktree:setup` in `.bkit/core/.bkit/workflows.md` say so
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/worktrees.integration.test.ts` `a debug setup goes on when the declared script fails and logs its output` fails on exit 5 instead of 0
    - `.bkit/core/engine/commands/workflow/worktrees.integration.test.ts` `a build resumed in its own worktree goes on when the declared script fails` fails on exit 5 instead of 0

<!-- bkit:task 6 end -->
<!-- bkit:task 7 start -->

- [ ] **TASK 7:** The setup script runs without the `.envrc` variables when setup starts from an agent's shell, so a package build that checks its environment fails setup
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/worktrees.ts:1804` · **Round:** 1
  - **DONE WHEN:** `runSetupScript` starts the script with the variables that `loadGateEnv` returns for the worktree. When they cannot be loaded, the script does not start, and setup exits 6 and logs the reason `loadGateEnv` gives. A project without `.envrc`, a cloud session and CI behave as now, and `install` is unchanged
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/worktrees.integration.test.ts` `setup runs the declared script with the variables of the project's .envrc` fails on the script seeing the variable unset (local runtime, `CI` empty, a stub direnv whose `exec` adds the variable)

<!-- bkit:task 7 end -->
<!-- bkit:task 8 start -->

- [ ] **TASK 8:** Design, plan or build without worktrees switches the checkout away from `dev` while another feature's debug run is working in place there
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/worktrees.ts:2601` · **Round:** 1
  - **DONE WHEN:** before design, plan or build leaves `dev`, setup makes the same check as `openSharedRecord`: when another feature has a shared-checkout record and a live or fresh workflow lock, setup exits 13, names that feature, and the checkout stays on `dev`. A record whose run is over does not block the switch. Ship's own switch is unchanged
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/worktrees.integration.test.ts` `a run without worktrees does not leave a dev that another live run works on` fails on exit 0 and the checkout on `feat/{fid}` instead of exit 13 on `dev` (the other run's lock ignored and its status log committed, so `dev` is clean)

<!-- bkit:task 8 end -->
<!-- bkit:group 3 end -->
