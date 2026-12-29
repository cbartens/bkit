# GitHub Actions: last successful dev baseline to local HEAD.
# Customised for 1354: local discovery; stat limited to the host-permissions check, the shared
# text helper and the advisories renderer that the bug crosses.
set -o pipefail
skip() { echo "[context-fetch:github] skipped — $*" >&2; exit 0; }
BASELINE_BRANCH="${BASELINE_BRANCH:-dev}"
command -v gh >/dev/null 2>&1 || skip "gh CLI not installed"
END_SHA=HEAD
BASELINE_WORKFLOW="${BASELINE_WORKFLOW:-}"
if [ -z "$BASELINE_WORKFLOW" ]; then
  BASELINE_WORKFLOW=$(node -p 'require(process.cwd()+"/package.json").bkit?.testing?.ciWorkflow || ""' 2>/dev/null) || skip "workflow configuration unavailable"
fi
[ -n "$BASELINE_WORKFLOW" ] || skip "no configured baseline workflow"
CANDIDATES=$(gh run list --branch "$BASELINE_BRANCH" --workflow "$BASELINE_WORKFLOW" --status success --limit 100 --json headSha --jq '.[].headSha' 2>/dev/null) || skip "successful baseline lookup unavailable"
git cat-file -e "${END_SHA}^{commit}" 2>/dev/null || skip "selected commit unavailable in local history"
LAST_PASS_SHA=""
while IFS= read -r CANDIDATE; do
  printf '%s' "$CANDIDATE" | command grep -Eq '^([0-9a-f]{40}|[0-9a-f]{64})$' || continue
  if git merge-base --is-ancestor "$CANDIDATE" "$END_SHA" 2>/dev/null; then LAST_PASS_SHA="$CANDIDATE"; break; fi
done <<EOF_BASELINES
$CANDIDATES
EOF_BASELINES
[ -n "$LAST_PASS_SHA" ] || skip "ancestral same-workflow baseline unavailable in the inspected window"
DIFF_STAT=$(git diff "$LAST_PASS_SHA..$END_SHA" --stat --stat-count="${DIFF_STAT_N:-60}" -- .bkit/core/engine/checks/ .bkit/core/engine/shared/text.ts 2>/dev/null) || skip "selected diff unavailable"
[ -n "$DIFF_STAT" ] || skip "no diff from baseline to selected commit"
printf '===== diff baseline %s to selected commit %s =====\n%s\n' "$LAST_PASS_SHA" "$END_SHA" "$DIFF_STAT"
