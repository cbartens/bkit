Verdict: CONCERNS
Failures: 0

<!-- verdict:end -->

# Build Challenge

Lens: Bugs and edge cases — null safety, off-by-one, error paths, data integrity.

## Findings Log

<!-- bkit:task 1 start -->

- [ ] **TASK 1:** A user sets `"permission": "ask"` in `~/.config/opencode/opencode.jsonc`, every OpenCode tool call then stops for a person, and `bkit check` reports nothing
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/checks/after/host-permissions.ts:117` · **Goal:** out · **Confidence:** proven · **Evidence:** `jsonAsks` reads `asObject(doc["permission"])`, which returns `null` for a string, so the loop at lines 118-127 sees no entries. The installed `opencode v2.6.5` binary defines `PermissionConfig` as `q([Rr,n$])` with `decode:(e)=>typeof e==="string"?{"*":e}:e` and `Rr=z(["ask","allow","deny"])`, so a bare string is valid and means `{"*": "ask"}` for every tool. The comment the diff adds at line 308 ("OpenCode has no separate global permission-mode preset; jsonAsks checks its permission rules") is the boundary this shorthand breaks: the shorthand is a whole-config ask mode and `jsonAsks` skips it. The gap was there before this change, and the owner decision `1143-opencode-advisory-scope` says to keep V1 reading as it is, so the fix is a scope call. No deferral in `docs/deferrals.jsonl` records it, and `.bkit/core/.bkit/providers.md:1162` (§ Verified host limitations, OpenCode row) names only the `permission` map and `permissions` array. Observed: `detectUserHostSettings` from `dist/checks/after/host-permissions.js`, with `BKIT_OPENCODE_USER_CONFIG` at a file holding `{"permission":"ask"}` and the other four overrides empty, returned 0 findings.
  - **DONE WHEN:** `jsonAsks` lists a top-level string `permission` of `"ask"` as `*: ask` (and a string per-tool value keeps its current `{tool}: ask` line), or the owner records that the shorthand stays unread and a deferral row names it.
  - **TEST FIRST:**
    - `.bkit/core/engine/checks/after/host-permissions.test.ts` `detectUserHostSettings › reports the OpenCode "permission": "ask" shorthand as an ask on every tool` fails on `detectUserHostSettings()` returning no finding for a user file holding `{"permission":"ask"}`

<!-- bkit:task 1 end -->

<!-- bkit:task 2 start -->

- [ ] **TASK 2:** A consumer adds a V2 `permissions` ask rule to `.opencode/opencode.json` (the OpenCode file bkit installs and the consumer tunes) or keeps the project config as `opencode.jsonc`, OpenCode stops on that rule, and `bkit check` reports nothing
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/checks/after/host-permissions.ts:51` · **Goal:** out · **Confidence:** likely · **Evidence:** `LOCAL_OPENCODE = "opencode.json"` (line 51) is the only repo-local OpenCode file `readLocalAsks` reads (line 231). OpenCode also loads `opencode.jsonc` in the project folder and `.opencode/opencode.json(c)`: the guard's `opencodeOverride` in `.bkit/core/hooks/guardrails-tiers.js:1374-1393` lists `["opencode.json", "opencode.jsonc"]` for each folder and ranks them against `<root>/.opencode/opencode.json`, and `.bkit/core/engine/install/modules/opencode.ts:584-585` writes bkit's OpenCode config to `.opencode/opencode.json`, which consumers edit (the reconcile at line 456 keeps their `policies` rows). `.bkit/core/.bkit/providers.md:323` (§ Guardrails, Owner answers row) lists the same OpenCode files for the guard: each `opencode.json(c)` from the call's folder upwards and the `.opencode` folders. bkit writes no V2 `permissions` rows anywhere (`rg -F '"effect": "ask"'` and `'effect: "ask"'` over `.bkit/core`, `.bkit/shared` and `.bkit/templates` hit only the two test files), so reading the V2 array in `.opencode/opencode.json` would report no row of bkit's own. The plan names only the repo-root `opencode.json`, so reading more files is a scope call. Observed: `detectHostPermissionAsks` from `dist/` on a scratch repo holding the V2 ask rule in both `.opencode/opencode.json` and a commented `opencode.jsonc` returned `[]`; the same rule in a repo-root `opencode.json` returned `host-local-ask-opencode-json` (the positive control). That OpenCode loads the two missed files is read from the guard and install code, not run live.
  - **DONE WHEN:** `readLocalAsks` lists V2 `permissions` ask rules from `.opencode/opencode.json(c)` (V2 only, so bkit's own V1 `permission.bash` owner-answer rows stay out) and V1 plus V2 ask rules from a repo-root `opencode.jsonc`, or the owner records that these files stay unread and a deferral row names them.
  - **TEST FIRST:**
    - `.bkit/core/engine/checks/after/host-permissions.test.ts` `detectHostPermissionAsks › reports V2 permissions ask rules in .opencode/opencode.json` fails on no finding being returned for `.opencode/opencode.json` holding `{"permissions":[{"action":"shell","resource":"git push *","effect":"ask"}]}`
    - `.bkit/core/engine/checks/after/host-permissions.test.ts` `detectHostPermissionAsks › reports V2 permissions ask rules in a repo-root opencode.jsonc` fails on no finding being returned for a repo-root `opencode.jsonc` with a comment and the same rule

<!-- bkit:task 2 end -->

<!-- bkit:task 3 start -->

- [ ] **TASK 3:** A user with `XDG_CONFIG_HOME` or `OPENCODE_CONFIG_DIR` set keeps a V2 ask rule in the OpenCode global config that OpenCode really loads, and `bkit check` reads `~/.config/opencode/` instead and reports nothing
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/checks/after/host-permissions.ts:32` · **Goal:** out · **Confidence:** likely · **Evidence:** the OpenCode fallback in `USER_FILES` (lines 29-36) is `path.join(os.homedir(), ".config", "opencode", …)` with no `XDG_CONFIG_HOME` or `OPENCODE_CONFIG_DIR`. The installed `opencode v2.6.5` binary resolves its config folder as `process.env.OPENCODE_CONFIG_DIR ?? md.config`, with `XDG_CONFIG_HOME||join(home,".config")` as the base, and bkit's own guard reads the same folder as `env.OPENCODE_CONFIG_DIR || path.join(env.XDG_CONFIG_HOME || path.join(os.homedir(), ".config"), "opencode")` (`.bkit/core/hooks/guardrails-tiers.js:1380-1382`). So on such a machine the V2 read this diff adds never sees the live user file. A stale `~/.config/opencode/opencode.jsonc` gets an advisory for rules OpenCode does not load. The plan names `~/.config/opencode/opencode.json[c]` as the user-level file, so changing the lookup is a scope call. Observed: `detectUserHostSettings` from `dist/` with `BKIT_OPENCODE_USER_CONFIG` unset, `HOME` at an empty scratch folder and the V2 ask rule in `$XDG_CONFIG_HOME/opencode/opencode.jsonc` returned 0 findings, and the same with the rule in `$OPENCODE_CONFIG_DIR/opencode.json` returned 0. The positive control, the rule in `$HOME/.config/opencode/opencode.jsonc`, returned 1. That OpenCode loads the XDG and `OPENCODE_CONFIG_DIR` folders is read from the binary, not run live. Fix note: `vitest.setup.ts:135` sets `XDG_CONFIG_HOME` to a temp folder for every test, so `host-permissions.jsonc.test.ts` must point `XDG_CONFIG_HOME` at its temp `home` (or delete it) once the lookup honours it.
  - **DONE WHEN:** the OpenCode user-level lookup without `BKIT_OPENCODE_USER_CONFIG` reads `opencode.jsonc` / `opencode.json` in `OPENCODE_CONFIG_DIR`, else `$XDG_CONFIG_HOME/opencode`, else `~/.config/opencode`, the same order as `opencodeOverride`, and the existing jsonc tests still pass. Or the owner records that the lookup stays at `~/.config/opencode` and a deferral row names the gap.
  - **TEST FIRST:**
    - `.bkit/core/engine/checks/after/host-permissions.jsonc.test.ts` `reads a V2 permissions ask rule from the OpenCode user file under XDG_CONFIG_HOME` fails on `detectUserHostSettings()` returning no finding when `XDG_CONFIG_HOME` points at `{home}/xdg` and `{home}/xdg/opencode/opencode.jsonc` holds the V2 ask rule
    - `.bkit/core/engine/checks/after/host-permissions.jsonc.test.ts` `reads a V2 permissions ask rule from the OpenCode user file in OPENCODE_CONFIG_DIR` fails on no finding being returned when `OPENCODE_CONFIG_DIR` points at a folder holding `opencode.json` with the V2 ask rule

<!-- bkit:task 3 end -->

<!-- bkit:task 4 start -->

- [ ] **TASK 4:** A user's `opencode.jsonc` holds the V2 ask rule `cp {a,}`, and the advisory names `shell.cp {a}: ask`, a rule the user cannot find in the file to remove
      **Severity:** LOW · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/checks/after/host-permissions.ts:82` · **Goal:** out · **Confidence:** proven · **Evidence:** `stripJsonc` copies string contents as written during its scan, then runs `out.replace(/,(\s*[}\]])/g, "$1")` over the whole output, string contents included, so a comma before `}` or `]` inside a string is dropped. The V2 `resource` this diff starts listing is a shell glob, where brace forms such as `{a,}` are ordinary. Observed: `detectUserHostSettings` from `dist/checks/after/host-permissions.js` on a commented `opencode.jsonc` holding `{ "action": "shell", "resource": "cp {a,}", "effect": "ask" }` printed `holds 1 ask rule: shell.cp {a}: ask`. Only the advisory text is wrong (removing a comma cannot break parsing), and only for files that need the comment-stripping fallback. `stripJsonc` itself is not changed by this diff.
  - **DONE WHEN:** trailing commas are removed only outside strings (during the same character scan that skips comments), so the V2 rule above is listed as `shell.cp {a,}: ask`, and the existing jsonc tests still pass.
  - **TEST FIRST:**
    - `.bkit/core/engine/checks/after/host-permissions.jsonc.test.ts` `keeps a V2 resource glob with a comma before a closing brace as written in opencode.jsonc` fails on the detect text reading `shell.cp {a}: ask` instead of `shell.cp {a,}: ask`

<!-- bkit:task 4 end -->

<!-- bkit:task 5 start -->

- [ ] **TASK 5:** Two checkouts each record the same friction once, the union merge keeps both rows at `recurrenceCount` 34, and the ledger undercounts the friction from then on
      **Severity:** LOW · **Class:** architectural · **Fixable:** false · **Location:** `.bkit/core/engine/ledgers/journal.ts:276` · **Goal:** out · **Confidence:** proven · **Evidence:** in this diff's `.bkit/friction.jsonl`, key `tracker-comment/comment-lock` has row 387 (`ts` 1797937185893, from `dev`) and row 389 (`ts` 1797937231407, from this branch), both `"recurrenceCount":34`. The branch's later rows then run 35 to 40. `recurrence` raises the count of the latest same-key row by `amount` (`count + amount`, line 276-281), so an increment made on another branch before a union merge (this repo's local `.bkit/friction.jsonl merge=union` opt-in, `.gitattributes:45`) is lost: the ledger holds eight rows after 33 but ends at 40, not 41. A consumer who keeps both sides of a friction conflict by hand gets the same result. This diff does not change `journal.ts`; the friction rows are ledger rows this branch carries.
  - **DONE WHEN:** no agent can settle it. Counting recurrences so that a union merge keeps every increment needs an owner choice between deriving the count from the rows at read time and keeping a stored `recurrenceCount`. The owner decides under the deferral `1143-friction-amount-moves-onto-updates` (#1144), whose planned move onto `updates` keeps the same latest-row-plus-one counting.
  - **TEST FIRST:**
    - `.bkit/core/engine/ledgers/journal.test.ts` `appendFrictionRow › counts both recurrences a union merge kept with the same recurrenceCount` fails on the next append writing `recurrenceCount` 35 after rows 33, 34 and 34 of one key, when that append is the 36th recorded occurrence

<!-- bkit:task 5 end -->
