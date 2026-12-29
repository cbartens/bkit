diff --git a/.agents/plugins/bkit/skills/bkit-auto/SKILL.md b/.agents/plugins/bkit/skills/bkit-auto/SKILL.md
index 44de41674..590fbb193 100644
--- a/.agents/plugins/bkit/skills/bkit-auto/SKILL.md
+++ b/.agents/plugins/bkit/skills/bkit-auto/SKILL.md
@@ -35,7 +35,7 @@ description: "Auto — Phase-routed dispatch of any bkit phase (Antigravity)"
   - Resume the interrupted sub-step after verification, without **Failure Path**.
 - **Recovery scope:** Repository code, bkit commands, test and gate failures keep their explicit recovery or failure routes.
 - **Placeholders:** Assert `{PLACEHOLDERS}` such as `{PHASE}`, `{ARG}`, `{FID}`, `{ISSUE_ID}`, `{OWNER_REPO}`, `{OWNER}`, `{REPO}`, `{BRANCH}`, `{PR_NUMBER}`, etc non-empty if required before making tool calls (`{ISSUE_ID}` only when tracker wired — empty under `none`). **Else** → **Failure Path**.
-- **Commands:** Blocks run `"{BKIT}" <noun> <verb> --flag=value`; `{BKIT}` = `bkit` printed by Step 1 `repo info`, until then `"$(dirname "$(git rev-parse --path-format=absolute --git-common-dir)")/node_modules/.bin/bkit"`. Stdout is `key: value` lines, nested keys indented under their parent (`a.b` = `b` under `a:`), lists of rows as tables: hold named keys under bare `UPPER_SNAKE` names, a `"quoted"` value without its quotes, and write a held name as `{VAR}` where it goes into a command or a `Context:` / `Read:` / `Create:` line. Exit non-zero with no `Route:` or recovery under **Failures** → **Failure Path**; exit 81 → end turn, re-run block. A flag still holding a literal `{PLACEHOLDER}` exits 2.
+- **Commands:** Blocks run `"{BKIT}" <noun> <verb> --flag=value`; `{BKIT}` = `bkit` printed by Step 1 `repo info`, until then `"$(dirname "$(git rev-parse --path-format=absolute --git-common-dir)")/node_modules/.bin/bkit"`. Stdout is `key: value` lines, nested keys indented under their parent (`a.b` = `b` under `a:`), lists of rows as tables: hold named keys under bare `UPPER_SNAKE` names, a `"quoted"` value without its quotes, and write a held name as `{VAR}` where it goes into a command or a `Context:` / `Read:` / `Create:` line. Exit non-zero with no `Route:` or recovery under **Failures** → **Failure Path**; exit 80 → mapped MCP tool (**gh MCP fallback**); exit 81 → end turn, re-run block before any step **Route** is matched, its **Else** included. A flag still holding a literal `{PLACEHOLDER}` exits 2.
 - **Bounded correction:** **If** bkit prints effects = none and correctable = true (a guaranteed no-write rejection checked by the engine fill) → correct only the named error with `--correction-of=<rejected --operation>` and a fresh `--operation`. Allow at most two corrected retries per printed `scope`, with free replay of a counted operation. Resume the same sub-step only after `correction.verified`. **If** effects = uncertain → reconcile with the original `--operation` before correcting. A stricter command-specific route or limit wins.
 - **Deterministic bookkeeping:** Use the engine's validated execution context and artifact data for metadata, counts, paths and serialization. Agents supply substantive findings and judgments. Do not invent missing attribution or replace conflicting evidence with a guess.
 - **Recoverable execution errors:** Take each correction from verified evidence, and keep the correction budget across helper rewrites, tool switches and resume. Verify the required outputs before continuing; an unverified retry enters **Failure Path**.
diff --git a/.agents/plugins/bkit/skills/bkit-build/SKILL.md b/.agents/plugins/bkit/skills/bkit-build/SKILL.md
index 7d8b988ca..8993e10a2 100644
--- a/.agents/plugins/bkit/skills/bkit-build/SKILL.md
+++ b/.agents/plugins/bkit/skills/bkit-build/SKILL.md
@@ -37,7 +37,7 @@ description: "Build Feature — Autonomous implementation (Antigravity)"
   - Resume the interrupted sub-step after verification, without **Failure Path**.
 - **Recovery scope:** Repository code, bkit commands, test and gate failures keep their explicit recovery or failure routes.
 - **Placeholders:** Assert `{PLACEHOLDERS}` such as `{FID}`, `{YYYYMM}`, etc non-empty if required before making tool calls (`{ISSUE_ID}` may be empty). **Else** → **Failure Path**.
