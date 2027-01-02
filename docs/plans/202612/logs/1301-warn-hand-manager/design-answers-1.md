## Owner answers

- **Question:** How much of a handover should be published on the parent issue?
  - **Answer:** B) Whole handover on parent
  - Decision: 1301-whole-handover-posted-on-parent-issue
- **Question:** What should the new command be called?
  - **Answer:** A) bkit context compactions (Recommended)
  - Decision: 1301-compaction-verdict-command-is-bkit-context-compactions
- **Question:** How far should "carry on" raise the stop limit if the chat is already well past it?
  - **Answer:** A) At least 5 more from now (Recommended)
  - Decision: none
- **Question:** Should the manager's handover match the existing workflow handover?
  - **Answer:** Definitely post handover on issue we have been doing that since day one I think - check what the other workflow handover prompt does and match that both should do same. Pretty sure there is tracker handover comment and handover artifact both. Whatever we do both handover prompts / processes need to be aligned and work the exact same way when we are done. update 1366 so both handovers are aligned from the start
  - Decision: 1301-manager-and-workflow-handover-work-the-same-way
- **Question:** What does a restart read, who reads a workflow's handover, and are the sensitive-file changes of #1366 approved?
  - **Answer:** leave restart as is, and approve the file changes. workflows 'resume' from step log no need to write or read handover. BUT workflows write handover when they fail and in that case they don't resume another workflows takes over i.e. build fail -> debug takes over and reads handover. the handover artifact should go into the debug input.md, create bug issue for that
  - Decision: 1301-failed-workflow-handover-goes-into-debug-input
