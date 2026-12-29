## Owner answers

**Q: Open question — who builds the debug test-round routing (issue item 2)?** and **Q: Open question — who owns auto Step 1's `runs context` exit routing (issue item 6)?**
Answer (owner, 17 December 2026): Keep both in #1005. Item 2 (debug Step 3 and the Loop Question routing) is not handed to #1013, and item 6 (auto Step 1 `runs context` exits) is not handed to #983. The one plan P-1 covers both. The deferral rows `1005-debug-step3-routing-owned-by-1013` and `1005-auto-runs-context-routing-owned-by-983` are closed. #1013's plan and #983's issue drop the overlapping lines instead, so the same lines are not edited twice.
Decision: 1005-keep-debug-step3-and-auto-exits-in-1005

**Q: Open question — who owns the ship facts-file fallback?**
Answer (owner): A, as recommended. #1005 keeps the Step 2 entry facts file unchanged inside `prs ensure`; #1003 owns the Steps 9-10 facts files; #1014 owns replacing hand-written facts files everywhere.
Decision: 1005-ship-facts-file-ownership

**Q: Open question — in what order do #1137, #1000, #983, #1003 and #1005 build?**
Answer (owner): A, as recommended. #1005 builds after #1137, #1000, #983 and #1003 have landed.
Decision: 1005-builds-after-1137-1000-983-1003
