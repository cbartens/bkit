Verdict: CONCERNS
Failures: 1
Fixable: true
Tasks: 14
Loosened: none

<!-- verdict:end -->

# Plan Verification

## Scope

Group 5

## Groups Verified

None

## Integration Gaps

None

## Previously Attempted

None

## Notes

- TASK 14 satisfied. `codex execpolicy check --rules .codex/rules/bkit.rules` (codex-cli 0.166.0) returns `forbidden` for `git push -fu|-fv|-fq|-f4 origin dev` and no match for `git push origin dev`. The `CANONICAL_REPRESENTATIVES` row no longer carries `hostSurface: { codex: "allow" }`. `.codex/rules/bkit.rules` equals `buildCodexRules()` output, and `verifyShellPermissionParity()` returns `[]`. The `-f<letter>` clusters come from a new helper, `gitLeadingClusterSpellings`, with its own `prefix_rule`, not from `gitFlagSpellings` as the DONE WHEN worded it. Judged satisfied: `gitFlagSpellings` also feeds `cursorEntriesForDenyRule`, and Cursor already denies these through `Shell(git:push* -f*)`, so the separate helper leaves Cursor's output unchanged and meets every checkable part.
- TASK 15 code satisfied. Codex forbids `-nm`, `-nam`, `-nF` and the rest, `git commit -mn x` stays allowed, and the hook denies every extra listed cluster (`-ne`, `-ni`, `-no`, `-np`, `-nS`, `-nu`), so Codex denies nothing the hook allows. `.bkit/core/.bkit/providers.md` and its mirror `.bkit/providers.md` name the longer clusters as left to the hook. The one gap: the plan's Narrative table Codex `no-verify` cell was not updated.
- Test-first audit `build-tests-green-5-1.md`: Enforced true, 0 gaps, 0 unproven, no taken-over, updated or already-landed tests.
- Test run, started 13:38:30: `pnpm exec vitest run .bkit/core/engine/install/shell-permissions.test.ts` exited 0 with 22/22 tests passing. A tsx probe script (`tmp/verify-5-1.ts`, now deleted), started 13:38:59, exited 0.
- The decision records `build-decision-1-1/2/3.md` cover groups 1, 3 and 4, not group 5.

## Identified Gaps Log

TASK 15: DONE WHEN asks that any longer `-n`-first cluster left unlisted be named as left to the hook in the Narrative table Codex `no-verify` cell too; `.bkit/core/.bkit/providers.md` names it, but `docs/plans/202612/1171-use-each-host-plan.md:50` Codex cell still reads only "partly: also only the flag right after the subcommand" while `git commit -nvm x` stays `allow` in `.codex/rules/bkit.rules` and `deny` in the hook — Fixable: true
