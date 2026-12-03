Verdict: PASS

<!-- verdict:end -->

# Build Plan

## Execution Log

DONE — TASK 19: Wrapper option forms (`env -iS`, `env -S'...'`, `env --split-string`, `env --unset`, `env -`, `timeout --signal`, `sudo --user`) and `eval --` bypass `deny`, `ask`, and private-key `deny` tiers across all five hosts — added wrapper long value options, bare `env -` handling, `envSplitScript` extraction, and `eval --` unwrapping, and refreshed all five host mirrors (.bkit/core/hooks/guardrails-cmd.js)
DONE — TASK 20: Parameter expansion (`${...}`) in `shell-lex.js` skips nested `$(...)` and backtick substitutions and closes on the first literal `}`, bypassing `deny`, `ask`, and private-key `deny` tiers across all five hosts — replaced `indexOf("}")` with stack-based `scanParamExpansion` tracking braces, quotes, escapes, and nested `$(...)` / backtick `subshell(...)` calls, and refreshed all mirrors (.bkit/core/hooks/shell-lex.js)
DONE — TASK 21: Malformed character-class glob operands like `cat '[z-a]' ~/.ssh/id_rsa` throw `SyntaxError` in `mayNameKeyFile`, crashing `classifyShell` into fail-open and bypassing `ask`, `secret`, and Codex/OpenCode private-key `deny` tiers across all five hosts — added `globClassSource` sanitization in `globSource`, guarded `new RegExp` in `mayNameKeyFile` with `try/catch`, and refreshed all mirrors (.bkit/core/hooks/guardrails-tiers.js)
DONE — TASK 22: ANSI-C (`$'...'`) and locale (`$"..."`) quoting in `shell-lex.js` leaves a literal `$` prefix on every quoted token, bypassing all shell `deny`, `ask`, and secret/private-key rules across all five hosts — added `decodeAnsiCQuote`, `readDoubleQuote` locale-quote handling, and `$'...'`/`$"..."` tracking in `matchParen` while preserving `shellReadTargets`, and refreshed all mirrors (.bkit/core/hooks/shell-lex.js)
DONE — TASK 23: Attached/clustered/long `env` split-string forms (`env -S'...'`, `env -iS '...'`, `env --split-string=...`) and long value-taking wrapper options (`env --unset FOO`, `sudo --user root`, `timeout --signal TERM 10`) bypass shell `deny`, `ask`, and Codex/OpenCode private-key `deny` tiers across all five hosts — declared full union of wrapper long options in `VALUE_OPTIONS` and extracted attached, clustered, and long `env` split-string payloads in `judge`, and refreshed all mirrors (.bkit/core/hooks/guardrails-cmd.js)
