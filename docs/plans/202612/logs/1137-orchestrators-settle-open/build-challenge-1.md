Verdict: CONCERNS
Failures: 0
Coverage: partial diff coverage

<!-- verdict:end -->

# Build Challenge

Lens: Bugs and edge cases — null safety, off-by-one, error paths, data integrity.

## Findings Log

<!-- bkit:task 1 start -->

- [ ] **TASK 1:** `settledQuestionEntries` silently truncates `### ` subheadings and empty `## Settled questions` sections, exiting 0 with zero recorded rows
      **Severity:** HIGH · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/decisions.ts:761` · **Goal:** in
  - **DONE WHEN:** `settledQuestionEntries` in `.bkit/core/engine/commands/workflow/decisions.ts:755-765` stops the `## Settled questions` section scan only at a level 1 or 2 heading (`/^#{1,2}\s/`) rather than `/^#{1,6}\s/` so `### `–`###### ` subheadings under `## Settled questions` fail closed with `CommandError(EXIT.USAGE)` instead of silently truncating entries, refuses an empty `## Settled questions` section (no entries and no `None.`) with `CommandError(EXIT.USAGE)` instead of silently returning `[]` and exiting `0` (preserving `None.` as the explicit empty sentinel), and `dist/commands/workflow/decisions.js` is rebuilt (cross-referenced with `docs/data-schema.md` § Checkout records and Plan Success Criterion 3).
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/decisions.test.ts` `refuses settled-questions files with subheadings or an empty section instead of silently exiting 0` fails on `decisions record --from-settled` exiting 0 with 0 recorded rows (or dropping trailing entries) when `## Settled questions` contains `### ` subheadings or is empty without `None.`

<!-- bkit:task 1 end -->

<!-- bkit:task 2 start -->

- [ ] **TASK 2:** `hasDecisionKey` accepts `SUPERSEDED` `docs/decisions.jsonl` keys as settle-point evidence without folding the ledger
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/decisions.ts:567` · **Goal:** in
  - **DONE WHEN:** `hasDecisionKey` in `.bkit/core/engine/commands/workflow/decisions.ts:567-584` folds `docs/decisions.jsonl` through `.bkit/core/engine/ledgers/telemetry.ts` (`queryLedger` / `fold`, treating absent `status` as `ACTIVE` per `.bkit/jsonl.md` § Filters and § Status, `docs/architecture.md` § Knowledge / Decisions JSONL Ledgers, and `docs/data-schema.md` § Checkout records) and returns `true` only when a folded `kind: "decision"` winner with `key === target` has status `ACTIVE`, refusing both compacted `SUPERSEDED` rows and `ACTIVE` rows overturned by a later `SUPERSEDED` row with exit 2 and nothing written, and `dist/commands/workflow/decisions.js` is rebuilt.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/decisions.test.ts` `refuses SUPERSEDED docs/decisions.jsonl keys as settle-point evidence after folding` fails on `decisions record --point=plan.questions` exiting 0 and writing a settled row when `--evidence` names a compacted `SUPERSEDED` key or an `ACTIVE` key followed by a newer `SUPERSEDED` row

<!-- bkit:task 2 end -->

<!-- bkit:task 3 start -->

- [ ] **TASK 3:** `redactUrlCredentials` leaks raw URL credentials into stderr when an `http(s)://` `--evidence` URL has three or more leading slashes
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/decisions.ts:588` · **Goal:** in
  - **DONE WHEN:** `redactUrlCredentials` (`decisions.ts:587-589`) and the authority-`@` check in `validateEvidence` (`decisions.ts:607`) match two or more leading slashes (`/^https?:\/\/+([^/?#]*)@/i`, matching WHATWG `new URL()` authority parsing) so URLs such as `https:///user:secret@example.com/docs`, `https:///user:secret@example.com/docs extra`, and `https:///@example.com` are rejected with exit 2 and nothing written while redacting credentials from stderr error messages (cross-referenced with `docs/security.md` § Input validation, § Public repo content and `.agents/rules.md` § Secrets in output), and `dist/commands/workflow/decisions.js` is rebuilt.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/decisions.test.ts` `redacts embedded credentials on triple-slash http(s):// --evidence URLs and refuses empty userinfo` fails on `decisions record` echoing raw credentials in stderr for `https:///user:secret@example.com/docs` and `https:///user:secret@example.com/docs extra` and accepting `https:///@example.com`

<!-- bkit:task 3 end -->

<!-- bkit:task 4 start -->

- [ ] **TASK 4:** `decisions record --from-settled` crashes with uncaught `EISDIR` on an empty value or directory path and misreports missing files under symlinked checkouts
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/decisions.ts:1202` · **Goal:** in
  - **DONE WHEN:** the `--from-settled` branch in `.bkit/core/engine/commands/workflow/decisions.ts:1201-1212` validates `--from-settled` as a non-empty single-line path (`lineFlag`) and confirms `settled` exists and is a regular file (`fs.statSync(settled).isFile()`), throwing `CommandError(EXIT.USAGE)` with nothing written before `relArtifact` / `readText` runs so empty `--from-settled=`, directory paths, and missing files under symlinked checkouts exit 2 cleanly instead of throwing uncaught `EISDIR` or a misleading `--artifact` error (cross-referenced with `docs/security.md` § Input validation), and `dist/commands/workflow/decisions.js` is rebuilt.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/decisions.test.ts` `refuses empty or directory --from-settled paths with exit 2 instead of throwing EISDIR` fails on `decisions record` throwing an uncaught `EISDIR` error when `--from-settled=` or a directory path is passed

<!-- bkit:task 4 end -->