-- **Commands:** Blocks run `"{BKIT}" <noun> <verb> --flag=value`; `{BKIT}` = `bkit` printed by Step 1 `repo info`, until then `"$(dirname "$(git rev-parse --path-format=absolute --git-common-dir)")/node_modules/.bin/bkit"`. Stdout is `key: value` lines, nested keys indented under their parent (`a.b` = `b` under `a:`), lists of rows as tables: hold named keys under bare `UPPER_SNAKE` names, a `"quoted"` value without its quotes, and write a held name as `{VAR}` where it goes into a command or a `Context:` / `Read:` / `Create:` line. Exit non-zero with no `Route:` or recovery under **Failures** → **Failure Path**; exit 80 → mapped MCP tool (**gh MCP fallback**); exit 81 → end turn, re-run block. A flag still holding a literal `{PLACEHOLDER}` exits 2.
+- **Commands:** Blocks run `"{BKIT}" <noun> <verb> --flag=value`; `{BKIT}` = `bkit` printed by Step 1 `repo info`, until then `"$(dirname "$(git rev-parse --path-format=absolute --git-common-dir)")/node_modules/.bin/bkit"`. Stdout is `key: value` lines, nested keys indented under their parent (`a.b` = `b` under `a:`), lists of rows as tables: hold named keys under bare `UPPER_SNAKE` names, a `"quoted"` value without its quotes, and write a held name as `{VAR}` where it goes into a command or a `Context:` / `Read:` / `Create:` line. Exit non-zero with no `Route:` or recovery under **Failures** → **Failure Path**; exit 80 → mapped MCP tool (**gh MCP fallback**); exit 81 → end turn, re-run block before any step **Route** is matched, its **Else** included. A flag still holding a literal `{PLACEHOLDER}` exits 2.
 - **CI wait turn-loop:** **If** a `bkit runs dispatch` block exits 81 (runtime cannot wait) or 80 (`gh` unavailable) → resolve the poll in the agent turn loop. Pass `--invocation="{INVOCATION}"` on every run of the block. Each orchestrator turn run once `bkit runs wait --pr={PR_NUMBER} --once` (on exit 80 read the PR's checks via `pull_request_read` instead), then record what it saw with `bkit runs handoff --invocation="{INVOCATION}" --repo={OWNER_REPO} --pr={PR_NUMBER} --head=<printed head> --branch={BRANCH} --result=<none|pending|success|failure|provider-error> --polls=1`. Follow the printed `nextAction`: `poll-again` → end turn and repeat; `retrigger`, `reconcile-retrigger` or `verdict` → re-run the block. The engine derives the attempts, errors and re-trigger state from the persisted rows; never supply a counter.
 - **Bounded correction:** **If** bkit prints effects = none and correctable = true (a guaranteed no-write rejection checked by the engine fill) → correct only the named error with `--correction-of=<rejected --operation>` and a fresh `--operation`. Allow at most two corrected retries per printed `scope`, with free replay of a counted operation. Resume the same sub-step only after `correction.verified`. **If** effects = uncertain → reconcile with the original `--operation` before correcting. A stricter command-specific route or limit wins.
 - **Deterministic bookkeeping:** Use the engine's validated execution context and artifact data for metadata, counts, paths and serialization. Agents supply substantive findings and judgments. Do not invent missing attribution or replace conflicting evidence with a guess.
diff --git a/.agents/plugins/bkit/skills/bkit-debug/SKILL.md b/.agents/plugins/bkit/skills/bkit-debug/SKILL.md
index eb4f214f1..ff832f676 100644
--- a/.agents/plugins/bkit/skills/bkit-debug/SKILL.md
+++ b/.agents/plugins/bkit/skills/bkit-debug/SKILL.md
@@ -37,7 +37,7 @@ description: "Debug Feature — Autonomous diagnosis and remediation (Antigravit
   - Resume the interrupted sub-step after verification, without **Failure Path**.
 - **Recovery scope:** Repository code, bkit commands, test and gate failures keep their explicit recovery or failure routes.
 - **Placeholders:** Assert `{PLACEHOLDERS}` such as `{FID}`, `{YYYYMM}`, etc non-empty if required before making tool calls (`{ISSUE_ID}` may be empty). **Else** → **Failure Path**.
-- **Commands:** Blocks run `"{BKIT}" <noun> <verb> --flag=value`; `{BKIT}` = `bkit` printed by Step 1 `repo info`, until then `"$(dirname "$(git rev-parse --path-format=absolute --git-common-dir)")/node_modules/.bin/bkit"`. Stdout is `key: value` lines, nested keys indented under their parent (`a.b` = `b` under `a:`), lists of rows as tables: hold named keys under bare `UPPER_SNAKE` names, a `"quoted"` value without its quotes, and write a held name as `{VAR}` where it goes into a command or a `Context:` / `Read:` / `Create:` line. Exit non-zero with no `Route:` or recovery under **Failures** → **Failure Path**; exit 80 → mapped MCP tool (**gh MCP fallback**); exit 81 → end turn, re-run block. A flag still holding a literal `{PLACEHOLDER}` exits 2.
+- **Commands:** Blocks run `"{BKIT}" <noun> <verb> --flag=value`; `{BKIT}` = `bkit` printed by Step 1 `repo info`, until then `"$(dirname "$(git rev-parse --path-format=absolute --git-common-dir)")/node_modules/.bin/bkit"`. Stdout is `key: value` lines, nested keys indented under their parent (`a.b` = `b` under `a:`), lists of rows as tables: hold named keys under bare `UPPER_SNAKE` names, a `"quoted"` value without its quotes, and write a held name as `{VAR}` where it goes into a command or a `Context:` / `Read:` / `Create:` line. Exit non-zero with no `Route:` or recovery under **Failures** → **Failure Path**; exit 80 → mapped MCP tool (**gh MCP fallback**); exit 81 → end turn, re-run block before any step **Route** is matched, its **Else** included. A flag still holding a literal `{PLACEHOLDER}` exits 2.
 - **CI wait turn-loop:** **If** a `bkit runs dispatch` block exits 81 (runtime cannot wait) or 80 (`gh` unavailable) → resolve the poll in the agent turn loop. Pass `--invocation="{INVOCATION}"` on every run of the block. Each orchestrator turn run once `bkit runs wait --pr={PR_NUMBER} --once` (on exit 80 read the PR's checks via `pull_request_read` instead), then record what it saw with `bkit runs handoff --invocation="{INVOCATION}" --repo={OWNER_REPO} --pr={PR_NUMBER} --head=<printed head> --branch={BRANCH} --result=<none|pending|success|failure|provider-error> --polls=1`. Follow the printed `nextAction`: `poll-again` → end turn and repeat; `retrigger`, `reconcile-retrigger` or `verdict` → re-run the block. The engine derives the attempts, errors and re-trigger state from the persisted rows; never supply a counter.
 - **Bounded correction:** **If** bkit prints effects = none and correctable = true (a guaranteed no-write rejection checked by the engine fill) → correct only the named error with `--correction-of=<rejected --operation>` and a fresh `--operation`. Allow at most two corrected retries per printed `scope`, with free replay of a counted operation. Resume the same sub-step only after `correction.verified`. **If** effects = uncertain → reconcile with the original `--operation` before correcting. A stricter command-specific route or limit wins.
 - **Deterministic bookkeeping:** Use the engine's validated execution context and artifact data for metadata, counts, paths and serialization. Agents supply substantive findings and judgments. Do not invent missing attribution or replace conflicting evidence with a guess.
diff --git a/.agents/plugins/bkit/skills/bkit-design/SKILL.md b/.agents/plugins/bkit/skills/bkit-design/SKILL.md
index 05894e63f..ee738da2f 100644
--- a/.agents/plugins/bkit/skills/bkit-design/SKILL.md
+++ b/.agents/plugins/bkit/skills/bkit-design/SKILL.md
@@ -37,7 +37,7 @@ description: "Design Feature — Autonomous design phase (Antigravity)"
   - Resume the interrupted sub-step after verification, without **Failure Path**.
 - **Recovery scope:** Repository code, bkit commands, test and gate failures keep their explicit recovery or failure routes.
 - **Placeholders:** Assert `{PLACEHOLDERS}` such as `{FID}`, `{YYYYMM}`, etc non-empty if required before making tool calls (`{ISSUE_ID}` may be empty). **Else** → **Failure Path**.
-- **Commands:** Blocks run `"{BKIT}" <noun> <verb> --flag=value`; `{BKIT}` = `bkit` printed by Step 1 `repo info`, until then `"$(dirname "$(git rev-parse --path-format=absolute --git-common-dir)")/node_modules/.bin/bkit"`. Stdout is `key: value` lines, nested keys indented under their parent (`a.b` = `b` under `a:`), lists of rows as tables: hold named keys under bare `UPPER_SNAKE` names, a `"quoted"` value without its quotes, and write a held name as `{VAR}` where it goes into a command or a `Context:` / `Read:` / `Create:` line. Exit non-zero with no `Route:` or recovery under **Failures** → **Failure Path**; exit 80 → mapped MCP tool (**gh MCP fallback**); exit 81 → end turn, re-run block. A flag still holding a literal `{PLACEHOLDER}` exits 2.
+- **Commands:** Blocks run `"{BKIT}" <noun> <verb> --flag=value`; `{BKIT}` = `bkit` printed by Step 1 `repo info`, until then `"$(dirname "$(git rev-parse --path-format=absolute --git-common-dir)")/node_modules/.bin/bkit"`. Stdout is `key: value` lines, nested keys indented under their parent (`a.b` = `b` under `a:`), lists of rows as tables: hold named keys under bare `UPPER_SNAKE` names, a `"quoted"` value without its quotes, and write a held name as `{VAR}` where it goes into a command or a `Context:` / `Read:` / `Create:` line. Exit non-zero with no `Route:` or recovery under **Failures** → **Failure Path**; exit 80 → mapped MCP tool (**gh MCP fallback**); exit 81 → end turn, re-run block before any step **Route** is matched, its **Else** included. A flag still holding a literal `{PLACEHOLDER}` exits 2.
 - **Bounded correction:** **If** bkit prints effects = none and correctable = true (a guaranteed no-write rejection checked by the engine fill) → correct only the named error with `--correction-of=<rejected --operation>` and a fresh `--operation`. Allow at most two corrected retries per printed `scope`, with free replay of a counted operation. Resume the same sub-step only after `correction.verified`. **If** effects = uncertain → reconcile with the original `--operation` before correcting. A stricter command-specific route or limit wins.
 - **Deterministic bookkeeping:** Use the engine's validated execution context and artifact data for metadata, counts, paths and serialization. Agents supply substantive findings and judgments. Do not invent missing attribution or replace conflicting evidence with a guess.
 - **Recoverable execution errors:** Take each correction from verified evidence, and keep the correction budget across helper rewrites, tool switches and resume. Verify the required outputs before continuing; an unverified retry enters **Failure Path**.
diff --git a/.agents/plugins/bkit/skills/bkit-plan/SKILL.md b/.agents/plugins/bkit/skills/bkit-plan/SKILL.md
index a4bfe4d7f..aa33e63ca 100644
--- a/.agents/plugins/bkit/skills/bkit-plan/SKILL.md
+++ b/.agents/plugins/bkit/skills/bkit-plan/SKILL.md
@@ -37,7 +37,7 @@ description: "Plan Feature — Autonomous plan generation (Antigravity)"
   - Resume the interrupted sub-step after verification, without **Failure Path**.
 - **Recovery scope:** Repository code, bkit commands, test and gate failures keep their explicit recovery or failure routes.
 - **Placeholders:** Assert `{PLACEHOLDERS}` such as `{FID}`, `{YYYYMM}`, `{PARENT_FID}`, `{PARENT_YYYYMM}`, etc non-empty if required before making tool calls (`{ISSUE_ID}` may be empty). **Else** → **Failure Path**.
-- **Commands:** Blocks run `"{BKIT}" <noun> <verb> --flag=value`; `{BKIT}` = `bkit` printed by Step 1 `repo info`, until then `"$(dirname "$(git rev-parse --path-format=absolute --git-common-dir)")/node_modules/.bin/bkit"`. Stdout is `key: value` lines, nested keys indented under their parent (`a.b` = `b` under `a:`), lists of rows as tables: hold named keys under bare `UPPER_SNAKE` names, a `"quoted"` value without its quotes, and write a held name as `{VAR}` where it goes into a command or a `Context:` / `Read:` / `Create:` line. Exit non-zero with no `Route:` or recovery under **Failures** → **Failure Path**; exit 80 → mapped MCP tool (**gh MCP fallback**); exit 81 → end turn, re-run block. A flag still holding a literal `{PLACEHOLDER}` exits 2.
+- **Commands:** Blocks run `"{BKIT}" <noun> <verb> --flag=value`; `{BKIT}` = `bkit` printed by Step 1 `repo info`, until then `"$(dirname "$(git rev-parse --path-format=absolute --git-common-dir)")/node_modules/.bin/bkit"`. Stdout is `key: value` lines, nested keys indented under their parent (`a.b` = `b` under `a:`), lists of rows as tables: hold named keys under bare `UPPER_SNAKE` names, a `"quoted"` value without its quotes, and write a held name as `{VAR}` where it goes into a command or a `Context:` / `Read:` / `Create:` line. Exit non-zero with no `Route:` or recovery under **Failures** → **Failure Path**; exit 80 → mapped MCP tool (**gh MCP fallback**); exit 81 → end turn, re-run block before any step **Route** is matched, its **Else** included. A flag still holding a literal `{PLACEHOLDER}` exits 2.
 - **Bounded correction:** **If** bkit prints effects = none and correctable = true (a guaranteed no-write rejection checked by the engine fill) → correct only the named error with `--correction-of=<rejected --operation>` and a fresh `--operation`. Allow at most two corrected retries per printed `scope`, with free replay of a counted operation. Resume the same sub-step only after `correction.verified`. **If** effects = uncertain → reconcile with the original `--operation` before correcting. A stricter command-specific route or limit wins.
 - **Deterministic bookkeeping:** Use the engine's validated execution context and artifact data for metadata, counts, paths and serialization. Agents supply substantive findings and judgments. Do not invent missing attribution or replace conflicting evidence with a guess.
 - **Recoverable execution errors:** Take each correction from verified evidence, and keep the correction budget across helper rewrites, tool switches and resume. Verify the required outputs before continuing; an unverified retry enters **Failure Path**.
diff --git a/.agents/plugins/bkit/skills/bkit-ship/SKILL.md b/.agents/plugins/bkit/skills/bkit-ship/SKILL.md
index 86a11f65c..88101dc2d 100644
--- a/.agents/plugins/bkit/skills/bkit-ship/SKILL.md
+++ b/.agents/plugins/bkit/skills/bkit-ship/SKILL.md
@@ -37,7 +37,7 @@ description: "Ship Feature — Autonomous merge and archive (Antigravity)"
   - Resume the interrupted sub-step after verification, without **Failure Path**.
 - **Recovery scope:** Repository code, bkit commands, test and gate failures keep their explicit recovery or failure routes.
 - **Placeholders:** Assert `{PLACEHOLDERS}` such as `{FID}`, `{YYYYMM}`, etc non-empty if required before making tool calls (`{ISSUE_ID}` may be empty). **Else** → **Failure Path**.
-- **Commands:** Blocks run `"{BKIT}" <noun> <verb> --flag=value`; `{BKIT}` = `bkit` printed by Step 1 `repo info`, until then `"$(dirname "$(git rev-parse --path-format=absolute --git-common-dir)")/node_modules/.bin/bkit"`. Stdout is `key: value` lines, nested keys indented under their parent (`a.b` = `b` under `a:`), lists of rows as tables: hold named keys under bare `UPPER_SNAKE` names, a `"quoted"` value without its quotes, and write a held name as `{VAR}` where it goes into a command or a `Context:` / `Read:` / `Create:` line. Exit non-zero with no `Route:` or recovery under **Failures** → **Failure Path**; exit 80 → mapped MCP tool (**gh MCP fallback**); exit 81 → end turn, re-run block. A flag still holding a literal `{PLACEHOLDER}` exits 2.
+- **Commands:** Blocks run `"{BKIT}" <noun> <verb> --flag=value`; `{BKIT}` = `bkit` printed by Step 1 `repo info`, until then `"$(dirname "$(git rev-parse --path-format=absolute --git-common-dir)")/node_modules/.bin/bkit"`. Stdout is `key: value` lines, nested keys indented under their parent (`a.b` = `b` under `a:`), lists of rows as tables: hold named keys under bare `UPPER_SNAKE` names, a `"quoted"` value without its quotes, and write a held name as `{VAR}` where it goes into a command or a `Context:` / `Read:` / `Create:` line. Exit non-zero with no `Route:` or recovery under **Failures** → **Failure Path**; exit 80 → mapped MCP tool (**gh MCP fallback**); exit 81 → end turn, re-run block before any step **Route** is matched, its **Else** included. A flag still holding a literal `{PLACEHOLDER}` exits 2.
 - **Bounded correction:** **If** bkit prints effects = none and correctable = true (a guaranteed no-write rejection checked by the engine fill) → correct only the named error with `--correction-of=<rejected --operation>` and a fresh `--operation`. Allow at most two corrected retries per printed `scope`, with free replay of a counted operation. Resume the same sub-step only after `correction.verified`. **If** effects = uncertain → reconcile with the original `--operation` before correcting. A stricter command-specific route or limit wins.
 - **Deterministic bookkeeping:** Use the engine's validated execution context and artifact data for metadata, counts, paths and serialization. Agents supply substantive findings and judgments. Do not invent missing attribution or replace conflicting evidence with a guess.
 - **Recoverable execution errors:** Take each correction from verified evidence, and keep the correction budget across helper rewrites, tool switches and resume. Verify the required outputs before continuing; an unverified retry enters **Failure Path**.
diff --git a/.agents/skills/bkit-auto/SKILL.md b/.agents/skills/bkit-auto/SKILL.md
index ea057c9bf..03968dedc 100644
--- a/.agents/skills/bkit-auto/SKILL.md
+++ b/.agents/skills/bkit-auto/SKILL.md
@@ -37,7 +37,7 @@ description: "Auto — Phase-routed dispatch of any bkit phase (Codex)"
   - Resume the interrupted sub-step after verification, without **Failure Path**.
 - **Recovery scope:** Repository code, bkit commands, test and gate failures keep their explicit recovery or failure routes.
 - **Placeholders:** Assert `{PLACEHOLDERS}` such as `{PHASE}`, `{ARG}`, `{FID}`, `{ISSUE_ID}`, `{OWNER_REPO}`, `{OWNER}`, `{REPO}`, `{BRANCH}`, `{PR_NUMBER}`, etc non-empty if required before making tool calls (`{ISSUE_ID}` only when tracker wired — empty under `none`). **Else** → **Failure Path**.
-- **Commands:** Blocks run `"{BKIT}" <noun> <verb> --flag=value`; `{BKIT}` = `bkit` printed by Step 1 `repo info`, until then `"$(dirname "$(git rev-parse --path-format=absolute --git-common-dir)")/node_modules/.bin/bkit"`. Stdout is `key: value` lines, nested keys indented under their parent (`a.b` = `b` under `a:`), lists of rows as tables: hold named keys under bare `UPPER_SNAKE` names, a `"quoted"` value without its quotes, and write a held name as `{VAR}` where it goes into a command or a `Context:` / `Read:` / `Create:` line. Exit non-zero with no `Route:` or recovery under **Failures** → **Failure Path**; exit 81 → end turn, re-run block. A flag still holding a literal `{PLACEHOLDER}` exits 2.
+- **Commands:** Blocks run `"{BKIT}" <noun> <verb> --flag=value`; `{BKIT}` = `bkit` printed by Step 1 `repo info`, until then `"$(dirname "$(git rev-parse --path-format=absolute --git-common-dir)")/node_modules/.bin/bkit"`. Stdout is `key: value` lines, nested keys indented under their parent (`a.b` = `b` under `a:`), lists of rows as tables: hold named keys under bare `UPPER_SNAKE` names, a `"quoted"` value without its quotes, and write a held name as `{VAR}` where it goes into a command or a `Context:` / `Read:` / `Create:` line. Exit non-zero with no `Route:` or recovery under **Failures** → **Failure Path**; exit 80 → mapped MCP tool (**gh MCP fallback**); exit 81 → end turn, re-run block before any step **Route** is matched, its **Else** included. A flag still holding a literal `{PLACEHOLDER}` exits 2.
 - **Bounded correction:** **If** bkit prints effects = none and correctable = true (a guaranteed no-write rejection checked by the engine fill) → correct only the named error with `--correction-of=<rejected --operation>` and a fresh `--operation`. Allow at most two corrected retries per printed `scope`, with free replay of a counted operation. Resume the same sub-step only after `correction.verified`. **If** effects = uncertain → reconcile with the original `--operation` before correcting. A stricter command-specific route or limit wins.
 - **Deterministic bookkeeping:** Use the engine's validated execution context and artifact data for metadata, counts, paths and serialization. Agents supply substantive findings and judgments. Do not invent missing attribution or replace conflicting evidence with a guess.
 - **Recoverable execution errors:** Take each correction from verified evidence, and keep the correction budget across helper rewrites, tool switches and resume. Verify the required outputs before continuing; an unverified retry enters **Failure Path**.
diff --git a/.agents/skills/bkit-build/SKILL.md b/.agents/skills/bkit-build/SKILL.md
index 6ebd33f39..cc2bec868 100644
--- a/.agents/skills/bkit-build/SKILL.md
+++ b/.agents/skills/bkit-build/SKILL.md
@@ -38,7 +38,7 @@ description: "Build Feature — Autonomous implementation (Codex)"
   - Resume the interrupted sub-step after verification, without **Failure Path**.
 - **Recovery scope:** Repository code, bkit commands, test and gate failures keep their explicit recovery or failure routes.
 - **Placeholders:** Assert `{PLACEHOLDERS}` such as `{FID}`, `{YYYYMM}`, etc non-empty if required before making tool calls (`{ISSUE_ID}` may be empty). **Else** → **Failure Path**.
-- **Commands:** Blocks run `"{BKIT}" <noun> <verb> --flag=value`; `{BKIT}` = `bkit` printed by Step 1 `repo info`, until then `"$(dirname "$(git rev-parse --path-format=absolute --git-common-dir)")/node_modules/.bin/bkit"`. Stdout is `key: value` lines, nested keys indented under their parent (`a.b` = `b` under `a:`), lists of rows as tables: hold named keys under bare `UPPER_SNAKE` names, a `"quoted"` value without its quotes, and write a held name as `{VAR}` where it goes into a command or a `Context:` / `Read:` / `Create:` line. Exit non-zero with no `Route:` or recovery under **Failures** → **Failure Path**; exit 80 → mapped MCP tool (**gh MCP fallback**); exit 81 → end turn, re-run block. A flag still holding a literal `{PLACEHOLDER}` exits 2.
+- **Commands:** Blocks run `"{BKIT}" <noun> <verb> --flag=value`; `{BKIT}` = `bkit` printed by Step 1 `repo info`, until then `"$(dirname "$(git rev-parse --path-format=absolute --git-common-dir)")/node_modules/.bin/bkit"`. Stdout is `key: value` lines, nested keys indented under their parent (`a.b` = `b` under `a:`), lists of rows as tables: hold named keys under bare `UPPER_SNAKE` names, a `"quoted"` value without its quotes, and write a held name as `{VAR}` where it goes into a command or a `Context:` / `Read:` / `Create:` line. Exit non-zero with no `Route:` or recovery under **Failures** → **Failure Path**; exit 80 → mapped MCP tool (**gh MCP fallback**); exit 81 → end turn, re-run block before any step **Route** is matched, its **Else** included. A flag still holding a literal `{PLACEHOLDER}` exits 2.
 - **CI wait turn-loop:** **If** a `bkit runs dispatch` block exits 81 (runtime cannot wait) or 80 (`gh` unavailable) → resolve the poll in the agent turn loop. Pass `--invocation="{INVOCATION}"` on every run of the block. Each orchestrator turn run once `bkit runs wait --pr={PR_NUMBER} --once` (on exit 80 read the PR's checks via `pull_request_read` instead), then record what it saw with `bkit runs handoff --invocation="{INVOCATION}" --repo={OWNER_REPO} --pr={PR_NUMBER} --head=<printed head> --branch={BRANCH} --result=<none|pending|success|failure|provider-error> --polls=1`. Follow the printed `nextAction`: `poll-again` → end turn and repeat; `retrigger`, `reconcile-retrigger` or `verdict` → re-run the block. The engine derives the attempts, errors and re-trigger state from the persisted rows; never supply a counter.
 - **Bounded correction:** **If** bkit prints effects = none and correctable = true (a guaranteed no-write rejection checked by the engine fill) → correct only the named error with `--correction-of=<rejected --operation>` and a fresh `--operation`. Allow at most two corrected retries per printed `scope`, with free replay of a counted operation. Resume the same sub-step only after `correction.verified`. **If** effects = uncertain → reconcile with the original `--operation` before correcting. A stricter command-specific route or limit wins.
 - **Deterministic bookkeeping:** Use the engine's validated execution context and artifact data for metadata, counts, paths and serialization. Agents supply substantive findings and judgments. Do not invent missing attribution or replace conflicting evidence with a guess.
diff --git a/.agents/skills/bkit-debug/SKILL.md b/.agents/skills/bkit-debug/SKILL.md
index 519a56a30..9fa88800b 100644
--- a/.agents/skills/bkit-debug/SKILL.md
+++ b/.agents/skills/bkit-debug/SKILL.md
@@ -38,7 +38,7 @@ description: "Debug Feature — Autonomous diagnosis and remediation (Codex)"
   - Resume the interrupted sub-step after verification, without **Failure Path**.
 - **Recovery scope:** Repository code, bkit commands, test and gate failures keep their explicit recovery or failure routes.
 - **Placeholders:** Assert `{PLACEHOLDERS}` such as `{FID}`, `{YYYYMM}`, etc non-empty if required before making tool calls (`{ISSUE_ID}` may be empty). **Else** → **Failure Path**.
-- **Commands:** Blocks run `"{BKIT}" <noun> <verb> --flag=value`; `{BKIT}` = `bkit` printed by Step 1 `repo info`, until then `"$(dirname "$(git rev-parse --path-format=absolute --git-common-dir)")/node_modules/.bin/bkit"`. Stdout is `key: value` lines, nested keys indented under their parent (`a.b` = `b` under `a:`), lists of rows as tables: hold named keys under bare `UPPER_SNAKE` names, a `"quoted"` value without its quotes, and write a held name as `{VAR}` where it goes into a command or a `Context:` / `Read:` / `Create:` line. Exit non-zero with no `Route:` or recovery under **Failures** → **Failure Path**; exit 80 → mapped MCP tool (**gh MCP fallback**); exit 81 → end turn, re-run block. A flag still holding a literal `{PLACEHOLDER}` exits 2.
+- **Commands:** Blocks run `"{BKIT}" <noun> <verb> --flag=value`; `{BKIT}` = `bkit` printed by Step 1 `repo info`, until then `"$(dirname "$(git rev-parse --path-format=absolute --git-common-dir)")/node_modules/.bin/bkit"`. Stdout is `key: value` lines, nested keys indented under their parent (`a.b` = `b` under `a:`), lists of rows as tables: hold named keys under bare `UPPER_SNAKE` names, a `"quoted"` value without its quotes, and write a held name as `{VAR}` where it goes into a command or a `Context:` / `Read:` / `Create:` line. Exit non-zero with no `Route:` or recovery under **Failures** → **Failure Path**; exit 80 → mapped MCP tool (**gh MCP fallback**); exit 81 → end turn, re-run block before any step **Route** is matched, its **Else** included. A flag still holding a literal `{PLACEHOLDER}` exits 2.
 - **CI wait turn-loop:** **If** a `bkit runs dispatch` block exits 81 (runtime cannot wait) or 80 (`gh` unavailable) → resolve the poll in the agent turn loop. Pass `--invocation="{INVOCATION}"` on every run of the block. Each orchestrator turn run once `bkit runs wait --pr={PR_NUMBER} --once` (on exit 80 read the PR's checks via `pull_request_read` instead), then record what it saw with `bkit runs handoff --invocation="{INVOCATION}" --repo={OWNER_REPO} --pr={PR_NUMBER} --head=<printed head> --branch={BRANCH} --result=<none|pending|success|failure|provider-error> --polls=1`. Follow the printed `nextAction`: `poll-again` → end turn and repeat; `retrigger`, `reconcile-retrigger` or `verdict` → re-run the block. The engine derives the attempts, errors and re-trigger state from the persisted rows; never supply a counter.
 - **Bounded correction:** **If** bkit prints effects = none and correctable = true (a guaranteed no-write rejection checked by the engine fill) → correct only the named error with `--correction-of=<rejected --operation>` and a fresh `--operation`. Allow at most two corrected retries per printed `scope`, with free replay of a counted operation. Resume the same sub-step only after `correction.verified`. **If** effects = uncertain → reconcile with the original `--operation` before correcting. A stricter command-specific route or limit wins.
 - **Deterministic bookkeeping:** Use the engine's validated execution context and artifact data for metadata, counts, paths and serialization. Agents supply substantive findings and judgments. Do not invent missing attribution or replace conflicting evidence with a guess.
diff --git a/.agents/skills/bkit-design/SKILL.md b/.agents/skills/bkit-design/SKILL.md
index e13509a99..ad07065a4 100644
--- a/.agents/skills/bkit-design/SKILL.md
+++ b/.agents/skills/bkit-design/SKILL.md
@@ -38,7 +38,7 @@ description: "Design Feature — Autonomous design phase (Codex)"
   - Resume the interrupted sub-step after verification, without **Failure Path**.
 - **Recovery scope:** Repository code, bkit commands, test and gate failures keep their explicit recovery or failure routes.
 - **Placeholders:** Assert `{PLACEHOLDERS}` such as `{FID}`, `{YYYYMM}`, etc non-empty if required before making tool calls (`{ISSUE_ID}` may be empty). **Else** → **Failure Path**.
-- **Commands:** Blocks run `"{BKIT}" <noun> <verb> --flag=value`; `{BKIT}` = `bkit` printed by Step 1 `repo info`, until then `"$(dirname "$(git rev-parse --path-format=absolute --git-common-dir)")/node_modules/.bin/bkit"`. Stdout is `key: value` lines, nested keys indented under their parent (`a.b` = `b` under `a:`), lists of rows as tables: hold named keys under bare `UPPER_SNAKE` names, a `"quoted"` value without its quotes, and write a held name as `{VAR}` where it goes into a command or a `Context:` / `Read:` / `Create:` line. Exit non-zero with no `Route:` or recovery under **Failures** → **Failure Path**; exit 80 → mapped MCP tool (**gh MCP fallback**); exit 81 → end turn, re-run block. A flag still holding a literal `{PLACEHOLDER}` exits 2.
+- **Commands:** Blocks run `"{BKIT}" <noun> <verb> --flag=value`; `{BKIT}` = `bkit` printed by Step 1 `repo info`, until then `"$(dirname "$(git rev-parse --path-format=absolute --git-common-dir)")/node_modules/.bin/bkit"`. Stdout is `key: value` lines, nested keys indented under their parent (`a.b` = `b` under `a:`), lists of rows as tables: hold named keys under bare `UPPER_SNAKE` names, a `"quoted"` value without its quotes, and write a held name as `{VAR}` where it goes into a command or a `Context:` / `Read:` / `Create:` line. Exit non-zero with no `Route:` or recovery under **Failures** → **Failure Path**; exit 80 → mapped MCP tool (**gh MCP fallback**); exit 81 → end turn, re-run block before any step **Route** is matched, its **Else** included. A flag still holding a literal `{PLACEHOLDER}` exits 2.
 - **Bounded correction:** **If** bkit prints effects = none and correctable = true (a guaranteed no-write rejection checked by the engine fill) → correct only the named error with `--correction-of=<rejected --operation>` and a fresh `--operation`. Allow at most two corrected retries per printed `scope`, with free replay of a counted operation. Resume the same sub-step only after `correction.verified`. **If** effects = uncertain → reconcile with the original `--operation` before correcting. A stricter command-specific route or limit wins.
 - **Deterministic bookkeeping:** Use the engine's validated execution context and artifact data for metadata, counts, paths and serialization. Agents supply substantive findings and judgments. Do not invent missing attribution or replace conflicting evidence with a guess.
 - **Recoverable execution errors:** Take each correction from verified evidence, and keep the correction budget across helper rewrites, tool switches and resume. Verify the required outputs before continuing; an unverified retry enters **Failure Path**.
diff --git a/.agents/skills/bkit-plan/SKILL.md b/.agents/skills/bkit-plan/SKILL.md
index c8949c8c0..075db268b 100644
--- a/.agents/skills/bkit-plan/SKILL.md
+++ b/.agents/skills/bkit-plan/SKILL.md
@@ -38,7 +38,7 @@ description: "Plan Feature — Autonomous plan generation (Codex)"
   - Resume the interrupted sub-step after verification, without **Failure Path**.
 - **Recovery scope:** Repository code, bkit commands, test and gate failures keep their explicit recovery or failure routes.
 - **Placeholders:** Assert `{PLACEHOLDERS}` such as `{FID}`, `{YYYYMM}`, `{PARENT_FID}`, `{PARENT_YYYYMM}`, etc non-empty if required before making tool calls (`{ISSUE_ID}` may be empty). **Else** → **Failure Path**.
-- **Commands:** Blocks run `"{BKIT}" <noun> <verb> --flag=value`; `{BKIT}` = `bkit` printed by Step 1 `repo info`, until then `"$(dirname "$(git rev-parse --path-format=absolute --git-common-dir)")/node_modules/.bin/bkit"`. Stdout is `key: value` lines, nested keys indented under their parent (`a.b` = `b` under `a:`), lists of rows as tables: hold named keys under bare `UPPER_SNAKE` names, a `"quoted"` value without its quotes, and write a held name as `{VAR}` where it goes into a command or a `Context:` / `Read:` / `Create:` line. Exit non-zero with no `Route:` or recovery under **Failures** → **Failure Path**; exit 80 → mapped MCP tool (**gh MCP fallback**); exit 81 → end turn, re-run block. A flag still holding a literal `{PLACEHOLDER}` exits 2.
+- **Commands:** Blocks run `"{BKIT}" <noun> <verb> --flag=value`; `{BKIT}` = `bkit` printed by Step 1 `repo info`, until then `"$(dirname "$(git rev-parse --path-format=absolute --git-common-dir)")/node_modules/.bin/bkit"`. Stdout is `key: value` lines, nested keys indented under their parent (`a.b` = `b` under `a:`), lists of rows as tables: hold named keys under bare `UPPER_SNAKE` names, a `"quoted"` value without its quotes, and write a held name as `{VAR}` where it goes into a command or a `Context:` / `Read:` / `Create:` line. Exit non-zero with no `Route:` or recovery under **Failures** → **Failure Path**; exit 80 → mapped MCP tool (**gh MCP fallback**); exit 81 → end turn, re-run block before any step **Route** is matched, its **Else** included. A flag still holding a literal `{PLACEHOLDER}` exits 2.
 - **Bounded correction:** **If** bkit prints effects = none and correctable = true (a guaranteed no-write rejection checked by the engine fill) → correct only the named error with `--correction-of=<rejected --operation>` and a fresh `--operation`. Allow at most two corrected retries per printed `scope`, with free replay of a counted operation. Resume the same sub-step only after `correction.verified`. **If** effects = uncertain → reconcile with the original `--operation` before correcting. A stricter command-specific route or limit wins.
 - **Deterministic bookkeeping:** Use the engine's validated execution context and artifact data for metadata, counts, paths and serialization. Agents supply substantive findings and judgments. Do not invent missing attribution or replace conflicting evidence with a guess.
 - **Recoverable execution errors:** Take each correction from verified evidence, and keep the correction budget across helper rewrites, tool switches and resume. Verify the required outputs before continuing; an unverified retry enters **Failure Path**.
diff --git a/.agents/skills/bkit-ship/SKILL.md b/.agents/skills/bkit-ship/SKILL.md
index a39d01c2a..cb9e43d53 100644
--- a/.agents/skills/bkit-ship/SKILL.md
+++ b/.agents/skills/bkit-ship/SKILL.md
@@ -38,7 +38,7 @@ description: "Ship Feature — Autonomous merge and archive (Codex)"
   - Resume the interrupted sub-step after verification, without **Failure Path**.
 - **Recovery scope:** Repository code, bkit commands, test and gate failures keep their explicit recovery or failure routes.
 - **Placeholders:** Assert `{PLACEHOLDERS}` such as `{FID}`, `{YYYYMM}`, etc non-empty if required before making tool calls (`{ISSUE_ID}` may be empty). **Else** → **Failure Path**.
-- **Commands:** Blocks run `"{BKIT}" <noun> <verb> --flag=value`; `{BKIT}` = `bkit` printed by Step 1 `repo info`, until then `"$(dirname "$(git rev-parse --path-format=absolute --git-common-dir)")/node_modules/.bin/bkit"`. Stdout is `key: value` lines, nested keys indented under their parent (`a.b` = `b` under `a:`), lists of rows as tables: hold named keys under bare `UPPER_SNAKE` names, a `"quoted"` value without its quotes, and write a held name as `{VAR}` where it goes into a command or a `Context:` / `Read:` / `Create:` line. Exit non-zero with no `Route:` or recovery under **Failures** → **Failure Path**; exit 80 → mapped MCP tool (**gh MCP fallback**); exit 81 → end turn, re-run block. A flag still holding a literal `{PLACEHOLDER}` exits 2.
+- **Commands:** Blocks run `"{BKIT}" <noun> <verb> --flag=value`; `{BKIT}` = `bkit` printed by Step 1 `repo info`, until then `"$(dirname "$(git rev-parse --path-format=absolute --git-common-dir)")/node_modules/.bin/bkit"`. Stdout is `key: value` lines, nested keys indented under their parent (`a.b` = `b` under `a:`), lists of rows as tables: hold named keys under bare `UPPER_SNAKE` names, a `"quoted"` value without its quotes, and write a held name as `{VAR}` where it goes into a command or a `Context:` / `Read:` / `Create:` line. Exit non-zero with no `Route:` or recovery under **Failures** → **Failure Path**; exit 80 → mapped MCP tool (**gh MCP fallback**); exit 81 → end turn, re-run block before any step **Route** is matched, its **Else** included. A flag still holding a literal `{PLACEHOLDER}` exits 2.
 - **Bounded correction:** **If** bkit prints effects = none and correctable = true (a guaranteed no-write rejection checked by the engine fill) → correct only the named error with `--correction-of=<rejected --operation>` and a fresh `--operation`. Allow at most two corrected retries per printed `scope`, with free replay of a counted operation. Resume the same sub-step only after `correction.verified`. **If** effects = uncertain → reconcile with the original `--operation` before correcting. A stricter command-specific route or limit wins.
 - **Deterministic bookkeeping:** Use the engine's validated execution context and artifact data for metadata, counts, paths and serialization. Agents supply substantive findings and judgments. Do not invent missing attribution or replace conflicting evidence with a guess.
 - **Recoverable execution errors:** Take each correction from verified evidence, and keep the correction budget across helper rewrites, tool switches and resume. Verify the required outputs before continuing; an unverified retry enters **Failure Path**.
diff --git a/.bkit/core/engine/audits/workflows/local-gate-audit.test.ts b/.bkit/core/engine/audits/workflows/local-gate-audit.test.ts
index 9b78ece04..73e69ff7a 100644
--- a/.bkit/core/engine/audits/workflows/local-gate-audit.test.ts
+++ b/.bkit/core/engine/audits/workflows/local-gate-audit.test.ts
@@ -51,6 +51,22 @@ it("bkit-build.md states the exit 81 end-turn re-run rule once in Commands and r
   expect(catalog).toContain("tests green");
 });
 
+it("bkit-build.md exit 81 re-run outranks every step route Else", () => {
+  const text = fs.readFileSync(path.join(WORKFLOWS_DIR, "bkit-build.md"), "utf8");
+  const commands = text.split("\n").find((line) => line.startsWith("- **Commands:**"));
+  expect(commands, "header Commands bullet").toBeDefined();
+  const rule = commands!.slice(commands!.indexOf("exit 81"));
+  expect(rule).toMatch(/end turn[^\n]*re-run/);
+  expect(rule).toMatch(/(?:before|outranks?|precedes?|ahead of|takes precedence)[^\n]*Route/i);
+  expect(rule).toMatch(/Else/);
+  const sites = commandRoutes(text, /tests (?:run|red|green)\b|branches push\b/);
+  const withElse = sites.filter(({ route }) => /\*\*Else\*\* → \*\*Failure Path\*\*/.test(route));
+  expect(withElse).toHaveLength(9);
+  for (const { route } of withElse) {
+    expect(route).not.toMatch(/exit 81[^\n]*end turn[^\n]*re-run/);
+  }
+});
+
 it("loops next supplies the bkit-resolved Group gate and Holistic gate commands that Step 9 passes to gaps-remediate", async () => {
   for (const [loop, step, base] of [
     ["verify", "build-group-gate-1", "group"],
diff --git a/.bkit/core/engine/commands/workflow/decisions.ts b/.bkit/core/engine/commands/workflow/decisions.ts
index 587b9cd4d..40622c0b6 100644
--- a/.bkit/core/engine/commands/workflow/decisions.ts
+++ b/.bkit/core/engine/commands/workflow/decisions.ts
@@ -409,6 +409,42 @@ const answerRow = (
   extra: Record<string, unknown> = {},
 ) => appendRow(file, cwd, { type: "decision-answer", q, answer, by, ...extra });
 
+/**
+ * The gate re-run an earlier `--by=rerun` answer already started: the pause's only answer since its
+ * last `decision-counts` row is the engine's `rerun` Q1 and no `build-decision` row names the file.
+ */
+function interruptedGateRerun(file: string): ReturnType<typeof gateRerunAtCounts> | null {
+  const statusFile = path.join(path.dirname(file), "status.jsonl");
+  const text = readIf(statusFile);
+  if (text === null) return null;
+  const parsed = parseStatusLines(text, statusFile);
+  if ("line" in parsed) return null;
+  const start = parsed.rows
+    .map((r) => r.type === "workflow-started" && r.workflow === "build")
+    .lastIndexOf(true);
+  const active = parsed.rows.slice(start + 1);
+  const sameFile = (r: Record<string, unknown>) =>
+    typeof r.file === "string" &&
+    path.resolve(path.dirname(statusFile), path.basename(r.file)) === path.resolve(file);
+  const counts = active.filter((r) => r.type === "decision-counts" && sameFile(r)).at(-1);
+  if (counts === undefined) return null;
+  const answers = active
+    .slice(active.indexOf(counts) + 1)
+    .filter((r) => r.type === "decision-answer" && sameFile(r));
+  const [only] = answers;
+  if (answers.length !== 1 || only.by !== "rerun" || only.q !== 1) return null;
+  const named = active.some(
+    (r) =>
+      r.type === "step-done" &&
+      r.step === "build-decision" &&
+      Array.isArray(r.artifacts) &&
+      r.artifacts.some((a) => typeof a === "string" && path.basename(a) === path.basename(file)),
+  );
+  if (named) return null;
+  const at = gateRerunAtCounts(readIf, file);
+  return at.gateRerun && at.rerunFrom !== null ? at : null;
+}
+
 /** `--by=rerun`: answers the loop question `Try again` of an open red-gate pause; a usage error when the pause does not qualify. */
 function answerRerun(file: string, cwd: string): void {
   const name = path.basename(file);
@@ -1807,30 +1843,32 @@ export const decisionsCommand: CommandSpec = {
             readIf,
             file,
           );
-          if (!g.gateRerun || g.rerunFrom === null)
+          const interrupted = g.gateRerun ? null : interruptedGateRerun(file);
+          if ((!g.gateRerun || g.rerunFrom === null) && interrupted === null)
             throw new CommandError(
               EXIT.USAGE,
               `${path.basename(file)} is not an open pause that only asks to retry a red gate`,
             );
           if (onVerifyOrHolistic && live === null) return recover();
-          answerRerun(file, ctx.cwd);
-          const target = resolveDecisionTarget("build", g.rerunFrom, undefined, { openTakeover })!;
+          if (interrupted === null) answerRerun(file, ctx.cwd);
+          const rerunFrom = (interrupted ?? g).rerunFrom!;
+          const target = resolveDecisionTarget("build", rerunFrom, undefined, { openTakeover })!;
           ctx.emit({
             ...base,
-            route: g.rerunFrom,
-            record: g.rerunFrom,
+            route: rerunFrom,
+            record: rerunFrom,
             step: target,
             number: stepAt(target).number,
             subStep:
               target === "build-plan-tasks"
                 ? 1
-                : g.rerunFrom === "verify"
+                : rerunFrom === "verify"
                   ? 7
-                  : g.rerunFrom === "holistic"
+                  : rerunFrom === "holistic"
                     ? 4
                     : 1,
             gateRerun: true,
-            rerunFrom: g.rerunFrom,
+            rerunFrom: rerunFrom,
             recovery: false,
           });
           return EXIT.OK;
diff --git a/.bkit/core/engine/commands/workflow/status.test.ts b/.bkit/core/engine/commands/workflow/status.test.ts
index ef66ff638..f2420b3c9 100644
--- a/.bkit/core/engine/commands/workflow/status.test.ts
+++ b/.bkit/core/engine/commands/workflow/status.test.ts
@@ -112,6 +112,61 @@ it("status resume reruns the gate after a lone rerun answer before build-decisio
   }
 });
 
+it("decisions route --rerun repeated after an interrupted gate rerun routes to the gate without a second answer", async () => {
+  const cases = [
+    { from: "verify", step: "build-plan-verify", subStep: 7 },
+    { from: "holistic", step: "build-plan-verify-holistic", subStep: 4 },
+  ];
+  for (const { from, step, subStep } of cases) {
+    const f = loopFixture();
+    dirs.push(f.root);
+    f.check(from, "PASS", 0);
+    f.gate(from, "FAIL");
+    const decision = f.report("build-decision-1-1.md", recoveryPause(from));
+    f.row("decision-counts", {
+      file: decision,
+      sourceChanged: false,
+      gate: "FAIL",
+      loop: {
+        title: "Verify",
+        options: ["Try again", "Stop"],
+        recommended: "Try again",
+        reason: "step 3: progress",
+      },
+    });
+    f.git("add", ".");
+    f.git(
+      "-c",
+      "user.name=test",
+      "-c",
+      "user.email=test@example.invalid",
+      "commit",
+      "-qm",
+      "verify",
+    );
+    const args = ["decisions", "route", `--file=${path.join(f.root, decision)}`, "--rerun"];
+    const first = await f.command(args);
+    expect(first.code, first.err).toBe(0);
+    const answersAfterFirst = fs.readFileSync(f.file, "utf8").split('"decision-answer"').length;
+    const resumed = await f.command(["status", "resume", "--workflow=build", `--file=${f.file}`]);
+    expect(resumed.code, resumed.err).toBe(0);
+    expect(resumed.json).toMatchObject({ gateRerun: true, rerunFrom: from });
+    const second = await f.command(args);
+    expect(second.code, second.err).toBe(0);
+    expect(second.json).toMatchObject({
+      route: from,
+      record: from,
+      step,
+      subStep,
+      gateRerun: true,
+    });
+    const persisted = fs.readFileSync(f.file, "utf8");
+    expect(persisted.split('"decision-answer"').length).toBe(answersAfterFirst);
+    expect(persisted).not.toContain('"step":"build-decision"');
+    expect(persisted).not.toContain('"type":"allowance-granted"');
+  }
+});
+
 const dirs: string[] = [];
 afterEach(() => {
   for (const d of dirs.splice(0)) fs.rmSync(d, { recursive: true, force: true });
diff --git a/.bkit/core/engine/render/__snapshots__/bkit-build.none.txt b/.bkit/core/engine/render/__snapshots__/bkit-build.none.txt
index 98aee98c6..a8e44e86e 100644
--- a/.bkit/core/engine/render/__snapshots__/bkit-build.none.txt
+++ b/.bkit/core/engine/render/__snapshots__/bkit-build.none.txt
@@ -33,7 +33,7 @@ description: "Build Feature — Autonomous implementation"
   - Resume the interrupted sub-step after verification, without **Failure Path**.
 - **Recovery scope:** Repository code, bkit commands, test and gate failures keep their explicit recovery or failure routes.
 - **Placeholders:** Assert `{PLACEHOLDERS}` such as `{FID}`, `{YYYYMM}`, etc non-empty if required before making tool calls. **Else** → **Failure Path**.
-- **Commands:** Blocks run `"{BKIT}" <noun> <verb> --flag=value`; `{BKIT}` = `bkit` printed by Step 1 `repo info`, until then `"$(dirname "$(git rev-parse --path-format=absolute --git-common-dir)")/node_modules/.bin/bkit"`. Stdout is `key: value` lines, nested keys indented under their parent (`a.b` = `b` under `a:`), lists of rows as tables: hold named keys under bare `UPPER_SNAKE` names, a `"quoted"` value without its quotes, and write a held name as `{VAR}` where it goes into a command or a `Context:` / `Read:` / `Create:` line. Exit non-zero with no `Route:` or recovery under **Failures** → **Failure Path**; exit 80 → mapped MCP tool (**gh MCP fallback**); exit 81 → end turn, re-run block. A flag still holding a literal `{PLACEHOLDER}` exits 2.
+- **Commands:** Blocks run `"{BKIT}" <noun> <verb> --flag=value`; `{BKIT}` = `bkit` printed by Step 1 `repo info`, until then `"$(dirname "$(git rev-parse --path-format=absolute --git-common-dir)")/node_modules/.bin/bkit"`. Stdout is `key: value` lines, nested keys indented under their parent (`a.b` = `b` under `a:`), lists of rows as tables: hold named keys under bare `UPPER_SNAKE` names, a `"quoted"` value without its quotes, and write a held name as `{VAR}` where it goes into a command or a `Context:` / `Read:` / `Create:` line. Exit non-zero with no `Route:` or recovery under **Failures** → **Failure Path**; exit 80 → mapped MCP tool (**gh MCP fallback**); exit 81 → end turn, re-run block before any step **Route** is matched, its **Else** included. A flag still holding a literal `{PLACEHOLDER}` exits 2.
 - **CI wait turn-loop:** **If** a `bkit runs dispatch` block exits 81 (runtime cannot wait) or 80 (`gh` unavailable) → resolve the poll in the agent turn loop. Pass `--invocation="{INVOCATION}"` on every run of the block. Each orchestrator turn run once `bkit runs wait --pr={PR_NUMBER} --once` (on exit 80 read the PR's checks via `pull_request_read` instead), then record what it saw with `bkit runs handoff --invocation="{INVOCATION}" --repo={OWNER_REPO} --pr={PR_NUMBER} --head=<printed head> --branch={BRANCH} --result=<none|pending|success|failure|provider-error> --polls=1`. Follow the printed `nextAction`: `poll-again` → end turn and repeat; `retrigger`, `reconcile-retrigger` or `verdict` → re-run the block. The engine derives the attempts, errors and re-trigger state from the persisted rows; never supply a counter.
 - **Bounded correction:** **If** bkit prints effects = none and correctable = true (a guaranteed no-write rejection checked by the engine fill) → correct only the named error with `--correction-of=<rejected --operation>` and a fresh `--operation`. Allow at most two corrected retries per printed `scope`, with free replay of a counted operation. Resume the same sub-step only after `correction.verified`. **If** effects = uncertain → reconcile with the original `--operation` before correcting. A stricter command-specific route or limit wins.
 - **Deterministic bookkeeping:** Use the engine's validated execution context and artifact data for metadata, counts, paths and serialization. Agents supply substantive findings and judgments. Do not invent missing attribution or replace conflicting evidence with a guess.
diff --git a/.bkit/core/engine/render/__snapshots__/bkit-debug.none.txt b/.bkit/core/engine/render/__snapshots__/bkit-debug.none.txt
index f2b9d5d55..435db5824 100644
--- a/.bkit/core/engine/render/__snapshots__/bkit-debug.none.txt
+++ b/.bkit/core/engine/render/__snapshots__/bkit-debug.none.txt
@@ -33,7 +33,7 @@ description: "Debug Feature — Autonomous diagnosis and remediation"
   - Resume the interrupted sub-step after verification, without **Failure Path**.
 - **Recovery scope:** Repository code, bkit commands, test and gate failures keep their explicit recovery or failure routes.
 - **Placeholders:** Assert `{PLACEHOLDERS}` such as `{FID}`, `{YYYYMM}`, etc non-empty if required before making tool calls. **Else** → **Failure Path**.
-- **Commands:** Blocks run `"{BKIT}" <noun> <verb> --flag=value`; `{BKIT}` = `bkit` printed by Step 1 `repo info`, until then `"$(dirname "$(git rev-parse --path-format=absolute --git-common-dir)")/node_modules/.bin/bkit"`. Stdout is `key: value` lines, nested keys indented under their parent (`a.b` = `b` under `a:`), lists of rows as tables: hold named keys under bare `UPPER_SNAKE` names, a `"quoted"` value without its quotes, and write a held name as `{VAR}` where it goes into a command or a `Context:` / `Read:` / `Create:` line. Exit non-zero with no `Route:` or recovery under **Failures** → **Failure Path**; exit 80 → mapped MCP tool (**gh MCP fallback**); exit 81 → end turn, re-run block. A flag still holding a literal `{PLACEHOLDER}` exits 2.
+- **Commands:** Blocks run `"{BKIT}" <noun> <verb> --flag=value`; `{BKIT}` = `bkit` printed by Step 1 `repo info`, until then `"$(dirname "$(git rev-parse --path-format=absolute --git-common-dir)")/node_modules/.bin/bkit"`. Stdout is `key: value` lines, nested keys indented under their parent (`a.b` = `b` under `a:`), lists of rows as tables: hold named keys under bare `UPPER_SNAKE` names, a `"quoted"` value without its quotes, and write a held name as `{VAR}` where it goes into a command or a `Context:` / `Read:` / `Create:` line. Exit non-zero with no `Route:` or recovery under **Failures** → **Failure Path**; exit 80 → mapped MCP tool (**gh MCP fallback**); exit 81 → end turn, re-run block before any step **Route** is matched, its **Else** included. A flag still holding a literal `{PLACEHOLDER}` exits 2.
 - **CI wait turn-loop:** **If** a `bkit runs dispatch` block exits 81 (runtime cannot wait) or 80 (`gh` unavailable) → resolve the poll in the agent turn loop. Pass `--invocation="{INVOCATION}"` on every run of the block. Each orchestrator turn run once `bkit runs wait --pr={PR_NUMBER} --once` (on exit 80 read the PR's checks via `pull_request_read` instead), then record what it saw with `bkit runs handoff --invocation="{INVOCATION}" --repo={OWNER_REPO} --pr={PR_NUMBER} --head=<printed head> --branch={BRANCH} --result=<none|pending|success|failure|provider-error> --polls=1`. Follow the printed `nextAction`: `poll-again` → end turn and repeat; `retrigger`, `reconcile-retrigger` or `verdict` → re-run the block. The engine derives the attempts, errors and re-trigger state from the persisted rows; never supply a counter.
 - **Bounded correction:** **If** bkit prints effects = none and correctable = true (a guaranteed no-write rejection checked by the engine fill) → correct only the named error with `--correction-of=<rejected --operation>` and a fresh `--operation`. Allow at most two corrected retries per printed `scope`, with free replay of a counted operation. Resume the same sub-step only after `correction.verified`. **If** effects = uncertain → reconcile with the original `--operation` before correcting. A stricter command-specific route or limit wins.
 - **Deterministic bookkeeping:** Use the engine's validated execution context and artifact data for metadata, counts, paths and serialization. Agents supply substantive findings and judgments. Do not invent missing attribution or replace conflicting evidence with a guess.
diff --git a/.bkit/core/engine/render/__snapshots__/bkit-design.none.txt b/.bkit/core/engine/render/__snapshots__/bkit-design.none.txt
index 1ea84b312..6214c1816 100644
--- a/.bkit/core/engine/render/__snapshots__/bkit-design.none.txt
+++ b/.bkit/core/engine/render/__snapshots__/bkit-design.none.txt
@@ -33,7 +33,7 @@ description: "Design Feature — Autonomous design phase"
   - Resume the interrupted sub-step after verification, without **Failure Path**.
 - **Recovery scope:** Repository code, bkit commands, test and gate failures keep their explicit recovery or failure routes.
 - **Placeholders:** Assert `{PLACEHOLDERS}` such as `{FID}`, `{YYYYMM}`, etc non-empty if required before making tool calls. **Else** → **Failure Path**.
-- **Commands:** Blocks run `"{BKIT}" <noun> <verb> --flag=value`; `{BKIT}` = `bkit` printed by Step 1 `repo info`, until then `"$(dirname "$(git rev-parse --path-format=absolute --git-common-dir)")/node_modules/.bin/bkit"`. Stdout is `key: value` lines, nested keys indented under their parent (`a.b` = `b` under `a:`), lists of rows as tables: hold named keys under bare `UPPER_SNAKE` names, a `"quoted"` value without its quotes, and write a held name as `{VAR}` where it goes into a command or a `Context:` / `Read:` / `Create:` line. Exit non-zero with no `Route:` or recovery under **Failures** → **Failure Path**; exit 80 → mapped MCP tool (**gh MCP fallback**); exit 81 → end turn, re-run block. A flag still holding a literal `{PLACEHOLDER}` exits 2.
+- **Commands:** Blocks run `"{BKIT}" <noun> <verb> --flag=value`; `{BKIT}` = `bkit` printed by Step 1 `repo info`, until then `"$(dirname "$(git rev-parse --path-format=absolute --git-common-dir)")/node_modules/.bin/bkit"`. Stdout is `key: value` lines, nested keys indented under their parent (`a.b` = `b` under `a:`), lists of rows as tables: hold named keys under bare `UPPER_SNAKE` names, a `"quoted"` value without its quotes, and write a held name as `{VAR}` where it goes into a command or a `Context:` / `Read:` / `Create:` line. Exit non-zero with no `Route:` or recovery under **Failures** → **Failure Path**; exit 80 → mapped MCP tool (**gh MCP fallback**); exit 81 → end turn, re-run block before any step **Route** is matched, its **Else** included. A flag still holding a literal `{PLACEHOLDER}` exits 2.
 - **Bounded correction:** **If** bkit prints effects = none and correctable = true (a guaranteed no-write rejection checked by the engine fill) → correct only the named error with `--correction-of=<rejected --operation>` and a fresh `--operation`. Allow at most two corrected retries per printed `scope`, with free replay of a counted operation. Resume the same sub-step only after `correction.verified`. **If** effects = uncertain → reconcile with the original `--operation` before correcting. A stricter command-specific route or limit wins.
 - **Deterministic bookkeeping:** Use the engine's validated execution context and artifact data for metadata, counts, paths and serialization. Agents supply substantive findings and judgments. Do not invent missing attribution or replace conflicting evidence with a guess.
 - **Recoverable execution errors:** Take each correction from verified evidence, and keep the correction budget across helper rewrites, tool switches and resume. Verify the required outputs before continuing; an unverified retry enters **Failure Path**.
diff --git a/.bkit/core/engine/render/__snapshots__/bkit-plan.none.txt b/.bkit/core/engine/render/__snapshots__/bkit-plan.none.txt
index d682f0228..3c5353f1b 100644
--- a/.bkit/core/engine/render/__snapshots__/bkit-plan.none.txt
+++ b/.bkit/core/engine/render/__snapshots__/bkit-plan.none.txt
@@ -33,7 +33,7 @@ description: "Plan Feature — Autonomous plan generation"
   - Resume the interrupted sub-step after verification, without **Failure Path**.
 - **Recovery scope:** Repository code, bkit commands, test and gate failures keep their explicit recovery or failure routes.
 - **Placeholders:** Assert `{PLACEHOLDERS}` such as `{FID}`, `{YYYYMM}`, `{PARENT_FID}`, `{PARENT_YYYYMM}`, etc non-empty if required before making tool calls. **Else** → **Failure Path**.
-- **Commands:** Blocks run `"{BKIT}" <noun> <verb> --flag=value`; `{BKIT}` = `bkit` printed by Step 1 `repo info`, until then `"$(dirname "$(git rev-parse --path-format=absolute --git-common-dir)")/node_modules/.bin/bkit"`. Stdout is `key: value` lines, nested keys indented under their parent (`a.b` = `b` under `a:`), lists of rows as tables: hold named keys under bare `UPPER_SNAKE` names, a `"quoted"` value without its quotes, and write a held name as `{VAR}` where it goes into a command or a `Context:` / `Read:` / `Create:` line. Exit non-zero with no `Route:` or recovery under **Failures** → **Failure Path**; exit 80 → mapped MCP tool (**gh MCP fallback**); exit 81 → end turn, re-run block. A flag still holding a literal `{PLACEHOLDER}` exits 2.
+- **Commands:** Blocks run `"{BKIT}" <noun> <verb> --flag=value`; `{BKIT}` = `bkit` printed by Step 1 `repo info`, until then `"$(dirname "$(git rev-parse --path-format=absolute --git-common-dir)")/node_modules/.bin/bkit"`. Stdout is `key: value` lines, nested keys indented under their parent (`a.b` = `b` under `a:`), lists of rows as tables: hold named keys under bare `UPPER_SNAKE` names, a `"quoted"` value without its quotes, and write a held name as `{VAR}` where it goes into a command or a `Context:` / `Read:` / `Create:` line. Exit non-zero with no `Route:` or recovery under **Failures** → **Failure Path**; exit 80 → mapped MCP tool (**gh MCP fallback**); exit 81 → end turn, re-run block before any step **Route** is matched, its **Else** included. A flag still holding a literal `{PLACEHOLDER}` exits 2.
 - **Bounded correction:** **If** bkit prints effects = none and correctable = true (a guaranteed no-write rejection checked by the engine fill) → correct only the named error with `--correction-of=<rejected --operation>` and a fresh `--operation`. Allow at most two corrected retries per printed `scope`, with free replay of a counted operation. Resume the same sub-step only after `correction.verified`. **If** effects = uncertain → reconcile with the original `--operation` before correcting. A stricter command-specific route or limit wins.
 - **Deterministic bookkeeping:** Use the engine's validated execution context and artifact data for metadata, counts, paths and serialization. Agents supply substantive findings and judgments. Do not invent missing attribution or replace conflicting evidence with a guess.
 - **Recoverable execution errors:** Take each correction from verified evidence, and keep the correction budget across helper rewrites, tool switches and resume. Verify the required outputs before continuing; an unverified retry enters **Failure Path**.
diff --git a/.bkit/core/engine/render/__snapshots__/bkit-ship.none.txt b/.bkit/core/engine/render/__snapshots__/bkit-ship.none.txt
index f1be1d470..00f522d33 100644
--- a/.bkit/core/engine/render/__snapshots__/bkit-ship.none.txt
+++ b/.bkit/core/engine/render/__snapshots__/bkit-ship.none.txt
@@ -33,7 +33,7 @@ description: "Ship Feature — Autonomous merge and archive"
   - Resume the interrupted sub-step after verification, without **Failure Path**.
 - **Recovery scope:** Repository code, bkit commands, test and gate failures keep their explicit recovery or failure routes.
 - **Placeholders:** Assert `{PLACEHOLDERS}` such as `{FID}`, `{YYYYMM}`, etc non-empty if required before making tool calls. **Else** → **Failure Path**.
-- **Commands:** Blocks run `"{BKIT}" <noun> <verb> --flag=value`; `{BKIT}` = `bkit` printed by Step 1 `repo info`, until then `"$(dirname "$(git rev-parse --path-format=absolute --git-common-dir)")/node_modules/.bin/bkit"`. Stdout is `key: value` lines, nested keys indented under their parent (`a.b` = `b` under `a:`), lists of rows as tables: hold named keys under bare `UPPER_SNAKE` names, a `"quoted"` value without its quotes, and write a held name as `{VAR}` where it goes into a command or a `Context:` / `Read:` / `Create:` line. Exit non-zero with no `Route:` or recovery under **Failures** → **Failure Path**; exit 80 → mapped MCP tool (**gh MCP fallback**); exit 81 → end turn, re-run block. A flag still holding a literal `{PLACEHOLDER}` exits 2.
+- **Commands:** Blocks run `"{BKIT}" <noun> <verb> --flag=value`; `{BKIT}` = `bkit` printed by Step 1 `repo info`, until then `"$(dirname "$(git rev-parse --path-format=absolute --git-common-dir)")/node_modules/.bin/bkit"`. Stdout is `key: value` lines, nested keys indented under their parent (`a.b` = `b` under `a:`), lists of rows as tables: hold named keys under bare `UPPER_SNAKE` names, a `"quoted"` value without its quotes, and write a held name as `{VAR}` where it goes into a command or a `Context:` / `Read:` / `Create:` line. Exit non-zero with no `Route:` or recovery under **Failures** → **Failure Path**; exit 80 → mapped MCP tool (**gh MCP fallback**); exit 81 → end turn, re-run block before any step **Route** is matched, its **Else** included. A flag still holding a literal `{PLACEHOLDER}` exits 2.
 - **Bounded correction:** **If** bkit prints effects = none and correctable = true (a guaranteed no-write rejection checked by the engine fill) → correct only the named error with `--correction-of=<rejected --operation>` and a fresh `--operation`. Allow at most two corrected retries per printed `scope`, with free replay of a counted operation. Resume the same sub-step only after `correction.verified`. **If** effects = uncertain → reconcile with the original `--operation` before correcting. A stricter command-specific route or limit wins.
 - **Deterministic bookkeeping:** Use the engine's validated execution context and artifact data for metadata, counts, paths and serialization. Agents supply substantive findings and judgments. Do not invent missing attribution or replace conflicting evidence with a guess.
 - **Recoverable execution errors:** Take each correction from verified evidence, and keep the correction budget across helper rewrites, tool switches and resume. Verify the required outputs before continuing; an unverified retry enters **Failure Path**.
diff --git a/.bkit/core/workflows/bkit-auto.md b/.bkit/core/workflows/bkit-auto.md
index 6ec6af3f2..035d98574 100644
--- a/.bkit/core/workflows/bkit-auto.md
+++ b/.bkit/core/workflows/bkit-auto.md
@@ -33,7 +33,7 @@ description: "Auto — Phase-routed dispatch of any bkit phase"
   - Resume the interrupted sub-step after verification, without **Failure Path**.
 - **Recovery scope:** Repository code, bkit commands, test and gate failures keep their explicit recovery or failure routes.
 - **Placeholders:** Assert `{PLACEHOLDERS}` such as `{PHASE}`, `{ARG}`, `{FID}`, `{ISSUE_ID}`, `{OWNER_REPO}`, `{OWNER}`, `{REPO}`, `{BRANCH}`, `{PR_NUMBER}`, etc non-empty if required before making tool calls (`{ISSUE_ID}` only when tracker wired — empty under `none`). **Else** → **Failure Path**.
-- **Commands:** Blocks run `"{BKIT}" <noun> <verb> --flag=value`; `{BKIT}` = `bkit` printed by Step 1 `repo info`, until then `"$(dirname "$(git rev-parse --path-format=absolute --git-common-dir)")/node_modules/.bin/bkit"`. Stdout is `key: value` lines, nested keys indented under their parent (`a.b` = `b` under `a:`), lists of rows as tables: hold named keys under bare `UPPER_SNAKE` names, a `"quoted"` value without its quotes, and write a held name as `{VAR}` where it goes into a command or a `Context:` / `Read:` / `Create:` line. Exit non-zero with no `Route:` or recovery under **Failures** → **Failure Path**; exit 81 → end turn, re-run block. A flag still holding a literal `{PLACEHOLDER}` exits 2.
+- **Commands:** Blocks run `"{BKIT}" <noun> <verb> --flag=value`; `{BKIT}` = `bkit` printed by Step 1 `repo info`, until then `"$(dirname "$(git rev-parse --path-format=absolute --git-common-dir)")/node_modules/.bin/bkit"`. Stdout is `key: value` lines, nested keys indented under their parent (`a.b` = `b` under `a:`), lists of rows as tables: hold named keys under bare `UPPER_SNAKE` names, a `"quoted"` value without its quotes, and write a held name as `{VAR}` where it goes into a command or a `Context:` / `Read:` / `Create:` line. Exit non-zero with no `Route:` or recovery under **Failures** → **Failure Path**; exit 80 → mapped MCP tool (**gh MCP fallback**); exit 81 → end turn, re-run block before any step **Route** is matched, its **Else** included. A flag still holding a literal `{PLACEHOLDER}` exits 2.
 - **Bounded correction:** **If** bkit prints effects = none and correctable = true (a guaranteed no-write rejection checked by the engine fill) → correct only the named error with `--correction-of=<rejected --operation>` and a fresh `--operation`. Allow at most two corrected retries per printed `scope`, with free replay of a counted operation. Resume the same sub-step only after `correction.verified`. **If** effects = uncertain → reconcile with the original `--operation` before correcting. A stricter command-specific route or limit wins.
 - **Deterministic bookkeeping:** Use the engine's validated execution context and artifact data for metadata, counts, paths and serialization. Agents supply substantive findings and judgments. Do not invent missing attribution or replace conflicting evidence with a guess.
 - **Recoverable execution errors:** Take each correction from verified evidence, and keep the correction budget across helper rewrites, tool switches and resume. Verify the required outputs before continuing; an unverified retry enters **Failure Path**.
diff --git a/.bkit/core/workflows/bkit-build.md b/.bkit/core/workflows/bkit-build.md
index b830e77bf..f0c621930 100644
--- a/.bkit/core/workflows/bkit-build.md
+++ b/.bkit/core/workflows/bkit-build.md
@@ -33,7 +33,7 @@ description: "Build Feature — Autonomous implementation"
   - Resume the interrupted sub-step after verification, without **Failure Path**.
 - **Recovery scope:** Repository code, bkit commands, test and gate failures keep their explicit recovery or failure routes.
 - **Placeholders:** Assert `{PLACEHOLDERS}` such as `{FID}`, `{YYYYMM}`, etc non-empty if required before making tool calls<!-- bkit:tracker true start --> (`{ISSUE_ID}` may be empty)<!-- bkit:tracker true end -->. **Else** → **Failure Path**.
-- **Commands:** Blocks run `"{BKIT}" <noun> <verb> --flag=value`; `{BKIT}` = `bkit` printed by Step 1 `repo info`, until then `"$(dirname "$(git rev-parse --path-format=absolute --git-common-dir)")/node_modules/.bin/bkit"`. Stdout is `key: value` lines, nested keys indented under their parent (`a.b` = `b` under `a:`), lists of rows as tables: hold named keys under bare `UPPER_SNAKE` names, a `"quoted"` value without its quotes, and write a held name as `{VAR}` where it goes into a command or a `Context:` / `Read:` / `Create:` line. Exit non-zero with no `Route:` or recovery under **Failures** → **Failure Path**; exit 80 → mapped MCP tool (**gh MCP fallback**); exit 81 → end turn, re-run block. A flag still holding a literal `{PLACEHOLDER}` exits 2.
+- **Commands:** Blocks run `"{BKIT}" <noun> <verb> --flag=value`; `{BKIT}` = `bkit` printed by Step 1 `repo info`, until then `"$(dirname "$(git rev-parse --path-format=absolute --git-common-dir)")/node_modules/.bin/bkit"`. Stdout is `key: value` lines, nested keys indented under their parent (`a.b` = `b` under `a:`), lists of rows as tables: hold named keys under bare `UPPER_SNAKE` names, a `"quoted"` value without its quotes, and write a held name as `{VAR}` where it goes into a command or a `Context:` / `Read:` / `Create:` line. Exit non-zero with no `Route:` or recovery under **Failures** → **Failure Path**; exit 80 → mapped MCP tool (**gh MCP fallback**); exit 81 → end turn, re-run block before any step **Route** is matched, its **Else** included. A flag still holding a literal `{PLACEHOLDER}` exits 2.
 - **CI wait turn-loop:** **If** a `bkit runs dispatch` block exits 81 (runtime cannot wait) or 80 (`gh` unavailable) → resolve the poll in the agent turn loop. Pass `--invocation="{INVOCATION}"` on every run of the block. Each orchestrator turn run once `bkit runs wait --pr={PR_NUMBER} --once` (on exit 80 read the PR's checks via `pull_request_read` instead), then record what it saw with `bkit runs handoff --invocation="{INVOCATION}" --repo={OWNER_REPO} --pr={PR_NUMBER} --head=<printed head> --branch={BRANCH} --result=<none|pending|success|failure|provider-error> --polls=1`. Follow the printed `nextAction`: `poll-again` → end turn and repeat; `retrigger`, `reconcile-retrigger` or `verdict` → re-run the block. The engine derives the attempts, errors and re-trigger state from the persisted rows; never supply a counter.
 - **Bounded correction:** **If** bkit prints effects = none and correctable = true (a guaranteed no-write rejection checked by the engine fill) → correct only the named error with `--correction-of=<rejected --operation>` and a fresh `--operation`. Allow at most two corrected retries per printed `scope`, with free replay of a counted operation. Resume the same sub-step only after `correction.verified`. **If** effects = uncertain → reconcile with the original `--operation` before correcting. A stricter command-specific route or limit wins.
 - **Deterministic bookkeeping:** Use the engine's validated execution context and artifact data for metadata, counts, paths and serialization. Agents supply substantive findings and judgments. Do not invent missing attribution or replace conflicting evidence with a guess.
diff --git a/.bkit/core/workflows/bkit-debug.md b/.bkit/core/workflows/bkit-debug.md
index d5af31c97..12124592a 100644
--- a/.bkit/core/workflows/bkit-debug.md
+++ b/.bkit/core/workflows/bkit-debug.md
@@ -33,7 +33,7 @@ description: "Debug Feature — Autonomous diagnosis and remediation"
   - Resume the interrupted sub-step after verification, without **Failure Path**.
 - **Recovery scope:** Repository code, bkit commands, test and gate failures keep their explicit recovery or failure routes.
 - **Placeholders:** Assert `{PLACEHOLDERS}` such as `{FID}`, `{YYYYMM}`, etc non-empty if required before making tool calls<!-- bkit:tracker true start --> (`{ISSUE_ID}` may be empty)<!-- bkit:tracker true end -->. **Else** → **Failure Path**.
-- **Commands:** Blocks run `"{BKIT}" <noun> <verb> --flag=value`; `{BKIT}` = `bkit` printed by Step 1 `repo info`, until then `"$(dirname "$(git rev-parse --path-format=absolute --git-common-dir)")/node_modules/.bin/bkit"`. Stdout is `key: value` lines, nested keys indented under their parent (`a.b` = `b` under `a:`), lists of rows as tables: hold named keys under bare `UPPER_SNAKE` names, a `"quoted"` value without its quotes, and write a held name as `{VAR}` where it goes into a command or a `Context:` / `Read:` / `Create:` line. Exit non-zero with no `Route:` or recovery under **Failures** → **Failure Path**; exit 80 → mapped MCP tool (**gh MCP fallback**); exit 81 → end turn, re-run block. A flag still holding a literal `{PLACEHOLDER}` exits 2.
+- **Commands:** Blocks run `"{BKIT}" <noun> <verb> --flag=value`; `{BKIT}` = `bkit` printed by Step 1 `repo info`, until then `"$(dirname "$(git rev-parse --path-format=absolute --git-common-dir)")/node_modules/.bin/bkit"`. Stdout is `key: value` lines, nested keys indented under their parent (`a.b` = `b` under `a:`), lists of rows as tables: hold named keys under bare `UPPER_SNAKE` names, a `"quoted"` value without its quotes, and write a held name as `{VAR}` where it goes into a command or a `Context:` / `Read:` / `Create:` line. Exit non-zero with no `Route:` or recovery under **Failures** → **Failure Path**; exit 80 → mapped MCP tool (**gh MCP fallback**); exit 81 → end turn, re-run block before any step **Route** is matched, its **Else** included. A flag still holding a literal `{PLACEHOLDER}` exits 2.
 - **CI wait turn-loop:** **If** a `bkit runs dispatch` block exits 81 (runtime cannot wait) or 80 (`gh` unavailable) → resolve the poll in the agent turn loop. Pass `--invocation="{INVOCATION}"` on every run of the block. Each orchestrator turn run once `bkit runs wait --pr={PR_NUMBER} --once` (on exit 80 read the PR's checks via `pull_request_read` instead), then record what it saw with `bkit runs handoff --invocation="{INVOCATION}" --repo={OWNER_REPO} --pr={PR_NUMBER} --head=<printed head> --branch={BRANCH} --result=<none|pending|success|failure|provider-error> --polls=1`. Follow the printed `nextAction`: `poll-again` → end turn and repeat; `retrigger`, `reconcile-retrigger` or `verdict` → re-run the block. The engine derives the attempts, errors and re-trigger state from the persisted rows; never supply a counter.
 - **Bounded correction:** **If** bkit prints effects = none and correctable = true (a guaranteed no-write rejection checked by the engine fill) → correct only the named error with `--correction-of=<rejected --operation>` and a fresh `--operation`. Allow at most two corrected retries per printed `scope`, with free replay of a counted operation. Resume the same sub-step only after `correction.verified`. **If** effects = uncertain → reconcile with the original `--operation` before correcting. A stricter command-specific route or limit wins.
 - **Deterministic bookkeeping:** Use the engine's validated execution context and artifact data for metadata, counts, paths and serialization. Agents supply substantive findings and judgments. Do not invent missing attribution or replace conflicting evidence with a guess.
diff --git a/.bkit/core/workflows/bkit-design.md b/.bkit/core/workflows/bkit-design.md
index 6c7d063c9..f01c78d96 100644
--- a/.bkit/core/workflows/bkit-design.md
+++ b/.bkit/core/workflows/bkit-design.md
@@ -33,7 +33,7 @@ description: "Design Feature — Autonomous design phase"
   - Resume the interrupted sub-step after verification, without **Failure Path**.
 - **Recovery scope:** Repository code, bkit commands, test and gate failures keep their explicit recovery or failure routes.
 - **Placeholders:** Assert `{PLACEHOLDERS}` such as `{FID}`, `{YYYYMM}`, etc non-empty if required before making tool calls<!-- bkit:tracker true start --> (`{ISSUE_ID}` may be empty)<!-- bkit:tracker true end -->. **Else** → **Failure Path**.
-- **Commands:** Blocks run `"{BKIT}" <noun> <verb> --flag=value`; `{BKIT}` = `bkit` printed by Step 1 `repo info`, until then `"$(dirname "$(git rev-parse --path-format=absolute --git-common-dir)")/node_modules/.bin/bkit"`. Stdout is `key: value` lines, nested keys indented under their parent (`a.b` = `b` under `a:`), lists of rows as tables: hold named keys under bare `UPPER_SNAKE` names, a `"quoted"` value without its quotes, and write a held name as `{VAR}` where it goes into a command or a `Context:` / `Read:` / `Create:` line. Exit non-zero with no `Route:` or recovery under **Failures** → **Failure Path**; exit 80 → mapped MCP tool (**gh MCP fallback**); exit 81 → end turn, re-run block. A flag still holding a literal `{PLACEHOLDER}` exits 2.
+- **Commands:** Blocks run `"{BKIT}" <noun> <verb> --flag=value`; `{BKIT}` = `bkit` printed by Step 1 `repo info`, until then `"$(dirname "$(git rev-parse --path-format=absolute --git-common-dir)")/node_modules/.bin/bkit"`. Stdout is `key: value` lines, nested keys indented under their parent (`a.b` = `b` under `a:`), lists of rows as tables: hold named keys under bare `UPPER_SNAKE` names, a `"quoted"` value without its quotes, and write a held name as `{VAR}` where it goes into a command or a `Context:` / `Read:` / `Create:` line. Exit non-zero with no `Route:` or recovery under **Failures** → **Failure Path**; exit 80 → mapped MCP tool (**gh MCP fallback**); exit 81 → end turn, re-run block before any step **Route** is matched, its **Else** included. A flag still holding a literal `{PLACEHOLDER}` exits 2.
 - **Bounded correction:** **If** bkit prints effects = none and correctable = true (a guaranteed no-write rejection checked by the engine fill) → correct only the named error with `--correction-of=<rejected --operation>` and a fresh `--operation`. Allow at most two corrected retries per printed `scope`, with free replay of a counted operation. Resume the same sub-step only after `correction.verified`. **If** effects = uncertain → reconcile with the original `--operation` before correcting. A stricter command-specific route or limit wins.
 - **Deterministic bookkeeping:** Use the engine's validated execution context and artifact data for metadata, counts, paths and serialization. Agents supply substantive findings and judgments. Do not invent missing attribution or replace conflicting evidence with a guess.
 - **Recoverable execution errors:** Take each correction from verified evidence, and keep the correction budget across helper rewrites, tool switches and resume. Verify the required outputs before continuing; an unverified retry enters **Failure Path**.
diff --git a/.bkit/core/workflows/bkit-plan.md b/.bkit/core/workflows/bkit-plan.md
index ad00b6b40..16f48e31c 100644
--- a/.bkit/core/workflows/bkit-plan.md
+++ b/.bkit/core/workflows/bkit-plan.md
@@ -33,7 +33,7 @@ description: "Plan Feature — Autonomous plan generation"
   - Resume the interrupted sub-step after verification, without **Failure Path**.
 - **Recovery scope:** Repository code, bkit commands, test and gate failures keep their explicit recovery or failure routes.
 - **Placeholders:** Assert `{PLACEHOLDERS}` such as `{FID}`, `{YYYYMM}`, `{PARENT_FID}`, `{PARENT_YYYYMM}`, etc non-empty if required before making tool calls<!-- bkit:tracker true start --> (`{ISSUE_ID}` may be empty)<!-- bkit:tracker true end -->. **Else** → **Failure Path**.
-- **Commands:** Blocks run `"{BKIT}" <noun> <verb> --flag=value`; `{BKIT}` = `bkit` printed by Step 1 `repo info`, until then `"$(dirname "$(git rev-parse --path-format=absolute --git-common-dir)")/node_modules/.bin/bkit"`. Stdout is `key: value` lines, nested keys indented under their parent (`a.b` = `b` under `a:`), lists of rows as tables: hold named keys under bare `UPPER_SNAKE` names, a `"quoted"` value without its quotes, and write a held name as `{VAR}` where it goes into a command or a `Context:` / `Read:` / `Create:` line. Exit non-zero with no `Route:` or recovery under **Failures** → **Failure Path**; exit 80 → mapped MCP tool (**gh MCP fallback**); exit 81 → end turn, re-run block. A flag still holding a literal `{PLACEHOLDER}` exits 2.
+- **Commands:** Blocks run `"{BKIT}" <noun> <verb> --flag=value`; `{BKIT}` = `bkit` printed by Step 1 `repo info`, until then `"$(dirname "$(git rev-parse --path-format=absolute --git-common-dir)")/node_modules/.bin/bkit"`. Stdout is `key: value` lines, nested keys indented under their parent (`a.b` = `b` under `a:`), lists of rows as tables: hold named keys under bare `UPPER_SNAKE` names, a `"quoted"` value without its quotes, and write a held name as `{VAR}` where it goes into a command or a `Context:` / `Read:` / `Create:` line. Exit non-zero with no `Route:` or recovery under **Failures** → **Failure Path**; exit 80 → mapped MCP tool (**gh MCP fallback**); exit 81 → end turn, re-run block before any step **Route** is matched, its **Else** included. A flag still holding a literal `{PLACEHOLDER}` exits 2.
 - **Bounded correction:** **If** bkit prints effects = none and correctable = true (a guaranteed no-write rejection checked by the engine fill) → correct only the named error with `--correction-of=<rejected --operation>` and a fresh `--operation`. Allow at most two corrected retries per printed `scope`, with free replay of a counted operation. Resume the same sub-step only after `correction.verified`. **If** effects = uncertain → reconcile with the original `--operation` before correcting. A stricter command-specific route or limit wins.
 - **Deterministic bookkeeping:** Use the engine's validated execution context and artifact data for metadata, counts, paths and serialization. Agents supply substantive findings and judgments. Do not invent missing attribution or replace conflicting evidence with a guess.
 - **Recoverable execution errors:** Take each correction from verified evidence, and keep the correction budget across helper rewrites, tool switches and resume. Verify the required outputs before continuing; an unverified retry enters **Failure Path**.
diff --git a/.bkit/core/workflows/bkit-ship.md b/.bkit/core/workflows/bkit-ship.md
index 8209a7949..ab9ea9f5e 100644
--- a/.bkit/core/workflows/bkit-ship.md
+++ b/.bkit/core/workflows/bkit-ship.md
@@ -33,7 +33,7 @@ description: "Ship Feature — Autonomous merge and archive"
   - Resume the interrupted sub-step after verification, without **Failure Path**.
 - **Recovery scope:** Repository code, bkit commands, test and gate failures keep their explicit recovery or failure routes.
 - **Placeholders:** Assert `{PLACEHOLDERS}` such as `{FID}`, `{YYYYMM}`, etc non-empty if required before making tool calls<!-- bkit:tracker true start --> (`{ISSUE_ID}` may be empty)<!-- bkit:tracker true end -->. **Else** → **Failure Path**.
-- **Commands:** Blocks run `"{BKIT}" <noun> <verb> --flag=value`; `{BKIT}` = `bkit` printed by Step 1 `repo info`, until then `"$(dirname "$(git rev-parse --path-format=absolute --git-common-dir)")/node_modules/.bin/bkit"`. Stdout is `key: value` lines, nested keys indented under their parent (`a.b` = `b` under `a:`), lists of rows as tables: hold named keys under bare `UPPER_SNAKE` names, a `"quoted"` value without its quotes, and write a held name as `{VAR}` where it goes into a command or a `Context:` / `Read:` / `Create:` line. Exit non-zero with no `Route:` or recovery under **Failures** → **Failure Path**; exit 80 → mapped MCP tool (**gh MCP fallback**); exit 81 → end turn, re-run block. A flag still holding a literal `{PLACEHOLDER}` exits 2.
+- **Commands:** Blocks run `"{BKIT}" <noun> <verb> --flag=value`; `{BKIT}` = `bkit` printed by Step 1 `repo info`, until then `"$(dirname "$(git rev-parse --path-format=absolute --git-common-dir)")/node_modules/.bin/bkit"`. Stdout is `key: value` lines, nested keys indented under their parent (`a.b` = `b` under `a:`), lists of rows as tables: hold named keys under bare `UPPER_SNAKE` names, a `"quoted"` value without its quotes, and write a held name as `{VAR}` where it goes into a command or a `Context:` / `Read:` / `Create:` line. Exit non-zero with no `Route:` or recovery under **Failures** → **Failure Path**; exit 80 → mapped MCP tool (**gh MCP fallback**); exit 81 → end turn, re-run block before any step **Route** is matched, its **Else** included. A flag still holding a literal `{PLACEHOLDER}` exits 2.
 - **Bounded correction:** **If** bkit prints effects = none and correctable = true (a guaranteed no-write rejection checked by the engine fill) → correct only the named error with `--correction-of=<rejected --operation>` and a fresh `--operation`. Allow at most two corrected retries per printed `scope`, with free replay of a counted operation. Resume the same sub-step only after `correction.verified`. **If** effects = uncertain → reconcile with the original `--operation` before correcting. A stricter command-specific route or limit wins.
 - **Deterministic bookkeeping:** Use the engine's validated execution context and artifact data for metadata, counts, paths and serialization. Agents supply substantive findings and judgments. Do not invent missing attribution or replace conflicting evidence with a guess.
 - **Recoverable execution errors:** Take each correction from verified evidence, and keep the correction budget across helper rewrites, tool switches and resume. Verify the required outputs before continuing; an unverified retry enters **Failure Path**.
diff --git a/.bkit/instructions.md b/.bkit/instructions.md
index 7d703a908..ddc7a81b4 100644
--- a/.bkit/instructions.md
+++ b/.bkit/instructions.md
@@ -2732,8 +2732,8 @@ Continue from the interrupted sub-step only after the retry is verified.
 - carriers: workflow all
 
 ```text
-**Commands:** Blocks run `"{BKIT}" <noun> <verb> --flag=value`; `{BKIT}` = `bkit` printed by Step 1 `repo info`, until then `"$(dirname "$(git rev-parse --path-format=absolute --git-common-dir)")/node_modules/.bin/bkit"`. Stdout is `key: value` lines, nested keys indented under their parent (`a.b` = `b` under `a:`), lists of rows as tables: hold named keys under bare `UPPER_SNAKE` names, a `"quoted"` value without its quotes, and write a held name as `{VAR}` where it goes into a command or a `Context:` / `Read:` / `Create:` line. Exit non-zero with no `Route:` or recovery under **Failures** → **Failure Path**; exit 80 → mapped MCP tool (**gh MCP fallback**); exit 81 → end turn, re-run block. A flag still holding a literal `{PLACEHOLDER}` exits 2.
-**Commands:** Blocks run `"{BKIT}" <noun> <verb> --flag=value`; `{BKIT}` = `bkit` printed by Step 1 `repo info`, until then `"$(dirname "$(git rev-parse --path-format=absolute --git-common-dir)")/node_modules/.bin/bkit"`. Stdout is `key: value` lines, nested keys indented under their parent (`a.b` = `b` under `a:`), lists of rows as tables: hold named keys under bare `UPPER_SNAKE` names, a `"quoted"` value without its quotes, and write a held name as `{VAR}` where it goes into a command or a `Context:` / `Read:` / `Create:` line. Exit non-zero with no `Route:` or recovery under **Failures** → **Failure Path**; exit 81 → end turn, re-run block. A flag still holding a literal `{PLACEHOLDER}` exits 2.
+**Commands:** Blocks run `"{BKIT}" <noun> <verb> --flag=value`; `{BKIT}` = `bkit` printed by Step 1 `repo info`, until then `"$(dirname "$(git rev-parse --path-format=absolute --git-common-dir)")/node_modules/.bin/bkit"`. Stdout is `key: value` lines, nested keys indented under their parent (`a.b` = `b` under `a:`), lists of rows as tables: hold named keys under bare `UPPER_SNAKE` names, a `"quoted"` value without its quotes, and write a held name as `{VAR}` where it goes into a command or a `Context:` / `Read:` / `Create:` line. Exit non-zero with no `Route:` or recovery under **Failures** → **Failure Path**; exit 80 → mapped MCP tool (**gh MCP fallback**); exit 81 → end turn, re-run block before any step **Route** is matched, its **Else** included. A flag still holding a literal `{PLACEHOLDER}` exits 2.
+**Commands:** Blocks run `"{BKIT}" <noun> <verb> --flag=value`; `{BKIT}` = `bkit` printed by Step 1 `repo info`, until then `"$(dirname "$(git rev-parse --path-format=absolute --git-common-dir)")/node_modules/.bin/bkit"`. Stdout is `key: value` lines, nested keys indented under their parent (`a.b` = `b` under `a:`), lists of rows as tables: hold named keys under bare `UPPER_SNAKE` names, a `"quoted"` value without its quotes, and write a held name as `{VAR}` where it goes into a command or a `Context:` / `Read:` / `Create:` line. Exit non-zero with no `Route:` or recovery under **Failures** → **Failure Path**; exit 81 → end turn, re-run block before any step **Route** is matched, its **Else** included. A flag still holding a literal `{PLACEHOLDER}` exits 2.
 ```
 
 ```retired
diff --git a/.bkit/version b/.bkit/version
index 1c1047d32..69f4941f8 100644
--- a/.bkit/version
+++ b/.bkit/version
@@ -11,12 +11,12 @@
     ".mcp.json": "65b29f1bb28dd6296d1dc8ea34aca4826d9ca072d7cef9d2971a7045280505d9",
     ".bkit/.env.example": "a08d37924bd91bf8b9dc573b413d8e3c789c160a7c42523368159ff36ae7c9d2",
     ".opencode/opencode.json": "8a58cdd2723e4453510ea39181b92c979ad6198cc547fe62726800007e2f0c42",
-    ".claude/commands/bkit-auto.md": "809134d6e1f81267311ee98f70ce0806694754ff29bebd201c231503abdd5926",
-    ".claude/commands/bkit-build.md": "0edf1580c8e5a906c90c72f978ff269ba9a21c64d95013d272982c6743b5c2c7",
-    ".claude/commands/bkit-debug.md": "b1accbf98c781e972bc589e7a471424ffa593c628bdbe2cbeeaf1f1abbbc9c88",
-    ".claude/commands/bkit-design.md": "b0498f56a0e46f4d6c8a6c4e777021d3b4b18c2b9334e5038eeab803552f2437",
-    ".claude/commands/bkit-plan.md": "ebaa1c9fbb0a5fa46bcbbe6f93f9b935d66ed7870f12e5026da342f3f6d430e1",
-    ".claude/commands/bkit-ship.md": "7b5a3232530e0b44b7e9f8687563afe65e8b961d119b17d74e82f43b2a0aa75a",
+    ".claude/commands/bkit-auto.md": "db027c5c85509c81e31d257bb13b7ea2ff47f89e267d6b4e43c64ce84c9e7511",
+    ".claude/commands/bkit-build.md": "99d5aabd01c600ed274ed1918f0aaa12b154b4dde416156b8bbf249751eb44fe",
+    ".claude/commands/bkit-debug.md": "12fd52b2b9c6c312ae01c843778f04d6b0711edbd6cfee0cf5f7d0a9d743241d",
+    ".claude/commands/bkit-design.md": "4c4cbc411ac3a5efdcf8089521b94c2eee321a8650ee87b9cf2de7b3433cd9f6",
+    ".claude/commands/bkit-plan.md": "809b6c0656e2c85048c1456a937c30d8dff028d836675a972353d681012283cd",
+    ".claude/commands/bkit-ship.md": "b5f406e38ea7bd711790ffbe43da8089be548e6774eebef936698926ee73dc35",
     ".claude/agents/bkit-build-challenge-1.md": "ca4409d6efd7822b35f1e71bdb80265b5e67962a8ae346cdfb8f8f0c6768d6fd",
     ".claude/agents/bkit-build-challenge-2.md": "a8d222569261804b4bb4046f1d39100057bfdb07bf63f9f7648fd81de7079429",
     ".claude/agents/bkit-build-install-skills.md": "1b4bc90708421508e3cc36958534bf6b26cd59a7d6cae55625fbd4ad063e0d39",
@@ -43,12 +43,12 @@
     ".claude/agents/bkit-ship-update-docs.md": "ca520d3337260b6c10ccf391c1f690f3e90af89ddf0bde71ef20de90b337e280",
     ".claude/agents/bkit-utility-compress-markdown.md": "a53c397f883656f7aa16cff3a1d3b7adf0dc6371c6bbf488616563a355d310fe",
     ".claude/agents/bkit-utility-update-documentation.md": "1afa9cb394d640819d19bdc2245ff527c526fdbfe1cdfb038865fc497a27afd3",
-    ".cursor/commands/bkit-auto.md": "eab39283d40f27dc9dfd69a24fccd0f8b46075d57567729902b32dabdfebc979",
-    ".cursor/commands/bkit-build.md": "8232ff1cb67456d3a11eaac5aab45abccb702dc1beac441ac3fbf688ac643fa2",
-    ".cursor/commands/bkit-debug.md": "0ebda4397ba0edd8dc2c057eaaaee3a34f6b1e31cf17294789d95cf4d04d6281",
-    ".cursor/commands/bkit-design.md": "4950ecb2880ddc816bedc1bed7903869fb3aa7048acb491ad5b08a5301a4d3c3",
-    ".cursor/commands/bkit-plan.md": "20c7258359df157d06f88f7c62563dce0cce507663905cf68a35c8b0709cba60",
-    ".cursor/commands/bkit-ship.md": "63bcb57263d9af61f2b78dbfcd8a311accee5d47a8a106eb888488b15110cff2",
+    ".cursor/commands/bkit-auto.md": "e003b8a065bddde41839abdef059ad2fea244020ce4e3a24fded198450c227fa",
+    ".cursor/commands/bkit-build.md": "91f76cf2855c60dad7537dcaa6a13896da34cca4303f278cba63a175b494a76b",
+    ".cursor/commands/bkit-debug.md": "b226520162a595c9fa625e027fd42a4c3666491a0c28523e11347d2bb9b699e4",
+    ".cursor/commands/bkit-design.md": "9d2ec5a62b91419d7f9ccfda83c19f4a107e51ca5413079367a0e941a8a77411",
+    ".cursor/commands/bkit-plan.md": "dbff75dffd51af31802385d345a88d318a2cbf361cfb193ee79653a62feb8041",
+    ".cursor/commands/bkit-ship.md": "7e2f720f852ba54a1d69a56afa01365709f4902318335e600445f15ecb7945ec",
     ".cursor/agents/bkit-build-challenge-1.md": "d024416412122d575072f5487196f6b3e883da5903e39d2794020b1e11e20135",
     ".cursor/agents/bkit-build-challenge-2.md": "ef296b1160da8c4f0d29b27117e89cbec628c16be06c5fe68f79e21bb0dc6184",
     ".cursor/agents/bkit-build-install-skills.md": "ddcda6288687b0559cddebd0a01753feb411778b4e3262194dbb627f5123c9b8",
@@ -101,12 +101,12 @@
     ".opencode/agents/bkit-ship-update-docs.md": "70073412c32361400b1a0f0016fcbb7c68fc83929c9914eaa370f53e25ae794d",
     ".opencode/agents/bkit-utility-compress-markdown.md": "fb1329299b3de7b3353cbb35b9ead7d838fb9446b62efbeb8b9f6b07df443352",
     ".opencode/agents/bkit-utility-update-documentation.md": "55ec66e332e6b3a2d4081ba473a6b1226afdf3141899f043a3a87b069614086f",
-    ".opencode/commands/bkit-auto.md": "94be3ed66192282bde332d7010f7606bbb6588cc653e49fe164442321945fd4e",
-    ".opencode/commands/bkit-build.md": "83d01910cb421147f460f4c76262960946800faf82fc5dc1de0b4482ecf8826f",
-    ".opencode/commands/bkit-debug.md": "2069603489d49fd82bb64f5ab835a2740552ed63869d07f3fb8ffcb998aaa886",
-    ".opencode/commands/bkit-design.md": "17baa6bd7c6e628a750a6ab0447e3859ed2b6eb4e2796139b27a8ed0ee9b3371",
-    ".opencode/commands/bkit-plan.md": "6bb77bab59df0b8a30a41d37a484e191f94aa1a583604a7999879984a78e337c",
-    ".opencode/commands/bkit-ship.md": "b1790e441c7e3e25b8dd9cef8b1a3eddc204392f1cd21c1ae81200fc2d95f9a9",
+    ".opencode/commands/bkit-auto.md": "7691f4d777c690f5b68cdbb6130054fc9db8832c4a6874ee93b9a238643c20ea",
+    ".opencode/commands/bkit-build.md": "599e4cd42f8ac3afc0e3733d71e564d65f7f4907ed32ee169138826d9d54c169",
+    ".opencode/commands/bkit-debug.md": "c5e2530e8f0bfc2f529956a4286e70c895fb27073f6ca72e5c8271dddc9ec6ed",
+    ".opencode/commands/bkit-design.md": "2ee75722c6347d02df4cf1ff6dd2745c1fa9115ba68a87fd73f7c149ad086a32",
+    ".opencode/commands/bkit-plan.md": "ba1ee3534c07f0f9178d19c8ebfa77e1a29e302a1095134fcb6b9a83c760e052",
+    ".opencode/commands/bkit-ship.md": "ed608cfe6c597bd3a96a4816949be772d45af3a17bbdb9e1f464aa2508f7e684",
     ".claude/agents/bkit-design-spike.md": "149078f424311299903a93a1125b5075b58becac89725c8007ccaaf51cc9f40b",
     ".cursor/agents/bkit-design-spike.md": "270bc3bb9fa686a470816bfd374052ec3d94efdfb30a9bbafc009e77bc61e146",
     ".opencode/agents/bkit-design-spike.md": "f4a4c81b45d8944e640bec5ac5731720d658c737ab82e37cd9631a7070b44573",
diff --git a/.claude/commands/bkit-auto.md b/.claude/commands/bkit-auto.md
index ef953a362..7ea21e7a3 100644
--- a/.claude/commands/bkit-auto.md
+++ b/.claude/commands/bkit-auto.md
@@ -34,7 +34,7 @@ description: "Auto — Phase-routed dispatch of any bkit phase"
   - Resume the interrupted sub-step after verification, without **Failure Path**.
 - **Recovery scope:** Repository code, bkit commands, test and gate failures keep their explicit recovery or failure routes.
 - **Placeholders:** Assert `{PLACEHOLDERS}` such as `{PHASE}`, `{ARG}`, `{FID}`, `{ISSUE_ID}`, `{OWNER_REPO}`, `{OWNER}`, `{REPO}`, `{BRANCH}`, `{PR_NUMBER}`, etc non-empty if required before making tool calls (`{ISSUE_ID}` only when tracker wired — empty under `none`). **Else** → **Failure Path**.
-- **Commands:** Blocks run `"{BKIT}" <noun> <verb> --flag=value`; `{BKIT}` = `bkit` printed by Step 1 `repo info`, until then `"$(dirname "$(git rev-parse --path-format=absolute --git-common-dir)")/node_modules/.bin/bkit"`. Stdout is `key: value` lines, nested keys indented under their parent (`a.b` = `b` under `a:`), lists of rows as tables: hold named keys under bare `UPPER_SNAKE` names, a `"quoted"` value without its quotes, and write a held name as `{VAR}` where it goes into a command or a `Context:` / `Read:` / `Create:` line. Exit non-zero with no `Route:` or recovery under **Failures** → **Failure Path**; exit 81 → end turn, re-run block. A flag still holding a literal `{PLACEHOLDER}` exits 2.
+- **Commands:** Blocks run `"{BKIT}" <noun> <verb> --flag=value`; `{BKIT}` = `bkit` printed by Step 1 `repo info`, until then `"$(dirname "$(git rev-parse --path-format=absolute --git-common-dir)")/node_modules/.bin/bkit"`. Stdout is `key: value` lines, nested keys indented under their parent (`a.b` = `b` under `a:`), lists of rows as tables: hold named keys under bare `UPPER_SNAKE` names, a `"quoted"` value without its quotes, and write a held name as `{VAR}` where it goes into a command or a `Context:` / `Read:` / `Create:` line. Exit non-zero with no `Route:` or recovery under **Failures** → **Failure Path**; exit 80 → mapped MCP tool (**gh MCP fallback**); exit 81 → end turn, re-run block before any step **Route** is matched, its **Else** included. A flag still holding a literal `{PLACEHOLDER}` exits 2.
 - **Bounded correction:** **If** bkit prints effects = none and correctable = true (a guaranteed no-write rejection checked by the engine fill) → correct only the named error with `--correction-of=<rejected --operation>` and a fresh `--operation`. Allow at most two corrected retries per printed `scope`, with free replay of a counted operation. Resume the same sub-step only after `correction.verified`. **If** effects = uncertain → reconcile with the original `--operation` before correcting. A stricter command-specific route or limit wins.
 - **Deterministic bookkeeping:** Use the engine's validated execution context and artifact data for metadata, counts, paths and serialization. Agents supply substantive findings and judgments. Do not invent missing attribution or replace conflicting evidence with a guess.
 - **Recoverable execution errors:** Take each correction from verified evidence, and keep the correction budget across helper rewrites, tool switches and resume. Verify the required outputs before continuing; an unverified retry enters **Failure Path**.
diff --git a/.claude/commands/bkit-build.md b/.claude/commands/bkit-build.md
index f317ca289..b5a012396 100644
--- a/.claude/commands/bkit-build.md
+++ b/.claude/commands/bkit-build.md
@@ -34,7 +34,7 @@ description: "Build Feature — Autonomous implementation"
   - Resume the interrupted sub-step after verification, without **Failure Path**.
 - **Recovery scope:** Repository code, bkit commands, test and gate failures keep their explicit recovery or failure routes.
 - **Placeholders:** Assert `{PLACEHOLDERS}` such as `{FID}`, `{YYYYMM}`, etc non-empty if required before making tool calls (`{ISSUE_ID}` may be empty). **Else** → **Failure Path**.
-- **Commands:** Blocks run `"{BKIT}" <noun> <verb> --flag=value`; `{BKIT}` = `bkit` printed by Step 1 `repo info`, until then `"$(dirname "$(git rev-parse --path-format=absolute --git-common-dir)")/node_modules/.bin/bkit"`. Stdout is `key: value` lines, nested keys indented under their parent (`a.b` = `b` under `a:`), lists of rows as tables: hold named keys under bare `UPPER_SNAKE` names, a `"quoted"` value without its quotes, and write a held name as `{VAR}` where it goes into a command or a `Context:` / `Read:` / `Create:` line. Exit non-zero with no `Route:` or recovery under **Failures** → **Failure Path**; exit 80 → mapped MCP tool (**gh MCP fallback**); exit 81 → end turn, re-run block. A flag still holding a literal `{PLACEHOLDER}` exits 2.
+- **Commands:** Blocks run `"{BKIT}" <noun> <verb> --flag=value`; `{BKIT}` = `bkit` printed by Step 1 `repo info`, until then `"$(dirname "$(git rev-parse --path-format=absolute --git-common-dir)")/node_modules/.bin/bkit"`. Stdout is `key: value` lines, nested keys indented under their parent (`a.b` = `b` under `a:`), lists of rows as tables: hold named keys under bare `UPPER_SNAKE` names, a `"quoted"` value without its quotes, and write a held name as `{VAR}` where it goes into a command or a `Context:` / `Read:` / `Create:` line. Exit non-zero with no `Route:` or recovery under **Failures** → **Failure Path**; exit 80 → mapped MCP tool (**gh MCP fallback**); exit 81 → end turn, re-run block before any step **Route** is matched, its **Else** included. A flag still holding a literal `{PLACEHOLDER}` exits 2.
 - **CI wait turn-loop:** **If** a `bkit runs dispatch` block exits 81 (runtime cannot wait) or 80 (`gh` unavailable) → resolve the poll in the agent turn loop. Pass `--invocation="{INVOCATION}"` on every run of the block. Each orchestrator turn run once `bkit runs wait --pr={PR_NUMBER} --once` (on exit 80 read the PR's checks via `pull_request_read` instead), then record what it saw with `bkit runs handoff --invocation="{INVOCATION}" --repo={OWNER_REPO} --pr={PR_NUMBER} --head=<printed head> --branch={BRANCH} --result=<none|pending|success|failure|provider-error> --polls=1`. Follow the printed `nextAction`: `poll-again` → end turn and repeat; `retrigger`, `reconcile-retrigger` or `verdict` → re-run the block. The engine derives the attempts, errors and re-trigger state from the persisted rows; never supply a counter.
 - **Bounded correction:** **If** bkit prints effects = none and correctable = true (a guaranteed no-write rejection checked by the engine fill) → correct only the named error with `--correction-of=<rejected --operation>` and a fresh `--operation`. Allow at most two corrected retries per printed `scope`, with free replay of a counted operation. Resume the same sub-step only after `correction.verified`. **If** effects = uncertain → reconcile with the original `--operation` before correcting. A stricter command-specific route or limit wins.
 - **Deterministic bookkeeping:** Use the engine's validated execution context and artifact data for metadata, counts, paths and serialization. Agents supply substantive findings and judgments. Do not invent missing attribution or replace conflicting evidence with a guess.
diff --git a/.claude/commands/bkit-debug.md b/.claude/commands/bkit-debug.md
index 1c340697d..cc478bb41 100644
--- a/.claude/commands/bkit-debug.md
+++ b/.claude/commands/bkit-debug.md
@@ -34,7 +34,7 @@ description: "Debug Feature — Autonomous diagnosis and remediation"
   - Resume the interrupted sub-step after verification, without **Failure Path**.
 - **Recovery scope:** Repository code, bkit commands, test and gate failures keep their explicit recovery or failure routes.
 - **Placeholders:** Assert `{PLACEHOLDERS}` such as `{FID}`, `{YYYYMM}`, etc non-empty if required before making tool calls (`{ISSUE_ID}` may be empty). **Else** → **Failure Path**.
-- **Commands:** Blocks run `"{BKIT}" <noun> <verb> --flag=value`; `{BKIT}` = `bkit` printed by Step 1 `repo info`, until then `"$(dirname "$(git rev-parse --path-format=absolute --git-common-dir)")/node_modules/.bin/bkit"`. Stdout is `key: value` lines, nested keys indented under their parent (`a.b` = `b` under `a:`), lists of rows as tables: hold named keys under bare `UPPER_SNAKE` names, a `"quoted"` value without its quotes, and write a held name as `{VAR}` where it goes into a command or a `Context:` / `Read:` / `Create:` line. Exit non-zero with no `Route:` or recovery under **Failures** → **Failure Path**; exit 80 → mapped MCP tool (**gh MCP fallback**); exit 81 → end turn, re-run block. A flag still holding a literal `{PLACEHOLDER}` exits 2.
+- **Commands:** Blocks run `"{BKIT}" <noun> <verb> --flag=value`; `{BKIT}` = `bkit` printed by Step 1 `repo info`, until then `"$(dirname "$(git rev-parse --path-format=absolute --git-common-dir)")/node_modules/.bin/bkit"`. Stdout is `key: value` lines, nested keys indented under their parent (`a.b` = `b` under `a:`), lists of rows as tables: hold named keys under bare `UPPER_SNAKE` names, a `"quoted"` value without its quotes, and write a held name as `{VAR}` where it goes into a command or a `Context:` / `Read:` / `Create:` line. Exit non-zero with no `Route:` or recovery under **Failures** → **Failure Path**; exit 80 → mapped MCP tool (**gh MCP fallback**); exit 81 → end turn, re-run block before any step **Route** is matched, its **Else** included. A flag still holding a literal `{PLACEHOLDER}` exits 2.
 - **CI wait turn-loop:** **If** a `bkit runs dispatch` block exits 81 (runtime cannot wait) or 80 (`gh` unavailable) → resolve the poll in the agent turn loop. Pass `--invocation="{INVOCATION}"` on every run of the block. Each orchestrator turn run once `bkit runs wait --pr={PR_NUMBER} --once` (on exit 80 read the PR's checks via `pull_request_read` instead), then record what it saw with `bkit runs handoff --invocation="{INVOCATION}" --repo={OWNER_REPO} --pr={PR_NUMBER} --head=<printed head> --branch={BRANCH} --result=<none|pending|success|failure|provider-error> --polls=1`. Follow the printed `nextAction`: `poll-again` → end turn and repeat; `retrigger`, `reconcile-retrigger` or `verdict` → re-run the block. The engine derives the attempts, errors and re-trigger state from the persisted rows; never supply a counter.
 - **Bounded correction:** **If** bkit prints effects = none and correctable = true (a guaranteed no-write rejection checked by the engine fill) → correct only the named error with `--correction-of=<rejected --operation>` and a fresh `--operation`. Allow at most two corrected retries per printed `scope`, with free replay of a counted operation. Resume the same sub-step only after `correction.verified`. **If** effects = uncertain → reconcile with the original `--operation` before correcting. A stricter command-specific route or limit wins.
 - **Deterministic bookkeeping:** Use the engine's validated execution context and artifact data for metadata, counts, paths and serialization. Agents supply substantive findings and judgments. Do not invent missing attribution or replace conflicting evidence with a guess.
diff --git a/.claude/commands/bkit-design.md b/.claude/commands/bkit-design.md
index 2374a353e..ecb71f54e 100644
--- a/.claude/commands/bkit-design.md
+++ b/.claude/commands/bkit-design.md
@@ -34,7 +34,7 @@ description: "Design Feature — Autonomous design phase"
   - Resume the interrupted sub-step after verification, without **Failure Path**.
 - **Recovery scope:** Repository code, bkit commands, test and gate failures keep their explicit recovery or failure routes.
 - **Placeholders:** Assert `{PLACEHOLDERS}` such as `{FID}`, `{YYYYMM}`, etc non-empty if required before making tool calls (`{ISSUE_ID}` may be empty). **Else** → **Failure Path**.
-- **Commands:** Blocks run `"{BKIT}" <noun> <verb> --flag=value`; `{BKIT}` = `bkit` printed by Step 1 `repo info`, until then `"$(dirname "$(git rev-parse --path-format=absolute --git-common-dir)")/node_modules/.bin/bkit"`. Stdout is `key: value` lines, nested keys indented under their parent (`a.b` = `b` under `a:`), lists of rows as tables: hold named keys under bare `UPPER_SNAKE` names, a `"quoted"` value without its quotes, and write a held name as `{VAR}` where it goes into a command or a `Context:` / `Read:` / `Create:` line. Exit non-zero with no `Route:` or recovery under **Failures** → **Failure Path**; exit 80 → mapped MCP tool (**gh MCP fallback**); exit 81 → end turn, re-run block. A flag still holding a literal `{PLACEHOLDER}` exits 2.
+- **Commands:** Blocks run `"{BKIT}" <noun> <verb> --flag=value`; `{BKIT}` = `bkit` printed by Step 1 `repo info`, until then `"$(dirname "$(git rev-parse --path-format=absolute --git-common-dir)")/node_modules/.bin/bkit"`. Stdout is `key: value` lines, nested keys indented under their parent (`a.b` = `b` under `a:`), lists of rows as tables: hold named keys under bare `UPPER_SNAKE` names, a `"quoted"` value without its quotes, and write a held name as `{VAR}` where it goes into a command or a `Context:` / `Read:` / `Create:` line. Exit non-zero with no `Route:` or recovery under **Failures** → **Failure Path**; exit 80 → mapped MCP tool (**gh MCP fallback**); exit 81 → end turn, re-run block before any step **Route** is matched, its **Else** included. A flag still holding a literal `{PLACEHOLDER}` exits 2.
 - **Bounded correction:** **If** bkit prints effects = none and correctable = true (a guaranteed no-write rejection checked by the engine fill) → correct only the named error with `--correction-of=<rejected --operation>` and a fresh `--operation`. Allow at most two corrected retries per printed `scope`, with free replay of a counted operation. Resume the same sub-step only after `correction.verified`. **If** effects = uncertain → reconcile with the original `--operation` before correcting. A stricter command-specific route or limit wins.
 - **Deterministic bookkeeping:** Use the engine's validated execution context and artifact data for metadata, counts, paths and serialization. Agents supply substantive findings and judgments. Do not invent missing attribution or replace conflicting evidence with a guess.
 - **Recoverable execution errors:** Take each correction from verified evidence, and keep the correction budget across helper rewrites, tool switches and resume. Verify the required outputs before continuing; an unverified retry enters **Failure Path**.
diff --git a/.claude/commands/bkit-plan.md b/.claude/commands/bkit-plan.md
index 772d5c78e..3f0340902 100644
--- a/.claude/commands/bkit-plan.md
+++ b/.claude/commands/bkit-plan.md
@@ -34,7 +34,7 @@ description: "Plan Feature — Autonomous plan generation"
   - Resume the interrupted sub-step after verification, without **Failure Path**.
 - **Recovery scope:** Repository code, bkit commands, test and gate failures keep their explicit recovery or failure routes.
 - **Placeholders:** Assert `{PLACEHOLDERS}` such as `{FID}`, `{YYYYMM}`, `{PARENT_FID}`, `{PARENT_YYYYMM}`, etc non-empty if required before making tool calls (`{ISSUE_ID}` may be empty). **Else** → **Failure Path**.
-- **Commands:** Blocks run `"{BKIT}" <noun> <verb> --flag=value`; `{BKIT}` = `bkit` printed by Step 1 `repo info`, until then `"$(dirname "$(git rev-parse --path-format=absolute --git-common-dir)")/node_modules/.bin/bkit"`. Stdout is `key: value` lines, nested keys indented under their parent (`a.b` = `b` under `a:`), lists of rows as tables: hold named keys under bare `UPPER_SNAKE` names, a `"quoted"` value without its quotes, and write a held name as `{VAR}` where it goes into a command or a `Context:` / `Read:` / `Create:` line. Exit non-zero with no `Route:` or recovery under **Failures** → **Failure Path**; exit 80 → mapped MCP tool (**gh MCP fallback**); exit 81 → end turn, re-run block. A flag still holding a literal `{PLACEHOLDER}` exits 2.
+- **Commands:** Blocks run `"{BKIT}" <noun> <verb> --flag=value`; `{BKIT}` = `bkit` printed by Step 1 `repo info`, until then `"$(dirname "$(git rev-parse --path-format=absolute --git-common-dir)")/node_modules/.bin/bkit"`. Stdout is `key: value` lines, nested keys indented under their parent (`a.b` = `b` under `a:`), lists of rows as tables: hold named keys under bare `UPPER_SNAKE` names, a `"quoted"` value without its quotes, and write a held name as `{VAR}` where it goes into a command or a `Context:` / `Read:` / `Create:` line. Exit non-zero with no `Route:` or recovery under **Failures** → **Failure Path**; exit 80 → mapped MCP tool (**gh MCP fallback**); exit 81 → end turn, re-run block before any step **Route** is matched, its **Else** included. A flag still holding a literal `{PLACEHOLDER}` exits 2.
 - **Bounded correction:** **If** bkit prints effects = none and correctable = true (a guaranteed no-write rejection checked by the engine fill) → correct only the named error with `--correction-of=<rejected --operation>` and a fresh `--operation`. Allow at most two corrected retries per printed `scope`, with free replay of a counted operation. Resume the same sub-step only after `correction.verified`. **If** effects = uncertain → reconcile with the original `--operation` before correcting. A stricter command-specific route or limit wins.
 - **Deterministic bookkeeping:** Use the engine's validated execution context and artifact data for metadata, counts, paths and serialization. Agents supply substantive findings and judgments. Do not invent missing attribution or replace conflicting evidence with a guess.
 - **Recoverable execution errors:** Take each correction from verified evidence, and keep the correction budget across helper rewrites, tool switches and resume. Verify the required outputs before continuing; an unverified retry enters **Failure Path**.
diff --git a/.claude/commands/bkit-ship.md b/.claude/commands/bkit-ship.md
index ae5992da3..d1e3f49af 100644
--- a/.claude/commands/bkit-ship.md
+++ b/.claude/commands/bkit-ship.md
@@ -34,7 +34,7 @@ description: "Ship Feature — Autonomous merge and archive"
   - Resume the interrupted sub-step after verification, without **Failure Path**.
 - **Recovery scope:** Repository code, bkit commands, test and gate failures keep their explicit recovery or failure routes.
 - **Placeholders:** Assert `{PLACEHOLDERS}` such as `{FID}`, `{YYYYMM}`, etc non-empty if required before making tool calls (`{ISSUE_ID}` may be empty). **Else** → **Failure Path**.
-- **Commands:** Blocks run `"{BKIT}" <noun> <verb> --flag=value`; `{BKIT}` = `bkit` printed by Step 1 `repo info`, until then `"$(dirname "$(git rev-parse --path-format=absolute --git-common-dir)")/node_modules/.bin/bkit"`. Stdout is `key: value` lines, nested keys indented under their parent (`a.b` = `b` under `a:`), lists of rows as tables: hold named keys under bare `UPPER_SNAKE` names, a `"quoted"` value without its quotes, and write a held name as `{VAR}` where it goes into a command or a `Context:` / `Read:` / `Create:` line. Exit non-zero with no `Route:` or recovery under **Failures** → **Failure Path**; exit 80 → mapped MCP tool (**gh MCP fallback**); exit 81 → end turn, re-run block. A flag still holding a literal `{PLACEHOLDER}` exits 2.
+- **Commands:** Blocks run `"{BKIT}" <noun> <verb> --flag=value`; `{BKIT}` = `bkit` printed by Step 1 `repo info`, until then `"$(dirname "$(git rev-parse --path-format=absolute --git-common-dir)")/node_modules/.bin/bkit"`. Stdout is `key: value` lines, nested keys indented under their parent (`a.b` = `b` under `a:`), lists of rows as tables: hold named keys under bare `UPPER_SNAKE` names, a `"quoted"` value without its quotes, and write a held name as `{VAR}` where it goes into a command or a `Context:` / `Read:` / `Create:` line. Exit non-zero with no `Route:` or recovery under **Failures** → **Failure Path**; exit 80 → mapped MCP tool (**gh MCP fallback**); exit 81 → end turn, re-run block before any step **Route** is matched, its **Else** included. A flag still holding a literal `{PLACEHOLDER}` exits 2.
 - **Bounded correction:** **If** bkit prints effects = none and correctable = true (a guaranteed no-write rejection checked by the engine fill) → correct only the named error with `--correction-of=<rejected --operation>` and a fresh `--operation`. Allow at most two corrected retries per printed `scope`, with free replay of a counted operation. Resume the same sub-step only after `correction.verified`. **If** effects = uncertain → reconcile with the original `--operation` before correcting. A stricter command-specific route or limit wins.
 - **Deterministic bookkeeping:** Use the engine's validated execution context and artifact data for metadata, counts, paths and serialization. Agents supply substantive findings and judgments. Do not invent missing attribution or replace conflicting evidence with a guess.
 - **Recoverable execution errors:** Take each correction from verified evidence, and keep the correction budget across helper rewrites, tool switches and resume. Verify the required outputs before continuing; an unverified retry enters **Failure Path**.
diff --git a/.cursor/commands/bkit-auto.md b/.cursor/commands/bkit-auto.md
index db1b0b8cc..818326a64 100644
--- a/.cursor/commands/bkit-auto.md
+++ b/.cursor/commands/bkit-auto.md
@@ -33,7 +33,7 @@ Auto — Phase-routed dispatch of any bkit phase
   - Resume the interrupted sub-step after verification, without **Failure Path**.
 - **Recovery scope:** Repository code, bkit commands, test and gate failures keep their explicit recovery or failure routes.
 - **Placeholders:** Assert `{PLACEHOLDERS}` such as `{PHASE}`, `{ARG}`, `{FID}`, `{ISSUE_ID}`, `{OWNER_REPO}`, `{OWNER}`, `{REPO}`, `{BRANCH}`, `{PR_NUMBER}`, etc non-empty if required before making tool calls (`{ISSUE_ID}` only when tracker wired — empty under `none`). **Else** → **Failure Path**.
-- **Commands:** Blocks run `"{BKIT}" <noun> <verb> --flag=value`; `{BKIT}` = `bkit` printed by Step 1 `repo info`, until then `"$(dirname "$(git rev-parse --path-format=absolute --git-common-dir)")/node_modules/.bin/bkit"`. Stdout is `key: value` lines, nested keys indented under their parent (`a.b` = `b` under `a:`), lists of rows as tables: hold named keys under bare `UPPER_SNAKE` names, a `"quoted"` value without its quotes, and write a held name as `{VAR}` where it goes into a command or a `Context:` / `Read:` / `Create:` line. Exit non-zero with no `Route:` or recovery under **Failures** → **Failure Path**; exit 81 → end turn, re-run block. A flag still holding a literal `{PLACEHOLDER}` exits 2.
+- **Commands:** Blocks run `"{BKIT}" <noun> <verb> --flag=value`; `{BKIT}` = `bkit` printed by Step 1 `repo info`, until then `"$(dirname "$(git rev-parse --path-format=absolute --git-common-dir)")/node_modules/.bin/bkit"`. Stdout is `key: value` lines, nested keys indented under their parent (`a.b` = `b` under `a:`), lists of rows as tables: hold named keys under bare `UPPER_SNAKE` names, a `"quoted"` value without its quotes, and write a held name as `{VAR}` where it goes into a command or a `Context:` / `Read:` / `Create:` line. Exit non-zero with no `Route:` or recovery under **Failures** → **Failure Path**; exit 80 → mapped MCP tool (**gh MCP fallback**); exit 81 → end turn, re-run block before any step **Route** is matched, its **Else** included. A flag still holding a literal `{PLACEHOLDER}` exits 2.
 - **Bounded correction:** **If** bkit prints effects = none and correctable = true (a guaranteed no-write rejection checked by the engine fill) → correct only the named error with `--correction-of=<rejected --operation>` and a fresh `--operation`. Allow at most two corrected retries per printed `scope`, with free replay of a counted operation. Resume the same sub-step only after `correction.verified`. **If** effects = uncertain → reconcile with the original `--operation` before correcting. A stricter command-specific route or limit wins.
 - **Deterministic bookkeeping:** Use the engine's validated execution context and artifact data for metadata, counts, paths and serialization. Agents supply substantive findings and judgments. Do not invent missing attribution or replace conflicting evidence with a guess.
 - **Recoverable execution errors:** Take each correction from verified evidence, and keep the correction budget across helper rewrites, tool switches and resume. Verify the required outputs before continuing; an unverified retry enters **Failure Path**.
diff --git a/.cursor/commands/bkit-build.md b/.cursor/commands/bkit-build.md
index 6d9176e39..2b194bb4b 100644
--- a/.cursor/commands/bkit-build.md
+++ b/.cursor/commands/bkit-build.md
@@ -33,7 +33,7 @@ Build Feature — Autonomous implementation
   - Resume the interrupted sub-step after verification, without **Failure Path**.
 - **Recovery scope:** Repository code, bkit commands, test and gate failures keep their explicit recovery or failure routes.
 - **Placeholders:** Assert `{PLACEHOLDERS}` such as `{FID}`, `{YYYYMM}`, etc non-empty if required before making tool calls (`{ISSUE_ID}` may be empty). **Else** → **Failure Path**.
-- **Commands:** Blocks run `"{BKIT}" <noun> <verb> --flag=value`; `{BKIT}` = `bkit` printed by Step 1 `repo info`, until then `"$(dirname "$(git rev-parse --path-format=absolute --git-common-dir)")/node_modules/.bin/bkit"`. Stdout is `key: value` lines, nested keys indented under their parent (`a.b` = `b` under `a:`), lists of rows as tables: hold named keys under bare `UPPER_SNAKE` names, a `"quoted"` value without its quotes, and write a held name as `{VAR}` where it goes into a command or a `Context:` / `Read:` / `Create:` line. Exit non-zero with no `Route:` or recovery under **Failures** → **Failure Path**; exit 80 → mapped MCP tool (**gh MCP fallback**); exit 81 → end turn, re-run block. A flag still holding a literal `{PLACEHOLDER}` exits 2.
+- **Commands:** Blocks run `"{BKIT}" <noun> <verb> --flag=value`; `{BKIT}` = `bkit` printed by Step 1 `repo info`, until then `"$(dirname "$(git rev-parse --path-format=absolute --git-common-dir)")/node_modules/.bin/bkit"`. Stdout is `key: value` lines, nested keys indented under their parent (`a.b` = `b` under `a:`), lists of rows as tables: hold named keys under bare `UPPER_SNAKE` names, a `"quoted"` value without its quotes, and write a held name as `{VAR}` where it goes into a command or a `Context:` / `Read:` / `Create:` line. Exit non-zero with no `Route:` or recovery under **Failures** → **Failure Path**; exit 80 → mapped MCP tool (**gh MCP fallback**); exit 81 → end turn, re-run block before any step **Route** is matched, its **Else** included. A flag still holding a literal `{PLACEHOLDER}` exits 2.
 - **CI wait turn-loop:** **If** a `bkit runs dispatch` block exits 81 (runtime cannot wait) or 80 (`gh` unavailable) → resolve the poll in the agent turn loop. Pass `--invocation="{INVOCATION}"` on every run of the block. Each orchestrator turn run once `bkit runs wait --pr={PR_NUMBER} --once` (on exit 80 read the PR's checks via `pull_request_read` instead), then record what it saw with `bkit runs handoff --invocation="{INVOCATION}" --repo={OWNER_REPO} --pr={PR_NUMBER} --head=<printed head> --branch={BRANCH} --result=<none|pending|success|failure|provider-error> --polls=1`. Follow the printed `nextAction`: `poll-again` → end turn and repeat; `retrigger`, `reconcile-retrigger` or `verdict` → re-run the block. The engine derives the attempts, errors and re-trigger state from the persisted rows; never supply a counter.
 - **Bounded correction:** **If** bkit prints effects = none and correctable = true (a guaranteed no-write rejection checked by the engine fill) → correct only the named error with `--correction-of=<rejected --operation>` and a fresh `--operation`. Allow at most two corrected retries per printed `scope`, with free replay of a counted operation. Resume the same sub-step only after `correction.verified`. **If** effects = uncertain → reconcile with the original `--operation` before correcting. A stricter command-specific route or limit wins.
 - **Deterministic bookkeeping:** Use the engine's validated execution context and artifact data for metadata, counts, paths and serialization. Agents supply substantive findings and judgments. Do not invent missing attribution or replace conflicting evidence with a guess.
diff --git a/.cursor/commands/bkit-debug.md b/.cursor/commands/bkit-debug.md
index a6f140780..e4ca6ecc1 100644
--- a/.cursor/commands/bkit-debug.md
+++ b/.cursor/commands/bkit-debug.md
@@ -33,7 +33,7 @@ Debug Feature — Autonomous diagnosis and remediation
   - Resume the interrupted sub-step after verification, without **Failure Path**.
 - **Recovery scope:** Repository code, bkit commands, test and gate failures keep their explicit recovery or failure routes.
 - **Placeholders:** Assert `{PLACEHOLDERS}` such as `{FID}`, `{YYYYMM}`, etc non-empty if required before making tool calls (`{ISSUE_ID}` may be empty). **Else** → **Failure Path**.
-- **Commands:** Blocks run `"{BKIT}" <noun> <verb> --flag=value`; `{BKIT}` = `bkit` printed by Step 1 `repo info`, until then `"$(dirname "$(git rev-parse --path-format=absolute --git-common-dir)")/node_modules/.bin/bkit"`. Stdout is `key: value` lines, nested keys indented under their parent (`a.b` = `b` under `a:`), lists of rows as tables: hold named keys under bare `UPPER_SNAKE` names, a `"quoted"` value without its quotes, and write a held name as `{VAR}` where it goes into a command or a `Context:` / `Read:` / `Create:` line. Exit non-zero with no `Route:` or recovery under **Failures** → **Failure Path**; exit 80 → mapped MCP tool (**gh MCP fallback**); exit 81 → end turn, re-run block. A flag still holding a literal `{PLACEHOLDER}` exits 2.
+- **Commands:** Blocks run `"{BKIT}" <noun> <verb> --flag=value`; `{BKIT}` = `bkit` printed by Step 1 `repo info`, until then `"$(dirname "$(git rev-parse --path-format=absolute --git-common-dir)")/node_modules/.bin/bkit"`. Stdout is `key: value` lines, nested keys indented under their parent (`a.b` = `b` under `a:`), lists of rows as tables: hold named keys under bare `UPPER_SNAKE` names, a `"quoted"` value without its quotes, and write a held name as `{VAR}` where it goes into a command or a `Context:` / `Read:` / `Create:` line. Exit non-zero with no `Route:` or recovery under **Failures** → **Failure Path**; exit 80 → mapped MCP tool (**gh MCP fallback**); exit 81 → end turn, re-run block before any step **Route** is matched, its **Else** included. A flag still holding a literal `{PLACEHOLDER}` exits 2.
 - **CI wait turn-loop:** **If** a `bkit runs dispatch` block exits 81 (runtime cannot wait) or 80 (`gh` unavailable) → resolve the poll in the agent turn loop. Pass `--invocation="{INVOCATION}"` on every run of the block. Each orchestrator turn run once `bkit runs wait --pr={PR_NUMBER} --once` (on exit 80 read the PR's checks via `pull_request_read` instead), then record what it saw with `bkit runs handoff --invocation="{INVOCATION}" --repo={OWNER_REPO} --pr={PR_NUMBER} --head=<printed head> --branch={BRANCH} --result=<none|pending|success|failure|provider-error> --polls=1`. Follow the printed `nextAction`: `poll-again` → end turn and repeat; `retrigger`, `reconcile-retrigger` or `verdict` → re-run the block. The engine derives the attempts, errors and re-trigger state from the persisted rows; never supply a counter.
 - **Bounded correction:** **If** bkit prints effects = none and correctable = true (a guaranteed no-write rejection checked by the engine fill) → correct only the named error with `--correction-of=<rejected --operation>` and a fresh `--operation`. Allow at most two corrected retries per printed `scope`, with free replay of a counted operation. Resume the same sub-step only after `correction.verified`. **If** effects = uncertain → reconcile with the original `--operation` before correcting. A stricter command-specific route or limit wins.
 - **Deterministic bookkeeping:** Use the engine's validated execution context and artifact data for metadata, counts, paths and serialization. Agents supply substantive findings and judgments. Do not invent missing attribution or replace conflicting evidence with a guess.
diff --git a/.cursor/commands/bkit-design.md b/.cursor/commands/bkit-design.md
index c3ff6b7d9..55061190c 100644
--- a/.cursor/commands/bkit-design.md
+++ b/.cursor/commands/bkit-design.md
@@ -33,7 +33,7 @@ Design Feature — Autonomous design phase
   - Resume the interrupted sub-step after verification, without **Failure Path**.
 - **Recovery scope:** Repository code, bkit commands, test and gate failures keep their explicit recovery or failure routes.
 - **Placeholders:** Assert `{PLACEHOLDERS}` such as `{FID}`, `{YYYYMM}`, etc non-empty if required before making tool calls (`{ISSUE_ID}` may be empty). **Else** → **Failure Path**.
-- **Commands:** Blocks run `"{BKIT}" <noun> <verb> --flag=value`; `{BKIT}` = `bkit` printed by Step 1 `repo info`, until then `"$(dirname "$(git rev-parse --path-format=absolute --git-common-dir)")/node_modules/.bin/bkit"`. Stdout is `key: value` lines, nested keys indented under their parent (`a.b` = `b` under `a:`), lists of rows as tables: hold named keys under bare `UPPER_SNAKE` names, a `"quoted"` value without its quotes, and write a held name as `{VAR}` where it goes into a command or a `Context:` / `Read:` / `Create:` line. Exit non-zero with no `Route:` or recovery under **Failures** → **Failure Path**; exit 80 → mapped MCP tool (**gh MCP fallback**); exit 81 → end turn, re-run block. A flag still holding a literal `{PLACEHOLDER}` exits 2.
+- **Commands:** Blocks run `"{BKIT}" <noun> <verb> --flag=value`; `{BKIT}` = `bkit` printed by Step 1 `repo info`, until then `"$(dirname "$(git rev-parse --path-format=absolute --git-common-dir)")/node_modules/.bin/bkit"`. Stdout is `key: value` lines, nested keys indented under their parent (`a.b` = `b` under `a:`), lists of rows as tables: hold named keys under bare `UPPER_SNAKE` names, a `"quoted"` value without its quotes, and write a held name as `{VAR}` where it goes into a command or a `Context:` / `Read:` / `Create:` line. Exit non-zero with no `Route:` or recovery under **Failures** → **Failure Path**; exit 80 → mapped MCP tool (**gh MCP fallback**); exit 81 → end turn, re-run block before any step **Route** is matched, its **Else** included. A flag still holding a literal `{PLACEHOLDER}` exits 2.
 - **Bounded correction:** **If** bkit prints effects = none and correctable = true (a guaranteed no-write rejection checked by the engine fill) → correct only the named error with `--correction-of=<rejected --operation>` and a fresh `--operation`. Allow at most two corrected retries per printed `scope`, with free replay of a counted operation. Resume the same sub-step only after `correction.verified`. **If** effects = uncertain → reconcile with the original `--operation` before correcting. A stricter command-specific route or limit wins.
 - **Deterministic bookkeeping:** Use the engine's validated execution context and artifact data for metadata, counts, paths and serialization. Agents supply substantive findings and judgments. Do not invent missing attribution or replace conflicting evidence with a guess.
 - **Recoverable execution errors:** Take each correction from verified evidence, and keep the correction budget across helper rewrites, tool switches and resume. Verify the required outputs before continuing; an unverified retry enters **Failure Path**.
diff --git a/.cursor/commands/bkit-plan.md b/.cursor/commands/bkit-plan.md
index bbba6fd49..f23303329 100644
--- a/.cursor/commands/bkit-plan.md
+++ b/.cursor/commands/bkit-plan.md
@@ -33,7 +33,7 @@ Plan Feature — Autonomous plan generation
   - Resume the interrupted sub-step after verification, without **Failure Path**.
 - **Recovery scope:** Repository code, bkit commands, test and gate failures keep their explicit recovery or failure routes.
 - **Placeholders:** Assert `{PLACEHOLDERS}` such as `{FID}`, `{YYYYMM}`, `{PARENT_FID}`, `{PARENT_YYYYMM}`, etc non-empty if required before making tool calls (`{ISSUE_ID}` may be empty). **Else** → **Failure Path**.
-- **Commands:** Blocks run `"{BKIT}" <noun> <verb> --flag=value`; `{BKIT}` = `bkit` printed by Step 1 `repo info`, until then `"$(dirname "$(git rev-parse --path-format=absolute --git-common-dir)")/node_modules/.bin/bkit"`. Stdout is `key: value` lines, nested keys indented under their parent (`a.b` = `b` under `a:`), lists of rows as tables: hold named keys under bare `UPPER_SNAKE` names, a `"quoted"` value without its quotes, and write a held name as `{VAR}` where it goes into a command or a `Context:` / `Read:` / `Create:` line. Exit non-zero with no `Route:` or recovery under **Failures** → **Failure Path**; exit 80 → mapped MCP tool (**gh MCP fallback**); exit 81 → end turn, re-run block. A flag still holding a literal `{PLACEHOLDER}` exits 2.
+- **Commands:** Blocks run `"{BKIT}" <noun> <verb> --flag=value`; `{BKIT}` = `bkit` printed by Step 1 `repo info`, until then `"$(dirname "$(git rev-parse --path-format=absolute --git-common-dir)")/node_modules/.bin/bkit"`. Stdout is `key: value` lines, nested keys indented under their parent (`a.b` = `b` under `a:`), lists of rows as tables: hold named keys under bare `UPPER_SNAKE` names, a `"quoted"` value without its quotes, and write a held name as `{VAR}` where it goes into a command or a `Context:` / `Read:` / `Create:` line. Exit non-zero with no `Route:` or recovery under **Failures** → **Failure Path**; exit 80 → mapped MCP tool (**gh MCP fallback**); exit 81 → end turn, re-run block before any step **Route** is matched, its **Else** included. A flag still holding a literal `{PLACEHOLDER}` exits 2.
 - **Bounded correction:** **If** bkit prints effects = none and correctable = true (a guaranteed no-write rejection checked by the engine fill) → correct only the named error with `--correction-of=<rejected --operation>` and a fresh `--operation`. Allow at most two corrected retries per printed `scope`, with free replay of a counted operation. Resume the same sub-step only after `correction.verified`. **If** effects = uncertain → reconcile with the original `--operation` before correcting. A stricter command-specific route or limit wins.
 - **Deterministic bookkeeping:** Use the engine's validated execution context and artifact data for metadata, counts, paths and serialization. Agents supply substantive findings and judgments. Do not invent missing attribution or replace conflicting evidence with a guess.
 - **Recoverable execution errors:** Take each correction from verified evidence, and keep the correction budget across helper rewrites, tool switches and resume. Verify the required outputs before continuing; an unverified retry enters **Failure Path**.
diff --git a/.cursor/commands/bkit-ship.md b/.cursor/commands/bkit-ship.md
index e2829cbd0..275aa3af4 100644
--- a/.cursor/commands/bkit-ship.md
+++ b/.cursor/commands/bkit-ship.md
@@ -33,7 +33,7 @@ Ship Feature — Autonomous merge and archive
   - Resume the interrupted sub-step after verification, without **Failure Path**.
 - **Recovery scope:** Repository code, bkit commands, test and gate failures keep their explicit recovery or failure routes.
 - **Placeholders:** Assert `{PLACEHOLDERS}` such as `{FID}`, `{YYYYMM}`, etc non-empty if required before making tool calls (`{ISSUE_ID}` may be empty). **Else** → **Failure Path**.
-- **Commands:** Blocks run `"{BKIT}" <noun> <verb> --flag=value`; `{BKIT}` = `bkit` printed by Step 1 `repo info`, until then `"$(dirname "$(git rev-parse --path-format=absolute --git-common-dir)")/node_modules/.bin/bkit"`. Stdout is `key: value` lines, nested keys indented under their parent (`a.b` = `b` under `a:`), lists of rows as tables: hold named keys under bare `UPPER_SNAKE` names, a `"quoted"` value without its quotes, and write a held name as `{VAR}` where it goes into a command or a `Context:` / `Read:` / `Create:` line. Exit non-zero with no `Route:` or recovery under **Failures** → **Failure Path**; exit 80 → mapped MCP tool (**gh MCP fallback**); exit 81 → end turn, re-run block. A flag still holding a literal `{PLACEHOLDER}` exits 2.
+- **Commands:** Blocks run `"{BKIT}" <noun> <verb> --flag=value`; `{BKIT}` = `bkit` printed by Step 1 `repo info`, until then `"$(dirname "$(git rev-parse --path-format=absolute --git-common-dir)")/node_modules/.bin/bkit"`. Stdout is `key: value` lines, nested keys indented under their parent (`a.b` = `b` under `a:`), lists of rows as tables: hold named keys under bare `UPPER_SNAKE` names, a `"quoted"` value without its quotes, and write a held name as `{VAR}` where it goes into a command or a `Context:` / `Read:` / `Create:` line. Exit non-zero with no `Route:` or recovery under **Failures** → **Failure Path**; exit 80 → mapped MCP tool (**gh MCP fallback**); exit 81 → end turn, re-run block before any step **Route** is matched, its **Else** included. A flag still holding a literal `{PLACEHOLDER}` exits 2.
 - **Bounded correction:** **If** bkit prints effects = none and correctable = true (a guaranteed no-write rejection checked by the engine fill) → correct only the named error with `--correction-of=<rejected --operation>` and a fresh `--operation`. Allow at most two corrected retries per printed `scope`, with free replay of a counted operation. Resume the same sub-step only after `correction.verified`. **If** effects = uncertain → reconcile with the original `--operation` before correcting. A stricter command-specific route or limit wins.
 - **Deterministic bookkeeping:** Use the engine's validated execution context and artifact data for metadata, counts, paths and serialization. Agents supply substantive findings and judgments. Do not invent missing attribution or replace conflicting evidence with a guess.
 - **Recoverable execution errors:** Take each correction from verified evidence, and keep the correction budget across helper rewrites, tool switches and resume. Verify the required outputs before continuing; an unverified retry enters **Failure Path**.
diff --git a/.opencode/commands/bkit-auto.md b/.opencode/commands/bkit-auto.md
index dc20ac1a6..316e0b9c7 100644
--- a/.opencode/commands/bkit-auto.md
+++ b/.opencode/commands/bkit-auto.md
@@ -37,7 +37,7 @@ $ARGUMENTS
   - Resume the interrupted sub-step after verification, without **Failure Path**.
 - **Recovery scope:** Repository code, bkit commands, test and gate failures keep their explicit recovery or failure routes.
 - **Placeholders:** Assert `{PLACEHOLDERS}` such as `{PHASE}`, `{ARG}`, `{FID}`, `{ISSUE_ID}`, `{OWNER_REPO}`, `{OWNER}`, `{REPO}`, `{BRANCH}`, `{PR_NUMBER}`, etc non-empty if required before making tool calls (`{ISSUE_ID}` only when tracker wired — empty under `none`). **Else** → **Failure Path**.
-- **Commands:** Blocks run `"{BKIT}" <noun> <verb> --flag=value`; `{BKIT}` = `bkit` printed by Step 1 `repo info`, until then `"$(dirname "$(git rev-parse --path-format=absolute --git-common-dir)")/node_modules/.bin/bkit"`. Stdout is `key: value` lines, nested keys indented under their parent (`a.b` = `b` under `a:`), lists of rows as tables: hold named keys under bare `UPPER_SNAKE` names, a `"quoted"` value without its quotes, and write a held name as `{VAR}` where it goes into a command or a `Context:` / `Read:` / `Create:` line. Exit non-zero with no `Route:` or recovery under **Failures** → **Failure Path**; exit 81 → end turn, re-run block. A flag still holding a literal `{PLACEHOLDER}` exits 2.
+- **Commands:** Blocks run `"{BKIT}" <noun> <verb> --flag=value`; `{BKIT}` = `bkit` printed by Step 1 `repo info`, until then `"$(dirname "$(git rev-parse --path-format=absolute --git-common-dir)")/node_modules/.bin/bkit"`. Stdout is `key: value` lines, nested keys indented under their parent (`a.b` = `b` under `a:`), lists of rows as tables: hold named keys under bare `UPPER_SNAKE` names, a `"quoted"` value without its quotes, and write a held name as `{VAR}` where it goes into a command or a `Context:` / `Read:` / `Create:` line. Exit non-zero with no `Route:` or recovery under **Failures** → **Failure Path**; exit 80 → mapped MCP tool (**gh MCP fallback**); exit 81 → end turn, re-run block before any step **Route** is matched, its **Else** included. A flag still holding a literal `{PLACEHOLDER}` exits 2.
 - **Bounded correction:** **If** bkit prints effects = none and correctable = true (a guaranteed no-write rejection checked by the engine fill) → correct only the named error with `--correction-of=<rejected --operation>` and a fresh `--operation`. Allow at most two corrected retries per printed `scope`, with free replay of a counted operation. Resume the same sub-step only after `correction.verified`. **If** effects = uncertain → reconcile with the original `--operation` before correcting. A stricter command-specific route or limit wins.
 - **Deterministic bookkeeping:** Use the engine's validated execution context and artifact data for metadata, counts, paths and serialization. Agents supply substantive findings and judgments. Do not invent missing attribution or replace conflicting evidence with a guess.
 - **Recoverable execution errors:** Take each correction from verified evidence, and keep the correction budget across helper rewrites, tool switches and resume. Verify the required outputs before continuing; an unverified retry enters **Failure Path**.
diff --git a/.opencode/commands/bkit-build.md b/.opencode/commands/bkit-build.md
index a8a831bcc..a8e09a053 100644
--- a/.opencode/commands/bkit-build.md
+++ b/.opencode/commands/bkit-build.md
@@ -37,7 +37,7 @@ $ARGUMENTS
   - Resume the interrupted sub-step after verification, without **Failure Path**.
 - **Recovery scope:** Repository code, bkit commands, test and gate failures keep their explicit recovery or failure routes.
 - **Placeholders:** Assert `{PLACEHOLDERS}` such as `{FID}`, `{YYYYMM}`, etc non-empty if required before making tool calls (`{ISSUE_ID}` may be empty). **Else** → **Failure Path**.
-- **Commands:** Blocks run `"{BKIT}" <noun> <verb> --flag=value`; `{BKIT}` = `bkit` printed by Step 1 `repo info`, until then `"$(dirname "$(git rev-parse --path-format=absolute --git-common-dir)")/node_modules/.bin/bkit"`. Stdout is `key: value` lines, nested keys indented under their parent (`a.b` = `b` under `a:`), lists of rows as tables: hold named keys under bare `UPPER_SNAKE` names, a `"quoted"` value without its quotes, and write a held name as `{VAR}` where it goes into a command or a `Context:` / `Read:` / `Create:` line. Exit non-zero with no `Route:` or recovery under **Failures** → **Failure Path**; exit 80 → mapped MCP tool (**gh MCP fallback**); exit 81 → end turn, re-run block. A flag still holding a literal `{PLACEHOLDER}` exits 2.
+- **Commands:** Blocks run `"{BKIT}" <noun> <verb> --flag=value`; `{BKIT}` = `bkit` printed by Step 1 `repo info`, until then `"$(dirname "$(git rev-parse --path-format=absolute --git-common-dir)")/node_modules/.bin/bkit"`. Stdout is `key: value` lines, nested keys indented under their parent (`a.b` = `b` under `a:`), lists of rows as tables: hold named keys under bare `UPPER_SNAKE` names, a `"quoted"` value without its quotes, and write a held name as `{VAR}` where it goes into a command or a `Context:` / `Read:` / `Create:` line. Exit non-zero with no `Route:` or recovery under **Failures** → **Failure Path**; exit 80 → mapped MCP tool (**gh MCP fallback**); exit 81 → end turn, re-run block before any step **Route** is matched, its **Else** included. A flag still holding a literal `{PLACEHOLDER}` exits 2.
 - **CI wait turn-loop:** **If** a `bkit runs dispatch` block exits 81 (runtime cannot wait) or 80 (`gh` unavailable) → resolve the poll in the agent turn loop. Pass `--invocation="{INVOCATION}"` on every run of the block. Each orchestrator turn run once `bkit runs wait --pr={PR_NUMBER} --once` (on exit 80 read the PR's checks via `pull_request_read` instead), then record what it saw with `bkit runs handoff --invocation="{INVOCATION}" --repo={OWNER_REPO} --pr={PR_NUMBER} --head=<printed head> --branch={BRANCH} --result=<none|pending|success|failure|provider-error> --polls=1`. Follow the printed `nextAction`: `poll-again` → end turn and repeat; `retrigger`, `reconcile-retrigger` or `verdict` → re-run the block. The engine derives the attempts, errors and re-trigger state from the persisted rows; never supply a counter.
 - **Bounded correction:** **If** bkit prints effects = none and correctable = true (a guaranteed no-write rejection checked by the engine fill) → correct only the named error with `--correction-of=<rejected --operation>` and a fresh `--operation`. Allow at most two corrected retries per printed `scope`, with free replay of a counted operation. Resume the same sub-step only after `correction.verified`. **If** effects = uncertain → reconcile with the original `--operation` before correcting. A stricter command-specific route or limit wins.
 - **Deterministic bookkeeping:** Use the engine's validated execution context and artifact data for metadata, counts, paths and serialization. Agents supply substantive findings and judgments. Do not invent missing attribution or replace conflicting evidence with a guess.
diff --git a/.opencode/commands/bkit-debug.md b/.opencode/commands/bkit-debug.md
index 59b2f7787..48a6e47c3 100644
--- a/.opencode/commands/bkit-debug.md
+++ b/.opencode/commands/bkit-debug.md
@@ -37,7 +37,7 @@ $ARGUMENTS
   - Resume the interrupted sub-step after verification, without **Failure Path**.
 - **Recovery scope:** Repository code, bkit commands, test and gate failures keep their explicit recovery or failure routes.
 - **Placeholders:** Assert `{PLACEHOLDERS}` such as `{FID}`, `{YYYYMM}`, etc non-empty if required before making tool calls (`{ISSUE_ID}` may be empty). **Else** → **Failure Path**.
-- **Commands:** Blocks run `"{BKIT}" <noun> <verb> --flag=value`; `{BKIT}` = `bkit` printed by Step 1 `repo info`, until then `"$(dirname "$(git rev-parse --path-format=absolute --git-common-dir)")/node_modules/.bin/bkit"`. Stdout is `key: value` lines, nested keys indented under their parent (`a.b` = `b` under `a:`), lists of rows as tables: hold named keys under bare `UPPER_SNAKE` names, a `"quoted"` value without its quotes, and write a held name as `{VAR}` where it goes into a command or a `Context:` / `Read:` / `Create:` line. Exit non-zero with no `Route:` or recovery under **Failures** → **Failure Path**; exit 80 → mapped MCP tool (**gh MCP fallback**); exit 81 → end turn, re-run block. A flag still holding a literal `{PLACEHOLDER}` exits 2.
+- **Commands:** Blocks run `"{BKIT}" <noun> <verb> --flag=value`; `{BKIT}` = `bkit` printed by Step 1 `repo info`, until then `"$(dirname "$(git rev-parse --path-format=absolute --git-common-dir)")/node_modules/.bin/bkit"`. Stdout is `key: value` lines, nested keys indented under their parent (`a.b` = `b` under `a:`), lists of rows as tables: hold named keys under bare `UPPER_SNAKE` names, a `"quoted"` value without its quotes, and write a held name as `{VAR}` where it goes into a command or a `Context:` / `Read:` / `Create:` line. Exit non-zero with no `Route:` or recovery under **Failures** → **Failure Path**; exit 80 → mapped MCP tool (**gh MCP fallback**); exit 81 → end turn, re-run block before any step **Route** is matched, its **Else** included. A flag still holding a literal `{PLACEHOLDER}` exits 2.
 - **CI wait turn-loop:** **If** a `bkit runs dispatch` block exits 81 (runtime cannot wait) or 80 (`gh` unavailable) → resolve the poll in the agent turn loop. Pass `--invocation="{INVOCATION}"` on every run of the block. Each orchestrator turn run once `bkit runs wait --pr={PR_NUMBER} --once` (on exit 80 read the PR's checks via `pull_request_read` instead), then record what it saw with `bkit runs handoff --invocation="{INVOCATION}" --repo={OWNER_REPO} --pr={PR_NUMBER} --head=<printed head> --branch={BRANCH} --result=<none|pending|success|failure|provider-error> --polls=1`. Follow the printed `nextAction`: `poll-again` → end turn and repeat; `retrigger`, `reconcile-retrigger` or `verdict` → re-run the block. The engine derives the attempts, errors and re-trigger state from the persisted rows; never supply a counter.
 - **Bounded correction:** **If** bkit prints effects = none and correctable = true (a guaranteed no-write rejection checked by the engine fill) → correct only the named error with `--correction-of=<rejected --operation>` and a fresh `--operation`. Allow at most two corrected retries per printed `scope`, with free replay of a counted operation. Resume the same sub-step only after `correction.verified`. **If** effects = uncertain → reconcile with the original `--operation` before correcting. A stricter command-specific route or limit wins.
 - **Deterministic bookkeeping:** Use the engine's validated execution context and artifact data for metadata, counts, paths and serialization. Agents supply substantive findings and judgments. Do not invent missing attribution or replace conflicting evidence with a guess.
diff --git a/.opencode/commands/bkit-design.md b/.opencode/commands/bkit-design.md
index 11b2a3598..9e7ff493a 100644
--- a/.opencode/commands/bkit-design.md
+++ b/.opencode/commands/bkit-design.md
@@ -37,7 +37,7 @@ $ARGUMENTS
   - Resume the interrupted sub-step after verification, without **Failure Path**.
 - **Recovery scope:** Repository code, bkit commands, test and gate failures keep their explicit recovery or failure routes.
 - **Placeholders:** Assert `{PLACEHOLDERS}` such as `{FID}`, `{YYYYMM}`, etc non-empty if required before making tool calls (`{ISSUE_ID}` may be empty). **Else** → **Failure Path**.
-- **Commands:** Blocks run `"{BKIT}" <noun> <verb> --flag=value`; `{BKIT}` = `bkit` printed by Step 1 `repo info`, until then `"$(dirname "$(git rev-parse --path-format=absolute --git-common-dir)")/node_modules/.bin/bkit"`. Stdout is `key: value` lines, nested keys indented under their parent (`a.b` = `b` under `a:`), lists of rows as tables: hold named keys under bare `UPPER_SNAKE` names, a `"quoted"` value without its quotes, and write a held name as `{VAR}` where it goes into a command or a `Context:` / `Read:` / `Create:` line. Exit non-zero with no `Route:` or recovery under **Failures** → **Failure Path**; exit 80 → mapped MCP tool (**gh MCP fallback**); exit 81 → end turn, re-run block. A flag still holding a literal `{PLACEHOLDER}` exits 2.
+- **Commands:** Blocks run `"{BKIT}" <noun> <verb> --flag=value`; `{BKIT}` = `bkit` printed by Step 1 `repo info`, until then `"$(dirname "$(git rev-parse --path-format=absolute --git-common-dir)")/node_modules/.bin/bkit"`. Stdout is `key: value` lines, nested keys indented under their parent (`a.b` = `b` under `a:`), lists of rows as tables: hold named keys under bare `UPPER_SNAKE` names, a `"quoted"` value without its quotes, and write a held name as `{VAR}` where it goes into a command or a `Context:` / `Read:` / `Create:` line. Exit non-zero with no `Route:` or recovery under **Failures** → **Failure Path**; exit 80 → mapped MCP tool (**gh MCP fallback**); exit 81 → end turn, re-run block before any step **Route** is matched, its **Else** included. A flag still holding a literal `{PLACEHOLDER}` exits 2.
 - **Bounded correction:** **If** bkit prints effects = none and correctable = true (a guaranteed no-write rejection checked by the engine fill) → correct only the named error with `--correction-of=<rejected --operation>` and a fresh `--operation`. Allow at most two corrected retries per printed `scope`, with free replay of a counted operation. Resume the same sub-step only after `correction.verified`. **If** effects = uncertain → reconcile with the original `--operation` before correcting. A stricter command-specific route or limit wins.
 - **Deterministic bookkeeping:** Use the engine's validated execution context and artifact data for metadata, counts, paths and serialization. Agents supply substantive findings and judgments. Do not invent missing attribution or replace conflicting evidence with a guess.
 - **Recoverable execution errors:** Take each correction from verified evidence, and keep the correction budget across helper rewrites, tool switches and resume. Verify the required outputs before continuing; an unverified retry enters **Failure Path**.
diff --git a/.opencode/commands/bkit-plan.md b/.opencode/commands/bkit-plan.md
index 2d74e9a8a..03fbc5fe6 100644
--- a/.opencode/commands/bkit-plan.md
+++ b/.opencode/commands/bkit-plan.md
@@ -37,7 +37,7 @@ $ARGUMENTS
   - Resume the interrupted sub-step after verification, without **Failure Path**.
 - **Recovery scope:** Repository code, bkit commands, test and gate failures keep their explicit recovery or failure routes.
 - **Placeholders:** Assert `{PLACEHOLDERS}` such as `{FID}`, `{YYYYMM}`, `{PARENT_FID}`, `{PARENT_YYYYMM}`, etc non-empty if required before making tool calls (`{ISSUE_ID}` may be empty). **Else** → **Failure Path**.
-- **Commands:** Blocks run `"{BKIT}" <noun> <verb> --flag=value`; `{BKIT}` = `bkit` printed by Step 1 `repo info`, until then `"$(dirname "$(git rev-parse --path-format=absolute --git-common-dir)")/node_modules/.bin/bkit"`. Stdout is `key: value` lines, nested keys indented under their parent (`a.b` = `b` under `a:`), lists of rows as tables: hold named keys under bare `UPPER_SNAKE` names, a `"quoted"` value without its quotes, and write a held name as `{VAR}` where it goes into a command or a `Context:` / `Read:` / `Create:` line. Exit non-zero with no `Route:` or recovery under **Failures** → **Failure Path**; exit 80 → mapped MCP tool (**gh MCP fallback**); exit 81 → end turn, re-run block. A flag still holding a literal `{PLACEHOLDER}` exits 2.
+- **Commands:** Blocks run `"{BKIT}" <noun> <verb> --flag=value`; `{BKIT}` = `bkit` printed by Step 1 `repo info`, until then `"$(dirname "$(git rev-parse --path-format=absolute --git-common-dir)")/node_modules/.bin/bkit"`. Stdout is `key: value` lines, nested keys indented under their parent (`a.b` = `b` under `a:`), lists of rows as tables: hold named keys under bare `UPPER_SNAKE` names, a `"quoted"` value without its quotes, and write a held name as `{VAR}` where it goes into a command or a `Context:` / `Read:` / `Create:` line. Exit non-zero with no `Route:` or recovery under **Failures** → **Failure Path**; exit 80 → mapped MCP tool (**gh MCP fallback**); exit 81 → end turn, re-run block before any step **Route** is matched, its **Else** included. A flag still holding a literal `{PLACEHOLDER}` exits 2.
 - **Bounded correction:** **If** bkit prints effects = none and correctable = true (a guaranteed no-write rejection checked by the engine fill) → correct only the named error with `--correction-of=<rejected --operation>` and a fresh `--operation`. Allow at most two corrected retries per printed `scope`, with free replay of a counted operation. Resume the same sub-step only after `correction.verified`. **If** effects = uncertain → reconcile with the original `--operation` before correcting. A stricter command-specific route or limit wins.
 - **Deterministic bookkeeping:** Use the engine's validated execution context and artifact data for metadata, counts, paths and serialization. Agents supply substantive findings and judgments. Do not invent missing attribution or replace conflicting evidence with a guess.
 - **Recoverable execution errors:** Take each correction from verified evidence, and keep the correction budget across helper rewrites, tool switches and resume. Verify the required outputs before continuing; an unverified retry enters **Failure Path**.
diff --git a/.opencode/commands/bkit-ship.md b/.opencode/commands/bkit-ship.md
index e3fc62c16..e60963fa7 100644
--- a/.opencode/commands/bkit-ship.md
+++ b/.opencode/commands/bkit-ship.md
@@ -37,7 +37,7 @@ $ARGUMENTS
   - Resume the interrupted sub-step after verification, without **Failure Path**.
 - **Recovery scope:** Repository code, bkit commands, test and gate failures keep their explicit recovery or failure routes.
 - **Placeholders:** Assert `{PLACEHOLDERS}` such as `{FID}`, `{YYYYMM}`, etc non-empty if required before making tool calls (`{ISSUE_ID}` may be empty). **Else** → **Failure Path**.
-- **Commands:** Blocks run `"{BKIT}" <noun> <verb> --flag=value`; `{BKIT}` = `bkit` printed by Step 1 `repo info`, until then `"$(dirname "$(git rev-parse --path-format=absolute --git-common-dir)")/node_modules/.bin/bkit"`. Stdout is `key: value` lines, nested keys indented under their parent (`a.b` = `b` under `a:`), lists of rows as tables: hold named keys under bare `UPPER_SNAKE` names, a `"quoted"` value without its quotes, and write a held name as `{VAR}` where it goes into a command or a `Context:` / `Read:` / `Create:` line. Exit non-zero with no `Route:` or recovery under **Failures** → **Failure Path**; exit 80 → mapped MCP tool (**gh MCP fallback**); exit 81 → end turn, re-run block. A flag still holding a literal `{PLACEHOLDER}` exits 2.
+- **Commands:** Blocks run `"{BKIT}" <noun> <verb> --flag=value`; `{BKIT}` = `bkit` printed by Step 1 `repo info`, until then `"$(dirname "$(git rev-parse --path-format=absolute --git-common-dir)")/node_modules/.bin/bkit"`. Stdout is `key: value` lines, nested keys indented under their parent (`a.b` = `b` under `a:`), lists of rows as tables: hold named keys under bare `UPPER_SNAKE` names, a `"quoted"` value without its quotes, and write a held name as `{VAR}` where it goes into a command or a `Context:` / `Read:` / `Create:` line. Exit non-zero with no `Route:` or recovery under **Failures** → **Failure Path**; exit 80 → mapped MCP tool (**gh MCP fallback**); exit 81 → end turn, re-run block before any step **Route** is matched, its **Else** included. A flag still holding a literal `{PLACEHOLDER}` exits 2.
 - **Bounded correction:** **If** bkit prints effects = none and correctable = true (a guaranteed no-write rejection checked by the engine fill) → correct only the named error with `--correction-of=<rejected --operation>` and a fresh `--operation`. Allow at most two corrected retries per printed `scope`, with free replay of a counted operation. Resume the same sub-step only after `correction.verified`. **If** effects = uncertain → reconcile with the original `--operation` before correcting. A stricter command-specific route or limit wins.
 - **Deterministic bookkeeping:** Use the engine's validated execution context and artifact data for metadata, counts, paths and serialization. Agents supply substantive findings and judgments. Do not invent missing attribution or replace conflicting evidence with a guess.
 - **Recoverable execution errors:** Take each correction from verified evidence, and keep the correction budget across helper rewrites, tool switches and resume. Verify the required outputs before continuing; an unverified retry enters **Failure Path**.
diff --git a/DETAILS.md b/DETAILS.md
index e115457be..089f246c4 100644
--- a/DETAILS.md
+++ b/DETAILS.md
@@ -349,7 +349,7 @@ flowchart LR
   subgraph gn_bkit_core_engine[".bkit/core/engine"]
     n_bkit_core_engine_checks["checks<br/>372 symbols · 19 files"]
     n_bkit_core_engine_cli["cli<br/>33 symbols · 1 files"]
-    n_bkit_core_engine_commands["commands<br/>2771 symbols · 66 files"]
+    n_bkit_core_engine_commands["commands<br/>2773 symbols · 66 files"]
     n_bkit_core_engine_install["install<br/>580 symbols · 22 files"]
     n_bkit_core_engine_ledgers["ledgers<br/>298 symbols · 6 files"]
     n_bkit_core_engine_render["render<br/>73 symbols · 4 files"]
@@ -357,7 +357,7 @@ flowchart LR
     n_bkit_core_engine_tools["tools<br/>193 symbols · 4 files"]
   end
   nscripts_harvest["scripts/harvest<br/>178 symbols · 4 files"]
-  n_bkit_core_engine_commands -->|641| n_bkit_core_engine_ledgers
+  n_bkit_core_engine_commands -->|642| n_bkit_core_engine_ledgers
   n_bkit_core_engine_commands -->|535| n_bkit_core_engine_shared
   n_bkit_core_engine_commands -->|263| n_bkit_core_engine_install
   n_bkit_core_engine_install -->|212| n_bkit_core_engine_shared
diff --git a/dist/commands/workflow/decisions.js b/dist/commands/workflow/decisions.js
index 35b7e8582..348740c3b 100644
--- a/dist/commands/workflow/decisions.js
+++ b/dist/commands/workflow/decisions.js
@@ -281,6 +281,42 @@ function earlierUsedUpPause(decision, title, decisionText) {
 }
 /** One `decision-answer` row for question `q` of the decision file. */
 const answerRow = (file, cwd, q, answer, by, extra = {}) => appendRow(file, cwd, { type: "decision-answer", q, answer, by, ...extra });
+/**
+ * The gate re-run an earlier `--by=rerun` answer already started: the pause's only answer since its
+ * last `decision-counts` row is the engine's `rerun` Q1 and no `build-decision` row names the file.
+ */
+function interruptedGateRerun(file) {
+    const statusFile = path.join(path.dirname(file), "status.jsonl");
+    const text = readIf(statusFile);
+    if (text === null)
+        return null;
+    const parsed = parseStatusLines(text, statusFile);
+    if ("line" in parsed)
+        return null;
+    const start = parsed.rows
+        .map((r) => r.type === "workflow-started" && r.workflow === "build")
+        .lastIndexOf(true);
+    const active = parsed.rows.slice(start + 1);
+    const sameFile = (r) => typeof r.file === "string" &&
+        path.resolve(path.dirname(statusFile), path.basename(r.file)) === path.resolve(file);
+    const counts = active.filter((r) => r.type === "decision-counts" && sameFile(r)).at(-1);
+    if (counts === undefined)
+        return null;
+    const answers = active
+        .slice(active.indexOf(counts) + 1)
+        .filter((r) => r.type === "decision-answer" && sameFile(r));
+    const [only] = answers;
+    if (answers.length !== 1 || only.by !== "rerun" || only.q !== 1)
+        return null;
+    const named = active.some((r) => r.type === "step-done" &&
+        r.step === "build-decision" &&
+        Array.isArray(r.artifacts) &&
+        r.artifacts.some((a) => typeof a === "string" && path.basename(a) === path.basename(file)));
+    if (named)
+        return null;
+    const at = gateRerunAtCounts(readIf, file);
+    return at.gateRerun && at.rerunFrom !== null ? at : null;
+}
 /** `--by=rerun`: answers the loop question `Try again` of an open red-gate pause; a usage error when the pause does not qualify. */
 function answerRerun(file, cwd) {
     const name = path.basename(file);
@@ -1445,27 +1481,30 @@ export const decisionsCommand = {
                     if (refused !== null)
                         return refuse(refused);
                     const g = gateRerun({ gate: header.Gate ?? null, status: pauseStatus(readIf, file), from }, readIf, file);
-                    if (!g.gateRerun || g.rerunFrom === null)
+                    const interrupted = g.gateRerun ? null : interruptedGateRerun(file);
+                    if ((!g.gateRerun || g.rerunFrom === null) && interrupted === null)
                         throw new CommandError(EXIT.USAGE, `${path.basename(file)} is not an open pause that only asks to retry a red gate`);
                     if (onVerifyOrHolistic && live === null)
                         return recover();
-                    answerRerun(file, ctx.cwd);
-                    const target = resolveDecisionTarget("build", g.rerunFrom, undefined, { openTakeover });
+                    if (interrupted === null)
+                        answerRerun(file, ctx.cwd);
+                    const rerunFrom = (interrupted ?? g).rerunFrom;
+                    const target = resolveDecisionTarget("build", rerunFrom, undefined, { openTakeover });
                     ctx.emit({
                         ...base,
-                        route: g.rerunFrom,
-                        record: g.rerunFrom,
+                        route: rerunFrom,
+                        record: rerunFrom,
                         step: target,
                         number: stepAt(target).number,
                         subStep: target === "build-plan-tasks"
                             ? 1
-                            : g.rerunFrom === "verify"
+                            : rerunFrom === "verify"
                                 ? 7
-                                : g.rerunFrom === "holistic"
+                                : rerunFrom === "holistic"
                                     ? 4
                                     : 1,
                         gateRerun: true,
-                        rerunFrom: g.rerunFrom,
+                        rerunFrom: rerunFrom,
                         recovery: false,
                     });
                     return EXIT.OK;
diff --git a/docs/capabilities.md b/docs/capabilities.md
index 109b2ff6f..c60e3d20e 100644
--- a/docs/capabilities.md
+++ b/docs/capabilities.md
@@ -127,7 +127,7 @@ flowchart LR
   subgraph gn_bkit_core_engine[".bkit/core/engine"]
     n_bkit_core_engine_checks["checks<br/>372 symbols · 19 files"]
     n_bkit_core_engine_cli["cli<br/>33 symbols · 1 files"]
-    n_bkit_core_engine_commands["commands<br/>2771 symbols · 66 files"]
+    n_bkit_core_engine_commands["commands<br/>2773 symbols · 66 files"]
     n_bkit_core_engine_install["install<br/>580 symbols · 22 files"]
     n_bkit_core_engine_ledgers["ledgers<br/>298 symbols · 6 files"]
     n_bkit_core_engine_render["render<br/>73 symbols · 4 files"]
@@ -135,7 +135,7 @@ flowchart LR
     n_bkit_core_engine_tools["tools<br/>193 symbols · 4 files"]
   end
   nscripts_harvest["scripts/harvest<br/>178 symbols · 4 files"]
-  n_bkit_core_engine_commands -->|641| n_bkit_core_engine_ledgers
+  n_bkit_core_engine_commands -->|642| n_bkit_core_engine_ledgers
   n_bkit_core_engine_commands -->|535| n_bkit_core_engine_shared
   n_bkit_core_engine_commands -->|263| n_bkit_core_engine_install
   n_bkit_core_engine_install -->|212| n_bkit_core_engine_shared
@@ -286,7 +286,7 @@ flowchart LR
         n_bkit_core_engine_commands_workflow_completeness["completeness<br/>5 symbols · 1 files"]
         n_bkit_core_engine_commands_workflow_context["context<br/>102 symbols · 1 files"]
         n_bkit_core_engine_commands_workflow_counters["counters<br/>53 symbols · 1 files"]
-        n_bkit_core_engine_commands_workflow_decisions["decisions<br/>47 symbols · 1 files"]
+        n_bkit_core_engine_commands_workflow_decisions["decisions<br/>49 symbols · 1 files"]
         n_bkit_core_engine_commands_workflow_disk["disk<br/>56 symbols · 1 files"]
         n_bkit_core_engine_commands_workflow_fids["fids<br/>63 symbols · 1 files"]
         n_bkit_core_engine_commands_workflow_guard["guard<br/>12 symbols · 1 files"]
@@ -371,7 +371,7 @@ flowchart LR
   n_bkit_core_engine_commands_workflow_workflows -->|54| n_bkit_core_engine_commands_workflow_run_facts
   n_bkit_core_engine_commands_workflow_prs -->|52| n_bkit_core_engine_commands_lib
   n_bkit_core_engine_commands_workflow_ledgers -->|46| n_bkit_core_engine_ledgers_status
-  n_bkit_core_engine_commands_workflow_decisions -->|44| n_bkit_core_engine_commands_workflow_open_decision
+  n_bkit_core_engine_commands_workflow_decisions -->|45| n_bkit_core_engine_commands_workflow_open_decision
   n_bkit_core_engine_commands_workflow_issues -->|42| n_bkit_core_engine_commands_workflow_tracker
   n_bkit_core_engine_commands_workflow_tests_base -->|39| n_bkit_core_engine_commands_workflow_junit
   n_bkit_core_engine_commands_ci_ci -->|38| n_bkit_core_engine_commands_lib
@@ -456,6 +456,7 @@ flowchart LR
   n_bkit_core_engine_commands_install_upgrade -->|14| n_bkit_core_engine_install_cloud_env
   n_bkit_core_engine_commands_workflow_branches -->|14| n_bkit_core_engine_commands_workflow_prs
   n_bkit_core_engine_commands_workflow_context -->|14| n_bkit_core_engine_commands_workflow_status
+  n_bkit_core_engine_commands_workflow_decisions -->|14| n_bkit_core_engine_ledgers_status
   n_bkit_core_engine_commands_workflow_roadmap -->|14| n_bkit_core_engine_commands_lib
   n_bkit_core_engine_commands_workflow_status -->|14| n_bkit_core_engine_commands_workflow_review_findings
   n_bkit_core_engine_install_modules_claude -->|14| n_bkit_core_engine_install_write
@@ -464,7 +465,6 @@ flowchart LR
   n_bkit_core_engine_commands_ci_push_gate -->|13| n_bkit_core_engine_commands_lib
   n_bkit_core_engine_commands_workflow_challenge -->|13| n_bkit_core_engine_commands_workflow_plan_blocks
   n_bkit_core_engine_commands_workflow_counters -->|13| n_bkit_core_engine_shared_settings
-  n_bkit_core_engine_commands_workflow_decisions -->|13| n_bkit_core_engine_ledgers_status
   n_bkit_core_engine_commands_workflow_ledgers -->|13| n_bkit_core_engine_commands_workflow_plan_blocks
   n_bkit_core_engine_commands_workflow_open_decision -->|13| n_bkit_core_engine_ledgers_status
   n_bkit_core_engine_commands_workflow_run_facts -->|13| n_bkit_core_engine_commands_workflow_time_split
@@ -877,7 +877,7 @@ flowchart LR
   linkStyle 95 stroke:#59636e,stroke-width:6px
   linkStyle 96 stroke:#59636e,stroke-width:6px
   linkStyle 97 stroke:#59636e,stroke-width:6px
-  linkStyle 98 stroke:#59636eb3,stroke-width:3px
+  linkStyle 98 stroke:#59636e,stroke-width:6px
   linkStyle 99 stroke:#59636eb3,stroke-width:3px
   linkStyle 100 stroke:#59636eb3,stroke-width:3px
   linkStyle 101 stroke:#59636eb3,stroke-width:3px
diff --git a/docs/deferrals.jsonl b/docs/deferrals.jsonl
index 229e8df85..be18bd0e1 100644
--- a/docs/deferrals.jsonl
+++ b/docs/deferrals.jsonl
@@ -915,3 +915,5 @@
 {"schema":3,"ts":1798209905233,"firstTs":1798209308443,"updates":3,"kind":"deferral","key":"1289-cursor-owner-answer-docs-wait-on-live-probes","repo":"cbartens/bkit","bkit":{"version":"6.3.0"},"by":{"workflow":"ship","step":"ship-deferred-sweep"},"references":["1289","docs/plans/202612/1289-cursor-ignores-bkit-plan.md TASK 5","1289-live-cursor-checks-deferred-to-owner-use","docs/plans/202612/logs/1289-cursor-ignores-bkit/deferred-sweep-2.md","docs/security.md:22",".bkit/core/.bkit/providers.md:322",".bkit/core/.bkit/providers.md:352",".bkit/core/.bkit/prompts.md:488","Q126"],"type":"issue","category":"docs","severity":"MEDIUM","reason":"hard-blocked","summary":"Cursor owner-answer wording in docs/security.md:22 still says Cursor runs no bkit hook; the rewrite waits on Task 5's live Cursor probes, and providers.md:322/352 and prompts.md:488 get re-checked then.","description":"Issue #1289 makes Cursor load bkit's hooks again, so docs/security.md:22, which still says Cursor runs no bkit hook today, is now out of date. It is the only stale line: Task 4 already rewrote .bkit/core/.bkit/providers.md:322 and :352 and .bkit/core/.bkit/prompts.md:488, which only need re-checking against what the probes show. The correct replacement for docs/security.md:22 says whether the owner-answer command raises a prompt or is refused on Cursor IDE and Cursor CLI, and only the six live probes of #1282 comment 7879524096 can show that. Blocker: those probes need a person running Cursor IDE and CLI, which no agent can drive, and the probes were deferred to the owner (Q126 D) under the open deferral 1289-live-cursor-checks-deferred-to-owner-use. Rewriting the line before the probes would state a behaviour nobody has observed.","remediation":"After the owner runs the six probes of #1282 comment 7879524096 (Task 5), replace the Cursor verdict in docs/security.md:22 with the observed behaviour, re-check .bkit/core/.bkit/providers.md:322 and :352 and .bkit/core/.bkit/prompts.md:488 against it, run bkit upgrade if any of those change, and close this row with the commit.","status":"OPEN"}
 {"schema":3,"ts":1798245205891,"firstTs":1798153375221,"updates":2,"kind":"deferral","key":"1289-live-cursor-checks-deferred-to-owner-use","repo":"cbartens/bkit","bkit":{"version":"6.3.0"},"by":{"workflow":"utility","step":"utility:cursor-owner-answer"},"references":["1289","719-live-checks-deferred-to-owner-use","https://github.com/cbartens/bkit/issues/1289#issuecomment-8036923555","https://github.com/cbartens/bkit/issues/1282#issuecomment-7879524096","Q126","1234-cursor-asks-for-the-owner-answer-in-managed-runs"],"type":"issue","category":"testing","severity":"MEDIUM","reason":"hard-blocked","status":"OPEN","summary":"Live Cursor checks of the fixed hooks.json and of the owner-answer prompt are left to the owner's own use.","description":"Blocked by the need for a person at Cursor's approval card: an agent cannot click Allow or Run Everything in Cursor. Two live checks remain. (1) Open a consumer repo in Cursor IDE, confirm Customize -> Hooks lists all 7 bkit hooks from .cursor/hooks.json and that git push --force is hard-denied. (2) Run the six owner-answer probes from #1282 comment 7879524096 in Cursor IDE and Cursor CLI, in a managed run and in a plain chat, also under Run Everything. Until then Cursor's row in the owner-answer verification record says not run. The guard already answers ask for the owner-answer command on Cursor in every mode (decision 1234-cursor-asks-for-the-owner-answer-in-managed-runs). Owner decision Q126 D, 2026-12-24.","remediation":"Owner runs both checks. If the approval card appears, set Cursor's result in the verification record of .bkit/core/.bkit/providers.md. If the command runs with no card, make ownerPromptGap in .bkit/core/hooks/guardrails-tiers.js refuse it on Cursor in a managed run again."}
 {"schema":3,"ts":1798245205892,"firstTs":1798209308443,"updates":4,"kind":"deferral","key":"1289-cursor-owner-answer-docs-wait-on-live-probes","repo":"cbartens/bkit","bkit":{"version":"6.3.0"},"by":{"workflow":"utility","step":"utility:cursor-owner-answer"},"references":["1289","docs/plans/202612/1289-cursor-ignores-bkit-plan.md TASK 5","1289-live-cursor-checks-deferred-to-owner-use","docs/plans/202612/logs/1289-cursor-ignores-bkit/deferred-sweep-2.md","docs/security.md:22",".bkit/core/.bkit/providers.md:322",".bkit/core/.bkit/providers.md:352",".bkit/core/.bkit/prompts.md:488","Q126","1234-cursor-asks-for-the-owner-answer-in-managed-runs"],"type":"issue","category":"docs","severity":"MEDIUM","reason":"hard-blocked","summary":"Cursor owner-answer wording in docs/security.md, providers.md and prompts.md states the guard's ask verdict; the live check stays open under 1289-live-cursor-checks-deferred-to-owner-use.","description":"docs/security.md:22, .bkit/core/.bkit/providers.md:322 and :352 and .bkit/core/.bkit/prompts.md:488 say that bkit's hook asks for the owner answer on Cursor in every mode, which the guard tests and a real hook call show. The providers.md record says that nobody has seen the card for this command yet.","remediation":"None left here. The live check has its own open row, 1289-live-cursor-checks-deferred-to-owner-use.","status":"CLOSED"}
+{"schema":3,"ts":1798286822713,"firstTs":1798286822713,"updates":1,"kind":"deferral","key":"1000-build-one-engine-challenge-low-bkit-core-engine-commands-workflow-loops-ts-199-ee93f646","repo":"cbartens/bkit","bkit":{"version":"6.3.0"},"by":{"workflow":"build","step":"build-challenge"},"references":["1000-build-one-engine"],"type":"issue","category":"correctness","severity":"LOW","reason":"low-severity","summary":"A tests round recorded `CONCERNS` routes `continue` or `fix` instead of `failure`, and a verify round recorded `CONCERNS` with `failures: 0` routes `continue` to Step 7, skipping both the fix round and the group gate that only a verify PASS runs","description":"LOW build challenge finding at .bkit/core/engine/commands/workflow/loops.ts:199: A tests round recorded `CONCERNS` routes `continue` or `fix` instead of `failure`, and a verify round recorded `CONCERNS` with `failures: 0` routes `continue` to Step 7, skipping both the fix round and the group gate that only a verify PASS runs. Done when: `loops next --loop=tests` returns `next: failure` for any check verdict other than PASS or FAIL, and `loops next --loop=verify` routes a `CONCERNS` row with `failures: 0` as a not-clean round (fix within the allowance), with only holistic treating `CONCERNS`/0 as clean.","source":".bkit/core/engine/commands/workflow/loops.ts:199","status":"OPEN"}
+{"schema":3,"ts":1798286822716,"firstTs":1798286822716,"updates":1,"kind":"deferral","key":"1000-build-one-engine-challenge-low-bkit-core-engine-commands-workflow-loops-ts-230-2294c75f","repo":"cbartens/bkit","bkit":{"version":"6.3.0"},"by":{"workflow":"build","step":"build-challenge"},"references":["1000-build-one-engine"],"type":"issue","category":"correctness","severity":"LOW","reason":"low-severity","summary":"A fix row whose `parentSha` starts with `--` makes `bkit loops next` pass it to `git diff` as an option, so `--output=<path>` truncates any file the user can write","description":"LOW build challenge finding at .bkit/core/engine/commands/workflow/loops.ts:230: A fix row whose `parentSha` starts with `--` makes `bkit loops next` pass it to `git diff` as an option, so `--output=<path>` truncates any file the user can write. Done when: Each post-fix base passes `rev-parse -q --verify <base>^{commit}` (or is placed after `--end-of-options`) before any `git diff` runs, and a base that fails the check ends in exit 2 with `[bkit-loops] post-fix git diff failed`, the same error the existing bad-SHA case gives.","source":".bkit/core/engine/commands/workflow/loops.ts:230","status":"OPEN"}
diff --git a/scripts/gate/bkit-text-ceiling.json b/scripts/gate/bkit-text-ceiling.json
index 2ee5b0bc0..7aee2fda0 100644
--- a/scripts/gate/bkit-text-ceiling.json
+++ b/scripts/gate/bkit-text-ceiling.json
@@ -8,7 +8,7 @@
     "reason": "Restore manager and worker rules lost in the 18 Dec prompt restructure (1304)"
   },
   "workflows": {
-    "ceiling": 57432,
-    "reason": "1000: Limits names bkit decisions route as the allowance grant; Step 4 clears PAUSE_LOOP"
+    "ceiling": 57495,
+    "reason": "1000: exit 81 re-run comes before any step Route, in the shared workflow-commands clause (Q172 A)"
   }
 }
