## Owner answers

Given by the owner in chat on 2026-12-26 and 2026-12-27.

### Q-A. Should the local cap be renamed now that there are two caps?

- Answer: "A Local builds and Cloud builds"
- Decision: `1293-local-builds-and-cloud-builds-settings`
- What it changes: `Parallel builds` becomes `Local builds` everywhere in the design, with the same meaning and default (`3`).

### Q-B. What happens when push protection is off, or cannot be read, at run start?

- Answer: "C no cloud builds in public repos only"
- Decision: `1293-no-cloud-builds-in-public-repos-without-push-protection`
- What it changes: option C applies. A public repo runs no cloud builds. A private repo gets one warning.

### Q-C. How should a Claude manager start a cloud worker without a person at a terminal?

- Answer: "Use B but fallback could be to create spare sessions similar to spare workers on bkit manage turn?" and "Do some web research on other options as well manual can only be last resort", then "yes run the live test now"
- Decision: `1293-claude-cloud-workers-start-through-saved-task`
- What it changes: the live test proved a saved cloud task started with the manager's own `RemoteTrigger` tool, with no terminal and no token (`design-retest-1.md`). The order is that tool, then the web request to the same task with a token, then local builds. Sessions the owner starts by hand are the last resort. A start always clears the task's connectors, checks out `feat/{FID}` first, and reuses one saved task per repo, because the tool cannot delete tasks. Running a saved task again with a changed prompt is not tested. The tool is tested from the desktop app only, not from the CLI.

### Q-D. Must a Claude start be proven to clone from GitHub and upload nothing from this machine?

- Answer: "Q4 - we need to be able to start from local dev if we run in local mode all works starts and stops on local dev"
- Decision: `1293-cloud-builds-start-and-end-on-local-dev`
- What it changes: option A applies, and the live test proved it for the `RemoteTrigger` route. A build always starts from local `dev`: the manager cuts `feat/{FID}` from it, pushes only that branch and lands the finished build on local `dev`. The first live run of each host starts from a local `dev` that is ahead of GitHub's, because the tests so far used branches cut from GitHub's `dev`.

### Q-G. Should Codex be probed again in this cycle?

- Answer: "Q5 B", then "hold on I think for both claude and codex we need to setup special cloud environments first and then make sure we specify those are used for workers", then "update the design and assume limitations go away with proper environments but create separate issue to create proper cloud environments for all relevant hosts first which blocks 1293"
- Decision: `1293-cloud-workers-run-in-a-prepared-bkit-environment`
- What it changes:
  - **Codex becomes a supported host**, beside Claude and Cursor. The retest proved its start, push, wake and reading of a pushed answer from a script (`design-retest-2.md`).
  - **Every worker runs in a prepared `bkit` environment.** The manager names it at each start on Claude and Codex, and no worker runs in a host's default environment. Cursor's start request cannot name an environment together with a branch, so there the manager checks before each start that the repo's saved environment exists, and Cursor picks it. A host with no recorded environment is handled as an unsupported host: one warning, and local builds.
  - **The design assumes that a prepared environment removes the limits seen in the live tests:** missing tools, no pre-push hook, the unpinned `write-good` package, and Codex's agent hooks not running. The tests ran on unprepared machines, except the second Claude test, which used the `bkit` environment and still met the unpinned package.
  - **[#1365 — Set up a bkit cloud environment for Claude, Codex and Cursor](https://github.com/cbartens/bkit/issues/1365) comes first and blocks this feature.** It creates and proves the environments, pins `write-good`, records the environment IDs in `bkit.cloud.environments`, and documents the setup per host. That work leaves this design's workstreams.
  - **The worker's first-step setup check stays**, so a broken environment sends the build to a local worker.
  - Antigravity and OpenCode stay unsupported: no route is known to message an Antigravity remote session from a script, and OpenCode has no cloud service of its own.

### Q-H. May the pre-push hook also block a push of a fenced branch on a cloud machine?

- Answer: "Block it"
- Decision: `1293-pre-push-hook-blocks-a-replaced-cloud-worker`
- What it changes: option A applies, so D10 is no longer pending. On a cloud machine, `bkit ci wip-push` returns the fenced code and the hook refuses the push with the fence reason. The exact hook change still goes to the owner under the plan's `Sensitive-file changes`. No open question is left in the design.

### Also settled by the live tests

- Q-E: a woken Claude session and a woken Codex session each read an answer pushed while they waited (`design-retest-1.md`, `design-retest-2.md`), so the plan needs no probe for it.
