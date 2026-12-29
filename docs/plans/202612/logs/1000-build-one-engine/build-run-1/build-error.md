Step 2 stopped before writing the build input. On December 15, build run 1 received an advisory FAIL at Step 5 and remained open. Plan run 2 then completed and superseded that build's plan.

`workflows start` returned `resumed: true`, `run: 1` and `lastDoneStep: build-plan-current`. `status resume` returned `active: false`, `number: 1` and `step: build-start-workflow`. Writing the new input as run 1 would overwrite the tracked `build-input-1.md`. Preserve that evidence and start a separate build run for the revised plan.
