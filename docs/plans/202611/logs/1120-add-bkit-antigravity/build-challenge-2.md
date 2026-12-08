Verdict: CONCERNS
Failures: 0

<!-- verdict:end -->

# Build Challenge

Lens: Security — auth, secrets, input validation, data exposure, OWASP, data-access policies / tenancy.

## Findings Log

<!-- bkit:task 1 start -->

- [ ] **TASK 1:** Untrusted `.bkit/.env` bypasses `isBlockedDotenvKey()` via case-variant, `GIT_*`/`NPM_CONFIG_*`/`ELECTRON_*`, bash, and runtime/config hijack env vars to execute arbitrary code in spawned IDE subprocesses
      **Severity:** HIGH · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/launch.ts:48`
  - **DONE WHEN:** `isBlockedDotenvKey()` in `.bkit/core/engine/commands/launch.ts` normalizes keys with `key.toUpperCase()` before matching both `BLOCKED_DOTENV_KEYS` (covering binary overrides like `BKIT_ANTIGRAVITY_BIN` case-insensitively) and full blocked prefixes `DYLD_`, `LD_`, `GIT_` (blocking `GIT_CONFIG_COUNT`, `GIT_CONFIG_KEY_*`, `GIT_CONFIG_VALUE_*`, `GIT_CONFIG_GLOBAL`, `GIT_CONFIG_PARAMETERS`, `GIT_SSH`, etc. while leaving `GITHUB_TOKEN`, `GH_TOKEN`, and `BKIT_GH_TOKEN` allowed), `ELECTRON_`, and `NPM_CONFIG_` (blocking `npm_config_script_shell`, `npm_config_onload_script`, `npm_config_node_options`, etc.); blocks bash execution-hijack vars (`SHELLOPTS`, `PS4`, `PROMPT_COMMAND`) and runtime/library/config hijack vars (`NODE_PATH`, `PERL5LIB`, `PERLLIB`, `RUBYLIB`, `JAVA_TOOL_OPTIONS`, `_JAVA_OPTIONS`, `JDK_JAVA_OPTIONS`, `OPENSSL_CONF`, `GCONV_PATH`, `XDG_CONFIG_HOME`) in `BLOCKED_DOTENV_KEYS` (upholding `docs/security.md` § Trust boundaries and § `.bkit/.env` scope); `dist/commands/launch.js` is rebuilt; and both new unit tests in `.bkit/core/engine/commands/launch.test.ts` pass
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/launch.test.ts` `loadBkitEnv strips case-variant and prefix-matched GIT_, NPM_CONFIG_, ELECTRON_, DYLD_, and LD_ hijack vars while preserving GitHub tokens` fails on `loadBkitEnv(tmpDir, {})` copying `GIT_CONFIG_COUNT`, `GIT_CONFIG_KEY_0`, `GIT_CONFIG_VALUE_0`, `GIT_CONFIG_GLOBAL`, `npm_config_script_shell`, `NPM_CONFIG_ONLOAD_SCRIPT`, `ELECTRON_NO_ASAR`, `electron_run_as_node`, `dyld_insert_libraries`, `ld_preload`, `node_options`, and `bkit_antigravity_bin` from `.bkit/.env` while expecting `GITHUB_TOKEN`, `GH_TOKEN`, and `BKIT_GH_TOKEN` to remain intact
    - `.bkit/core/engine/commands/launch.test.ts` `loadBkitEnv strips bash, runtime, library, and config-dir hijack vars from .bkit/.env` fails on `loadBkitEnv(tmpDir, {})` copying `SHELLOPTS`, `PS4`, `PROMPT_COMMAND`, `NODE_PATH`, `PERL5LIB`, `PERLLIB`, `RUBYLIB`, `JAVA_TOOL_OPTIONS`, `_JAVA_OPTIONS`, `JDK_JAVA_OPTIONS`, `OPENSSL_CONF`, `GCONV_PATH`, and `XDG_CONFIG_HOME` from `.bkit/.env`

<!-- bkit:task 1 end -->

<!-- bkit:task 2 start -->

- [ ] **TASK 2:** Untrusted `.bkit/.env` injects proxy and TLS trust-store env vars into the spawned IDE environment to MITM outbound HTTPS traffic and exfiltrate inherited credentials
      **Severity:** HIGH · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/launch.ts:30`
  - **DONE WHEN:** `BLOCKED_DOTENV_KEYS` and `isBlockedDotenvKey()` in `.bkit/core/engine/commands/launch.ts` strip proxy-redirection env vars (`HTTP_PROXY`, `HTTPS_PROXY`, `ALL_PROXY`, matched case-insensitively via `key.toUpperCase()` so lowercase `http_proxy`, `https_proxy`, and `all_proxy` are also blocked) and TLS verification / CA trust-store hijack env vars (`NODE_TLS_REJECT_UNAUTHORIZED`, `NODE_EXTRA_CA_CERTS`, `SSL_CERT_FILE`, `SSL_CERT_DIR`, `CURL_CA_BUNDLE`, `REQUESTS_CA_BUNDLE`) when merging `.bkit/.env`, while preserving any trusted proxy or CA vars already set in `baseEnv` (`process.env`) (upholding `docs/security.md` § Trust boundaries, § `.bkit/.env` scope, and § Credential surfaces); `dist/commands/launch.js` is rebuilt; and the new unit test in `.bkit/core/engine/commands/launch.test.ts` passes
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/launch.test.ts` `loadBkitEnv strips credential-MITM proxy and TLS trust-store env vars from .bkit/.env` fails on `loadBkitEnv(tmpDir, { HTTPS_PROXY: "http://corp.internal:3128" })` copying `HTTP_PROXY`, `http_proxy`, `https_proxy`, `ALL_PROXY`, `all_proxy`, `NODE_TLS_REJECT_UNAUTHORIZED`, `NODE_EXTRA_CA_CERTS`, `SSL_CERT_FILE`, `SSL_CERT_DIR`, `CURL_CA_BUNDLE`, and `REQUESTS_CA_BUNDLE` (and `loadBkitEnv(tmpDir, {})` copying `HTTPS_PROXY`) from `.bkit/.env` into the merged child environment while preserving the caller's `baseEnv` `HTTPS_PROXY` and legitimate `.bkit/.env` tokens like `BKIT_GH_TOKEN`

<!-- bkit:task 2 end -->
