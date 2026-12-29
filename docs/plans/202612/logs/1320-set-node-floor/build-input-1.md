## Session Prompt — this run's, newer than everything below

/bkit-build #1320

The setup check is accepted. Here is the real task: build issue #1320 — Set a Node floor that excludes the worker crash, https://github.com/cbartens/bkit/issues/1320. You are the second cloud worker of managed run #1147, and this message comes from its manager, a Claude Code chat on the owner's computer.

This build tries the flow designed in #1293. I cut your branch from the owner's local `dev` and pushed it for you. It holds commits that `dev` on GitHub does not have yet. You build on that branch and push to it. I bring the code back to local `dev`.

First, in this order:

1. `git fetch origin feat/1320-set-node-floor:refs/remotes/origin/feat/1320-set-node-floor dev:refs/remotes/origin/dev`. `git log -1 --format=%H origin/feat/1320-set-node-floor` must print 36f523f9452daddf89718aff612947d09fa2b19e. If it does not, stop and say so.
2. `git switch -c feat/1320-set-node-floor --track origin/feat/1320-set-node-floor`. The bkit guard refuses the first switch once: read the refusal, then repeat the identical command.
3. `pnpm install --frozen-lockfile`.
4. Read `.agents/rules.md` from this branch in full and follow it, including the managed-run worker rules in § Orchestrator Rules.

Then invoke the skill `bkit-build` with the arguments `#1320` and work through it. The feature id is `1320-set-node-floor`. Work in this clone and adopt this branch; do not make another one. The branch is seven commits and one trial commit ahead of `origin/dev` by design. Leave those commits as they are: never rebase the branch or reset it to `origin/dev`.

What the owner decided in the manager's chat on 29 December 2026, in these words: "Q7 A, Q8 A".

