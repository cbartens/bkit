Verdict: PASS

<!-- verdict:end -->

# Build Plan

## Execution Log

DONE — TASK 11: Cursor entries no longer escape; cursorGlobSource models * as any text and backslash literal; /Users/christian entries read Shell(rm -rf ${HOME}); providers.md updated (.bkit/core/engine/install/shell-permissions.ts, .bkit/core/.bkit/providers.md). Plan lines 41 and 83 NOT edited (plan file is off limits to builders): reword needed there.
DONE — TASK 12: Claude and OpenCode rm-root rows now also emit '<program> <flags> <root> *' (14 Claude, 14 OpenCode rows); .bkit/instructions.md deny-root-delete and opencode-permission groups updated; parity returns no findings
DONE — TASK 13: Cursor no-verify entries now 'git commit -n*' prefix plus end-anchored 'Shell(git:<sub>* <flag>)'; quoted-message commits allowed, -n -m x / -nm x / -m x --no-verify denied. Gap: a flag followed by more arguments after a non-first position stays hook-only on Cursor (the planned own-sample test cannot hold a trailing ' *' entry)
