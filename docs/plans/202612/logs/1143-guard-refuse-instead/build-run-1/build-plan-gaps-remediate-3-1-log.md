Verdict: CONCERNS
Strategy: STANDARD
Fixed: 4

<!-- verdict:end -->

# Plan Gaps

## Remediation Log

FIXED — Gap 1: Task 9 `READ_GATES` `.env`, `.env.local`, `.bkit/.env` rows now expect `ask` (the file's encoding of refuse-once); `antigravityReadVerdict` maps a deny carrying the retry line to `ask` and uses a fresh conversation per call, as `cursorVerdict` and `antigravityShellVerdict` do. OpenCode's row passes today on the shipped `*.env` asks (`ask`); those asks stay until Task 14 (group 5), whose deletion will make `opencodeVerdict("read", ...)` read `allow`, so Task 14 has to give the OpenCode read check the plugin's refuse-once verdict then. No edit was refused. (.bkit/core/engine/install/modules/index.integration.test.ts)
FIXED — Gap 2: Task 9 `.bkit/instructions.md`: new `### guardrails-env-read` entry under `## Hook Text` (source `guardrails-read.js` `readVerdict`); `guardrails-fetch` `fires` names OpenCode's `webfetch`; `## Permissions` states the `Bash|Read` matcher. The checker did not recognise a message starting `bkit ${label} guardrails:`, so `MESSAGE_START` now also accepts a `${name}` hole there and is tested against the whole text. `pnpm exec tsx .bkit/core/engine/tools/instructions.ts` prints no findings; `instructions-sources.test.ts` passes (23). `instructions:sync --write` not run. (.bkit/instructions.md, .bkit/core/engine/tools/instructions-sources.ts)
FIXED — Gap 3: Task 7 `guardWorkAtRisk` returns `true` (at risk) on a failed or timed-out `git status` for named paths too; `unknownTier` and the `"unknown"` answer are removed from `guardrails-tiers.js`. `git checkout -- {file}` with no `ctx.workAtRisk` function is now at risk (hard deny). New test `lost work › a single-file restore or checkout counts as at risk when git status fails or times out` (both `exit 1` and a 10 s hang) passes. Root hook mirrors re-synced with the scratch script. (.bkit/core/hooks/guardrails-context.js, .bkit/core/hooks/guardrails-tiers.js, the five `bkit-guardrails` mirrors)
PARTLY FIXED — Gap 4: the tiers integration test loads its probes from `tests/fixtures/guard-tiers/lost-work.json` (`lostWork`, `cleanup`, `mainCheckout`) through a `probe()` lookup; every expectation unchanged. Follows build-decision-1-1 Q4 / Q5. The finish step refused the rewrite of three planned tests, so those are restored as recorded (blob 90cffafc1): `lost work › single-file restore of a modified path is a hard deny`, `lost work › a forced git clean -x or -X counts as at risk on a clean tree` and `main checkout › a branch switch, stash push and plain reset, restore and clean are refused once`. Their fixture wiring is still open and will be redone by the tests step as takeover Tasks 23, 24 and 25. `guardrails-tiers.integration.test.ts`: 28 pass. (.bkit/core/engine/audits/hooks/guardrails-tiers.integration.test.ts)
FIXED — Extra: cursor coverage restored. `guardrails-cursor.integration.test.ts` `each known writer warns and names its target`: the two `git checkout -- ...` cases now run in a feature worktree (`.worktrees/1143-demo`) of a real temp repo with a committed, untouched file, so the original `allow` and shell-edit-advice assertions run again; nothing weakened. 127 pass. (.bkit/core/engine/audits/hooks/guardrails-cursor.integration.test.ts)

## Plan conflicts (reported, not hidden)

- Task 4's planned test `guardrails-tiers.test.ts` `lost-work tier › plain git restore and git clean are refused once...` passes a ctx with no `workAtRisk` and expects `git restore src/app.ts` to be `refuse-once`. Task 7's DONE WHEN says an absent `ctx.workAtRisk` counts as at risk (= hard for a lost-work row) and that this test passes unchanged. Both cannot hold for that one row. A planned test cannot be edited, so `git-restore-file` carries `noCheckTier: "refuse-once"`, used only when the caller carries no check function at all. Every real driver carries one (`withGuardContext`), so a failed check is at risk there. `git-checkout-file` has no such tier: absent = at risk = hard.
- Two existing, unplanned expectations asserted the old "unknown" behaviour and changed to the plan's at-risk result: `index.integration.test.ts` `git restore src/app.ts` row `ask` -> `deny` (stricter). The cursor `git checkout -- ...` cases were moved into a real repo instead (see the Extra line above).

## Not fixed, by instruction

- `git checkout a.txt` / `git checkout HEAD a.txt` (no `--`) over a modified file is allowed in a feature worktree and refused once in the main checkout (verify's out-of-plan note). Not changed.
- `.bkit/core/.bkit/providers.md` still places `usesFetch` / `curlWgetHostAllowed` in `guardrails-shell.js` (verify note; Task 20 owns it). Not changed.

## Tests run (one file each, `pnpm bkit:test:file`)

guardrails-tiers.integration 28, guardrails-tiers 22, index.integration 238, guardrails-cursor.integration 127, guardrails-parity.integration 75, guardrails-antigravity.integration 28, gateguard-parity.integration 370, instructions-sources 23: all pass. `SLOP_BASE_REF=3ee4e3d61 pnpm bkit:slop:delta`: added 0, worsened 0. `bkit:generate` not declared run (not part of this task's brief). Group gate not supplied.
