diff --git a/.agents/plugins/bkit/skills/bkit-auto/SKILL.md b/.agents/plugins/bkit/skills/bkit-auto/SKILL.md
index 10e9620c6..a76ebf567 100644
--- a/.agents/plugins/bkit/skills/bkit-auto/SKILL.md
+++ b/.agents/plugins/bkit/skills/bkit-auto/SKILL.md
@@ -36,7 +36,7 @@ description: "Auto — Phase-routed dispatch of any bkit phase"
 - **Recovery scope:** Repository code, bkit commands, test and gate failures keep their explicit recovery or failure routes.
 - **Placeholders:** Assert `{PLACEHOLDERS}` such as `{PHASE}`, `{ARG}`, `{FID}`, `{ISSUE_ID}`, `{OWNER_REPO}`, `{OWNER}`, `{REPO}`, `{BRANCH}`, `{PR_NUMBER}`, etc non-empty if required before making tool calls (`{ISSUE_ID}` only when tracker wired — empty under `none`). **Else** → **Failure Path**.
 - **Commands:** Blocks run `"{BKIT}" <noun> <verb> --flag=value`; `{BKIT}` = `bkit` printed by Step 1 `repo info`, until then `"$(dirname "$(git rev-parse --path-format=absolute --git-common-dir)")/node_modules/.bin/bkit"`. Stdout is `key: value` lines, nested keys indented under their parent (`a.b` = `b` under `a:`), lists of rows as tables: hold named keys under bare `UPPER_SNAKE` names, a `"quoted"` value without its quotes, and write a held name as `{VAR}` where it goes into a command or a `Context:` / `Read:` / `Create:` line. Exit non-zero with no `Route:` or recovery under **Failures** → **Failure Path**; exit 81 → end turn, re-run block. A flag still holding a literal `{PLACEHOLDER}` exits 2.
-- **Bounded correction:** **If** a bkit command fails with a structured error that declares effects = none and correctable = true (a guaranteed no-write rejection, checked by the engine fill before any write) → correct only what the error names, and retry with `--correction-of=<the rejected --operation>` and a fresh `--operation`. Allow at most two corrected retries per printed `scope`; a replay of a counted operation spends nothing. After a verified retry (`correction.verified`) resume the same sub-step. **If** the error reports uncertain effects → reconcile first by re-running the original `--operation`, and make no corrected candidate until that settles. A stricter command-specific route or limit wins over this allowance.
+- **Bounded correction:** **If** bkit prints effects = none and correctable = true (a guaranteed no-write rejection checked by the engine fill) → correct only the named error with `--correction-of=<rejected --operation>` and a fresh `--operation`. Allow at most two corrected retries per printed `scope`, with free replay of a counted operation. Resume the same sub-step only after `correction.verified`. **If** effects = uncertain → reconcile with the original `--operation` before correcting. A stricter command-specific route or limit wins.
 - **Deterministic bookkeeping:** Use the engine's validated execution context and artifact data for metadata, counts, paths and serialization. Agents supply substantive findings and judgments. Do not invent missing attribution or replace conflicting evidence with a guess.
 - **Recoverable execution errors:** Take each correction from verified evidence, and keep the correction budget across helper rewrites, tool switches and resume. Verify the required outputs before continuing; an unverified retry enters **Failure Path**.
 - **Uncertain effects:** Retry a write only when the engine establishes that the retry cannot duplicate or corrupt an effect. **If** the outcome cannot be established → preserve the work and report a blocker.
