Verdict: CONCERNS
Failures: 2
Fixable: true
Tasks: 1, 4, 5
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

- **Result:** Tasks 1, 4 and 5 are satisfied. Task 2 misses common ways of writing a reply submission. Task 3 leaves one provider-guide row that says the opposite of the new behaviour.
- **Diff used:** `build-diff-1-1.md` has partial diff coverage and shows none of this branch's files. The judgement uses `tmp/bkit-diff-1287-opencode-subagents-override.md` (69 files against `origin/dev` `21aba59bb`) at `3ea7bdc40`.
- **Tests run here:** `hosts.test.ts` 166 passed, `guardrails-tiers.test.ts` 77, `shell-permissions.test.ts` 24, `guardrails-parity.integration.test.ts` 118. No failures. All ten `TEST FIRST` tests are in these files. The test-first audit has 0 gaps and 0 unproven tests.
- **Agents:** all 45 files in `.opencode/agents/` have no `true` entry, and each `tools` block matches its source prompt and its line in `Sensitive-file changes`. The commit for Task 5 removes one line from each of the six agents. `bkit-utility-update-tracker.md` keeps `write: false` and `edit: false`.
- **Generated copies:** the guard change is the same in the source and all five rendered hooks. `.bkit/providers.md` differs from its source only in the managed marker. `.bkit/version` has 49 changed hashes, all equal to the files, and no key added or removed. `dist/` was compared by reading, not rebuilt.
- **Live check:** `manager-live-check-1.md` is the evidence for the OpenCode part of Task 3. It ran on `949c39f68`, before Task 5. No second check was run, so the effect of Task 5 inside OpenCode is not observed.
- **Approvals:** `build-decision-1-1.md` records the owner's `Accept`, with `approvedSensitive: null`. "Q147 B" and "Q151 A" are quoted in the plan. `status.jsonl` holds the words "Q151 A"; its row for the earlier answer holds no words.
- **Before landing:** `.husky/pre-push` has four trial lines that the plan does not list. The brief says that the owner approved them ("Q18 A") and that the manager removes them before landing.
- **Outside the plan, for the manager:** `.bkit/core/.bkit/prompts.md` line 140 still says that OpenCode respells MCP tools in its `tools` map as `serena_*`. The renderer no longer writes MCP entries. A fix also changes the mirror `.bkit/prompts.md` and its hash in `.bkit/version`, which the approved list does not name.
- **Not judged as gaps:** the matcher also passes `opencode --standalone api post {route}` and `opencode api -d {body} post {route}`. Whether OpenCode accepts these forms was not checked.

## Identified Gaps Log

TASK 2: `.bkit/core/hooks/guardrails-deny.js` `submitsOpencodePermissionReply` does not hard-deny ordinary `curl` / `wget` reply submissions, so `DONE WHEN` ("hard-denied on every call") is unmet. The shared classifier returns `refuse-once` (`fetch`), which lets the identical retry run, for a URL without a scheme (`curl -X POST localhost:4096/api/session/ses_1/permission/per_2/reply`, the same with `wget --post-data=`), a variable base (`curl -X POST "$OPENCODE_URL/api/session/.../reply"`), clustered short flags (`curl -sX POST {url}` without a body, `curl -sd {body} {url}`), `--url={url}` and `-F`. Accept these forms, keep GET and HEAD inspection unchanged, add them to the fixtures in `guardrails-tiers.test.ts` and `guardrails-parity.integration.test.ts`, and regenerate the five hooks and their hashes — Fixable: true
TASK 3: `.bkit/core/.bkit/providers.md` line 1187 (§ Verified host limitations) and its mirror still say that OpenCode subagent `tools:` "compile to allow rules placed after the project's `ask` / `deny` rows" and that `bash` / `read` entries override those rows. This contradicts the `tools` row at line 208 and the rendered agents, so the provider guide does not agree with the sources (Success Criterion 4). Replace the row with the limitation that remains: one `edit` permission covers both `write` and `edit`, so an agent that declares one of them keeps both. Then refresh the mirror and its hash — Fixable: true
