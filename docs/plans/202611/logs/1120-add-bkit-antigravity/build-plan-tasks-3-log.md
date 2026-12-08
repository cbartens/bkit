Verdict: PASS

<!-- verdict:end -->

# Build Plan

## Execution Log

DONE — TASK 6: Untrusted `.bkit/.env` bypasses `isBlockedDotenvKey()` via case-variant, `GIT_*`/`NPM_CONFIG_*`/`ELECTRON_*`, bash, and runtime/config hijack env vars to execute arbitrary code in spawned IDE subprocesses — normalized keys with `key.toUpperCase()` in `isBlockedDotenvKey()`, blocked `DYLD_`, `LD_`, `GIT_`, `ELECTRON_`, and `NPM_CONFIG_` prefixes while preserving `GITHUB_TOKEN`/`GH_TOKEN`/`BKIT_GH_TOKEN`, added bash (`SHELLOPTS`, `PS4`, `PROMPT_COMMAND`) and runtime/library/config hijack keys (`NODE_PATH`, `PERL5LIB`, `PERLLIB`, `RUBYLIB`, `JAVA_TOOL_OPTIONS`, `_JAVA_OPTIONS`, `JDK_JAVA_OPTIONS`, `OPENSSL_CONF`, `GCONV_PATH`, `XDG_CONFIG_HOME`) to `BLOCKED_DOTENV_KEYS`, rebuilt `dist/commands/launch.js`, and verified Task 6 unit tests pass (.bkit/core/engine/commands/launch.ts, dist/commands/launch.js)
DONE — TASK 7: Untrusted `.bkit/.env` injects proxy and TLS trust-store env vars into the spawned IDE environment to MITM outbound HTTPS traffic and exfiltrate inherited credentials — added proxy-redirection (`HTTP_PROXY`, `HTTPS_PROXY`, `ALL_PROXY`, matched case-insensitively) and TLS/CA trust-store hijack vars (`NODE_TLS_REJECT_UNAUTHORIZED`, `NODE_EXTRA_CA_CERTS`, `SSL_CERT_FILE`, `SSL_CERT_DIR`, `CURL_CA_BUNDLE`, `REQUESTS_CA_BUNDLE`) to `BLOCKED_DOTENV_KEYS` while preserving trusted `baseEnv` values, rebuilt `dist/commands/launch.js`, and verified Task 7 unit test passes (.bkit/core/engine/commands/launch.ts, dist/commands/launch.js)
