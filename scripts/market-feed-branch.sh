#!/usr/bin/env bash
# Run in a clean checkout of main. Only candidate JSON enters the trusted worktree.
set -euo pipefail
branch=bot/market-feed-candidates
state="${RUNNER_TEMP:?}/market-feed-state"
dir=data/market-feeds/candidates
case "${1:?expected prepare or publish}" in
  prepare)
    mkdir -p "$state"
    main=$(git rev-parse HEAD)
    tip=
    if git ls-remote --exit-code --heads origin "refs/heads/$branch" >/dev/null; then
      git fetch --quiet --no-tags origin "refs/heads/$branch"
      tip=$(git rev-parse FETCH_HEAD)
      # A conflicting manual edit must be reconciled in the review PR.
      if [[ ${RETIRED_REVIEW_HEAD:-} == "$tip" ]]; then
        # The previous PR was closed or squash-merged. Its reviewed outcome is on main.
        tree=$(git rev-parse 'HEAD^{tree}')
      else
        tree=$(git merge-tree --write-tree "$main" "$tip") || { echo "Candidate branch conflicts with main. Resolve the conflict before refreshing." >&2; exit 1; }
      fi
    else
      status=$?
      [[ $status == 2 ]] || exit "$status"
      tree=$(git rev-parse 'HEAD^{tree}')
    fi
    printf '%s\n' "$tip" > "$state/tip"
    printf '%s\n' "$tree" > "$state/tree"
    [[ $(git cat-file -t "$tree:$dir") == tree ]]
    while IFS= read -r -d '' entry; do
      [[ $entry =~ ^100644[[:space:]]blob[[:space:]][0-9a-f]+[[:space:]]data/market-feeds/candidates/[a-z0-9-]+\.json$ ]] || { echo "Unexpected candidate file in review branch" >&2; exit 1; }
    done < <(git ls-tree -rz "$tree" -- "$dir")
    git restore --source="$tree" --worktree -- "$dir"
    ;;
  publish)
    tree=$(cat "$state/tree")
    tip=$(cat "$state/tip")
    main=$(git rev-parse HEAD)
    export GIT_INDEX_FILE="$state/index"
    git read-tree "$tree"
    git add -A -- "$dir"
    refreshed=$(git write-tree)
    parents=(-p "$main")
    if [[ -n $tip ]]; then
      parents=(-p "$tip")
      if ! git merge-base --is-ancestor "$main" "$tip"; then parents+=(-p "$main"); fi
    fi
    commit=$(git commit-tree "$refreshed" "${parents[@]}" -m "Update vendor release-feed candidates")
    # A simultaneous reviewer commit rejects this push. A retry reads their changes.
    git push origin "$commit:refs/heads/$branch"
    ;;
  *) exit 2 ;;
esac
