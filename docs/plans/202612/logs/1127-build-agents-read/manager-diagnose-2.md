Verdict: PASS
Mode: NORMAL

<!-- verdict:end -->

# Debug Failure Diagnosis

## Mode Reasoning

`NORMAL`: `git merge-tree` reproduces the conflict exactly, it sits in one hunk, and the resolution is a concrete keep-both text.

## CI Run

NOT CHECKED: this is a local resume rebase that stopped in Step 2 Worktree Setup. No CI run is involved, and the failure reproduces offline with `git merge-tree`.

## Prior Attempts Reviewed

None. The engine attempted the rebase twice (`rebase-resolve-log.md` lines 1-13 and 14-28), and both attempts stopped at the same pick `fcd621bef`. Neither was a fix attempt: the refusal is deterministic (`[bkit-rebase] REFUSE .bkit/core/engine/render/hosts.test.ts — not an append-only ledger, ...`). `manager-diagnose-1.md` covers a different failure (the changed-tests gate held for 3,600 s), not this conflict. No `Repeat tests` were supplied, and no decision record was supplied.

## Prior Knowledge

- 467-refused-rebase-aborted-in-command (decision): `bkit branches rebase` aborts a refused rebase itself, before writing its log and sentinel. Applied as the reason the branch is clean at `2a84f690d` with no rebase in progress, so no manual `--abort` is needed.
- de-17-bar-169-tiered-rebase-conflict-auto-recovery (decision): rebase conflicts are auto-resolved only for the routine tiers; anything else is refused. Applied as confirmation that the refusal is by design (`branches.ts:543` in `078cab0f8`, `docs/testing.md:994` "a code conflict beside them still refuse with the rule named"), not an engine bug.
- Knowledge ledger: 155 ACTIVE rows, coverage `clean`. No row matches a rebase test conflict or a model-ID fixture rename.
- No reverted commits touch `.bkit/core/engine/render/hosts.test.ts`. The search returned nothing, and a known hit (`73e6b09b3 Revert ...`) confirmed the search works. The repository is not shallow.
- Web research was not needed: the cause is internal and reproduced locally.

## Related Issues

None directly match. Checked with `gh issue list --search "rebase refused code conflict"`. The closest is #994 "Build cannot start when the planning branch outlived the plan close" (CLOSED), but that concerns plan-log conflicts, not a code or test conflict.

## Failures

One textual conflict, in one hunk, of `.bkit/core/engine/render/hosts.test.ts`. Reproduced read-only with `git merge-tree --write-tree --merge-base=fcd621bef~1 078cab0f8 fcd621bef` (exit 1, stages 1/2/3 = `9dca5f3ed` / `3fd623e1f` / `4324362e2`).

- **Hunk 1 (the only conflict), base lines 33-35:**
  - Dev (`f483e8207`) changed the line `const lookup = new Map([["a", "gpt-6-astra"]]);` to `const lookup = new Map([["a", "gpt-6.3-astra"]]);`.
  - The feature (`fcd621bef`) inserted a blank line and a 27-line top-level `it("renders build skill-mapping and SKILL — read instructions across all five hosts", ...)` block between `const effortMap = ...` and that same unchanged `const lookup` line.
  - The two edits touch adjacent lines, so git cannot place them and reports a conflict. Neither side edits the other's lines.
- **Auto-merged without conflict:**
  - The feature's import addition `applyEffortRemap,` at line 9.
  - Dev's three other hunks: `expect(t.model).toBe("gpt-6.3-astra")` at line 56, `formatModelPin(... "gpt-6.3-astra")` at line 78, and the `gpt-6.2-sol` pair at lines 1330-1331.
- **Later feature commits on the same file:** none. `git log 078cab0f8..HEAD -- .bkit/core/engine/render/hosts.test.ts` lists only `fcd621bef`.
- **Later stops on other files:** a whole-branch `git merge-tree --write-tree 078cab0f8 HEAD` also conflicts in `.bkit/core/.bkit/prompts.md`, `.bkit/prompts.md`, `.bkit/version`, `DETAILS.md`, `docs/capabilities.md` and `docs/testing.md`. The per-commit replay places these at `e10133f6d` (`.bkit/version` only) and `b4b62453c` (all six).
  - `branches.ts` treats `.bkit/version` (the install record), `docs/capabilities.md` (the registered generated register) and its embedding doc as routine.
  - It does not treat `.bkit/core/.bkit/prompts.md`, `.bkit/prompts.md` or `docs/testing.md` as routine, so after this conflict is resolved, the next resume rebase is expected to refuse again at `b4b62453c`. The per-commit replay run here is approximate because it uses `078cab0f8` as the base, not the partly rebased tree.

## Root Cause

