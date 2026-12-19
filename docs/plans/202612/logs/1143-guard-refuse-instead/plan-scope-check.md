Verdict: CONCERNS
Failures: 2
Redesign: false

<!-- verdict:end -->

# Plan Scope Check

Lens: Scope audit — scope, criteria, verification.

## CRITICAL

- **The Acceptance Scenario has no Narrative and no Success Criteria.** Both fields read the `⚠️ MISSING` marker, so the feature's contract has no outcome to confirm. The marker is correct under the source rule, because no design exists and #1143 is an idea-shape issue. Once the owner answers Q4, copy the answer word for word into `### Narrative` and `### Success Criteria`. The plan must not invent them, and an agent must not confirm Q4 on the owner's behalf. (plan edit)
  **Location:** `docs/plans/202612/logs/1143-guard-refuse-instead/plan-v1-draft.md:38-48`
  **Confidence:** proven
  **Evidence:** `plan-v1-draft.md:40` and `:46` read `⚠️ MISSING: no design doc, no issue Narrative and no audit report — human must provide before plan proceeds`. Q4 (`:160-166`) defaults to "the plan stops at Gate 1 until you answer".

- **Related Issues misreports the tracker search and leaves out two open issues that change the same code.** `Context` says the related-issue search found nothing ("Search inconclusive"). In fact `plan-related-issues.md` holds 10 issues. Two of them plan edits to the same function and doc section as this plan. #1279 ("Check ideal host settings at manage start via bkit tips", open) has a Task 1 that updates `.bkit/core/engine/checks/after/host-permissions.ts` to "refine Claude/Codex/Antigravity/Cursor/OpenCode smooth-run checks". That is the same Cursor and OpenCode gap that Tasks 1-2 close. #1282 ("Ship aligned smooth-run host settings across all five hosts", open, on hold) changes `alignmentFindings` and `detectUserHostSettings`, and edits `.bkit/core/.bkit/providers.md` § Smooth managed runs, which Task 3 also edits. Fix the plan in three places. List both issues, and the other relevant hits (#1069, #249, #1041, #985, #1171, #1280), under `Related Issues`, and delete the "Search inconclusive" line. Add #1279 and #1282 to `Suggested Scope Expansion`, saying which tasks they overlap. Add an open question on landing order, and on whether #1279's Cursor/OpenCode item is closed by this plan, the same way Q3 handles #1234. (plan edit)
  **Location:** `docs/plans/202612/logs/1143-guard-refuse-instead/plan-v1-draft.md:21-26`, `:198-204`
  **Confidence:** proven
  **Evidence:** In `plan-related-issues.md`, the headings are at `:9` (#1283), `:280` (#1282), `:1436` (#1234), `:1740` (#1279), `:1881` (#1171), `:2406` (#1280), `:2590` (#985), `:2762` (#1041), `:3004` (#1069) and `:3113` (#249). #1279 Task 1 is at `:1795-1800`. #1282's planned `host-permissions.ts` and `providers.md` § Smooth managed runs edits are at `:364-399` and `:428`, and its on-hold state is at `:760`. The plan's own line is `plan-v1-draft.md:26`, "The tracker search for related issues returned no hits".

## OPTIONAL

- **The open questions name identifiers before the plain-English point.** These items break the **Open questions** format:
  - Q2 opens on `"allowlist"`.
  - Option lines open on identifiers: Q1 B and C (`[ui] permission_mode`, `~/.grok/config.toml`), Q2 A, Q3 A and B (`.codex/rules/bkit.rules`), and Q5 B (`agent.<name>.permission`).
  - The `Recommended` reasons for Q1, Q2, Q3 and Q5 open on "Decision order step N", and Q1's reason goes straight on to `~/.grok/config.toml`. None says the reason in plain words first.
  - Q3 puts a "Premise correction" bullet between the question and its lettered options, so the options are no longer one per line straight after the question.

  Rewrite each line so the plain-English statement comes first, then the identifier. Move Q3's premise correction into the question text.
  **Location:** `docs/plans/202612/logs/1143-guard-refuse-instead/plan-v1-draft.md:142-171`
  **Confidence:** likely
  **Evidence:** `plan-v1-draft.md:144-146`, `:148-151`, `:154-158`, `:169-170`

- **The new Cursor advisory text promises something nobody has verified.** The planned action text says "bkit's deny rules and guard hook still apply" once `approvalMode` is `"unrestricted"`. The plan's own second `[check this first]` assumption, and the Cursor live check, mark this unproven. Either soften the sentence, or make it depend on Manual Verification Step 2 and say what changes if Step 2 fails. Otherwise `bkit check` tells every user a guarantee nobody has checked.
  **Location:** `docs/plans/202612/logs/1143-guard-refuse-instead/plan-v1-draft.md:311`, `:386`
  **Confidence:** likely
  **Evidence:** `plan-v1-draft.md:139` (assumption), `:479` (Manual Step 2). `.bkit/core/.bkit/providers.md:334` marks Cursor "Not proven".

- **Task 3's check on the rebuilt `dist/` cannot fail.** `dist/checks/after/host-permissions.js contains ... permissions` is already true today, because the current `jsonAsks` reads `doc["permissions"]` (`host-permissions.ts:104`). So the check cannot catch a stale build for the V2 change. Check for a string that only the new code holds, such as the `effect` read.
  **Location:** `docs/plans/202612/logs/1143-guard-refuse-instead/plan-v1-draft.md:425`
  **Confidence:** proven
  **Evidence:** `.bkit/core/engine/checks/after/host-permissions.ts:104`

- **The Task 3 dogfood run reads the planning machine's real Claude, Codex and Antigravity user files.** The run sets only `BKIT_CURSOR_USER_CONFIG` and `BKIT_OPENCODE_USER_CONFIG`. Every other host falls back to `~/…` (`userPaths`, `host-permissions.ts:52-56`), so `.bkit/advisories.md` will also contain whatever those real files say. Set `BKIT_CLAUDE_USER_CONFIG`, `BKIT_CODEX_USER_CONFIG` and `BKIT_ANTIGRAVITY_USER_CONFIG` to `""` so the result depends only on the two test files.
  **Location:** `docs/plans/202612/logs/1143-guard-refuse-instead/plan-v1-draft.md:425`
  **Confidence:** likely
  **Evidence:** `.bkit/core/engine/checks/after/host-permissions.ts:52-56`

- **Some edge cases have no test row.** These Edge Cases rows have no `Derived Test Matrix` row and no named existing test:
  - an unparsable Cursor file
  - `BKIT_CURSOR_USER_CONFIG` set to `""`
  - "Every finding: advisory, no host file written", for the OpenCode V2 path

  The existing tests "user-level findings are advisories, never blockers" and "never writes a user-level file" (`host-permissions.test.ts:162-207`) write no Cursor or V2 file. Either add these cases to the planned tests, or name the existing tests that cover them.
  **Location:** `docs/plans/202612/logs/1143-guard-refuse-instead/plan-v1-draft.md:79-87`, `:94-102`
  **Confidence:** likely
  **Evidence:** `.bkit/core/engine/checks/after/host-permissions.test.ts:162-207`

## OUT OF SCOPE

- **Claude `permissions.defaultMode = "manual"`.** The #1282 field test says Claude 2.1.353 calls its prompting mode `manual`. The Claude branch of `alignmentFindings` flags only `"default"` and `"plan"` (`host-permissions.ts:292`). This is a separate host gap in the same function. Propose it to #1282 or #1279, not to this plan. Source: `plan-related-issues.md:855`, `:1428`.
