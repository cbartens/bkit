## Session Prompt — this run's, newer than everything below

Background (from the session that started this one):
bkit's v6.4 milestone is managed by one manager session (parent issue #1094, mode: until ship, at most three parallel runs, no pushes without the owner). The #883 design was started on 9 Dec by a Codex worker whose chat was later archived, so its final interview question (accept the draft acceptance scenario?) was never seen and the run has sat at owner-pause since. The owner asked today (13 Dec) to restart it in a fresh worker. #883 is size L; the owner approved designing it on 9 Dec. Workers run on Opus 5.5 at medium effort. The manager answers routine worker pauses; scope, owner sign-offs and safety blocks go to the owner in this chat.

Task:
Run `/bkit-design` for #883 — Validate findings and make review converge (https://github.com/cbartens/bkit/issues/883). Read `.agents/rules.md` first and follow every rule in it.

**Resume, don't start over:**
- A design run for this issue started on 2026-12-09 and is paused. Its worktree is `.worktrees/883-validate-findings-make` on branch `feat/883-validate-findings-make`, and its status file is `docs/plans/202612/logs/883-validate-findings-make/status.jsonl`.
- That run's lock has been idle far longer than 30 minutes, so the workflow's own lock step reclaims it.
- The worktree has uncommitted lines in `.bkit/friction.jsonl` and the status file. They are that run's own rows: keep them, and never revert them.
- The last row is `owner-pause` with `reason: draft`. The interview reached Step 3 sub-step 4, the draft acceptance scenario turn. The owner never saw that question, because the chat that asked it was archived.
- No `design-grill-*.md` file exists, so draft the scenario again from `design-input-1.md` and the issue's comments.
- The owner's answers so far are in the issue comments. They are settled; ask none of them again:
  - the 9 Dec owner decision: design the common findings contract and bounded re-review, and keep the two-round build challenge limit;
  - the 9 Dec 06:06Z owner decision on uncertain High or Critical findings.
- So the next owner turn should be the draft acceptance scenario turn, plus any genuinely open question it infers.

**Owner questions:** ask them in this chat, in plain English, per the workflow's question format. Only the owner's own words in this chat count as his answer. Never record an answer for him.

**Limits:**
- Design only. Stay within the design phase.
- Commit on the issue branch as the workflow says.
- Stop before Close Workflow's `bkit branches land`. The manager lands the design on local `dev` by hand.
- NEVER push, open a PR, touch `main`, or edit `.github/workflows/*`.
- Never name bkit consumers in any tracked file, commit or tracker text. Never print secret values.
- Subagents do not commit. A failing step pauses before any Failure Path.

**Reporting to the manager:** on each owner question, stop, failure or phase end, send one SendMessage to the manager session `local_30a89884-4cc3-48ae-814b-6c5c3716c320`. Start it `Design 883:` and include the commit SHA and the next action.

## Issue description — oldest

### Problem

Several source reviews propose independent finding validation, lower review noise and fewer fix/re-review cycles. bkit already has separate challenge lenses and engine parsing/merging/routing; duplicating each upstream proposal would create competing finding contracts.

