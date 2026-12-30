Verdict: CONCERNS
Failures: 1
Fixable: true
Tasks: 25
Loosened: none

<!-- verdict:end -->

# Plan Verification

## Scope

Group 9

## Groups Verified

None

## Integration Gaps

None

## Previously Attempted

None

## Notes

- **Task 25, satisfied:** a separate probe on source and `dist/` took all 16 hook test files, copied into a scratch repository. In each file it tried 6 or 7 sampled lines and one deletion of the whole file. Every removed line, changed line and deleted file was refused, and every added line was accepted. `preflight-sh`, `readguard-parity` and `session-rules-advisory` are readable, so no exception was needed. The exit code 7 and the `FAIL` verdict are proved by the planned tests on four file names; the other files share the same function.
- **Task 27, one gap:** the pattern itself is right. Against commit `937087c2a`, over 15638 tracked files, no old match is lost and only `.bkit/allowlist.json` is new. In `decisions apply`, the file or the block in the question gives exit 7, and `.agents/context.md` alone stays with the manager. Only the reason is not read there.
- **Origin of the gap:** `decisions apply` reads no reason for any owner-only file: a reason naming `.claude/settings.json` is accepted too. Task 21 of the plan describes that behaviour. The planned tests cover the reason for `decisions record` only, so they pass. If the manager meant the reason for `decisions record` only, the `DONE WHEN` sentence is what is wrong, and that is the manager's call.
- **Log claims:** the task log's comparison holds when repeated against the commit before the group: 661 decision items, 0 lost, 1 newly the owner's. The small count differences come from log files committed since.
- **Checks run:** the three planned test files and `ask-point-authority.test.ts`, 692 of 692 passed. Lint and Prettier on the five changed source and test files, `pnpm typecheck` and `pnpm bkit:text:ceiling check` (6095, 89731, 59146) passed.
- **Not run:** `node dist/cli.js tests changed --fallback=bkit:gate:static` was refused in the code step and was not run here. No build was run; the source and `dist/` patterns are equal at runtime.
- **Nothing loosened:** the three test files only gained lines, and no guard, must-block case or text ceiling changed in the group. The test-first audit has no gaps, unproven, taken-over or updated tests.
- **Sensitive files:** `build-decision-1-1.md` Q1 (owner, Q26 A) covers `open-decision.ts` and `decisions.ts`.
- **Outside the tasks, no gap:** the refusal text of `decisions record`, its exit-code help and the two `sensitive-file` rows in `.bkit/core/.bkit/workflows.md` list the owner-only file kinds without the network allowlist.

## Identified Gaps Log

TASK 27: `.bkit/core/engine/commands/workflow/decisions.ts` (the `--by=manager` path of `decisions apply`) — `DONE WHEN` sends a manager answer whose reason names `.bkit/allowlist.json` or `allowed-domains` to the owner in `decisions apply` too, but `apply` never tests `--reason`: `Fix now` on `.agents/context.md` with `--reason="adds a host to allowed-domains"` exits 0 and writes a manager row (expected exit 7 and no row); `decisions record` refuses the same reason — Fixable: true
