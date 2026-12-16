<!-- bkit:anchor
baseSha: f0bd90fd3cf59eb172d61a6f4f5eb94120ca47bc
baseRef: origin/dev
bkitVersion: 6.2.0
bkitLatest: 6.2.0
-->

Verdict: PASS
<!-- verdict:end -->

# Build Skill Read Handoff and Ship Promotion Recommendations Implementation Plan

> [!CAUTION]
> **Purpose:** The implementation plan: pre-flight checks, gates, the runbook, verification and rollback.

## Context & Goals

Every `/bkit-build` run invokes `@bkit-build-install-skills` in Step 6 (unless `[skills=false]` is set) to discover and install up to 10 feature-specific skills into `.agents/skills/`. Today nothing hands those skills to the agents that write tests or code: `bkit context brief` copies no skill paths into `build-brief-{group}-{n}.md` or `build-brief-tests-{group}-{n}.md`, and none of `@bkit-build-plan-tests`, `@bkit-build-plan-tasks` or `@bkit-build-plan-gaps-remediate` opens a `SKILL.md` file (permanent skills included). At `/bkit-ship` Step 7, `bkit skills prune` then deletes every unlisted non-`bkit-*` skill before the PR squash-merges onto `dev`, leaving no promotion guidance when the same skill keeps being re-downloaded across builds (observed in a consumer where two skills were each installed and pruned across two separate builds before manual promotion, and in this repository where 14 of 80 `build-install-skills.md` logs installed skills that no build agent was told to open).

The owner's 2026-11-30 decision keeps per-build skill installation and ship's prune, hands per-group `.agents/skills/<skill>/SKILL.md` file paths from Step 6 through `bkit context brief` so code-writing agents read them by file path across all five hosts (`External skills` stays in every prompt, `Skills` stays out of subagent prompts, and no `tools:` list changes), and adds pre-prune promotion recommendations in `/bkit-ship` Step 7 while leaving `.agents/skills.md` § Project Skills owner-managed below `bkit:end`.

**Related Issues:**

- #1127 — Make build agents use installed skills, or drop the step (open) — https://github.com/cbartens/bkit/issues/1127
- #1113 — Rules: fix the wording and re-cut which prompts carry each rule (closed) — https://github.com/cbartens/bkit/issues/1113
- #953 — Evaluate SkillSpector for skill installation and updates (open) — https://github.com/cbartens/bkit/issues/953
- #1100 — Area: Agent prompts, context and skills (open) — https://github.com/cbartens/bkit/issues/1100

---

## 👤 ⚠️ Acceptance Scenario

> [!CAUTION]
> 🛑 The owner reads and confirms this section.
> This is the feature's testable contract. The implementation, the tests and the verification all follow from what you confirm here, so a mistake here carries into every later step.
>
> **You only need 👤-marked sections** (Acceptance Scenario, Breaking Changes, Open Questions & Assumptions). The agent handles the rest.

### Narrative

⚠️ MISSING: no design doc, no issue Narrative and no audit report — human must provide before plan proceeds

### Success Criteria

- A build log shows, for each task group, which `SKILL.md` paths the brief gave and which ones the agent read, on each supported host.
- A ship summary lists every pruned skill with a promote or don't-promote recommendation and its reason.
- A skill that an earlier build already installed is recommended for keeping.
- The row `build-installs-skills-that-no-code-writing-agent-is-told-to-open` in `docs/failures.jsonl` is closed.

### Process Sketch

- **WHEN** `/bkit-build` Step 6 runs `@bkit-build-install-skills` on a plan **→ THEN** `build-install-skills.md` records `## Skills by Group` mapping each task group to the existing `.agents/skills/<skill>/SKILL.md` paths (newly installed or permanent) that match that group's tasks, or `None`.
- **WHEN** `bkit context brief` writes `build-brief-{group}-{n}.md` or `build-brief-tests-{group}-{n}.md` **→ THEN** it includes `### Skills to read` under `## Where it fits` (outside `workBytes`) with that group's validated `.agents/skills/<skill>/SKILL.md` paths (or `None.` when the group mapped to `None`), and each code-writing agent (`@bkit-build-plan-tests`, `@bkit-build-plan-tasks`, and `@bkit-build-plan-gaps-remediate` across group and `Holistic` modes) reads those files and appends ``SKILL — read: `{path}` `` to its log before `build-summary.md` aggregates given vs read paths.
- **IF** `[skills=false]` skipped Step 6, a later challenge/takeover group is absent from `## Skills by Group`, or `## Skills by Group` cites a missing path, path traversal or `bkit-*` workflow skill **→ THEN** invalid entries are dropped and an unmapped run omits `### Skills to read` without failing the brief.
- **WHEN** `/bkit-ship` Step 7 runs `bkit skills recommend` before `bkit skills prune` and refreshes `ship-summary.md` **→ THEN** every unlisted non-`bkit-*` skill is evaluated before removal, marked `recommend permanent` when an earlier feature's `build-install-skills.md` installed it or a code-writing agent in this build logged `SKILL — read:` for it (else `don't promote`), preserved across Step 3–10 resumes, and listed with its prune status and reason in `ship-summary.md` while `.agents/skills.md` § Project Skills stays untouched.
- **IF** `.agents/skills.md` is missing, `skills recommend` or the Step 7 summary refresh exits non-zero, or `npx skills remove` fails for a candidate **→ THEN** Step 7 warns and continues without blocking the ship (`467-ship-skill-prune-warns`), and records any failed candidate alongside removed ones in `ship-prune-skills.md` and `ship-summary.md`.

### Concrete Example

**Setup:** An owner runs `/bkit-build #42` on a two-group plan where Group 1 writes Vitest tests and Bats shell scripts and Group 2 updates Markdown docs only; `.agents/skills/vitest/SKILL.md` is already listed in `.agents/skills.md` § Project Skills, `.agents/skills/bats-testing-patterns/SKILL.md` is not yet installed, an earlier feature `19-shell-hooks` recorded `` - `bats-testing-patterns` — `wshobson/agents@Bats Testing Patterns` `` under `## Newly Installed` in `docs/plans/202611/logs/19-shell-hooks/build-install-skills.md`, and a second unlisted skill `unused-helper` was left in `.agents/skills/unused-helper/SKILL.md` without being mapped or read.

**Steps:**

1. `/bkit-build` Step 6 runs `@bkit-build-install-skills` → installs `bats-testing-patterns` and writes `## Newly Installed` (`` - `.agents/skills/bats-testing-patterns/` — `wshobson/agents@bats-testing-patterns` ``) and `## Skills by Group` in `docs/plans/202612/logs/42-feature/build-install-skills.md` with `` - Group 1: `.agents/skills/vitest/SKILL.md`, `.agents/skills/bats-testing-patterns/SKILL.md` `` and `- Group 2: None`.
2. Step 7 runs `bkit context brief` for Group 1 (`--next` and `--tests-only`) → writes `### Skills to read` listing both `SKILL.md` paths into `build-brief-1-1.md` and `build-brief-tests-1-1.md`; `@bkit-build-plan-tests` and `@bkit-build-plan-tasks` read both paths and append ``SKILL — read: `.agents/skills/vitest/SKILL.md` `` and ``SKILL — read: `.agents/skills/bats-testing-patterns/SKILL.md` `` to `build-plan-tests-1-log.md` and `build-plan-tasks-1-log.md`.
3. Step 7 runs `bkit context brief` for Group 2 → writes `### Skills to read` as `None.` in `build-brief-2-1.md`; Step 15 runs `bkit workflows summary --workflow=build` → `build-summary.md` § `Skills` records Group 1 given and read both paths and Group 2 given `none` and read `none`.
4. Owner runs `/bkit-ship #42` → Step 7 runs `bkit skills recommend` before `bkit skills prune`, narrates the recommendations, prunes `bats-testing-patterns` and `unused-helper` (keeping `vitest`), records `ship-prune-skills.md`, and refreshes `ship-summary.md`.

**Outcome:** `build-summary.md` and the per-group logs show exact given and read `SKILL.md` paths for Groups 1 and 2; `ship-summary.md` § `Pruned Skills` lists `bats-testing-patterns` as `recommend permanent` (citing earlier build `19-shell-hooks` and Group 1 agent reads) and `unused-helper` as `don't promote` (not installed in an earlier build and not read by any code-writing agent in this build); `.agents/skills.md` § Project Skills is untouched for the owner to decide.

### Edge Cases

<!-- prettier-ignore -->
| Scenario | Expected Behavior |
| --- | --- |
| Session prompt or issue contains `[skills=false]` (Step 6 skipped, no `build-install-skills.md`) | `bkit context brief` emits `skills: []`, omits `### Skills to read` from briefs, and `build-summary.md` omits `## Skills` when no skills were mapped or read |
| A task group has only docs or config work (`- Group 2: None` in `build-install-skills.md`) | `bkit context brief` emits `skills: []`, writes `### Skills to read` with `None.`, and `build-summary.md` shows `Group 2: given none; read none` |
| `## Skills by Group` names a missing `SKILL.md`, a `..` traversal path, a path outside `.agents/skills/<skill>/SKILL.md`, or a `bkit-*` workflow skill | `parseGroupSkills` drops the invalid path so no agent brief ever instructs reading outside `.agents/skills/<skill>/SKILL.md` or loading a `bkit-*` router skill |
| Challenge merge or takeover appends a new `TASK GROUP` after Step 6 | `bkit context brief` finds no group entry for that group number, emits `skills: []`, and writes `None.` under `### Skills to read` without error |
| A code-writing step re-runs on `HANDOVER`, `RED_REPORT` retry, or `Step 9` / `Step 10` gap remediation | The agent skips re-reading and duplicate logging for any path its log already records `SKILL — read:`, and `build-summary.md` deduplicates read paths per group across `tests`, `tasks` and `gaps-remediate` logs (plus a `- Holistic: read ...` bullet when `Holistic` remediation logs record reads) |
| An unlisted skill was installed in an earlier build whose `## Newly Installed` used historical prose, tables, bare lines or display titles (`.agents/skills/<skill>/`, column-0 `` - `<skill>` `` with `@Hook Development`, table first-cell skill rows, bare `` <skill> — `owner/repo@...` ``, or prose containing `@latest`) | `priorBuildInstalls` matches `.agents/skills/<skill>` paths, column-0 bullet slugs, table first-cell slugs and bare `<skill> [-—]` package lines while ignoring indented sub-bullets, `@latest` tags and display titles, finding the earlier install even after `skills-lock.json` was pruned before merge |
| An unlisted skill was installed for the first time in this build and read by `@bkit-build-plan-tasks`, vs installed and read by no agent | The read skill is marked `recommend permanent` citing the group log that read it; the unread skill is marked `don't promote` |
| `/bkit-ship` resumes at Steps 3–10 after an earlier attempt already pruned unlisted skills into `ship-prune-skills.md` | Re-running `skills recommend --artifact` and `skills prune --artifact` preserves the existing `ship-prune-skills.md` rows instead of overwriting them with `None.`, so `ship-summary.md` retains the recommendations |
| `.agents/skills.md` is missing at ship Step 7, `npx skills remove` fails on one skill, or `skills recommend` / post-prune `workflows summary` exits non-zero | `skills recommend` and `skills prune` warn on stderr and exit 0 (`skipped: "no-registry"` when missing), `ship-summary.md` records `failed (still installed)` beside the recommendation when removal failed, and Step 7 narrates any warning and continues without blocking the ship |

### Derived Test Matrix

`Type` is a tier from `docs/testing.md`: Static, Unit, Integration, @live (golden), E2E, fresh-DB replay or Smoke. `Task` is the one runbook task that lands the row's test.

