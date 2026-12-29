Verdict: CONCERNS
Failures: 0
<!-- verdict:end -->

# Plan Summary

## Verdict

CONCERNS

- 3 deferral(s) from this run remain open

## Decisions Taken Without You

None

## Steps

<!-- prettier-ignore -->
| Step | Verdict | Failures | Attempts | Artifact |
| --- | --- | --- | --- | --- |
| plan-start-workflow | - | - | 1 | - |
| plan-worktree-setup | - | - | 1 | `docs/plans/202612/logs/543-show-unconfigured-setup/plan-input-1.md` |
| plan-generate | - | - | 1 | `docs/plans/202612/logs/543-show-unconfigured-setup/plan-v1-draft.md`, `docs/plans/202612/logs/543-show-unconfigured-setup/plan-generate-check.md` |
| plan-fetch-context | - | - | 1 | `docs/plans/202612/logs/543-show-unconfigured-setup/related-deferrals.md`, `docs/plans/202612/logs/543-show-unconfigured-setup/related-failures.md`, `docs/plans/202612/logs/543-show-unconfigured-setup/plan-related-issues.md` |
| plan-review | CONCERNS | 5 | 1 | `docs/plans/202612/logs/543-show-unconfigured-setup/plan-review-1.md`, `docs/plans/202612/logs/543-show-unconfigured-setup/plan-review-2.md`, `docs/plans/202612/logs/543-show-unconfigured-setup/plan-scope-check.md` |
| plan-apply-review | PASS | - | 1 | `docs/plans/202612/logs/543-show-unconfigured-setup/plan-v2-reviewed.md`, `docs/plans/202612/logs/543-show-unconfigured-setup/plan-update-check.md` |

## Resolved Findings

- plan-review CONCERNS, resolved by plan-apply-review

## Assessment History

<!-- prettier-ignore -->
| Step | Verdict | Attempt | Artifact |
| --- | --- | --- | --- |
| plan-start-workflow | - | - | - |
| plan-worktree-setup | - | - | `docs/plans/202612/logs/543-show-unconfigured-setup/plan-input-1.md` |
| plan-generate | - | 1 | `docs/plans/202612/logs/543-show-unconfigured-setup/plan-v1-draft.md`, `docs/plans/202612/logs/543-show-unconfigured-setup/plan-generate-check.md` |
| plan-fetch-context | - | 1 | `docs/plans/202612/logs/543-show-unconfigured-setup/related-deferrals.md`, `docs/plans/202612/logs/543-show-unconfigured-setup/related-failures.md`, `docs/plans/202612/logs/543-show-unconfigured-setup/plan-related-issues.md` |
| plan-review | CONCERNS | 1 | `docs/plans/202612/logs/543-show-unconfigured-setup/plan-review-1.md`, `docs/plans/202612/logs/543-show-unconfigured-setup/plan-review-2.md`, `docs/plans/202612/logs/543-show-unconfigured-setup/plan-scope-check.md` |
| plan-apply-review | PASS | 1 | `docs/plans/202612/logs/543-show-unconfigured-setup/plan-v2-reviewed.md`, `docs/plans/202612/logs/543-show-unconfigured-setup/plan-update-check.md` |

## Acceptance Scenario

### Narrative
bkit already detects configuration and adoption gaps: `bkit install` / `bkit check` / `bkit doctor` run a detector engine (`.bkit/core/engine/checks/`) and write `.bkit/advisories.md` — pre-written `Detect:` / `Action:` items covering tracker, MCP/token, env, branch protection, CI drift, cloud, and more.

Source: issue description, Narrative / Context. This is the source's wording; its old statement that no workflow surfaces tips is superseded by the later landed-work comments.
### Success Criteria
The latest scope revision supersedes the original request to introduce a tips system. Its changed items are retained verbatim:

