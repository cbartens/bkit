Verdict: CONCERNS
Affected: 1

<!-- verdict:end -->

# Plan Currency

## Affected Tasks

- **TASK 2: Let the timer follow progress**
  - **Class:** `Reword`
  - **Landed change:** commit `3a63936f2` (`docs(260-bkit-manage): tighten the manage prompts to the authoring rules`) rewrote the sentence that the plan says to find by its text. The plan quotes "Give background helpers a 20-minute timer (one retry)." All five `manage` prompts now read "Give background helpers a 20-minute timer and one retry. Give the workflow's own gate and `steps finish` commands no kill timer.", at `.claude/commands/manage.md:600`, `.cursor/commands/manage.md:578`, `.opencode/commands/manage.md:574`, `.agents/skills/manage/SKILL.md:590` and `.agents/plugins/bkit/skills/manage/SKILL.md:586`. It still sits under the **Worker lines** bullet, whose lead is now "**Worker lines:** Send a changed line to every running worker."
  - **A re-run of the plan must resolve:** quote the new sentence as the text to find and replace in the five prompts, and quote the kept sentence as "Give the workflow's own gate and `steps finish` commands no kill timer."