<!-- prettier-ignore -->
| Test description | Type | Target file | Task |
| --- | --- | --- | --- |
| `bkit context brief` parses `## Skills by Group` from `build-install-skills.md`, renders `### Skills to read` outside `workBytes` in both code and `--tests-only` briefs, and emits `skills` | Unit | `.bkit/core/engine/commands/workflow/context.test.ts` | 1 |
| `parseGroupSkills` drops missing `SKILL.md` files, `..` traversal paths, non-skill paths and `bkit-*` workflow skills while deduplicating valid `.agents/skills/<skill>/SKILL.md` paths | Unit | `.bkit/core/engine/commands/workflow/context.test.ts` | 1 |
| `bkit context brief` writes `None.` under `### Skills to read` when a group maps to `None` or is added after Step 6, and omits the section when `build-install-skills.md` is absent | Unit | `.bkit/core/engine/commands/workflow/context.test.ts` | 1 |
| `buildSummary` for `build` renders `## Skills` from `build-install-skills.md` and deduplicated `SKILL — read:` logs (including holistic reads), omits `## Skills` when `[skills=false]` left no skill artifacts, and leaves `design`, `plan` and `debug` summaries byte-unchanged | Unit | `.bkit/core/engine/commands/workflow/summary.test.ts` | 1 |
| `priorBuildInstalls` and `bkit skills recommend` mark an unlisted skill `recommend permanent` across real historical `## Newly Installed` shapes (`.agents/skills/<skill>/`, column-0 `` - `<skill>` `` with `@Hook Development`, table first-cell skill rows, bare `` <skill> — `owner/repo@...` ``, and paragraph prose) while ignoring indented sub-bullets and `@latest` tags | Unit | `.bkit/core/engine/commands/workflow/skills.test.ts` | 2 |
| `readSkillsInBuild` and `bkit skills recommend` mark an unlisted skill `recommend permanent` when a `build-plan-*-log.md` in this feature logged `SKILL — read:` for it, and `don't promote` when neither condition holds | Unit | `.bkit/core/engine/commands/workflow/skills.test.ts` | 2 |
| `bkit skills recommend --artifact` and `bkit skills prune --artifact` preserve existing `ship-prune-skills.md` rows when re-run on a ship resume after skills were already pruned | Unit | `.bkit/core/engine/commands/workflow/skills.test.ts` | 2 |
| `bkit skills recommend` and `bkit skills prune --artifact` handle missing `.agents/skills.md` (`skipped: "no-registry"`) and failed `npx skills remove` exits without losing pre-prune recommendations or touching `.agents/skills.md` | Unit | `.bkit/core/engine/commands/workflow/skills.test.ts` | 2 |
| `bkit skills prune --artifact` rewrites the recommendation artifact with `pruned` or `failed (still installed)` status while returning the unchanged `{ removed, kept, failed, skipped }` JSON shape | Unit | `.bkit/core/engine/commands/workflow/skills.test.ts` | 2 |
| `buildSummary` for `ship` renders `## Pruned Skills` from `ship-prune-skills.md` with each skill's prune status, recommendation and reason (or `None.` when nothing was pruned) | Unit | `.bkit/core/engine/commands/workflow/summary.test.ts` | 2 |
| `bkit-build-install-skills.md` specifies `## Skills by Group` and folder-first `## Newly Installed`, and all three build code-writing prompts (`bkit-build-plan-tests`, `bkit-build-plan-tasks`, `bkit-build-plan-gaps-remediate`) read `### Skills to read` (skipping paths already logged `SKILL — read:`) and log `SKILL — read:` while keeping `Skills` out of subagent prompts and `External skills` present | Unit | `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` | 3 |
| Host prompt renderers (`applyEffortRemap` with `substituteWorkflow`, `applyT3`, `applyCodexAgent`, `applyOpencodeAgent`, `applyAntigravityPrompt`) preserve `## Skills by Group`, `Skills to read` and `SKILL — read:` across all five supported hosts | Unit | `.bkit/core/engine/render/hosts.test.ts` | 3 |
| `bkit-ship.md` Step 7 runs `bkit skills recommend` before `bkit skills prune`, warns and continues on non-zero exits, records `ship-prune-skills.md`, and refreshes `ship-summary.md` while keeping the canonical 12 `ship-*` step-key set intact | Unit | `.bkit/core/engine/audits/workflows/ship-invariants.test.ts` | 4 |
| `bkit-build.md` Gate 6 checks per-group skill mapping and Step 10 Holistic `@bkit-build-plan-gaps-remediate` `Read:` includes `build-install-skills.md` (if present) | Unit | `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` | 4 |

### 👤 ✅ Human Confirmation

- [x] **Acceptance Scenario confirmed:** I have reviewed the Narrative, Success Criteria, Process Sketch, Concrete Example, Edge Cases, and Derived Test Matrix above. They correctly describe what "done" looks like. _(Confirmed by owner on 2026-12-16)_

---

## 👤 ⚠️ Breaking Changes & Naming Review

> [!CAUTION]
> 🛑 The owner reads and confirms this section.

- **New workflow CLI verb and flags (additive, non-breaking):**
  - `bkit skills recommend --fid=<fid> --month=<YYYYMM> [--artifact=<path>]` (`use: "workflow"`), plus updated `skills` noun summary covering both `recommend` and `prune`.
  - `bkit skills prune [--artifact=<path>]` (omitting `--artifact` preserves exact existing output and behaviour).
  - `bkit context brief` adds `skills: string[]` (`[]` when absent or empty, including early-return `--next` and `--tests-only` branches) to its emitted output object and updates its verb `summary` and `output` spec (updating the three existing output-shape assertions in `.bkit/core/engine/commands/workflow/context.test.ts` at `:1852`, `:1902` and `:2229`).
- **New artifact and section names:**
  - `docs/plans/{YYYYMM}/logs/{FID}/ship-prune-skills.md` (Step 7 artifact recording pre-prune recommendations and prune outcomes).
  - `## Skills by Group` in `build-install-skills.md`; `### Skills to read` in `build-brief-{group}-{n}.md` and `build-brief-tests-{group}-{n}.md`; ``SKILL — read: `{path}` `` in `build-plan-{tests,tasks,gaps-remediate}-*-log.md`; `## Skills` in `build-summary.md`; `## Pruned Skills` in `ship-summary.md`.
- **Breaking changes:** None. No `tools:` frontmatter changes on any host, `Skills` stays out of subagent prompts, and `.agents/skills.md` § Project Skills stays untouched.

### 👤 ✅ Human Confirmation

- [x] **Breaking Changes confirmed:** I have reviewed every breaking change and naming decision above. _(Confirmed by owner on 2026-12-16)_

---

## 👤 ⚠️ Open Questions & Assumptions

> [!CAUTION]
> 🛑 The owner reads and confirms this section.
> These are the unknowns and assumptions this plan relies on. An unresolved question is a risk, and a wrong assumption breaks what follows. **If** there are none → write `None`.

- **Assumption:** Shipped features retain `docs/plans/{YYYYMM}/logs/{FID}/build-install-skills.md` on `dev` through Step 8's bookkeeping commit → if an owner manually deletes historical `logs/` directories after shipping, prior-build skill detection only sees the retained logs (the current build's `SKILL — read:` signal still fires independently).
- **Assumption:** Measuring whether reading a skill improves code quality waits on real run data → the per-group given-and-read log added here provides the first dataset; if later analysis shows no code-quality gain relative to token cost, retiring Step 6 will be a separate owner decision.
- **Q1 — Linked reference files inside a skill folder:** When a briefed skill file serves as a table of contents that points to topic files in its own folder, should the code-writing agent open only the main skill file or also open the specific topic file that matches its current task? → Owner confirms at Gate 1, or the default applies.
  - A) Open every briefed main skill file first, and open a linked markdown file inside the same skill folder only when the main file indexes separate topic files and one topic directly matches an open task in the brief — keeps context lean across multi-file skills while still loading actual rules when the main file is an index
  - B) Open only the main skill file named in the brief and never open another file in that skill folder — bounds context strictly to one file per skill, even when a skill keeps its rules in sub-files
  - Recommended: A) Open every briefed main skill file first, and open a linked markdown file inside the same skill folder only when the main file indexes separate topic files and one topic directly matches an open task in the brief — some skills split guidance across dozens of files, so selective task-matched reads avoid context bloat without leaving index-style skills empty (applies to `.agents/skills/<skill>/SKILL.md` and relative `.md` files inside `.agents/skills/<skill>/`, each recorded with `SKILL — read:`, never executing bundled scripts)
  - Default if unanswered: the plan assumes A
- **Q2 — When to close the open bug record:** The fourth success criterion requires closing the recorded bug about installed build skills never being opened; should that bug record be closed in the final build task once the implementation and rendered host copies pass verification, held open until the ship workflow runs, or closed ahead of implementation? → Owner confirms at Gate 1, or the default applies.
  - A) Hold the bug record open during the build and close it during the ship workflow — waits until merge time, though build verification cannot see the fourth success criterion satisfied during the build
  - B) Close the bug record at plan time before any code is written — avoids writing to the bug ledger in a build task, though it marks the bug fixed before the fix exists
  - C) Close the bug record in the final build task right after the code, catalogs and rendered host copies pass verification — proves the fix first and satisfies the fourth success criterion inside the build
  - Recommended: C) Close the bug record in the final build task right after the code, catalogs and rendered host copies pass verification — marking a bug closed before its fix exists would report unverified work as fixed, while waiting until ship would leave the fourth success criterion unmet when build verification runs (applies to `build-installs-skills-that-no-code-writing-agent-is-told-to-open` in `docs/failures.jsonl` in `TASK 5`, which closes an existing failure criterion rather than writing a plan-time decision or deferral row on `**Ledger rows:**`; if a future check rejects that exception, closure moves to ship bookkeeping)
  - Default if unanswered: the plan assumes C

### 👤 ✅ Human Confirmation

- [x] **Open Questions & Assumptions confirmed:** I have resolved or explicitly accepted every open question and assumption above. _(Confirmed by owner on 2026-12-16: Q1:A, Q2:C)_

---

## Alternative Approaches & Recommendations

- **Host `Skill` tool + `Skills` rule in subagent prompts (rejected):** On Claude Code, subagents without `Skill` in `tools:` cannot invoke skills, while host skill invocation syntax differs across Claude Code, Codex, Cursor, OpenCode and Antigravity and leaves skill selection to each subagent. Passing repo-relative `.agents/skills/<skill>/SKILL.md` paths in the brief uses standard file reading (already available to every code-writing agent across all five hosts without changing `tools:` frontmatter), keeps `Skills` out of subagent prompts per `#1113`, and lets Step 6 control per-group token cost.
- **Inspecting `git log -p skills-lock.json` for earlier installs (rejected):** Because `/bkit-ship` Step 7 removes unlisted skills and Step 8 commits that removal on the PR before Step 10 squash-merges onto `dev` (`ship-docs-and-bookkeeping-ride-the-pr`), temporary skills leave zero `skills-lock.json` diff on `dev`, and cloud shallow clones lack full git history. Scanning `docs/plans/*/logs/*/build-install-skills.md` (`## Newly Installed`) across other FIDs finds every earlier shipped build's installs in `O(files)` with no subprocess and works in shallow checkouts.
- **Reordering `ship-prune-skills` ahead of `ship-summary` (rejected):** `CANONICAL_SHIP_STEP_KEYS` in `ship-invariants.test.ts:345` and `status-holes.ts:51,77` lock `ship-summary` before `ship-prune-skills`, and Step 6's `SUMMARY_VERDICT = FAIL` stop must precede pruning. Running `bkit skills recommend` then `bkit skills prune --artifact` inside Step 7 and re-running `bkit workflows summary --workflow=ship` (updating `workflow-shape.test.ts:2118-2132` so `ship` allows its two `workflows summary` calls — Step 6's gated summary and Step 7's post-prune refresh — while keeping one `steps finish --step=ship-summary` and all 12 `CANONICAL_SHIP_STEP_KEYS` unchanged) updates `ship-summary.md` through the single `buildSummary` renderer before Step 8 commits bookkeeping and Step 12 prints `FINAL_RETURN`.
- **Reading host transcripts for skill-read evidence (rejected):** Host transcript formats differ across the five hosts, Cursor exposes no token/call log in-repo, and transcripts sit outside the worktree. Appending ``SKILL — read: `{path}` `` to each group's committed `build-plan-*-log.md` works identically on every host and rides the branch to `/bkit-ship`.
- **Future recommendation — measure skill impact:** Once builds accumulate `## Skills` given-vs-read records alongside challenge finding rates and verify attempts in `.bkit/stats.jsonl` / `harvest/`, compare groups that read an installed skill against groups that did not before deciding whether per-build skill installation earns its token cost.

