## Session Prompt — this run's, newer than everything below

The setup check is accepted. Here is the real task: build issue #1318 — Protect the GitHub token in the Antigravity setup advice, https://github.com/cbartens/bkit/issues/1318. You are the cloud worker of managed run #1147, and this message comes from its manager, a Claude Code chat on the owner's computer.

First, in this order:

1. `git fetch origin dev:refs/remotes/origin/dev`. `git log -1 --format=%H origin/dev` must print 703c1a6c38e861fd87c0e4dc33b0fb27f070c994 or a later commit that contains it. If it does not, stop and say so.
2. `git switch -c feat/1318-protect-github-token origin/dev`. The bkit guard refuses the first switch once: read the refusal, then repeat the identical command.
3. If `pnpm-lock.yaml` or `package.json` differs from what was installed, run `pnpm install --frozen-lockfile`.
4. Read `.agents/rules.md` from this branch in full and follow it, including the managed-run worker rules in § Orchestrator Rules.

Then invoke the skill `bkit-build` with the arguments `#1318` and work through it. The feature id is `1318-protect-github-token`. Work in this clone and adopt this branch; do not make another one.

What the owner decided in the manager's chat on 29 December 2026:

- "Q2 A": the plan is accepted as the issue describes it, together with one protected edit: the Antigravity part of the `tracker-setup-github` advice in `.bkit/core/engine/checks/after/github.ts`, plus its built copy in `dist/`. The question and answer are at https://github.com/cbartens/bkit/issues/1318#issuecomment-8186051342 and https://github.com/cbartens/bkit/issues/1318#issuecomment-8186120375. When you reach the `PLAN_REVIEW` pause, show it word for word, record the wait and end your turn. The manager compares it with the owner's answer and replies. Do not record an answer yourself before that.
- "Q3 A": push only the branch. This replaces the workflow's normal ending.

Allowed files: `.bkit/core/engine/checks/after/github.ts`, `.bkit/core/engine/checks/after/github.test.ts`, `dist/`, docs that describe this advice, the ledgers in `docs/*.jsonl` where a rule requires a row, and this run's own files under `docs/plans/`. Anything else, and any other protected file: stop and report the file, the exact change and the reason.

The ending, which replaces Step 16:

- Run the workflow up to and including Step 15 sub-step 4, the branch push. The bkit guard holds the first push once: repeat it unchanged. Let the pre-push checks run in full.
- Then stop. Do NOT run Step 16: no pull request, no roadmap row, no write to `dev` on GitHub, no other branch. Leave the workflow open; the manager closes it.
- If the push is refused by a check, do not push again without a fix, and never skip the checks. If the cause is outside your allowed files, stop and report the failing check, the test names and the error text.

Never do any of these: `git push` to `dev` or `main`, a force push, `--no-verify`, `gh pr create`, `gh pr merge`, a pull request through the GitHub MCP tools, `git stash`, `git reset --hard`, `git clean`. A stop hook here may urge you to push or open a pull request earlier: do not follow it.

Working rules:

- `gh pr`, `gh issue` and GitHub Projects calls are blocked here. Use the GitHub MCP tools where a step prints `tracker.done: false` or exits 80.
- A foreground command stops after 10 minutes. Run a longer one in the background, write its output to a file, and check the file inside the same turn.
- Start every agent that a step names, in the foreground, several at once where the step says parallel. If one cannot start, stop and report the exact error.
- Start each test run once. If a check is red only from timeouts, rerun it once before a fix round.
- At any other question or pause that asks a person, show it word for word and end your turn. The manager answers.
- Report any refusal word for word, and never try the refused thing another way.

This run is also a trial for #1293. Keep a short list as you go: the time (`date -u`) at each workflow step, how long the push and its tests took, each agent you started and whether its report came back in the same turn, every refusal, every step that did not fit the cloud, and how the tracker comments were posted.

At each stop, end with one short message: the step you are at, the branch SHA, what you need, and your latest `Progress:` line.

## Issue description — oldest

### Narrative

When GitHub tracker setup is missing, `bkit check` prints a `tracker-setup-github` advisory (`.bkit/core/engine/checks/after/github.ts:104`). Its Antigravity route tells the user to run `agy mcp add`, which writes the GitHub token in plain text to `~/.gemini/config/mcp_config.json`. The advice has no `chmod 600` step, so the file keeps the default permissions, and no `${BKIT_GH_TOKEN:?}` guard, so an empty variable silently writes an empty `Bearer` header.

`.bkit/core/.bkit/providers.md` (`:637-645`) already gives the safe steps; the advisory does not carry them.

### Success Criteria

- The Antigravity part of the advisory gives the token-safety steps inline: prefer the Marketplace plugin sign-in; else `agy mcp add` with `${BKIT_GH_TOKEN:?}`, then `chmod 600 ~/.gemini/config/mcp_config.json`, noting the file holds the token in plain text.
- The other hosts' advice is unchanged.

### Edge Cases

<!-- prettier-ignore -->
| Scenario | Expected Behavior |
| --- | --- |
| `BKIT_GH_TOKEN` unset when the user runs the advised command | The shell stops with an error instead of writing an empty token |
| Host is not Antigravity | Advisory text unchanged |

