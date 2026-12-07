Verdict: CONCERNS
Failures: 2
Fixable: true
Tasks: 1, 2, 4
Loosened: none

<!-- verdict:end -->

# Plan Verification

## Scope

Group 1

## Groups Verified

None

## Integration Gaps

None

## Previously Attempted

None

## Notes

- Judged against `build-diff-1-1.md` (changes since group 1 started) and the brief `build-brief-1-1.md`; no `Deviations` section, no decision records, no earlier verify or remediation logs.
- Test-first audit `build-tests-green-1-1.md`: `Enforced: true`, `Verdict: PASS`, `Gaps: 0`, `Unproven: 0`; all 11 planned tests red then passed. No `Taken over`, `Unproven`, `Updated tests` or `Already landed` sections, so nothing to decide there.
- Test run per `build-plan-tasks-1-log.md`: rerun 2 (21:24:55-21:59:06) exit 0, 0 failures. Run 2's vitest worker SIGSEGV in `guardrails-tiers.test.ts` is the known flake `vitest-worker-sigsegv-guardrails-tiers-test-passes-on-rerun` in `docs/failures.jsonl`, not a gap. I ran no tests.
- Derived Test Matrix rows 1-12 (tasks 1-5) each have their test in a group 1 task's `DONE WHEN` / `TEST FIRST` and in the diff. Rows 13-14 belong to task 7 (group 2).
- TASK 1 satisfied: `rmRootLiterals` renders exact roots on Claude and OpenCode, OpenCode `chmod -R 777 /` and `chmod -R 777 / *`, `/*` canonical rows set to `surface: "allow"`, the three `/tmp/x` / `~/x` allow rows added; existing tests it broke (`opencode.integration.test.ts`, `index.integration.test.ts` permissions-parity rows) updated in the same group.
- TASK 2 satisfied: `backstop: false` dropped on `git-stash-drop` (source and every hook mirror), `tierTable` loaded, `backstopTierRows` + `gitSubGlobs` render on Claude and OpenCode, canonical stash rows updated.
- TASK 3 not ticked (gap logged): file written by `runCodexModule` and `runUpgradeCommand`, `CODEX_MANIFEST` row present, integration test covers install / drift / uninstall. I re-ran `codex execpolicy check` (codex-cli 0.166.0) on the rendered file: `git push --force origin HEAD`, `git commit --no-verify --allow-empty -m x` and `git stash drop` are `forbidden`, `git push origin HEAD` has no match, and `rm -rf '/*'` has no match, which is the logged gap.
- TASK 4 satisfied: `buildCursorShellDeny`, `evaluateCursorShellVerdict`, `writeCursorCliPermissionsArtifact` writes `deny: buildCursorShellDeny()`; `.cursor/cli.json` regenerated.
- TASK 5 not ticked (gap logged): surface loop, `opts.extra`, Antigravity hook-only and per-host `hostSurface` overrides are in place, and the DONE WHEN tests pass, but the row-coverage half of the check is true by construction.
- The repo's own `.claude/settings.json` and `.opencode/opencode.json` still carry the old `/*` root rows (kept as unknown entries by the merge). That is the job of TASK 7's migration in group 2, not a group 1 gap.

## Identified Gaps Log

2 gaps.
TASK 3: `buildCodexRules` in `.bkit/core/engine/install/shell-permissions.ts` builds the root-delete pattern from `rmRootLiterals(rule)`, which drops the `/*`, `~/*`, `$HOME/*` and `${HOME}/*` roots, so `.codex/rules/bkit.rules` has `["rm", ["-rf", "-fr"], ["/", "~", "~/", "$HOME", "$HOME/", "${HOME}", "${HOME}/"]]` and `codex execpolicy check --rules .codex/rules/bkit.rules -- rm -rf '/*'` prints `{"matchedRules":[]}`. The plan keeps them on Codex: TASK 3 UPDATE says `[<every root glob of the row, as a literal token>]`, the Open Questions say "Codex matches literal tokens, so its rules file keeps them", and the Edge Cases say Codex's rules file denies `rm -rf /*` too. Fix: add the row's `rootGlobs` as literal tokens to the Codex pattern, set `hostSurface: { codex: "deny" }` on the `/*` rows of `CANONICAL_REPRESENTATIVES`, and the tests step drops the contradicting `expect(JSON.stringify(rmRoots[0])).not.toContain("/*")` in `.bkit/core/engine/install/shell-permissions.test.ts` `codex rules › buildCodexRules writes one forbidden prefix_rule per rendered row, each with match and not_match examples` — Fixable: true
TASK 5: the row-coverage check in `verifyShellPermissionParity` cannot report a real gap: every host's `rendered` set is the table's own id list (`renderedIds`, not what that host's builder emitted), `hookOnly` is derived from the same tables, and `allIds` is their union, so a row is never "neither rendered nor on the hook-only list" unless a test passes `dropHookOnly`. A row a host builder emits nothing for (for example a new `kind` missing from the `switch` in `buildCursorShellDeny`, which has no default) still counts as rendered. The UPDATE field asks for each surface "with its rendered entries" and each row "rendered on that host"; derive each host's rendered ids from the row ids its builder actually emitted — Fixable: true