- **Keep all three `catalogue.ts` tip wording/detection fixes:** `tracker` (`:370`), `gh-mcp` (`:382-388`, coordinated with [#1041 — Host-neutral install and checks sit in the Claude and Cursor parts](https://github.com/cbartens/bkit/issues/1041) item 3), and `bkit-output-json` (`:818`).
- **Add `OUTPUT_READER_DIRS` in `.bkit/core/engine/checks/tips/detect.ts:766`:** today `OUTPUT_READER_DIRS` scans only `[".claude/hooks", ".husky", ".github/workflows", "scripts"]`, leaving `readsBkitText` Claude-only in code even after updating the prose in `catalogue.ts:818`. Expand `OUTPUT_READER_DIRS` (and its tests in `detect.test.ts`) to scan all five hosts' hook directories: `.claude/hooks`, `.cursor/hooks`, `.codex/hooks`, `.opencode/plugin`, and `.agents/plugins/bkit/hooks`.
### Process Sketch
- **WHEN** a tracker is unconfigured → **THEN** its setup tip describes the selected hosts' setup without claiming every host receives `.mcp.json`.
- **WHEN** a Cursor hook reads a plain-text bkit reply through `jq` → **THEN** the output-reader tip identifies the missing `--json` contract.
- **WHEN** the equivalent reader lives in any of the other four hosts' hook directories → **THEN** it is detected too.
- **WHEN** the bkit call already requests JSON → **THEN** the reader does not trigger this tip.
- **WHEN** GitHub MCP is configured on a supported host → **THEN** the existing host-specific token checks and Antigravity distinction remain intact.
### Concrete Example
**Setup:** A consumer maintainer uses Cursor and has a hook that pipes a bkit call to `jq` without `--json`.

**Steps:**

1. The maintainer runs the existing tips command with other tips silenced in the scratch consumer.
2. bkit finds the hook in `.cursor/hooks/` and returns the existing `bkit-output-json` tip.
3. The maintainer adds `--json` to that call and runs the command again.

**Outcome:** The output-reader tip disappears. No new tip mechanism or token transport is introduced.
### Edge Cases
The input contains no formal Key Edge Cases table. These validation and boundary cases follow its residual scope.

<!-- prettier-ignore -->
| Scenario | Expected Behavior |
| --- | --- |
| A host hook reads bkit output without `--json`. | The existing detector reports its exact relative path on each of the five hosts. |
| A host hook already passes `--json`. | It is not reported. |
| Shared `.husky`, `.github/workflows` or `scripts` reader. | Existing detection remains active. |
| Host directory missing, or contains no matching reader. | No matching path and no output-reader tip. |
| Nested `node_modules` or files beyond the existing traversal depth. | Existing exclusion and depth limits remain intact. |
| GitHub MCP uses OpenCode or Codex. | Existing active-server and token logic remains intact. |
| Antigravity uses a plugin or user-global MCP file. | Preserve its existing distinction from shell-expanded token configuration; setup text points to the documented Antigravity route. |
| Tracker explicitly selected or disabled. | Existing tracker detection and opt-out remain intact; guidance uses `bkit.tracker.default`. |

## Open Questions

- **Assumption [check this first]:** The supplied latest revision is the authoritative remaining scope. If it is wrong, the plan could rebuild already-landed work or omit a later owner requirement. Source: session prompt and scope revision at https://github.com/cbartens/bkit/issues/543#issuecomment-7856453429; Decision order step 2.
- **Assumption:** The shared GitHub checks keep their existing host-specific behavior. If this is wrong, Antigravity users can receive a token-loading instruction that cannot fix their host. Source: decision `1041-mcp-checks-read-every-host-config`, queried from the ledger; Decision order step 2.
- **Q1 — Approve the exact check-source edits [check this first]:** Should the build change the existing setup instructions and extend the scan to the remaining hosts? The owner resolves this because the files control checks and setup guidance.
  - A) Approve the two bounded source changes listed below — closes the residual parity gaps while preserving shared token behavior.
  - B) Keep the current sources — leaves the misleading tracker claim and incomplete scan in place.
  - Recommended: A — Decision order step 1 requires owner approval for sensitive files; step 3 establishes the missing paths and incorrect installer claim from the current code and host catalog. No goal overrides approval.
  - Default if unanswered: the plan stops at Gate 1 until you answer.

The exact edits are in `catalogue.ts` for the tracker guidance and output-reader directory list, and `detect.ts` for `OUTPUT_READER_DIRS`, as detailed in Sensitive-file changes. The existing `gh-mcp` route and token implementation stay as read-only regression coverage. The historical original Narrative is not a fresh description of the consumer experience; the owner reviews that source mismatch with the acceptance section.

## Risks and Action Items

None

## Recommended Next Step

```text
/bkit-build #543
```

Or, to address the reasons first: `/bkit-plan #543`
