# Design Brainstorm & Ideas

Lens: Pragmatic — existing code, minimal new infrastructure, fastest to ship.

## Approach A — Extend the existing reviewers and checks ⭐ Recommended

Extend the three existing release reviewers with an evidence-based five-host audit, add the Grok advisory to the existing read-only settings checker, and cover the concrete failure cases with focused regression tests.

Recommended by **Decision order step 6**, goal **Quality code out**: regression checks catch known deterministic failures while the reviewers judge whether a feature has equivalent behavior on each host. Approach B costs fewer edits, so neither dominates every step-5 measure. Existing owner decisions at step 2 settle the three reviewer surfaces and `HIGH` severity; repository evidence at step 3 settles the reuse boundaries.

- **Complexity:** `LOW`.
- **Extensibility:** Review every host-facing change in `{BASE}..HEAD` and every release-milestone issue against Claude Code, Codex, Cursor, OpenCode and Antigravity. Future features enter that existing review scope automatically. Record supported behavior, verified limitation with a canonical documentation reference, or an unexplained gap for each affected host.
- **Risk:** A reviewer may mistake a documented host limitation for proof that an entire feature works. Require evidence for the actual behavior and distinguish a source-code check from a live host observation. Keep unknown or unavailable evidence explicit.
- **Maintenance:** Three small internal prompt updates and focused fixtures in the existing Vitest suites. Keep limitation facts in the existing provider, cloud and ledger documentation rather than copying their tables into prompts.
- **Reuse vs new:** Reuse `.claude/agents/utility-pre-release-check.md`, `.opencode/agents/utility-pre-release-check.md`, `.codex/agents/utility-pre-release-check.toml`, their existing finding/report contract, `detectUserHostSettings`, `alignmentFindings` and `host-permissions.test.ts`. Net-new work is the audit clause, a narrow Grok configuration read and regressions; no new service, database, release workflow or public command.

The semantic audit covers context-reporting branches or a verified limitation for each host, known Cursor hook event names, and Grok's distinct hook and subagent compatibility boundaries. An unknown Cursor event and a valid event whose matcher never receives Grok's `Shell` are separate failures. Review the `cursor_hook_entries` prerequisite and `.cursor/agents` loading limitation against the current candidate and documented field evidence. Keep repairs owned by their existing child issues, including the Cursor hook-template repair.

For deterministic evidence, use focused tests for supported Cursor event keys and tests that make an omitted context host require a documented limitation. These establish structural coverage; they do not prove a host works live. Exercise the review with representative evidence showing a real gap, a verified exception and unavailable evidence. A parity gap is `HIGH`; the existing `CRITICAL`-only `HOLD` rule continues to govern the release verdict.

The Grok extension reads `[ui] permission_mode` and the older `approval_mode` in `~/.grok/config.toml`, recognizes an effective `"ask"` setting and emits `host-user-permission-mode`. Keep it separate from JSON ask-rule parsing and from the obsolete Cursor `approvalMode` check. Isolate file access through the checker’s existing test override pattern and use temporary fixtures. Cover both spellings, unrelated tables, absent files, non-ask values and unchanged files after a check. Resolve precedence when both spellings are present from verified configuration behavior before implementation; do not infer precedence from line order. The design does not grant approval to edit the sensitive checker.

## Approach B — Extend the reviewers with manual parity evidence

Use the same three review prompts and Grok advisory, with the advisory's required unit tests, while leaving event validity and context coverage entirely to the release review.

- **Complexity:** `LOW`.
- **Extensibility:** New host-facing features need no separate regression fixture when the reviewer can inspect their implementation and limitation documentation.
- **Risk:** A release review can repeat the known unknown-event or missing-host omission despite green baseline gates. Prompt presence alone proves neither runtime behavior nor complete coverage.
- **Maintenance:** Fewer tests to maintain, but repeated investigation at each release and greater dependence on reviewer attention and available host access.
- **Reuse vs new:** Reuses the same prompts, report contract and settings-check infrastructure as A. Adds the audit text and Grok read, without the additional deterministic parity regressions.

This is the smallest initial change and meets the requested review surface, but A better serves **Quality code out** and **Checks over instructions**. Both approaches keep semantic equivalence and technical-limit verification with the release reviewer.

## Approach C — None

## Decisions

<!-- prettier-ignore -->
| Decided | Alternatives | Why |
| --- | --- | --- |
| Recommend A: existing review surfaces plus focused regressions. | B: rely on manual release review for deterministic parity checks. | Step 6, Quality code out, supported by Checks over instructions. Both fit the current Node.js, TypeScript and Vitest stack; A catches repeatable omissions earlier. |
| Preserve the existing report contract: unexplained parity gaps are `HIGH`; only `CRITICAL` findings cause `HOLD`. | Make parity gaps `CRITICAL` or add a separate release-hold verdict. | Step 2, recorded owner decision; the current reviewer report logic already supports it. A separate security defect retains its own severity. |
| Use Grok's configuration for the Cursor CLI mode advisory. | Implement the old Cursor `approvalMode` advisory from decision `1143-cursor-approval-mode-allowlist-user-advisory`. | Step 3 overturns that step-2 pointer: the latest input revision and field evidence identify `~/.grok/config.toml` and say Cursor ignores `~/.cursor/cli-config.json`. The existing checker currently has no Cursor mode branch. |
| Carry the draft acceptance scenario as a starting assumption. | Attribute its acceptance to the owner. | Step 3: the input explicitly records Q1 as a manager assumption and contains no settled owner answer in this run. |
| Keep sensitive-file approval open for `host-permissions.ts` before implementation. | Treat approval of scope or the draft scenario as approval to edit the checker. | Step 1: the latest input explicitly requires separate sensitive-file approval. This brainstorm changes only its assigned output. |
| Keep child fixes with their owners and verify their actual candidate state. | Rebuild the linked parity work in this issue or infer completion from an older issue comment. | Steps 1 and 2: no duplicate work; the input's older status descriptions are not candidate evidence. |
| Keep #1041 item 8 separate and expose its unresolved reconciliation with consumer-owned tracker configuration. | Include tracker installation here or claim the field-test completion shipped it. | Steps 1 and 2: the existing #1041 plan retains item 8 and keeps that issue open; the latest input explicitly separates this dependency. Completing #1282 field tests does not resolve who writes tracker configuration. |

Evidence: `design-input-1.md` (latest issue revision, field-test summary and Grill decisions); `related-decisions.md` (Cursor advisory and OpenCode mode decisions); `.claude/agents/utility-pre-release-check.md` Process 11, 14 and 17; `.bkit/core/engine/checks/after/host-permissions.ts` lines 20–45 and 244–337; `.bkit/core/.bkit/providers.md` § Cursor model catalog and § Guardrails; `docs/plans/202612/1041-host-neutral-install-plan.md` Q2; `docs/architecture.md` § Package boundaries; `docs/technology.md` § Stack.
