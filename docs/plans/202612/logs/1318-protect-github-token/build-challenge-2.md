Verdict: CONCERNS
Failures: 0

<!-- verdict:end -->

# Build Challenge

Lens: Security — auth, secrets, input validation, data exposure, OWASP, data-access policies, tenancy.

## Findings Log

<!-- bkit:task 1 start -->

- [ ] **TASK 1:** An agent that follows the `gh-mcp` setup tip, printed in the same `bkit check` output as the fixed advice, still runs a bare `agy mcp add` with the GitHub token, so the token stays in a plain-text file with default permissions and an unset variable writes an empty `Bearer` header
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/checks/tips/catalogue.ts:398` · **Goal:** out · **Confidence:** proven · **Evidence:** `.bkit/core/engine/checks/tips/catalogue.ts:398` (`ask`) and `:400` (`steps`) name `agy mcp add` with no guard, no `chmod 600` and no plain-text note, and `steps` sends the reader to `.bkit/cloud.md` § MCP issue-tracker integration, which has none of them either. Rendered from `dist/` for a scratch Antigravity-only project with the GitHub tracker, the tip fires next to `tracker-setup-github`; the advisory carries the guard and `chmod 600`, the tip carries neither. The tip keeps firing after the server is registered, because `hasGithubMcpServer` (`.bkit/core/engine/checks/after/auth.ts:40`) does not read the user-wide Antigravity file. The plan names this tip as a separate proposal with no task, and no ledger row records it.
  - **DONE WHEN:** the Antigravity route in the tip's `ask` and `steps` either gives the same steps as `tracker-setup-github` (Marketplace plugin sign-in first; else `agy mcp add` with `${BKIT_GH_TOKEN:?}`, then `chmod 600 ~/.gemini/config/mcp_config.json`, with the plain-text note) or names the `tracker-setup-github` advisory as the place to take them from, and no longer offers a bare `agy mcp add`; `dist/checks/tips/catalogue.js` carries the same text. The file is outside the one protected edit the owner approved for this plan, so the edit needs its own approval.
  - **TEST FIRST:**
    - `.bkit/core/engine/checks/tips/catalogue.test.ts` `SETUP_TIPS — catalogue > gh-mcp tip gives the Antigravity token-safety steps or names the advisory that does` fails on the tip's `ask` and `steps` holding neither `${BKIT_GH_TOKEN:?}` with `chmod 600` nor `tracker-setup-github`

<!-- bkit:task 1 end -->

<!-- bkit:task 2 start -->

- [ ] **TASK 2:** A user who registers the GitHub token for one project through the new Antigravity advice also hands it to every other Antigravity workspace, so instructions planted in an untrusted repository can act with that token, and the advice does not say so
      **Severity:** LOW · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/checks/after/github.ts:104` · **Goal:** unnamed-attacker · **Confidence:** likely · **Evidence:** `.bkit/core/.bkit/providers.md:688` says the stored token applies "across every Antigravity workspace, including untrusted repositories"; the action at `.bkit/core/engine/checks/after/github.ts:104` says only that the file holds the token in plain text, while `.bkit/core/engine/checks/after/index.ts:77` tells agents that each action is self-contained. The plan lists the `argv` and rotation notes as left out on purpose, but not this one. The exposure existed before this change; only the warning is missing.
  - **DONE WHEN:** the Antigravity clause of the `tracker-setup-github` action says that the stored token serves every Antigravity workspace, untrusted repositories included; the wording before the Antigravity clause is unchanged, and `dist/checks/after/github.js` carries the same text. The wording goes beyond the text the owner approved for this protected file, so the edit needs its own approval.
  - **TEST FIRST:**
    - `.bkit/core/engine/checks/after/github.test.ts` `buildTrackerSetupAdvisory > tracker-setup-github action says the Antigravity token serves every workspace` fails on the action text lacking "every Antigravity workspace"

<!-- bkit:task 2 end -->
