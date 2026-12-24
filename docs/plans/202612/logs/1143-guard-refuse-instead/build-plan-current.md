Verdict: FAIL
Affected: 1

<!-- verdict:end -->

# Plan Currency

## Affected Tasks

### TASK 2: Record the measured Cursor result in `providers.md`, rebuild `dist/`, re-render the mirrors and dogfood `bkit check`

- **class:** Broken
- **Landed change:** `.bkit/core/.bkit/providers.md:339` and `.bkit/core/.bkit/providers.md:340`, mirrored at `.bkit/providers.md:339` and `.bkit/providers.md:340`: commit `65a96015e81632b94c6414dc73f80bedae5660d6`, `docs(1282): bring providers.md in line with the host field tests bkit [skip ci]`, replaced the obsolete Cursor live-check row with separate Cursor IDE 3.35.11 and Grok Build 2.0.25 rows. They already record the ignored `~/.cursor/cli-config.json`, the CLI's `~/.grok/config.toml`, IDE app-state settings and the measured hook limitations. The planned documentation correction has landed.
- **Re-run must resolve:** Reconcile Task 2 with those existing rows and their newer evidence. Remove the already-landed documentation correction from its remaining work, determine whether any provider rendering or hash update remains necessary, and retain the OpenCode compilation and scratch-consumer verification that still depend on Task 1.
