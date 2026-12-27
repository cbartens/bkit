# Cursor subagent hook payload probe (Task 11 evidence)

Run by the owner in Cursor.app on 26 December 2026, in a scratch workspace with dummy files and a payload-logging `.cursor/hooks.json` (`preToolUse`, `beforeShellExecution`, `subagentStart`). The prompt had the parent run `echo parent` and start one `Task` subagent that ran `ls`. The hooks fired: 10 payload lines were logged. The scratch workspace and its logging hook were deleted after this summary was taken. Every payload reports `cursor_version` as `"headless"`, so no Cursor version number is recorded. No payload held a secret value (`user_email` and `transcript_path` were `null`).

`<P>` = parent id `4c9efa08-8d48-465d-be98-bb17edb5d586`. `<S>` = subagent id `b75e6ff0-1fb8-4d84-8b3d-ad2d1270d9c5`.

<!-- prettier-ignore -->
| Line | Hook | Tool / command | `conversation_id` | `session_id` | `generation_id` | `parent_agent_id` | Other subagent fields |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 0-2 | `preToolUse` | `Read` (parent) | `<P>` | `<P>` | `<P>` | absent | none |
| 3 | `preToolUse` | `Shell` `echo parent` | `<P>` | `<P>` | `<P>` | absent | none |
| 4 | `beforeShellExecution` | `echo parent` | `<P>` | `<P>` | `<P>` | absent | none |
| 5 | `preToolUse` | `Grep` (parent) | `<P>` | `<P>` | `<P>` | absent | none |
| 6 | `preToolUse` | `Task` (parent starts the subagent) | `<P>` | `<P>` | `b81dd4ca-…` | absent | none |
| 7 | `subagentStart` | — | `<P>` | `<P>` | `b81dd4ca-…` | `<P>` | `subagent_id` = the `Task` call's `tool_use_id`, `parent_conversation_id` = `<P>`, `subagent_type` = `generalPurpose`, `is_parallel_worker` = `false` |
| 8 | `preToolUse` | `Shell` `ls` (subagent) | `<S>` | `<S>` | `<P>` | `<P>` | none |
| 9 | `beforeShellExecution` | `ls` (subagent) | `<S>` | `<S>` | `<P>` | `<P>` | none |

## Finding

- A Cursor `Task` subagent's own tool and shell hook calls carry their own `conversation_id` and `session_id` (`<S>`), different from the parent's (`<P>`).
- The subagent's calls also carry `parent_agent_id` = the parent's id; the parent's own calls carry no `parent_agent_id`.
- Only the `subagentStart` payload carries the parent's `conversation_id` together with `subagent_id` and `parent_conversation_id`.
- So a Cursor subagent does not share its parent's `conversation_id`. The existing Cursor guardrails hold key (`payload.session_id || payload.conversation_id`) already separates a subagent's refused-once hold from its parent's.