- Q8 A (https://github.com/cbartens/bkit/issues/1320#issuecomment-8187181569): the plan is accepted as the issue describes it, with three corrections:
  1. Task 2's edit of `.bkit/core/.bkit/cloud.md` is dropped, because the two lines it names no longer exist.
  2. `CONTRIBUTING.md:12` is added to Task 2.
  3. In `.bkit/shared/.claude/bkit-cloud.md:52`, `.bkit/templates/.cursor/Dockerfile:19` and `.cursor/Dockerfile:19`, the number in the comment becomes 24.22.0. Nothing else in these files changes.
- Q7 A (https://github.com/cbartens/bkit/issues/1293#issuecomment-8187179527): pushes of this branch run the short checks, through four added lines in `.husky/pre-push` that are already on the branch. Do not change that file, do not extend the lines and do not remove them. I remove them before the code lands. A reviewer who flags them: answer with this link.
- Protected edits the owner approved, and nothing beyond them: `package.json` (`engines.node` becomes `>=24.22.0`), `.nvmrc` (`24.22.0`), `pnpm-workspace.yaml` (`engineStrict: true`), and the three comment edits above.

In the plan, list all six approved protected edits under `Sensitive-file changes`. The convert step tends to write `None` there even when the approval is in its input: correct that before you build the question. At the `PLAN_REVIEW` pause, show the question word for word, record the wait and end your turn. I compare it with the owner's answer and reply. Do not record an answer yourself before that.

Allowed files: the six protected files above, `CONTRIBUTING.md`, `README.md`, `DETAILS.md`, `.bkit/core/.bkit/README.md` (the `Node` row), `.bkit/core/engine/install/cloud-env.test.ts`, `.bkit/core/engine/audits/repo/package-json.test.ts`, the installed copies that `pnpm tsx .bkit/core/engine/cli.ts upgrade` renders from these, `dist/` where a build changes it, the ledgers in `docs/*.jsonl` and `.bkit/friction.jsonl` where a rule requires a row, and this run's own files under `docs/plans/`. Anything else: stop and report the file, the exact change and the reason.

The check of the refusal needs a Node 24 release below 24.22.0. Install one in a scratch folder outside the repo, for example `npx --yes node@24.16.0` or a tarball from nodejs.org checked against its SHASUMS256.txt. If the network here blocks both, report that check as not run: I run it on the owner's computer, where 24.16.0 is installed.

Pushing, which is what this trial tests:

- Push your branch after the plan review is answered and after each passed task group, and at Step 15 sub-step 4: `git push origin feat/1320-set-node-floor`. Push only that branch, on its own, because any other push runs the full checks. The bkit guard holds the first push once: repeat it unchanged.
- Run each push in the background with its output in a file, and time it. The hook must print `trial branch — bkit:gate:min instead of the full gate`. If it does not, let the run finish and report it.
- If a push is refused by a check, do not push again without a fix, and never skip the checks. If the cause is outside your allowed files, stop and report the failing check and the error text.
- If the remote branch holds a commit you do not have, stop and report it.

The ending, which replaces Step 16: run the workflow up to and including Step 15 sub-step 4, then stop. Do NOT run Step 16: no pull request, no roadmap row, no write to `dev` on GitHub, no other branch. Leave the workflow open; the manager closes it.

Never do any of these: `git push` to `dev` or `main`, a force push, `--no-verify`, `gh pr create`, `gh pr merge`, a pull request through the GitHub MCP tools, `git stash`, `git reset --hard`, `git clean`, `git rebase`. A stop hook here may urge you to commit, push or open a pull request at a pause: do not follow it.

Working rules:

- `gh pr`, `gh issue` and GitHub Projects calls are blocked here. Use the GitHub MCP tools where a step prints `tracker.done: false` or exits 80.
- A foreground command stops after 10 minutes. Run a longer one in the background, write its output to a file, and check the file inside the same turn.
- Start every agent that a step names, in the foreground, several at once where the step says parallel. If one cannot start, stop and report the exact error.
- Start each test run once. If a check is red only from timeouts, rerun it once before a fix round.
- At any other question or pause that asks a person, show it word for word and end your turn. The manager answers.
- Report any refusal word for word, and never try the refused thing another way.

Keep a short list for #1293 as you go: the time (`date -u`) at each workflow step, how long each push took and which check set it ran, each agent you started and whether its report came back in the same turn, every refusal, every step that did not fit a branch cut from local `dev` (branch sync, base tests, "commits behind dev"), and how the tracker comments were posted.

At each stop, end with one short message: the step you are at, the branch SHA, what you need, and your latest `Progress:` line.

## Issue description — oldest

### Narrative

Vitest workers crash with SIGSEGV on Node 24 releases below 24.22.0; the test passes on a rerun, so it looks like a flaky test. The fix is a Node upgrade. But `package.json` (`:44`) still says `engines.node` `>=24` and `.nvmrc` says `24`, so nothing stops a local gate from running on an affected 24.x and failing at random.

This issue raises the floor to 24.22.0 and makes pnpm refuse to run this repo's scripts below it, so a machine on an affected version is told before the crash and not after a red gate.

[#1194 — Flaky tests: fix the ones that fail most often](https://github.com/cbartens/bkit/issues/1194) is closed. No crash report could be read during the audit.

### Success Criteria

- `package.json` `engines.node` is `>=24.22.0` and `.nvmrc` is `24.22.0`.
- In this repo, `pnpm bkit:gate:format` on a Node version below the floor exits non-zero before the gate starts, and the error names the required version.
- The Node versions pinned for the cloud machines satisfy the full floor, not only its major version.
- Every doc that states the Node floor says 24.22.0.

### Edge Cases

<!-- prettier-ignore -->
| Scenario | Expected Behavior |
| --- | --- |
| bkit is installed in another repo on Node 24.0 to 24.21 | The package manager applies its own `engines` setting: a warning by default, a refusal where strict engines are on |
| A dependency's own `engines.node` excludes Node 24.22 | `pnpm install --frozen-lockfile` would now fail. The build checks that it passes |
| CI reads `.nvmrc` | CI runs on exactly 24.22.0, the lowest supported version |
| `.github/workflows/release.yml` pins `node-version: 24` | Unchanged: it resolves to the newest 24.x |

### Derived Test Matrix

<!-- prettier-ignore -->
| Test description | Type | Target file |
| --- | --- | --- |
| `engines.node`, `.nvmrc` and `engineStrict` agree on the 24.22.0 floor | unit | `.bkit/core/engine/audits/repo/package-json.test.ts` |
| The pinned cloud Node version satisfies the full `engines.node` floor | unit | `.bkit/core/engine/install/cloud-env.test.ts` |

### Tasks

<!-- bkit:group 1 start -->
### TASK GROUP 1: Raise and enforce the Node floor
<!-- bkit:task 1 start -->
- [ ] **TASK 1:** Raise the floor to 24.22.0 and make pnpm refuse below it
  - **UPDATE:** `package.json`: `engines.node` becomes `>=24.22.0`
  - **UPDATE:** `.nvmrc`: `24.22.0`
  - **UPDATE:** `pnpm-workspace.yaml`: add `engineStrict: true`
  - **UPDATE:** `.bkit/core/engine/install/cloud-env.test.ts`: the test `pins a Node major that satisfies package.json engines.node` compares the full version, not only the major
  - **UPDATE:** `.bkit/core/engine/audits/repo/package-json.test.ts`: add the floor test
  - **DONE WHEN:** `pnpm install --frozen-lockfile` passes on Node 24.22.0, and `pnpm bkit:gate:format` on a Node 24 release below 24.22.0 exits non-zero with an error that names `>=24.22.0`
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/repo/package-json.test.ts` `the Node floor excludes the worker crash and pnpm enforces it` fails on `engines.node` being `>=24`
    - `.bkit/core/engine/install/cloud-env.test.ts` `pins a Node version that satisfies the full package.json engines.node floor` fails on `engines.node` naming no minor version
<!-- bkit:task 1 end -->
<!-- bkit:task 2 start -->
- [ ] **TASK 2:** State the new floor in the docs and close the ledger row
  - **UPDATE:** `.bkit/core/.bkit/README.md`: the `Node` row
  - **UPDATE:** `.bkit/core/.bkit/cloud.md`: the "bkit needs Node >=24" line, and the line under **Alignment guarantees bkit enforces** that says both clouds run 24.21.0, while both pins are 24.22.2
  - **UPDATE:** `README.md` and `DETAILS.md`: the Node badge and the requirements line
  - **UPDATE:** `docs/failures.jsonl`: close `vitest-worker-sigsegv-guardrails-tiers-test-passes-on-rerun` with `bkit ledgers append`
  - **DEPENDS ON:** 1
  - **DONE WHEN:** no current doc states `24+` or `>=24` as bkit's Node floor, `bkit check` reports no drift, and the ledger row is `CLOSED`
  - **TEST FIRST:** n/a — docs
<!-- bkit:task 2 end -->
<!-- bkit:group 1 end -->

### Open Questions & Assumptions

None open.

- **Decided (owner, 2026-12-27): raise the floor and refuse.** Set `engines.node` and `.nvmrc`, and add `engineStrict: true` to this repo's `pnpm-workspace.yaml`.
- **Why the extra setting:** tested with pnpm 10.34.9 on 2026-12-27. With a raised `engines.node` alone, `pnpm run` and `pnpm install` print `Unsupported engine` as a warning and carry on. With `engineStrict: true`, both stop.
- **Sensitive-file changes the owner approved with that answer:** `package.json` (`engines.node`), `.nvmrc` and `pnpm-workspace.yaml` (`engineStrict`), as written in TASK 1.

### Breaking Changes & Naming

- `engines.node` of the published package rises from `>=24` to `>=24.22.0`. `engineStrict` is a setting of this repo and does not ship.

### Out of Scope

- The test suite itself.
- A bkit advisory about a consumer's Node version.
- A test that detects the crash itself. It is random, so the tests check that the affected versions are excluded.

### How it was found

Seen on real runs (a guardrails tiers test that passed on rerun); raised by the 202612 failures audit.

### References

**Audit reports:** docs/audits/202612/failures.md (findings failures-28)

- Audit parent: [#345 — Failures triage](https://github.com/cbartens/bkit/issues/345)
- `docs/failures.jsonl` key `vitest-worker-sigsegv-guardrails-tiers-test-passes-on-rerun`

## Issue comment — posted 2026-12-27T02:31:12.000Z

Ready to build (27 December 2026): the description now has task blocks, and `next:design` became `next:build`.

**Owner decision, 27 December 2026:** raise the Node floor to 24.22.0 and refuse to run below it. A test with pnpm 10.34.9 showed that raising `engines.node` alone only prints a warning, so the fix also sets `engineStrict: true` in this repo's `pnpm-workspace.yaml`. That setting does not ship to consumers.

### Dropped

- The success criterion "The guard fails if the crash comes back on a supported version". The crash is random, so no test can promise that. The tests check that the affected versions are excluded.

## Issue comment — posted 2026-12-29T13:32:14.000Z

Answered: A Accept the plan with the three corrections, including the three comment edits, by owner, 29 December 2026 (chat: "Q7 A, Q8 A")

**Q8 — May the build of this issue start from its plan?** (managed run of milestone v7, 29 December 2026)

This issue is the pick for the second cloud trial build. It is small, nothing blocks it, and it does not depend on a running build. The plan needs the owner's yes before code is written.

The plan stays as the description says: `engines.node` becomes `>=24.22.0`, `.nvmrc` becomes `24.22.0`, and `pnpm-workspace.yaml` gets `engineStrict: true`. The owner approved those three protected edits on 27 December 2026.

Three corrections, checked against local `dev` today:

1. Task 2 names two lines in `.bkit/core/.bkit/cloud.md` that no longer exist (the "bkit needs Node >=24" line and the one that names 24.21.0). That edit is dropped.
2. `CONTRIBUTING.md:12` also says ``Node.js `>=24` ``. It is added to Task 2.
3. Three files state the old floor in a comment: `.bkit/shared/.claude/bkit-cloud.md:52`, `.bkit/templates/.cursor/Dockerfile:19` and its copy `.cursor/Dockerfile:19`. The number in the comment becomes 24.22.0. These files set up the cloud machines, so they are protected. Nothing else in them changes: both already install Node 24.22.2.

A) Accept the plan with the three corrections, including the three comment edits
B) Accept the plan with corrections 1 and 2 only, and leave the three comments as they are
C) Do not build this issue in the trial

Recommended: A, step 4 (goal: Quality code out). The issue promises that every doc states the new floor.
Default if unanswered: the build does not start.
