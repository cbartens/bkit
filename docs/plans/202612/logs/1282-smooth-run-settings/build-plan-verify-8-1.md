Verdict: CONCERNS
Failures: 1
Fixable: true
Tasks: none
Loosened: none

<!-- verdict:end -->

# Plan Verification

## Scope

Group 8

## Groups Verified

None

## Integration Gaps

None

## Previously Attempted

None

## Notes

- Task 18 is built except for comment lines inside the profile (see the log). Every other part of its `DONE WHEN` holds:
  - The strip removes every assignment and header of the `bkit` profile, empty headers included, unless a remaining line names it; then the profile stays whole.
  - A file with neither the profile nor bkit's values comes back byte-identical.
  - The sentence is in `.bkit/core/.bkit/providers.md` and its mirror, and the hash in `.bkit/version` matches the mirror.
  - `dist/install/codex-config.js` carries the same change. This was checked by reading and by running it on strings, not by a rebuild.
  - The last row of `codex-config-uninstall-leaves-permissions-without-selector` is `CLOSED`.
- Checks run: `vitest run .bkit/core/engine/install/codex-config.test.ts` passed 18 of 18. The real Codex program was not run.
- Test-first audit: `Enforced: true`, 0 gaps, 0 unproven, no `Updated tests` or `Already landed` section.
- Taken over: six tests from Tasks 1, 7 and 13. Their diffs change only what the strip is expected to leave inside the `bkit` profile, as the `DONE WHEN` allows, and every merge assertion stays.
- Decision record: `build-decision-1-6.md` (`Q71 B`, owner) orders this change. It accepts no gap.
- Outside this task, no gap: a file with `default_permissions = ":workspace"` and its own `[permissions.mine]` loses its selector. The merge replaces it with `"bkit"`, the strip removes that, and `[permissions.mine]` stays with nothing selecting a profile. By the knowledge row `codex-default-permissions-wins-over-sandbox-mode-in-one-file`, Codex 0.179.0 does not load such a file. Reproduced on strings, not in Codex, and not yet recorded in `docs/failures.jsonl`. `Q71 B` covers only the `bkit` profile's own lines, so it needs its own decision.
- Outside this task, no gap: the uninstall reason "codex config — holds only bkit entries" (`.bkit/core/engine/commands/install/uninstall.ts:487`) and the comment at `.bkit/core/engine/install/manifest.ts:518` still say that only bkit's own entries are removed.

## Identified Gaps Log

TASK 18: `.bkit/core/engine/install/codex-config.ts` `stripCodexConfigToml` — `DONE WHEN` says no line under `[permissions.bkit]` or its sub-tables is left, but the strip drops only headers and assignments, so a comment line inside the profile stays. Reproduced on strings with `dist/install/codex-config.js`: a merged file with `# our package cache` above `"~/.npm" = "write"` in `[permissions.bkit.filesystem]` keeps that comment, which then sits at the end of the table before it (`[mcp_servers.x]`); on a file that holds nothing else, the strip returns the comment instead of null, so uninstall does not delete the file. The new sentence in `.bkit/core/.bkit/providers.md` ("removes the whole `bkit` profile, your own lines in it included") is untrue for such a line. Close it by also dropping the comment lines between a removed profile header and the last entry of its section, keeping comments that stand above the next header outside the profile, with this case added to `removes the whole bkit profile unless a remaining line names it` — Fixable: true
