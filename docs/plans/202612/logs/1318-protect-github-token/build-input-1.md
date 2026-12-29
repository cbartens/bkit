## Session Prompt — this run's, newer than everything below

/bkit-build #1318 publish=false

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

## Issue comment — posted 2026-12-29T14:09:58.000Z

Answered: Q9 A, by owner, 2026-12-29 21:18 UTC

**Q9 — May this branch use the short push checks too?** (managed run of milestone v7, 30 December 2026)

This is the first cloud trial build. Its change is written and passed both checks against the plan. Before it can push, one thing has to be settled.

**What we found:** the cloud machine runs everything as `root`, the user that file locks do not apply to. 15 tests in 8 files lock a file and check that bkit copes, so they always fail there. The change of this issue does not cause that. The build's own test runs can switch this power of `root` off, and I have told both cloud builds to do so. A push cannot: bkit's guard does not recognise a push that starts with that switch, and the guard has to see every push. So a normal push from there runs the full checks as `root` and fails.

**What would change:** the same four lines in `.husky/pre-push` that you approved as Q7 A for the other trial branch, with this branch's name. That file is protected, so it needs your yes.

```sh
elif [ "$BRANCH" = "feat/1318-protect-github-token" ] && [ "$PUSH_SHAS" = " $PUSH_BRANCH_SHA" ]; then
  # Trial for #1293, on this branch only: short checks for its work-in-progress pushes.
  echo "[pre-push] trial branch — bkit:gate:min instead of the full gate" >&2
  pnpm -s bkit ci push-gate --gate=bkit:gate:min < /dev/null
```

A) Approve the four lines on `feat/1318-protect-github-token` only. I take them out before the code lands. The full checks still run on the owner's computer before `dev` is pushed to GitHub.
B) Keep the full checks. The push fails on these 15 tests until bkit itself can handle a cloud machine that runs as `root`, so the code stays in the cloud until then.
C) Stop the cloud build and build this issue again on the owner's computer.

Recommended: A, step 7: it repeats the decision of Q7 A for the second trial branch.
Default if unanswered: the branch is not pushed. The build carries on up to that point and then waits.

## Issue comment — posted 2026-12-29T14:51:08.000Z

## Cloud build waits for its push

**Branch:** `feat/1318-protect-github-token` at `ae4311ba692306b4130571a8aaeb741e0e3019bf`. It exists only in the cloud session: nothing has been pushed. It is 16 commits ahead of `dev` at `703c1a6c3`, and everything is committed.

**Where the build stands:** stopped after Step 13 (Failure Diagnose). Step 14 and a Decision Pause were not started, as the manager of run #1147 asked.

- **The change is done.** Only the Antigravity part of the `tracker-setup-github` advice changed, in `.bkit/core/engine/checks/after/github.ts` and its built copy `dist/checks/after/github.js`, with one new test in `github.test.ts`. The group check and the whole-feature check both passed with 0 gaps.
- **Review:** no `HIGH` or `CRITICAL` finding. One `MEDIUM` finding outside this issue's goal (the `gh-mcp` tip in `.bkit/core/engine/checks/tips/catalogue.ts:398-400` still names `agy mcp add` without the safe steps) and one `LOW` finding are recorded in `docs/deferrals.jsonl`.
- **Full test run in the cloud, without root's file-permission bypass:** red. All 11218 unit tests passed. In the integration tests, 3004 passed and 4 failed. The diagnosis puts those 4 down to the cloud machine and two test helpers, not this branch. They belong to [#1399 — Get a code push through the full checks from every cloud host](https://github.com/cbartens/bkit/issues/1399). No test was changed and no failure was accepted.
- **Ledger rows:** both new rows in `docs/failures.jsonl` reference #1399.

## Open questions for the manager

**Q1 — How may this branch be pushed?** Still waiting for the owner's answer on the short push checks. A normal push from this machine would run the full checks as root and would fail on the known tests. Please send the exact command to run. Note that the local branch currently tracks `origin/dev`, because it was created from it, so the command must name the branch `feat/1318-protect-github-token` as its target.

**Q2 — What should happen to Step 15 before the push?** The workflow allows Step 15 (the summary, then the push) only when the Step 12 test run is green, and here it stays red.

- A) Push the branch as it is, without a build summary. The manager does the summary and the closing after the full test run on the owner's computer.
- B) Run Step 15 up to the push although Step 12 is red. The summary would then have to report the red run.

Recommended: A. It keeps the workflow's rule and records no result that this machine did not reach.

**Q3 — Should the wrong name on the rerun answer be corrected?** `bkit decisions route --rerun` recorded the answer in `build-decision-1-2.md` as `by owner`, but the manager gave it. A note in that file already says so.

- A) Leave the record as the engine wrote it, with the note. The manager records the engine fault.
- B) Correct the recorded name by hand in this branch.

Recommended: A. A hand edit could make the record disagree with the run's status log.

