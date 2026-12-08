# --- Rules-read advisory: the one session-start nudge (bkit renders it from this one
# source into each SessionStart host's hook). Advisory only: it names `.agents/rules.md`
# and no other file, never blocks a session and never changes the exit code. Needs
# `emit_context` and the hook payload in `INPUT`, which the host's own code above defines.

BKIT_RULES_ADVISORY='[bkit] Required reading before any other action: read `.agents/rules.md` and follow every rule in it.'

# A session start whose payload carries `"source": "compact"` follows a context
# compaction: the summary replaced the earlier read of the rules, so the nudge says so.
BKIT_RULES_COMPACT_ADVISORY='[bkit] Your context was just summarised, so your earlier read of `.agents/rules.md` is gone. Read it again now, before your next action, and follow every rule in it.'
BKIT_COMPACT_SOURCE='"source"[[:space:]]*:[[:space:]]*"compact"'

if [[ "${INPUT:-}" =~ $BKIT_COMPACT_SOURCE ]]; then
  emit_context "$BKIT_RULES_COMPACT_ADVISORY"
else
  emit_context "$BKIT_RULES_ADVISORY"
fi
