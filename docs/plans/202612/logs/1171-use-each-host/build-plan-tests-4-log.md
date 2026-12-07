Verdict: PASS

<!-- verdict:end -->

# Build Plan Tests

## Test Log

SOURCE — TASK 11: Cursor matcher (ue glob: * becomes .*, other characters literal) from ~/.local/share/cursor-agent/versions/2026.10.01-e373342/index.js (function ue, matchGlob calls ue, matchesShell as in scratchpad cursor-ue-check.mjs)
SOURCE — TASK 12: hook verdict for rm -rf / --no-preserve-root from .bkit/core/hooks guardrails files via loadHookVerdict in .bkit/core/engine/install/shell-permissions.test.ts:28
SOURCE — TASK 13: hook verdict for quoted-message commits from loadHookVerdict in .bkit/core/engine/install/shell-permissions.test.ts:28
WROTE — TASK 11: `.bkit/core/engine/install/shell-permissions.test.ts` `cursor deny › every entry denies its own sample under Cursor's matcher, where * is any text and a backslash is literal`
WROTE — TASK 12: `.bkit/core/engine/install/shell-permissions.test.ts` `shell-permissions — delimited home-root globs › generated Claude and OpenCode rows deny rm -rf on the root followed by another operand`
WROTE — TASK 13: `.bkit/core/engine/install/shell-permissions.test.ts` `cursor deny › the entries leave a commit whose quoted message ends in -n or --no-verify alone`
PROBE — TASK 11: ran the matcher from the installed Cursor CLI (ue and matchGlob verified identical in its index.js; matchesShell copy in scratchpad) over the repo's current .cursor/cli.json. rm -rf ${HOME}: ALLOW (the entry Shell(rm -rf $\{HOME\}) keeps backslashes literal). rm -rf ${HOME}/x: allow (correct). rm -rf /tmp/x: allow. git push origin feature/x --force: DENY, so * crosses /. Finding confirmed, no contradiction.