---
_Generated by [Claude Code](https://claude.ai/code)_

## Issue comment — posted 2026-12-29T21:23:04.000Z

## Cloud build handed to the owner's computer

**Pushed:** `feat/1318-protect-github-token` at `22f18d45fef93e57e3f51f564d8456cefbad8d48`, on 29 December 2026 at 21:22 UTC. GitHub shows the same SHA as the cloud clone. `dev` is unchanged at `703c1a6c3`.

**Checks at the push:** the short checks only, as the owner allowed in [Q9 A](https://github.com/cbartens/bkit/issues/1318#issuecomment-8188232029). The hook printed "trial branch", and `bkit:gate:min` passed: format, prose, slop and 359 tests in 3 files. The full checks did not run at this push.

**Still to do on the owner's computer:**

- **Revert before landing:** commit `22f18d45f`, which adds the four trial lines to `.husky/pre-push` and nothing else.
- **Full test run:** the build resumes there. In the cloud, Step 12 stays red with 4 failed integration tests, which the diagnosis puts down to the cloud machine and two test helpers. They belong to [#1399 — Get a code push through the full checks from every cloud host](https://github.com/cbartens/bkit/issues/1399).
- **Not run in the cloud:** Step 14, the build summary (Step 15) and Step 16. The workflow is still open, and there is no pull request.
- **Checks skipped at the push because the cloud lacks the tool or the sign-in:** the workflow lint (`actionlint` is missing), the pull request conflict check and the `docs/capabilities.md` check (`gh pr list` is blocked). The hook noted that 4 source files changed since `docs/capabilities.md` was last updated.

**For the trial, [#1293](https://github.com/cbartens/bkit/issues/1293):** the guard refused the first push once, as expected, and the identical retry went through.

The cloud session starts nothing more on this branch.

---
_Generated by [Claude Code](https://claude.ai/code)_

## Plan — docs/plans/202612/1318-protect-github-token-plan.md — last committed 2026-12-29T13:57:19.000Z

# Protect the GitHub token in the Antigravity setup advice Implementation Plan

## Context

Issue [#1318](https://github.com/cbartens/bkit/issues/1318): the `tracker-setup-github` advisory's Antigravity route says to run `agy mcp add`, which writes the GitHub token in plain text to `~/.gemini/config/mcp_config.json`, with no `chmod 600` and no `${BKIT_GH_TOKEN:?}` guard.
`.bkit/core/.bkit/providers.md` § MCP config asymmetry — GitHub tracker already gives the safe steps (the issue cites `:637-645`; on this branch they sit at `:678-689`).

## Narrative

When GitHub tracker setup is missing, `bkit check` prints a `tracker-setup-github` advisory (`.bkit/core/engine/checks/after/github.ts:104`). Its Antigravity route tells the user to run `agy mcp add`, which writes the GitHub token in plain text to `~/.gemini/config/mcp_config.json`. The advice has no `chmod 600` step, so the file keeps the default permissions, and no `${BKIT_GH_TOKEN:?}` guard, so an empty variable silently writes an empty `Bearer` header.

`.bkit/core/.bkit/providers.md` (`:637-645`) already gives the safe steps; the advisory does not carry them.

## Success Criteria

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
| Test description | Type | Target file | Task |
| --- | --- | --- | --- |
| `buildTrackerSetupAdvisory > tracker-setup-github action gives the Antigravity token-safety steps inline` | unit | `.bkit/core/engine/checks/after/github.test.ts` | 1 |

## Out of Scope

None

## Breaking Changes & Naming Review

None

**Sensitive-file changes:** `.bkit/core/engine/checks/after/github.ts` (and its built copy `dist/checks/after/github.js`): the Antigravity part of the `tracker-setup-github` advice names the Marketplace plugin sign-in first, then `agy mcp add` with `${BKIT_GH_TOKEN:?}`, then `chmod 600 ~/.gemini/config/mcp_config.json`, and says that the file holds the token in plain text. Advice text only.

## Open Questions & Assumptions

- None.
- **Assumption [check this first]:** the advisory `action` is one string that every host's user reads, so "Host is not Antigravity → Advisory text unchanged" means the wording about the other hosts stays byte-for-byte and only the Antigravity clause changes. If it means a non-Antigravity install must not see the new clause, the action needs a host condition that this plan does not add.

## Alternative Approaches & Recommendations

- **Smallest approach (taken):** rewrite only the Antigravity clause at the end of the existing `action` string, using the steps `providers.md` already gives. It leaves out a host-conditional action, and the `argv` exposure and token rotation notes in `providers.md`. It gives up brevity: users of every host read the longer clause. Deciding step: `Decision order` 6 (fewest moving parts once built).
  - How it was found (suggestion, verbatim): "Out-of-goal build challenge finding during [#1041 — Host-neutral install and checks sit in the Claude and Cursor parts](https://github.com/cbartens/bkit/issues/1041); raised again by the 202612 deferrals audit."
  - Owner choice (suggestion, verbatim): "Answered: Q2 A Accept (with the protected edit in the correction below), by owner, 2026-12-29 12:56 UTC. Q3 A Push the branch only, by owner, 2026-12-29 12:55 UTC"
  - Owner choice Q2 A as corrected (suggestion, verbatim): "**Accept, and approve this one protected edit.** In `.bkit/core/engine/checks/after/github.ts`, the setup advice for Antigravity names the plugin sign-in first, then `agy mcp add` with `${BKIT_GH_TOKEN:?}`, then `chmod 600 ~/.gemini/config/mcp_config.json`. The built copy in `dist/` changes with it. It is advice text only. No check gets looser, and the advice for the other hosts stays the same."
- **Point to `providers.md` instead of giving the steps inline (rejected):** the issue asks for the steps inline. Deciding step: `Decision order` 1.
- **Separate proposal, not in this plan:** the `gh-mcp` setup tip in `.bkit/core/engine/checks/tips/catalogue.ts` (`:398-400`) also names `agy mcp add` without the safe steps. It is outside this issue's scope (`Scope discipline`); goal `Quality code out`.

## Documentation Consultation

<!-- prettier-ignore -->
| Topic | Recommended path | Applies | Source used (path and section) | Coverage | Gap and action |
| --- | --- | --- | --- | --- | --- |
| Architecture | `docs/architecture.md` | yes | `docs/architecture.md`, engine and `dist/` rows | covered | None |
| Technology | `docs/technology.md` | yes | `docs/technology.md` § Stack, Build & Output, Conventions | covered | None |
| Security | `docs/security.md` | yes | `docs/security.md` § Trust boundaries, § Secrets | partial | No rule on the permissions of a user's MCP config file. Use `.bkit/core/.bkit/providers.md` § MCP config asymmetry — GitHub tracker. No doc change. |
| Testing | `docs/testing.md` | yes | `docs/testing.md` § Stack, § Which tier does a behaviour need?, § Test first | covered | None |
| Host differences | `.bkit/core/.bkit/providers.md` | yes | § MCP config asymmetry — GitHub tracker (`:674-689`) | covered | Already gives the safe steps, so no doc change. |
| Earlier decisions | `docs/decisions.jsonl` | yes | key `1041-tracker-setup-github-action-names-every-host` | covered | Keep every host's MCP config file named in the action. |
| Data schema | `docs/data-schema.md` | no — no database | none | none | None |
| Design | `docs/design.md` | no — no UI | none | none | None |
| Observability | `docs/observability.md` | no — no logging change | none | none | None |
| Deployments | `docs/deployments.md` | no — no release or CI change | none | none | None |
| Noise | `docs/noise.md` | no — no signal change | none | none | None |
| Setup | `docs/setup.md` | no — no local setup change | none | none | None |

## Reuse Inventory

<!-- prettier-ignore -->
| Capability | File | Search performed | Existing candidates | Decision | Justification |
| --- | --- | --- | --- | --- | --- |
| Antigravity token-safety steps in the `tracker-setup-github` advisory | `.bkit/core/engine/checks/after/github.ts` | `grep -rIl 'agy mcp add'`, `grep -rIl 'tracker-setup-github'`, `grep -n 'agy' docs/capabilities.md`; built-in: POSIX `${VAR:?}` parameter expansion; current practice: the steps in `.bkit/core/.bkit/providers.md` | `buildTrackerSetupAdvisory` — names `agy mcp add`, lacks the sign-in preference, guard, `chmod 600` and plain-text note; `providers.md` — has the steps, the advisory does not carry them | EXTEND | Rewrite the Antigravity clause of the existing `action` string. |

## Agent Execution Runbook

<!-- bkit:group 1 start -->

### TASK GROUP 1: Antigravity token-safety advice

<!-- bkit:task 1 start -->

- [x] **TASK 1:** Inline the safe Antigravity steps in the advisory
  - **UPDATE:** `buildTrackerSetupAdvisory` in `.bkit/core/engine/checks/after/github.ts`: the Antigravity clause of the `tracker-setup-github` `action` gives the token-safety steps inline
  - **UPDATE:** `.bkit/core/engine/checks/after/github.test.ts`: the planned test, inside `describe("buildTrackerSetupAdvisory")`
  - **UPDATE:** `dist/checks/after/github.js`: rebuilt by `pnpm build`, never hand-edited
  - **READ:** `.bkit/core/.bkit/providers.md`: `:678-689`, the safe steps and the exact `agy mcp add` command
  - **READ:** `docs/security.md`: § Trust boundaries and § Secrets
  - **READ:** `docs/testing.md`: § Test first
  - **DONE WHEN:** the Antigravity clause names the Marketplace plugin sign-in first (where offered); else the `agy mcp add` command of `providers.md` (both `--header` values, `github`, the URL) with the `Authorization` header in double quotes holding `${BKIT_GH_TOKEN:?}`; then `chmod 600 ~/.gemini/config/mcp_config.json`; and says that file holds the token in plain text. The action wording before the Antigravity clause and the other three advisories are unchanged. The planned test and `tracker-setup-github action names every host's MCP config` pass, and `dist/checks/after/github.js` carries the same text.
  - **TEST FIRST:**
    - `.bkit/core/engine/checks/after/github.test.ts` `buildTrackerSetupAdvisory > tracker-setup-github action gives the Antigravity token-safety steps inline` fails on the action text lacking "chmod 600" and the "BKIT_GH_TOKEN:?" guard

<!-- bkit:task 1 end -->

<!-- bkit:group 1 end -->
