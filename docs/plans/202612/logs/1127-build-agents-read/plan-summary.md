Verdict: CONCERNS
Failures: 0
<!-- verdict:end -->

# Plan Summary

## Verdict

CONCERNS

- 5 deferral(s) from this run remain open

## Steps

<!-- prettier-ignore -->
| Step | Verdict | Failures | Attempts | Artifact |
| --- | --- | --- | --- | --- |
| plan-start-workflow | - | - | 1 | - |
| plan-worktree-setup | - | - | 1 | `docs/plans/202612/logs/1127-build-agents-read/plan-input-1.md` |
| plan-generate | - | - | 1 | `docs/plans/202612/logs/1127-build-agents-read/plan-v1-draft.md`, `docs/plans/202612/logs/1127-build-agents-read/plan-generate-check.md` |
| plan-fetch-context | - | - | 1 | `docs/plans/202612/logs/1127-build-agents-read/related-deferrals.md`, `docs/plans/202612/logs/1127-build-agents-read/related-failures.md`, `docs/plans/202612/logs/1127-build-agents-read/plan-related-issues.md` |
| plan-review | CONCERNS | 11 | 1 | `docs/plans/202612/logs/1127-build-agents-read/plan-review-1.md`, `docs/plans/202612/logs/1127-build-agents-read/plan-review-2.md`, `docs/plans/202612/logs/1127-build-agents-read/plan-scope-check.md` |
| plan-apply-review | PASS | - | 1 | `docs/plans/202612/logs/1127-build-agents-read/plan-v2-reviewed.md`, `docs/plans/202612/logs/1127-build-agents-read/plan-update-check.md` |

## Resolved Findings

- plan-review CONCERNS, resolved by plan-apply-review

## Assessment History

<!-- prettier-ignore -->
| Step | Verdict | Attempt | Artifact |
| --- | --- | --- | --- |
| plan-start-workflow | - | - | - |
| plan-worktree-setup | - | - | `docs/plans/202612/logs/1127-build-agents-read/plan-input-1.md` |
| plan-generate | - | 1 | `docs/plans/202612/logs/1127-build-agents-read/plan-v1-draft.md`, `docs/plans/202612/logs/1127-build-agents-read/plan-generate-check.md` |
| plan-fetch-context | - | 1 | `docs/plans/202612/logs/1127-build-agents-read/related-deferrals.md`, `docs/plans/202612/logs/1127-build-agents-read/related-failures.md`, `docs/plans/202612/logs/1127-build-agents-read/plan-related-issues.md` |
| plan-review | CONCERNS | 1 | `docs/plans/202612/logs/1127-build-agents-read/plan-review-1.md`, `docs/plans/202612/logs/1127-build-agents-read/plan-review-2.md`, `docs/plans/202612/logs/1127-build-agents-read/plan-scope-check.md` |
| plan-apply-review | PASS | 1 | `docs/plans/202612/logs/1127-build-agents-read/plan-v2-reviewed.md`, `docs/plans/202612/logs/1127-build-agents-read/plan-update-check.md` |

## Acceptance Scenario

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
| An unlisted skill was installed in an earlier build whose `## Newly Installed` used historical prose or display titles (`.agents/skills/<skill>/`, leading `` - `<skill>` `` with `@Hook Development`, or prose containing `@latest`) | `priorBuildInstalls` matches `.agents/skills/<skill>` paths and leading bullet skill slugs while ignoring package `@latest` tags and display titles, finding the earlier install even after `skills-lock.json` was pruned before merge |
| An unlisted skill was installed for the first time in this build and read by `@bkit-build-plan-tasks`, vs installed and read by no agent | The read skill is marked `recommend permanent` citing the group log that read it; the unread skill is marked `don't promote` |
| `/bkit-ship` resumes at Steps 3–10 after an earlier attempt already pruned unlisted skills into `ship-prune-skills.md` | Re-running `skills recommend --artifact` and `skills prune --artifact` preserves the existing `ship-prune-skills.md` rows instead of overwriting them with `None.`, so `ship-summary.md` retains the recommendations |
| `.agents/skills.md` is missing at ship Step 7, `npx skills remove` fails on one skill, or `skills recommend` / post-prune `workflows summary` exits non-zero | `skills recommend` and `skills prune` warn on stderr and exit 0 (`skipped: "no-registry"` when missing), `ship-summary.md` records `failed (still installed)` beside the recommendation when removal failed, and Step 7 narrates any warning and continues without blocking the ship |

## Open Questions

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

## Risks and Action Items

None

## Recommended Next Step

```text
/bkit-build #1127
```

Or, to address the reasons first: `/bkit-plan #1127`
