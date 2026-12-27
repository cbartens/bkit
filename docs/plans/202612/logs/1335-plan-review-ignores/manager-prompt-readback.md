# Manager prompt read-back (#260)

Status: published and read back (2026-12-25), under the owner's Q139 B authorization.

Six new comments were posted on #260 in order (five host prompts, then the index). No existing comment was edited or deleted. Each was fetched with `gh api repos/cbartens/bkit/issues/comments/{ID} --jq .body`, saved under `tmp/readback-{host}.md`, and compared with its source file in this folder.

<!-- prettier-ignore -->
| Comment | ID | URL | `cmp` result |
| --- | --- | --- | --- |
| Claude | 8065447191 | https://github.com/cbartens/bkit/issues/260#issuecomment-8065447191 | Differs only by a trailing newline: fetched 57084 bytes, source 57083; the first 57083 bytes are identical |
| Codex | 8065448044 | https://github.com/cbartens/bkit/issues/260#issuecomment-8065448044 | Differs only by a trailing newline: fetched 55301, source 55300; prefix identical |
| Antigravity | 8065448747 | https://github.com/cbartens/bkit/issues/260#issuecomment-8065448747 | Differs only by a trailing newline: fetched 55793, source 55792; prefix identical |
| OpenCode | 8065449398 | https://github.com/cbartens/bkit/issues/260#issuecomment-8065449398 | Differs only by a trailing newline: fetched 54297, source 54296; prefix identical |
| Cursor | 8065450116 | https://github.com/cbartens/bkit/issues/260#issuecomment-8065450116 | Differs only by a trailing newline: fetched 54450, source 54449; prefix identical |
| Index | 8065451644 | https://github.com/cbartens/bkit/issues/260#issuecomment-8065451644 | Differs only by a trailing newline: fetched 13259, source 13258; prefix identical. Source had the five ID placeholders filled before posting |

The extra newline comes from `gh --jq` printing a newline after the body. The posted text is the source text with no other difference.

## Corrected behaviours as fetched (Claude comment 8065447191)

Build hold follows the run's saved plan `ask`:

- Line 167: "**If** the point is `build.plan` (plan review) **and** the run's saved `ask` is true (`bkit counters max --point=build.plan` prints `ask: true`; headless runs always print false) → hold the build and ask the owner. Only the owner answers it; never answer it as the manager."
- Line 168: "**If** the point is `build.plan` **and** the saved `ask` is false or the run is headless → the worker records `Accept (assumed)` and carries on. Report the plan as unreviewed."

Open assumed acceptances are reported without asking or holding:

- Line 169: "**If** a `/bkit-ship` worker lists assumed items → nothing to answer. `/bkit-ship` § List and Defer Assumed Items reports every open item and writes one `needs-decision` deferral for each without asking. Report the items."
- Line 358 (`Publish: remote`): "land each build through `/bkit-ship`, whose list-and-defer route reports every open assumed acceptance, unreviewed plans included. Never ask the owner to confirm one or hold the landing for one."
- Line 359 (`Publish: local`): "report every open assumed acceptance, unreviewed plans included. Never ask the owner to confirm one or hold the landing for one."
