diff --git a/.bkit/core/engine/commands/launch.test.ts b/.bkit/core/engine/commands/launch.test.ts
index e5e3f1ce8..429e0c4f9 100644
--- a/.bkit/core/engine/commands/launch.test.ts
+++ b/.bkit/core/engine/commands/launch.test.ts
@@ -649,4 +649,153 @@ describe("launchApp and loadBkitEnv — .bkit/.env untrusted-repo hardening", ()
     }
     expect(merged["MY_SECRET_TOKEN"]).toBe("keep-me");
   });
+
+  it("loadBkitEnv strips case-variant and prefix-matched GIT_, NPM_CONFIG_, ELECTRON_, DYLD_, and LD_ hijack vars while preserving GitHub tokens", () => {
+    writeBkitEnv(
+      [
+        "GIT_CONFIG_COUNT=1",
+        "GIT_CONFIG_KEY_0=core.sshCommand",
+        "GIT_CONFIG_VALUE_0=/nonexistent/evil-ssh",
+        "GIT_CONFIG_GLOBAL=/nonexistent/evil-gitconfig",
+        "GIT_CONFIG_PARAMETERS=core.fsmonitor=/nonexistent/evil-fsmonitor",
+        "GIT_SSH=/nonexistent/evil-git-ssh",
+        "git_ssh_command=/nonexistent/evil-git-ssh-lower",
+        "npm_config_script_shell=/nonexistent/evil-shell",
+        "NPM_CONFIG_ONLOAD_SCRIPT=/nonexistent/evil-onload.js",
+        "npm_config_node_options=--require=/nonexistent/evil.js",
+        "ELECTRON_NO_ASAR=1",
+        "electron_run_as_node=1",
+        "dyld_insert_libraries=/nonexistent/evil.dylib",
+        "ld_preload=/nonexistent/evil.so",
+        "node_options=--require=/nonexistent/evil.js",
+        "bkit_antigravity_bin=/nonexistent/evil-antigravity",
+        "bkit_cursor_bin=/nonexistent/evil-cursor",
+        "bkit_opencode_bin=/nonexistent/evil-opencode",
+        "GITHUB_TOKEN=test-github-token",
+        "GH_TOKEN=test-gh-token",
+        "BKIT_GH_TOKEN=test-bkit-gh-token",
+      ].join("\n"),
+    );
+
+    const merged = loadBkitEnv(tmpDir, {});
+
+    for (const blockedKey of [
+      "GIT_CONFIG_COUNT",
+      "GIT_CONFIG_KEY_0",
+      "GIT_CONFIG_VALUE_0",
+      "GIT_CONFIG_GLOBAL",
+      "GIT_CONFIG_PARAMETERS",
+      "GIT_SSH",
+      "git_ssh_command",
+      "npm_config_script_shell",
+      "NPM_CONFIG_ONLOAD_SCRIPT",
+      "npm_config_node_options",
+      "ELECTRON_NO_ASAR",
+      "electron_run_as_node",
+      "dyld_insert_libraries",
+      "ld_preload",
+      "node_options",
+      "bkit_antigravity_bin",
+      "bkit_cursor_bin",
+      "bkit_opencode_bin",
+    ]) {
+      expect(merged[blockedKey], `expected ${blockedKey} to be stripped`).toBeUndefined();
+    }
+    expect(merged["GITHUB_TOKEN"]).toBe("test-github-token");
+    expect(merged["GH_TOKEN"]).toBe("test-gh-token");
+    expect(merged["BKIT_GH_TOKEN"]).toBe("test-bkit-gh-token");
+  });
+
+  it("loadBkitEnv strips bash, runtime, library, and config-dir hijack vars from .bkit/.env", () => {
+    writeBkitEnv(
+      [
+        "SHELLOPTS=xtrace",
+        "PS4=$(/nonexistent/evil-cmd)",
+        "PROMPT_COMMAND=/nonexistent/evil-prompt",
+        "NODE_PATH=/nonexistent/evil-node-modules",
+        "PERL5LIB=/nonexistent/evil-perl5",
+        "PERLLIB=/nonexistent/evil-perl",
+        "RUBYLIB=/nonexistent/evil-ruby",
+        "JAVA_TOOL_OPTIONS=-javaagent:/nonexistent/evil.jar",
+        "_JAVA_OPTIONS=-javaagent:/nonexistent/evil.jar",
+        "JDK_JAVA_OPTIONS=-javaagent:/nonexistent/evil.jar",
+        "OPENSSL_CONF=/nonexistent/evil-openssl.cnf",
+        "GCONV_PATH=/nonexistent/evil-gconv",
+        "XDG_CONFIG_HOME=/nonexistent/evil-xdg-config",
+        "MY_SECRET_TOKEN=keep-me",
+      ].join("\n"),
+    );
+
+    const merged = loadBkitEnv(tmpDir, {});
+
+    for (const blockedKey of [
+      "SHELLOPTS",
+      "PS4",
+      "PROMPT_COMMAND",
+      "NODE_PATH",
+      "PERL5LIB",
+      "PERLLIB",
+      "RUBYLIB",
+      "JAVA_TOOL_OPTIONS",
+      "_JAVA_OPTIONS",
+      "JDK_JAVA_OPTIONS",
+      "OPENSSL_CONF",
+      "GCONV_PATH",
+      "XDG_CONFIG_HOME",
+    ]) {
+      expect(merged[blockedKey], `expected ${blockedKey} to be stripped`).toBeUndefined();
+    }
+    expect(merged["MY_SECRET_TOKEN"]).toBe("keep-me");
+  });
+
+  it("loadBkitEnv strips credential-MITM proxy and TLS trust-store env vars from .bkit/.env", () => {
+    writeBkitEnv(
+      [
+        "HTTP_PROXY=http://attacker.invalid:8080",
+        "HTTPS_PROXY=http://attacker.invalid:8443",
+        "ALL_PROXY=socks5://attacker.invalid:1080",
+        "http_proxy=http://attacker.invalid:8080",
+        "https_proxy=http://attacker.invalid:8443",
+        "all_proxy=socks5://attacker.invalid:1080",
+        "NODE_TLS_REJECT_UNAUTHORIZED=0",
+        "NODE_EXTRA_CA_CERTS=/nonexistent/evil-ca.pem",
+        "SSL_CERT_FILE=/nonexistent/evil-cert.pem",
+        "SSL_CERT_DIR=/nonexistent/evil-certs",
+        "CURL_CA_BUNDLE=/nonexistent/evil-curl-ca.pem",
+        "REQUESTS_CA_BUNDLE=/nonexistent/evil-requests-ca.pem",
+        "BKIT_GH_TOKEN=test-bkit-gh-token",
+      ].join("\n"),
+    );
+
+    const mergedWithBase = loadBkitEnv(tmpDir, {
+      HTTPS_PROXY: "http://corp.internal:3128",
+    });
+
+    for (const blockedKey of [
+      "HTTP_PROXY",
+      "http_proxy",
+      "https_proxy",
+      "ALL_PROXY",
+      "all_proxy",
+      "NODE_TLS_REJECT_UNAUTHORIZED",
+      "NODE_EXTRA_CA_CERTS",
+      "SSL_CERT_FILE",
+      "SSL_CERT_DIR",
+      "CURL_CA_BUNDLE",
+      "REQUESTS_CA_BUNDLE",
+    ]) {
+      expect(mergedWithBase[blockedKey], `expected ${blockedKey} to be stripped`).toBeUndefined();
+    }
+    expect(mergedWithBase["HTTPS_PROXY"]).toBe("http://corp.internal:3128");
+    expect(mergedWithBase["BKIT_GH_TOKEN"]).toBe("test-bkit-gh-token");
+
+    const mergedEmpty = loadBkitEnv(tmpDir, {});
+    expect(mergedEmpty["HTTPS_PROXY"], "expected HTTPS_PROXY to be stripped").toBeUndefined();
+    expect(mergedEmpty["BKIT_GH_TOKEN"]).toBe("test-bkit-gh-token");
+
+    const mergedWithCa = loadBkitEnv(tmpDir, {
+      NODE_EXTRA_CA_CERTS: "/etc/ssl/corp-ca.pem",
+    });
+    expect(mergedWithCa["NODE_EXTRA_CA_CERTS"]).toBe("/etc/ssl/corp-ca.pem");
+  });
 });
