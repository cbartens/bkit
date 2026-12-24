Verdict: PASS
Fixed: 2

<!-- verdict:end -->

# Plan Gaps

## Remediation Log
DONE — Gap 1: bkit-gate-changed.test.mjs nested gate leaked BKIT_TEST_REPORT_DIR into the outer gate — gate() drops the inherited value and keeps a caller-supplied one; red showed format-37444.xml landing in the outer folder, after the fix 0 reports land and 18/18 pass (scripts/gate/bkit-gate-changed.test.mjs)
DONE — Gap 2: ci.test.ts 'listen EINVAL' (115-byte tsx pipe path vs macOS 104-byte limit) — environmental, no code change; the short TMPDIR root is used for every run, knowledge row macos-unix-socket-path-104-bytes-long-tmpdir-breaks-tsx-ipc appended
DONE — Holistic gate: exit 0 (/Users/christian/Documents/GitHub/bkit/.git/bkit-outbox/1143-guard-refuse-instead/build-plan-gaps-remediate-holistic-2-1-gate.log)