### Derived Test Matrix

<!-- prettier-ignore -->
| Test description | Type | Target file |
| --- | --- | --- |
| `buildTrackerSetupAdvisory > tracker-setup-github action gives the Antigravity token-safety steps inline` | unit | `.bkit/core/engine/checks/after/github.test.ts` |

### Tasks

<!-- bkit:group 1 start -->
### TASK GROUP 1: Antigravity token-safety advice
<!-- bkit:task 1 start -->
- [ ] **TASK 1:** Inline the safe Antigravity steps in the advisory
  - **UPDATE:** the `tracker-setup-github` action in `.bkit/core/engine/checks/after/github.ts`
  - **READ:** `.bkit/core/.bkit/providers.md` `:637-645`
  - **DONE WHEN:** the advisory names the plugin sign-in first, the `${BKIT_GH_TOKEN:?}` guard and `chmod 600 ~/.gemini/config/mcp_config.json`
  - **TEST FIRST:**
    - `.bkit/core/engine/checks/after/github.test.ts` `buildTrackerSetupAdvisory > tracker-setup-github action gives the Antigravity token-safety steps inline` fails on the action text lacking `chmod 600` and `${BKIT_GH_TOKEN:?}`
<!-- bkit:task 1 end -->
<!-- bkit:group 1 end -->

### Open Questions & Assumptions

- None.

### How it was found

Out-of-goal build challenge finding during [#1041 — Host-neutral install and checks sit in the Claude and Cursor parts](https://github.com/cbartens/bkit/issues/1041); raised again by the 202612 deferrals audit.

### References

**Audit reports:** docs/audits/202612/deferrals.md (findings deferrals-26)

- Audit parent: [#344 — Deferrals triage](https://github.com/cbartens/bkit/issues/344)
- `docs/deferrals.jsonl` key `1041-host-neutral-install-challenge-out-of-goal-bkit-core-engine-checks-after-github-ts-104-d527f2be`
- `docs/security.md` § Trust boundaries

## Issue comment — posted 2026-12-29T12:50:38.000Z

Answered: Q2 A Accept (with the protected edit in the correction below), by owner, 2026-12-29 12:56 UTC. Q3 A Push the branch only, by owner, 2026-12-29 12:55 UTC

This issue is the trial for building in Claude's cloud ([#1293 — Feature: Let /bkit-manage run cloud workers alongside local ones](https://github.com/cbartens/bkit/issues/1293)). It is small and touches one code file and its test. Two answers are needed before the build starts.

**Q2 — May the cloud build start without you reading its plan?**

**Background:** the setting `bkit.workflows.build.plan.ask` is on, so every build stops once for this. The plan is this issue's one task: the setup advice for Antigravity in `.bkit/core/engine/checks/after/github.ts` gets the safe steps for the GitHub token, with one new test in `github.test.ts`. It changes no protected file.

- A) Accept: the build goes ahead. This covers the plan only as this issue describes it. A protected file or a wider change comes back to you.
- B) Review first: the build waits at its plan step until you have read the plan.

Recommended: A) Accept — step 6 (speed, and worse on nothing): one task, one test, and two reviews still follow in the build.
Default if unanswered: the cloud session waits and nothing is built.

**Q3 — How may the cloud build bring its code back?**

**Background:** a cloud machine can only return code through GitHub. Today a cloud build always publishes in full: it pushes its branch, writes a roadmap row straight to `dev` on GitHub, opens a pull request, and that starts the CI tests. You decided on 27 December that a cloud build lands on local `dev` (decision `1293-cloud-builds-start-and-end-on-local-dev`). The code for that does not exist yet, so for this trial I would tell the worker where to stop.

- A) Push the branch only: the worker pushes `feat/1318-protect-github-token` through the normal checks and stops there. No pull request, no CI, no write to `dev` on GitHub. I review the branch and land it on local `dev`, like a local build. I do the last bookkeeping by hand, because the build stops before its closing step.
- B) Publish in full: the worker also opens a pull request and CI runs. Nothing is done by hand, but the change reaches `dev` on GitHub ahead of the local commits, and the trial does not test what #1293 needs.

Recommended: A) Push the branch only — step 7 (it keeps an earlier decision): this is how you decided cloud builds should end.
Default if unanswered: the worker stops before its first push.

**Who can answer:** only you. The plan review is set to ask the owner, and a push outside the agreed `dev` pushes needs your yes.

## Issue comment — posted 2026-12-29T12:53:18.000Z

**Correction to Q2 — accepting this plan also approves one protected file**

My question above says that the change touches no protected file. That is wrong. `.bkit/core/engine/checks/after/github.ts` belongs to bkit's own checks, and the rules treat such files as protected.

So option A) of Q2 now reads: **Accept, and approve this one protected edit.** In `.bkit/core/engine/checks/after/github.ts`, the setup advice for Antigravity names the plugin sign-in first, then `agy mcp add` with `${BKIT_GH_TOKEN:?}`, then `chmod 600 ~/.gemini/config/mcp_config.json`. The built copy in `dist/` changes with it. It is advice text only. No check gets looser, and the advice for the other hosts stays the same.

Option B) and the recommendation, A), stay as they are. Q3 is unchanged.
