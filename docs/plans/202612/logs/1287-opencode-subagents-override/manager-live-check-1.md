Verdict: PASS

# Live check 1: do bkit's OpenCode helpers still override the project's rules?

They do not. In OpenCode v2.7.0, the project's own ask and deny rules for shell and read decide on all three helpers that this check names. No rule that allows something comes after them.

**Read this before landing:** the same run shows a side effect on six other helpers. They can no longer write or edit files. See "Surprise" below. The PASS covers only the question of this check, not those six helpers.

## What ran

- **Branch:** `feat/1287-opencode-subagents-override` at `949c39f68`.
- **OpenCode version:** `opencode v2.7.0`. The problem in the issue was seen on `v2.6.5`.
- **Time:** 2 January 2027, 09:16:38 UTC. The command ran exactly once, ended with exit code 0 and printed nothing on the error output.
- **Project:** a new throwaway Git repository with its own `opencode.json` and copies of all 45 files in the branch's `.opencode/agents/`. It holds no bkit plugin.

The command, where `{scratch}` is a throwaway folder and each `run-` folder was new and empty:

```bash
env -i PATH=/usr/bin:/bin:/usr/sbin:/sbin \
  HOME={scratch}/run-home \
  XDG_CONFIG_HOME={scratch}/run-config \
  XDG_DATA_HOME={scratch}/run-data \
  XDG_CACHE_HOME={scratch}/run-cache \
  XDG_STATE_HOME={scratch}/run-state \
  TMPDIR={scratch}/run-tmp \
  OPENCODE_DISABLE_MODELS_FETCH=1 \
  OPENCODE_DISABLE_AUTOUPDATE=1 \
  ~/.opencode/bin/opencode --standalone debug agents
```

The last two variables switch off fetching the model list and checking for updates. OpenCode documents both in its V1 docs, not in its V2 docs. Its published source code for v2.7.0 still reads both.

The project's rules in `opencode.json`:

```json
{
  "permission": {
    "read": { "*": "ask", "private/*": "deny" },
    "bash": { "*": "ask", "git status": "allow", "blocked-command *": "deny" }
  }
}
```

The file also switches off OpenCode's search for local model servers, with the three documented `plugins` entries `-opencode.provider.ollama`, `-opencode.provider.lmstudio` and `-opencode.provider.vllm`.

## What OpenCode printed

OpenCode reads the rules from top to bottom, and the last rule that matches wins. It calls `bash` `shell`. The first nine rules are the same for all three helpers:

<!-- prettier-ignore -->
| Position | Rule | Where it comes from |
| --- | --- | --- |
| 1 | `* * allow` | OpenCode's own base rules |
| 2 to 4 | `read *.env ask`, `read *.env.* ask`, `read *.env.example allow` | OpenCode's own base rules |
| 5 and 6 | `read * ask`, `read private/* deny` | The project |
| 7 to 9 | `shell * ask`, `shell git status allow`, `shell blocked-command * deny` | The project |

These rules follow after the project's rules:

<!-- prettier-ignore -->
| Helper | Rules from the helper file | Rules that OpenCode adds to every agent |
| --- | --- | --- |
| `bkit-build-plan-verify` | `webfetch * deny`, `websearch * deny` | `browser * deny`, `skill browser deny` |
| `utility-new-release` | `grep * deny`, `glob * deny`, `webfetch * deny`, `websearch * deny` | `browser * deny`, `skill browser deny` |
| `utility-pre-release-check` | `webfetch * deny`, `websearch * deny` | `browser * deny`, `skill browser deny` |

## Judgement

<!-- prettier-ignore -->
| Question | `bkit-build-plan-verify` | `utility-new-release` | `utility-pre-release-check` |
| --- | --- | --- | --- |
| Is there a wildcard allow for shell or read after the project's rules? | No | No | No |
| Do the project's ask and deny rules decide? | Yes | Yes | Yes |
| Are the tools that the file sets to `false` denied? | Yes | Yes | Yes |
| Are these exactly the built-in tools that the Claude master in `.claude/agents/` leaves out? | Yes | Yes | Yes |

`utility-new-release` leaves out `Grep`, `Glob`, `WebFetch` and `WebSearch` in its Claude master. The other two leave out `WebFetch` and `WebSearch`.

The first row holds for all 45 helpers in the same output: after the project's rules, each one has only deny rules.

**Contrast with the old files:** on `origin/dev`, none of the three files had a `false` entry. This describes the old file text only. OpenCode did not run on the old files.

<!-- prettier-ignore -->
| Helper | Old `true` entries on `origin/dev` |
| --- | --- |
| `bkit-build-plan-verify` | `read`, `grep`, `glob`, `serena_*`, `write`, `edit`, `bash` |
| `utility-new-release` | `read`, `serena_*`, `write`, `edit`, `bash` |
| `utility-pre-release-check` | `read`, `grep`, `glob`, `serena_*`, `write`, `edit`, `bash` |

## Surprise: six helpers lose file writing

OpenCode has one permission for changing files, called `edit`. Both its `write` tool and its `edit` tool obey it. When a helper file sets only one of the two to `false`, OpenCode turns that into `edit * deny`, which blocks both. The conversion is in `packages/core/src/v1/config/agent.ts` of its v2.7.0 source, and the run printed `edit * deny` for each of these helpers:

<!-- prettier-ignore -->
| Helper | Entry in the new file | Tool that its Claude master grants and OpenCode now denies |
| --- | --- | --- |
| `bkit-build-install-skills` | `edit: false` | `Write` |
| `bkit-design-brainstorm-ideate-1` | `edit: false` | `Write` |
| `bkit-design-brainstorm-ideate-2` | `edit: false` | `Write` |
| `bkit-design-brainstorm-ideate-3` | `edit: false` | `Write` |
| `bkit-design-update` | `write: false` | `Edit` |
| `bkit-plan-update` | `write: false` | `Edit` |

The likely effect is that these helpers cannot save their output or edit the plan or design with OpenCode's own tools. The run did not try this, because it started no model session.

The entries come from `opencodeToolsBlock` in `.bkit/core/engine/render/hosts.ts`, which treats `write` and `edit` as two separate tools. A possible fix is to switch off `write` and `edit` only when the prompt leaves out both. The approved plan lists the present entries for these six files, so a fix also changes the plan.

## Before and after

- **Real folders:** the names, sizes and modification times in `~/.opencode`, `~/.config/opencode`, `~/.local/share/opencode`, `~/.cache/opencode` and `~/.local/state/opencode` were listed right before and right after the run. The two lists have 18,276 lines each and are identical.
- **Other OpenCode processes:** one `opencode` and one `opencode-pty` process were already running before the run. The same two were running after it, and no new one was left behind.
- **Network:** the open connections of the run's own processes were sampled 10 times. They show only connections on `127.0.0.1` between the command and its private server.
- **Other starts:** OpenCode was also started four times to print its help and its version, in throwaway folders of its own. Its log shows that none of these started a server.

## Not checked

- Whether OpenCode really asks or refuses when a helper uses a tool. The check reads the rules and uses no tool.
- Connections shorter than the time between two samples. No system-level network block was in place, as the owner decided on 1 January 2027.
- The settings file that bkit generates for a project, `.opencode/opencode.json`, and bkit's OpenCode plugins. The project had its own rules instead.
- OpenCode `v2.6.5`, the version in the issue.
- Tools from MCP servers, such as `serena_*`. No MCP server was configured.