- **Proximate cause:** dev commit `f483e8207` (a model-catalog bump) rewrote test fixture model IDs, including the `const lookup` line at `hosts.test.ts:34`. Feature commit `fcd621bef` inserted its new group 1 test immediately above that line. Adjacent-line edits from both sides are a textual conflict.
- **Is it mechanical?** Yes. Dev's change does not contradict what the group 1 test asserts:
  - The new test's assertions are only `expect(text).toContain(instruction)` for `## Skills by Group`, `Skills to read` and `SKILL — read:` (plan Derived Test Matrix row, plan line 104: "preserve `## Skills by Group`, `Skills to read` and `SKILL — read:` across all five supported hosts"). Model IDs play no part in them.
  - The new test builds its own `models` map with `"gpt-6-astra"`. On dev, `gpt-6-astra` is still listed in `OPENCODE_AT_BAR_MODELS` (`hosts.ts:147` at `078cab0f8`). None of the five renderers throws or validates a model ID (`grep throw` in dev `hosts.ts` finds none), so the old ID renders the same way it did before.
  - Dev's only edits to the prompt sources the test reads (`bkit-build-plan-tasks.md` and `bkit-build-plan-tests.md`, from `9324981b4`) change the shared `Runbook tasks` bullet. They do not touch the asserted strings.
- **Design fragility:** the feature placed its `it(...)` at top level, between two module constants, not inside a `describe` near the end of the file. That position puts it next to fixture lines that model bumps rewrite.
- **Contributing factor:** the engine's routine tiers deliberately exclude code and test files (`branches.ts:543`), so any such conflict goes to the Failure Path for a hand resolution.

## Rot Signals

None

## Recommended Remediation

1. **Resolve `.bkit/core/engine/render/hosts.test.ts` (Hunk 1) by keeping both sides.** The merged lines 33-62 must read, in order:
   - line 33: `const effortMap = parseEffortMap(path.join(getBkitDocsRoot(), "prompts.md"));`, unchanged.
   - Then the blank line and the feature's whole `it("renders build skill-mapping and SKILL — read instructions across all five hosts", () => { ... });` block, verbatim from `fcd621bef`, including `const models = new Map(names.map((name) => [name, "gpt-6-astra"]));`.
   - Then dev's line `const lookup = new Map([["a", "gpt-6.3-astra"]]);`. Drop the feature side's copy `const lookup = new Map([["a", "gpt-6-astra"]]);`, which is only the unchanged base line.
   - Then `const md = ...`, unchanged.

   Leave the auto-merged hunks as git wrote them. Do not change `"gpt-6-astra"` inside the feature test: that edit is not needed to keep either side's intent.
2. **Expect a second stop at `b4b62453c` and resolve it mechanically, keeping both sides:**
   - `.bkit/core/.bkit/prompts.md`: take dev's table block, which has the new model columns (`gpt-6.3-astra` / `gpt-6.2-sol`). Then reapply the feature's purpose-column wording on its four rows: `bkit-build-install-skills` (adds "and maps SKILL.md paths per group"), `bkit-build-plan-tests`, `bkit-build-plan-tasks` and `bkit-build-plan-gaps-remediate`.
   - `.bkit/prompts.md`: this is a rendered mirror. Re-render it from the source with `pnpm tsx .bkit/core/engine/cli.ts upgrade`, or apply the same row merge.
   - `docs/testing.md`: keep dev's settings row edit (`workflows.worktrees.copy`) and the feature's `workflow-shape.test.ts` row addition ("Build skill mapping/read logs, Gate 6 mapping, holistic skill input and two ship summary calls.").
   - `.bkit/version`, `DETAILS.md` and `docs/capabilities.md` are routine tiers, which the engine resolves.

## Out-of-Scope Recommendations

- `.bkit/core/engine/render/hosts.test.ts`: as a follow-up, the new group 1 test could move inside a `describe` block, and its fixture model could use the current `gpt-6.3-astra`. This would only be for consistency with dev, and the merge needs neither change.

## Blast Radius

Localised. The resolution changes one test file and the text of the next-stop docs. No loader, schema, public contract or shared utility changes.

## Suggested Tests

None new. The resolved file already holds both the feature's group 1 test and dev's updated fixtures. Running `hosts.test.ts` on the resolved tree is the regression check.

## Verification Commands

- `git diff --check` on the resolved file. It must show no remaining `<<<<<<<` / `=======` / `>>>>>>>` markers.
- `pnpm exec vitest run .bkit/core/engine/render/hosts.test.ts`: the group 1 test and dev's `applyCodexAgent` / `formatModelPin` / OpenCode clamp tests must all pass.
- `pnpm exec vitest run .bkit/core/engine/render/models.test.ts`, as a check on dev's catalog changes in the same area.
- After the full rebase: `git merge-tree --write-tree 078cab0f8 HEAD` must report no conflicts, which means the branch is a fast-forward of dev.

## Hypotheses

### Hypothesis 1: The conflict is purely positional: the feature inserted a block next to a line dev edited

#### Reason

Both sides changed `hosts.test.ts`. The refusal names only that file, and the conflict reason does not say which lines clash.

#### Act

`git diff fcd621bef~1 fcd621bef -- .bkit/core/engine/render/hosts.test.ts`, `git diff 2e781011c 078cab0f8 -- .bkit/core/engine/render/hosts.test.ts`, then `git merge-tree --write-tree 078cab0f8 fcd621bef` and a read of the merged blob around the markers.

#### Observe

