Verdict: PASS
Failures: 0
Fixable: false
Tasks: 10, 11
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

- **TASK 10 (satisfied):** `"git push --force-with-lease*": "ask"` sits immediately after `"git push --force*": "deny"` and `"git push -f*": "deny"`, and ahead of all anywhere-force deny rows (`"git push --force *"`, `"git push * --force"`, `"git push * -f*"`, `"git push * +*"`, and short-cluster `-*f*` rows) in `.bkit/shared/.opencode/opencode.json` (L74-105), its `.opencode/opencode.json` mirror (L155-186, hash updated in `.bkit/version`), and `.bkit/instructions.md` (L9880-9911). The `TEST FIRST` test `force-push flags combined with --force-with-lease stay denied in permission.bash` in `.bkit/core/engine/install/modules/opencode.integration.test.ts` covers all five combined force-push commands both before and after merging an old consumer config and is proved `red` -> `passed` in `build-tests-green-5-1.md`. Both existing key-order assertions in `opencode.integration.test.ts` (L567-570, L612-615; updated via Group 6 takeover tasks 12 and 13 and present in `build-diff-5-1.md`) match the new placement.
- **TASK 11 (satisfied):** `decideShell` in `.bkit/core/.codex/hooks/bkit-guardrails.cjs` (L85-89) and its `.codex/hooks/bkit-guardrails.cjs` mirror (L2636-2640, hash updated in `.bkit/version`) build the `adviseOnceDelivery` signature as `JSON.stringify([v.tier, ctx && ctx.cwd ? ctx.cwd : "", c])`, with `ctx` supplied by `hookContext(payload)`. The `TEST FIRST` test `holding an ask-tier command in one cwd does not let the first call in another cwd pass on Codex` in `.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts` verifies that an abandoned hold in `dirA` still holds the first call in `dirB` and allows the identical retry in `dirB`, and is proved `red` -> `passed` in `build-tests-green-5-1.md`.
- **Test-first audit (`build-tests-green-5-1.md`):** `Enforced: true`, `Verdict: PASS`, `Gaps: 0`, `Unproven: 0`. No gaps, loosened tests, taken-over entries, or unproven tests reported.
- **Decision records (`build-decision-1-1.md`, `build-decision-1-2.md`):** Prior-group decisions (Groups 2 and 3); no Group 5 gaps depend on them.

## Identified Gaps Log

None
