#!/bin/sh
# Throwaway probe for claim C3: does `gh run list` with no --limit return every
# matching run? Read-only against the current repository.
set -u
echo "gh: $(gh --version | head -1)"
echo "help line: $(gh run list --help | grep -- '--limit')"
for wf in bkit-cloud.yml bkit-ci.yml; do
  d=$(gh run list --workflow "$wf" --json databaseId --jq 'length'); e1=$?
  b=$(gh run list --workflow "$wf" --json databaseId --limit 200 --jq 'length'); e2=$?
  echo "$wf: no --limit -> $d rows (exit $e1); --limit 200 -> $b rows (exit $e2)"
done
s=$(gh run list --workflow bkit-ci.yml --status completed --json databaseId --jq 'length'); e3=$?
echo "bkit-ci.yml --status completed, no --limit -> $s rows (exit $e3)"