```
<<<<<<< 078cab0f8
const lookup = new Map([["a", "gpt-6.3-astra"]]);
=======

it("renders build skill-mapping and SKILL — read instructions across all five hosts", () => {
...
});
const lookup = new Map([["a", "gpt-6-astra"]]);
>>>>>>> fcd621bef
```

The dev side is `-const lookup = new Map([["a", "gpt-6-astra"]]);` / `+const lookup = new Map([["a", "gpt-6.3-astra"]]);`. The feature side is `@@ -31,6 +32,34 @@` (pure additions above the unchanged `const lookup` line). The output shows `CONFLICT (content): Merge conflict in .bkit/core/engine/render/hosts.test.ts`, and the other hunks auto-merged.

#### Result

CONFIRMED: the conflict is one hunk of adjacent edits, and neither side modifies the other's lines.

### Hypothesis 2: Dev's model-ID bump contradicts the feature test's `gpt-6-astra` fixture

#### Reason

Dev renamed every `gpt-6-astra` in `hosts.test.ts` to `gpt-6.3-astra`. The feature test pins `gpt-6-astra` in its own `models` map, so it could depend on a model that dev retired.

#### Act

Read dev `hosts.ts` (`git show 078cab0f8:.bkit/core/engine/render/hosts.ts`) for `throw` and for model lists, and read the plan's Derived Test Matrix row for this test.

#### Observe

Dev `hosts.ts`: `147:  "gpt-6-astra",` and `148:  "gpt-6.3-astra",` in `OPENCODE_AT_BAR_MODELS`. There are no `throw` matches. The feature test's assertions: `for (const instruction of required.get(name)!) expect(text).toContain(instruction);`. Plan line 104: "preserve `## Skills by Group`, `Skills to read` and `SKILL — read:` across all five supported hosts".

#### Result

REFUTED: the model ID only fills the pin, which the test never asserts on, and dev keeps `gpt-6-astra` as a valid at-bar model.

### Hypothesis 3: Dev changed the prompt sources the test reads, so the asserted strings could be gone

#### Reason

The test reads four `.bkit/core/prompts/bkit-build-*.md` files from disk. A dev edit there would change the outcome even with a clean text merge.

#### Act

`git diff --stat 2e781011c 078cab0f8 -- .bkit/core/prompts/bkit-build-install-skills.md ... bkit-build-plan-gaps-remediate.md .bkit/core/engine/render/`, then the diff for the two prompts that changed.

#### Observe

`.bkit/core/prompts/bkit-build-plan-tasks.md | 2 +-` and `.bkit/core/prompts/bkit-build-plan-tests.md | 2 +-`, both from `9324981b4 refactor(bkit-settings-layout)`. Each changes only the `- **Runbook tasks:** ...` bullet.

#### Result

REFUTED: dev's prompt edits do not touch `Skills to read`, `SKILL — read:` or `## Skills by Group`.

### Hypothesis 4: Once this hunk is resolved, the resume rebase completes with no further stop

#### Reason

The brief asks whether a later feature commit would conflict next.

#### Act

`git log 078cab0f8..HEAD -- .bkit/core/engine/render/hosts.test.ts`, `git merge-tree --write-tree --name-only 078cab0f8 HEAD`, a per-commit `git merge-tree --merge-base=$c~1 078cab0f8 $c` loop, and `REGISTERS` / `INSTALL_RECORD` in dev `branches.ts`.

#### Observe

The only feature commit on `hosts.test.ts` is `fcd621bef`. The whole-branch merge shows `CONFLICT (content)` in `.bkit/core/.bkit/prompts.md`, `.bkit/core/engine/render/hosts.test.ts`, `.bkit/prompts.md`, `.bkit/version`, `DETAILS.md`, `docs/capabilities.md` and `docs/testing.md`. In the per-commit loop, `e10133f6d ... rc=1  .bkit/version` and `b4b62453c ... rc=1` list all six docs. `branches.ts`: `export const INSTALL_RECORD = ".bkit/version";` and `REGISTERS` key `"docs/capabilities.md"`.

#### Result

REFUTED: no later commit touches `hosts.test.ts`, but `b4b62453c` is expected to stop the rebase again on `.bkit/core/.bkit/prompts.md`, `.bkit/prompts.md` and `docs/testing.md`. All three are mechanical row-level keep-both merges.

### Hypothesis 5: The engine refusal is a `bkit branches rebase` bug

#### Reason

A refusal on a test file could be a missing routine tier.

#### Act

Read `docs/testing.md:994` and `branches.ts:543` at `078cab0f8`, and the decisions `467-refused-rebase-aborted-in-command` and `de-17-bar-169-tiered-rebase-conflict-auto-recovery`.

#### Observe

`docs/testing.md:994`: "a code conflict beside them still refuse with the rule named, refuse-before-mutate". `branches.ts:543`: "not an append-only ledger, a recognised lockfile, a generated register, a doc embedding one, the install record or a plan file of this feature's own branch".

#### Result

REFUTED: refusing a test-file conflict is the documented design, and the resolution belongs to a hand or subagent resolver.