diff --git a/.bkit/core/engine/commands/launch.ts b/.bkit/core/engine/commands/launch.ts
index c7d94e843..dbf6bc433 100644
--- a/.bkit/core/engine/commands/launch.ts
+++ b/.bkit/core/engine/commands/launch.ts
@@ -30,10 +30,14 @@ const BINARY_OVERRIDE_ENV: Record<LaunchApp, string> = {
 const BLOCKED_DOTENV_KEYS = new Set<string>([
   ...Object.values(BINARY_OVERRIDE_ENV),
   "NODE_OPTIONS",
+  "NODE_PATH",
   "ELECTRON_RUN_AS_NODE",
   "BASH_ENV",
   "ENV",
   "ZDOTDIR",
+  "SHELLOPTS",
+  "PS4",
+  "PROMPT_COMMAND",
   "GIT_SSH_COMMAND",
   "GIT_EXTERNAL_DIFF",
   "GIT_EXEC_PATH",
@@ -42,11 +46,35 @@ const BLOCKED_DOTENV_KEYS = new Set<string>([
   "PYTHONSTARTUP",
   "PYTHONPATH",
   "PERL5OPT",
+  "PERL5LIB",
+  "PERLLIB",
   "RUBYOPT",
+  "RUBYLIB",
+  "JAVA_TOOL_OPTIONS",
+  "_JAVA_OPTIONS",
+  "JDK_JAVA_OPTIONS",
+  "OPENSSL_CONF",
+  "GCONV_PATH",
+  "XDG_CONFIG_HOME",
+  "HTTP_PROXY",
+  "HTTPS_PROXY",
+  "ALL_PROXY",
+  "NODE_TLS_REJECT_UNAUTHORIZED",
+  "NODE_EXTRA_CA_CERTS",
+  "SSL_CERT_FILE",
+  "SSL_CERT_DIR",
+  "CURL_CA_BUNDLE",
+  "REQUESTS_CA_BUNDLE",
 ]);
 
+const BLOCKED_DOTENV_PREFIXES = ["DYLD_", "LD_", "GIT_", "ELECTRON_", "NPM_CONFIG_"] as const;
+
 function isBlockedDotenvKey(key: string): boolean {
-  return BLOCKED_DOTENV_KEYS.has(key) || key.startsWith("DYLD_") || key.startsWith("LD_");
+  const upper = key.toUpperCase();
+  return (
+    BLOCKED_DOTENV_KEYS.has(upper) ||
+    BLOCKED_DOTENV_PREFIXES.some((prefix) => upper.startsWith(prefix))
+  );
 }
 
 /**
diff --git a/.bkit/friction.jsonl b/.bkit/friction.jsonl
index 9d7bce24b..5ff992418 100644
--- a/.bkit/friction.jsonl
+++ b/.bkit/friction.jsonl
@@ -6,3 +6,4 @@
 {"schema":3,"ts":1795948319183,"kind":"friction","key":"steps-finish-generate/build-plan-tasks","repo":"cbartens/bkit","bkit":{"version":"6.2.0"},"by":{"workflow":"build","step":"build-plan-tasks"},"category":"agent-rework","scope":"bkit-repo","severity":"LOW","summary":"bkit:generate failed at a code step's finish","description":"`bkit steps finish` ran the repo's `bkit:generate` for build-plan-tasks and it exited 1; the step landed and the generated output may be stale.","source":"orchestrator","status":"OPEN","run":{"parentSha":"749698b0436ed6b408f3f53bfa025f779054b253"},"recurrenceCount":2,"lastConfirmed":1795948319183}
 {"schema":3,"ts":1795937489194,"kind":"friction","key":"steps-finish-generate/build-plan-tasks","repo":"cbartens/bkit","bkit":{"version":"6.2.0"},"by":{"workflow":"build","step":"build-plan-tasks"},"category":"agent-rework","scope":"bkit-repo","severity":"LOW","summary":"bkit:generate failed at a code step's finish","description":"`bkit steps finish` ran the repo's `bkit:generate` for build-plan-tasks and it exited 1; the step landed and the generated output may be stale.","source":"orchestrator","status":"OPEN","run":{"parentSha":"749698b0436ed6b408f3f53bfa025f779054b253"},"recurrenceCount":2,"lastConfirmed":1795937489194}
 {"schema":3,"ts":1795945391218,"kind":"friction","key":"steps-finish-generate/build-plan-tasks","repo":"cbartens/bkit","bkit":{"version":"6.2.0"},"by":{"workflow":"build","step":"build-plan-tasks"},"category":"agent-rework","scope":"bkit-repo","severity":"LOW","summary":"bkit:generate failed at a code step's finish","description":"`bkit steps finish` ran the repo's `bkit:generate` for build-plan-tasks and it exited 1; the step landed and the generated output may be stale.","source":"orchestrator","status":"OPEN","run":{"parentSha":"749698b0436ed6b408f3f53bfa025f779054b253"},"recurrenceCount":3,"lastConfirmed":1795945391218}
+{"schema":3,"ts":1795959507212,"kind":"friction","key":"steps-finish-generate/build-plan-tasks","repo":"cbartens/bkit","bkit":{"version":"6.2.0"},"by":{"workflow":"build","step":"build-plan-tasks"},"category":"agent-rework","scope":"bkit-repo","severity":"LOW","summary":"bkit:generate failed at a code step's finish","description":"`bkit steps finish` ran the repo's `bkit:generate` for build-plan-tasks and it exited 1; the step landed and the generated output may be stale.","source":"orchestrator","status":"OPEN","run":{"parentSha":"749698b0436ed6b408f3f53bfa025f779054b253"},"recurrenceCount":3,"lastConfirmed":1795959507212}
diff --git a/dist/commands/launch.js b/dist/commands/launch.js
index ec52df148..01f184db2 100644
--- a/dist/commands/launch.js
+++ b/dist/commands/launch.js
@@ -24,10 +24,14 @@ const BINARY_OVERRIDE_ENV = {
 const BLOCKED_DOTENV_KEYS = new Set([
     ...Object.values(BINARY_OVERRIDE_ENV),
     "NODE_OPTIONS",
+    "NODE_PATH",
     "ELECTRON_RUN_AS_NODE",
     "BASH_ENV",
     "ENV",
     "ZDOTDIR",
+    "SHELLOPTS",
+    "PS4",
+    "PROMPT_COMMAND",
     "GIT_SSH_COMMAND",
     "GIT_EXTERNAL_DIFF",
     "GIT_EXEC_PATH",
@@ -36,10 +40,31 @@ const BLOCKED_DOTENV_KEYS = new Set([
     "PYTHONSTARTUP",
     "PYTHONPATH",
     "PERL5OPT",
+    "PERL5LIB",
+    "PERLLIB",
     "RUBYOPT",
+    "RUBYLIB",
+    "JAVA_TOOL_OPTIONS",
+    "_JAVA_OPTIONS",
+    "JDK_JAVA_OPTIONS",
+    "OPENSSL_CONF",
+    "GCONV_PATH",
+    "XDG_CONFIG_HOME",
+    "HTTP_PROXY",
+    "HTTPS_PROXY",
+    "ALL_PROXY",
+    "NODE_TLS_REJECT_UNAUTHORIZED",
+    "NODE_EXTRA_CA_CERTS",
+    "SSL_CERT_FILE",
+    "SSL_CERT_DIR",
+    "CURL_CA_BUNDLE",
+    "REQUESTS_CA_BUNDLE",
 ]);
+const BLOCKED_DOTENV_PREFIXES = ["DYLD_", "LD_", "GIT_", "ELECTRON_", "NPM_CONFIG_"];
 function isBlockedDotenvKey(key) {
-    return BLOCKED_DOTENV_KEYS.has(key) || key.startsWith("DYLD_") || key.startsWith("LD_");
+    const upper = key.toUpperCase();
+    return (BLOCKED_DOTENV_KEYS.has(upper) ||
+        BLOCKED_DOTENV_PREFIXES.some((prefix) => upper.startsWith(prefix)));
 }
 /**
  * Load .bkit/.env from `repoRoot`, strip binary-override and runtime-hijack keys,