diff --git a/.agents/plugins/bkit/skills/bkit-build/SKILL.md b/.agents/plugins/bkit/skills/bkit-build/SKILL.md
index 8e720e522..9d69a1586 100644
--- a/.agents/plugins/bkit/skills/bkit-build/SKILL.md
+++ b/.agents/plugins/bkit/skills/bkit-build/SKILL.md
@@ -37,7 +37,7 @@ description: "Build Feature — Autonomous implementation"
 - **Placeholders:** Assert `{PLACEHOLDERS}` such as `{FID}`, `{YYYYMM}`, etc non-empty if required before making tool calls (`{ISSUE_ID}` may be empty). **Else** → **Failure Path**.
 - **Commands:** Blocks run `"{BKIT}" <noun> <verb> --flag=value`; `{BKIT}` = `bkit` printed by Step 1 `repo info`, until then `"$(dirname "$(git rev-parse --path-format=absolute --git-common-dir)")/node_modules/.bin/bkit"`. Stdout is `key: value` lines, nested keys indented under their parent (`a.b` = `b` under `a:`), lists of rows as tables: hold named keys under bare `UPPER_SNAKE` names, a `"quoted"` value without its quotes, and write a held name as `{VAR}` where it goes into a command or a `Context:` / `Read:` / `Create:` line. Exit non-zero with no `Route:` or recovery under **Failures** → **Failure Path**; exit 80 → mapped MCP tool (**gh MCP fallback**); exit 81 → end turn, re-run block. A flag still holding a literal `{PLACEHOLDER}` exits 2.
 - **CI wait turn-loop:** **If** a `bkit runs dispatch` block exits 81 (runtime cannot wait) or 80 (`gh` unavailable) → resolve the poll in the agent turn loop. Pass `--invocation="{INVOCATION}"` on every run of the block. Each orchestrator turn run once `bkit runs wait --pr={PR_NUMBER} --once` (on exit 80 read the PR's checks via `pull_request_read` instead), then record what it saw with `bkit runs handoff --invocation="{INVOCATION}" --repo={OWNER_REPO} --pr={PR_NUMBER} --head=<printed head> --branch={BRANCH} --result=<none|pending|success|failure|provider-error> --polls=1`. Follow the printed `nextAction`: `poll-again` → end turn and repeat; `retrigger`, `reconcile-retrigger` or `verdict` → re-run the block. The engine derives the attempts, errors and re-trigger state from the persisted rows; never supply a counter.
-- **Bounded correction:** **If** a bkit command fails with a structured error that declares effects = none and correctable = true (a guaranteed no-write rejection, checked by the engine fill before any write) → correct only what the error names, and retry with `--correction-of=<the rejected --operation>` and a fresh `--operation`. Allow at most two corrected retries per printed `scope`; a replay of a counted operation spends nothing. After a verified retry (`correction.verified`) resume the same sub-step. **If** the error reports uncertain effects → reconcile first by re-running the original `--operation`, and make no corrected candidate until that settles. A stricter command-specific route or limit wins over this allowance.
+- **Bounded correction:** **If** bkit prints effects = none and correctable = true (a guaranteed no-write rejection checked by the engine fill) → correct only the named error with `--correction-of=<rejected --operation>` and a fresh `--operation`. Allow at most two corrected retries per printed `scope`, with free replay of a counted operation. Resume the same sub-step only after `correction.verified`. **If** effects = uncertain → reconcile with the original `--operation` before correcting. A stricter command-specific route or limit wins.
 - **Deterministic bookkeeping:** Use the engine's validated execution context and artifact data for metadata, counts, paths and serialization. Agents supply substantive findings and judgments. Do not invent missing attribution or replace conflicting evidence with a guess.
 - **Recoverable execution errors:** Take each correction from verified evidence, and keep the correction budget across helper rewrites, tool switches and resume. Verify the required outputs before continuing; an unverified retry enters **Failure Path**.
 - **Uncertain effects:** Retry a write only when the engine establishes that the retry cannot duplicate or corrupt an effect. **If** the outcome cannot be established → preserve the work and report a blocker.
diff --git a/.agents/plugins/bkit/skills/bkit-debug/SKILL.md b/.agents/plugins/bkit/skills/bkit-debug/SKILL.md
index d1b859923..e6aebb0ee 100644
--- a/.agents/plugins/bkit/skills/bkit-debug/SKILL.md
+++ b/.agents/plugins/bkit/skills/bkit-debug/SKILL.md
@@ -37,7 +37,7 @@ description: "Debug Feature — Autonomous diagnosis and remediation"
 - **Placeholders:** Assert `{PLACEHOLDERS}` such as `{FID}`, `{YYYYMM}`, etc non-empty if required before making tool calls (`{ISSUE_ID}` may be empty). **Else** → **Failure Path**.
 - **Commands:** Blocks run `"{BKIT}" <noun> <verb> --flag=value`; `{BKIT}` = `bkit` printed by Step 1 `repo info`, until then `"$(dirname "$(git rev-parse --path-format=absolute --git-common-dir)")/node_modules/.bin/bkit"`. Stdout is `key: value` lines, nested keys indented under their parent (`a.b` = `b` under `a:`), lists of rows as tables: hold named keys under bare `UPPER_SNAKE` names, a `"quoted"` value without its quotes, and write a held name as `{VAR}` where it goes into a command or a `Context:` / `Read:` / `Create:` line. Exit non-zero with no `Route:` or recovery under **Failures** → **Failure Path**; exit 80 → mapped MCP tool (**gh MCP fallback**); exit 81 → end turn, re-run block. A flag still holding a literal `{PLACEHOLDER}` exits 2.
 - **CI wait turn-loop:** **If** a `bkit runs dispatch` block exits 81 (runtime cannot wait) or 80 (`gh` unavailable) → resolve the poll in the agent turn loop. Pass `--invocation="{INVOCATION}"` on every run of the block. Each orchestrator turn run once `bkit runs wait --pr={PR_NUMBER} --once` (on exit 80 read the PR's checks via `pull_request_read` instead), then record what it saw with `bkit runs handoff --invocation="{INVOCATION}" --repo={OWNER_REPO} --pr={PR_NUMBER} --head=<printed head> --branch={BRANCH} --result=<none|pending|success|failure|provider-error> --polls=1`. Follow the printed `nextAction`: `poll-again` → end turn and repeat; `retrigger`, `reconcile-retrigger` or `verdict` → re-run the block. The engine derives the attempts, errors and re-trigger state from the persisted rows; never supply a counter.
-- **Bounded correction:** **If** a bkit command fails with a structured error that declares effects = none and correctable = true (a guaranteed no-write rejection, checked by the engine fill before any write) → correct only what the error names, and retry with `--correction-of=<the rejected --operation>` and a fresh `--operation`. Allow at most two corrected retries per printed `scope`; a replay of a counted operation spends nothing. After a verified retry (`correction.verified`) resume the same sub-step. **If** the error reports uncertain effects → reconcile first by re-running the original `--operation`, and make no corrected candidate until that settles. A stricter command-specific route or limit wins over this allowance.
+- **Bounded correction:** **If** bkit prints effects = none and correctable = true (a guaranteed no-write rejection checked by the engine fill) → correct only the named error with `--correction-of=<rejected --operation>` and a fresh `--operation`. Allow at most two corrected retries per printed `scope`, with free replay of a counted operation. Resume the same sub-step only after `correction.verified`. **If** effects = uncertain → reconcile with the original `--operation` before correcting. A stricter command-specific route or limit wins.
 - **Deterministic bookkeeping:** Use the engine's validated execution context and artifact data for metadata, counts, paths and serialization. Agents supply substantive findings and judgments. Do not invent missing attribution or replace conflicting evidence with a guess.
 - **Recoverable execution errors:** Take each correction from verified evidence, and keep the correction budget across helper rewrites, tool switches and resume. Verify the required outputs before continuing; an unverified retry enters **Failure Path**.
 - **Uncertain effects:** Retry a write only when the engine establishes that the retry cannot duplicate or corrupt an effect. **If** the outcome cannot be established → preserve the work and report a blocker.
diff --git a/.agents/plugins/bkit/skills/bkit-design/SKILL.md b/.agents/plugins/bkit/skills/bkit-design/SKILL.md
index 6b49fa206..2e82fb180 100644
--- a/.agents/plugins/bkit/skills/bkit-design/SKILL.md
+++ b/.agents/plugins/bkit/skills/bkit-design/SKILL.md
@@ -36,7 +36,7 @@ description: "Design Feature — Autonomous design phase"
 - **Recovery scope:** Repository code, bkit commands, test and gate failures keep their explicit recovery or failure routes.
 - **Placeholders:** Assert `{PLACEHOLDERS}` such as `{FID}`, `{YYYYMM}`, etc non-empty if required before making tool calls (`{ISSUE_ID}` may be empty). **Else** → **Failure Path**.
 - **Commands:** Blocks run `"{BKIT}" <noun> <verb> --flag=value`; `{BKIT}` = `bkit` printed by Step 1 `repo info`, until then `"$(dirname "$(git rev-parse --path-format=absolute --git-common-dir)")/node_modules/.bin/bkit"`. Stdout is `key: value` lines, nested keys indented under their parent (`a.b` = `b` under `a:`), lists of rows as tables: hold named keys under bare `UPPER_SNAKE` names, a `"quoted"` value without its quotes, and write a held name as `{VAR}` where it goes into a command or a `Context:` / `Read:` / `Create:` line. Exit non-zero with no `Route:` or recovery under **Failures** → **Failure Path**; exit 80 → mapped MCP tool (**gh MCP fallback**); exit 81 → end turn, re-run block. A flag still holding a literal `{PLACEHOLDER}` exits 2.
-- **Bounded correction:** **If** a bkit command fails with a structured error that declares effects = none and correctable = true (a guaranteed no-write rejection, checked by the engine fill before any write) → correct only what the error names, and retry with `--correction-of=<the rejected --operation>` and a fresh `--operation`. Allow at most two corrected retries per printed `scope`; a replay of a counted operation spends nothing. After a verified retry (`correction.verified`) resume the same sub-step. **If** the error reports uncertain effects → reconcile first by re-running the original `--operation`, and make no corrected candidate until that settles. A stricter command-specific route or limit wins over this allowance.
+- **Bounded correction:** **If** bkit prints effects = none and correctable = true (a guaranteed no-write rejection checked by the engine fill) → correct only the named error with `--correction-of=<rejected --operation>` and a fresh `--operation`. Allow at most two corrected retries per printed `scope`, with free replay of a counted operation. Resume the same sub-step only after `correction.verified`. **If** effects = uncertain → reconcile with the original `--operation` before correcting. A stricter command-specific route or limit wins.
 - **Deterministic bookkeeping:** Use the engine's validated execution context and artifact data for metadata, counts, paths and serialization. Agents supply substantive findings and judgments. Do not invent missing attribution or replace conflicting evidence with a guess.
 - **Recoverable execution errors:** Take each correction from verified evidence, and keep the correction budget across helper rewrites, tool switches and resume. Verify the required outputs before continuing; an unverified retry enters **Failure Path**.
 - **Uncertain effects:** Retry a write only when the engine establishes that the retry cannot duplicate or corrupt an effect. **If** the outcome cannot be established → preserve the work and report a blocker.
diff --git a/.agents/plugins/bkit/skills/bkit-plan/SKILL.md b/.agents/plugins/bkit/skills/bkit-plan/SKILL.md
index 92b4793b0..45d5e09cf 100644
--- a/.agents/plugins/bkit/skills/bkit-plan/SKILL.md
+++ b/.agents/plugins/bkit/skills/bkit-plan/SKILL.md
@@ -36,7 +36,7 @@ description: "Plan Feature — Autonomous plan generation"
 - **Recovery scope:** Repository code, bkit commands, test and gate failures keep their explicit recovery or failure routes.
 - **Placeholders:** Assert `{PLACEHOLDERS}` such as `{FID}`, `{YYYYMM}`, `{PARENT_FID}`, `{PARENT_YYYYMM}`, etc non-empty if required before making tool calls (`{ISSUE_ID}` may be empty). **Else** → **Failure Path**.
 - **Commands:** Blocks run `"{BKIT}" <noun> <verb> --flag=value`; `{BKIT}` = `bkit` printed by Step 1 `repo info`, until then `"$(dirname "$(git rev-parse --path-format=absolute --git-common-dir)")/node_modules/.bin/bkit"`. Stdout is `key: value` lines, nested keys indented under their parent (`a.b` = `b` under `a:`), lists of rows as tables: hold named keys under bare `UPPER_SNAKE` names, a `"quoted"` value without its quotes, and write a held name as `{VAR}` where it goes into a command or a `Context:` / `Read:` / `Create:` line. Exit non-zero with no `Route:` or recovery under **Failures** → **Failure Path**; exit 80 → mapped MCP tool (**gh MCP fallback**); exit 81 → end turn, re-run block. A flag still holding a literal `{PLACEHOLDER}` exits 2.
-- **Bounded correction:** **If** a bkit command fails with a structured error that declares effects = none and correctable = true (a guaranteed no-write rejection, checked by the engine fill before any write) → correct only what the error names, and retry with `--correction-of=<the rejected --operation>` and a fresh `--operation`. Allow at most two corrected retries per printed `scope`; a replay of a counted operation spends nothing. After a verified retry (`correction.verified`) resume the same sub-step. **If** the error reports uncertain effects → reconcile first by re-running the original `--operation`, and make no corrected candidate until that settles. A stricter command-specific route or limit wins over this allowance.
+- **Bounded correction:** **If** bkit prints effects = none and correctable = true (a guaranteed no-write rejection checked by the engine fill) → correct only the named error with `--correction-of=<rejected --operation>` and a fresh `--operation`. Allow at most two corrected retries per printed `scope`, with free replay of a counted operation. Resume the same sub-step only after `correction.verified`. **If** effects = uncertain → reconcile with the original `--operation` before correcting. A stricter command-specific route or limit wins.
 - **Deterministic bookkeeping:** Use the engine's validated execution context and artifact data for metadata, counts, paths and serialization. Agents supply substantive findings and judgments. Do not invent missing attribution or replace conflicting evidence with a guess.
 - **Recoverable execution errors:** Take each correction from verified evidence, and keep the correction budget across helper rewrites, tool switches and resume. Verify the required outputs before continuing; an unverified retry enters **Failure Path**.
 - **Uncertain effects:** Retry a write only when the engine establishes that the retry cannot duplicate or corrupt an effect. **If** the outcome cannot be established → preserve the work and report a blocker.
diff --git a/.agents/plugins/bkit/skills/bkit-ship/SKILL.md b/.agents/plugins/bkit/skills/bkit-ship/SKILL.md
index 1a24da242..05db0c2b1 100644
--- a/.agents/plugins/bkit/skills/bkit-ship/SKILL.md
+++ b/.agents/plugins/bkit/skills/bkit-ship/SKILL.md
@@ -36,7 +36,7 @@ description: "Ship Feature — Autonomous merge and archive"
 - **Recovery scope:** Repository code, bkit commands, test and gate failures keep their explicit recovery or failure routes.
 - **Placeholders:** Assert `{PLACEHOLDERS}` such as `{FID}`, `{YYYYMM}`, etc non-empty if required before making tool calls (`{ISSUE_ID}` may be empty). **Else** → **Failure Path**.
 - **Commands:** Blocks run `"{BKIT}" <noun> <verb> --flag=value`; `{BKIT}` = `bkit` printed by Step 1 `repo info`, until then `"$(dirname "$(git rev-parse --path-format=absolute --git-common-dir)")/node_modules/.bin/bkit"`. Stdout is `key: value` lines, nested keys indented under their parent (`a.b` = `b` under `a:`), lists of rows as tables: hold named keys under bare `UPPER_SNAKE` names, a `"quoted"` value without its quotes, and write a held name as `{VAR}` where it goes into a command or a `Context:` / `Read:` / `Create:` line. Exit non-zero with no `Route:` or recovery under **Failures** → **Failure Path**; exit 80 → mapped MCP tool (**gh MCP fallback**); exit 81 → end turn, re-run block. A flag still holding a literal `{PLACEHOLDER}` exits 2.
-- **Bounded correction:** **If** a bkit command fails with a structured error that declares effects = none and correctable = true (a guaranteed no-write rejection, checked by the engine fill before any write) → correct only what the error names, and retry with `--correction-of=<the rejected --operation>` and a fresh `--operation`. Allow at most two corrected retries per printed `scope`; a replay of a counted operation spends nothing. After a verified retry (`correction.verified`) resume the same sub-step. **If** the error reports uncertain effects → reconcile first by re-running the original `--operation`, and make no corrected candidate until that settles. A stricter command-specific route or limit wins over this allowance.
+- **Bounded correction:** **If** bkit prints effects = none and correctable = true (a guaranteed no-write rejection checked by the engine fill) → correct only the named error with `--correction-of=<rejected --operation>` and a fresh `--operation`. Allow at most two corrected retries per printed `scope`, with free replay of a counted operation. Resume the same sub-step only after `correction.verified`. **If** effects = uncertain → reconcile with the original `--operation` before correcting. A stricter command-specific route or limit wins.
 - **Deterministic bookkeeping:** Use the engine's validated execution context and artifact data for metadata, counts, paths and serialization. Agents supply substantive findings and judgments. Do not invent missing attribution or replace conflicting evidence with a guess.
 - **Recoverable execution errors:** Take each correction from verified evidence, and keep the correction budget across helper rewrites, tool switches and resume. Verify the required outputs before continuing; an unverified retry enters **Failure Path**.
 - **Uncertain effects:** Retry a write only when the engine establishes that the retry cannot duplicate or corrupt an effect. **If** the outcome cannot be established → preserve the work and report a blocker.
diff --git a/.agents/skills/bkit-auto/SKILL.md b/.agents/skills/bkit-auto/SKILL.md
index 750ea94a3..debae03e1 100644
--- a/.agents/skills/bkit-auto/SKILL.md
+++ b/.agents/skills/bkit-auto/SKILL.md
@@ -36,7 +36,7 @@ description: "Auto — Phase-routed dispatch of any bkit phase"
 - **Recovery scope:** Repository code, bkit commands, test and gate failures keep their explicit recovery or failure routes.
 - **Placeholders:** Assert `{PLACEHOLDERS}` such as `{PHASE}`, `{ARG}`, `{FID}`, `{ISSUE_ID}`, `{OWNER_REPO}`, `{OWNER}`, `{REPO}`, `{BRANCH}`, `{PR_NUMBER}`, etc non-empty if required before making tool calls (`{ISSUE_ID}` only when tracker wired — empty under `none`). **Else** → **Failure Path**.
 - **Commands:** Blocks run `"{BKIT}" <noun> <verb> --flag=value`; `{BKIT}` = `bkit` printed by Step 1 `repo info`, until then `"$(dirname "$(git rev-parse --path-format=absolute --git-common-dir)")/node_modules/.bin/bkit"`. Stdout is `key: value` lines, nested keys indented under their parent (`a.b` = `b` under `a:`), lists of rows as tables: hold named keys under bare `UPPER_SNAKE` names, a `"quoted"` value without its quotes, and write a held name as `{VAR}` where it goes into a command or a `Context:` / `Read:` / `Create:` line. Exit non-zero with no `Route:` or recovery under **Failures** → **Failure Path**; exit 81 → end turn, re-run block. A flag still holding a literal `{PLACEHOLDER}` exits 2.
-- **Bounded correction:** **If** a bkit command fails with a structured error that declares effects = none and correctable = true (a guaranteed no-write rejection, checked by the engine fill before any write) → correct only what the error names, and retry with `--correction-of=<the rejected --operation>` and a fresh `--operation`. Allow at most two corrected retries per printed `scope`; a replay of a counted operation spends nothing. After a verified retry (`correction.verified`) resume the same sub-step. **If** the error reports uncertain effects → reconcile first by re-running the original `--operation`, and make no corrected candidate until that settles. A stricter command-specific route or limit wins over this allowance.
+- **Bounded correction:** **If** bkit prints effects = none and correctable = true (a guaranteed no-write rejection checked by the engine fill) → correct only the named error with `--correction-of=<rejected --operation>` and a fresh `--operation`. Allow at most two corrected retries per printed `scope`, with free replay of a counted operation. Resume the same sub-step only after `correction.verified`. **If** effects = uncertain → reconcile with the original `--operation` before correcting. A stricter command-specific route or limit wins.
 - **Deterministic bookkeeping:** Use the engine's validated execution context and artifact data for metadata, counts, paths and serialization. Agents supply substantive findings and judgments. Do not invent missing attribution or replace conflicting evidence with a guess.
 - **Recoverable execution errors:** Take each correction from verified evidence, and keep the correction budget across helper rewrites, tool switches and resume. Verify the required outputs before continuing; an unverified retry enters **Failure Path**.
 - **Uncertain effects:** Retry a write only when the engine establishes that the retry cannot duplicate or corrupt an effect. **If** the outcome cannot be established → preserve the work and report a blocker.
diff --git a/.agents/skills/bkit-build/SKILL.md b/.agents/skills/bkit-build/SKILL.md
index abaf8c001..a9a9dbc1e 100644
--- a/.agents/skills/bkit-build/SKILL.md
+++ b/.agents/skills/bkit-build/SKILL.md
@@ -37,7 +37,7 @@ description: "Build Feature — Autonomous implementation"
 - **Placeholders:** Assert `{PLACEHOLDERS}` such as `{FID}`, `{YYYYMM}`, etc non-empty if required before making tool calls (`{ISSUE_ID}` may be empty). **Else** → **Failure Path**.
 - **Commands:** Blocks run `"{BKIT}" <noun> <verb> --flag=value`; `{BKIT}` = `bkit` printed by Step 1 `repo info`, until then `"$(dirname "$(git rev-parse --path-format=absolute --git-common-dir)")/node_modules/.bin/bkit"`. Stdout is `key: value` lines, nested keys indented under their parent (`a.b` = `b` under `a:`), lists of rows as tables: hold named keys under bare `UPPER_SNAKE` names, a `"quoted"` value without its quotes, and write a held name as `{VAR}` where it goes into a command or a `Context:` / `Read:` / `Create:` line. Exit non-zero with no `Route:` or recovery under **Failures** → **Failure Path**; exit 80 → mapped MCP tool (**gh MCP fallback**); exit 81 → end turn, re-run block. A flag still holding a literal `{PLACEHOLDER}` exits 2.
 - **CI wait turn-loop:** **If** a `bkit runs dispatch` block exits 81 (runtime cannot wait) or 80 (`gh` unavailable) → resolve the poll in the agent turn loop. Pass `--invocation="{INVOCATION}"` on every run of the block. Each orchestrator turn run once `bkit runs wait --pr={PR_NUMBER} --once` (on exit 80 read the PR's checks via `pull_request_read` instead), then record what it saw with `bkit runs handoff --invocation="{INVOCATION}" --repo={OWNER_REPO} --pr={PR_NUMBER} --head=<printed head> --branch={BRANCH} --result=<none|pending|success|failure|provider-error> --polls=1`. Follow the printed `nextAction`: `poll-again` → end turn and repeat; `retrigger`, `reconcile-retrigger` or `verdict` → re-run the block. The engine derives the attempts, errors and re-trigger state from the persisted rows; never supply a counter.
-- **Bounded correction:** **If** a bkit command fails with a structured error that declares effects = none and correctable = true (a guaranteed no-write rejection, checked by the engine fill before any write) → correct only what the error names, and retry with `--correction-of=<the rejected --operation>` and a fresh `--operation`. Allow at most two corrected retries per printed `scope`; a replay of a counted operation spends nothing. After a verified retry (`correction.verified`) resume the same sub-step. **If** the error reports uncertain effects → reconcile first by re-running the original `--operation`, and make no corrected candidate until that settles. A stricter command-specific route or limit wins over this allowance.
+- **Bounded correction:** **If** bkit prints effects = none and correctable = true (a guaranteed no-write rejection checked by the engine fill) → correct only the named error with `--correction-of=<rejected --operation>` and a fresh `--operation`. Allow at most two corrected retries per printed `scope`, with free replay of a counted operation. Resume the same sub-step only after `correction.verified`. **If** effects = uncertain → reconcile with the original `--operation` before correcting. A stricter command-specific route or limit wins.
 - **Deterministic bookkeeping:** Use the engine's validated execution context and artifact data for metadata, counts, paths and serialization. Agents supply substantive findings and judgments. Do not invent missing attribution or replace conflicting evidence with a guess.
 - **Recoverable execution errors:** Take each correction from verified evidence, and keep the correction budget across helper rewrites, tool switches and resume. Verify the required outputs before continuing; an unverified retry enters **Failure Path**.
 - **Uncertain effects:** Retry a write only when the engine establishes that the retry cannot duplicate or corrupt an effect. **If** the outcome cannot be established → preserve the work and report a blocker.
diff --git a/.agents/skills/bkit-debug/SKILL.md b/.agents/skills/bkit-debug/SKILL.md
index bbdde977f..e0cb235ae 100644
--- a/.agents/skills/bkit-debug/SKILL.md
+++ b/.agents/skills/bkit-debug/SKILL.md
@@ -37,7 +37,7 @@ description: "Debug Feature — Autonomous diagnosis and remediation"
 - **Placeholders:** Assert `{PLACEHOLDERS}` such as `{FID}`, `{YYYYMM}`, etc non-empty if required before making tool calls (`{ISSUE_ID}` may be empty). **Else** → **Failure Path**.
 - **Commands:** Blocks run `"{BKIT}" <noun> <verb> --flag=value`; `{BKIT}` = `bkit` printed by Step 1 `repo info`, until then `"$(dirname "$(git rev-parse --path-format=absolute --git-common-dir)")/node_modules/.bin/bkit"`. Stdout is `key: value` lines, nested keys indented under their parent (`a.b` = `b` under `a:`), lists of rows as tables: hold named keys under bare `UPPER_SNAKE` names, a `"quoted"` value without its quotes, and write a held name as `{VAR}` where it goes into a command or a `Context:` / `Read:` / `Create:` line. Exit non-zero with no `Route:` or recovery under **Failures** → **Failure Path**; exit 80 → mapped MCP tool (**gh MCP fallback**); exit 81 → end turn, re-run block. A flag still holding a literal `{PLACEHOLDER}` exits 2.
 - **CI wait turn-loop:** **If** a `bkit runs dispatch` block exits 81 (runtime cannot wait) or 80 (`gh` unavailable) → resolve the poll in the agent turn loop. Pass `--invocation="{INVOCATION}"` on every run of the block. Each orchestrator turn run once `bkit runs wait --pr={PR_NUMBER} --once` (on exit 80 read the PR's checks via `pull_request_read` instead), then record what it saw with `bkit runs handoff --invocation="{INVOCATION}" --repo={OWNER_REPO} --pr={PR_NUMBER} --head=<printed head> --branch={BRANCH} --result=<none|pending|success|failure|provider-error> --polls=1`. Follow the printed `nextAction`: `poll-again` → end turn and repeat; `retrigger`, `reconcile-retrigger` or `verdict` → re-run the block. The engine derives the attempts, errors and re-trigger state from the persisted rows; never supply a counter.
-- **Bounded correction:** **If** a bkit command fails with a structured error that declares effects = none and correctable = true (a guaranteed no-write rejection, checked by the engine fill before any write) → correct only what the error names, and retry with `--correction-of=<the rejected --operation>` and a fresh `--operation`. Allow at most two corrected retries per printed `scope`; a replay of a counted operation spends nothing. After a verified retry (`correction.verified`) resume the same sub-step. **If** the error reports uncertain effects → reconcile first by re-running the original `--operation`, and make no corrected candidate until that settles. A stricter command-specific route or limit wins over this allowance.
+- **Bounded correction:** **If** bkit prints effects = none and correctable = true (a guaranteed no-write rejection checked by the engine fill) → correct only the named error with `--correction-of=<rejected --operation>` and a fresh `--operation`. Allow at most two corrected retries per printed `scope`, with free replay of a counted operation. Resume the same sub-step only after `correction.verified`. **If** effects = uncertain → reconcile with the original `--operation` before correcting. A stricter command-specific route or limit wins.
 - **Deterministic bookkeeping:** Use the engine's validated execution context and artifact data for metadata, counts, paths and serialization. Agents supply substantive findings and judgments. Do not invent missing attribution or replace conflicting evidence with a guess.
 - **Recoverable execution errors:** Take each correction from verified evidence, and keep the correction budget across helper rewrites, tool switches and resume. Verify the required outputs before continuing; an unverified retry enters **Failure Path**.
 - **Uncertain effects:** Retry a write only when the engine establishes that the retry cannot duplicate or corrupt an effect. **If** the outcome cannot be established → preserve the work and report a blocker.
diff --git a/.agents/skills/bkit-design/SKILL.md b/.agents/skills/bkit-design/SKILL.md
index 44161f82f..08a68ea58 100644
--- a/.agents/skills/bkit-design/SKILL.md
+++ b/.agents/skills/bkit-design/SKILL.md
@@ -36,7 +36,7 @@ description: "Design Feature — Autonomous design phase"
 - **Recovery scope:** Repository code, bkit commands, test and gate failures keep their explicit recovery or failure routes.
 - **Placeholders:** Assert `{PLACEHOLDERS}` such as `{FID}`, `{YYYYMM}`, etc non-empty if required before making tool calls (`{ISSUE_ID}` may be empty). **Else** → **Failure Path**.
 - **Commands:** Blocks run `"{BKIT}" <noun> <verb> --flag=value`; `{BKIT}` = `bkit` printed by Step 1 `repo info`, until then `"$(dirname "$(git rev-parse --path-format=absolute --git-common-dir)")/node_modules/.bin/bkit"`. Stdout is `key: value` lines, nested keys indented under their parent (`a.b` = `b` under `a:`), lists of rows as tables: hold named keys under bare `UPPER_SNAKE` names, a `"quoted"` value without its quotes, and write a held name as `{VAR}` where it goes into a command or a `Context:` / `Read:` / `Create:` line. Exit non-zero with no `Route:` or recovery under **Failures** → **Failure Path**; exit 80 → mapped MCP tool (**gh MCP fallback**); exit 81 → end turn, re-run block. A flag still holding a literal `{PLACEHOLDER}` exits 2.
-- **Bounded correction:** **If** a bkit command fails with a structured error that declares effects = none and correctable = true (a guaranteed no-write rejection, checked by the engine fill before any write) → correct only what the error names, and retry with `--correction-of=<the rejected --operation>` and a fresh `--operation`. Allow at most two corrected retries per printed `scope`; a replay of a counted operation spends nothing. After a verified retry (`correction.verified`) resume the same sub-step. **If** the error reports uncertain effects → reconcile first by re-running the original `--operation`, and make no corrected candidate until that settles. A stricter command-specific route or limit wins over this allowance.
+- **Bounded correction:** **If** bkit prints effects = none and correctable = true (a guaranteed no-write rejection checked by the engine fill) → correct only the named error with `--correction-of=<rejected --operation>` and a fresh `--operation`. Allow at most two corrected retries per printed `scope`, with free replay of a counted operation. Resume the same sub-step only after `correction.verified`. **If** effects = uncertain → reconcile with the original `--operation` before correcting. A stricter command-specific route or limit wins.
 - **Deterministic bookkeeping:** Use the engine's validated execution context and artifact data for metadata, counts, paths and serialization. Agents supply substantive findings and judgments. Do not invent missing attribution or replace conflicting evidence with a guess.
 - **Recoverable execution errors:** Take each correction from verified evidence, and keep the correction budget across helper rewrites, tool switches and resume. Verify the required outputs before continuing; an unverified retry enters **Failure Path**.
 - **Uncertain effects:** Retry a write only when the engine establishes that the retry cannot duplicate or corrupt an effect. **If** the outcome cannot be established → preserve the work and report a blocker.
diff --git a/.agents/skills/bkit-plan/SKILL.md b/.agents/skills/bkit-plan/SKILL.md
index a8c5d8a54..e817462de 100644
--- a/.agents/skills/bkit-plan/SKILL.md
+++ b/.agents/skills/bkit-plan/SKILL.md
@@ -36,7 +36,7 @@ description: "Plan Feature — Autonomous plan generation"
 - **Recovery scope:** Repository code, bkit commands, test and gate failures keep their explicit recovery or failure routes.
 - **Placeholders:** Assert `{PLACEHOLDERS}` such as `{FID}`, `{YYYYMM}`, `{PARENT_FID}`, `{PARENT_YYYYMM}`, etc non-empty if required before making tool calls (`{ISSUE_ID}` may be empty). **Else** → **Failure Path**.
 - **Commands:** Blocks run `"{BKIT}" <noun> <verb> --flag=value`; `{BKIT}` = `bkit` printed by Step 1 `repo info`, until then `"$(dirname "$(git rev-parse --path-format=absolute --git-common-dir)")/node_modules/.bin/bkit"`. Stdout is `key: value` lines, nested keys indented under their parent (`a.b` = `b` under `a:`), lists of rows as tables: hold named keys under bare `UPPER_SNAKE` names, a `"quoted"` value without its quotes, and write a held name as `{VAR}` where it goes into a command or a `Context:` / `Read:` / `Create:` line. Exit non-zero with no `Route:` or recovery under **Failures** → **Failure Path**; exit 80 → mapped MCP tool (**gh MCP fallback**); exit 81 → end turn, re-run block. A flag still holding a literal `{PLACEHOLDER}` exits 2.
-- **Bounded correction:** **If** a bkit command fails with a structured error that declares effects = none and correctable = true (a guaranteed no-write rejection, checked by the engine fill before any write) → correct only what the error names, and retry with `--correction-of=<the rejected --operation>` and a fresh `--operation`. Allow at most two corrected retries per printed `scope`; a replay of a counted operation spends nothing. After a verified retry (`correction.verified`) resume the same sub-step. **If** the error reports uncertain effects → reconcile first by re-running the original `--operation`, and make no corrected candidate until that settles. A stricter command-specific route or limit wins over this allowance.
+- **Bounded correction:** **If** bkit prints effects = none and correctable = true (a guaranteed no-write rejection checked by the engine fill) → correct only the named error with `--correction-of=<rejected --operation>` and a fresh `--operation`. Allow at most two corrected retries per printed `scope`, with free replay of a counted operation. Resume the same sub-step only after `correction.verified`. **If** effects = uncertain → reconcile with the original `--operation` before correcting. A stricter command-specific route or limit wins.
 - **Deterministic bookkeeping:** Use the engine's validated execution context and artifact data for metadata, counts, paths and serialization. Agents supply substantive findings and judgments. Do not invent missing attribution or replace conflicting evidence with a guess.
 - **Recoverable execution errors:** Take each correction from verified evidence, and keep the correction budget across helper rewrites, tool switches and resume. Verify the required outputs before continuing; an unverified retry enters **Failure Path**.
 - **Uncertain effects:** Retry a write only when the engine establishes that the retry cannot duplicate or corrupt an effect. **If** the outcome cannot be established → preserve the work and report a blocker.
diff --git a/.agents/skills/bkit-ship/SKILL.md b/.agents/skills/bkit-ship/SKILL.md
index 630f6e8fd..ea1757e6f 100644
--- a/.agents/skills/bkit-ship/SKILL.md
+++ b/.agents/skills/bkit-ship/SKILL.md
@@ -36,7 +36,7 @@ description: "Ship Feature — Autonomous merge and archive"
 - **Recovery scope:** Repository code, bkit commands, test and gate failures keep their explicit recovery or failure routes.
 - **Placeholders:** Assert `{PLACEHOLDERS}` such as `{FID}`, `{YYYYMM}`, etc non-empty if required before making tool calls (`{ISSUE_ID}` may be empty). **Else** → **Failure Path**.
 - **Commands:** Blocks run `"{BKIT}" <noun> <verb> --flag=value`; `{BKIT}` = `bkit` printed by Step 1 `repo info`, until then `"$(dirname "$(git rev-parse --path-format=absolute --git-common-dir)")/node_modules/.bin/bkit"`. Stdout is `key: value` lines, nested keys indented under their parent (`a.b` = `b` under `a:`), lists of rows as tables: hold named keys under bare `UPPER_SNAKE` names, a `"quoted"` value without its quotes, and write a held name as `{VAR}` where it goes into a command or a `Context:` / `Read:` / `Create:` line. Exit non-zero with no `Route:` or recovery under **Failures** → **Failure Path**; exit 80 → mapped MCP tool (**gh MCP fallback**); exit 81 → end turn, re-run block. A flag still holding a literal `{PLACEHOLDER}` exits 2.
-- **Bounded correction:** **If** a bkit command fails with a structured error that declares effects = none and correctable = true (a guaranteed no-write rejection, checked by the engine fill before any write) → correct only what the error names, and retry with `--correction-of=<the rejected --operation>` and a fresh `--operation`. Allow at most two corrected retries per printed `scope`; a replay of a counted operation spends nothing. After a verified retry (`correction.verified`) resume the same sub-step. **If** the error reports uncertain effects → reconcile first by re-running the original `--operation`, and make no corrected candidate until that settles. A stricter command-specific route or limit wins over this allowance.
+- **Bounded correction:** **If** bkit prints effects = none and correctable = true (a guaranteed no-write rejection checked by the engine fill) → correct only the named error with `--correction-of=<rejected --operation>` and a fresh `--operation`. Allow at most two corrected retries per printed `scope`, with free replay of a counted operation. Resume the same sub-step only after `correction.verified`. **If** effects = uncertain → reconcile with the original `--operation` before correcting. A stricter command-specific route or limit wins.
 - **Deterministic bookkeeping:** Use the engine's validated execution context and artifact data for metadata, counts, paths and serialization. Agents supply substantive findings and judgments. Do not invent missing attribution or replace conflicting evidence with a guess.
 - **Recoverable execution errors:** Take each correction from verified evidence, and keep the correction budget across helper rewrites, tool switches and resume. Verify the required outputs before continuing; an unverified retry enters **Failure Path**.
 - **Uncertain effects:** Retry a write only when the engine establishes that the retry cannot duplicate or corrupt an effect. **If** the outcome cannot be established → preserve the work and report a blocker.
diff --git a/.bkit/cli.md b/.bkit/cli.md
index 7fb7dbf64..3c6c8ba5a 100644
--- a/.bkit/cli.md
+++ b/.bkit/cli.md
@@ -48,7 +48,7 @@ CI check names come from `package.json` `bkit.testing.ciCapstone` (default `bkit
 
 No workflow file calls a script outside a `bkit` command; the slop plugin `bkit-slop-type-suppression.mjs` is a copy-and-own template (`scripts/slop/`). `bkit-cloud.yml` reads the debug limits from `package.json` with `jq` because its guards run before bkit is installed.
 
-**Bounded correction:** `bkit ledgers append --operation=<id>` is replay-safe; a guaranteed no-write rejection prints a structured error (effects = none, correctable = true) with a `scope`. The corrected candidate is `bkit ledgers append --correction-of=<rejected operation> --operation=<fresh id>`; `bkit counters correction` spends from the same two-retry budget per scope, and a replay of a counted operation spends nothing only for the same request: `--request-hash` carries the candidate's canonical hash (`ledgers append --correction-of` passes it itself), and the same id with other rows is refused. `bkit ledgers query` reads a ledger's canonical winners without writing, so an agent checks state instead of guessing it. `bkit runs handoff` records CI poll observations so a re-entered `bkit runs dispatch --invocation=<id>` resumes from persisted rows, with no counter supplied. `bkit counters correction` works inside a workflow run only.
+**Bounded correction:** `bkit ledgers append --operation=<id>` is replay-safe. A guaranteed no-write rejection prints an `error` object in ordinary text and JSON output with effects = none, correctable = true and a `scope`. The corrected candidate is `bkit ledgers append --correction-of=<rejected operation> --operation=<fresh id>`. `bkit counters correction` spends from the same two-retry budget per scope. A counted operation's replay spends nothing only for the same request. `--request-hash` carries the candidate's canonical hash (`ledgers append --correction-of` passes it itself), and the same id with other rows is refused. `bkit ledgers query` reads a ledger's canonical winners without writing, so an agent checks state instead of guessing it. `bkit runs handoff` records CI poll observations so a re-entered `bkit runs dispatch --invocation=<id>` resumes from persisted rows, with no counter supplied. `bkit counters correction` works inside a workflow run only.
 
 First install, upgrade and uninstall: `.bkit/install.md`. Upgrade prompt to paste into your AI: `.bkit/install.md` § Upgrade — already installed.
 
diff --git a/.bkit/core/.bkit/cli.md b/.bkit/core/.bkit/cli.md
index b145fdef6..ae32c1f46 100644
--- a/.bkit/core/.bkit/cli.md
+++ b/.bkit/core/.bkit/cli.md
@@ -48,7 +48,7 @@ CI check names come from `package.json` `bkit.testing.ciCapstone` (default `bkit
 
 No workflow file calls a script outside a `bkit` command; the slop plugin `bkit-slop-type-suppression.mjs` is a copy-and-own template (`scripts/slop/`). `bkit-cloud.yml` reads the debug limits from `package.json` with `jq` because its guards run before bkit is installed.
 
-**Bounded correction:** `bkit ledgers append --operation=<id>` is replay-safe; a guaranteed no-write rejection prints a structured error (effects = none, correctable = true) with a `scope`. The corrected candidate is `bkit ledgers append --correction-of=<rejected operation> --operation=<fresh id>`; `bkit counters correction` spends from the same two-retry budget per scope, and a replay of a counted operation spends nothing only for the same request: `--request-hash` carries the candidate's canonical hash (`ledgers append --correction-of` passes it itself), and the same id with other rows is refused. `bkit ledgers query` reads a ledger's canonical winners without writing, so an agent checks state instead of guessing it. `bkit runs handoff` records CI poll observations so a re-entered `bkit runs dispatch --invocation=<id>` resumes from persisted rows, with no counter supplied. `bkit counters correction` works inside a workflow run only.
+**Bounded correction:** `bkit ledgers append --operation=<id>` is replay-safe. A guaranteed no-write rejection prints an `error` object in ordinary text and JSON output with effects = none, correctable = true and a `scope`. The corrected candidate is `bkit ledgers append --correction-of=<rejected operation> --operation=<fresh id>`. `bkit counters correction` spends from the same two-retry budget per scope. A counted operation's replay spends nothing only for the same request. `--request-hash` carries the candidate's canonical hash (`ledgers append --correction-of` passes it itself), and the same id with other rows is refused. `bkit ledgers query` reads a ledger's canonical winners without writing, so an agent checks state instead of guessing it. `bkit runs handoff` records CI poll observations so a re-entered `bkit runs dispatch --invocation=<id>` resumes from persisted rows, with no counter supplied. `bkit counters correction` works inside a workflow run only.
 
 First install, upgrade and uninstall: `.bkit/install.md`. Upgrade prompt to paste into your AI: `.bkit/install.md` § Upgrade — already installed.
 
diff --git a/.bkit/core/.bkit/workflows.md b/.bkit/core/.bkit/workflows.md
index 6b6a8eccd..7b02e2df4 100644
--- a/.bkit/core/.bkit/workflows.md
+++ b/.bkit/core/.bkit/workflows.md
@@ -1562,7 +1562,7 @@ An outcome-verification gate. After the final loud push, it confirms that the bk
 - **Ship Step 9 duplicate-dispatch probe (not the gate):** `bkit runs wait --head=<VALIDATED_HEAD> --branch= --until=present --dispatch-if-absent` probes for a CI-workflow run at that head, presence only (`SHIP_PROBE_ATTEMPTS` x `SHIP_PROBE_INTERVAL_S`), and runs `gh workflow run {bkit.testing.ciWorkflow}` only on no-run. The head move it follows (Path B's Step 4 push of the local `origin/dev` merge) carries `[skip ci]`, so no `pull_request` run fires and the probe dispatches one; a run that did fire at the same SHA is found and reused instead, and the template `bkit-ci.yml` groups `pull_request` by PR number but `workflow_dispatch` by ref — different groups, so neither cancels the other and both runs complete. The probe carries no outcome vocabulary and is never a pass condition (no `self-healed`/`no-ci` path exists at ship): the head-anchored completion poll (`--until=completed`) and `bkit runs gate` at Gate 10 still own the verdict, so the "masks essential tests skipped" objection does not apply. Probe `err` → dispatch. Row `ship-revalidate-dispatch` records `probe` / `dispatched` / `attempts`. The 60s budget is load-bearing: a `pull_request` run surfacing after it reproduces the duplicate this probe removes. Auto-fired runs typically appear ~10-20s after the push, but auto-fire is intermittent, so the probe must keep failing safe to dispatch rather than reading a slow or absent run as "no CI".
 - **Ship Gate 10 + squash `--body ""`:** merge — squash subject = dev HEAD.
 
-**Bounded correction and CI re-entry:** A bkit command rejected before any write (effects = none, correctable = true) gets at most two corrected retries per printed `scope` through `bkit ledgers append --correction-of=<rejected operation>`; the engine derives the scope and the count, so a replay spends nothing. Uncertain effects are reconciled with the original `--operation` first. A stricter command-specific route or limit wins; authorization, gate and check failures keep the Failure Path. The CI wait turn-loop records each poll turn with `bkit runs handoff --invocation=<id>`, and `bkit runs dispatch --invocation=<id>` resumes from the persisted rows: no counter is supplied, a re-trigger commit and push happen once, and rows for another repo, PR or head never count.
+**Bounded correction and CI re-entry:** A bkit command's ordinary text and JSON error output expose its declared `effects`, `correctable` and `scope`. A guaranteed no-write rejection (effects = none, correctable = true) gets at most two corrected retries per printed `scope` through `bkit ledgers append --correction-of=<rejected operation>`. The engine derives the scope and count, so a counted operation's replay spends nothing. Uncertain effects are reconciled with the original `--operation` first. A stricter command-specific route or limit wins. Authorization, gate and check failures keep the Failure Path. The CI wait turn-loop records each poll turn with `bkit runs handoff --invocation=<id>`, and `bkit runs dispatch --invocation=<id>` resumes from the persisted rows. No counter is supplied, a re-trigger commit and push happen once, and rows for another repo, PR or head never count.
 
 **Gate outcomes (4-state terminal verdict):**
 
diff --git a/.bkit/core/engine/commands/lib.test.ts b/.bkit/core/engine/commands/lib.test.ts
index 0e08d44ba..bfbfbafec 100644
--- a/.bkit/core/engine/commands/lib.test.ts
+++ b/.bkit/core/engine/commands/lib.test.ts
@@ -7,6 +7,7 @@ import { afterEach, describe, expect, it } from "vitest";
 
 import {
   CommandError,
+  CorrectionExhausted,
   EXIT,
   INVOCATION_FLAG,
   NoWriteRejection,
@@ -1038,20 +1039,87 @@ describe("bounded correction eligibility", () => {
     },
   });
 
-  async function fail(make: () => Error, journal?: Parameters<typeof runCommand>[2]["journal"]) {
+  async function fail(
+    make: () => Error,
+    journal?: Parameters<typeof runCommand>[2]["journal"],
+    json = true,
+  ) {
     const out: string[] = [];
     const err: string[] = [];
-    const code = await runCommand(["probe", "go", "--json"], [verbThrowing(make)], {
-      classicVerbs: new Set(),
-      cwd: os.tmpdir(),
-      io: { stdout: (t) => out.push(t), stderr: (t) => err.push(t) },
-      ...(journal === undefined ? {} : { journal }),
-    });
+    const code = await runCommand(
+      ["probe", "go", ...(json ? ["--json"] : [])],
+      [verbThrowing(make)],
+      {
+        classicVerbs: new Set(),
+        cwd: os.tmpdir(),
+        io: { stdout: (t) => out.push(t), stderr: (t) => err.push(t) },
+        ...(journal === undefined ? {} : { journal }),
+      },
+    );
     return { code, out: out.join(""), err: err.join("") };
   }
 
   const errorOf = (out: string) => (JSON.parse(out) as { error: Record<string, unknown> }).error;
 
+  it("prints declared correction metadata in ordinary output without changing refusal controls", async () => {
+    const scope = "ledgers-append:failures";
+    const cases = [
+      {
+        make: () => new NoWriteRejection(8, "row 2 has no summary", { scope, substep: "append" }),
+        error: {
+          code: 8,
+          message: "row 2 has no summary",
+          effects: "none",
+          correctable: true,
+          scope,
+          substep: "append",
+        },
+      },
+      {
+        make: () => new CorrectionExhausted(EXIT.NO, "correction budget spent", scope),
+        error: {
+          code: EXIT.NO,
+          message: "correction budget spent",
+          effects: "none",
+          correctable: false,
+          exhausted: true,
+          scope,
+        },
+      },
+      {
+        make: () => new UncertainEffect(EXIT.NO, "append response lost"),
+        error: {
+          code: EXIT.NO,
+          message: "append response lost",
+          effects: "uncertain",
+          correctable: false,
+        },
+      },
+    ];
+    for (const { make, error } of cases) {
+      const ordinary = await fail(make, undefined, false);
+      const structured = await fail(make);
+      expect(ordinary.code).toBe(error.code);
+      expect(ordinary.err).toBe(`[bkit-probe] ${error.message}\n`);
+      expect(parseText(ordinary.out)).toEqual({ error });
+      expect(structured.code).toBe(error.code);
+      expect(structured.err).toBe(ordinary.err);
+      expect(JSON.parse(structured.out)).toEqual({ error });
+    }
+
+    for (const code of [EXIT.USAGE, EXIT.NEEDS_HUMAN]) {
+      const make = () => new CommandError(code, "refused");
+      const ordinary = await fail(make, undefined, false);
+      const structured = await fail(make);
+      expect(ordinary.code).toBe(code);
+      expect(structured.code).toBe(code);
+      expect(ordinary.err).toBe("[bkit-probe] refused\n");
+      expect(structured.err).toBe(ordinary.err);
+      expect(ordinary.out).toBe("");
+      expect(structured.out).toBe("");
+    }
+  });
+
   it("exposes no-write correction eligibility only for declared pre-effect validation", async () => {
     // Declared pre-effect validation: the structured error says nothing was written and a correction may follow.
     const declared = await fail(
diff --git a/.bkit/core/engine/commands/lib.ts b/.bkit/core/engine/commands/lib.ts
index b55b6222e..8c54fa183 100644
--- a/.bkit/core/engine/commands/lib.ts
+++ b/.bkit/core/engine/commands/lib.ts
@@ -100,7 +100,7 @@ export class CorrectionExhausted extends CommandError {
   }
 }
 
-/** The structured `--json` error for the declared classes; every other error prints none. */
+/** Declared error metadata for text and JSON output; every other error prints none. */
 function structuredError(err: CommandError): Record<string, unknown> | null {
   if (err instanceof CorrectionExhausted) {
     return {
@@ -985,8 +985,11 @@ export async function runCommand(
   } catch (err) {
     if (!(err instanceof CommandError)) throw err;
     io.stderr(`${tag} ${err.message}\n`);
-    const structured = ctx.json ? structuredError(err) : null;
-    if (structured !== null) io.stdout(`${JSON.stringify({ error: structured })}\n`);
+    const structured = structuredError(err);
+    if (structured !== null) {
+      const output = { error: structured };
+      io.stdout(ctx.json ? `${JSON.stringify(output)}\n` : renderText(output));
+    }
     outcome = err.code;
     return err.code;
   } finally {
diff --git a/.bkit/core/engine/ledgers/journal.integration.test.ts b/.bkit/core/engine/ledgers/journal.integration.test.ts
index 8c30d50f1..b23006bca 100644
--- a/.bkit/core/engine/ledgers/journal.integration.test.ts
+++ b/.bkit/core/engine/ledgers/journal.integration.test.ts
@@ -22,6 +22,7 @@ import {
 } from "../commands/lib";
 import { ledgerOperationsFile, pendingLedgerIntents } from "./status";
 import { COMMANDS } from "../commands/registry";
+import { parseText } from "../shared/text";
 import { branchesCommand } from "../commands/workflow/branches";
 import {
   appendLedgerRows,
@@ -1445,6 +1446,61 @@ describe("bounded correction on real ledgers", () => {
     return fs.existsSync(file) ? fs.readFileSync(file, "utf-8") : "";
   };
 
+  it("exposes a real ledger rejection scope in ordinary output and preserves JSON and generic refusals", async () => {
+    const id = await issue(worktree, ["--agent=bkit-build-plan-tests"]);
+    const file = path.join(main, "rows-ordinary-rejection.json");
+    fs.writeFileSync(file, JSON.stringify([invalidRow()]));
+    const args = [
+      "ledgers",
+      "append",
+      `--root=${worktree}`,
+      "--ledger=knowledge",
+      `--rows=${file}`,
+      `--invocation=${id}`,
+      "--operation=ordinary-rejection",
+    ];
+    const out: string[] = [];
+    const err: string[] = [];
+    const code = await runCommand(args, [ledgersCommand], {
+      classicVerbs: new Set(),
+      cwd: worktree,
+      io: { stdout: (text) => out.push(text), stderr: (text) => err.push(text) },
+    });
+    const structured = await append(id, [invalidRow()], "knowledge", "--operation=json-rejection");
+    expect(code).toBe(8);
+    expect(structured.code).toBe(8);
+    expect(parseText(out.join(""))).toEqual(structured.json);
+    expect(structured.json!["error"]).toMatchObject({
+      code: 8,
+      effects: "none",
+      correctable: true,
+      substep: "append",
+      scope: expect.stringContaining("ledgers-append:knowledge:"),
+    });
+    expect(err.join("")).toBe(structured.err);
+    expect(err.join("")).toContain("BOGUS");
+    expect(ledgerBytes("knowledge")).toBe("");
+    expect(corrections()).toHaveLength(2);
+
+    fs.writeFileSync(file, "[null]");
+    const genericOut: string[] = [];
+    const genericErr: string[] = [];
+    const generic = await runCommand(
+      ["ledgers", "append", `--root=${worktree}`, "--ledger=knowledge", `--rows=${file}`],
+      [ledgersCommand],
+      {
+        classicVerbs: new Set(),
+        cwd: worktree,
+        io: { stdout: (text) => genericOut.push(text), stderr: (text) => genericErr.push(text) },
+      },
+    );
+    expect(generic).toBe(8);
+    expect(genericOut.join("")).toBe("");
+    expect(genericErr.join("")).toBe("[bkit-ledgers] row 1: not a JSON object\n");
+    expect(ledgerBytes("knowledge")).toBe("");
+    expect(corrections()).toHaveLength(2);
+  });
+
   it("resumes corrected substep and blocks exhausted unauthorized or uncertain effects", async () => {
     const first = await issue(worktree, ["--agent=bkit-build-plan-tests"]);
 
diff --git a/.bkit/core/engine/render/__snapshots__/bkit-build.none.txt b/.bkit/core/engine/render/__snapshots__/bkit-build.none.txt
index 1f94b781c..fe519ca1f 100644
--- a/.bkit/core/engine/render/__snapshots__/bkit-build.none.txt
+++ b/.bkit/core/engine/render/__snapshots__/bkit-build.none.txt
@@ -35,7 +35,7 @@ description: "Build Feature — Autonomous implementation"
 - **Placeholders:** Assert `{PLACEHOLDERS}` such as `{FID}`, `{YYYYMM}`, etc non-empty if required before making tool calls. **Else** → **Failure Path**.
 - **Commands:** Blocks run `"{BKIT}" <noun> <verb> --flag=value`; `{BKIT}` = `bkit` printed by Step 1 `repo info`, until then `"$(dirname "$(git rev-parse --path-format=absolute --git-common-dir)")/node_modules/.bin/bkit"`. Stdout is `key: value` lines, nested keys indented under their parent (`a.b` = `b` under `a:`), lists of rows as tables: hold named keys under bare `UPPER_SNAKE` names, a `"quoted"` value without its quotes, and write a held name as `{VAR}` where it goes into a command or a `Context:` / `Read:` / `Create:` line. Exit non-zero with no `Route:` or recovery under **Failures** → **Failure Path**; exit 80 → mapped MCP tool (**gh MCP fallback**); exit 81 → end turn, re-run block. A flag still holding a literal `{PLACEHOLDER}` exits 2.
 - **CI wait turn-loop:** **If** a `bkit runs dispatch` block exits 81 (runtime cannot wait) or 80 (`gh` unavailable) → resolve the poll in the agent turn loop. Pass `--invocation="{INVOCATION}"` on every run of the block. Each orchestrator turn run once `bkit runs wait --pr={PR_NUMBER} --once` (on exit 80 read the PR's checks via `pull_request_read` instead), then record what it saw with `bkit runs handoff --invocation="{INVOCATION}" --repo={OWNER_REPO} --pr={PR_NUMBER} --head=<printed head> --branch={BRANCH} --result=<none|pending|success|failure|provider-error> --polls=1`. Follow the printed `nextAction`: `poll-again` → end turn and repeat; `retrigger`, `reconcile-retrigger` or `verdict` → re-run the block. The engine derives the attempts, errors and re-trigger state from the persisted rows; never supply a counter.
-- **Bounded correction:** **If** a bkit command fails with a structured error that declares effects = none and correctable = true (a guaranteed no-write rejection, checked by the engine fill before any write) → correct only what the error names, and retry with `--correction-of=<the rejected --operation>` and a fresh `--operation`. Allow at most two corrected retries per printed `scope`; a replay of a counted operation spends nothing. After a verified retry (`correction.verified`) resume the same sub-step. **If** the error reports uncertain effects → reconcile first by re-running the original `--operation`, and make no corrected candidate until that settles. A stricter command-specific route or limit wins over this allowance.
+- **Bounded correction:** **If** bkit prints effects = none and correctable = true (a guaranteed no-write rejection checked by the engine fill) → correct only the named error with `--correction-of=<rejected --operation>` and a fresh `--operation`. Allow at most two corrected retries per printed `scope`, with free replay of a counted operation. Resume the same sub-step only after `correction.verified`. **If** effects = uncertain → reconcile with the original `--operation` before correcting. A stricter command-specific route or limit wins.
 - **Deterministic bookkeeping:** Use the engine's validated execution context and artifact data for metadata, counts, paths and serialization. Agents supply substantive findings and judgments. Do not invent missing attribution or replace conflicting evidence with a guess.
 - **Recoverable execution errors:** Take each correction from verified evidence, and keep the correction budget across helper rewrites, tool switches and resume. Verify the required outputs before continuing; an unverified retry enters **Failure Path**.
 - **Uncertain effects:** Retry a write only when the engine establishes that the retry cannot duplicate or corrupt an effect. **If** the outcome cannot be established → preserve the work and report a blocker.
diff --git a/.bkit/core/engine/render/__snapshots__/bkit-debug.none.txt b/.bkit/core/engine/render/__snapshots__/bkit-debug.none.txt
index 2d4321b17..c63487ffd 100644
--- a/.bkit/core/engine/render/__snapshots__/bkit-debug.none.txt
+++ b/.bkit/core/engine/render/__snapshots__/bkit-debug.none.txt
@@ -35,7 +35,7 @@ description: "Debug Feature — Autonomous diagnosis and remediation"
 - **Placeholders:** Assert `{PLACEHOLDERS}` such as `{FID}`, `{YYYYMM}`, etc non-empty if required before making tool calls. **Else** → **Failure Path**.
 - **Commands:** Blocks run `"{BKIT}" <noun> <verb> --flag=value`; `{BKIT}` = `bkit` printed by Step 1 `repo info`, until then `"$(dirname "$(git rev-parse --path-format=absolute --git-common-dir)")/node_modules/.bin/bkit"`. Stdout is `key: value` lines, nested keys indented under their parent (`a.b` = `b` under `a:`), lists of rows as tables: hold named keys under bare `UPPER_SNAKE` names, a `"quoted"` value without its quotes, and write a held name as `{VAR}` where it goes into a command or a `Context:` / `Read:` / `Create:` line. Exit non-zero with no `Route:` or recovery under **Failures** → **Failure Path**; exit 80 → mapped MCP tool (**gh MCP fallback**); exit 81 → end turn, re-run block. A flag still holding a literal `{PLACEHOLDER}` exits 2.
 - **CI wait turn-loop:** **If** a `bkit runs dispatch` block exits 81 (runtime cannot wait) or 80 (`gh` unavailable) → resolve the poll in the agent turn loop. Pass `--invocation="{INVOCATION}"` on every run of the block. Each orchestrator turn run once `bkit runs wait --pr={PR_NUMBER} --once` (on exit 80 read the PR's checks via `pull_request_read` instead), then record what it saw with `bkit runs handoff --invocation="{INVOCATION}" --repo={OWNER_REPO} --pr={PR_NUMBER} --head=<printed head> --branch={BRANCH} --result=<none|pending|success|failure|provider-error> --polls=1`. Follow the printed `nextAction`: `poll-again` → end turn and repeat; `retrigger`, `reconcile-retrigger` or `verdict` → re-run the block. The engine derives the attempts, errors and re-trigger state from the persisted rows; never supply a counter.
-- **Bounded correction:** **If** a bkit command fails with a structured error that declares effects = none and correctable = true (a guaranteed no-write rejection, checked by the engine fill before any write) → correct only what the error names, and retry with `--correction-of=<the rejected --operation>` and a fresh `--operation`. Allow at most two corrected retries per printed `scope`; a replay of a counted operation spends nothing. After a verified retry (`correction.verified`) resume the same sub-step. **If** the error reports uncertain effects → reconcile first by re-running the original `--operation`, and make no corrected candidate until that settles. A stricter command-specific route or limit wins over this allowance.
+- **Bounded correction:** **If** bkit prints effects = none and correctable = true (a guaranteed no-write rejection checked by the engine fill) → correct only the named error with `--correction-of=<rejected --operation>` and a fresh `--operation`. Allow at most two corrected retries per printed `scope`, with free replay of a counted operation. Resume the same sub-step only after `correction.verified`. **If** effects = uncertain → reconcile with the original `--operation` before correcting. A stricter command-specific route or limit wins.
 - **Deterministic bookkeeping:** Use the engine's validated execution context and artifact data for metadata, counts, paths and serialization. Agents supply substantive findings and judgments. Do not invent missing attribution or replace conflicting evidence with a guess.
 - **Recoverable execution errors:** Take each correction from verified evidence, and keep the correction budget across helper rewrites, tool switches and resume. Verify the required outputs before continuing; an unverified retry enters **Failure Path**.
 - **Uncertain effects:** Retry a write only when the engine establishes that the retry cannot duplicate or corrupt an effect. **If** the outcome cannot be established → preserve the work and report a blocker.
diff --git a/.bkit/core/engine/render/__snapshots__/bkit-design.none.txt b/.bkit/core/engine/render/__snapshots__/bkit-design.none.txt
index d6a37a97f..0ca32a3f0 100644
--- a/.bkit/core/engine/render/__snapshots__/bkit-design.none.txt
+++ b/.bkit/core/engine/render/__snapshots__/bkit-design.none.txt
@@ -34,7 +34,7 @@ description: "Design Feature — Autonomous design phase"
 - **Recovery scope:** Repository code, bkit commands, test and gate failures keep their explicit recovery or failure routes.
 - **Placeholders:** Assert `{PLACEHOLDERS}` such as `{FID}`, `{YYYYMM}`, etc non-empty if required before making tool calls. **Else** → **Failure Path**.
 - **Commands:** Blocks run `"{BKIT}" <noun> <verb> --flag=value`; `{BKIT}` = `bkit` printed by Step 1 `repo info`, until then `"$(dirname "$(git rev-parse --path-format=absolute --git-common-dir)")/node_modules/.bin/bkit"`. Stdout is `key: value` lines, nested keys indented under their parent (`a.b` = `b` under `a:`), lists of rows as tables: hold named keys under bare `UPPER_SNAKE` names, a `"quoted"` value without its quotes, and write a held name as `{VAR}` where it goes into a command or a `Context:` / `Read:` / `Create:` line. Exit non-zero with no `Route:` or recovery under **Failures** → **Failure Path**; exit 80 → mapped MCP tool (**gh MCP fallback**); exit 81 → end turn, re-run block. A flag still holding a literal `{PLACEHOLDER}` exits 2.
-- **Bounded correction:** **If** a bkit command fails with a structured error that declares effects = none and correctable = true (a guaranteed no-write rejection, checked by the engine fill before any write) → correct only what the error names, and retry with `--correction-of=<the rejected --operation>` and a fresh `--operation`. Allow at most two corrected retries per printed `scope`; a replay of a counted operation spends nothing. After a verified retry (`correction.verified`) resume the same sub-step. **If** the error reports uncertain effects → reconcile first by re-running the original `--operation`, and make no corrected candidate until that settles. A stricter command-specific route or limit wins over this allowance.
+- **Bounded correction:** **If** bkit prints effects = none and correctable = true (a guaranteed no-write rejection checked by the engine fill) → correct only the named error with `--correction-of=<rejected --operation>` and a fresh `--operation`. Allow at most two corrected retries per printed `scope`, with free replay of a counted operation. Resume the same sub-step only after `correction.verified`. **If** effects = uncertain → reconcile with the original `--operation` before correcting. A stricter command-specific route or limit wins.
 - **Deterministic bookkeeping:** Use the engine's validated execution context and artifact data for metadata, counts, paths and serialization. Agents supply substantive findings and judgments. Do not invent missing attribution or replace conflicting evidence with a guess.
 - **Recoverable execution errors:** Take each correction from verified evidence, and keep the correction budget across helper rewrites, tool switches and resume. Verify the required outputs before continuing; an unverified retry enters **Failure Path**.
 - **Uncertain effects:** Retry a write only when the engine establishes that the retry cannot duplicate or corrupt an effect. **If** the outcome cannot be established → preserve the work and report a blocker.
diff --git a/.bkit/core/engine/render/__snapshots__/bkit-plan.none.txt b/.bkit/core/engine/render/__snapshots__/bkit-plan.none.txt
index 88fe25d56..f55aaa01c 100644
--- a/.bkit/core/engine/render/__snapshots__/bkit-plan.none.txt
+++ b/.bkit/core/engine/render/__snapshots__/bkit-plan.none.txt
@@ -34,7 +34,7 @@ description: "Plan Feature — Autonomous plan generation"
 - **Recovery scope:** Repository code, bkit commands, test and gate failures keep their explicit recovery or failure routes.
 - **Placeholders:** Assert `{PLACEHOLDERS}` such as `{FID}`, `{YYYYMM}`, `{PARENT_FID}`, `{PARENT_YYYYMM}`, etc non-empty if required before making tool calls. **Else** → **Failure Path**.
 - **Commands:** Blocks run `"{BKIT}" <noun> <verb> --flag=value`; `{BKIT}` = `bkit` printed by Step 1 `repo info`, until then `"$(dirname "$(git rev-parse --path-format=absolute --git-common-dir)")/node_modules/.bin/bkit"`. Stdout is `key: value` lines, nested keys indented under their parent (`a.b` = `b` under `a:`), lists of rows as tables: hold named keys under bare `UPPER_SNAKE` names, a `"quoted"` value without its quotes, and write a held name as `{VAR}` where it goes into a command or a `Context:` / `Read:` / `Create:` line. Exit non-zero with no `Route:` or recovery under **Failures** → **Failure Path**; exit 80 → mapped MCP tool (**gh MCP fallback**); exit 81 → end turn, re-run block. A flag still holding a literal `{PLACEHOLDER}` exits 2.
-- **Bounded correction:** **If** a bkit command fails with a structured error that declares effects = none and correctable = true (a guaranteed no-write rejection, checked by the engine fill before any write) → correct only what the error names, and retry with `--correction-of=<the rejected --operation>` and a fresh `--operation`. Allow at most two corrected retries per printed `scope`; a replay of a counted operation spends nothing. After a verified retry (`correction.verified`) resume the same sub-step. **If** the error reports uncertain effects → reconcile first by re-running the original `--operation`, and make no corrected candidate until that settles. A stricter command-specific route or limit wins over this allowance.
+- **Bounded correction:** **If** bkit prints effects = none and correctable = true (a guaranteed no-write rejection checked by the engine fill) → correct only the named error with `--correction-of=<rejected --operation>` and a fresh `--operation`. Allow at most two corrected retries per printed `scope`, with free replay of a counted operation. Resume the same sub-step only after `correction.verified`. **If** effects = uncertain → reconcile with the original `--operation` before correcting. A stricter command-specific route or limit wins.
 - **Deterministic bookkeeping:** Use the engine's validated execution context and artifact data for metadata, counts, paths and serialization. Agents supply substantive findings and judgments. Do not invent missing attribution or replace conflicting evidence with a guess.
 - **Recoverable execution errors:** Take each correction from verified evidence, and keep the correction budget across helper rewrites, tool switches and resume. Verify the required outputs before continuing; an unverified retry enters **Failure Path**.
 - **Uncertain effects:** Retry a write only when the engine establishes that the retry cannot duplicate or corrupt an effect. **If** the outcome cannot be established → preserve the work and report a blocker.
diff --git a/.bkit/core/engine/render/__snapshots__/bkit-ship.none.txt b/.bkit/core/engine/render/__snapshots__/bkit-ship.none.txt
index 8f7ef1c5b..a70823518 100644
--- a/.bkit/core/engine/render/__snapshots__/bkit-ship.none.txt
+++ b/.bkit/core/engine/render/__snapshots__/bkit-ship.none.txt
@@ -34,7 +34,7 @@ description: "Ship Feature — Autonomous merge and archive"
 - **Recovery scope:** Repository code, bkit commands, test and gate failures keep their explicit recovery or failure routes.
 - **Placeholders:** Assert `{PLACEHOLDERS}` such as `{FID}`, `{YYYYMM}`, etc non-empty if required before making tool calls. **Else** → **Failure Path**.
 - **Commands:** Blocks run `"{BKIT}" <noun> <verb> --flag=value`; `{BKIT}` = `bkit` printed by Step 1 `repo info`, until then `"$(dirname "$(git rev-parse --path-format=absolute --git-common-dir)")/node_modules/.bin/bkit"`. Stdout is `key: value` lines, nested keys indented under their parent (`a.b` = `b` under `a:`), lists of rows as tables: hold named keys under bare `UPPER_SNAKE` names, a `"quoted"` value without its quotes, and write a held name as `{VAR}` where it goes into a command or a `Context:` / `Read:` / `Create:` line. Exit non-zero with no `Route:` or recovery under **Failures** → **Failure Path**; exit 80 → mapped MCP tool (**gh MCP fallback**); exit 81 → end turn, re-run block. A flag still holding a literal `{PLACEHOLDER}` exits 2.
-- **Bounded correction:** **If** a bkit command fails with a structured error that declares effects = none and correctable = true (a guaranteed no-write rejection, checked by the engine fill before any write) → correct only what the error names, and retry with `--correction-of=<the rejected --operation>` and a fresh `--operation`. Allow at most two corrected retries per printed `scope`; a replay of a counted operation spends nothing. After a verified retry (`correction.verified`) resume the same sub-step. **If** the error reports uncertain effects → reconcile first by re-running the original `--operation`, and make no corrected candidate until that settles. A stricter command-specific route or limit wins over this allowance.
+- **Bounded correction:** **If** bkit prints effects = none and correctable = true (a guaranteed no-write rejection checked by the engine fill) → correct only the named error with `--correction-of=<rejected --operation>` and a fresh `--operation`. Allow at most two corrected retries per printed `scope`, with free replay of a counted operation. Resume the same sub-step only after `correction.verified`. **If** effects = uncertain → reconcile with the original `--operation` before correcting. A stricter command-specific route or limit wins.
 - **Deterministic bookkeeping:** Use the engine's validated execution context and artifact data for metadata, counts, paths and serialization. Agents supply substantive findings and judgments. Do not invent missing attribution or replace conflicting evidence with a guess.
 - **Recoverable execution errors:** Take each correction from verified evidence, and keep the correction budget across helper rewrites, tool switches and resume. Verify the required outputs before continuing; an unverified retry enters **Failure Path**.
 - **Uncertain effects:** Retry a write only when the engine establishes that the retry cannot duplicate or corrupt an effect. **If** the outcome cannot be established → preserve the work and report a blocker.
diff --git a/.bkit/core/workflows/bkit-auto.md b/.bkit/core/workflows/bkit-auto.md
index 3198a287b..4f0fb8e1e 100644
--- a/.bkit/core/workflows/bkit-auto.md
+++ b/.bkit/core/workflows/bkit-auto.md
@@ -34,7 +34,7 @@ description: "Auto — Phase-routed dispatch of any bkit phase"
 - **Recovery scope:** Repository code, bkit commands, test and gate failures keep their explicit recovery or failure routes.
 - **Placeholders:** Assert `{PLACEHOLDERS}` such as `{PHASE}`, `{ARG}`, `{FID}`, `{ISSUE_ID}`, `{OWNER_REPO}`, `{OWNER}`, `{REPO}`, `{BRANCH}`, `{PR_NUMBER}`, etc non-empty if required before making tool calls (`{ISSUE_ID}` only when tracker wired — empty under `none`). **Else** → **Failure Path**.
 - **Commands:** Blocks run `"{BKIT}" <noun> <verb> --flag=value`; `{BKIT}` = `bkit` printed by Step 1 `repo info`, until then `"$(dirname "$(git rev-parse --path-format=absolute --git-common-dir)")/node_modules/.bin/bkit"`. Stdout is `key: value` lines, nested keys indented under their parent (`a.b` = `b` under `a:`), lists of rows as tables: hold named keys under bare `UPPER_SNAKE` names, a `"quoted"` value without its quotes, and write a held name as `{VAR}` where it goes into a command or a `Context:` / `Read:` / `Create:` line. Exit non-zero with no `Route:` or recovery under **Failures** → **Failure Path**; exit 81 → end turn, re-run block. A flag still holding a literal `{PLACEHOLDER}` exits 2.
-- **Bounded correction:** **If** a bkit command fails with a structured error that declares effects = none and correctable = true (a guaranteed no-write rejection, checked by the engine fill before any write) → correct only what the error names, and retry with `--correction-of=<the rejected --operation>` and a fresh `--operation`. Allow at most two corrected retries per printed `scope`; a replay of a counted operation spends nothing. After a verified retry (`correction.verified`) resume the same sub-step. **If** the error reports uncertain effects → reconcile first by re-running the original `--operation`, and make no corrected candidate until that settles. A stricter command-specific route or limit wins over this allowance.
+- **Bounded correction:** **If** bkit prints effects = none and correctable = true (a guaranteed no-write rejection checked by the engine fill) → correct only the named error with `--correction-of=<rejected --operation>` and a fresh `--operation`. Allow at most two corrected retries per printed `scope`, with free replay of a counted operation. Resume the same sub-step only after `correction.verified`. **If** effects = uncertain → reconcile with the original `--operation` before correcting. A stricter command-specific route or limit wins.
 - **Deterministic bookkeeping:** Use the engine's validated execution context and artifact data for metadata, counts, paths and serialization. Agents supply substantive findings and judgments. Do not invent missing attribution or replace conflicting evidence with a guess.
 - **Recoverable execution errors:** Take each correction from verified evidence, and keep the correction budget across helper rewrites, tool switches and resume. Verify the required outputs before continuing; an unverified retry enters **Failure Path**.
 - **Uncertain effects:** Retry a write only when the engine establishes that the retry cannot duplicate or corrupt an effect. **If** the outcome cannot be established → preserve the work and report a blocker.
diff --git a/.bkit/core/workflows/bkit-build.md b/.bkit/core/workflows/bkit-build.md
index a33fb4f6c..193a97794 100644
--- a/.bkit/core/workflows/bkit-build.md
+++ b/.bkit/core/workflows/bkit-build.md
@@ -35,7 +35,7 @@ description: "Build Feature — Autonomous implementation"
 - **Placeholders:** Assert `{PLACEHOLDERS}` such as `{FID}`, `{YYYYMM}`, etc non-empty if required before making tool calls<!-- bkit:tracker true start --> (`{ISSUE_ID}` may be empty)<!-- bkit:tracker true end -->. **Else** → **Failure Path**.
 - **Commands:** Blocks run `"{BKIT}" <noun> <verb> --flag=value`; `{BKIT}` = `bkit` printed by Step 1 `repo info`, until then `"$(dirname "$(git rev-parse --path-format=absolute --git-common-dir)")/node_modules/.bin/bkit"`. Stdout is `key: value` lines, nested keys indented under their parent (`a.b` = `b` under `a:`), lists of rows as tables: hold named keys under bare `UPPER_SNAKE` names, a `"quoted"` value without its quotes, and write a held name as `{VAR}` where it goes into a command or a `Context:` / `Read:` / `Create:` line. Exit non-zero with no `Route:` or recovery under **Failures** → **Failure Path**; exit 80 → mapped MCP tool (**gh MCP fallback**); exit 81 → end turn, re-run block. A flag still holding a literal `{PLACEHOLDER}` exits 2.
 - **CI wait turn-loop:** **If** a `bkit runs dispatch` block exits 81 (runtime cannot wait) or 80 (`gh` unavailable) → resolve the poll in the agent turn loop. Pass `--invocation="{INVOCATION}"` on every run of the block. Each orchestrator turn run once `bkit runs wait --pr={PR_NUMBER} --once` (on exit 80 read the PR's checks via `pull_request_read` instead), then record what it saw with `bkit runs handoff --invocation="{INVOCATION}" --repo={OWNER_REPO} --pr={PR_NUMBER} --head=<printed head> --branch={BRANCH} --result=<none|pending|success|failure|provider-error> --polls=1`. Follow the printed `nextAction`: `poll-again` → end turn and repeat; `retrigger`, `reconcile-retrigger` or `verdict` → re-run the block. The engine derives the attempts, errors and re-trigger state from the persisted rows; never supply a counter.
-- **Bounded correction:** **If** a bkit command fails with a structured error that declares effects = none and correctable = true (a guaranteed no-write rejection, checked by the engine fill before any write) → correct only what the error names, and retry with `--correction-of=<the rejected --operation>` and a fresh `--operation`. Allow at most two corrected retries per printed `scope`; a replay of a counted operation spends nothing. After a verified retry (`correction.verified`) resume the same sub-step. **If** the error reports uncertain effects → reconcile first by re-running the original `--operation`, and make no corrected candidate until that settles. A stricter command-specific route or limit wins over this allowance.
+- **Bounded correction:** **If** bkit prints effects = none and correctable = true (a guaranteed no-write rejection checked by the engine fill) → correct only the named error with `--correction-of=<rejected --operation>` and a fresh `--operation`. Allow at most two corrected retries per printed `scope`, with free replay of a counted operation. Resume the same sub-step only after `correction.verified`. **If** effects = uncertain → reconcile with the original `--operation` before correcting. A stricter command-specific route or limit wins.
 - **Deterministic bookkeeping:** Use the engine's validated execution context and artifact data for metadata, counts, paths and serialization. Agents supply substantive findings and judgments. Do not invent missing attribution or replace conflicting evidence with a guess.
 - **Recoverable execution errors:** Take each correction from verified evidence, and keep the correction budget across helper rewrites, tool switches and resume. Verify the required outputs before continuing; an unverified retry enters **Failure Path**.
 - **Uncertain effects:** Retry a write only when the engine establishes that the retry cannot duplicate or corrupt an effect. **If** the outcome cannot be established → preserve the work and report a blocker.
diff --git a/.bkit/core/workflows/bkit-debug.md b/.bkit/core/workflows/bkit-debug.md
index ccfa78f2d..8b9215c2e 100644
--- a/.bkit/core/workflows/bkit-debug.md
+++ b/.bkit/core/workflows/bkit-debug.md
@@ -35,7 +35,7 @@ description: "Debug Feature — Autonomous diagnosis and remediation"
 - **Placeholders:** Assert `{PLACEHOLDERS}` such as `{FID}`, `{YYYYMM}`, etc non-empty if required before making tool calls<!-- bkit:tracker true start --> (`{ISSUE_ID}` may be empty)<!-- bkit:tracker true end -->. **Else** → **Failure Path**.
 - **Commands:** Blocks run `"{BKIT}" <noun> <verb> --flag=value`; `{BKIT}` = `bkit` printed by Step 1 `repo info`, until then `"$(dirname "$(git rev-parse --path-format=absolute --git-common-dir)")/node_modules/.bin/bkit"`. Stdout is `key: value` lines, nested keys indented under their parent (`a.b` = `b` under `a:`), lists of rows as tables: hold named keys under bare `UPPER_SNAKE` names, a `"quoted"` value without its quotes, and write a held name as `{VAR}` where it goes into a command or a `Context:` / `Read:` / `Create:` line. Exit non-zero with no `Route:` or recovery under **Failures** → **Failure Path**; exit 80 → mapped MCP tool (**gh MCP fallback**); exit 81 → end turn, re-run block. A flag still holding a literal `{PLACEHOLDER}` exits 2.
 - **CI wait turn-loop:** **If** a `bkit runs dispatch` block exits 81 (runtime cannot wait) or 80 (`gh` unavailable) → resolve the poll in the agent turn loop. Pass `--invocation="{INVOCATION}"` on every run of the block. Each orchestrator turn run once `bkit runs wait --pr={PR_NUMBER} --once` (on exit 80 read the PR's checks via `pull_request_read` instead), then record what it saw with `bkit runs handoff --invocation="{INVOCATION}" --repo={OWNER_REPO} --pr={PR_NUMBER} --head=<printed head> --branch={BRANCH} --result=<none|pending|success|failure|provider-error> --polls=1`. Follow the printed `nextAction`: `poll-again` → end turn and repeat; `retrigger`, `reconcile-retrigger` or `verdict` → re-run the block. The engine derives the attempts, errors and re-trigger state from the persisted rows; never supply a counter.
-- **Bounded correction:** **If** a bkit command fails with a structured error that declares effects = none and correctable = true (a guaranteed no-write rejection, checked by the engine fill before any write) → correct only what the error names, and retry with `--correction-of=<the rejected --operation>` and a fresh `--operation`. Allow at most two corrected retries per printed `scope`; a replay of a counted operation spends nothing. After a verified retry (`correction.verified`) resume the same sub-step. **If** the error reports uncertain effects → reconcile first by re-running the original `--operation`, and make no corrected candidate until that settles. A stricter command-specific route or limit wins over this allowance.
+- **Bounded correction:** **If** bkit prints effects = none and correctable = true (a guaranteed no-write rejection checked by the engine fill) → correct only the named error with `--correction-of=<rejected --operation>` and a fresh `--operation`. Allow at most two corrected retries per printed `scope`, with free replay of a counted operation. Resume the same sub-step only after `correction.verified`. **If** effects = uncertain → reconcile with the original `--operation` before correcting. A stricter command-specific route or limit wins.
 - **Deterministic bookkeeping:** Use the engine's validated execution context and artifact data for metadata, counts, paths and serialization. Agents supply substantive findings and judgments. Do not invent missing attribution or replace conflicting evidence with a guess.
 - **Recoverable execution errors:** Take each correction from verified evidence, and keep the correction budget across helper rewrites, tool switches and resume. Verify the required outputs before continuing; an unverified retry enters **Failure Path**.
 - **Uncertain effects:** Retry a write only when the engine establishes that the retry cannot duplicate or corrupt an effect. **If** the outcome cannot be established → preserve the work and report a blocker.
diff --git a/.bkit/core/workflows/bkit-design.md b/.bkit/core/workflows/bkit-design.md
index fd911b8c0..c1aa68a1b 100644
--- a/.bkit/core/workflows/bkit-design.md
+++ b/.bkit/core/workflows/bkit-design.md
@@ -34,7 +34,7 @@ description: "Design Feature — Autonomous design phase"
 - **Recovery scope:** Repository code, bkit commands, test and gate failures keep their explicit recovery or failure routes.
 - **Placeholders:** Assert `{PLACEHOLDERS}` such as `{FID}`, `{YYYYMM}`, etc non-empty if required before making tool calls<!-- bkit:tracker true start --> (`{ISSUE_ID}` may be empty)<!-- bkit:tracker true end -->. **Else** → **Failure Path**.
 - **Commands:** Blocks run `"{BKIT}" <noun> <verb> --flag=value`; `{BKIT}` = `bkit` printed by Step 1 `repo info`, until then `"$(dirname "$(git rev-parse --path-format=absolute --git-common-dir)")/node_modules/.bin/bkit"`. Stdout is `key: value` lines, nested keys indented under their parent (`a.b` = `b` under `a:`), lists of rows as tables: hold named keys under bare `UPPER_SNAKE` names, a `"quoted"` value without its quotes, and write a held name as `{VAR}` where it goes into a command or a `Context:` / `Read:` / `Create:` line. Exit non-zero with no `Route:` or recovery under **Failures** → **Failure Path**; exit 80 → mapped MCP tool (**gh MCP fallback**); exit 81 → end turn, re-run block. A flag still holding a literal `{PLACEHOLDER}` exits 2.
-- **Bounded correction:** **If** a bkit command fails with a structured error that declares effects = none and correctable = true (a guaranteed no-write rejection, checked by the engine fill before any write) → correct only what the error names, and retry with `--correction-of=<the rejected --operation>` and a fresh `--operation`. Allow at most two corrected retries per printed `scope`; a replay of a counted operation spends nothing. After a verified retry (`correction.verified`) resume the same sub-step. **If** the error reports uncertain effects → reconcile first by re-running the original `--operation`, and make no corrected candidate until that settles. A stricter command-specific route or limit wins over this allowance.
+- **Bounded correction:** **If** bkit prints effects = none and correctable = true (a guaranteed no-write rejection checked by the engine fill) → correct only the named error with `--correction-of=<rejected --operation>` and a fresh `--operation`. Allow at most two corrected retries per printed `scope`, with free replay of a counted operation. Resume the same sub-step only after `correction.verified`. **If** effects = uncertain → reconcile with the original `--operation` before correcting. A stricter command-specific route or limit wins.
 - **Deterministic bookkeeping:** Use the engine's validated execution context and artifact data for metadata, counts, paths and serialization. Agents supply substantive findings and judgments. Do not invent missing attribution or replace conflicting evidence with a guess.
 - **Recoverable execution errors:** Take each correction from verified evidence, and keep the correction budget across helper rewrites, tool switches and resume. Verify the required outputs before continuing; an unverified retry enters **Failure Path**.
 - **Uncertain effects:** Retry a write only when the engine establishes that the retry cannot duplicate or corrupt an effect. **If** the outcome cannot be established → preserve the work and report a blocker.
diff --git a/.bkit/core/workflows/bkit-plan.md b/.bkit/core/workflows/bkit-plan.md
index 7ca0ab7c7..3b961011c 100644
--- a/.bkit/core/workflows/bkit-plan.md
+++ b/.bkit/core/workflows/bkit-plan.md
@@ -34,7 +34,7 @@ description: "Plan Feature — Autonomous plan generation"
 - **Recovery scope:** Repository code, bkit commands, test and gate failures keep their explicit recovery or failure routes.
 - **Placeholders:** Assert `{PLACEHOLDERS}` such as `{FID}`, `{YYYYMM}`, `{PARENT_FID}`, `{PARENT_YYYYMM}`, etc non-empty if required before making tool calls<!-- bkit:tracker true start --> (`{ISSUE_ID}` may be empty)<!-- bkit:tracker true end -->. **Else** → **Failure Path**.
 - **Commands:** Blocks run `"{BKIT}" <noun> <verb> --flag=value`; `{BKIT}` = `bkit` printed by Step 1 `repo info`, until then `"$(dirname "$(git rev-parse --path-format=absolute --git-common-dir)")/node_modules/.bin/bkit"`. Stdout is `key: value` lines, nested keys indented under their parent (`a.b` = `b` under `a:`), lists of rows as tables: hold named keys under bare `UPPER_SNAKE` names, a `"quoted"` value without its quotes, and write a held name as `{VAR}` where it goes into a command or a `Context:` / `Read:` / `Create:` line. Exit non-zero with no `Route:` or recovery under **Failures** → **Failure Path**; exit 80 → mapped MCP tool (**gh MCP fallback**); exit 81 → end turn, re-run block. A flag still holding a literal `{PLACEHOLDER}` exits 2.
-- **Bounded correction:** **If** a bkit command fails with a structured error that declares effects = none and correctable = true (a guaranteed no-write rejection, checked by the engine fill before any write) → correct only what the error names, and retry with `--correction-of=<the rejected --operation>` and a fresh `--operation`. Allow at most two corrected retries per printed `scope`; a replay of a counted operation spends nothing. After a verified retry (`correction.verified`) resume the same sub-step. **If** the error reports uncertain effects → reconcile first by re-running the original `--operation`, and make no corrected candidate until that settles. A stricter command-specific route or limit wins over this allowance.
+- **Bounded correction:** **If** bkit prints effects = none and correctable = true (a guaranteed no-write rejection checked by the engine fill) → correct only the named error with `--correction-of=<rejected --operation>` and a fresh `--operation`. Allow at most two corrected retries per printed `scope`, with free replay of a counted operation. Resume the same sub-step only after `correction.verified`. **If** effects = uncertain → reconcile with the original `--operation` before correcting. A stricter command-specific route or limit wins.
 - **Deterministic bookkeeping:** Use the engine's validated execution context and artifact data for metadata, counts, paths and serialization. Agents supply substantive findings and judgments. Do not invent missing attribution or replace conflicting evidence with a guess.
 - **Recoverable execution errors:** Take each correction from verified evidence, and keep the correction budget across helper rewrites, tool switches and resume. Verify the required outputs before continuing; an unverified retry enters **Failure Path**.
 - **Uncertain effects:** Retry a write only when the engine establishes that the retry cannot duplicate or corrupt an effect. **If** the outcome cannot be established → preserve the work and report a blocker.
diff --git a/.bkit/core/workflows/bkit-ship.md b/.bkit/core/workflows/bkit-ship.md
index bd10955ab..fe81696cc 100644
--- a/.bkit/core/workflows/bkit-ship.md
+++ b/.bkit/core/workflows/bkit-ship.md
@@ -34,7 +34,7 @@ description: "Ship Feature — Autonomous merge and archive"
 - **Recovery scope:** Repository code, bkit commands, test and gate failures keep their explicit recovery or failure routes.
 - **Placeholders:** Assert `{PLACEHOLDERS}` such as `{FID}`, `{YYYYMM}`, etc non-empty if required before making tool calls<!-- bkit:tracker true start --> (`{ISSUE_ID}` may be empty)<!-- bkit:tracker true end -->. **Else** → **Failure Path**.
 - **Commands:** Blocks run `"{BKIT}" <noun> <verb> --flag=value`; `{BKIT}` = `bkit` printed by Step 1 `repo info`, until then `"$(dirname "$(git rev-parse --path-format=absolute --git-common-dir)")/node_modules/.bin/bkit"`. Stdout is `key: value` lines, nested keys indented under their parent (`a.b` = `b` under `a:`), lists of rows as tables: hold named keys under bare `UPPER_SNAKE` names, a `"quoted"` value without its quotes, and write a held name as `{VAR}` where it goes into a command or a `Context:` / `Read:` / `Create:` line. Exit non-zero with no `Route:` or recovery under **Failures** → **Failure Path**; exit 80 → mapped MCP tool (**gh MCP fallback**); exit 81 → end turn, re-run block. A flag still holding a literal `{PLACEHOLDER}` exits 2.
-- **Bounded correction:** **If** a bkit command fails with a structured error that declares effects = none and correctable = true (a guaranteed no-write rejection, checked by the engine fill before any write) → correct only what the error names, and retry with `--correction-of=<the rejected --operation>` and a fresh `--operation`. Allow at most two corrected retries per printed `scope`; a replay of a counted operation spends nothing. After a verified retry (`correction.verified`) resume the same sub-step. **If** the error reports uncertain effects → reconcile first by re-running the original `--operation`, and make no corrected candidate until that settles. A stricter command-specific route or limit wins over this allowance.
+- **Bounded correction:** **If** bkit prints effects = none and correctable = true (a guaranteed no-write rejection checked by the engine fill) → correct only the named error with `--correction-of=<rejected --operation>` and a fresh `--operation`. Allow at most two corrected retries per printed `scope`, with free replay of a counted operation. Resume the same sub-step only after `correction.verified`. **If** effects = uncertain → reconcile with the original `--operation` before correcting. A stricter command-specific route or limit wins.
 - **Deterministic bookkeeping:** Use the engine's validated execution context and artifact data for metadata, counts, paths and serialization. Agents supply substantive findings and judgments. Do not invent missing attribution or replace conflicting evidence with a guess.
 - **Recoverable execution errors:** Take each correction from verified evidence, and keep the correction budget across helper rewrites, tool switches and resume. Verify the required outputs before continuing; an unverified retry enters **Failure Path**.
 - **Uncertain effects:** Retry a write only when the engine establishes that the retry cannot duplicate or corrupt an effect. **If** the outcome cannot be established → preserve the work and report a blocker.
diff --git a/.bkit/instructions.md b/.bkit/instructions.md
index db3cd5a7c..47994ec08 100644
--- a/.bkit/instructions.md
+++ b/.bkit/instructions.md
@@ -2951,6 +2951,10 @@ Continue from the interrupted sub-step only after the retry is verified.
 - carriers: workflow all
 
 ```text
+**Bounded correction:** **If** bkit prints effects = none and correctable = true (a guaranteed no-write rejection checked by the engine fill) → correct only the named error with `--correction-of=<rejected --operation>` and a fresh `--operation`. Allow at most two corrected retries per printed `scope`, with free replay of a counted operation. Resume the same sub-step only after `correction.verified`. **If** effects = uncertain → reconcile with the original `--operation` before correcting. A stricter command-specific route or limit wins.
+```
+
+```retired
 **Bounded correction:** **If** a bkit command fails with a structured error that declares effects = none and correctable = true (a guaranteed no-write rejection, checked by the engine fill before any write) → correct only what the error names, and retry with `--correction-of=<the rejected --operation>` and a fresh `--operation`. Allow at most two corrected retries per printed `scope`; a replay of a counted operation spends nothing. After a verified retry (`correction.verified`) resume the same sub-step. **If** the error reports uncertain effects → reconcile first by re-running the original `--operation`, and make no corrected candidate until that settles. A stricter command-specific route or limit wins over this allowance.
 ```
 
diff --git a/.bkit/version b/.bkit/version
index ea67b3d77..c4ace75f6 100644
--- a/.bkit/version
+++ b/.bkit/version
@@ -11,12 +11,12 @@
     ".mcp.json": "65b29f1bb28dd6296d1dc8ea34aca4826d9ca072d7cef9d2971a7045280505d9",
     ".bkit/.env.example": "6bf0e90fae894711f951811a122424eb8eaec00bcc0c0bfdafcc2750927b4daf",
     ".opencode/opencode.json": "37a299e11dd7e9d28fd3a212fdf3ac990ba656998263d47731285d30192f0397",
-    ".claude/commands/bkit-auto.md": "d074784271489ba95a856a166fde72352cd2833513ef4e86afe43d97ef95bc9e",
-    ".claude/commands/bkit-build.md": "b4fc1acb5a6eb47725be7704ffbc79c99303e0bc306aeee48285dd7a7040da07",
-    ".claude/commands/bkit-debug.md": "2b09360b924cc4ce931f7e89a1ff19fde3add70b5ee2f06979daf3ea921ca373",
-    ".claude/commands/bkit-design.md": "6f7a21095dd5df25e86e0e7dcf98d36bc86faeb64482dcd1389f88fc6cb72682",
-    ".claude/commands/bkit-plan.md": "0fb7f2184529249804a08308c36da2933880eec8b6fb7cab8e32b09d8ce3b966",
-    ".claude/commands/bkit-ship.md": "4e45e55540fc18ada84413641876fae50dafc692b77bc9cf63c90cc3bb116b0d",
+    ".claude/commands/bkit-auto.md": "f2aa1e46de71f54fae568cd71c6c3ac140496f1a8050b837491fff650e522502",
+    ".claude/commands/bkit-build.md": "9a3ae1654526b186b7f18449bb97040b364346bd2863a55e0bba3b3ccf079e86",
+    ".claude/commands/bkit-debug.md": "df642cc97120a7f2d7177003a3781fa58843f0b5c6598993fabda5e5279884a6",
+    ".claude/commands/bkit-design.md": "361627d1618c65f49a237f0d6d0a4e997c1da3877161ca25694eac62be620b8a",
+    ".claude/commands/bkit-plan.md": "b4cd61431aebf5df6026cf7797173d2baa9ba6c235f90524483b9bb1b0d2af4e",
+    ".claude/commands/bkit-ship.md": "104b2f367ed15510c9f9aaf62c7357b78d381abe8b99fc4af988091935b931e2",
     ".claude/agents/bkit-build-challenge-1.md": "7540a2eae8b996a3b5848961f7101efdb23eb309eee43e61a8b4c7be3a3e48ba",
     ".claude/agents/bkit-build-challenge-2.md": "a0f360ebc9bfdefe95a155586bbd9dca999b9f6421ab7c62935a7de597f653c8",
     ".claude/agents/bkit-build-install-skills.md": "318b878acd9e0ba42cb6c467c3de143ff5b3343946f6afbb320814c3fb6fa3db",
@@ -43,12 +43,12 @@
     ".claude/agents/bkit-ship-update-docs.md": "654bc67ddd33039b1c570ba8a26fd432439be3962faa10ba425990954051f321",
     ".claude/agents/bkit-utility-compress-markdown.md": "5113731129b6a2542782d25175ee464473319ecbd97c57ea911fc34c847b2a60",
     ".claude/agents/bkit-utility-update-documentation.md": "7ccab242f23d766647f853ba4aab0ae0d0ef2abd7e37e939f1548643d7a2b063",
-    ".cursor/commands/bkit-auto.md": "706d0fa72905bdff02e30bb30e9fa223b1419a557f0eb0e17204d1dd80a8554d",
-    ".cursor/commands/bkit-build.md": "906ccf19dca9c2727331804d35b161bcb0d5cc3f38f14b3cbfd08cace2a0ae88",
-    ".cursor/commands/bkit-debug.md": "0696bab9ea80db56cb44448cc39c05c6a4d2ed9303ec2a497d844a16af08099b",
-    ".cursor/commands/bkit-design.md": "6c04851bec76d8e936f688a4a9c07c450574d81c4795c1f4dcbc894067f1164b",
-    ".cursor/commands/bkit-plan.md": "60f9282939f75032001a1b7391eb797bbfb3f95a90a009057f3e7b06b0ea5c42",
-    ".cursor/commands/bkit-ship.md": "588d700da4f786f2bced38678406cb32aa6baf0fb8babb06533ed22ac89026cd",
+    ".cursor/commands/bkit-auto.md": "d76e790a128b58c31609579aca53f6bfec3a2926e13e7880bcb2682c7f4af984",
+    ".cursor/commands/bkit-build.md": "f0d85f521428295101ec283ac86f4e20169dc23989c7fbb71db36d085d87bba5",
+    ".cursor/commands/bkit-debug.md": "6027fd882feee314a43c663a2e2caa8c15eda900a2a4bb018f1a7714915d560c",
+    ".cursor/commands/bkit-design.md": "11132164c3a2ee2c84e0769ff6fe6ef1ee92aaeb12b19b66065afc073af79c62",
+    ".cursor/commands/bkit-plan.md": "915fe6ff1899ed91fd6bfc6b82815fd915cb19c19b9ffc5859bc1143e5848231",
+    ".cursor/commands/bkit-ship.md": "f255c8c75945d326f6ed6ec4fc0feb2d48fc393ecdad367197c2fac3c4177661",
     ".cursor/agents/bkit-build-challenge-1.md": "fe8d0a74b4454a641e8c9e03f3f98252f2f78d3df0936723ab507495d4188814",
     ".cursor/agents/bkit-build-challenge-2.md": "b86a296067ab4e2211295f633a46076f6d387a280b9be8ae4f8cdbc7cc3be95f",
     ".cursor/agents/bkit-build-install-skills.md": "006fed481642f229996293a6e2647b064499a65901f768f8c792392961312ae9",
@@ -101,12 +101,12 @@
     ".opencode/agents/bkit-ship-update-docs.md": "7ef8f85b66b45afa86552aeb3ba85038b0984790487553d2468541a37350a912",
     ".opencode/agents/bkit-utility-compress-markdown.md": "56c75d6c1175937e00d11772a2c295eca2bf642b8adfdeb5c1d53f38ad96c077",
     ".opencode/agents/bkit-utility-update-documentation.md": "2857fbe6cc3e595b33029a136a52d69f0a78a36d5cdbe096da7ced591dfdb9a0",
-    ".opencode/commands/bkit-auto.md": "62f367728a730682a233d0e1334743219e6793abf9b843114d381bc0c4600ec7",
-    ".opencode/commands/bkit-build.md": "5da9d0fcadb85e38dd3c75dc5c865c4e5aaa3db3e1444de9f6701a916f29bb86",
-    ".opencode/commands/bkit-debug.md": "94a6868c65a0aaa96684e69f15016d90318bb8fdfa24fb6931aee4d1af4be4a4",
-    ".opencode/commands/bkit-design.md": "d9a7081e44a7ed109bfd1c7ef99424e94522f3285a78850f76776108be5fff91",
-    ".opencode/commands/bkit-plan.md": "f1900f8639e7b5dcb70a4b018b8a467be5fcb1b14b1c680aa1ffcd310d92803c",
-    ".opencode/commands/bkit-ship.md": "18c73b782444a798461990253a7901bd1ef54be855d4f89b2236d0da41b36dfd",
+    ".opencode/commands/bkit-auto.md": "eb3191c50708fde3dd6fe462205f0f21cb50d4868512acb1d5fd1d9a7412877c",
+    ".opencode/commands/bkit-build.md": "61047f2c6d728bf68c55feeaf666a4ebc442e9b6d4f039f2b35821f6fc7928a4",
+    ".opencode/commands/bkit-debug.md": "7479dc667577bb7d74193124552cec6aaf68f267b42e7fb0f69569b7085b632c",
+    ".opencode/commands/bkit-design.md": "67fcc54b08942c2328ec8370ebd6a042cce33fb37b72073b820bc0ad9febe268",
+    ".opencode/commands/bkit-plan.md": "1ef61f9fe5ef2c3f7a7817be9e371e4047726f52e6b6ce33e78ecf1433f08ef7",
+    ".opencode/commands/bkit-ship.md": "05e1307f667ac049121b88720a57797a95efec7221c82521e8aef3014ccf8f33",
     ".claude/agents/bkit-design-spike.md": "8b7a554bba8c71ea87b6c7f2bd03040eba935c5e43c4b9a5aae95aba38ae9b97",
     ".cursor/agents/bkit-design-spike.md": "48b55be3ef17eb0511d96464242a0e9bad6fc8001bbda91e6e44968d8ec48719",
     ".opencode/agents/bkit-design-spike.md": "6f74bb71e7b4423f96babc72f129202d2a232fc3c227886c4430a87f9ab471ba",
@@ -211,7 +211,7 @@
     ".bkit/providers.md": "beb175bb3d2c95d53a292da7dc1d22b481d19820e5d73bce92d4ea8a99c7fb42",
     ".bkit/prompts.md": "cc14a9184c32432b1fe811b50011688143c7b7bdadd6eb9ca63a2b78ca1815ad",
     ".bkit/trackers.md": "489175623dcfeb76714039dd334024797f1a3a22fd57be1ea2ca7c06f32f9623",
-    ".bkit/workflows.md": "0d90fc39376589c8beeda86a5177f38a1a0b0bae8c460c40cff702e07a65858c",
+    ".bkit/workflows.md": "8ffc8d3b7c97e3236756b15180fe661c9d8f8d74e1a06c4f4cab28a993392548",
     ".bkit/README.md": "76da76193945362dbf7908c9ede6ffc456f783218c110e6ad98d0e737475d98a",
     ".cursor/rules/bkit-rules.mdc": "36782c0c77a3eabb5a89b82804465d9960ecc7bc4962531fdef9f5c5be07e84d",
     ".claude/hooks/bkit-gateguard.cjs": "ae6358523d8033cf3ccdb6bb306e91f3feaa702effd8b73ecd838c1ace04fa87",
@@ -251,7 +251,7 @@
     ".codex/hooks/bkit-rules.cjs": "65d998bd5f0299d1eaf33cd18110894f3c4cb95998698c9ccbfc63baec796df8",
     ".opencode/plugin/bkit-rules.js": "02bc8a76a4d1ec4f3fd23f299047270914c72662570964fa22894a7e0e0b04e8",
     ".bkit/router.md": "77538e88a48383850f5ebe0835bc4b80d3b33117c7fa72e49b98faba079d2ef5",
-    ".bkit/cli.md": "e805bc1b74a8f1093b36f3291dde3b24e44be6d685d95582a80282060277a1c1",
+    ".bkit/cli.md": "ef7b8598e4c3c2fb365fbb7e32a8a308fb5108d8a8bbd079a2acb46ac6a1a515",
     ".claude/agents/bkit-build-plan-tests.md": "7677cf7c30261f5f2e5eb6eadfa3d13d90e69255d4e84141a35dda3ff92d6720",
     ".cursor/agents/bkit-build-plan-tests.md": "2e2bb1d03256e5eb6fee8d8e0386e75928502e89dd3e6e7d767b47701ea44e4c",
     ".opencode/agents/bkit-build-plan-tests.md": "a6b77c4d5574f0ebe5e7c0dae79f446e52705f4ed79a92828c443fb8d9cbace3",
diff --git a/.bkit/workflows.md b/.bkit/workflows.md
index 63d501b09..fcd08fa6b 100644
--- a/.bkit/workflows.md
+++ b/.bkit/workflows.md
@@ -1562,7 +1562,7 @@ An outcome-verification gate. After the final loud push, it confirms that the bk
 - **Ship Step 9 duplicate-dispatch probe (not the gate):** `bkit runs wait --head=<VALIDATED_HEAD> --branch= --until=present --dispatch-if-absent` probes for a CI-workflow run at that head, presence only (`SHIP_PROBE_ATTEMPTS` x `SHIP_PROBE_INTERVAL_S`), and runs `gh workflow run {bkit.testing.ciWorkflow}` only on no-run. The head move it follows (Path B's Step 4 push of the local `origin/dev` merge) carries `[skip ci]`, so no `pull_request` run fires and the probe dispatches one; a run that did fire at the same SHA is found and reused instead, and the template `bkit-ci.yml` groups `pull_request` by PR number but `workflow_dispatch` by ref — different groups, so neither cancels the other and both runs complete. The probe carries no outcome vocabulary and is never a pass condition (no `self-healed`/`no-ci` path exists at ship): the head-anchored completion poll (`--until=completed`) and `bkit runs gate` at Gate 10 still own the verdict, so the "masks essential tests skipped" objection does not apply. Probe `err` → dispatch. Row `ship-revalidate-dispatch` records `probe` / `dispatched` / `attempts`. The 60s budget is load-bearing: a `pull_request` run surfacing after it reproduces the duplicate this probe removes. Auto-fired runs typically appear ~10-20s after the push, but auto-fire is intermittent, so the probe must keep failing safe to dispatch rather than reading a slow or absent run as "no CI".
 - **Ship Gate 10 + squash `--body ""`:** merge — squash subject = dev HEAD.
 
-**Bounded correction and CI re-entry:** A bkit command rejected before any write (effects = none, correctable = true) gets at most two corrected retries per printed `scope` through `bkit ledgers append --correction-of=<rejected operation>`; the engine derives the scope and the count, so a replay spends nothing. Uncertain effects are reconciled with the original `--operation` first. A stricter command-specific route or limit wins; authorization, gate and check failures keep the Failure Path. The CI wait turn-loop records each poll turn with `bkit runs handoff --invocation=<id>`, and `bkit runs dispatch --invocation=<id>` resumes from the persisted rows: no counter is supplied, a re-trigger commit and push happen once, and rows for another repo, PR or head never count.
+**Bounded correction and CI re-entry:** A bkit command's ordinary text and JSON error output expose its declared `effects`, `correctable` and `scope`. A guaranteed no-write rejection (effects = none, correctable = true) gets at most two corrected retries per printed `scope` through `bkit ledgers append --correction-of=<rejected operation>`. The engine derives the scope and count, so a counted operation's replay spends nothing. Uncertain effects are reconciled with the original `--operation` first. A stricter command-specific route or limit wins. Authorization, gate and check failures keep the Failure Path. The CI wait turn-loop records each poll turn with `bkit runs handoff --invocation=<id>`, and `bkit runs dispatch --invocation=<id>` resumes from the persisted rows. No counter is supplied, a re-trigger commit and push happen once, and rows for another repo, PR or head never count.
 
 **Gate outcomes (4-state terminal verdict):**
 
diff --git a/.claude/commands/bkit-auto.md b/.claude/commands/bkit-auto.md
index b8e58feed..b136b44c3 100644
--- a/.claude/commands/bkit-auto.md
+++ b/.claude/commands/bkit-auto.md
@@ -35,7 +35,7 @@ description: "Auto — Phase-routed dispatch of any bkit phase"
 - **Recovery scope:** Repository code, bkit commands, test and gate failures keep their explicit recovery or failure routes.
 - **Placeholders:** Assert `{PLACEHOLDERS}` such as `{PHASE}`, `{ARG}`, `{FID}`, `{ISSUE_ID}`, `{OWNER_REPO}`, `{OWNER}`, `{REPO}`, `{BRANCH}`, `{PR_NUMBER}`, etc non-empty if required before making tool calls (`{ISSUE_ID}` only when tracker wired — empty under `none`). **Else** → **Failure Path**.
 - **Commands:** Blocks run `"{BKIT}" <noun> <verb> --flag=value`; `{BKIT}` = `bkit` printed by Step 1 `repo info`, until then `"$(dirname "$(git rev-parse --path-format=absolute --git-common-dir)")/node_modules/.bin/bkit"`. Stdout is `key: value` lines, nested keys indented under their parent (`a.b` = `b` under `a:`), lists of rows as tables: hold named keys under bare `UPPER_SNAKE` names, a `"quoted"` value without its quotes, and write a held name as `{VAR}` where it goes into a command or a `Context:` / `Read:` / `Create:` line. Exit non-zero with no `Route:` or recovery under **Failures** → **Failure Path**; exit 81 → end turn, re-run block. A flag still holding a literal `{PLACEHOLDER}` exits 2.
-- **Bounded correction:** **If** a bkit command fails with a structured error that declares effects = none and correctable = true (a guaranteed no-write rejection, checked by the engine fill before any write) → correct only what the error names, and retry with `--correction-of=<the rejected --operation>` and a fresh `--operation`. Allow at most two corrected retries per printed `scope`; a replay of a counted operation spends nothing. After a verified retry (`correction.verified`) resume the same sub-step. **If** the error reports uncertain effects → reconcile first by re-running the original `--operation`, and make no corrected candidate until that settles. A stricter command-specific route or limit wins over this allowance.
+- **Bounded correction:** **If** bkit prints effects = none and correctable = true (a guaranteed no-write rejection checked by the engine fill) → correct only the named error with `--correction-of=<rejected --operation>` and a fresh `--operation`. Allow at most two corrected retries per printed `scope`, with free replay of a counted operation. Resume the same sub-step only after `correction.verified`. **If** effects = uncertain → reconcile with the original `--operation` before correcting. A stricter command-specific route or limit wins.
 - **Deterministic bookkeeping:** Use the engine's validated execution context and artifact data for metadata, counts, paths and serialization. Agents supply substantive findings and judgments. Do not invent missing attribution or replace conflicting evidence with a guess.
 - **Recoverable execution errors:** Take each correction from verified evidence, and keep the correction budget across helper rewrites, tool switches and resume. Verify the required outputs before continuing; an unverified retry enters **Failure Path**.
 - **Uncertain effects:** Retry a write only when the engine establishes that the retry cannot duplicate or corrupt an effect. **If** the outcome cannot be established → preserve the work and report a blocker.
diff --git a/.claude/commands/bkit-build.md b/.claude/commands/bkit-build.md
index 58e000f61..1e8646dcb 100644
--- a/.claude/commands/bkit-build.md
+++ b/.claude/commands/bkit-build.md
@@ -36,7 +36,7 @@ description: "Build Feature — Autonomous implementation"
 - **Placeholders:** Assert `{PLACEHOLDERS}` such as `{FID}`, `{YYYYMM}`, etc non-empty if required before making tool calls (`{ISSUE_ID}` may be empty). **Else** → **Failure Path**.
 - **Commands:** Blocks run `"{BKIT}" <noun> <verb> --flag=value`; `{BKIT}` = `bkit` printed by Step 1 `repo info`, until then `"$(dirname "$(git rev-parse --path-format=absolute --git-common-dir)")/node_modules/.bin/bkit"`. Stdout is `key: value` lines, nested keys indented under their parent (`a.b` = `b` under `a:`), lists of rows as tables: hold named keys under bare `UPPER_SNAKE` names, a `"quoted"` value without its quotes, and write a held name as `{VAR}` where it goes into a command or a `Context:` / `Read:` / `Create:` line. Exit non-zero with no `Route:` or recovery under **Failures** → **Failure Path**; exit 80 → mapped MCP tool (**gh MCP fallback**); exit 81 → end turn, re-run block. A flag still holding a literal `{PLACEHOLDER}` exits 2.
 - **CI wait turn-loop:** **If** a `bkit runs dispatch` block exits 81 (runtime cannot wait) or 80 (`gh` unavailable) → resolve the poll in the agent turn loop. Pass `--invocation="{INVOCATION}"` on every run of the block. Each orchestrator turn run once `bkit runs wait --pr={PR_NUMBER} --once` (on exit 80 read the PR's checks via `pull_request_read` instead), then record what it saw with `bkit runs handoff --invocation="{INVOCATION}" --repo={OWNER_REPO} --pr={PR_NUMBER} --head=<printed head> --branch={BRANCH} --result=<none|pending|success|failure|provider-error> --polls=1`. Follow the printed `nextAction`: `poll-again` → end turn and repeat; `retrigger`, `reconcile-retrigger` or `verdict` → re-run the block. The engine derives the attempts, errors and re-trigger state from the persisted rows; never supply a counter.
-- **Bounded correction:** **If** a bkit command fails with a structured error that declares effects = none and correctable = true (a guaranteed no-write rejection, checked by the engine fill before any write) → correct only what the error names, and retry with `--correction-of=<the rejected --operation>` and a fresh `--operation`. Allow at most two corrected retries per printed `scope`; a replay of a counted operation spends nothing. After a verified retry (`correction.verified`) resume the same sub-step. **If** the error reports uncertain effects → reconcile first by re-running the original `--operation`, and make no corrected candidate until that settles. A stricter command-specific route or limit wins over this allowance.
+- **Bounded correction:** **If** bkit prints effects = none and correctable = true (a guaranteed no-write rejection checked by the engine fill) → correct only the named error with `--correction-of=<rejected --operation>` and a fresh `--operation`. Allow at most two corrected retries per printed `scope`, with free replay of a counted operation. Resume the same sub-step only after `correction.verified`. **If** effects = uncertain → reconcile with the original `--operation` before correcting. A stricter command-specific route or limit wins.
 - **Deterministic bookkeeping:** Use the engine's validated execution context and artifact data for metadata, counts, paths and serialization. Agents supply substantive findings and judgments. Do not invent missing attribution or replace conflicting evidence with a guess.
 - **Recoverable execution errors:** Take each correction from verified evidence, and keep the correction budget across helper rewrites, tool switches and resume. Verify the required outputs before continuing; an unverified retry enters **Failure Path**.
 - **Uncertain effects:** Retry a write only when the engine establishes that the retry cannot duplicate or corrupt an effect. **If** the outcome cannot be established → preserve the work and report a blocker.
diff --git a/.claude/commands/bkit-debug.md b/.claude/commands/bkit-debug.md
index 50e742c7c..c4ab33a1b 100644
--- a/.claude/commands/bkit-debug.md
+++ b/.claude/commands/bkit-debug.md
@@ -36,7 +36,7 @@ description: "Debug Feature — Autonomous diagnosis and remediation"
 - **Placeholders:** Assert `{PLACEHOLDERS}` such as `{FID}`, `{YYYYMM}`, etc non-empty if required before making tool calls (`{ISSUE_ID}` may be empty). **Else** → **Failure Path**.
 - **Commands:** Blocks run `"{BKIT}" <noun> <verb> --flag=value`; `{BKIT}` = `bkit` printed by Step 1 `repo info`, until then `"$(dirname "$(git rev-parse --path-format=absolute --git-common-dir)")/node_modules/.bin/bkit"`. Stdout is `key: value` lines, nested keys indented under their parent (`a.b` = `b` under `a:`), lists of rows as tables: hold named keys under bare `UPPER_SNAKE` names, a `"quoted"` value without its quotes, and write a held name as `{VAR}` where it goes into a command or a `Context:` / `Read:` / `Create:` line. Exit non-zero with no `Route:` or recovery under **Failures** → **Failure Path**; exit 80 → mapped MCP tool (**gh MCP fallback**); exit 81 → end turn, re-run block. A flag still holding a literal `{PLACEHOLDER}` exits 2.
 - **CI wait turn-loop:** **If** a `bkit runs dispatch` block exits 81 (runtime cannot wait) or 80 (`gh` unavailable) → resolve the poll in the agent turn loop. Pass `--invocation="{INVOCATION}"` on every run of the block. Each orchestrator turn run once `bkit runs wait --pr={PR_NUMBER} --once` (on exit 80 read the PR's checks via `pull_request_read` instead), then record what it saw with `bkit runs handoff --invocation="{INVOCATION}" --repo={OWNER_REPO} --pr={PR_NUMBER} --head=<printed head> --branch={BRANCH} --result=<none|pending|success|failure|provider-error> --polls=1`. Follow the printed `nextAction`: `poll-again` → end turn and repeat; `retrigger`, `reconcile-retrigger` or `verdict` → re-run the block. The engine derives the attempts, errors and re-trigger state from the persisted rows; never supply a counter.
-- **Bounded correction:** **If** a bkit command fails with a structured error that declares effects = none and correctable = true (a guaranteed no-write rejection, checked by the engine fill before any write) → correct only what the error names, and retry with `--correction-of=<the rejected --operation>` and a fresh `--operation`. Allow at most two corrected retries per printed `scope`; a replay of a counted operation spends nothing. After a verified retry (`correction.verified`) resume the same sub-step. **If** the error reports uncertain effects → reconcile first by re-running the original `--operation`, and make no corrected candidate until that settles. A stricter command-specific route or limit wins over this allowance.
+- **Bounded correction:** **If** bkit prints effects = none and correctable = true (a guaranteed no-write rejection checked by the engine fill) → correct only the named error with `--correction-of=<rejected --operation>` and a fresh `--operation`. Allow at most two corrected retries per printed `scope`, with free replay of a counted operation. Resume the same sub-step only after `correction.verified`. **If** effects = uncertain → reconcile with the original `--operation` before correcting. A stricter command-specific route or limit wins.
 - **Deterministic bookkeeping:** Use the engine's validated execution context and artifact data for metadata, counts, paths and serialization. Agents supply substantive findings and judgments. Do not invent missing attribution or replace conflicting evidence with a guess.
 - **Recoverable execution errors:** Take each correction from verified evidence, and keep the correction budget across helper rewrites, tool switches and resume. Verify the required outputs before continuing; an unverified retry enters **Failure Path**.
 - **Uncertain effects:** Retry a write only when the engine establishes that the retry cannot duplicate or corrupt an effect. **If** the outcome cannot be established → preserve the work and report a blocker.
diff --git a/.claude/commands/bkit-design.md b/.claude/commands/bkit-design.md
index 6ae72b42a..736703df2 100644
--- a/.claude/commands/bkit-design.md
+++ b/.claude/commands/bkit-design.md
@@ -35,7 +35,7 @@ description: "Design Feature — Autonomous design phase"
 - **Recovery scope:** Repository code, bkit commands, test and gate failures keep their explicit recovery or failure routes.
 - **Placeholders:** Assert `{PLACEHOLDERS}` such as `{FID}`, `{YYYYMM}`, etc non-empty if required before making tool calls (`{ISSUE_ID}` may be empty). **Else** → **Failure Path**.
 - **Commands:** Blocks run `"{BKIT}" <noun> <verb> --flag=value`; `{BKIT}` = `bkit` printed by Step 1 `repo info`, until then `"$(dirname "$(git rev-parse --path-format=absolute --git-common-dir)")/node_modules/.bin/bkit"`. Stdout is `key: value` lines, nested keys indented under their parent (`a.b` = `b` under `a:`), lists of rows as tables: hold named keys under bare `UPPER_SNAKE` names, a `"quoted"` value without its quotes, and write a held name as `{VAR}` where it goes into a command or a `Context:` / `Read:` / `Create:` line. Exit non-zero with no `Route:` or recovery under **Failures** → **Failure Path**; exit 80 → mapped MCP tool (**gh MCP fallback**); exit 81 → end turn, re-run block. A flag still holding a literal `{PLACEHOLDER}` exits 2.
-- **Bounded correction:** **If** a bkit command fails with a structured error that declares effects = none and correctable = true (a guaranteed no-write rejection, checked by the engine fill before any write) → correct only what the error names, and retry with `--correction-of=<the rejected --operation>` and a fresh `--operation`. Allow at most two corrected retries per printed `scope`; a replay of a counted operation spends nothing. After a verified retry (`correction.verified`) resume the same sub-step. **If** the error reports uncertain effects → reconcile first by re-running the original `--operation`, and make no corrected candidate until that settles. A stricter command-specific route or limit wins over this allowance.
+- **Bounded correction:** **If** bkit prints effects = none and correctable = true (a guaranteed no-write rejection checked by the engine fill) → correct only the named error with `--correction-of=<rejected --operation>` and a fresh `--operation`. Allow at most two corrected retries per printed `scope`, with free replay of a counted operation. Resume the same sub-step only after `correction.verified`. **If** effects = uncertain → reconcile with the original `--operation` before correcting. A stricter command-specific route or limit wins.
 - **Deterministic bookkeeping:** Use the engine's validated execution context and artifact data for metadata, counts, paths and serialization. Agents supply substantive findings and judgments. Do not invent missing attribution or replace conflicting evidence with a guess.
 - **Recoverable execution errors:** Take each correction from verified evidence, and keep the correction budget across helper rewrites, tool switches and resume. Verify the required outputs before continuing; an unverified retry enters **Failure Path**.
 - **Uncertain effects:** Retry a write only when the engine establishes that the retry cannot duplicate or corrupt an effect. **If** the outcome cannot be established → preserve the work and report a blocker.
diff --git a/.claude/commands/bkit-plan.md b/.claude/commands/bkit-plan.md
index 02f3d5263..0096e7a43 100644
--- a/.claude/commands/bkit-plan.md
+++ b/.claude/commands/bkit-plan.md
@@ -35,7 +35,7 @@ description: "Plan Feature — Autonomous plan generation"
 - **Recovery scope:** Repository code, bkit commands, test and gate failures keep their explicit recovery or failure routes.
 - **Placeholders:** Assert `{PLACEHOLDERS}` such as `{FID}`, `{YYYYMM}`, `{PARENT_FID}`, `{PARENT_YYYYMM}`, etc non-empty if required before making tool calls (`{ISSUE_ID}` may be empty). **Else** → **Failure Path**.
 - **Commands:** Blocks run `"{BKIT}" <noun> <verb> --flag=value`; `{BKIT}` = `bkit` printed by Step 1 `repo info`, until then `"$(dirname "$(git rev-parse --path-format=absolute --git-common-dir)")/node_modules/.bin/bkit"`. Stdout is `key: value` lines, nested keys indented under their parent (`a.b` = `b` under `a:`), lists of rows as tables: hold named keys under bare `UPPER_SNAKE` names, a `"quoted"` value without its quotes, and write a held name as `{VAR}` where it goes into a command or a `Context:` / `Read:` / `Create:` line. Exit non-zero with no `Route:` or recovery under **Failures** → **Failure Path**; exit 80 → mapped MCP tool (**gh MCP fallback**); exit 81 → end turn, re-run block. A flag still holding a literal `{PLACEHOLDER}` exits 2.
-- **Bounded correction:** **If** a bkit command fails with a structured error that declares effects = none and correctable = true (a guaranteed no-write rejection, checked by the engine fill before any write) → correct only what the error names, and retry with `--correction-of=<the rejected --operation>` and a fresh `--operation`. Allow at most two corrected retries per printed `scope`; a replay of a counted operation spends nothing. After a verified retry (`correction.verified`) resume the same sub-step. **If** the error reports uncertain effects → reconcile first by re-running the original `--operation`, and make no corrected candidate until that settles. A stricter command-specific route or limit wins over this allowance.
+- **Bounded correction:** **If** bkit prints effects = none and correctable = true (a guaranteed no-write rejection checked by the engine fill) → correct only the named error with `--correction-of=<rejected --operation>` and a fresh `--operation`. Allow at most two corrected retries per printed `scope`, with free replay of a counted operation. Resume the same sub-step only after `correction.verified`. **If** effects = uncertain → reconcile with the original `--operation` before correcting. A stricter command-specific route or limit wins.
 - **Deterministic bookkeeping:** Use the engine's validated execution context and artifact data for metadata, counts, paths and serialization. Agents supply substantive findings and judgments. Do not invent missing attribution or replace conflicting evidence with a guess.
 - **Recoverable execution errors:** Take each correction from verified evidence, and keep the correction budget across helper rewrites, tool switches and resume. Verify the required outputs before continuing; an unverified retry enters **Failure Path**.
 - **Uncertain effects:** Retry a write only when the engine establishes that the retry cannot duplicate or corrupt an effect. **If** the outcome cannot be established → preserve the work and report a blocker.
diff --git a/.claude/commands/bkit-ship.md b/.claude/commands/bkit-ship.md
index 2117e4092..943969cf3 100644
--- a/.claude/commands/bkit-ship.md
+++ b/.claude/commands/bkit-ship.md
@@ -35,7 +35,7 @@ description: "Ship Feature — Autonomous merge and archive"
 - **Recovery scope:** Repository code, bkit commands, test and gate failures keep their explicit recovery or failure routes.
 - **Placeholders:** Assert `{PLACEHOLDERS}` such as `{FID}`, `{YYYYMM}`, etc non-empty if required before making tool calls (`{ISSUE_ID}` may be empty). **Else** → **Failure Path**.
 - **Commands:** Blocks run `"{BKIT}" <noun> <verb> --flag=value`; `{BKIT}` = `bkit` printed by Step 1 `repo info`, until then `"$(dirname "$(git rev-parse --path-format=absolute --git-common-dir)")/node_modules/.bin/bkit"`. Stdout is `key: value` lines, nested keys indented under their parent (`a.b` = `b` under `a:`), lists of rows as tables: hold named keys under bare `UPPER_SNAKE` names, a `"quoted"` value without its quotes, and write a held name as `{VAR}` where it goes into a command or a `Context:` / `Read:` / `Create:` line. Exit non-zero with no `Route:` or recovery under **Failures** → **Failure Path**; exit 80 → mapped MCP tool (**gh MCP fallback**); exit 81 → end turn, re-run block. A flag still holding a literal `{PLACEHOLDER}` exits 2.
-- **Bounded correction:** **If** a bkit command fails with a structured error that declares effects = none and correctable = true (a guaranteed no-write rejection, checked by the engine fill before any write) → correct only what the error names, and retry with `--correction-of=<the rejected --operation>` and a fresh `--operation`. Allow at most two corrected retries per printed `scope`; a replay of a counted operation spends nothing. After a verified retry (`correction.verified`) resume the same sub-step. **If** the error reports uncertain effects → reconcile first by re-running the original `--operation`, and make no corrected candidate until that settles. A stricter command-specific route or limit wins over this allowance.
+- **Bounded correction:** **If** bkit prints effects = none and correctable = true (a guaranteed no-write rejection checked by the engine fill) → correct only the named error with `--correction-of=<rejected --operation>` and a fresh `--operation`. Allow at most two corrected retries per printed `scope`, with free replay of a counted operation. Resume the same sub-step only after `correction.verified`. **If** effects = uncertain → reconcile with the original `--operation` before correcting. A stricter command-specific route or limit wins.
 - **Deterministic bookkeeping:** Use the engine's validated execution context and artifact data for metadata, counts, paths and serialization. Agents supply substantive findings and judgments. Do not invent missing attribution or replace conflicting evidence with a guess.
 - **Recoverable execution errors:** Take each correction from verified evidence, and keep the correction budget across helper rewrites, tool switches and resume. Verify the required outputs before continuing; an unverified retry enters **Failure Path**.
 - **Uncertain effects:** Retry a write only when the engine establishes that the retry cannot duplicate or corrupt an effect. **If** the outcome cannot be established → preserve the work and report a blocker.
diff --git a/.cursor/commands/bkit-auto.md b/.cursor/commands/bkit-auto.md
index 5ef9c21c9..bd46e513c 100644
--- a/.cursor/commands/bkit-auto.md
+++ b/.cursor/commands/bkit-auto.md
@@ -34,7 +34,7 @@ Auto — Phase-routed dispatch of any bkit phase
 - **Recovery scope:** Repository code, bkit commands, test and gate failures keep their explicit recovery or failure routes.
 - **Placeholders:** Assert `{PLACEHOLDERS}` such as `{PHASE}`, `{ARG}`, `{FID}`, `{ISSUE_ID}`, `{OWNER_REPO}`, `{OWNER}`, `{REPO}`, `{BRANCH}`, `{PR_NUMBER}`, etc non-empty if required before making tool calls (`{ISSUE_ID}` only when tracker wired — empty under `none`). **Else** → **Failure Path**.
 - **Commands:** Blocks run `"{BKIT}" <noun> <verb> --flag=value`; `{BKIT}` = `bkit` printed by Step 1 `repo info`, until then `"$(dirname "$(git rev-parse --path-format=absolute --git-common-dir)")/node_modules/.bin/bkit"`. Stdout is `key: value` lines, nested keys indented under their parent (`a.b` = `b` under `a:`), lists of rows as tables: hold named keys under bare `UPPER_SNAKE` names, a `"quoted"` value without its quotes, and write a held name as `{VAR}` where it goes into a command or a `Context:` / `Read:` / `Create:` line. Exit non-zero with no `Route:` or recovery under **Failures** → **Failure Path**; exit 81 → end turn, re-run block. A flag still holding a literal `{PLACEHOLDER}` exits 2.
-- **Bounded correction:** **If** a bkit command fails with a structured error that declares effects = none and correctable = true (a guaranteed no-write rejection, checked by the engine fill before any write) → correct only what the error names, and retry with `--correction-of=<the rejected --operation>` and a fresh `--operation`. Allow at most two corrected retries per printed `scope`; a replay of a counted operation spends nothing. After a verified retry (`correction.verified`) resume the same sub-step. **If** the error reports uncertain effects → reconcile first by re-running the original `--operation`, and make no corrected candidate until that settles. A stricter command-specific route or limit wins over this allowance.
+- **Bounded correction:** **If** bkit prints effects = none and correctable = true (a guaranteed no-write rejection checked by the engine fill) → correct only the named error with `--correction-of=<rejected --operation>` and a fresh `--operation`. Allow at most two corrected retries per printed `scope`, with free replay of a counted operation. Resume the same sub-step only after `correction.verified`. **If** effects = uncertain → reconcile with the original `--operation` before correcting. A stricter command-specific route or limit wins.
 - **Deterministic bookkeeping:** Use the engine's validated execution context and artifact data for metadata, counts, paths and serialization. Agents supply substantive findings and judgments. Do not invent missing attribution or replace conflicting evidence with a guess.
 - **Recoverable execution errors:** Take each correction from verified evidence, and keep the correction budget across helper rewrites, tool switches and resume. Verify the required outputs before continuing; an unverified retry enters **Failure Path**.
 - **Uncertain effects:** Retry a write only when the engine establishes that the retry cannot duplicate or corrupt an effect. **If** the outcome cannot be established → preserve the work and report a blocker.
diff --git a/.cursor/commands/bkit-build.md b/.cursor/commands/bkit-build.md
index 606a0da3f..d022b56a5 100644
--- a/.cursor/commands/bkit-build.md
+++ b/.cursor/commands/bkit-build.md
@@ -35,7 +35,7 @@ Build Feature — Autonomous implementation
 - **Placeholders:** Assert `{PLACEHOLDERS}` such as `{FID}`, `{YYYYMM}`, etc non-empty if required before making tool calls (`{ISSUE_ID}` may be empty). **Else** → **Failure Path**.
 - **Commands:** Blocks run `"{BKIT}" <noun> <verb> --flag=value`; `{BKIT}` = `bkit` printed by Step 1 `repo info`, until then `"$(dirname "$(git rev-parse --path-format=absolute --git-common-dir)")/node_modules/.bin/bkit"`. Stdout is `key: value` lines, nested keys indented under their parent (`a.b` = `b` under `a:`), lists of rows as tables: hold named keys under bare `UPPER_SNAKE` names, a `"quoted"` value without its quotes, and write a held name as `{VAR}` where it goes into a command or a `Context:` / `Read:` / `Create:` line. Exit non-zero with no `Route:` or recovery under **Failures** → **Failure Path**; exit 80 → mapped MCP tool (**gh MCP fallback**); exit 81 → end turn, re-run block. A flag still holding a literal `{PLACEHOLDER}` exits 2.
 - **CI wait turn-loop:** **If** a `bkit runs dispatch` block exits 81 (runtime cannot wait) or 80 (`gh` unavailable) → resolve the poll in the agent turn loop. Pass `--invocation="{INVOCATION}"` on every run of the block. Each orchestrator turn run once `bkit runs wait --pr={PR_NUMBER} --once` (on exit 80 read the PR's checks via `pull_request_read` instead), then record what it saw with `bkit runs handoff --invocation="{INVOCATION}" --repo={OWNER_REPO} --pr={PR_NUMBER} --head=<printed head> --branch={BRANCH} --result=<none|pending|success|failure|provider-error> --polls=1`. Follow the printed `nextAction`: `poll-again` → end turn and repeat; `retrigger`, `reconcile-retrigger` or `verdict` → re-run the block. The engine derives the attempts, errors and re-trigger state from the persisted rows; never supply a counter.
-- **Bounded correction:** **If** a bkit command fails with a structured error that declares effects = none and correctable = true (a guaranteed no-write rejection, checked by the engine fill before any write) → correct only what the error names, and retry with `--correction-of=<the rejected --operation>` and a fresh `--operation`. Allow at most two corrected retries per printed `scope`; a replay of a counted operation spends nothing. After a verified retry (`correction.verified`) resume the same sub-step. **If** the error reports uncertain effects → reconcile first by re-running the original `--operation`, and make no corrected candidate until that settles. A stricter command-specific route or limit wins over this allowance.
+- **Bounded correction:** **If** bkit prints effects = none and correctable = true (a guaranteed no-write rejection checked by the engine fill) → correct only the named error with `--correction-of=<rejected --operation>` and a fresh `--operation`. Allow at most two corrected retries per printed `scope`, with free replay of a counted operation. Resume the same sub-step only after `correction.verified`. **If** effects = uncertain → reconcile with the original `--operation` before correcting. A stricter command-specific route or limit wins.
 - **Deterministic bookkeeping:** Use the engine's validated execution context and artifact data for metadata, counts, paths and serialization. Agents supply substantive findings and judgments. Do not invent missing attribution or replace conflicting evidence with a guess.
 - **Recoverable execution errors:** Take each correction from verified evidence, and keep the correction budget across helper rewrites, tool switches and resume. Verify the required outputs before continuing; an unverified retry enters **Failure Path**.
 - **Uncertain effects:** Retry a write only when the engine establishes that the retry cannot duplicate or corrupt an effect. **If** the outcome cannot be established → preserve the work and report a blocker.
diff --git a/.cursor/commands/bkit-debug.md b/.cursor/commands/bkit-debug.md
index 78c3acb89..4f55b5f7c 100644
--- a/.cursor/commands/bkit-debug.md
+++ b/.cursor/commands/bkit-debug.md
@@ -35,7 +35,7 @@ Debug Feature — Autonomous diagnosis and remediation
 - **Placeholders:** Assert `{PLACEHOLDERS}` such as `{FID}`, `{YYYYMM}`, etc non-empty if required before making tool calls (`{ISSUE_ID}` may be empty). **Else** → **Failure Path**.
 - **Commands:** Blocks run `"{BKIT}" <noun> <verb> --flag=value`; `{BKIT}` = `bkit` printed by Step 1 `repo info`, until then `"$(dirname "$(git rev-parse --path-format=absolute --git-common-dir)")/node_modules/.bin/bkit"`. Stdout is `key: value` lines, nested keys indented under their parent (`a.b` = `b` under `a:`), lists of rows as tables: hold named keys under bare `UPPER_SNAKE` names, a `"quoted"` value without its quotes, and write a held name as `{VAR}` where it goes into a command or a `Context:` / `Read:` / `Create:` line. Exit non-zero with no `Route:` or recovery under **Failures** → **Failure Path**; exit 80 → mapped MCP tool (**gh MCP fallback**); exit 81 → end turn, re-run block. A flag still holding a literal `{PLACEHOLDER}` exits 2.
 - **CI wait turn-loop:** **If** a `bkit runs dispatch` block exits 81 (runtime cannot wait) or 80 (`gh` unavailable) → resolve the poll in the agent turn loop. Pass `--invocation="{INVOCATION}"` on every run of the block. Each orchestrator turn run once `bkit runs wait --pr={PR_NUMBER} --once` (on exit 80 read the PR's checks via `pull_request_read` instead), then record what it saw with `bkit runs handoff --invocation="{INVOCATION}" --repo={OWNER_REPO} --pr={PR_NUMBER} --head=<printed head> --branch={BRANCH} --result=<none|pending|success|failure|provider-error> --polls=1`. Follow the printed `nextAction`: `poll-again` → end turn and repeat; `retrigger`, `reconcile-retrigger` or `verdict` → re-run the block. The engine derives the attempts, errors and re-trigger state from the persisted rows; never supply a counter.
-- **Bounded correction:** **If** a bkit command fails with a structured error that declares effects = none and correctable = true (a guaranteed no-write rejection, checked by the engine fill before any write) → correct only what the error names, and retry with `--correction-of=<the rejected --operation>` and a fresh `--operation`. Allow at most two corrected retries per printed `scope`; a replay of a counted operation spends nothing. After a verified retry (`correction.verified`) resume the same sub-step. **If** the error reports uncertain effects → reconcile first by re-running the original `--operation`, and make no corrected candidate until that settles. A stricter command-specific route or limit wins over this allowance.
+- **Bounded correction:** **If** bkit prints effects = none and correctable = true (a guaranteed no-write rejection checked by the engine fill) → correct only the named error with `--correction-of=<rejected --operation>` and a fresh `--operation`. Allow at most two corrected retries per printed `scope`, with free replay of a counted operation. Resume the same sub-step only after `correction.verified`. **If** effects = uncertain → reconcile with the original `--operation` before correcting. A stricter command-specific route or limit wins.
 - **Deterministic bookkeeping:** Use the engine's validated execution context and artifact data for metadata, counts, paths and serialization. Agents supply substantive findings and judgments. Do not invent missing attribution or replace conflicting evidence with a guess.
 - **Recoverable execution errors:** Take each correction from verified evidence, and keep the correction budget across helper rewrites, tool switches and resume. Verify the required outputs before continuing; an unverified retry enters **Failure Path**.
 - **Uncertain effects:** Retry a write only when the engine establishes that the retry cannot duplicate or corrupt an effect. **If** the outcome cannot be established → preserve the work and report a blocker.
diff --git a/.cursor/commands/bkit-design.md b/.cursor/commands/bkit-design.md
index 021598c08..feb2f2e66 100644
--- a/.cursor/commands/bkit-design.md
+++ b/.cursor/commands/bkit-design.md
@@ -34,7 +34,7 @@ Design Feature — Autonomous design phase
 - **Recovery scope:** Repository code, bkit commands, test and gate failures keep their explicit recovery or failure routes.
 - **Placeholders:** Assert `{PLACEHOLDERS}` such as `{FID}`, `{YYYYMM}`, etc non-empty if required before making tool calls (`{ISSUE_ID}` may be empty). **Else** → **Failure Path**.
 - **Commands:** Blocks run `"{BKIT}" <noun> <verb> --flag=value`; `{BKIT}` = `bkit` printed by Step 1 `repo info`, until then `"$(dirname "$(git rev-parse --path-format=absolute --git-common-dir)")/node_modules/.bin/bkit"`. Stdout is `key: value` lines, nested keys indented under their parent (`a.b` = `b` under `a:`), lists of rows as tables: hold named keys under bare `UPPER_SNAKE` names, a `"quoted"` value without its quotes, and write a held name as `{VAR}` where it goes into a command or a `Context:` / `Read:` / `Create:` line. Exit non-zero with no `Route:` or recovery under **Failures** → **Failure Path**; exit 80 → mapped MCP tool (**gh MCP fallback**); exit 81 → end turn, re-run block. A flag still holding a literal `{PLACEHOLDER}` exits 2.
-- **Bounded correction:** **If** a bkit command fails with a structured error that declares effects = none and correctable = true (a guaranteed no-write rejection, checked by the engine fill before any write) → correct only what the error names, and retry with `--correction-of=<the rejected --operation>` and a fresh `--operation`. Allow at most two corrected retries per printed `scope`; a replay of a counted operation spends nothing. After a verified retry (`correction.verified`) resume the same sub-step. **If** the error reports uncertain effects → reconcile first by re-running the original `--operation`, and make no corrected candidate until that settles. A stricter command-specific route or limit wins over this allowance.
+- **Bounded correction:** **If** bkit prints effects = none and correctable = true (a guaranteed no-write rejection checked by the engine fill) → correct only the named error with `--correction-of=<rejected --operation>` and a fresh `--operation`. Allow at most two corrected retries per printed `scope`, with free replay of a counted operation. Resume the same sub-step only after `correction.verified`. **If** effects = uncertain → reconcile with the original `--operation` before correcting. A stricter command-specific route or limit wins.
 - **Deterministic bookkeeping:** Use the engine's validated execution context and artifact data for metadata, counts, paths and serialization. Agents supply substantive findings and judgments. Do not invent missing attribution or replace conflicting evidence with a guess.
 - **Recoverable execution errors:** Take each correction from verified evidence, and keep the correction budget across helper rewrites, tool switches and resume. Verify the required outputs before continuing; an unverified retry enters **Failure Path**.
 - **Uncertain effects:** Retry a write only when the engine establishes that the retry cannot duplicate or corrupt an effect. **If** the outcome cannot be established → preserve the work and report a blocker.
diff --git a/.cursor/commands/bkit-plan.md b/.cursor/commands/bkit-plan.md
index 816827bcc..488141ac6 100644
--- a/.cursor/commands/bkit-plan.md
+++ b/.cursor/commands/bkit-plan.md
@@ -34,7 +34,7 @@ Plan Feature — Autonomous plan generation
 - **Recovery scope:** Repository code, bkit commands, test and gate failures keep their explicit recovery or failure routes.
 - **Placeholders:** Assert `{PLACEHOLDERS}` such as `{FID}`, `{YYYYMM}`, `{PARENT_FID}`, `{PARENT_YYYYMM}`, etc non-empty if required before making tool calls (`{ISSUE_ID}` may be empty). **Else** → **Failure Path**.
 - **Commands:** Blocks run `"{BKIT}" <noun> <verb> --flag=value`; `{BKIT}` = `bkit` printed by Step 1 `repo info`, until then `"$(dirname "$(git rev-parse --path-format=absolute --git-common-dir)")/node_modules/.bin/bkit"`. Stdout is `key: value` lines, nested keys indented under their parent (`a.b` = `b` under `a:`), lists of rows as tables: hold named keys under bare `UPPER_SNAKE` names, a `"quoted"` value without its quotes, and write a held name as `{VAR}` where it goes into a command or a `Context:` / `Read:` / `Create:` line. Exit non-zero with no `Route:` or recovery under **Failures** → **Failure Path**; exit 80 → mapped MCP tool (**gh MCP fallback**); exit 81 → end turn, re-run block. A flag still holding a literal `{PLACEHOLDER}` exits 2.
-- **Bounded correction:** **If** a bkit command fails with a structured error that declares effects = none and correctable = true (a guaranteed no-write rejection, checked by the engine fill before any write) → correct only what the error names, and retry with `--correction-of=<the rejected --operation>` and a fresh `--operation`. Allow at most two corrected retries per printed `scope`; a replay of a counted operation spends nothing. After a verified retry (`correction.verified`) resume the same sub-step. **If** the error reports uncertain effects → reconcile first by re-running the original `--operation`, and make no corrected candidate until that settles. A stricter command-specific route or limit wins over this allowance.
+- **Bounded correction:** **If** bkit prints effects = none and correctable = true (a guaranteed no-write rejection checked by the engine fill) → correct only the named error with `--correction-of=<rejected --operation>` and a fresh `--operation`. Allow at most two corrected retries per printed `scope`, with free replay of a counted operation. Resume the same sub-step only after `correction.verified`. **If** effects = uncertain → reconcile with the original `--operation` before correcting. A stricter command-specific route or limit wins.
 - **Deterministic bookkeeping:** Use the engine's validated execution context and artifact data for metadata, counts, paths and serialization. Agents supply substantive findings and judgments. Do not invent missing attribution or replace conflicting evidence with a guess.
 - **Recoverable execution errors:** Take each correction from verified evidence, and keep the correction budget across helper rewrites, tool switches and resume. Verify the required outputs before continuing; an unverified retry enters **Failure Path**.
 - **Uncertain effects:** Retry a write only when the engine establishes that the retry cannot duplicate or corrupt an effect. **If** the outcome cannot be established → preserve the work and report a blocker.
diff --git a/.cursor/commands/bkit-ship.md b/.cursor/commands/bkit-ship.md
index e10dcfb34..b3d62b021 100644
--- a/.cursor/commands/bkit-ship.md
+++ b/.cursor/commands/bkit-ship.md
@@ -34,7 +34,7 @@ Ship Feature — Autonomous merge and archive
 - **Recovery scope:** Repository code, bkit commands, test and gate failures keep their explicit recovery or failure routes.
 - **Placeholders:** Assert `{PLACEHOLDERS}` such as `{FID}`, `{YYYYMM}`, etc non-empty if required before making tool calls (`{ISSUE_ID}` may be empty). **Else** → **Failure Path**.
 - **Commands:** Blocks run `"{BKIT}" <noun> <verb> --flag=value`; `{BKIT}` = `bkit` printed by Step 1 `repo info`, until then `"$(dirname "$(git rev-parse --path-format=absolute --git-common-dir)")/node_modules/.bin/bkit"`. Stdout is `key: value` lines, nested keys indented under their parent (`a.b` = `b` under `a:`), lists of rows as tables: hold named keys under bare `UPPER_SNAKE` names, a `"quoted"` value without its quotes, and write a held name as `{VAR}` where it goes into a command or a `Context:` / `Read:` / `Create:` line. Exit non-zero with no `Route:` or recovery under **Failures** → **Failure Path**; exit 80 → mapped MCP tool (**gh MCP fallback**); exit 81 → end turn, re-run block. A flag still holding a literal `{PLACEHOLDER}` exits 2.
-- **Bounded correction:** **If** a bkit command fails with a structured error that declares effects = none and correctable = true (a guaranteed no-write rejection, checked by the engine fill before any write) → correct only what the error names, and retry with `--correction-of=<the rejected --operation>` and a fresh `--operation`. Allow at most two corrected retries per printed `scope`; a replay of a counted operation spends nothing. After a verified retry (`correction.verified`) resume the same sub-step. **If** the error reports uncertain effects → reconcile first by re-running the original `--operation`, and make no corrected candidate until that settles. A stricter command-specific route or limit wins over this allowance.
+- **Bounded correction:** **If** bkit prints effects = none and correctable = true (a guaranteed no-write rejection checked by the engine fill) → correct only the named error with `--correction-of=<rejected --operation>` and a fresh `--operation`. Allow at most two corrected retries per printed `scope`, with free replay of a counted operation. Resume the same sub-step only after `correction.verified`. **If** effects = uncertain → reconcile with the original `--operation` before correcting. A stricter command-specific route or limit wins.
 - **Deterministic bookkeeping:** Use the engine's validated execution context and artifact data for metadata, counts, paths and serialization. Agents supply substantive findings and judgments. Do not invent missing attribution or replace conflicting evidence with a guess.
 - **Recoverable execution errors:** Take each correction from verified evidence, and keep the correction budget across helper rewrites, tool switches and resume. Verify the required outputs before continuing; an unverified retry enters **Failure Path**.
 - **Uncertain effects:** Retry a write only when the engine establishes that the retry cannot duplicate or corrupt an effect. **If** the outcome cannot be established → preserve the work and report a blocker.
diff --git a/.opencode/commands/bkit-auto.md b/.opencode/commands/bkit-auto.md
index 3b8a2bffc..70b75c76a 100644
--- a/.opencode/commands/bkit-auto.md
+++ b/.opencode/commands/bkit-auto.md
@@ -38,7 +38,7 @@ $ARGUMENTS
 - **Recovery scope:** Repository code, bkit commands, test and gate failures keep their explicit recovery or failure routes.
 - **Placeholders:** Assert `{PLACEHOLDERS}` such as `{PHASE}`, `{ARG}`, `{FID}`, `{ISSUE_ID}`, `{OWNER_REPO}`, `{OWNER}`, `{REPO}`, `{BRANCH}`, `{PR_NUMBER}`, etc non-empty if required before making tool calls (`{ISSUE_ID}` only when tracker wired — empty under `none`). **Else** → **Failure Path**.
 - **Commands:** Blocks run `"{BKIT}" <noun> <verb> --flag=value`; `{BKIT}` = `bkit` printed by Step 1 `repo info`, until then `"$(dirname "$(git rev-parse --path-format=absolute --git-common-dir)")/node_modules/.bin/bkit"`. Stdout is `key: value` lines, nested keys indented under their parent (`a.b` = `b` under `a:`), lists of rows as tables: hold named keys under bare `UPPER_SNAKE` names, a `"quoted"` value without its quotes, and write a held name as `{VAR}` where it goes into a command or a `Context:` / `Read:` / `Create:` line. Exit non-zero with no `Route:` or recovery under **Failures** → **Failure Path**; exit 81 → end turn, re-run block. A flag still holding a literal `{PLACEHOLDER}` exits 2.
-- **Bounded correction:** **If** a bkit command fails with a structured error that declares effects = none and correctable = true (a guaranteed no-write rejection, checked by the engine fill before any write) → correct only what the error names, and retry with `--correction-of=<the rejected --operation>` and a fresh `--operation`. Allow at most two corrected retries per printed `scope`; a replay of a counted operation spends nothing. After a verified retry (`correction.verified`) resume the same sub-step. **If** the error reports uncertain effects → reconcile first by re-running the original `--operation`, and make no corrected candidate until that settles. A stricter command-specific route or limit wins over this allowance.
+- **Bounded correction:** **If** bkit prints effects = none and correctable = true (a guaranteed no-write rejection checked by the engine fill) → correct only the named error with `--correction-of=<rejected --operation>` and a fresh `--operation`. Allow at most two corrected retries per printed `scope`, with free replay of a counted operation. Resume the same sub-step only after `correction.verified`. **If** effects = uncertain → reconcile with the original `--operation` before correcting. A stricter command-specific route or limit wins.
 - **Deterministic bookkeeping:** Use the engine's validated execution context and artifact data for metadata, counts, paths and serialization. Agents supply substantive findings and judgments. Do not invent missing attribution or replace conflicting evidence with a guess.
 - **Recoverable execution errors:** Take each correction from verified evidence, and keep the correction budget across helper rewrites, tool switches and resume. Verify the required outputs before continuing; an unverified retry enters **Failure Path**.
 - **Uncertain effects:** Retry a write only when the engine establishes that the retry cannot duplicate or corrupt an effect. **If** the outcome cannot be established → preserve the work and report a blocker.
diff --git a/.opencode/commands/bkit-build.md b/.opencode/commands/bkit-build.md
index 62fd24aa9..518b8df46 100644
--- a/.opencode/commands/bkit-build.md
+++ b/.opencode/commands/bkit-build.md
@@ -39,7 +39,7 @@ $ARGUMENTS
 - **Placeholders:** Assert `{PLACEHOLDERS}` such as `{FID}`, `{YYYYMM}`, etc non-empty if required before making tool calls (`{ISSUE_ID}` may be empty). **Else** → **Failure Path**.
 - **Commands:** Blocks run `"{BKIT}" <noun> <verb> --flag=value`; `{BKIT}` = `bkit` printed by Step 1 `repo info`, until then `"$(dirname "$(git rev-parse --path-format=absolute --git-common-dir)")/node_modules/.bin/bkit"`. Stdout is `key: value` lines, nested keys indented under their parent (`a.b` = `b` under `a:`), lists of rows as tables: hold named keys under bare `UPPER_SNAKE` names, a `"quoted"` value without its quotes, and write a held name as `{VAR}` where it goes into a command or a `Context:` / `Read:` / `Create:` line. Exit non-zero with no `Route:` or recovery under **Failures** → **Failure Path**; exit 80 → mapped MCP tool (**gh MCP fallback**); exit 81 → end turn, re-run block. A flag still holding a literal `{PLACEHOLDER}` exits 2.
 - **CI wait turn-loop:** **If** a `bkit runs dispatch` block exits 81 (runtime cannot wait) or 80 (`gh` unavailable) → resolve the poll in the agent turn loop. Pass `--invocation="{INVOCATION}"` on every run of the block. Each orchestrator turn run once `bkit runs wait --pr={PR_NUMBER} --once` (on exit 80 read the PR's checks via `pull_request_read` instead), then record what it saw with `bkit runs handoff --invocation="{INVOCATION}" --repo={OWNER_REPO} --pr={PR_NUMBER} --head=<printed head> --branch={BRANCH} --result=<none|pending|success|failure|provider-error> --polls=1`. Follow the printed `nextAction`: `poll-again` → end turn and repeat; `retrigger`, `reconcile-retrigger` or `verdict` → re-run the block. The engine derives the attempts, errors and re-trigger state from the persisted rows; never supply a counter.
-- **Bounded correction:** **If** a bkit command fails with a structured error that declares effects = none and correctable = true (a guaranteed no-write rejection, checked by the engine fill before any write) → correct only what the error names, and retry with `--correction-of=<the rejected --operation>` and a fresh `--operation`. Allow at most two corrected retries per printed `scope`; a replay of a counted operation spends nothing. After a verified retry (`correction.verified`) resume the same sub-step. **If** the error reports uncertain effects → reconcile first by re-running the original `--operation`, and make no corrected candidate until that settles. A stricter command-specific route or limit wins over this allowance.
+- **Bounded correction:** **If** bkit prints effects = none and correctable = true (a guaranteed no-write rejection checked by the engine fill) → correct only the named error with `--correction-of=<rejected --operation>` and a fresh `--operation`. Allow at most two corrected retries per printed `scope`, with free replay of a counted operation. Resume the same sub-step only after `correction.verified`. **If** effects = uncertain → reconcile with the original `--operation` before correcting. A stricter command-specific route or limit wins.
 - **Deterministic bookkeeping:** Use the engine's validated execution context and artifact data for metadata, counts, paths and serialization. Agents supply substantive findings and judgments. Do not invent missing attribution or replace conflicting evidence with a guess.
 - **Recoverable execution errors:** Take each correction from verified evidence, and keep the correction budget across helper rewrites, tool switches and resume. Verify the required outputs before continuing; an unverified retry enters **Failure Path**.
 - **Uncertain effects:** Retry a write only when the engine establishes that the retry cannot duplicate or corrupt an effect. **If** the outcome cannot be established → preserve the work and report a blocker.
diff --git a/.opencode/commands/bkit-debug.md b/.opencode/commands/bkit-debug.md
index 9a5349978..2ebdfc64b 100644
--- a/.opencode/commands/bkit-debug.md
+++ b/.opencode/commands/bkit-debug.md
@@ -39,7 +39,7 @@ $ARGUMENTS
 - **Placeholders:** Assert `{PLACEHOLDERS}` such as `{FID}`, `{YYYYMM}`, etc non-empty if required before making tool calls (`{ISSUE_ID}` may be empty). **Else** → **Failure Path**.
 - **Commands:** Blocks run `"{BKIT}" <noun> <verb> --flag=value`; `{BKIT}` = `bkit` printed by Step 1 `repo info`, until then `"$(dirname "$(git rev-parse --path-format=absolute --git-common-dir)")/node_modules/.bin/bkit"`. Stdout is `key: value` lines, nested keys indented under their parent (`a.b` = `b` under `a:`), lists of rows as tables: hold named keys under bare `UPPER_SNAKE` names, a `"quoted"` value without its quotes, and write a held name as `{VAR}` where it goes into a command or a `Context:` / `Read:` / `Create:` line. Exit non-zero with no `Route:` or recovery under **Failures** → **Failure Path**; exit 80 → mapped MCP tool (**gh MCP fallback**); exit 81 → end turn, re-run block. A flag still holding a literal `{PLACEHOLDER}` exits 2.
 - **CI wait turn-loop:** **If** a `bkit runs dispatch` block exits 81 (runtime cannot wait) or 80 (`gh` unavailable) → resolve the poll in the agent turn loop. Pass `--invocation="{INVOCATION}"` on every run of the block. Each orchestrator turn run once `bkit runs wait --pr={PR_NUMBER} --once` (on exit 80 read the PR's checks via `pull_request_read` instead), then record what it saw with `bkit runs handoff --invocation="{INVOCATION}" --repo={OWNER_REPO} --pr={PR_NUMBER} --head=<printed head> --branch={BRANCH} --result=<none|pending|success|failure|provider-error> --polls=1`. Follow the printed `nextAction`: `poll-again` → end turn and repeat; `retrigger`, `reconcile-retrigger` or `verdict` → re-run the block. The engine derives the attempts, errors and re-trigger state from the persisted rows; never supply a counter.
-- **Bounded correction:** **If** a bkit command fails with a structured error that declares effects = none and correctable = true (a guaranteed no-write rejection, checked by the engine fill before any write) → correct only what the error names, and retry with `--correction-of=<the rejected --operation>` and a fresh `--operation`. Allow at most two corrected retries per printed `scope`; a replay of a counted operation spends nothing. After a verified retry (`correction.verified`) resume the same sub-step. **If** the error reports uncertain effects → reconcile first by re-running the original `--operation`, and make no corrected candidate until that settles. A stricter command-specific route or limit wins over this allowance.
+- **Bounded correction:** **If** bkit prints effects = none and correctable = true (a guaranteed no-write rejection checked by the engine fill) → correct only the named error with `--correction-of=<rejected --operation>` and a fresh `--operation`. Allow at most two corrected retries per printed `scope`, with free replay of a counted operation. Resume the same sub-step only after `correction.verified`. **If** effects = uncertain → reconcile with the original `--operation` before correcting. A stricter command-specific route or limit wins.
 - **Deterministic bookkeeping:** Use the engine's validated execution context and artifact data for metadata, counts, paths and serialization. Agents supply substantive findings and judgments. Do not invent missing attribution or replace conflicting evidence with a guess.
 - **Recoverable execution errors:** Take each correction from verified evidence, and keep the correction budget across helper rewrites, tool switches and resume. Verify the required outputs before continuing; an unverified retry enters **Failure Path**.
 - **Uncertain effects:** Retry a write only when the engine establishes that the retry cannot duplicate or corrupt an effect. **If** the outcome cannot be established → preserve the work and report a blocker.
diff --git a/.opencode/commands/bkit-design.md b/.opencode/commands/bkit-design.md
index 4cb8fda09..b708d8aa4 100644
--- a/.opencode/commands/bkit-design.md
+++ b/.opencode/commands/bkit-design.md
@@ -38,7 +38,7 @@ $ARGUMENTS
 - **Recovery scope:** Repository code, bkit commands, test and gate failures keep their explicit recovery or failure routes.
 - **Placeholders:** Assert `{PLACEHOLDERS}` such as `{FID}`, `{YYYYMM}`, etc non-empty if required before making tool calls (`{ISSUE_ID}` may be empty). **Else** → **Failure Path**.
 - **Commands:** Blocks run `"{BKIT}" <noun> <verb> --flag=value`; `{BKIT}` = `bkit` printed by Step 1 `repo info`, until then `"$(dirname "$(git rev-parse --path-format=absolute --git-common-dir)")/node_modules/.bin/bkit"`. Stdout is `key: value` lines, nested keys indented under their parent (`a.b` = `b` under `a:`), lists of rows as tables: hold named keys under bare `UPPER_SNAKE` names, a `"quoted"` value without its quotes, and write a held name as `{VAR}` where it goes into a command or a `Context:` / `Read:` / `Create:` line. Exit non-zero with no `Route:` or recovery under **Failures** → **Failure Path**; exit 80 → mapped MCP tool (**gh MCP fallback**); exit 81 → end turn, re-run block. A flag still holding a literal `{PLACEHOLDER}` exits 2.
-- **Bounded correction:** **If** a bkit command fails with a structured error that declares effects = none and correctable = true (a guaranteed no-write rejection, checked by the engine fill before any write) → correct only what the error names, and retry with `--correction-of=<the rejected --operation>` and a fresh `--operation`. Allow at most two corrected retries per printed `scope`; a replay of a counted operation spends nothing. After a verified retry (`correction.verified`) resume the same sub-step. **If** the error reports uncertain effects → reconcile first by re-running the original `--operation`, and make no corrected candidate until that settles. A stricter command-specific route or limit wins over this allowance.
+- **Bounded correction:** **If** bkit prints effects = none and correctable = true (a guaranteed no-write rejection checked by the engine fill) → correct only the named error with `--correction-of=<rejected --operation>` and a fresh `--operation`. Allow at most two corrected retries per printed `scope`, with free replay of a counted operation. Resume the same sub-step only after `correction.verified`. **If** effects = uncertain → reconcile with the original `--operation` before correcting. A stricter command-specific route or limit wins.
 - **Deterministic bookkeeping:** Use the engine's validated execution context and artifact data for metadata, counts, paths and serialization. Agents supply substantive findings and judgments. Do not invent missing attribution or replace conflicting evidence with a guess.
 - **Recoverable execution errors:** Take each correction from verified evidence, and keep the correction budget across helper rewrites, tool switches and resume. Verify the required outputs before continuing; an unverified retry enters **Failure Path**.
 - **Uncertain effects:** Retry a write only when the engine establishes that the retry cannot duplicate or corrupt an effect. **If** the outcome cannot be established → preserve the work and report a blocker.
diff --git a/.opencode/commands/bkit-plan.md b/.opencode/commands/bkit-plan.md
index 67cedf7b6..b0187a306 100644
--- a/.opencode/commands/bkit-plan.md
+++ b/.opencode/commands/bkit-plan.md
@@ -38,7 +38,7 @@ $ARGUMENTS
 - **Recovery scope:** Repository code, bkit commands, test and gate failures keep their explicit recovery or failure routes.
 - **Placeholders:** Assert `{PLACEHOLDERS}` such as `{FID}`, `{YYYYMM}`, `{PARENT_FID}`, `{PARENT_YYYYMM}`, etc non-empty if required before making tool calls (`{ISSUE_ID}` may be empty). **Else** → **Failure Path**.
 - **Commands:** Blocks run `"{BKIT}" <noun> <verb> --flag=value`; `{BKIT}` = `bkit` printed by Step 1 `repo info`, until then `"$(dirname "$(git rev-parse --path-format=absolute --git-common-dir)")/node_modules/.bin/bkit"`. Stdout is `key: value` lines, nested keys indented under their parent (`a.b` = `b` under `a:`), lists of rows as tables: hold named keys under bare `UPPER_SNAKE` names, a `"quoted"` value without its quotes, and write a held name as `{VAR}` where it goes into a command or a `Context:` / `Read:` / `Create:` line. Exit non-zero with no `Route:` or recovery under **Failures** → **Failure Path**; exit 80 → mapped MCP tool (**gh MCP fallback**); exit 81 → end turn, re-run block. A flag still holding a literal `{PLACEHOLDER}` exits 2.
-- **Bounded correction:** **If** a bkit command fails with a structured error that declares effects = none and correctable = true (a guaranteed no-write rejection, checked by the engine fill before any write) → correct only what the error names, and retry with `--correction-of=<the rejected --operation>` and a fresh `--operation`. Allow at most two corrected retries per printed `scope`; a replay of a counted operation spends nothing. After a verified retry (`correction.verified`) resume the same sub-step. **If** the error reports uncertain effects → reconcile first by re-running the original `--operation`, and make no corrected candidate until that settles. A stricter command-specific route or limit wins over this allowance.
+- **Bounded correction:** **If** bkit prints effects = none and correctable = true (a guaranteed no-write rejection checked by the engine fill) → correct only the named error with `--correction-of=<rejected --operation>` and a fresh `--operation`. Allow at most two corrected retries per printed `scope`, with free replay of a counted operation. Resume the same sub-step only after `correction.verified`. **If** effects = uncertain → reconcile with the original `--operation` before correcting. A stricter command-specific route or limit wins.
 - **Deterministic bookkeeping:** Use the engine's validated execution context and artifact data for metadata, counts, paths and serialization. Agents supply substantive findings and judgments. Do not invent missing attribution or replace conflicting evidence with a guess.
 - **Recoverable execution errors:** Take each correction from verified evidence, and keep the correction budget across helper rewrites, tool switches and resume. Verify the required outputs before continuing; an unverified retry enters **Failure Path**.
 - **Uncertain effects:** Retry a write only when the engine establishes that the retry cannot duplicate or corrupt an effect. **If** the outcome cannot be established → preserve the work and report a blocker.
diff --git a/.opencode/commands/bkit-ship.md b/.opencode/commands/bkit-ship.md
index 728f0f275..3a778e41a 100644
--- a/.opencode/commands/bkit-ship.md
+++ b/.opencode/commands/bkit-ship.md
@@ -38,7 +38,7 @@ $ARGUMENTS
 - **Recovery scope:** Repository code, bkit commands, test and gate failures keep their explicit recovery or failure routes.
 - **Placeholders:** Assert `{PLACEHOLDERS}` such as `{FID}`, `{YYYYMM}`, etc non-empty if required before making tool calls (`{ISSUE_ID}` may be empty). **Else** → **Failure Path**.
 - **Commands:** Blocks run `"{BKIT}" <noun> <verb> --flag=value`; `{BKIT}` = `bkit` printed by Step 1 `repo info`, until then `"$(dirname "$(git rev-parse --path-format=absolute --git-common-dir)")/node_modules/.bin/bkit"`. Stdout is `key: value` lines, nested keys indented under their parent (`a.b` = `b` under `a:`), lists of rows as tables: hold named keys under bare `UPPER_SNAKE` names, a `"quoted"` value without its quotes, and write a held name as `{VAR}` where it goes into a command or a `Context:` / `Read:` / `Create:` line. Exit non-zero with no `Route:` or recovery under **Failures** → **Failure Path**; exit 80 → mapped MCP tool (**gh MCP fallback**); exit 81 → end turn, re-run block. A flag still holding a literal `{PLACEHOLDER}` exits 2.
-- **Bounded correction:** **If** a bkit command fails with a structured error that declares effects = none and correctable = true (a guaranteed no-write rejection, checked by the engine fill before any write) → correct only what the error names, and retry with `--correction-of=<the rejected --operation>` and a fresh `--operation`. Allow at most two corrected retries per printed `scope`; a replay of a counted operation spends nothing. After a verified retry (`correction.verified`) resume the same sub-step. **If** the error reports uncertain effects → reconcile first by re-running the original `--operation`, and make no corrected candidate until that settles. A stricter command-specific route or limit wins over this allowance.
+- **Bounded correction:** **If** bkit prints effects = none and correctable = true (a guaranteed no-write rejection checked by the engine fill) → correct only the named error with `--correction-of=<rejected --operation>` and a fresh `--operation`. Allow at most two corrected retries per printed `scope`, with free replay of a counted operation. Resume the same sub-step only after `correction.verified`. **If** effects = uncertain → reconcile with the original `--operation` before correcting. A stricter command-specific route or limit wins.
 - **Deterministic bookkeeping:** Use the engine's validated execution context and artifact data for metadata, counts, paths and serialization. Agents supply substantive findings and judgments. Do not invent missing attribution or replace conflicting evidence with a guess.
 - **Recoverable execution errors:** Take each correction from verified evidence, and keep the correction budget across helper rewrites, tool switches and resume. Verify the required outputs before continuing; an unverified retry enters **Failure Path**.
 - **Uncertain effects:** Retry a write only when the engine establishes that the retry cannot duplicate or corrupt an effect. **If** the outcome cannot be established → preserve the work and report a blocker.
diff --git a/dist/commands/lib.js b/dist/commands/lib.js
index 9f6c8b54c..a3a3de597 100644
--- a/dist/commands/lib.js
+++ b/dist/commands/lib.js
@@ -76,7 +76,7 @@ export class CorrectionExhausted extends CommandError {
         this.scope = scope;
     }
 }
-/** The structured `--json` error for the declared classes; every other error prints none. */
+/** Declared error metadata for text and JSON output; every other error prints none. */
 function structuredError(err) {
     if (err instanceof CorrectionExhausted) {
         return {
@@ -775,9 +775,11 @@ export async function runCommand(argv, commands, options) {
         if (!(err instanceof CommandError))
             throw err;
         io.stderr(`${tag} ${err.message}\n`);
-        const structured = ctx.json ? structuredError(err) : null;
-        if (structured !== null)
-            io.stdout(`${JSON.stringify({ error: structured })}\n`);
+        const structured = structuredError(err);
+        if (structured !== null) {
+            const output = { error: structured };
+            io.stdout(ctx.json ? `${JSON.stringify(output)}\n` : renderText(output));
+        }
         outcome = err.code;
         return err.code;
     }
diff --git a/scripts/gate/bkit-text-ceiling.json b/scripts/gate/bkit-text-ceiling.json
index 5086492a0..1f0cd86b3 100644
--- a/scripts/gate/bkit-text-ceiling.json
+++ b/scripts/gate/bkit-text-ceiling.json
@@ -4,7 +4,7 @@
     "reason": "initial baseline for #1028"
   },
   "workflows": {
-    "ceiling": 57346,
+    "ceiling": 57160,
     "reason": "initial baseline for #1028"
   }
 }