## Out of Scope

<!-- prettier-ignore -->
| Excluded item | Why `Exempt` | Where it belongs |
| --- | --- | --- |
| Replacing `npx skills` with an alternative skill installer (`Exempt`, key `1127-alternative-skill-installer-evaluation`) | Declared a non-goal in `#1127` § Constraints and non-goals; no `Success Criteria`, `Acceptance Scenario` or `Derived Test Matrix` row depends on changing the installer CLI | Follow-up `#953 — Evaluate SkillSpector for skill installation and updates` |
| Handing `SKILL.md` paths to `/bkit-debug` code-writing agents (`Exempt`, key `1127-debug-workflow-skill-path-handoff`) | `#1127` § Decision and § Tracking (`Touches`) scope this work to `/bkit-build`, `/bkit-ship`, Step 6's prompt and the three build code-writing prompts; `/bkit-debug` has neither a skill-install step nor task-group briefs, so adding skill matching to diagnosis-driven debug loops is its own workflow design cycle | Separate future cycle (`docs/deferrals.jsonl` key `1127-debug-workflow-skill-path-handoff`) |
| Back-filling historical `build-install-skills.md` logs into the structured `## Newly Installed` bullet shape (`Exempt`, key `1127-backfill-historical-build-install-skills-logs`) | `priorBuildInstalls` parses historical `.agents/skills/<skill>` paths and leading skill-slug bullets directly; rewriting 83 archived logs is an unrequested migration (`bkit migrations`), and no `Success Criteria`, `Acceptance Scenario` or `Derived Test Matrix` row needs archived logs edited | Standalone owner-requested migration cycle if ever needed (`docs/deferrals.jsonl` key `1127-backfill-historical-build-install-skills-logs`) |
| Measuring whether reading installed skills improves build code quality (`Exempt`, key `1127-measure-skill-read-code-quality-impact`) | `#1127` § Open questions (1) and the 2026-11-30 owner comment state that code-quality impact is unmeasured today and that this plan's per-group read log is only the initial dataset; no `Success Criteria`, `Acceptance Scenario` or `Derived Test Matrix` row requires an evaluation study now | Separate evaluation follow-up once runs accumulate (`docs/deferrals.jsonl` key `1127-measure-skill-read-code-quality-impact`) |
| Broader per-skill reference-file read policy beyond `Q1`'s task-matched index links (`Exempt`, key `1127-per-skill-reference-read-policy`) | `Q1` covers opening a task-matched linked `.md` file when `SKILL.md` indexes topic files; designing per-skill token budgets, manifest metadata or recursive reference loading requires its own design cycle and no `Success Criteria`, `Acceptance Scenario` or `Derived Test Matrix` row needs it | Separate future cycle (`docs/deferrals.jsonl` key `1127-per-skill-reference-read-policy`) |

## Suggested Scope Expansion

<!-- prettier-ignore -->
| Candidate | Source | Overlaps | Recommendation |
| --- | --- | --- | --- |
| Evaluate SkillSpector for skill installation and updates | `#953` | `.bkit/core/prompts/bkit-build-install-skills.md`, `.bkit/core/engine/commands/workflow/skills.ts` | Keep deferred — explicitly excluded as a non-goal in `#1127` |
| Audit skill seed-set availability (`audit-{token}`) | `docs/deferrals.jsonl` (`402-audit-token-skill-seed-set-authoring`) | `.agents/skills.md` | Keep deferred — covers audit skill authoring, unrelated to build brief handoff and ship pruning |
| Focused-brief mode for `bkit-build-challenge` | `docs/deferrals.jsonl` (`pending-bar-155-deferred-focused-brief-mode-for-bkit-build-challe`) | `bkit context brief` in `.bkit/core/engine/commands/workflow/context.ts` | Keep deferred — covers challenge reviewer input slicing, separate from group skill handoff |
| Stubbed-CLI full-gate timeout rows (`skills-prune-*-timeout-under-full-gate`, 6 OPEN LOW rows) | `docs/failures.jsonl` | `.bkit/core/engine/commands/workflow/skills.test.ts` | Keep separate — TASK 2 keeps its new `recommend` / helper tests in-process without spawning `git` or `npx` so they stay well under the per-test budget |
| Antigravity skill renderer low-severity challenge deferral | `docs/deferrals.jsonl` (`1119-fix-antigravity-skill-challenge-low-bkit-core-engine-render-hosts-ts-618`) | `.bkit/core/engine/render/hosts.ts` | Keep deferred — covers Antigravity workflow skill rewrites, separate from subagent prompt rendering |
| Eval lab for prompt compliance and code-quality measurement | `#558` (item 2) | `SKILL — read:` logs and `build-summary.md` `## Skills` | Keep separate — downstream consumer of the per-group given-vs-read dataset introduced here |

## Security & Privacy

- [ ] **New API Route** — an auth guard (e.g., a `requireMember`-style check). **If** the route is auth-adjacent → a rate limit as well.
- [ ] **New DB Table/Column** — a deny-by-default row or tenant access policy (e.g., a row-level policy in the database), scoped to the tenant.
- [ ] **Role-Gated Mutation** — the role is checked at the API layer.
- [x] **User Input** — `parseGroupSkills` in `context.ts` validates every path parsed from `build-install-skills.md` against `/^\.agents\/skills\/(?!bkit-)([A-Za-z0-9._-]+)\/SKILL\.md$/` with no `..` traversal and `fs.existsSync` inside the repository top; CLI flags (`--fid`, `--month`, `--artifact`) are validated in `skills.ts`; installed skill text stays governed by `External skills`, `.agents/skills.md` § Activation Rules, fixed agent `tools:` lists, and `NEVER execute scripts bundled with an installed skill` (`docs/security.md` § Input validation and § Untrusted Content & Prompt Injection).
- [ ] **PII** — kept out of logs, and the audit or CDC trigger is updated for new monitored columns.
- [ ] **Redirect URL** — validated against an allow-list.
- [ ] **Webhook** — the signature is verified, and the secret is in the env schema.
- [ ] **New Secret/Env Var** — in the env schema and in the project's secret manager.

## Pre-Flight / Dependencies

### Core

- [ ] **Package Management:** no new package added; `package.json` and `pnpm-lock.yaml` stay unchanged.
- [ ] **Dependency Versions:** checked Node `v24.16.0`, `pnpm` `10.34.9`, and `pnpm run bkit:deps:outdated` (only minor/dev updates in `vitest`, `oxlint`, `prettier`, `@types/node` and `vite`; none blocks this build).
- [ ] **Existing-Solution Search (reuse over duplicate):** recorded in `Reuse Inventory` (`context.ts`, `skills.ts`, `summary.ts`, build/ship workflows and prompts).
- [ ] **User Context:** confirmed read access to `.bkit/core/engine/commands/workflow/{context,skills,summary}.ts`, `.bkit/core/prompts/*.md`, `.bkit/core/workflows/bkit-{build,ship}.md`, `.bkit/core/.bkit/{prompts,workflows,cli}.md` and `docs/failures.jsonl`; `#1113` already landed on `dev`.
- [ ] **Project Context:** queried `docs/failures.jsonl` (`build-installs-skills-that-no-code-writing-agent-is-told-to-open` plus the six OPEN `skills-prune-*-timeout-under-full-gate` rows on `skills.test.ts`), `docs/decisions.jsonl` (`467-ship-skill-prune-warns`, `ship-docs-and-bookkeeping-ride-the-pr`, `489-skills-md-is-a-managed-block`) and `docs/knowledge.jsonl` (`agent-text-ceiling-requires-word-neutral-workflow-and-prompt-edits-in-unstaged-subagent-steps`, `instructions-store-clause-text-and-local-entries-need-hand-edits`, `renumbering-a-workflow-leaves-instructions-md-local-entries-stale`, `escaped-backticks-inside-a-code-span-are-retokenised-by-prettier`, `bkit-generate-graph-refresh-reads-index-not-worktree`).
- [ ] **Project Documents:** `docs/architecture.md`, `docs/technology.md`, `docs/security.md` and `docs/testing.md` assessed through `.agents/docs.md` and recorded in `Documentation Consultation`.
- [ ] **Prerequisite Plans:** None (`#1113 — Rules: fix the wording and re-cut which prompts carry each rule` is already merged on `dev`).

### Conditional

- [ ] **Secrets & Env Vars:** not applicable — no new secret, token or service account.
- [ ] **Schema State:** confirmed against `docs/data-schema.md` — no database or new JSONL ledger kind; only existing feature log artifacts in `docs/plans/{YYYYMM}/logs/{FID}/` and closing one `docs/failures.jsonl` row.
- [ ] **Architecture & UI:** checked against `docs/architecture.md` — no UI and no new runtime boundary; all changes extend existing workflow commands, prompts and workflows mirrored across all five hosts.
- [ ] **Observability:** checked against `docs/observability.md` — existing `[bkit-skills]` and `[bkit-context]` command prefixes stay unchanged; no new log prefix or external drain.
- [ ] **Deployments & Setup:** checked against `docs/deployments.md` — `pnpm bkit:generate` refreshes `dist/`, CLI docs, instructions and host mirrors in TASK 5.
- [ ] **Notifications:** not applicable — no alert or toast surface.

### 🔒 Gate 1: Prerequisites Check

- [ ] **Acceptance Scenario confirmed:** the `👤 ⚠️ Acceptance Scenario` checkbox is `[x]`, ticked by a human.
- [ ] **Breaking Changes confirmed:** the `👤 ⚠️ Breaking Changes & Naming Review` checkbox is `[x]`, ticked by a human.
- [ ] **Open Questions confirmed:** the `👤 ⚠️ Open Questions & Assumptions` checkbox is `[x]`, ticked by a human.
- [ ] **Security & Privacy checked:** every applicable row is verified, or `None` is justified.
- [ ] **Reuse Inventory complete:** every capability has a row with `Search performed` and `Decision` filled in.
- [ ] **Reuse reasons:** every `NEW` row cites its reason.
- [ ] **Gate 1 — Verified:** every item above, every Core item and every applicable Conditional item is checked.

## Documentation Consultation

