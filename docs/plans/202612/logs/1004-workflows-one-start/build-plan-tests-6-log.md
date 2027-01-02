Verdict: PASS

<!-- verdict:end -->

# Build Plan Tests

## Test Log

SOURCE — TASK 19: ask shape `route`, `askKind: "branch-select"`, option line `Use branch {name}` from .bkit/core/engine/commands/workflow/workflows.ts:970
SOURCE — TASK 19: stop message `refusing to ship {dev|main}` from .bkit/core/engine/commands/workflow/workflows.ts:1344
SOURCE — TASK 20: missing branch exits 3 with `branch {name} does not exist` from .bkit/core/engine/commands/workflow/workflows.ts:1120
SOURCE — TASK 20: setup's own lookup is `ls-remote --exit-code --heads` from .bkit/core/engine/commands/workflow/worktrees.ts:334
SOURCE — TASK 21: question about another issue's checkout `the checkout is on {branch}, the branch of another issue` from .bkit/core/engine/commands/workflow/workflows.ts:1228
WROTE — TASK 19: `.bkit/core/engine/commands/workflow/workflows.test.ts` `workflows start stops ship when the prompt names dev or main without branch=`
WROTE — TASK 19: `.bkit/core/engine/commands/workflow/workflows.test.ts` `workflows start ignores a merge target with a slash`
WROTE — TASK 19: `.bkit/core/engine/commands/workflow/workflows.test.ts` `workflows start ships a branch word next to a merge target`
WROTE — TASK 19: `.bkit/core/engine/commands/workflow/workflows.test.ts` `workflows start ignores a merge target with a slash in its name`
WROTE — TASK 19: `.bkit/core/engine/commands/workflow/workflows.test.ts` `workflows start reads `branch` between `to` and a merge target`
WROTE — TASK 19: `.bkit/core/engine/commands/workflow/workflows.test.ts` `workflows start asks when a ship prompt names a merge target`
WROTE — TASK 19: `.bkit/core/engine/commands/workflow/workflows.test.ts` `workflows start asks when a merge target follows the branch to ship`
WROTE — TASK 19: `.bkit/core/engine/commands/workflow/workflows.test.ts` `workflows start asks about a merge target at the end of a sentence`
WROTE — TASK 19: `.bkit/core/engine/commands/workflow/workflows.test.ts` `workflows start asks about a word that ship does not know`
WROTE — TASK 19: `.bkit/core/engine/commands/workflow/workflows.test.ts` `workflows start ships without a question when it knows every word of the prompt`
WROTE — TASK 20: `.bkit/core/engine/commands/workflow/workflows.test.ts` `workflows start ships a branch of origin that this checkout never fetched`
WROTE — TASK 20: `.bkit/core/engine/commands/workflow/workflows.test.ts` `workflows start refuses dev, main and a missing branch after --branch=`
WROTE — TASK 20: `.bkit/core/engine/commands/workflow/workflows.test.ts` `workflows start takes an answer that names a branch only origin has`
WROTE — TASK 20: `.bkit/core/engine/commands/workflow/workflows.test.ts` `workflows start offers the branches of the issue that only origin has`
WROTE — TASK 20: `.bkit/core/engine/commands/workflow/workflows.test.ts` `workflows start asks when origin cannot be read`
WROTE — TASK 21: `.bkit/core/engine/commands/workflow/workflows.test.ts` `workflows start works on the feature a bare feature id names when only its branch exists`
WROTE — TASK 21: `.bkit/core/engine/commands/workflow/workflows.test.ts` `workflows start says that the branch of the checkout cannot be chosen for another issue`
WROTE — TASK 22: `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` `ship writes the session prompt to a file and passes it to \`workflows start\``
SOURCE — TASK 22: Step 1 sentence that writes `prompt.md` from .bkit/core/workflows/bkit-ship.md:160
SOURCE — TASK 19: added prompts `/bkit-ship #101` and `/bkit-ship 101 feat/101-export-csv-report` to `ships without a question when it knows every word of the prompt` (`/bkit-ship 101-export-csv-report #101` was already there, once) from docs/plans/202612/1004-workflows-one-start-plan.md:944
SOURCE — TASK 19: added prompt `/bkit-ship #101 102` to `asks about a word that ship does not know` from docs/plans/202612/1004-workflows-one-start-plan.md:944
SOURCE — TASK 19: moved 4 prompts `#101 {into main | onto dev | into the dev branch | and merge to main.}` from `workflows start ships the feature branch for \`%s\`` to `workflows start asks when a ship prompt names a merge target`
SOURCE — TASK 19: moved 5 prompts `#101 {to staging | into staging | to the \`staging\` branch | and merge to production | feat/101-export-csv-report to staging}` from `workflows start ignores a merge target that is not dev or main: \`%s\`` to `workflows start asks when a ship prompt names a merge target`
SOURCE — TASK 19: moved 3 prompts `#101 {ship the change to dev | merge this change to main | ship the change set to dev}` from `workflows start keeps the merge target in \`#101 %s\`` to `workflows start asks when a ship prompt names a merge target`
SOURCE — TASK 19: moved 7 prompts `claude/change-login to dev`, `#101 claude/change-login to dev`, `#101 claude/switch-db to main`, `feat/102-set-password to dev`, `#101 branch=claude/change-login to dev`, `#101 claude/change-login to staging`, `#101 change-password to dev` from `workflows start ships the branch \`%s\` names` to `workflows start asks when a merge target follows the branch to ship`
SOURCE — TASK 19: moved 10 prompts `#101 https://x.io/change-log to dev`, `#101 ship the CSV change to dev`, `#101 merge the login change to main`, `#101 ship the full set to main`, `#101 ship the config switch to dev`, `#101 ship all change to dev`, `#101 set auto-merge and ship to dev`, `#101 set auto-merge\nand ship to dev`, `#101 the login change is approved and goes to dev`, `#101 ship the change-set to release/2.0` from `workflows start reads a merge target after \`to\` in \`%s\`` to `workflows start asks about a merge target at the end of a sentence`
SOURCE — TASK 19: extra unplanned test (passes today, guards what must not break): `.bkit/core/engine/commands/workflow/workflows.test.ts` `workflows start ships without a question for the forms that bkit itself sends`
SOURCE — TASK 19: moved 5 prompts `/bkit-ship #101`, `/bkit-ship 101 feat/101-export-csv-report`, `/bkit-ship 101-export-csv-report #101`, `/bkit-ship feat/101-export-csv-report`, `/bkit-ship issue #101` from `workflows start ships without a question when it knows every word of the prompt` to `workflows start ships without a question for the forms that bkit itself sends`
SOURCE — TASK 23: issue question line `**Action needed — Issue reference:** ...` with `askKind: "issue-reference"` from .bkit/core/engine/commands/workflow/workflows.ts:1155
SOURCE — TASK 23: a bare reply `101` is read as the issue on GitHub (`/^#?([0-9]+)$/` in `answeredIssue`) from .bkit/core/engine/commands/workflow/workflows.ts:671, so the answer test expects ship to do as `plan` does
WROTE — TASK 23: `.bkit/core/engine/commands/workflow/workflows.test.ts` `workflows start asks ship for the issue when a bare number is all that the prompt names`
WROTE — TASK 23: `.bkit/core/engine/commands/workflow/workflows.test.ts` `workflows start ships the issue that answers a lone bare number`
SOURCE — TASK 23: extra unplanned test (passes today, guards what must not break, prompts `101 and 102`, `101 into dev`, `feat/x 101`): `.bkit/core/engine/commands/workflow/workflows.test.ts` `workflows start keeps the branch question for a bare number beside another word: `%s``