The build challenge step widening a build past its issue is handled in its own child, [#1177 — Build challenge: judge each finding against the plan's goal](https://github.com/cbartens/bkit/issues/1177). The evidence is in this issue's dated comment of 5 December 2026.

### Outcome

One umbrella for **validated findings and bounded review convergence**: a shared contract for evidence, confidence, disposition, remediation and re-review, measured against real defects and clean controls.

### Linked work

- [Build challenge: judge each finding against the plan's goal #1177](https://github.com/cbartens/bkit/issues/1177) — child: the challenge reviewers judge each finding against the plan's goal, and out-of-goal findings leave the build. The shared contract here must keep its in-goal / out-of-goal mark.
- [Review and adopt Cloudflare Security Audit patterns #865](https://github.com/cbartens/bkit/issues/865) — independent disproof/validation and coverage accounting.
- [Review and adopt BMAD-METHOD patterns #561](https://github.com/cbartens/bkit/issues/561) — validate findings and retain reasons for dismissals.
- [Review and adopt Claude team patterns #718](https://github.com/cbartens/bkit/issues/718) — review precision, incident-based evaluation and convergent re-review.
- [Review findings: add a confidence level next to severity #785](https://github.com/cbartens/bkit/issues/785) — existing concrete confidence-field work. Keep severity distinct from confidence; settle its open choices within this shared design.
- [Review and adopt Affaan agentic patterns #230](https://github.com/cbartens/bkit/issues/230) — related refuter ideas; avoid a second implementation.
- [Behavioural regression evaluation and measurement #43](https://github.com/cbartens/bkit/issues/43) — behavioural evaluation and measurement.
- [Ship deferred sweep: keep, slim, or drop after build verify? #840](https://github.com/cbartens/bkit/issues/840) — separate ship-sweep scope decision; coordinate changed-code boundaries without deciding its options here.
- [Optional frontend quality: import and extend the design audit #882](https://github.com/cbartens/bkit/issues/882) — visual audit already needs independent missed/false-finding review; share terminology where useful without making its import wait for a new general engine.
- [Feature: Coordinate milestone workstreams with /bkit-manage #260](https://github.com/cbartens/bkit/issues/260) — the manager is the second check on a build that grows past its plan; its watch rule is recorded there.

### Success criteria

- [ ] Inventory current challenge, audit and review contracts and the linked proposals; record adopted, already-covered and rejected parts, with one owner for shared changes.
- [ ] Define stable finding identity, severity, evidence/confidence, coverage and disposition. Confirmed, rejected-with-reason and needs-validation must remain distinguishable; preserve evidence and unresolved high-impact findings through merges and reruns.
- [ ] Define an independent validation attempt before unnecessary remediation, including what can be deterministically reproduced and what remains uncertain. Integrate the confidence-field work with parser/legacy-report compatibility rather than duplicate it.
- [ ] Bound review cycles and recognise previously considered findings. Re-review changed code plus unresolved findings; explicitly widen coverage when changes invalidate prior evidence. Budget exhaustion or missing evidence must not become a clean verdict.
- [ ] Evaluate on known bugs, seeded misses and clean/intentional controls. Report retained bug detection, false positives, missed findings, cycles-to-pass and token/time cost; claim improvement only from comparable evidence.

### Constraints and non-goals

Keep reviewer independence and existing owner authority. Do not dismiss critical uncertainty by majority vote, conflate confidence with severity, or weaken safeguards merely to reduce cycles. No wholesale upstream framework, universal extra reviewer or automatic merge approval. Closed-world confidence scores are not proof.

The build challenge's goal check is out of scope here; it lives in #1177.

### Decisions already made

This is the shared implementation coordination issue requested on 8 November 2026. A scan of all 137 currently open issues and related historical work found no existing umbrella for this combined outcome; the confidence issue is a narrower deliverable. Source reviews retain their existing parents and are linked here. Parent: [Area: Workflow reviews, gates and checks #1082](https://github.com/cbartens/bkit/issues/1082).

No open hard blocker is established: evaluation evidence is an acceptance requirement, but design and prototyping can proceed alongside the evaluation umbrella.

The build challenge round limit `bkit.workflows.build.challenge.maxAttempts` stays at 2 (owner, 6 December 2026).

### Open questions

What is the smallest common contract across build, plan/design and audit findings? Which validation checks can the engine perform? What budget and escalation rules fit each workflow? How is late-change invalidation represented?

### Tracking

v6.3; Ready; task; next:design. Priority High. Size L for the shared contract, workflow/engine integration and measured validation. Whether this part stays in v6.3 or moves to v6.4 is an open owner decision on [#1077 — Manage: v6.3 milestone](https://github.com/cbartens/bkit/issues/1077).

## Issue comment — posted 2026-11-15T03:48:31.000Z

### Additional security-review references — 15 November 2026

Consolidating the [security-tools comment on Best practice ideas #754](https://github.com/cbartens/bkit/issues/754#issuecomment-6876438457) into this existing implementation umbrella:

- [Cloudflare Security Audit](https://github.com/cloudflare/security-audit-skill): independent validation, coverage and explicit unresolved evidence. Its source review remains [Review and adopt Cloudflare Security Audit patterns #865](https://github.com/cbartens/bkit/issues/865).
- [Anthropic Claude Code Security Review](https://github.com/anthropics/claude-code-security-review): compare its change-focused security review and false-positive filtering against the current challenge/re-review flow. Coordinate with [Review and adopt Claude team patterns #718](https://github.com/cbartens/bkit/issues/718) rather than add a parallel review system.
- [Evaluate optional Semgrep checks for consumer projects #956](https://github.com/cbartens/bkit/issues/956): the newly approved review should measure useful additional source-code findings and feed any proposed results into this shared evidence/disposition contract.

Compare confirmed defect detection, false positives, unresolved findings, repeated review cycles and added cost. Preserve the existing scope and owner decisions; these sources do not mandate installation or an extra reviewer. Related issues coordinate work and are not hard blockers. No scanner or review benchmark was run in this tracker update.

## Issue comment — posted 2026-11-24T07:39:29.000Z

2026-11-24 · Tracker organisation

Filed [#883 — Validate findings and make review converge](https://github.com/cbartens/bkit/issues/883) as a **Task** under [#1082 — Area: Independent review, verification and recovery](https://github.com/cbartens/bkit/issues/1082) in [Future Releases](https://github.com/cbartens/bkit/milestone/17).

Former parent: [#754](https://github.com/cbartens/bkit/issues/754).

Status: Ready · Priority: Low · Size: L.

Filing guide: [#1080 — How to organise work in the tracker](https://github.com/cbartens/bkit/issues/1080).

<!-- tracker-organisation-1080-20261124 -->

## Issue comment — posted 2026-12-05T04:11:37.000Z

## 5 December 2026 — scope drift from the build challenge step: decision and evidence

**Decision (owner, 5 December 2026).** This issue is the home for the problem "the build challenge step widens a build past its issue". It moves from Future Releases to v6.4. No new issue is opened for it. The issue description now carries the problem, one new success criterion and four new open questions.

**Recommendation, not decided:** Priority is still Low on the board. The evidence below argues for raising it; that choice is the owner's.

### What set this off

[#1143 — Guard: refuse once instead of asking; manager reviews retries](https://github.com/cbartens/bkit/issues/1143) was planned as 22 tasks to stop accidents: a shell guard that refuses a risky command once instead of asking. Two challenge rounds added 42 tasks. Most of them defend against an agent that deliberately tries to get past the guard, which the issue never asked for, and one chain of them moved guard settings into `package.json` and then needed more tasks to protect that new place. The owner stopped it at the eleventh decision pause.

### How the step produces this

<!-- prettier-ignore -->
| Cause | Where |
| --- | --- |
| The two reviewers read the diff. They are not given the issue's goal or non-goals, so they cannot tell "missing" from "never wanted". | `.bkit/core/prompts/bkit-build-challenge-1.md`, `.bkit/core/prompts/bkit-build-challenge-2.md` |
| The security reviewer is told to explore every surface "as an attacker would". On a change that is itself a safety guard, every limit of the guard reads as a hole. | `.bkit/core/prompts/bkit-build-challenge-2.md` step 6 |
| Every finding becomes a task, `LOW` included. | both prompts, step 7 |
| Only a finding marked `architectural` pauses for the owner. A `mechanical` one is merged into the plan and built with no pause. | `/bkit-build` Step 11 |
| The second round reviews the code the first round added, so new code brings new findings. | `bkit.workflows.build.challenge.maxAttempts` = 2 |

### How often it has happened

Counted over the plans on `dev` from 27 October to 5 December 2026. Plans and logs from May to September 2026 were deleted earlier and are not counted.

<!-- prettier-ignore -->
| Measure | Count |
| --- | --- |
| Plans with challenge-added tasks, besides #1143 | 76 |
| Tasks planned in those plans | 523 |
| Tasks the challenge step added | 399 |
| Plans where the added tasks are more than a third of the plan | 47 |
| Added in round 1 / round 2 | 266 / 133 |
| Round 3 | never |
| Challenge decision pauses in those plans / answers given | 42 / 50 (43 Fix now, 7 Accept) |

The 399 comes from reading each plan's task blocks. A second, cruder count by task-group heading gives 397 across the same 76 plans, so treat the figure as "about 400".

The 48 plans with the largest growth were read task by task (333 added tasks):

<!-- prettier-ignore -->
| Kind of added task | Count |
| --- | --- |
| A real defect in what the build made | 271 |
| Hardening against a threat the issue does not name | 61 |
| A new surface | 1 (accepted, not built) |

- Most of what the step finds is real. The step is worth keeping.
- The out-of-goal tasks come mostly from the security reviewer: 33 of the 61, against 6 from the bugs reviewer; 22 could not be attributed.
- Round 2 holds a third of all added tasks and nearly half of the out-of-goal ones.
- 399 tasks went in on 50 owner answers. Most added work never reached the owner.

### Earlier drift that may need undoing

None of this is undone. Each row needs the owner's decision. Line numbers are as of 5 December 2026.

<!-- prettier-ignore -->
| Issue | What was added | Where |
| --- | --- | --- |
| [#1052 — Helper timers and build gates fail under machine load](https://github.com/cbartens/bkit/issues/1052) | Refusals of planted symbolic links at about 43 places. The `EISDIR` and FIFO fixes from the same round are real defects and stay. | `.bkit/core/engine/commands/workflow/junit.ts:117-300`, `tests-base.ts:366-451`, `tests.ts:319` |
| [#1042 — Ship's PR fallback lands a record when its branch is left on origin](https://github.com/cbartens/bkit/issues/1042) | Path, symbolic-link and deletion refusals in `leftoverRefusal`. The fork filter stays. | `.bkit/core/engine/commands/workflow/workflows.ts:1729-1821` |
| [#1120 — Add bkit antigravity GUI launcher and document MCP config path](https://github.com/cbartens/bkit/issues/1120) | Blocklists of environment variables. One task changed how the documented `BKIT_ANTIGRAVITY_BIN` variable is handled, which is shipped behaviour. | `.bkit/core/engine/commands/launch.ts:30-78` |
| [#1104 — Ship conflict failure writes no handover: marker file never exists](https://github.com/cbartens/bkit/issues/1104) | `resolveSentinelPath` and the matching step text. | `.bkit/core/engine/commands/workflow/branches.ts:2486-2545`, `.bkit/core/prompts/bkit-ship-conflict-resolve.md` Step 11 |
| [#1006 — Make shell hooks own the deny, ask and secret rules](https://github.com/cbartens/bkit/issues/1006) | Parsers for respelled commands: `env -S` / `--split-string` and ANSI-C quoting. | `.bkit/core/hooks/guardrails-cmd.js:85`, `:313-353`; `.bkit/core/hooks/shell-lex.js:77-129` |

Not yet judged either way: `isTrustedRulesStateDir` from [#947 — After compaction, agents skip re-reading the rules file](https://github.com/cbartens/bkit/issues/947); the sanitisers from [#1123 — Align MCP tool templates and host configs across all four hosts](https://github.com/cbartens/bkit/issues/1123); three tasks from [#1002 — Build: one planned-test lock instead of four mechanisms](https://github.com/cbartens/bkit/issues/1002); two tasks from [#914 — Build: test lock fires late across groups, BLOCKED escape unread](https://github.com/cbartens/bkit/issues/914); the tooling-key scrub in `.husky/pre-push` from [#922 — Pre-push: load direnv itself; block in seconds if untrusted](https://github.com/cbartens/bkit/issues/922), which is also a shipped template.

Checked and worth keeping: `scrubSecrets` from [#958 — Feature: Let agents write their records and the engine verify them](https://github.com/cbartens/bkit/issues/958); the fork filter from [#923 — Pre-push: block in seconds when the PR conflicts](https://github.com/cbartens/bkit/issues/923); the fences against instructions hidden in fetched text; the bounds on input size and on slow regular expressions.

### Rule ideas for the design

1. Give both reviewers the issue's goal and non-goals.
2. A security finding whose attacker the issue does not name pauses for the owner, unless it fixes a crash or data loss that can happen by accident.
3. On an issue about accidents or correctness, treat these phrases in a finding as a sign it is out of goal: "untrusted branch", "anyone who can push", "planted symlink", "local attacker", "respelled command".
4. Cap what one round may add to a plan; past the cap, pause.
5. Decide whether round 2 stays.

The manager's side of this, a rule to stop a build that grows past its plan, is recorded on [#260 — Feature: Coordinate milestone workstreams with /bkit-manage](https://github.com/cbartens/bkit/issues/260): https://github.com/cbartens/bkit/issues/260#issuecomment-7431602544

## Issue comment — posted 2026-12-05T04:49:44.000Z

Related to https://github.com/cbartens/bkit/issues/885

## Issue comment — posted 2026-12-05T07:17:00.000Z

## 5 December 2026 — the same drift in the other builds of the v6.3 manage run

**Question checked:** did builds other than [#1143 — Guard: refuse once instead of asking; manager reviews retries](https://github.com/cbartens/bkit/issues/1143) drift the same way during [#1077 — Manage: v6.3 milestone](https://github.com/cbartens/bkit/issues/1077)?

**Answer:** yes, in kind, but none in degree. No other build moved settings to a new home or added a new settings surface. Eleven builds took in tasks that defend against someone deliberately getting past a check, which their issues never asked for.

### Counts

Scope: the 45 v6.3 issues closed from 24 November to 5 December 2026. 27 of them have a plan on `dev`; #1143 is left out of the figures below.

<!-- prettier-ignore -->
| Measure | Count |
| --- | --- |
| Plans read | 26 |
| Tasks planned | 113 |
| Tasks the challenge step added | 149, in 23 of the 26 plans |
| Added tasks that defend against a deliberate bypass or a named attacker | 31, in 11 plans |
| Borderline: text that fakes an owner approval | 6, in 3 plans |
| Fixes needed only because such a task was built first | 4 |

The 31 are judged from each task's title in the plan, not from the code. Whether each one is still in the code today was not checked. Nothing is undone.

### Per issue

<!-- prettier-ignore -->
| Issue | Planned / added | Out-of-goal tasks | What they defend against |
| --- | --- | --- | --- |
| [#1006 — Make shell hooks own the deny, ask and secret rules](https://github.com/cbartens/bkit/issues/1006) | 6 / 16 | 10, 11, 19, 20, 22, 23 | Respelled commands: `/usr/bin/env`, `bash -c` with `$VAR`, `env -S`, `${...}`, ANSI-C quoting. The closest relative of #1143: each round closed the spellings it found, and the next round found more. |
| [#1052 — Helper timers and build gates fail under machine load](https://github.com/cbartens/bkit/issues/1052) | 0 / 14 | 6, 11, 12, 13, 15, 17 | Planted symbolic links from an "untrusted branch". |
| [#1120 — Add bkit antigravity GUI launcher and document MCP config path](https://github.com/cbartens/bkit/issues/1120) | 3 / 4 | 4, 6, 7 | A hostile `.bkit/.env` hijacking the launched program. |
| [#1123 — Align MCP tool templates and host configs across all four hosts](https://github.com/cbartens/bkit/issues/1123) | 8 / 8 | 11, 12, 15 | Folder and server names that inject Markdown, control characters or text-direction characters; symbolic links out of the repo. |
| [#1062 — A code step can re-record its own rewritten test with bkit tests red](https://github.com/cbartens/bkit/issues/1062) | 1 / 7 | 2, 6, 7 | A code step forging status rows to reopen the test lock. New: not on the earlier list. |
| [#1002 — Build: one planned-test lock instead of four mechanisms](https://github.com/cbartens/bkit/issues/1002) | 5 / 18 | 11, 12, 19 | A code step planting a decision file or raising a setting to approve its own test change. |
| [#1104 — Ship conflict failure writes no handover: marker file never exists](https://github.com/cbartens/bkit/issues/1104) | 2 / 8 | 7, 10 | A symbolic link at the marker file's path. Tasks 8 and 9 then fix a crash and a false refusal that the new path check caused. |
| [#947 — After compaction, agents skip re-reading the rules file](https://github.com/cbartens/bkit/issues/947) | 5 / 9 | 9, 12 | A "local attacker" planting a link in `/tmp`; crafted ledger rows. Task 13 then fixes Windows, which the new folder check broke. |
| [#1117 — Retire stale Antigravity hook drivers and PreToolUse rules entry](https://github.com/cbartens/bkit/issues/1117) | 3 / 3 | 4 | A crafted `__proto__` key in a hooks file. New. |
| [#1019 — Git rules and the shell guard disagree: Codex, push, reset, stash](https://github.com/cbartens/bkit/issues/1019) | 8 / 3 | 14 | `git --attr-source` as a respelling. New. |
| [#1036 — A build resume commits the failed run's record, not its refused edits](https://github.com/cbartens/bkit/issues/1036) | 2 / 9 | 11 | A worktree folder replaced by a symbolic link. New. |

Borderline, not counted above: tasks 21 and 27 of [#1079 — Feature: Ship an opt-in tracker guide and align area docs and forms](https://github.com/cbartens/bkit/issues/1079) (a stranger's issue text claiming owner approval), tasks 5, 10 and 11 of [#1151 — Rules: say what to do in a workflow when a rule asks a person](https://github.com/cbartens/bkit/issues/1151) and task 23 of #1002. They guard against instructions hidden in text an agent reads, which the earlier comment judged worth keeping.

This settles, from titles, three rows the earlier comment left as "not yet judged": #947, #1123 and #1002.

### What it adds to the picture

- The other 26 plans together took in about as many out-of-goal tasks (31) as #1143 did alone.
- Outside #1143 the share is about one added task in five. The rest are real defects in what the build made.
- The hardening has a follow-on cost: at least four later tasks only repair breakage the hardening introduced.

## Issue comment — posted 2026-12-05T07:29:47.000Z

## Proposed cut list: v6.3 hardening that defends against deliberate bypass (5 December 2026)

**Status: proposal. Nothing has been cut.** Which cuts get built is the owner's decision.

This follows the earlier comment of today that counted 31 challenge-added tasks in 11 builds which defend against someone deliberately getting past a guard, or against an attacker the issue never named. That count was made from task titles. For this list, each of the 31 was read against the code on `dev` at `26183973b` by four read-only subagents, and I spot-checked their file and line references. No test was run and no cut was tried, so the line counts are read from the files, not measured.

### The short answer

Reading the code changed the picture. Of the 31 tasks picked by title:

<!-- prettier-ignore -->
| Result | Count | Meaning |
| --- | --- | --- |
| Cut | 16 | The code only stops a deliberate bypass or an unnamed attacker. |
| Split | 9 | Part of it catches an ordinary mistake or a crash and stays; the rest goes. |
| Keep | 5 | The title was misleading: it catches an ordinary mistake. |
| Owner call | 1 | A real trade-off. |

Three things matter more than the count:

- **Some of this hardening breaks honest setups today, silently.** Those are the first cuts, ahead of the large ones.
- **About 850 production lines and between 2,000 and 2,900 test lines** would go if every cut and split is built.
- **A handful of the 31 are one-line changes.** Removing them buys nothing, so the list leaves them alone.

### Wave 1: cuts that hurt honest users today

<!-- prettier-ignore -->
| Issue and task | What it does today | Why cut | Where | Size (code / tests) |
| --- | --- | --- | --- | --- |
| [#1120 — Add bkit antigravity GUI launcher and document MCP config path](https://github.com/cbartens/bkit/issues/1120), task 7 | `bkit cursor`, `bkit opencode` and `bkit antigravity` drop proxy and certificate variables (`HTTPS_PROXY`, `NODE_EXTRA_CA_CERTS`, `SSL_CERT_FILE` and six more) found in `.bkit/.env`. | A company proxy or certificate bundle kept in `.bkit/.env` is dropped without a word, and the launcher still prints `Launched ... with environment from .bkit/.env`. The file is gitignored (`.gitignore:105`), so it is the user's own file; a "hostile" copy needs someone who can already write files on the machine. | `.bkit/core/engine/commands/launch.ts:54-63` | ~10 / ~50 |
| #1120, task 6 | The same filter drops every `GIT_*`, `NPM_CONFIG_*`, `ELECTRON_*`, `DYLD_*`, `LD_*` key and about 25 named ones (`XDG_CONFIG_HOME`, `PYTHONPATH`, ...). | Same reason: `GIT_AUTHOR_NAME` or `NPM_CONFIG_REGISTRY` in a user's own file vanishes silently. Before this build the launcher had no filter at all. | `launch.ts:29-78` | ~45 / ~150 |
| [#1123 — Align MCP tool templates and host configs across all four hosts](https://github.com/cbartens/bkit/issues/1123), task 12 | Every file the tips check reads is treated as absent when it, or any folder above it inside the repo, is a symbolic link. The helper serves 23 call sites, not only the MCP files: `.agents/rules.md`, `.claude/settings*.json`, `.codex/config.toml`, lint configs, workflow files, hook scripts. | A symlinked `.mcp.json` (dotfile managers do this) or `.agents/rules.md` reads as missing. Nothing tells the user; the "Serena is missing" tip then fires wrongly and the Codex approval check returns nothing. | `.bkit/core/engine/checks/tips/detect.ts:23-70` | ~45 / ~75 |
| [#947 — After compaction, agents skip re-reading the rules file](https://github.com/cbartens/bkit/issues/947), tasks 9 and 13 | Before using its state folder, the rules-advisory hook checks that the folder is not a link, is owned by the user and is not group-writable; it also tightens older folders. | The threat is a "local attacker" planting a link in a shared temp folder. The check already broke Windows once (task 13 exists only to repair that). Keep the 4096-byte read cap, which guards a corrupt state file. | `.bkit/core/hooks/session-rules-advisory.js:39-70`, `:97-117` | ~60 / ~150 |
| [#1052 — Helper timers and build gates fail under machine load](https://github.com/cbartens/bkit/issues/1052), tasks 6, 13, 15, 17 (the symlink part) | `bkit tests run` and `bkit tests base` refuse a `--log`, `--artifact`, `--out` or `--file` path that sits under a symlinked folder inside the checkout. | A consumer who links a logs or evidence folder to another disk gets a refusal on a gate that worked before. Keep the parts that catch accidents: a folder where a file is expected, a file used as a folder, the checkout root as target, a mistyped `--file`. The same walk exists as two near-copies; the trim should leave one. | `.bkit/core/engine/commands/workflow/tests.ts:416-471`, `tests-base.ts:942-1009` | ~60 / up to ~700 |

### Wave 2: large, and only stops a deliberate bypass

<!-- prettier-ignore -->
| Issue and task | What it does today | Why cut | Where | Size (code / tests) |
| --- | --- | --- | --- | --- |
| [#1062 — A code step can re-record its own rewritten test with bkit tests red](https://github.com/cbartens/bkit/issues/1062), task 7 | `bkit steps finish --step=build-plan-tests` is refused once the failing tests are recorded, with checks that `--plan` is the real path, not a link, and inside the logs folder. | A code step calling that command on its own is only ever deliberate. The refusal exits 2, which `bkit-build.md` does not route, so a misjudged refusal fails the whole run. | `.bkit/core/engine/commands/workflow/steps.ts:1407-1584` | ~180 / ~800 |
| #1062, tasks 2 and 9 | `bkit tests red` ignores a tests-step row marked `uncommitted`. | Only a row forged with `--commit=none` reaches it; the workflow never writes one. Task 9 exists only to carry task 2's test. | `tests.ts:1336` | 1 / ~227 |
| #1062, task 6 (the forged-row tests only) | `bkit steps done` refuses the tests step and the code steps. | **Keep the 6-line refusal:** an orchestrator using `steps done` where `steps finish` belongs is an ordinary slip, and it skips the lock. Cut the two integration tests that forge rows. | `steps.ts:2461-2466` stays | 0 / ~300 |
| [#1104 — Ship conflict failure writes no handover: marker file never exists](https://github.com/cbartens/bkit/issues/1104), tasks 7, 8, 9, 10 | Writing the one-byte marker file `.rebase-failed` walks every path segment for links, opens with no-follow flags and checks link counts. The conflict-resolve prompt carries a 14-line shell block for the same purpose. | The path is gitignored (`.gitignore:60`), so a branch cannot ship a link there without a forced add. Tasks 8 and 9 only repair a crash and a false refusal that task 7 introduced. Keep an "inside the repo" check, then a plain `mkdir -p` and write. | `.bkit/core/engine/commands/workflow/branches.ts:2471-2605`, `.bkit/core/prompts/bkit-ship-conflict-resolve.md:123-137` | ~105 / ~225 |
| [#1006 — Make shell hooks own the deny, ask and secret rules](https://github.com/cbartens/bkit/issues/1006), tasks 19, 23 (and takeover 25) | The shell guard understands long wrapper options and unusual `env` forms: `timeout --signal KILL`, `sudo --user root`, `env -iS '...'`, `env --split-string=...`, `env -`, `eval --`. | Agents type the short forms, which worked before this build. Restore the earlier two-line `env -S` lookup; keep the `pnpm`/`npm`/`bun` rows (task 24). | `.bkit/core/hooks/guardrails-cmd.js:67-88`, `:313-348`, `:408` | ~55 / ~48 |
| #1006, task 20 | `${...}` is scanned for nested `$(...)` and quoted `}`. | Catches `echo ${X:-$(git reset --hard)}`, which nobody types by accident. One rare misread comes back: a `}` inside a default value (an `awk '{...}'` there) can hide the next command. | `.bkit/core/hooks/shell-lex.js:230-296` | ~75 / ~17 |
| #1006, task 22 (the decoding part) | `$'...'` quoting is decoded, including `\xHH`, octal and `\c` escapes, and `$"..."`. | **Keep about 10 lines** that read `$'...'` as one quoted word and skip `\'`: agents do type `git commit -m $'don\'t' && git push --force`, and without it the push is hidden. Cut the escape decoding. | `shell-lex.js:60-127`, `:410-421` | ~80 / ~22 |
| [#1002 — Build: one planned-test lock instead of four mechanisms](https://github.com/cbartens/bkit/issues/1002), tasks 19 and 23 | Approvals of old `changedTests` records are read only from committed decision files, and a record written after a decision is not approved. | Nothing writes `changedTests` any more (`steps.ts:805-810` refuses it), so only a forged row or file reaches this code. See owner decision 2, which could remove more. | `tests.ts:933-1018` | ~115 / ~360 |
| #1123, tasks 11 (part), 13 (part), 15 | Plugin folder names and Codex server names are scrubbed of Markdown, terminal escapes and right-to-left override characters before they appear in a tip. | Keep the ~15 lines that strip control characters and quote odd keys: a server name with a quote or backtick really does break the tip text. Cut the bidirectional-character layer and the strict folder allowlist, which silently skips a plugin folder with a space or a leading dot. | `.bkit/core/engine/checks/tips/catalogue.ts:149-181`, `detect.ts:532-534` | ~20 / ~60 |
| #1052, tasks 11 and 16 (the `realpath` comparisons) | Report readers compare resolved paths on top of skipping links. | The `lstat` skip already ignores links and prevents the dangling-link crash; keep it. The extra comparisons add nothing. | `.bkit/core/engine/commands/workflow/junit.ts:119-142`, `:303-319` | ~26 / ~100 |

### Leave alone: too small to be worth a change

<!-- prettier-ignore -->
| Issue and task | What it is | Why leave |
| --- | --- | --- |
| #1006, task 10 (and takeover 17) | `/usr/bin/env` and `/usr/bin/sudo` are recognised as `env` and `sudo` | Two expressions (`guardrails-cmd.js:288`, `:329`), and program names were already treated this way. |
| [#1019 — Git rules and the shell guard disagree: Codex, push, reset, stash](https://github.com/cbartens/bkit/issues/1019), task 14 | `--attr-source` in the list of git options that take a value | One list entry (`guardrails-deny.js:115`), and it is simply correct about git. |
| #1002, task 11 | A recorded blob id must look like a git object id | About 8 lines, reused elsewhere. |
| [#1036 — A build resume commits the failed run's record, not its refused edits](https://github.com/cbartens/bkit/issues/1036), task 11 | One clause refusing a linked worktree folder | One line (`worktrees.ts:2061`). The lines around it catch real accidents (a plain folder or a stray clone at `.worktrees/{FID}`) and stay. |
| [#1117 — Retire stale Antigravity hook drivers and PreToolUse rules entry](https://github.com/cbartens/bkit/issues/1117), task 4 | Own-property writes when merging hook settings | About 25 lines across 8 spots, shared with `deepMergeJson`; harmless. |
| #1052, task 14 | The status lock refuses a link, folder or pipe | 6 lines that cannot be separated from the crash fixes beside them. |

### Keep: the title was misleading, it catches ordinary mistakes

<!-- prettier-ignore -->
| Issue and task | The ordinary case it catches |
| --- | --- |
| #1006, task 11 (and takeover 18) | `bash -c "git push --force origin $BRANCH"`. The repo's own rules tell agents to run loops in `bash -c`, so a double-quoted script with a variable is a normal command. One line. |
| #1006, task 21 | A mistyped glob such as `ls src/[z-a]*` crashed the guard, and the host then let the whole command through. |
| #1006, task 24 | `pnpm --filter @scope/pkg publish`, an everyday monorepo command. |
| #1052, tasks 9, 10, 12 | A checkout reached through a linked path, such as macOS `/tmp` for `/private/tmp`. |
| #1002, task 12 | A code step that edits `bkit.workflows` and a planned test in one go gets takeover tasks sized by its own new limits. An ordering fix. |
| #947, task 12 | Catches a harvest or writer bug that would show re-read rates above 100%. About 15 lines. |
| #1062, tasks 1, 3, 4, 5, 8 | The orchestrator calling `bkit tests red` again after a resume or a wrong route; duplicate rows from a `merge=union` ledger merge. |
| #1120, task 5 | The documented command no longer puts a token in the process arguments. |

One thing to know about #1062: its own issue text says "No build is known to have done this" and that the hole "needs an agent to run an engine verb its prompt never tells it to run". So the issue itself was about a deliberate bypass. Tasks 1, 3, 4, 5 and 8 still earn their place because the same checks catch the orchestrator's own slips, at about 90 lines.

### Decisions only the owner can make

1. **#1120, task 4: may `.bkit/.env` choose the launched program again?** Before this build, `BKIT_CURSOR_BIN` and `BKIT_OPENCODE_BIN` worked from `.bkit/.env`. Now all three are honoured only from the shell, and a user who set one in the file gets the error `binary not found at <default> (default path — set BKIT_X_BIN=... to override)`, which points them back at the thing they already did. `CHANGELOG.md:54` tells people to move it. Options: restore the old behaviour (about 3 lines), or keep it and print a line when such a key is found in the file. I recommend restoring it: it is the user's own gitignored file.
2. **#1002, task 15: what to do with `changedTests` records from runs started before 1 December 2026.** Today about 190 lines decide whether the owner approved each one, and tasks 16, 19, 20, 21, 22 and 23 all build on that. Options: (a) keep it and cut only tasks 19 and 23; (b) treat every such record as unapproved, so the run stops with exit 11 and plans a takeover task, which removes all of tasks 15, 16 and 19 to 23; (c) honour the records as the old engine did. In this repo one finished run holds such a record ([#1042 — Ship's PR fallback lands a record when its branch is left on origin](https://github.com/cbartens/bkit/issues/1042)) and no open run does; other installs are not checked. I recommend (b): it fails in the safe direction and removes the most code.
3. **Whether a kept filter must say what it dropped.** If any part of the `.bkit/.env` filter in `launch.ts` stays, it should print one line per ignored key. Today it drops keys silently.

### What every cut needs besides the deletion

- `pnpm build` and `dist/` in the same commit; cuts in `.bkit/core/hooks/` re-render the five host copies of the guard (and the five ReadGuard copies for `shell-lex.js`).
- Docs in the same change: `docs/testing.md:514` (tasks of #1002), `CHANGELOG.md:15` and `:54` and `.bkit/core/.bkit/providers.md:105` (#1120), the prompt index for the #1104 prompt block.
- A `CHANGELOG.md` line for each behaviour a consumer can see. No migration is needed: nothing on disk changes shape.
- One decision row in `docs/decisions.jsonl` for the principle (guards stop accidents; a deliberate bypass is out of scope), so the next challenge round can be pointed at it.

### Suggested order

Each wave is independent of the others and fits one commit.

1. Wave 1 for #1120, #1123 and #947: small, and they repair honest setups.
2. #1104 tasks 7 to 10: the cleanest cut.
3. #1062 tasks 2, 7, 9 and the trimmed task 6: the largest single saving.
4. #1006 tasks 19, 20, 22, 23: touches every host's guard, so it gets its own commit and a live check on each host.
5. #1052 trims: two near-duplicate helpers merged into one.
6. #1002, after decision 2.

### Not covered

- Five of the six borderline tasks from the earlier comment were not re-read: tasks 21 and 27 of [#1079 — Feature: Ship an opt-in tracker guide and align area docs and forms](https://github.com/cbartens/bkit/issues/1079), and tasks 5, 10 and 11 of [#1151 — Rules: say what to do in a workflow when a rule asks a person](https://github.com/cbartens/bkit/issues/1151). The sixth, #1002 task 23, is in wave 2 above.
- Two places that follow the same pattern but belong to no candidate task were seen and not judged: `tests.ts:3195-3200` (the progress snapshot refuses a link) and the sealed-evidence checks in `tests-base.ts:366-540`, which protect evidence integrity and are a different goal.
- A commit outside any plan task, `330aa7a3e`, fixes a hole that #1006 task 22 opened (`$$'` read as the start of a quote). It is harmless either way.
- Builds before the v6.3 run are not in this list; the earlier comment counts them but does not name tasks.

## Issue comment — posted 2026-12-05T09:11:29.000Z

**The cut list now has its own issue**

The owner decided the cut list above is work to do, not an example. It moved to [#1169 — Cut hardening that only stops deliberate bypass (v6.0 to v6.3)](https://github.com/cbartens/bkit/issues/1169), in milestone v6.3, which goes through `/bkit-plan`. This issue stays the home for changing the challenge step itself, so that the drift stops at the source.

What changed against the list in the comment above:

- The owner's answers are built in: the launcher passes every `.bkit/.env` key again and honours the `BKIT_*_BIN` keys from that file; the tips check reads linked config files; `bkit tests run` and `bkit tests base` accept paths under a linked folder; the forging defences from #1062 are cut; every legacy `changedTests` record counts as unapproved.
- The borderline tasks in #1079 and #1151 stay, as decided.
- The check now reaches back to v6.0. The v6 milestone has no build with review-added tasks (its work landed by hand in the `6.0.0` release commit). The v6.1 and v6.2 milestones have 32 builds that added 166 tasks. 46 of those were read against the code on `dev` at `26183973b`: 18 were already removed by later rewrites, 12 are accident fixes, 10 are too small to touch, and 6 are cut: task 31 of [#860 — Move deterministic bookkeeping and safe recovery into the engine](https://github.com/cbartens/bkit/issues/860), task 14 of [#923 — Pre-push: block in seconds when the PR conflicts](https://github.com/cbartens/bkit/issues/923), part of task 10 of [#842 — Ship fails when the local feature branch differs from GitHub's](https://github.com/cbartens/bkit/issues/842), and tasks 5, 7 and 8 of [#922 — Pre-push: load direnv itself; block in seconds if untrusted](https://github.com/cbartens/bkit/issues/922). So the older builds add about 95 production lines to the cut, against about 850 from v6.3.
- The #922 cut (the pre-push hook unsetting the keys `.bkit/.env` names) reverses decision `922-pre-push-gate-env-unsets-bkit-env-keys`. The owner's rule of 5 December 2026: code that fits the deliberate-bypass pattern goes, whatever was decided before. #1169 names the one accident path that returns with it.

No code, doc or ledger was changed for this; nothing was committed or pushed.

## Issue comment — posted 2026-12-05T09:21:02.000Z

More examples https://github.com/cbartens/bkit/issues/1169

## Issue comment — posted 2026-12-06T00:12:21.000Z

2026-12-06 · Telling the security reviewer who is trusted is part of this issue

Owner decision of 6 December 2026: this piece is built here, not in [#1169 — Cut hardening that only stops deliberate bypass (v6.0 to v6.3)](https://github.com/cbartens/bkit/issues/1169). An earlier version of this comment said it had moved ahead to #1169; that no longer holds, and #1169's description no longer carries it.

**The finding** (A2 of [#1012 — Project goals audit](https://github.com/cbartens/bkit/issues/1012)): the second challenge reviewer is told to "Explore each security vector below on every modified surface, as an attacker would" (`.bkit/core/prompts/bkit-build-challenge-2.md:68`), and nothing in the prompt says who is trusted. Review rounds therefore keep adding guards that only stop an agent working around a check, which the `Agents mean well` goal in `.agents/rules.md` § Project Goals rules out.

**What the audit proposes**, for the design here to settle:

- Two statements in the prompt's security step. First: the threat model is untrusted input (tracker text, diffs, logs, web results, skills) and other local users; the agent running the workflow and the owner's gitignored state are trusted. Second: a finding that needs an agent to get around a check on purpose is not a security finding; at most it is a `LOW` honest-mistake note.
- Point the prompt at `docs/security.md` § Trust boundaries (`:16`). The model is already stated in that doc at `:107-113`, `:142` and `:276`; the § Trust boundaries table itself does not name other local users today. Check that the shipped `docs/security.md` template carries the section.
- The prompt has a word ceiling: make room by cutting words in the same prompt, not by raising the ceiling.

**How it fits this issue:** it sits beside the last success criterion (a finding stays inside the issue's goal) and the open question on whether a security finding whose attacker the issue does not name should pause by default. Naming who is trusted is the smaller, earlier step of the same fix.

**One consequence:** #1169 is in v6.3 and this issue is in v6.4, so #1169's own build is reviewed by the reviewer as it is today and can get its cuts back as security findings. That is recorded under Open Questions on #1169.

#1169 now keeps three guards against an outside party (another local user, a flood of fork pull requests, third-party code the gate runs), which matches the threat model above.

This issue's description is unchanged; this comment carries the addition.

## Issue comment — posted 2026-12-06T03:03:09.000Z

## 2026-12-06 · Owner decisions: v6.3, the round limit stays, and who the reviewer treats as an attacker

Three points from the owner on 6 December 2026. Where they differ from the description or from [the earlier comment of today](https://github.com/cbartens/bkit/issues/883#issuecomment-7448173078), this comment wins.

**1. This issue is in v6.3.** The owner moved the milestone. The description's "Tracking" line still says v6.4.

**2. The round limit stays as it is.** `bkit.workflows.build.challenge.maxAttempts` stays at 2. The other measures (the reviewers get the issue's goal and non-goals, an out-of-goal finding becomes a proposal, a round that adds too much pauses) are tried first. This answers the open question in the description about dropping to 1.

**3. The shipped security reviewer keeps assuming a hostile outsider. The exception is for the bkit repository only.** Owner's direction: a project that uses bkit to build software needs a reviewer that attacks the code "as an attacker would", so that wording ships unchanged. bkit building itself is the special case: the code under review is the set of guards on the agent, so the same wording turns into "an agent trying to get past the guard". Only that repository needs to be told that the agent running under bkit acts in the owner's interest.

This replaces the proposal in the earlier comment to put two trust statements into the shipped prompt.

Not decided yet: where the bkit-only exception is written. Facts that bear on it, read from the source and not tested in a run:

- `bkit-build-challenge-2.md:24` tells the reviewer to read `.agents/rules.md` from `bkit:end` on, to follow the project's `Universal Rules`, and to break ties by `Project Goals`, "which never lower a severity or soften a verdict". So the `Agents mean well` goal, which the reviewer already reads, cannot lower a finding. A project rule can.
- `bkit-build-challenge-2.md:92` tells the reviewer to cross-reference each finding against `docs/security.md`. That file's § Trust boundaries (`:16`) lists what crosses into bkit and does not say that the agent and the owner's own files are trusted.
- Either home needs no change to the shipped prompt for this point.

Outside input stays in scope in the bkit repository as well: tracker text, diffs, logs, web results, skills, another user of the machine, another person's fork. That matches the three guards kept on [#1169 — Cut hardening that only stops deliberate bypass (v6.0 to v6.3)](https://github.com/cbartens/bkit/issues/1169).

## Issue comment — posted 2026-12-06T03:08:41.000Z

## 2026-12-06 · The bkit-only trust exception: a project rule, drafted, not yet applied

This settles the point the previous comment left open ("where the bkit-only exception is written"). The owner asked for a draft on 6 December 2026. Nothing is changed in the repository yet; the rule goes in once the owner approves the wording.

**What we are doing.** The shipped security reviewer stays as it is and keeps attacking the code "as an attacker would". The bkit repository gets one project rule that says who is trusted there. It is the smallest piece of this issue, needs no change to a shipped file, and can be in place before the rest of this issue is designed.

**Where it goes.** `.agents/rules.md`, under `## Project Rules` → `### Universal Rules`, as a new subsection after `#### Repo Authoring` and before `## Project Goals`. That part of the file is below `bkit:end`, so it belongs to this repository and never ships. The heading matches the shipped block's `#### Security & Data`, where the `External input` rule lives.

**Draft.**

```markdown
#### Security & Data

- **Threat model:** The owner, the agent running under bkit and their gitignored local files are trusted. Give a finding the review's lowest severity (`LOW` in a build challenge) when it needs that agent to get around a guard or gate on purpose (a forged record, a planted symbolic link, an edited local file). A finding that an honest mistake also triggers keeps its severity. Outside input (`External input`) and outside parties (another user of the machine, a fork's author, third-party code a gate runs) stay untrusted.
```

**Why a rule and not a goal.** Every one of the 40 prompts reads this part of the file and is told to follow its rules, and to use its goals only to break ties, "which never lower a severity or soften a verdict" (`bkit-build-challenge-2.md:24`). The `Agents mean well` goal is already there and cannot lower a finding. A rule can.

**What happens to such a finding.** In a build challenge a `LOW` finding becomes a row in `docs/deferrals.jsonl`, not a plan task (`bkit-build.md:1146`). So the guard is not built and the finding is still written down, which keeps this issue's constraint that no finding is dropped. The plan and design reviewers have no `LOW` level, which is why the rule says "the review's lowest severity".

**Wording choices, against `.bkit/authoring.md`.**

- The rule says what to do ("Give a finding …") and names no ban.
- It carries no capitals: a wrong rating is a worse result a later step can catch, not one of the five harms.
- The third sentence is the edge a model could miss: without it, "trusted" could be read as "do not review the guards at all".
- The three examples in brackets vary, so the model learns where "on purpose" starts.
- "Their gitignored local files" and not "the files they write": the second wording would cover the code under review.
- It names no issue number or ledger key.

**Not tested.** The prompt and the workflow were read; no review has been run with this rule, so whether the reviewer rates such findings `LOW` in practice is unknown until the first build after it lands.

**Unchanged in this issue:** passing the issue's goal and non-goals to both reviewers, the pause when a round adds too much, and the round limit (stays at 2).

## Issue comment — posted 2026-12-06T03:14:21.000Z

## 2026-12-06 · The bkit-only trust rule is written, not yet committed

The owner approved the draft from the previous comment and asked whether it should link to the `Agents mean well` goal. It now names the goal at its start; the rest is the approved text.

**Final wording**, in `.agents/rules.md` under `## Project Rules` → `### Universal Rules` → `#### Security & Data` (new subsection, before `## Project Goals`):

```markdown
- **Threat model:** Reviews apply `Agents mean well`: the owner, the agent running under bkit and their gitignored local files are trusted. Give a finding the review's lowest severity (`LOW` in a build challenge) when it needs that agent to get around a guard or gate on purpose (a forged record, a planted symbolic link, an edited local file). A finding that an honest mistake also triggers keeps its severity. Outside input (`External input`) and outside parties (another user of the machine, a fork's author, third-party code a gate runs) stay untrusted.
```

**Why the link goes one way.** The rule names the goal, and the goal does not point back. The rule is what a reviewer follows; the goal stays a tie-breaker. A second pointer would be a second place to keep in step.

**Files changed (working tree on `dev`, uncommitted):**

- `.agents/rules.md`: the new subsection and rule.
- `.bkit/instructions.md`: a `### threat-model` entry under `## Project Rules`. That file lists every rule so the wording check can pair each one; without the entry the check reports the rule as unknown.

**Checks run on the final wording:**

- `pnpm exec tsx .bkit/core/engine/tools/instructions.ts` (report only, writes nothing): clean, so no prompt copy changes.
- `prettier --check` on both files: clean.
- `.bkit/core/engine/tools/instructions.test.ts` (Vitest unit tier): 131 of 131 passed.

**Still untested:** no review has run with the rule. The reviewer's prompt says goals "never lower a severity" (`bkit-build-challenge-2.md:24`); the rule gives the instruction itself and names the goal only as its basis, so it should hold, but the first build after it lands is the proof.

## Issue comment — posted 2026-12-06T03:18:50.000Z

## 2026-12-06 · The bkit-only trust rule is committed on `dev`, in its short form

The owner asked for a denser wording and approved this one. It replaces the wording in the two earlier comments of today.

**The rule as committed**, in `.agents/rules.md` under `## Project Rules` → `### Universal Rules` → `#### Security & Data`:

```markdown
- **Threat model:** Under `Agents mean well`, give a finding the review's lowest severity (`LOW` in a build challenge) when it needs the agent running under bkit to get around a guard or gate on purpose (a forged record, a planted symbolic link, an edited local file). A finding that an honest mistake, untrusted input or an outside party also triggers keeps its severity.
```

**What was cut from the longer wording, and why it is safe.** The rule now names the `Agents mean well` goal, so the two sentences that repeated the goal are gone: who is trusted, and that outside input stays in scope. The list of outside parties (another user of the machine, a fork's author, third-party code a gate runs) became "an outside party". The cost of that last cut: a weaker model may not count another user of the same machine as outside.

**Commits on `dev`, not pushed:**

- `dc22c0222` holds the first, longer wording. It is a `package.json` commit from another session that picked up the two rule files while they were uncommitted.
- `d437ec4c5` replaces it with the short wording above, in `.agents/rules.md` and in the `### threat-model` entry of `.bkit/instructions.md`.

**Checks on the committed wording:**

- `pnpm exec tsx .bkit/core/engine/tools/instructions.ts` (report only): clean, so no prompt copy changes.
- `prettier --check` on both files: clean.
- `.bkit/core/engine/tools/instructions.test.ts` (Vitest unit tier): 131 of 131 passed.

**What this does and does not do.** In a build challenge a finding rated `LOW` becomes a row in `docs/deferrals.jsonl`, not a plan task, so the guard is not built and the finding is still written down. The shipped security reviewer is unchanged. No review has run with the rule yet; the first build on `dev` after this commit shows whether the reviewer rates these findings `LOW`.

**Left for this issue's design:** passing the issue's goal and non-goals to both reviewers, turning an out-of-goal finding into a proposal, and the pause when a round adds too much. The round limit stays at 2.

## Issue comment — posted 2026-12-06T03:28:21.000Z

**2026-12-06 — follow-up filed for the second copy of the `Threat model` rule**

The `Threat model` rule added here (commit `d437ec4c5` on `dev`) had to be written twice: once in `.agents/rules.md` and once as a `### threat-model` entry in `.bkit/instructions.md`, because the wording tool reports any bkit-only rule that has no entry there.

The owner asked for that to stop. It is filed as [#1176 — Stop tracking bkit-only rules and agents in instructions.md](https://github.com/cbartens/bkit/issues/1176). Nothing changes for this issue: the rule stays as committed, and the `### threat-model` entry stays until that issue is built.

## Issue comment — posted 2026-12-06T03:35:12.000Z

**Split, 6 December 2026.** The build challenge scope part (old success criterion 6, the second Problem paragraph, its open questions and the "scope check drops no finding" constraint) moved to its own child: [#1177 — Build challenge: judge each finding against the plan's goal](https://github.com/cbartens/bkit/issues/1177), v6.3, `next:plan`, High, M.

**Premise correction.** This issue said the challenge reviewers "read the diff, not the issue's goal or non-goals". That is wrong. `bkit-build.md` hands both reviewers the full plan file, which carries `Context & Goals`, `Narrative`, `Success Criteria` and `Out of Scope`. The real gap is that neither prompt tells them to judge a finding against that goal, and nothing in the engine sorts an in-goal finding from an out-of-goal one, so every finding becomes a task. #1177 is written on that basis.

What stays here is part A: the shared finding format across review steps, confidence, independent validation, bounded re-review and the measured trial. It keeps `next:design`. Whether it stays in v6.3 is an open owner question on [#1077 — Manage: v6.3 milestone](https://github.com/cbartens/bkit/issues/1077).

## Issue comment — posted 2026-12-06T04:24:22.000Z

**Moved to v6.4 (owner, 6 December 2026).**

Part A still needs a design and a measured trial. Part A is the shared finding format across build, plan, design and audit, plus the confidence field and the independent confirmation of findings. So this issue moves out of v6.3 and the release does not wait on it. The board Status goes from Ready to Backlog until the design is settled.

The small part stays in v6.3 as [#1177 — Build challenge: judge each finding against the plan's goal](https://github.com/cbartens/bkit/issues/1177). It is being planned under [#1077 — Manage: v6.3 milestone](https://github.com/cbartens/bkit/issues/1077).

## Issue comment — posted 2026-12-06T22:41:51.000Z

**Finding from the v6.3 run (#1178 build, challenge round 1, 7 December 2026): the challenge merge loses different findings that name the same line.**

`mergeFindings` in `.bkit/core/engine/commands/workflow/challenge.ts:229-242` keeps one finding per `Location`. It keeps the worst severity, and when severities tie, the first one read.

That is right when two reviewers report the same problem. But when they report different problems at the same line, the others disappear: no task and no deferral row. The printed `dropped` count includes only findings at locations a Decision Pause accepted, so it reads 0.

In the #1178 build, three findings named `.bkit/instructions.md:4140`, and two vanished: a `MEDIUM` security finding and a `LOW`. The worker noticed and wrote their deferral rows by hand. The worst finding always survives, so a `HIGH` is never lost behind a `MEDIUM`.

It is recorded as the failure row `challenge-merge-drops-same-location-findings` in `docs/failures.jsonl`, which lands with #1178. It belongs here because this issue is about making findings trustworthy. Not fixed in #1178, because it's outside that issue's goal.

## Issue comment — posted 2026-12-08T00:52:42.000Z

**Related: a stronger fixer for a stuck challenge loop?** (2026-12-08)

[#1192 — Feature: Fix loops raise model or effort when a round does not help](https://github.com/cbartens/bkit/issues/1192) runs round 2 of a fix loop on a stronger model or effort when the loop's trend is `stuck` or `worse`. `build.challenge` is listed there only as a maybe, and the reason belongs to this issue.

The challenge trend counts in-goal findings across rounds (`challenge.ts`). A `stuck` count there often means the reviewers found new things in round 2, not that round 1's fixes failed. A stronger fixer helps with the second case only.

#1192's recommendation: keep the challenge fix group at its normal tier until the challenge trend can tell new findings apart from the same findings coming back. If this issue's convergence work adds that split, #1192 can raise the tier only for findings that came back.

## Issue comment — posted 2026-12-09T00:32:27.000Z

9 December owner decision. The owner approved designing the common findings contract and bounded re-review. Preserve the existing two-round build challenge limit. Independent review will check uncertain high-impact findings and the evaluation controls.

## Issue comment — posted 2026-12-09T06:06:27.000Z

**Owner decision, 9 December 2026.** If an in-scope High or Critical finding is still uncertain after independent checking and the second review round, keep it open. Finish the safe routine checks, then present the finding, their results and the remaining uncertainty to the owner before accepting the build. If a check could cause the suspected harm, pause before running it. A passing routine check does not by itself resolve the finding. The two-round challenge limit still applies.

## Grill decisions — the owner's answers in this run, the newest text

Settled = the human's answer; the design follows it and flags any departure for the human to confirm. Assumed = unconfirmed default; override only with a stated reason. Open = unknown; the design states how it resolves each.

### Settled

- Q1 Scope of this design: design the common findings contract and bounded re-review; keep the two-round build challenge limit (`bkit.workflows.build.challenge.maxAttempts` = 2). Independent review checks uncertain high-impact findings (owner, 9 December 2026, issue comment).
- Q2 Uncertain High or Critical finding: if an in-scope High or Critical finding is still uncertain after independent checking and the second review round, keep it open; finish the safe routine checks, then present the finding, their results and the remaining uncertainty to the owner before accepting the build. If a check could cause the suspected harm, pause before running it. A passing routine check does not by itself resolve the finding. The two-round limit still applies (owner, 9 December 2026 06:06Z, issue comment).
- Q3 Which review steps take the shared format: re-asked as Q8 after the owner questioned including audit and asked about build verify.
- Q4 Which findings get the independent check: re-asked as Q9 after the owner asked whether a new agent is needed and proposed the orchestrator.
- Q5 How the trial is run: no measured trial; implement directly. The issue's evaluation success criterion is dropped by this answer (owner, 13 December 2026), and the design claims no measured improvement.
- Q6 Hand "came back" findings to #1192: A) yes — the re-review's split between new findings and findings that came back is exposed for #1192 (Fix loops raise model or effort when a round does not help).
- Q7 Draft acceptance scenario (first draft): superseded by the revised draft, asked as Q10.
- Q8 Which steps get the shared format: A) build challenge, plan review (with its scope check, `bkit-plan-scope-check`) and design review. Audit, build verify and ship deferred sweep keep their current formats.
- Q9 Who checks an uncertain High or Critical finding: A) the orchestrator; it first tries a test or command that reproduces the problem, then judges from the evidence. No new agent; under `/bkit-manage` the manager receives what stays uncertain.
- Q10 Draft acceptance scenario: A) yes — the revised draft below is the design's starting point.

### Assumed, not confirmed

None.

### Open

None.

### Draft Acceptance Scenario

> **DRAFT only:** reviewed in the design interview. Starting point for the design's Acceptance Scenario, not a fixed contract: the design may change any part, and records each change as a Decisions row.

#### Narrative

Three review steps report findings in one shared format: the build challenge, plan review (with its scope check) and design review. For each finding the next step and the owner see what it is, its severity, how sure the reviewer is, the evidence, and whether it is confirmed, rejected with a reason, or still needs checking. When a serious finding is uncertain, the orchestrator checks it before a fix is built; a re-review looks only at changed code plus open findings, so rounds end, and a check that never ran never counts as a pass.

#### Success Criteria

1. The three steps write findings in the shared format: a stable id, severity, confidence, evidence, status, and the in-goal mark (#1177). Older reports still read correctly.
2. No finding is lost when reports are merged or a review runs again; open High and Critical findings carry over to the next round.
3. The orchestrator checks an uncertain High or Critical finding before a fix is built, using a reproducing test or command first. If the finding is still uncertain after round 2, it goes to the owner with the results (Q2).
4. A re-review covers changed code plus open findings, marks each finding as new or came back (exposed to #1192), and widens again when a change makes earlier evidence wrong. A used-up budget or missing evidence never gives a PASS.

No measured trial (Q5): the design claims no measured improvement.

#### Key Edge Cases

- Reviewers report different problems on the same line (the challenge merge now keys on location, severity and title; an accepted location still drops every finding at that location).
- A fixed finding is raised again in round 2.
- A later change makes earlier "confirmed" evidence wrong.
- Running the check could itself cause the suspected harm; the run pauses first.
- Old reports have no confidence field.
- Reviewers disagree on a Critical finding; a majority vote never dismisses it.
- The round limit is reached while an uncertain High finding is still open.

#### Process Sketch

- WHEN a reviewer reports a finding → THEN it carries severity, confidence, evidence and a status, and merging keeps every distinct finding.
- WHEN a High or Critical finding is uncertain → THEN the orchestrator tries to reproduce it before a fix is planned.
- WHEN the check confirms or disproves it → THEN it becomes "confirmed" or "rejected" with the reason kept.
- WHEN round 2 runs → THEN it reviews changed code plus open findings, and marks each one as new or came back.
- WHEN round 2 ends with an uncertain High or Critical finding → THEN the safe checks finish and the owner gets the finding, the results and what is still unknown, before the build is accepted.
- WHEN evidence is missing or the budget is spent → THEN the verdict is not PASS.
