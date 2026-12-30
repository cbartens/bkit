# Brief: group 1 — Evidence summaries in the diagnosis report

Plan: Evidence summaries in the diagnosis report Implementation Plan

## Why and what

### Context

The failure diagnosis agent is told to keep a running record of every hypothesis with a separate `Reason` entry, which a host can read as a request for private reasoning (#1272). A consumer reported two stops with `[reasoning_extraction]`. The trigger is not confirmed: this change removes the likely wording and does not claim to have reproduced the refusal.

### Narrative

The failure diagnosis agent delivers a concise, checkable diagnosis: observed symptoms, checks performed, redacted evidence, results, uncertainty and the recommended fix. Material negative results stay, so the next agent does not repeat failed attempts.

### Success Criteria

- The diagnosis prompt asks for each cause checked, the check, its evidence and its result. It names no ReAct block, no "Reason" entry and no running record.
- Refuted and inconclusive checks stay in the report, so the next round does not repeat them.
- The verdict lines, the `NORMAL` / `SOAK` routing, the hand-off to remediation and the resume checks work as before, and the gates still reject an incomplete report.
- The installed copies for all hosts match the source.
- A known lint failure and an inconclusive failure each give a complete report through the revised agent, with host and version recorded.

### Out of Scope

- The four other agents named under Evidence.
- Turning off or weakening any host safeguard.

The four agents are `bkit-design-review-1`, `bkit-design-review-2`, `bkit-design-spike` and `bkit-design-brainstorm-ideate-2`.

## Where it fits

- Group 1: Evidence summaries in the diagnosis report — this group
  - TASK 1: Replace the hypothesis record with a list of causes checked — open
  - TASK 2: Check the revised agent on two real failures — open

### Skills to read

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
- `.agents/skills/test-driven-development/SKILL.md`
- `.agents/skills/verification-before-completion/SKILL.md`

## The work

<!-- bkit:task 1 start -->

- [ ] **TASK 1:** Replace the hypothesis record with a list of causes checked
  - **UPDATE:** `.bkit/core/prompts/bkit-debug-failure-diagnose.md`: rename the report section `Hypotheses` to `Causes Checked`, still the last section, with one `Cause {N}` block per cause holding `Check`, `Evidence` and `Result` and no `Reason` entry. `Check` takes the test, command, file read or diff inspection, or a dismissal without a test; `Evidence` takes the quoted and redacted lines, or the key of the ledger row that settles a dismissal; `Result` stays `CONFIRMED`, `REFUTED` or `INCONCLUSIVE`, the last with what is still unknown. Reword the step that records every hypothesis to ask for one entry per cause checked, keeping its shared append and refuted-remain sentences and keeping inconclusive checks too. Point the three steps that name `Hypotheses` at `Causes Checked`. The new wording names only facts a reader can check, and the header, verdict, `Mode` and remediation text stay as they are
  - **UPDATE:** `.bkit/core/engine/audits/repo/agent-wording.test.ts`: scan the agent prompts for the old pattern, with one refused and one allowed example. The pattern is the word `ReAct` (case-sensitive), a heading that is exactly `Reason`, and an instruction to record every hypothesis or keep a running record; the `Mode Reasoning` and `Verdict Reasoning` headings pass. The allowed-example test also runs the scan over the real diagnosis prompt. Every existing pattern and exemption stays as it is
  - **UPDATE:** `.bkit/core/.bkit/prompts.md`: the `bkit-debug-failure-diagnose` row
  - **UPDATE:** `.bkit/instructions.md`: sync the reworded steps with `pnpm instructions:sync`, after the report-only run `pnpm exec tsx .bkit/core/engine/tools/instructions.ts` shows only the expected changes; edit by hand an entry whose line was removed
  - **UPDATE:** `docs/testing.md`: the `agent-wording.test.ts` row under § Key test files names the new scan
  - **UPDATE:** `scripts/gate/bkit-text-ceiling.json`: **If** the prompt word total shrinks → `pnpm bkit:text:ceiling lower --worktree`; **If** it grows past the ceiling → leave the file, stop and report the exact old and new counts
  - **READ:** `.bkit/authoring.md`: § All Agent-Read Files, § Prompts and Workflows, § Output Formatting, § Prompts Only and § Before You Save
  - **DONE WHEN:** no agent prompt matches the old pattern, `pnpm tsx .bkit/core/engine/cli.ts upgrade` has rendered every host copy, `bkit check` reports no drift, `pnpm bkit:text:ceiling check` exits 0, and `agent-wording.test.ts`, `instructions.test.ts` and `workflow-shape.test.ts` pass
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/repo/agent-wording.test.ts` `agent prompts ask for checks and evidence, not a running record of reasoning` fails on the ReAct block, the `Reason` heading and the record-every-hypothesis step being found in `bkit-debug-failure-diagnose.md`
    - `.bkit/core/engine/audits/repo/agent-wording.test.ts` `a short explanation of a verdict is allowed` fails on the diagnosis prompt, which keeps its one-line `Mode Reasoning` explanation, still being refused for its old blocks

<!-- bkit:task 1 end -->

<!-- bkit:task 2 start -->

- [ ] **TASK 2:** Check the revised agent on two real failures
  - **READ:** `.bkit/core/workflows/bkit-build.md`: § Step 13, how it calls the agent and reads its report
  - **READ:** `.bkit/core/workflows/bkit-debug.md`: § Step 6, how it calls the agent and reads its report
  - **DEPENDS ON:** 1
  - **DONE WHEN:** in a scratch project outside this repo with no remote, installed from this branch's packed tarball (`npm pack --ignore-scripts`) where `bkit install`, `bkit upgrade` and `bkit check` pass, on Claude, a small lint failure through Build and an inconclusive failure through Debug, each run once, each end in a complete report that the next step accepts, and a comment on #1272 records the host, its version and both results, with logs and errors redacted, kept apart from the static checks. **If** the host still stops the agent → that comment carries the redacted error and the issue stays open. **If** a run needs a remote, a tracker or a pull request → stop and report it
  - **TEST FIRST:** n/a — `@live` tier only: a live check against the host

<!-- bkit:task 2 end -->

### Reuse Inventory rows

<!-- prettier-ignore -->
| Capability | File | Search performed | Existing candidates | Decision | Justification |
| --- | --- | --- | --- | --- | --- |
| Refuse a request for a running record of reasoning in agent prompts | `.bkit/core/engine/audits/repo/agent-wording.test.ts` | Text search of `.bkit/core/prompts` for `ReAct`, `running record`, `private reasoning`, record-every-hypothesis wording and reason headings; `docs/capabilities.md` and `docs/testing.md` text search for wording checks; read the test file in full. Current practice (from memory): a repo-scan unit test, as this file already is | `agent-wording.test.ts` — covers prompt scanning (`mdIn`, `findHits`), misses this pattern | EXTEND | Add the pattern, one refused and one allowed example, and two tests |
| Report causes checked with check, evidence and result | `.bkit/core/prompts/bkit-debug-failure-diagnose.md` | `git grep -n -i -E 'hypothes\|ReAct' -- .bkit/core .bkit/instructions.md`; read the prompt in full | The `Hypotheses` section — covers check, evidence and result, adds a `Reason` entry and a running record | EXTEND | Rename the section, drop `Reason` and reword the step that fills it |

## Deviations

Run constraints from the manager's brief:

- Allowed files: the files that the issue's two tasks name; the installed copies that `upgrade` renders from them; `.bkit/version`; `dist/`, docs and ledger rows that a rule requires; the run's own plan files.
- Word limit: if `pnpm bkit:text:ceiling check` asks for a raise, stop and report the exact old and new counts. Do not trim unrelated text to make room.
- Task 2 (live check): use a throwaway project in a scratch folder outside this repo, with no remote, so nothing can be pushed. Run each of the two failures once and keep both small. If a run through the whole Build or Debug workflow turns out to need a remote, a tracker or a pull request, stop and report instead of building around it.
- Ask rules on this host: bkit's guard refuses some commands or edits once, including an edit it calls "outside the repository", and lets the identical retry through; read the refusal first. Any other refusal is final: report it word for word, and never try the same thing another way. Use plain shell syntax that bash and zsh both read, no zsh-only expansions, and no `rm` with a variable in its path.
- Forbidden: `git push` in any form, `gh pr create`, `gh pr merge`, `git commit` on `dev` or `main`, `bkit workflows handover --push`, `git stash`, `git reset --hard`, `git clean`. Subagents do not commit.
- Never touch the worktrees or branches of other builds.
- Start no other agents. Never finish while a background command of yours is still running: wait for it with short bounded checks of its log.
- Give each shell call one purpose. Start each test run once. Other builds run on this machine, so a test command may wait for a slot; that is not a failure.
