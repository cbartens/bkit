# Ctrl-C runs on Linux (TASK 7)

Run by the orchestrator on 30 December 2026 with the built `scripts/ci/bkit-test-awake.mjs`, on a pseudo-terminal, on Claude on the web (4 cores, `dash` 0.5.12 as `sh`). Each case ran 24 times: 12 times on a calm machine with 10 cases side by side, and 12 times beside 8 busy loops with 12 cases side by side. "Left running" counts runs in which any process of the chain still ran 0.2 seconds after the wrapper had ended.

<!-- prettier-ignore -->
| Case | Exit code | Seconds after the Ctrl-C | Left running | Signals and cleanup |
| --- | --- | --- | --- | --- |
| `sleep 25 & sleep 60` | 130 | 5.08 to 5.14 | 0 of 24 |  |
| `sh nested.sh` (`sleep 25 &`, then `sleep 60`) | 130 | 5.08 to 5.14 | 0 of 24 |  |
| `dash -c 'sleep 25 & sleep 60'` | 130 | 5.08 to 5.14 | 0 of 24 |  |
| `dash -c 'sleep 25 & exec sleep 60'` | 130 | 5.08 to 5.14 | 0 of 24 |  |
| A detached helper that has lost its parent | 130 | 5.08 to 5.15 | 0 of 24 |  |
| Wrapper stopped for 0.3 s, `sleep 25 & sleep 60` | 130 | 5.38 to 5.46 | 0 of 24 |  |
| Wrapper stopped for 0.3 s, `sh nested.sh` | 130 | 5.38 to 5.45 | 0 of 24 |  |
| Wrapper stopped for 0.3 s, `sh nested.sh; echo later` | 130 | 5.38 to 5.45 | 0 of 24 | `echo later` never ran |
| 2 s of cleanup, directly in the chain | 130 | 2.06 to 2.09 | 0 of 24 | one `SIGINT`, finished, no `SIGTERM` |
| 2 s of cleanup, in a nested script | 130 | 2.06 to 2.09 | 0 of 24 | one `SIGINT`, finished, no `SIGTERM` |
| 2 s of cleanup, as a nested script's background job | 130 | 2.01 to 2.08 | 0 of 24 | one `SIGINT`, finished, no `SIGTERM` |
| The chain exits 130 by itself, no Ctrl-C | 130 | none pressed | 24 of 24, as wanted | the job runs on |

With the wrapper of `2d5085280`, `dash -c 'sleep 25 & exec sleep 60'` was still waiting after 14 seconds in 6 of 6 runs, and the three cases with a stopped wrapper left a job running in 7 of 27 runs.
