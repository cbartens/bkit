Verdict: CONCERNS
Failures: 0

<!-- verdict:end -->

# Build Challenge

Lens: Bugs and edge cases — null safety, off-by-one, error paths, data integrity.

## Findings Log

<!-- bkit:task 1 start -->

- [ ] **TASK 1:** A contributor or cloud agent runs the integration suite as root (uid 0), and `a failed opencode.json write prints no removed line and leaves the retired key in the file` goes red with no product fault: root writes straight through the `0o444` mode the test relies on, so `reconcileOpencodeJson` never throws and the file loses `curl *`
      **Severity:** LOW · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/install/modules/opencode.integration.test.ts:1330` · **Goal:** in · **Confidence:** likely · **Evidence:** the case makes the write fail only through `fs.chmodSync(DST, 0o444)` (`opencode.integration.test.ts:1330`) and then expects `toThrow()` (`:1340`) and `curl *` still `ask`; root bypasses file mode bits on Linux and macOS, so `fs.writeFileSync` at `opencode.ts:480` succeeds there. The case has no `skipIf` for uid 0, unlike `run-facts.test.ts:1034` (`it.skipIf(process.getuid?.() === 0)`). CI runs `ubuntu-latest` as a non-root user (`.github/workflows/bkit-ci.yml:38`), so CI stays green; the red appears only in a root sandbox. Not run as root
  - **DONE WHEN:** the case makes the `.opencode/opencode.json` write fail without depending on file mode bits (for example, an injected write error for `DST`), or skips under uid 0 the way `run-facts.test.ts:1034` does; it still fails on old code that prints `removed "curl *": "ask"` before a failed write, and it passes for non-root and root runs alike.
  - **TEST FIRST:**
    - `.bkit/core/engine/install/modules/opencode.integration.test.ts` `reconcileOpencodeJson — retired entries reporting > a failed opencode.json write prints no removed line and leaves the retired key in the file` fails when the suite runs as root (uid 0): `toThrow` receives no error because the write goes through mode `0o444`, and `held.permission.bash["curl *"]` is `undefined` instead of `"ask"`

<!-- bkit:task 1 end -->

<!-- bkit:task 2 start -->

- [ ] **TASK 2:** A person whose sibling checkout keeps `.bkit/.env` as a symbolic link to one shared env file (or whose `~/.config/bkit/launchd.env` is a dotfiles link) runs `scripts/secrets/bkit-rotate-gh-token.sh`: the script swaps the link for a regular file holding the new token, prints a check mark, and the shared file keeps the old token
      **Severity:** LOW · **Class:** mechanical · **Fixable:** true · **Location:** `scripts/secrets/bkit-rotate-gh-token.sh:112` · **Goal:** out · **Confidence:** proven · **Evidence:** the embedded Python reads the mode through the link (`os.stat(path)`, `:97`), creates the temporary file in the link's folder (`tempfile.mkstemp(dir=os.path.dirname(path))`, `:108`) and renames it over the link (`os.replace(tmp, path)`, `:112`); a rename replaces the link itself, not its target. The success line at `:115` reads the new regular file, so it reports the file as current. Probe `/private/tmp/claude-501/s/097942378648/scratchpad/rotate-probe-46228` (the script's own Python, fake values, a linked `tokens.txt`): the link became a regular file holding the new value, and the shared target still held the old value. `docs/security.md:169` says the script "updates every sibling checkout's `.bkit/.env`, the launchd env file". The file came in through the `origin/dev` merge `034cedb05`, so it is outside this plan's goal
  - **DONE WHEN:** the rewrite resolves a symbolic link to its target (for example, `os.path.realpath(path)` before the stat, the temporary file and the replace), so the link stays a link and the target holds the new token; a regular file is rewritten as it is today, mode kept.
  - **TEST FIRST:**
    - `scripts/secrets/bkit-rotate-gh-token.test.mjs` `rewrites a symlinked env file through its link and keeps the link` fails on `<root>/a/.bkit/.env` no longer being a symbolic link while the shared target still holds the old token (stub `pbpaste`, `pbcopy` and `curl` on `PATH` with a fake token and an HTTP 200 `{"login":"x"}` reply, pass `--root` a temporary folder, point `BKIT_LAUNCHD_ENV` at a missing file)

<!-- bkit:task 2 end -->

