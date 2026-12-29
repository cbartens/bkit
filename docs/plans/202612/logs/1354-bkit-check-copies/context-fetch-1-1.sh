# GitHub Actions: latest completed run of the configured workflow on dev, failed-job logs only.
# Customised for 1354: local-discovery run (no selected CI run); the bug is a local `bkit check`
# advisory-rendering defect on unpushed local dev, so CI is expected to hold no matching failure.
set -o pipefail
skip() { echo "[context-fetch:github] skipped — $*" >&2; exit 0; }
command -v gh >/dev/null 2>&1 || skip "gh CLI not installed"
gh auth status >/dev/null 2>&1 || skip "gh not authenticated (set GH_TOKEN)"
CI_LOG_TAIL=400
RUN_ID="${BKIT_CI_RUN_ID:-}"
RUN_ATTEMPT="${BKIT_CI_RUN_ATTEMPT:-}"
RUN_REPO="${BKIT_CI_REPO:-}"
if [ -z "$RUN_ID" ]; then
  CI_WORKFLOW=$(node -p 'require(process.cwd()+"/package.json").bkit?.testing?.ciWorkflow || ""' 2>/dev/null) || skip "workflow configuration unavailable"
  [ -n "$CI_WORKFLOW" ] || skip "no configured CI workflow"
  RUN_LIST=$(gh run list --workflow "$CI_WORKFLOW" --branch "$(git branch --show-current)" --status completed --limit 1 --json databaseId,attempt 2>/dev/null) || skip "CI discovery unavailable"
  RUN_ID=$(printf '%s' "$RUN_LIST" | jq -er '.[0].databaseId | select(type=="number" and .>0)') || skip "no completed CI run found"
  RUN_ATTEMPT=$(printf '%s' "$RUN_LIST" | jq -er '.[0].attempt | select(type=="number" and .>0)') || skip "run attempt unavailable"
  RUN_REPO=$(gh repo view --json nameWithOwner --jq '.nameWithOwner' 2>/dev/null) || skip "repository identity unavailable"
fi
printf '%s\n' "$RUN_ID" "$RUN_ATTEMPT" | command grep -Eqv '^[1-9][0-9]*$' && skip "invalid selected run or attempt"
printf '%s' "$RUN_REPO" | command grep -Eq '^[A-Za-z0-9_.-]+/[A-Za-z0-9_.-]+$' || skip "invalid selected repository"
RUN_META=$(gh api "/repos/$RUN_REPO/actions/runs/$RUN_ID/attempts/$RUN_ATTEMPT" 2>/dev/null) || skip "selected run metadata unavailable"
printf '%s' "$RUN_META" | jq -e --arg id "$RUN_ID" --argjson attempt "$RUN_ATTEMPT" --arg repo "$RUN_REPO" --arg sha "${BKIT_CI_HEAD_SHA:-}" '
  (.id|tostring)==$id and .run_attempt==$attempt and .repository.full_name==$repo and .head_repository.full_name==$repo
  and (.head_sha|test("^([0-9a-f]{40}|[0-9a-f]{64})$")) and ($sha=="" or .head_sha==$sha)
  and (.workflow_id|type=="number" and .>0) and .status=="completed"
  and (.conclusion=="failure" or .conclusion=="timed_out" or .conclusion=="startup_failure")' >/dev/null || skip "selected run identity or failure does not match"
RUN_SHA=$(printf '%s' "$RUN_META" | jq -r '.head_sha')
WORKFLOW_ID=$(printf '%s' "$RUN_META" | jq -r '.workflow_id')
JOB_PAGES=$(gh api "/repos/$RUN_REPO/actions/runs/$RUN_ID/attempts/$RUN_ATTEMPT/jobs?per_page=100" --paginate --slurp 2>/dev/null) || skip "selected job pages unavailable"
printf '%s' "$JOB_PAGES" | jq -e '
  type=="array" and length>0 and all(.[]; (.total_count|type=="number" and .>=0 and floor==.) and (.jobs|type=="array"))
  and ([.[].total_count]|unique|length)==1 and ([.[].jobs[]]|length)==.[0].total_count
  and ([.[].jobs[].id]|unique|length)==.[0].total_count' >/dev/null || skip "selected job pages incomplete"
FAILED_JOBS=$(printf '%s' "$JOB_PAGES" | jq -r '.[].jobs[] | select(.conclusion=="failure" or .conclusion=="timed_out" or .conclusion=="startup_failure") | [.id,.name] | @tsv') || skip "failed job list unavailable"
[ -n "$FAILED_JOBS" ] || skip "no failed job logs available"
CI_LOGS=""
TAB=$(printf '\t')
while IFS="$TAB" read -r JOB JOB_NAME; do
  printf '%s' "$JOB" | command grep -Eq '^[1-9][0-9]*$' || skip "invalid failed job identity"
  JOB_LOG=$(gh run view "$RUN_ID" --repo "$RUN_REPO" --attempt "$RUN_ATTEMPT" --job "$JOB" --log-failed 2>/dev/null | tail -n "$CI_LOG_TAIL") || skip "selected job log unavailable"
  [ -n "$JOB_LOG" ] || skip "selected job log empty"
  CI_LOGS="${CI_LOGS}===== job ${JOB_NAME} =====
${JOB_LOG}
"
done <<EOF_JOBS
$FAILED_JOBS
EOF_JOBS
jq -cn --arg repo "$RUN_REPO" --arg runId "$RUN_ID" --argjson runAttempt "$RUN_ATTEMPT" --arg headSha "$RUN_SHA" --arg workflowId "$WORKFLOW_ID" '{provider:"github",repo:$repo,runId:$runId,runAttempt:$runAttempt,headSha:$headSha,workflowId:$workflowId,complete:true}' | sed 's/^/bkit-ci-evidence: /'
printf '===== run %s attempt %s (headSha %s) =====\n%s\n' "$RUN_ID" "$RUN_ATTEMPT" "$RUN_SHA" "$CI_LOGS"
