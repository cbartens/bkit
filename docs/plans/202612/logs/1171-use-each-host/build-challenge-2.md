Verdict: CONCERNS
Failures: 0

<!-- verdict:end -->

# Build Challenge

Lens: Security — auth, secrets, input validation, data exposure, OWASP, data-access policies / tenancy.

## Findings Log

<!-- bkit:task 1 start -->

- [ ] **TASK 1:** An agent on Codex runs `git push -fu origin feat` or `git commit -nm x` and the generated `.codex/rules/bkit.rules` lets both through, though the plan and `providers.md` say Codex's own rules catch a force or `--no-verify` flag right after the subcommand; only the hook stops them
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/install/shell-permissions.ts:668`
  - **DONE WHEN:** `gitFlagSpellings` (`shell-permissions.ts:668`) also renders the first-position `-f<letter>` clusters the hook denies (at least `-fu`, `-fv`, `-fq`, `-fn`), and the `git-no-verify` specs (`:697-702`) render the `-n` clusters the hook denies on `commit` (at least `-nm`, `-an`, `-na`, `-anm`, never `-mn`, where `n` is the message); or, if a spelling stays out, the plan Narrative Codex row and the `providers.md` § Guardrails Shell / destructive Codex column name first-position short-flag clusters as left to the hook. The CANONICAL row `git push -fu origin feat --force-with-lease` (`:528`) drops `hostSurface: { codex: "allow" }` or gains a sibling row `git push -fu origin feat` with no Codex override, and `verifyShellPermissionParity()` returns no findings. Real-CLI evidence on the rules the diff leaves (Codex 0.166.0, `codex execpolicy check --rules .codex/rules/bkit.rules`): `git push -fu origin feat` gives `{"matchedRules":[]}`, `git commit -nm x` gives `{"matchedRules":[]}`, while `git push -uf origin feat` and `git commit -n -m x` give `forbidden`; the Codex hook `.codex/hooks/bkit-guardrails.cjs` denies `-fu`, `-nm` and `-an -m`.
  - **TEST FIRST:**
    - `.bkit/core/engine/install/shell-permissions.test.ts` `codex rules › the rules deny each first-position short-flag cluster the hook denies` fails on `perms.evaluateCodexShellVerdict(perms.buildCodexRules(), "git push -fu origin feat")` and `"git commit -nm x"` returning `allow` while `loadHookVerdict()` returns `deny` for both (the same test also asserts `git commit -mn x` stays `allow`, so the fix cannot over-deny a message that is literally `n`)

<!-- bkit:task 1 end -->

<!-- bkit:task 2 start -->

- [ ] **TASK 2:** A consumer follows `providers.md` § Guardrails, adds a project `Shell(...)` deny of their own to `.cursor/cli.json` (the file the diff now fills with bkit's deny list), and the next `bkit upgrade` silently deletes it because `writeCursorCliPermissionsArtifact` regenerates the file whole
      **Severity:** LOW · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/.bkit/providers.md:288`
  - **DONE WHEN:** The Destructive commands cell at `providers.md:288` no longer lists `.cursor/cli.json` among the consumer-owned permission files that `bkit upgrade` leaves in place; it says the file is generated whole on install/upgrade (as `providers.md:593` already does) and that a Cursor consumer has no project-level place for their own deny inside a bkit repo (plan Out of Scope). The mirrored `.bkit/providers.md` matches after `bkit upgrade`.
  - **TEST FIRST:**
    - `.bkit/core/engine/install/manifest.test.ts` `consumer-owned permission files › no file providers.md names as consumer-owned is a generated manifest entry` fails on `.cursor/cli.json`, which the sentence "A consumer's own ask and deny rules live in the host's permission files (...)" lists while `getInstallManifest()` marks it `generated: true` (`.bkit/core/engine/install/manifest.ts:404`)

<!-- bkit:task 2 end -->