<!-- prettier-ignore -->
| Topic | Recommended path | Applies | Source used (path and section) | Coverage | Gap and action |
| --- | --- | --- | --- | --- | --- |
| architecture | `docs/architecture.md` | yes | `docs/architecture.md` § Package boundaries, § Consumer Integration Model, § File placement | covered | None. Changes stay inside `.bkit/core/engine/commands/workflow/`, `.bkit/core/prompts/` and `.bkit/core/workflows/`, mirrored to all five hosts via `bkit upgrade`. |
| technology | `docs/technology.md` | yes | `docs/technology.md` § Stack, § Conventions | covered | None. No new dependency or tool; canonical sources and `bkit:generate` mirror conventions apply. |
| security | `docs/security.md` | yes | `docs/security.md` § Trust boundaries, § Input validation, § Untrusted Content & Prompt Injection | covered | None. Installed skills cross the untrusted-content boundary governed by `External skills` and `.agents/skills.md` § Activation Rules; `parseGroupSkills` restricts brief paths to existing `.agents/skills/<skill>/SKILL.md` files with no `..` traversal or script execution. |
| testing | `docs/testing.md` | yes | `docs/testing.md` § Stack, § Tiers this project has, § Where tests live, and file inventory rows (`:796`, `:866`, `:991`) | covered | Update `docs/testing.md` test-inventory rows for the extended unit and markdown-invariant suites in TASK 5. |
| components | `docs/components.md` | yes | `docs/components.md` § Primary workflows, § Multiple hosts and model providers | covered | None. High-level responsibilities of Build and Ship do not change. |
| capabilities | `docs/capabilities.md` | yes | `docs/capabilities.md` § Register (`scripts/graphify/bkit-graph-drift-rules.json`) | covered | None. No capability row changes; `pnpm bkit:generate` runs `bkit:graph:refresh` against the git index, so TASK 5 checks `git diff -- docs/capabilities.md DETAILS.md` after generation. |
| skills registry | `.agents/skills.md` | yes | `.agents/skills.md` § Install / Update, § Activation Rules, § Universal Skills | covered | None. `.agents/skills.md` § Project Skills stays project-owned below `bkit:end`; Ship recommends promotions without editing it. |
| authoring | `.bkit/authoring.md` | yes | `.bkit/authoring.md` § All Agent-Read Files, § Prompts and Workflows, § Prompts Only, § Workflows Only, § Before You Save | covered | None. Follow prompt/workflow notation, use double-backtick spans (never `\`-escaped backticks), hand-edit `.bkit/instructions.md` local entries and keep word counts ceiling-neutral (`pnpm bkit:text:ceiling check`) in TASK 3 and TASK 4. |
| workflows & prompts catalogs | `.bkit/core/.bkit/workflows.md`, `.bkit/core/.bkit/prompts.md`, `.bkit/core/.bkit/cli.md` | yes | `.bkit/core/.bkit/workflows.md` § `/bkit-build` (`:988-991`) and § `/bkit-ship` (`:1158-1159`), `.bkit/core/.bkit/prompts.md` § Build Phase (`:347-351`), `.bkit/core/.bkit/cli.md` § `context` and § `skills` | covered | Update `cli.md` via `pnpm cli:sync` in TASK 1 and TASK 2, `prompts.md` in TASK 3, and `workflows.md` in TASK 4, then mirror via `pnpm bkit:generate` in TASK 5. |
| data-schema | `docs/data-schema.md` | no — no database or new ledger schema | `docs/data-schema.md` § Overview, § Checkout records | covered | None. Not applicable beyond closing one existing `docs/failures.jsonl` row via `.bkit/jsonl.md` § Write Idiom. |
| observability | `docs/observability.md` | no — no new signal, prefix or alert | `docs/observability.md` § Signals, § Log Format | covered | None. Existing `[bkit-skills]` and `[bkit-context]` prefixes remain unchanged. |
| deployments | `docs/deployments.md` | no — no CI workflow or release path change | `docs/deployments.md` § Environments, § Branch protection | covered | None. Not applicable. |
| design | `docs/design.md` | no — CLI and markdown workflows only, no UI | `none` | none | None. Not applicable. |

Carry each required read and each doc update into the runbook task that needs it (`READ:` and `UPDATE:` lines).

## Data Schema Integration

bkit has no database (`docs/data-schema.md` § Overview). State is persisted in versioned markdown log artifacts under `docs/plans/{YYYYMM}/logs/{FID}/` and append-only JSONL ledgers under `docs/`.

### Data Schema Usage

- **Input (Read):** `docs/plans/{YYYYMM}/{FID}-plan.md` (task groups), `.agents/skills.md` (permanent skill registry), `.agents/skills/*/SKILL.md` and `skills-lock.json` (installed skills), `docs/plans/*/logs/*/build-install-skills.md` (prior-build `## Newly Installed` entries and current-build `## Skills by Group`), and `docs/plans/{YYYYMM}/logs/{FID}/build-plan-*-log.md` (`SKILL — read:` entries).
- **Output (Write):** `docs/plans/{YYYYMM}/logs/{FID}/build-install-skills.md` (`## Skills by Group`), `build-brief-{group}-{n}.md` and `build-brief-tests-{group}-{n}.md` (`### Skills to read`), `build-plan-{tests,tasks,gaps-remediate}-*-log.md` (`SKILL — read:` lines), `build-summary.md` (`## Skills`), `ship-prune-skills.md` (recommendations and prune outcomes), `ship-summary.md` (`## Pruned Skills`), and one appended `CLOSED` row in `docs/failures.jsonl`.

### Data Schema Changes

None.

## Reuse Inventory

<!-- prettier-ignore -->
| Capability | File | Search performed | Existing candidates | Decision | Justification |
| --- | --- | --- | --- | --- | --- |
| Parse Step 6 per-group skill mapping and inject `### Skills to read` into group code and test briefs | `.bkit/core/engine/commands/workflow/context.ts` | `git grep -n "brief" .bkit/core/engine/commands/workflow/context.ts`, `docs/capabilities.md`, Node `node:path` (`path.posix.normalize`) and `node:fs` (`existsSync`) built-ins | `briefText` and `contextCommand.verbs.brief` in `.bkit/core/engine/commands/workflow/context.ts` — already build `build-brief-{group}-{n}.md` and `build-brief-tests-{group}-{n}.md` from the plan and log directory | EXTEND | Add `parseGroupSkills(text, top)`, `skills` / `skillsRecorded` fields on `BriefInput`, `### Skills to read` rendering outside `workBytes` in `briefText`, and `skills` output field on `context brief` |
| Evaluate unlisted skills before ship prunes them and record pre-prune promotion recommendations plus prune outcomes | `.bkit/core/engine/commands/workflow/skills.ts` | `git grep -l "skills" .bkit/core/engine/`, read `.bkit/core/engine/commands/workflow/skills.ts`, checked `npx skills` CLI / `skills-lock.json` (retains no cross-build history once ship prunes before merge) | `skillsCommand`, `installedSkills` and `listedIn` in `.bkit/core/engine/commands/workflow/skills.ts` — already compute the unlisted non-`bkit-*` candidate set from `.agents/skills/` and `skills-lock.json` against `.agents/skills.md` | EXTEND | Reuse `installedSkills` and `listedIn` to add `skills recommend` (`--fid`, `--month`, `--artifact`) with resume preservation and optional `--artifact` on `skills prune` |
| Aggregate per-group given/read skills in `build-summary.md` and pruned-skill recommendations in `ship-summary.md` | `.bkit/core/engine/commands/workflow/summary.ts` | `git grep -n "summary" .bkit/core/engine/commands/workflow/workflows.ts`, read `.bkit/core/engine/commands/workflow/summary.ts` and `SummaryInput` | `buildSummary` in `.bkit/core/engine/commands/workflow/summary.ts` — already renders workflow-specific markdown sections from `rows`, `plans` and exact-path `input.read` | EXTEND | Add `## Skills` for `workflow === "build"` and `## Pruned Skills` for `workflow === "ship"` inside `buildSummary` using `input.read` and `rows` artifacts |
| Match installed and newly added skills to each plan task group in Step 6 | `.bkit/core/prompts/bkit-build-install-skills.md` | `git ls-files '.bkit/core/prompts/*build*'`, read `.bkit/core/prompts/bkit-build-install-skills.md` and historical `build-install-skills.md` logs | `.bkit/core/prompts/bkit-build-install-skills.md` — already reads `{FID}-plan.md` and `.agents/skills.md` and writes `build-install-skills.md` | EXTEND | Pin folder-first `## Newly Installed` bullets and add `## Skills by Group` mapping each plan `TASK GROUP N` to existing `.agents/skills/<skill>/SKILL.md` paths or `None` |
| Instruct test-writing subagent to read briefed `SKILL.md` paths and log reads | `.bkit/core/prompts/bkit-build-plan-tests.md` | `git ls-files '.bkit/core/prompts/*build*'`, read `.bkit/core/prompts/bkit-build-plan-tests.md` and host renderer tool mappings (`hosts.ts`) | `.bkit/core/prompts/bkit-build-plan-tests.md` — already reads `build-brief-tests-{GROUP}-{n}.md` and appends lines to `build-plan-tests-{GROUP}-log.md` | EXTEND | Add host-neutral `Skills to read` file reading (plus task-matched index links) and ``SKILL — read: `{path}` `` logging |
| Instruct task-implementing subagent to read briefed `SKILL.md` paths and log reads | `.bkit/core/prompts/bkit-build-plan-tasks.md` | `git ls-files '.bkit/core/prompts/*build*'`, read `.bkit/core/prompts/bkit-build-plan-tasks.md` and host renderer tool mappings (`hosts.ts`) | `.bkit/core/prompts/bkit-build-plan-tasks.md` — already reads `build-brief-{GROUP}-{n}.md` and appends lines to `build-plan-tasks-{GROUP}-log.md` | EXTEND | Add the shared host-neutral `Skills to read` file reading (plus task-matched index links) and ``SKILL — read: `{path}` `` logging |
| Instruct gap-remediation subagent to read group `SKILL.md` paths across group and holistic modes | `.bkit/core/prompts/bkit-build-plan-gaps-remediate.md` | `git ls-files '.bkit/core/prompts/*build*'`, read `.bkit/core/prompts/bkit-build-plan-gaps-remediate.md` (`:86-87`) | `.bkit/core/prompts/bkit-build-plan-gaps-remediate.md` — already handles group briefs and `Holistic` mode and appends lines to `build-plan-gaps-remediate-*-log.md` | EXTEND | Add `Skills to read` (group brief) / `## Skills by Group` (`Holistic` mode) file reading and ``SKILL — read: `{path}` `` logging |
| Check per-group skill mapping at Build Gate 6 and supply `build-install-skills.md` to Step 10 Holistic remediation | `.bkit/core/workflows/bkit-build.md` | `git grep -n "Step 6\|Step 10" .bkit/core/workflows/bkit-build.md`, read `:663-681` and `:1046-1051` | `Step 6` and `Step 10` in `.bkit/core/workflows/bkit-build.md` | EXTEND | Update `Gate 6 — Install Skills` checklist and add `build-install-skills.md` (if present) to Step 10 sub-step 10's `Read:` line |
| Run pre-prune recommendations and refresh `ship-summary.md` in Ship Step 7 | `.bkit/core/workflows/bkit-ship.md` | `git grep -n "Step 6\|Step 7" .bkit/core/workflows/bkit-ship.md`, read `:594-635` and `ship-invariants.test.ts` | `Step 7 — Prune Skills` in `.bkit/core/workflows/bkit-ship.md` — already runs `bkit skills prune` and `steps finish --step=ship-prune-skills` | EXTEND | Run `skills recommend` before `skills prune --artifact` with warn-and-continue guards and refresh `ship-summary.md` while keeping canonical step keys intact |

## Architecture & Component Changes

All changes extend existing workflow engine modules, subagent prompts, phase workflows and catalog docs; no new source files, database migrations or scheduled jobs are introduced.
**Ledger rows:** `1127-build-skills-read-by-path-via-brief`, `1127-ship-prune-recommends-promotions-from-build-logs`, `1127-alternative-skill-installer-evaluation`, `1127-debug-workflow-skill-path-handoff`, `1127-backfill-historical-build-install-skills-logs`, `1127-measure-skill-read-code-quality-impact`, `1127-per-skill-reference-read-policy`

### Database Migrations

None.

### Engine Workflow Commands (`.bkit/core/engine/commands/workflow/`)

Extend brief generation, skill pruning/recommendation and workflow summaries so skill path validation, brief injection, promotion classification and summary tables live deterministically in the engine (`Engine over agents`).

#### [MODIFY] `.bkit/core/engine/commands/workflow/context.ts`

- **Existence Check:** `.bkit/core/engine/commands/workflow/context.ts` exists (`briefText` at `:1201`, `brief` verb at `:1589`).
- Export `parseGroupSkills(installLogText: string, top: string): Map<number, string[]>`:
  - Locate `## Skills by Group` via `planSection(lines, "Skills by Group")`.
  - Parse `- Group {N}: ...` lines; extract backticked spans (or comma/space-separated `.agents/skills/<skill>/SKILL.md` tokens; `None` → `[]`).
  - Normalize with `path.posix.normalize`, keep only paths matching `/^\.agents\/skills\/(?!bkit-)([A-Za-z0-9._-]+)\/SKILL\.md$/` with no `..` segment where `fs.existsSync(path.join(top, p))` is true, deduplicated in appearance order.
- Extend `BriefInput` with `skills?: string[]` and `skillsRecorded?: boolean`:
  - In `briefText`, under `## Where it fits` (inside `out` right before `const work = ["## The work", ""]` at `:1238`, so `workBytes` and `planEntries`'s `BRIEF_WORK_WARN_BYTES` budget stay untouched), when `o.skillsRecorded` is true or `(o.skills?.length ?? 0) > 0`, push `### Skills to read`, `""`, and either `` - `${p}` `` per path in `o.skills` or `None.` when `o.skills` is empty, followed by `""`. When neither holds (`build-install-skills.md` absent), emit nothing so `[skills=false]` runs and existing `briefText` callers stay unchanged.
- In `contextCommand.verbs.brief`:
  - Update `summary` (`:1591`) and `output` (`:1623-1631`) to document `skills` (`string[]`), and run `pnpm cli:sync` so `.bkit/core/.bkit/cli.md` stays current (`cli-doc.test.ts`).
  - Check `path.join(dir, "build-install-skills.md")`; when present, parse `parseGroupSkills(raw, top)`, set `skills = map.get(group.group) ?? []` and `skillsRecorded = true`, pass both to `briefText` for both regular and `--tests-only` briefs, and emit `skills` (`[]` when absent or empty, including the `--next` no-open-group and `--tests-only` `tests === 0` early-return branches at `:1661` and `:1686`). Update the three existing exact-key assertions in `context.test.ts` (`:1852`, `:1902`, `:2229`).

#### [MODIFY] `.bkit/core/engine/commands/workflow/skills.ts`

- **Existence Check:** `.bkit/core/engine/commands/workflow/skills.ts` exists (`installedSkills` at `:30`, `skillsCommand` at `:53`).
- Update `skillsCommand.summary` (`:55`) so the noun description covers both `recommend` and `prune`, and run `pnpm cli:sync` (`cli-doc.test.ts`).
- Export pure/fs helpers (tested directly in-process in `skills.test.ts` without spawning `git` or `npx`, avoiding the six OPEN `skills-prune-*-timeout-under-full-gate` child-process budget pressures):
  - `priorBuildInstalls(top: string, currentFid: string): Map<string, string[]>`: walk `docs/plans/*/logs/*/build-install-skills.md` under `top` skipping `currentFid`; inside `## Newly Installed`, extract skill folder names from `.agents/skills/([A-Za-z0-9._-]+)` paths (with optional trailing `/` or `/SKILL.md`), column-0 bullets `` ^-\s+`([A-Za-z0-9._-]+)` `` (anchored to column 0 to avoid indented sub-bullet false positives), table first cells ``^\|\s*`([A-Za-z0-9._-]+)`\s*\|``, and bare un-bulleted package lines `` ^([A-Za-z0-9._-]+)\s+[-—]\s+`[^`]+@[^`]+` `` (excluding `None` and `bkit-*`, and never matching `@<tag>` substrings such as `@latest` or display names after `@` such as `@Hook Development`), returning sorted prior FIDs per skill.
  - `readSkillsInBuild(top: string, month: string, fid: string): Map<string, string[]>`: scan `docs/plans/${month}/logs/${fid}/build-plan-*-log.md` for ``^SKILL — read: `\.agents\/skills\/([^/`]+)\/(?:SKILL\.md|[^`]+\.md)` `` lines, returning sorted distinct log filenames (e.g. `build-plan-tasks-1-log.md`) per skill.
  - `evaluateUnlistedSkills(top: string, opts: { fid: string; month: string }, log: (m: string) => void)`: using `installedSkills(top, log)` and `listedIn(registry, skill)`, classify each unlisted non-`bkit-*` skill into `{ skill, recommendation: "recommend permanent" | "don't promote", reason, priorBuilds, readLogs }`:
    - `priorBuilds.length > 0` and `readLogs.length > 0` → `"recommend permanent"`, reason `installed in earlier build(s) ${priorBuilds.join(", ")} and read in this build (${readLogs.join(", ")})`.
    - `priorBuilds.length > 0` → `"recommend permanent"`, reason `installed in earlier build(s) ${priorBuilds.join(", ")}`.
    - `readLogs.length > 0` → `"recommend permanent"`, reason `read by code-writing agent in this build (${readLogs.join(", ")})`.
    - Otherwise → `"don't promote"`, reason `installed only in this build and not read by any code-writing agent`.
- Add verb `recommend` to `skillsCommand.verbs` (`use: "workflow"`, flags `--fid` required, `--month` required, `--artifact` optional):
  - When `.agents/skills.md` is missing, log the same warning as `prune`, write `Skipped: .agents/skills.md missing — skill prune skipped.` when `--artifact` is passed, emit `{ recommendations: [], skipped: "no-registry" }` and exit 0.
  - Otherwise compute `recommendations`; when `--artifact` already exists on disk (e.g. a Step 3–10 ship resume after an earlier run already pruned unlisted skills), parse and retain any prior rows from `--artifact` whose skills are no longer installed (`pruned`) while merging any currently unlisted skills (`pending prune`), write the markdown report (`# Pruned Skills`, table `| Skill | Status | Recommendation | Reason |`, or `None.` only when both prior rows and current `recommendations` are empty), and emit `{ recommendations, skipped: null }`.
- Extend `skillsCommand.verbs.prune` with optional `--artifact` flag:
  - Without `--artifact`, output and behaviour stay byte-identical (`{ removed, kept, failed, skipped }`).
  - With `--artifact`, read any pre-computed rows from `--artifact` before uninstalling (retaining already-`pruned` rows on resume and seeding fallback rows if `recommend` did not write the file), run the uninstall loop, and rewrite `--artifact` updating each processed skill's `Status` cell to `pruned` (`removed`) or `failed (still installed)` (`failed`).

#### [MODIFY] `.bkit/core/engine/commands/workflow/summary.ts`

- **Existence Check:** `.bkit/core/engine/commands/workflow/summary.ts` exists (`buildSummary` at `:507`).
- For `workflow === "build"` (leaving `design`, `plan` and `debug` summaries byte-unchanged):
  - After `## Tests` (and `## Tests that changed hands`), resolve the feature log directory prefix (`docs/plans/{YYYYMM}/logs/{FID}`) deterministically from `rows` artifact paths or `plans` (`docs/plans/{YYYYMM}/{FID}-plan.md`), and read exact relative paths via `input.read(rel)` with no filesystem globbing:
    - Given paths per group: parsed from `build-install-skills.md` § `Skills by Group` (`\.agents\/skills\/(?!bkit-)[A-Za-z0-9._-]+\/SKILL\.md` tokens per `- Group {N}:` line).
    - Read paths per group: `SKILL — read:` lines deduplicated in order across `build-plan-tests-{G}-log.md`, `build-plan-tasks-{G}-log.md`, and the exact `artifactsOf(row)` paths of `build-plan-gaps-remediate` status rows for group `G`.
    - Holistic remediation reads: `SKILL — read:` lines deduplicated in order across the exact `artifactsOf(row)` paths of `build-plan-gaps-remediate-holistic` status rows.
  - When `build-install-skills.md` exists or any build log carries `SKILL — read:` entries, emit `## Skills` with one `- Group {N}: given {backticked paths | none}; read {backticked paths | none}` bullet per plan task group, plus `- Holistic: read {backticked paths}` when holistic logs recorded reads (omitting `## Skills` when `[skills=false]` left `build-install-skills.md` absent and no log recorded reads, keeping synthetic unit callers unchanged).
- For `workflow === "ship"`:
  - Read `ship-prune-skills.md` from the `ship-prune-skills` row's `artifacts` (or `docs/plans/{YYYYMM}/logs/{FID}/ship-prune-skills.md` via `input.read`). Emit `## Pruned Skills` after `## Pull Request` carrying its markdown body/table (or `None.` / `Skipped:` line) ONLY when `ship-prune-skills.md` exists; omit `## Pruned Skills` when `ship-prune-skills.md` is absent (pre-Step-7 Step 6 summaries and synthetic `summary.test.ts` callers).

### Subagent Prompts & Phase Workflows (`.bkit/core/prompts/`, `.bkit/core/workflows/`)

Wire Step 6 per-group skill selection, brief-driven file reading + `SKILL — read:` logging across the three code-writing prompts, and Ship Step 7 pre-prune recommendations while using double-backtick code spans (never `\`-escaped backticks inside single-backtick spans per `escaped-backticks-inside-a-code-span-are-retokenised-by-prettier`), hand-maintaining `.bkit/instructions.md` (`## Clauses` and `## Local Instructions` per `instructions-store-clause-text-and-local-entries-need-hand-edits`), and keeping `.bkit/core/prompts/*.md` and `.bkit/core/workflows/*.md` word counts exact (`pnpm bkit:text:ceiling check`).

#### [MODIFY] `.bkit/core/prompts/bkit-build-install-skills.md`

- **Existence Check:** `.bkit/core/prompts/bkit-build-install-skills.md` exists (`:1-85`).
- Run `pnpm instructions:show --file bkit-build-install-skills.md` before editing. Pin `## Newly Installed` bullets in `Output format` to lead with the installed folder path (`` - `.agents/skills/{skill}/` — `{owner/repo}@{skill}` ``, or `None`). Add a Process step matching each `TASK GROUP N` in the supplied plan against `.agents/skills/<skill>/SKILL.md` files on disk (covering both `Already Installed` permanent technology/testing skills and `Newly Installed` skills, never `bkit-*` workflow routers or planning/orchestration skills unused by that group's tasks) and add `## Skills by Group` (`` - Group {N}: `.agents/skills/{skill}/SKILL.md` `` or `- Group {N}: None`, using double-backtick spans) to `Output format`. Trim equal filler words and hand-update `.bkit/instructions.md` `## Local Instructions` so `prompts` word count stays ceiling-neutral.

#### [MODIFY] `.bkit/core/prompts/bkit-build-plan-tests.md`

- **Existence Check:** `.bkit/core/prompts/bkit-build-plan-tests.md` exists (`:1-126`).
- Run `pnpm instructions:show --file bkit-build-plan-tests.md` before editing. In Process step 4 (`Read the supplied brief`), add the shared host-neutral instruction: **If** the brief's `Skills to read` section lists `SKILL.md` paths → before writing any test, read each path not yet logged `SKILL — read:` in **Create** (reading a linked `.md` file inside that same skill folder only when `SKILL.md` indexes topic files and one topic directly matches an open task), and append ``SKILL — read: `{path}` `` with Bash `echo >>`. Add ``SKILL — read: `{skill path}` `` (double-backtick span) to `Output format` under `## Test Log`. Keep `Skills` rule absent and `External skills` intact; balance word count and hand-update `.bkit/instructions.md`.

#### [MODIFY] `.bkit/core/prompts/bkit-build-plan-tasks.md`

- **Existence Check:** `.bkit/core/prompts/bkit-build-plan-tasks.md` exists (`:1-150`).
- Run `pnpm instructions:show --file bkit-build-plan-tasks.md` before editing. Carry the identical shared host-neutral `Skills to read` instruction (including skipping paths already logged `SKILL — read:` in **Create** and reading at most a task-matched linked `.md` file inside the same skill folder when `SKILL.md` indexes topic files) in Process step 4 and ``SKILL — read: `{skill path}` `` in `Output format` under `## Execution Log`; keep `Skills` rule absent and `External skills` intact; balance word count and hand-update `.bkit/instructions.md`.

#### [MODIFY] `.bkit/core/prompts/bkit-build-plan-gaps-remediate.md`

- **Existence Check:** `.bkit/core/prompts/bkit-build-plan-gaps-remediate.md` exists (`:1-141`).
- Run `pnpm instructions:show --file bkit-build-plan-gaps-remediate.md` before editing. In Process step 4 (from the group brief's `Skills to read` in group mode, or `build-install-skills.md` § `Skills by Group` for the gap's task group when present in `Holistic` mode), read each `SKILL.md` path not yet logged `SKILL — read:` in this round's or prior remediation logs (plus at most a task-matched linked `.md` file inside that same skill folder when `SKILL.md` indexes topic files) before editing source, and append ``SKILL — read: `{path}` `` to **Create** (`## Remediation Log`); keep `Skills` rule absent and `External skills` intact; balance word count and hand-update `.bkit/instructions.md`.

#### [MODIFY] `.bkit/core/workflows/bkit-build.md`

- **Existence Check:** `.bkit/core/workflows/bkit-build.md` exists (`Step 6` at `:663-681`, `Step 10` at `:1046-1051`).
- Run `pnpm instructions:show --file bkit-build.md` before editing. Update `### 🔒 Gate 6 — Install Skills` (`:679`) so the checklist reflects `New skills installed and group skills mapped`, and add `docs/plans/{YYYYMM}/logs/{FID}/build-install-skills.md` (if present) to Step 10 sub-step 10's `@bkit-build-plan-gaps-remediate` `Read:` line (`:1048`); hand-update `.bkit/instructions.md` (`#### bkit-build` under `## Local Instructions`) and balance word count across `bkit-build.md` / `bkit-ship.md` so `workflows` ceiling check passes.

#### [MODIFY] `.bkit/core/workflows/bkit-ship.md`

- **Existence Check:** `.bkit/core/workflows/bkit-ship.md` exists (`Step 7 — Prune Skills` at `:618-635`).
- Run `pnpm instructions:show --file bkit-ship.md` before editing. In `## 🤖 Step 7 — Prune Skills`:
  1. Run `"{BKIT}" skills recommend --fid="{FID}" --month="{YYYYMM}" --artifact="docs/plans/{YYYYMM}/logs/{FID}/ship-prune-skills.md"` before `skills prune`; if it exits non-zero, narrate the warning and continue (`467-ship-skill-prune-warns`), else narrate each candidate skill with its recommendation and reason (`recommend permanent` vs `don't promote`; owner adds promoted skills to `.agents/skills.md` § Project Skills).
  2. Run `"{BKIT}" skills prune --artifact="docs/plans/{YYYYMM}/logs/{FID}/ship-prune-skills.md"`, keeping the pinned sentence ``**If** `skipped` non-null **or** `failed` non-empty → narrate the warning → continue.`` verbatim (`workflow-shape.test.ts:1814`).
  3. Pass `--artifact="docs/plans/{YYYYMM}/logs/{FID}/ship-prune-skills.md"` on `steps finish --workflow=ship --step=ship-prune-skills` only when that file is non-empty, using an explicit POSIX `if [ -s "docs/plans/{YYYYMM}/logs/{FID}/ship-prune-skills.md" ]; then ... --artifact="docs/plans/{YYYYMM}/logs/{FID}/ship-prune-skills.md"; else ...; fi` block (or markdown `**If**` / `**Else**` arms) rather than unquoted `$ARTIFACT_FLAG` word-splitting (so `steps finish` never aborts the ship with `EXIT_ARTIFACT` if both commands failed before writing, and `workflow-fence-syntax.test.ts` stays green), then run `"{BKIT}" workflows summary --workflow=ship --file="{STATUS}" --pr={PR_NUMBER}` (narrating a warning and continuing on non-zero exit) so `ship-summary.md` carries `## Pruned Skills` into Step 8's bookkeeping commit and Step 12's `FINAL_RETURN`. Hand-update `.bkit/instructions.md` (`#### bkit-ship` under `## Local Instructions`).

### Catalogs, Generated Mirrors & Ledger Closure

#### [MODIFY] `.bkit/core/.bkit/prompts.md`, `.bkit/core/.bkit/workflows.md`, `docs/testing.md`, `docs/failures.jsonl`

- **Existence Check:** all four files exist.
- Update `.bkit/core/.bkit/prompts.md` in TASK 3 alongside the prompt edits and `.bkit/core/.bkit/workflows.md` in TASK 4 alongside the workflow edits (`Index updates`), update `docs/testing.md` test-inventory rows in TASK 5, run `pnpm bkit:generate` to rebuild `dist/`, confirm `.bkit/core/.bkit/cli.md` and `.bkit/instructions.md` stay zero-drift, inspect `bkit-{build,ship}.none.txt` snapshot diffs and `docs/capabilities.md` / `DETAILS.md` (`bkit-generate-graph-refresh-reads-index-not-worktree`), mirror all five hosts (`.claude/`, `.cursor/`, `.codex/`, `.opencode/`, `.agents/`), and append a `CLOSED` row for `build-installs-skills-that-no-code-writing-agent-is-told-to-open` in `docs/failures.jsonl`.

### Cron Jobs & Scheduled Tasks

None.

## Supersession Inventory

None.

## Documentation Updates

<!-- prettier-ignore -->
| Doc | Change required |
| --- | --- |
| `.bkit/core/.bkit/prompts.md` | Update Build Phase rows for `bkit-build-install-skills`, `bkit-build-plan-tests`, `bkit-build-plan-tasks` and `bkit-build-plan-gaps-remediate` in TASK 3 (mirrored to `.bkit/prompts.md` via `pnpm bkit:generate` in TASK 5) |
| `.bkit/core/.bkit/workflows.md` | Update `/bkit-build` Steps 6, 7, 10 and 15 and `/bkit-ship` Step 7 notes in TASK 4 (mirrored to `.bkit/workflows.md` via `pnpm bkit:generate` in TASK 5) |
| `.bkit/core/.bkit/cli.md` | Sync `context brief` (`skills` output), `skills` noun summary, `skills recommend` and `skills prune --artifact` via `pnpm cli:sync` in TASK 1 and TASK 2 (mirrored to `.bkit/cli.md` via `pnpm bkit:generate` in TASK 5) |
| `.bkit/instructions.md` | Hand-edit shared prompt clause (`## Clauses`) and prompt/workflow `## Local Instructions` entries in TASK 3 and TASK 4; verify zero-drift sync via `pnpm bkit:generate` in TASK 5 |
| `docs/testing.md` | Update unit and markdown-invariant test inventory descriptions for `context.test.ts`, `skills.test.ts`, `summary.test.ts`, `hosts.test.ts`, `workflow-shape.test.ts` and `ship-invariants.test.ts` in TASK 5 |
| `docs/decisions.jsonl` | Appended at plan time: `1127-build-skills-read-by-path-via-brief`, `1127-ship-prune-recommends-promotions-from-build-logs` |
| `docs/deferrals.jsonl` | Appended at plan time: `1127-alternative-skill-installer-evaluation`, `1127-debug-workflow-skill-path-handoff`, `1127-backfill-historical-build-install-skills-logs`, `1127-measure-skill-read-code-quality-impact`, `1127-per-skill-reference-read-policy` |
| `docs/failures.jsonl` | Append same-key `CLOSED` row for `build-installs-skills-that-no-code-writing-agent-is-told-to-open` in TASK 5 once the implementation and mirrors are verified |

## Rollback Strategy

Code-only — `git revert` sufficient (reverting the squash commit on `dev` restores `.bkit/core/`, `dist/` and all five host mirrors together per `docs/deployments.md` § Dev rollback runbook).

## Agent Execution Runbook

<!-- bkit:group 1 start -->

### TASK GROUP 1: Build skill brief handoff, ship promotion recommendations, workflows and mirror sync

<!-- bkit:task 1 start -->

- [ ] **TASK 1:** Hand per-group `SKILL.md` paths through `bkit context brief` and report given vs read skills in `buildSummary`
  - **UPDATE:** `briefText` in `.bkit/core/engine/commands/workflow/context.ts`: export `parseGroupSkills(installLogText, top)` validating existing `.agents/skills/<skill>/SKILL.md` paths (rejecting `..`, non-skill paths and `bkit-*`), add `skills` and `skillsRecorded` to `BriefInput`, render `### Skills to read` under `## Where it fits` (outside `workBytes`) in code and `--tests-only` briefs, and update `contextCommand.verbs.brief`'s `summary`, `output` and all three `ctx.emit` branches (`:1661`, `:1686`, `:1734`) to emit `skills`
  - **UPDATE:** `buildSummary` in `.bkit/core/engine/commands/workflow/summary.ts`: render `## Skills` on `build` summaries using exact-path `input.read` from `build-install-skills.md` § `Skills by Group`, `build-plan-{tests,tasks}-{G}-log.md`, and `artifactsOf(row)` for `build-plan-gaps-remediate` and `build-plan-gaps-remediate-holistic` rows (omitting `## Skills` when `[skills=false]` left no skill artifacts, and leaving `design`, `plan` and `debug` summaries byte-unchanged)
  - **UPDATE:** `.bkit/core/.bkit/cli.md`: sync `context brief` CLI output documentation via `pnpm cli:sync`
  - **UPDATE:** `.bkit/core/engine/commands/workflow/context.test.ts`: add unit tests for `parseGroupSkills`, `briefText` (`workBytes` unchanged) and `bkit context brief`, and update existing `context brief` exact-key assertions at `:1852`, `:1902` and `:2229` for `skills`
  - **UPDATE:** `.bkit/core/engine/commands/workflow/summary.test.ts`: unit test for `buildSummary` `## Skills` section (per-group given/read dedup, holistic reads, `[skills=false]` omission, and byte-unchanged `design`/`plan`/`debug` summaries)
  - **READ:** `docs/architecture.md`: package boundaries and command layer rules
  - **READ:** `docs/security.md`: § Input validation and § Untrusted Content & Prompt Injection
  - **READ:** `docs/testing.md`: unit tier rules
  - **DONE WHEN:** `parseGroupSkills` and `bkit context brief` populate `### Skills to read` (outside `workBytes`) and emit `skills`, `buildSummary` renders `## Skills` per group on `build` without altering other workflow summaries, `pnpm cli:sync` leaves `.bkit/core/.bkit/cli.md` current, and `pnpm bkit:test:file .bkit/core/engine/commands/workflow/context.test.ts .bkit/core/engine/commands/workflow/summary.test.ts .bkit/core/engine/tools/cli-doc.test.ts` passes
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/context.test.ts` `parses Skills by Group from build-install-skills.md into code and tests briefs and emits skills` fails on `brief` omitting `### Skills to read` and `skills` from its output
    - `.bkit/core/engine/commands/workflow/context.test.ts` `drops missing files, traversal paths, non-skill paths and bkit-* skills from Skills by Group` fails on `parseGroupSkills` being missing or accepting invalid paths
    - `.bkit/core/engine/commands/workflow/context.test.ts` `writes None. under Skills to read when a group maps to None or is unmapped, and omits the section without build-install-skills.md` fails on `briefText` omitting `### Skills to read` when `skillsRecorded` is true with empty `skills`
    - `.bkit/core/engine/commands/workflow/summary.test.ts` `renders build Skills section with per-group given and deduplicated read SKILL.md paths` fails on `buildSummary` omitting `## Skills` from `build-summary.md`

<!-- bkit:task 1 end -->

<!-- bkit:task 2 start -->

- [ ] **TASK 2:** Add `bkit skills recommend`, extend `bkit skills prune --artifact`, and render `## Pruned Skills` in `ship-summary.md`
  - **UPDATE:** `skillsCommand` in `.bkit/core/engine/commands/workflow/skills.ts`: update `skillsCommand.summary`, add `priorBuildInstalls` (matching `.agents/skills/<skill>` paths, column-0 `` - `<skill>` `` bullets, table first-cell ``| `<skill>` |`` rows, and bare `` <skill> [-—] `owner/repo@...` `` lines while ignoring indented sub-bullets, `@latest`, and `@Hook Development` display suffixes), `readSkillsInBuild`, `evaluateUnlistedSkills`, the `recommend` verb (`--fid`, `--month`, `--artifact` preserving prior `pruned` rows across Step 3–10 resumes), and optional `--artifact` on `prune` updating each entry's status to `pruned` or `failed (still installed)` while keeping `.agents/skills.md` untouched
  - **UPDATE:** `buildSummary` in `.bkit/core/engine/commands/workflow/summary.ts`: emit `## Pruned Skills` on `ship` summaries ONLY when `ship-prune-skills.md` exists, omitting it when absent (pre-Step-7 Step 6 summaries and synthetic `summary.test.ts` callers)
  - **UPDATE:** `.bkit/core/.bkit/cli.md`: sync `skills` noun summary, `skills recommend` and `skills prune --artifact` via `pnpm cli:sync`
  - **UPDATE:** `.bkit/core/engine/commands/workflow/skills.test.ts`: add fast in-process unit tests for `priorBuildInstalls` (real historical log fixtures covering `.agents/skills/<skill>/`, column-0 bullets with `@Hook Development`, table first-cell rows, bare `<skill> —` package lines, indented sub-bullets, and `@latest` prose), `readSkillsInBuild`, `evaluateUnlistedSkills` and `recommend` resume/missing-registry handling, keeping spawned stubbed-CLI cases strictly to `prune --artifact` within the 5000 ms test budget (if an existing `skills-prune-*-timeout-under-full-gate` case flakes under full-gate load, rerun unchanged and report intermittent recovery)
  - **UPDATE:** `.bkit/core/engine/commands/workflow/summary.test.ts`: unit test for `buildSummary` `## Pruned Skills` section
  - **READ:** `installedSkills` in `.bkit/core/engine/commands/workflow/skills.ts`: unlisted candidate discovery from `.agents/skills/` and `skills-lock.json`
  - **READ:** `.agents/skills.md`: permanent skill registry structure and `Project Skills` boundary below `bkit:end`
  - **READ:** `docs/testing.md`: unit tier rules and offline CLI stub conventions
  - **DEPENDS ON:** 1
  - **DONE WHEN:** `bkit skills recommend` classifies prior-build (real `## Newly Installed` shapes) and current-build-read skills as `recommend permanent` (else `don't promote`) and preserves prior rows on resume, `bkit skills prune --artifact` records removal outcomes without changing default JSON output, `buildSummary` renders `## Pruned Skills` on `ship`, `pnpm cli:sync` leaves `.bkit/core/.bkit/cli.md` current, and `pnpm bkit:test:file .bkit/core/engine/commands/workflow/skills.test.ts .bkit/core/engine/commands/workflow/summary.test.ts .bkit/core/engine/tools/cli-doc.test.ts` passes
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/skills.test.ts` `recommends permanent when an earlier feature build-install-skills.md installed the skill` fails on `skills recommend` failing as an unknown verb
    - `.bkit/core/engine/commands/workflow/skills.test.ts` `recommends permanent when a build-plan log in this feature read the skill and don't promote otherwise` fails on `skills recommend` failing as an unknown verb
    - `.bkit/core/engine/commands/workflow/skills.test.ts` `preserves existing pruned rows in ship-prune-skills.md when recommend and prune --artifact re-run on resume` fails on `skills recommend` failing as an unknown verb
    - `.bkit/core/engine/commands/workflow/skills.test.ts` `handles missing .agents/skills.md and failed removals across recommend and prune --artifact without editing .agents/skills.md` fails on `skills recommend` and `prune --artifact` failing on unknown verb or flag
    - `.bkit/core/engine/commands/workflow/skills.test.ts` `rewrites the --artifact report with pruned and failed statuses while keeping prune JSON output unchanged` fails on `skills prune` rejecting `--artifact` as an unknown flag
    - `.bkit/core/engine/commands/workflow/summary.test.ts` `renders ship Pruned Skills section from ship-prune-skills.md` fails on `buildSummary` omitting `## Pruned Skills` from `ship-summary.md`

<!-- bkit:task 2 end -->

<!-- bkit:task 3 start -->

- [ ] **TASK 3:** Update `@bkit-build-install-skills` and the three build code-writing prompts for per-group skill mapping and file-read logging
  - **UPDATE:** `.bkit/core/prompts/bkit-build-install-skills.md`: pin folder-first `## Newly Installed` bullets (`` - `.agents/skills/{skill}/` — `{owner/repo}@{skill}` ``), match each plan `TASK GROUP N` to existing `.agents/skills/<skill>/SKILL.md` paths (newly installed and permanent technology/testing skills, excluding `bkit-*` workflow skills) and add `## Skills by Group` to `Output format` using double-backtick spans, keeping total words across `.bkit/core/prompts/*.md` ceiling-neutral
  - **UPDATE:** `.bkit/core/prompts/bkit-build-plan-tests.md`: read briefed `### Skills to read` `SKILL.md` files not yet logged `SKILL — read:` (plus at most a task-matched linked `.md` file in the same skill folder when `SKILL.md` indexes topic files) before writing tests and append ``SKILL — read: `{path}` `` to `## Test Log`, keeping `Skills` rule absent and `External skills` present
  - **UPDATE:** `.bkit/core/prompts/bkit-build-plan-tasks.md`: read briefed `### Skills to read` `SKILL.md` files not yet logged `SKILL — read:` (plus at most a task-matched linked `.md` file in the same skill folder when `SKILL.md` indexes topic files) before editing source and append ``SKILL — read: `{path}` `` to `## Execution Log`, keeping `Skills` rule absent and `External skills` present
  - **UPDATE:** `.bkit/core/prompts/bkit-build-plan-gaps-remediate.md`: read the group's `SKILL.md` files from `### Skills to read` (group mode) or `build-install-skills.md` § `Skills by Group` (`Holistic` mode, when present) not yet logged `SKILL — read:` (plus at most a task-matched linked `.md` file in the same skill folder when `SKILL.md` indexes topic files) before editing source and append ``SKILL — read: `{path}` `` to `## Remediation Log`, keeping `Skills` rule absent and `External skills` present
  - **UPDATE:** `.bkit/core/.bkit/prompts.md`: update Build Phase scope descriptions for `bkit-build-install-skills`, `bkit-build-plan-tests`, `bkit-build-plan-tasks` and `bkit-build-plan-gaps-remediate` in the same change (`Index updates`)
  - **UPDATE:** `.bkit/instructions.md`: run `pnpm instructions:show --file <basename>` first, define the shared `Skills to read` / `SKILL — read:` prompt clause under `## Clauses`, hand-edit added/removed prompt entries under `## Local Instructions`, and confirm `pnpm exec tsx .bkit/core/engine/tools/instructions.ts` reports zero drift
  - **UPDATE:** `.bkit/core/engine/audits/workflows/workflow-shape.test.ts`: markdown-invariant test covering `## Skills by Group`, folder-first `## Newly Installed`, `Skills to read`, skip-if-already-logged `SKILL — read:`, and rule placement across the four prompts
  - **UPDATE:** `.bkit/core/engine/render/hosts.test.ts`: unit test verifying all five host prompt renderers (`applyEffortRemap` with `substituteWorkflow`, `applyT3`, `applyCodexAgent`, `applyOpencodeAgent`, `applyAntigravityPrompt`) carry `## Skills by Group`, `Skills to read` and `SKILL — read:` across the four build prompts
  - **READ:** `.bkit/authoring.md`: § All Agent-Read Files, § Prompts and Workflows, § Prompts Only and § Before You Save
  - **READ:** `scripts/gate/bkit-text-ceiling.json`: exact `prompts` word ceiling enforced by `pnpm bkit:text:ceiling check`
  - **READ:** `docs/security.md`: § Untrusted Content & Prompt Injection (`External skills` boundary)
  - **DEPENDS ON:** 1
  - **DONE WHEN:** all four prompts carry the group skill mapping / host-neutral file-read + `SKILL — read:` contract without adding `Skills` to subagent prompts, `.bkit/core/.bkit/prompts.md` is updated, `pnpm bkit:text:ceiling check` and `pnpm exec tsx .bkit/core/engine/tools/instructions.ts` exit 0, and `pnpm bkit:test:file .bkit/core/engine/audits/workflows/workflow-shape.test.ts .bkit/core/engine/render/hosts.test.ts .bkit/core/engine/audits/repo/agent-text-ceiling.test.ts .bkit/core/engine/tools/instructions-coverage.test.ts .bkit/core/engine/tools/instructions.test.ts` passes
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` `bkit-build-install-skills maps Skills by Group and build code-writing prompts read Skills to read and log SKILL — read:` fails on `bkit-build-install-skills.md` lacking `## Skills by Group` and the code-writing prompts lacking `Skills to read` and `SKILL — read:`
    - `.bkit/core/engine/render/hosts.test.ts` `renders build skill-mapping and SKILL — read instructions across all five hosts` fails on the rendered Claude, Cursor, Codex, OpenCode and Antigravity build prompts lacking `## Skills by Group` and `SKILL — read:`

<!-- bkit:task 3 end -->

<!-- bkit:task 4 start -->

- [ ] **TASK 4:** Wire pre-prune recommendations and summary refresh into `bkit-ship.md` Step 7 and update `bkit-build.md` Gate 6 and Step 10
  - **UPDATE:** `.bkit/core/workflows/bkit-ship.md`: in `Step 7 — Prune Skills`, run `bkit skills recommend --fid="{FID}" --month="{YYYYMM}" --artifact="docs/plans/{YYYYMM}/logs/{FID}/ship-prune-skills.md"` (warn and continue on non-zero exit) and narrate recommendations before `bkit skills prune --artifact="docs/plans/{YYYYMM}/logs/{FID}/ship-prune-skills.md"` (preserving ``**If** `skipped` non-null **or** `failed` non-empty → narrate the warning → continue.`` verbatim), pass `--artifact="docs/plans/{YYYYMM}/logs/{FID}/ship-prune-skills.md"` to `steps finish --step=ship-prune-skills` only when non-empty via an explicit POSIX `if [ -s ... ]; then ...; else ...; fi` block (or markdown `**If**` / `**Else**` arms, never unquoted `$ARTIFACT_FLAG`), and refresh `ship-summary.md` via `bkit workflows summary --workflow=ship --file="{STATUS}" --pr={PR_NUMBER}` (warn and continue on non-zero exit) while keeping `workflows` word count ceiling-neutral
  - **UPDATE:** `.bkit/core/workflows/bkit-build.md`: update `Gate 6 — Install Skills` (`:679`) checklist item to cover per-group skill mapping in `build-install-skills.md`, and add `docs/plans/{YYYYMM}/logs/{FID}/build-install-skills.md` (if present) to Step 10 sub-step 10's Holistic `@bkit-build-plan-gaps-remediate` `Read:` line (`:1048`)
  - **UPDATE:** `.bkit/core/.bkit/workflows.md`: update `/bkit-build` Steps 6, 7, 10 and 15 and `/bkit-ship` Step 7 notes in the same change (`Index updates`)
  - **UPDATE:** `.bkit/instructions.md`: run `pnpm instructions:show --file bkit-ship.md` and `pnpm instructions:show --file bkit-build.md` first, hand-edit `#### bkit-ship` and `#### bkit-build` entries under `## Local Instructions` for the changed/added lines, and confirm `pnpm exec tsx .bkit/core/engine/tools/instructions.ts` exits 0
  - **UPDATE:** `.bkit/core/engine/audits/workflows/ship-invariants.test.ts`: invariant test verifying `bkit-ship.md` Step 7 order (`skills recommend` → `skills prune --artifact` → `steps finish` → `workflows summary --workflow=ship`), warn-and-continue guards, and preserved `CANONICAL_SHIP_STEP_KEYS`
  - **UPDATE:** `.bkit/core/engine/audits/workflows/workflow-shape.test.ts`: add `bkit-build.md` Gate 6 + Step 10 Holistic `Read:` test, and update `summary step` (`:2118-2132`) so `ship` allows exactly 2 `workflows summary --workflow=ship` calls (Step 6 + Step 7 post-prune refresh) while still requiring 1 `steps finish --step=ship-summary` and 1 call for every other phase
  - **READ:** `CANONICAL_SHIP_STEP_KEYS` in `.bkit/core/engine/audits/workflows/ship-invariants.test.ts`: canonical 12 `ship-*` step keys
  - **READ:** `.bkit/authoring.md`: § Workflows Only and § Before You Save
  - **READ:** `scripts/gate/bkit-text-ceiling.json`: exact `workflows` word ceiling enforced by `pnpm bkit:text:ceiling check`
  - **DEPENDS ON:** 2, 3
  - **DONE WHEN:** `bkit-ship.md` Step 7 runs `skills recommend` before `skills prune --artifact` with warn-and-continue guards and refreshes `ship-summary.md`, `bkit-build.md` Gate 6 and Step 10 Holistic `Read:` carry `build-install-skills.md`, `.bkit/core/.bkit/workflows.md` and `.bkit/instructions.md` are updated (`pnpm exec tsx .bkit/core/engine/tools/instructions.ts` and `pnpm bkit:text:ceiling check` exit 0), and `pnpm bkit:test:file .bkit/core/engine/audits/workflows/ship-invariants.test.ts .bkit/core/engine/audits/workflows/workflow-shape.test.ts .bkit/core/engine/tools/instructions-coverage.test.ts .bkit/core/engine/tools/instructions.test.ts` passes
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/workflows/ship-invariants.test.ts` `Step 7 runs skills recommend before skills prune --artifact, records ship-prune-skills.md and refreshes ship-summary.md` fails on `bkit-ship.md` Step 7 lacking `skills recommend`, `--artifact="docs/plans/{YYYYMM}/logs/{FID}/ship-prune-skills.md"` and the post-prune `workflows summary --workflow=ship` call
    - `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` `bkit-build Gate 6 checks group skill mapping and Step 10 Holistic remediate reads build-install-skills.md` fails on `bkit-build.md` Gate 6 lacking group skill mapping and Step 10's Holistic `Read:` line omitting `build-install-skills.md`

<!-- bkit:task 4 end -->

<!-- bkit:task 5 start -->

- [ ] **TASK 5:** Update `docs/testing.md`, regenerate `dist/` and all five host mirrors, and close the `docs/failures.jsonl` row
  - **UPDATE:** `docs/testing.md`: update test-inventory rows for `context.test.ts`, `skills.test.ts`, `summary.test.ts`, `hosts.test.ts`, `workflow-shape.test.ts` and `ship-invariants.test.ts`
  - **UPDATE:** `.bkit/core/engine/render/__snapshots__/bkit-build.none.txt`: updated by `pnpm bkit:generate` and reviewed via `git diff` to confirm only the Gate 6 and Step 10 `Read:` changes appear
  - **UPDATE:** `.bkit/core/engine/render/__snapshots__/bkit-ship.none.txt`: updated by `pnpm bkit:generate` and reviewed via `git diff` to confirm only the Step 7 recommend/prune/summary changes appear
  - **UPDATE:** `docs/failures.jsonl`: append one same-key `CLOSED` row for `build-installs-skills-that-no-code-writing-agent-is-told-to-open` (`severity: "MEDIUM"`, `remediation` citing Step 6 `## Skills by Group` → `bkit context brief` `### Skills to read` → file reads + `SKILL — read:` across all five hosts and Ship Step 7 `bkit skills recommend`) via `bkit ledgers append --ledger=failures`
  - **READ:** `docs/technology.md`: canonical sources and `bkit:generate` mirror conventions
  - **READ:** `.bkit/jsonl.md`: § Write Idiom and § Updating a Row
  - **DEPENDS ON:** 4
  - **DONE WHEN:** `pnpm bkit:generate` exits 0 (rebuilding `dist/`, mirroring `.bkit/cli.md`, `.bkit/prompts.md` and `.bkit/workflows.md`, confirming `.bkit/instructions.md` stays zero-drift without hand-edit regressions, updating reviewed `bkit-{build,ship}.none.txt` snapshots, leaving `git diff -- docs/capabilities.md DETAILS.md` clean, and rendering prompt/workflow copies across `.claude/`, `.cursor/`, `.codex/`, `.opencode/` and `.agents/`), `node dist/cli.js check` exits 0, `node dist/cli.js ledgers query --ledger=failures --key=build-installs-skills-that-no-code-writing-agent-is-told-to-open` reports `status: CLOSED`, and `pnpm bkit:test:file .bkit/core/engine/tools/instructions.test.ts .bkit/core/engine/tools/instructions-coverage.test.ts .bkit/core/engine/render/hosts.test.ts` passes
  - **TEST FIRST:** n/a — documentation updates, generated mirror sync and failure-ledger closure

<!-- bkit:task 5 end -->

<!-- bkit:group 1 end -->

### 🔒 Gate 2: Code Implementation Check

- [ ] **No bolt-on:** every `[NEW]` file traces to a `Reuse Inventory` `NEW` row.
- [ ] **Extensions landed:** every `EXTEND` landed in the artifact its row names.
- [ ] **No gate weakened:** no gate was weakened.
- [ ] **Red before code:** the tests step recorded every planned test of the group red, or as an `updated` existing test, before its code step ran. A later task that names an earlier task's test takes it over: the build reports the takeover and does not refuse it.
- [ ] **Tests unchanged:** every planned test case matches the lines its red row recorded, or a code step's `BLOCKED` line names the change for the owner.
- [ ] **Unproven tests:** each planned test with no proven red is cleared only by a human-committed `TEST EXCEPTION` field.
- [ ] **Gate 2 — Verified:** every box above is checked.

**Mandatory Tasks (Testing & Documentation):**

- [ ] **Verify test coverage against Derived Test Matrix:** each row's test is in one task's `DONE WHEN`.
- [ ] **Sweep existing tests:** broken tests are fixed, so the group gate can pass.
- [ ] **Sweep new tests:** every test a task's `DONE WHEN` names exists and passes.
- [ ] **Verify observability:** errors are logged and traced as `docs/observability.md` describes.
- [ ] **Update documentation:** the affected docs are rewritten to match.

### 🔒 Gate 3: Testing & Documentation Check

- [ ] **Docs updated:** every `Documentation Updates` row is done.
- [ ] **Docs index accurate:** `.agents/docs.md` is accurate.
- [ ] **Gate 3 — Verified:** every box above is checked.

## Verification Plan

### Automated Tests

- [ ] **Full Local Gate Suite:** `pnpm bkit:gate:static-unit-integration` and `node dist/cli.js check` pass.
- [ ] **Build Configuration:** `tsconfig.json` compiles `.bkit/core/engine/` to `dist/` while excluding `*.test.ts` and `*.integration.test.ts` (`tsconfig.test.json` type-checks test files), verified by `pnpm typecheck` and `pnpm bkit:check:dist`.
- [ ] **Unit — Brief & Summary Skill Handoff (`.bkit/core/engine/commands/workflow/context.test.ts`, `.bkit/core/engine/commands/workflow/summary.test.ts`, `.bkit/core/engine/tools/cli-doc.test.ts`):** covers `parseGroupSkills` path validation, `### Skills to read` rendering outside `workBytes` in code and test briefs, `skills` output parity, and `## Skills` / `## Pruned Skills` summary sections (with `design`/`plan`/`debug` regression checks) in isolated temporary directories.
- [ ] **Unit — Ship Skill Promotion & Prune (`.bkit/core/engine/commands/workflow/skills.test.ts`):** covers `bkit skills recommend` real historical `build-install-skills.md` detection, current-build `SKILL — read:` detection, Step 3–10 resume preservation, missing `.agents/skills.md` handling, and `bkit skills prune --artifact` with stubbed `npx skills`.
- [ ] **Unit — Prompt, Workflow, Instructions & Host-Render Invariants (`.bkit/core/engine/audits/workflows/workflow-shape.test.ts`, `.bkit/core/engine/audits/workflows/ship-invariants.test.ts`, `.bkit/core/engine/tools/instructions.test.ts`, `.bkit/core/engine/tools/instructions-coverage.test.ts`, `.bkit/core/engine/audits/repo/agent-text-ceiling.test.ts`, `.bkit/core/engine/render/hosts.test.ts`):** verifies prompt/workflow contracts, canonical 12 `ship-*` step keys, two-call `ship` summary invariant, instruction coverage, word-ceiling parity, and rendered prompt copies across Claude Code, Cursor, Codex, OpenCode and Antigravity.
- [ ] **Run all tests:** `pnpm test:coverage:unit` and `pnpm test:integration` pass.

### 🔒 Gate 4: Automated Verification Check

- [ ] **Gate 4 — Verified:** every Automated Tests box is checked, with proof (test output, a CLI result or an API response).

### Manual Verification

> [!CAUTION]
> **Owner-run acceptance checks, advisory only.** An unticked box blocks nothing: not the merge, and not plan approval. This is not a Gate 1 human-confirmation section.

- [ ] **Step 1:** On a scratch consumer checkout after `pnpm build`, install `bkit`, create a sample two-group plan and `docs/plans/202612/logs/1-demo/build-install-skills.md` with `## Skills by Group`, run `node dist/cli.js context brief --plan=docs/plans/202612/1-demo-plan.md --next --dir=docs/plans/202612/logs/1-demo`, and inspect `build-brief-1-1.md` to confirm `### Skills to read` sits under `## Where it fits` (outside `workBytes`) and lists only existing `.agents/skills/<skill>/SKILL.md` files.
- [ ] **Step 2:** In the same scratch checkout, inspect the installed copies of `bkit-build-install-skills` and `bkit-build-plan-tasks` across `.claude/agents/`, `.cursor/agents/`, `.codex/agents/`, `.opencode/agents/` and `.agents/plugins/bkit/agents/` to confirm all five host mirrors carry `## Skills by Group`, `Skills to read` and `SKILL — read:`.
- [ ] **Step 3:** In the same scratch checkout with an unlisted skill in `.agents/skills/` and a prior feature's `build-install-skills.md` recording it under `## Newly Installed`, run `node dist/cli.js skills recommend --fid=1-demo --month=202612 --artifact=docs/plans/202612/logs/1-demo/ship-prune-skills.md` followed by `node dist/cli.js skills prune --artifact=docs/plans/202612/logs/1-demo/ship-prune-skills.md`, re-run `skills recommend --artifact=...` once more to simulate a Step 3–10 resume, and confirm `ship-prune-skills.md` still marks the skill `recommend permanent` and `pruned` while `.agents/skills.md` is unchanged.
