Verdict: PASS
Failures: 0
Redesign: false

<!-- verdict:end -->

# Plan Review

Lens: Tightness — task dependency order, design-coverage.

## CRITICAL

None

## OPTIONAL

- **Related Issues misses two open issues that edit the same functions and test file.** The plan says the tracker search was inconclusive, but `plan-related-issues.md` was refreshed by `plan-fetch-context` after `plan-generate` ran, and it now holds #1282 and #1279. Both plan edits to `alignmentFindings` / `detectUserHostSettings` in `host-permissions.ts` and to `host-permissions.test.ts`. #1282 (on hold) passes `cwd` to `detectUserHostSettings`, removes the Codex `approval-policy` advisory and replaces the `approval_policy = "untrusted"` test. #1279 asks for Cursor and OpenCode readable-settings checks in the same file, which Tasks 1-2 deliver. Add both to `Related Issues` and to `Pre-Flight` § Prerequisite Plans, name the landing-order overlap (same functions, same test file; whichever lands second merges), and say that #1279 can reuse the Cursor and OpenCode findings from Tasks 1-2 instead of planning them again.
  **Location:** `docs/plans/202612/logs/1143-guard-refuse-instead/plan-v1-draft.md:21-26`, `:229`
  **Confidence:** likely
  **Evidence:** `status.jsonl` step order (`plan-generate` at lines 1043-1051, `plan-fetch-context` at 1058); `plan-related-issues.md:363-381` (#1282 Task 2, `host-permissions.ts` UPDATE and test replacement), `:1758-1762` and `:1795-1800` (#1279 success criteria and Task 1 on `host-permissions.ts`); a search of `plan-related-issues.md` for "inconclusive" returns nothing, corroborated by a second search for "search" lines.

- **Q3 leaves out #1234's conditional Cursor row and #1279's claim on the exemption.** #1234 also writes a `--by=owner` ask row into `.cursor/cli.json` "if Cursor CLI supports a project-level ask rule". `readLocalAsks` reads `.cursor/cli.json` through `jsonAsks`, the function Task 2 edits, so that row would show as a second misleading `host-local-ask-cursor-cli-json` advisory. The Q3 premise says only the Codex row would be reported. #1279 Task 1 also plans "exempting #1234 `--by=owner` ask rows from stray-ask friction" in `host-permissions.ts`, which is a fourth option that Q3 does not offer. Name the conditional Cursor row in the premise, and add the option that #1279 owns the exemption.
  **Location:** `docs/plans/202612/logs/1143-guard-refuse-instead/plan-v1-draft.md:153-159`
  **Confidence:** likely
  **Evidence:** `plan-related-issues.md:1692` (#1234 host files, Cursor conditional), `:1797` (#1279 exemption); `.bkit/core/engine/checks/after/host-permissions.ts:179-183`, `:201` (`LOCAL_CURSOR` read through `localJsonAsks` → `jsonAsks`).

- **Task 3 leaves `.bkit/version` out of its UPDATE lines.** `pnpm tsx .bkit/core/engine/cli.ts upgrade` re-pins the canonical hash of `.bkit/providers.md`, so Task 3 changes `.bkit/version` too, and an uncommitted re-pin shows as drift in `bkit check`. Other plans in this repo list it in the upgrade task. Add `**UPDATE:** \`.bkit/version\`: the canonical hash of \`.bkit/providers.md\` re-pinned by the upgrade`.
  **Location:** `docs/plans/202612/logs/1143-guard-refuse-instead/plan-v1-draft.md:421-423`
  **Confidence:** likely
  **Evidence:** `.bkit/version:211` (`".bkit/providers.md": "6e6812bb…"`); `docs/plans/202612/1041-host-neutral-install-plan.md:593` (same UPDATE line in that plan's upgrade task).

- **Task 3's `dist/` check for `permissions` already passes today.** `dist/checks/after/host-permissions.js` already contains `permissions`, so this part of `DONE WHEN` proves nothing about Task 2 reaching `dist/`. Only `approval-mode` (Task 1) and the dogfood OpenCode advisory prove the rebuild. Drop the `permissions` string check, or replace it with a literal that only the V2 branch adds.
  **Location:** `docs/plans/202612/logs/1143-guard-refuse-instead/plan-v1-draft.md:425`
  **Confidence:** proven
  **Evidence:** a search of `dist/checks/after/host-permissions.js` for `permissions|approval-mode|effect` counts 9 hits, and a search for `approval-mode|effect` finds only `effect` (line 250), so `permissions` is already present before the change.

- **No test row covers the new Cursor branch on a file that cannot be parsed.** The Edge Cases row "`~/.cursor/cli-config.json` is not valid JSON → No finding" and Process Sketch bullet 5 describe a behaviour of new code. No test row proves that the Cursor branch sits after the `parseObject` null return. Add the invalid-JSON value to the second Task 1 test (matrix row 2) instead of adding a new test.
  **Location:** `docs/plans/202612/logs/1143-guard-refuse-instead/plan-v1-draft.md:56`, `:79`, `:97`
  **Confidence:** likely
  **Evidence:** `.bkit/core/engine/checks/after/host-permissions.ts:288-289` (`parseObject` null return ahead of the per-host branches); the only invalid-JSON test is the OpenCode one in `host-permissions.jsonc.test.ts:75-78`.

- **The second `[check this first]` assumption is checked only after the build.** If `"unrestricted"` turns off the guard hook, Task 1's action text must name `"auto-review"` instead. The only check is Manual Verification Step 2, which runs after the build and blocks nothing. Either make it an owner check before Gate 1, or have Task 1's DONE WHEN note that the action text is provisional until Step 2 settles it. Decision `1143-cursor-live-check-no-login` means the agent cannot run that check itself.
  **Location:** `docs/plans/202612/logs/1143-guard-refuse-instead/plan-v1-draft.md:139`, `:386`, `:479`
  **Confidence:** likely
  **Evidence:** plan `Open Questions & Assumptions` second assumption; `Manual Verification` caution block ("An unticked box blocks nothing"); `related-decisions.md:19669`.

- **The Edge Cases do not cover an OpenCode V2 ask that a later rule overrides.** The plan cites the V2 `permissions` array as "Ordered tool permission rules", so a later `allow` for the same `action` and `resource` makes an earlier `ask` dead, but `jsonAsks` would still list it. The V1 map has the same limit today. Add an Edge Cases row that states the accepted behaviour (listed anyway, as an advisory), so the builder does not invent ordering logic.
  **Location:** `docs/plans/202612/logs/1143-guard-refuse-instead/plan-v1-draft.md:72-87`
  **Confidence:** possible
  **Evidence:** plan `Reuse Inventory` row 2 (`:291`, "Ordered tool permission rules applied to agent tool use"); `.bkit/core/engine/checks/after/host-permissions.ts:106-116` (V1 read ignores order).

- **Task 1's header-comment edit adds a second host list to maintain.** The file header comment lists no hosts today, so "names Cursor among the hosts whose user-level mode setting is checked" adds a new host list. That list must then stay in step with `alignmentFindings` and with Task 2's OpenCode comment. Keep the boundary in the one comment that Task 2 adds beside `alignmentFindings`, and leave the header as it is.
  **Location:** `docs/plans/202612/logs/1143-guard-refuse-instead/plan-v1-draft.md:387`, `:313`
  **Confidence:** likely
  **Evidence:** `.bkit/core/engine/checks/after/host-permissions.ts:1-3`; goal `One home per fact` in `.agents/rules.md` § Project Goals.

## OUT OF SCOPE

- **`providers.md` § Permissions / auto-approve, Modes row, Cursor cell:** it still reads "Implicit per-mode (Composer / Agent / Background)" (`.bkit/core/.bkit/providers.md:583`), while the CLI's `approvalMode` is a real mode setting. `.bkit/core/.bkit/workflows.md:1093` makes § Smooth managed runs the home for host-level execution modes, so the cell could point there. This is a gap in the docs from before this change, outside the scope revision.
- **Cursor `sandbox.mode` / `--sandbox` in `~/.cursor/cli-config.json`:** the #1282 field-test table lists it beside `approvalMode` (`plan-related-issues.md:900`). Whether it stalls unattended runs has not been checked, and the scope revision does not name it.

## SUGGESTED SCOPE EXPANSION

- **Cursor and OpenCode readable-settings checks plus the `--by=owner` exemption in `host-permissions.ts`.** Source: #1279 (`plan-related-issues.md:1758-1762`, `:1797`). Recommendation: keep it in #1279, and have #1279 reuse the findings from Tasks 1-2 rather than plan them again.
- **Codex home advisories, `detectUserHostSettings(cwd)` and the user-level byte-identical integration test.** Source: #1282 (`plan-related-issues.md:363-394`), on hold. Recommendation: keep it in #1282, and record the landing order in both plans.
- **Flag Claude `permissions.defaultMode = "manual"` beside `default` and `plan` in `alignmentFindings` (`host-permissions.ts:292`).** Source: the #1282 field results (`plan-related-issues.md:1428`). Recommendation: keep it with #1282 / #1279; fold it in here only on an owner decision, because Task 1 edits the same function.
- **#1234's conditional `.cursor/cli.json` `--by=owner` ask row, read through `jsonAsks`.** Source: `plan-related-issues.md:1692`. Recommendation: settle it inside Q3 (see OPTIONAL), with no runbook task here.
- **Commit-time formatter rewraps a source after `bkit upgrade` rendered its mirror, which leaves drift.** Source: `related-failures.md` key `commit-format-hook-rewraps-hook-source-after-mirror-render-leaving-check-drift`. Overlap: Task 3 renders `.bkit/providers.md` and then commits. Recommendation: no action, because the edited Cursor row sits in a `prettier-ignore` table and Task 3's DONE WHEN already runs `prettier --check` on both copies.
