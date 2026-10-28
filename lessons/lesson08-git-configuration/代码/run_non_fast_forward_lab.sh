#!/usr/bin/env bash
set -euo pipefail
root="${1:-/private/tmp/practice2-non-ff}"
rm -rf "$root"; mkdir -p "$root"; git init --bare -q "$root/remote.git"
git clone -q "$root/remote.git" "$root/alice"; git -C "$root/alice" config user.name Alice; git -C "$root/alice" config user.email alice@example.invalid
printf 'baseline\n' > "$root/alice/README.md"; git -C "$root/alice" add .; git -C "$root/alice" commit -qm 'docs: baseline'; git -C "$root/alice" push -qu origin HEAD:main; git --git-dir="$root/remote.git" symbolic-ref HEAD refs/heads/main
git clone -q "$root/remote.git" "$root/bob"; git -C "$root/bob" config user.name Bob; git -C "$root/bob" config user.email bob@example.invalid
printf 'Alice change\n' >> "$root/alice/README.md"; git -C "$root/alice" commit -qam 'docs: Alice update'; git -C "$root/alice" push -q origin HEAD:main
printf 'Bob note\n' > "$root/bob/BOB.md"; git -C "$root/bob" add .; git -C "$root/bob" commit -qm 'docs: Bob note'
set +e; output=$(git -C "$root/bob" push origin main 2>&1); rc=$?; set -e; test "$rc" -ne 0
echo '--- NON-FAST-FORWARD REJECTED ---'; echo "$output" | grep -E 'rejected|fetch first' | head -2
git -C "$root/bob" fetch -q; git -C "$root/bob" rebase -q origin/main; git -C "$root/bob" push -q origin main
echo 'L08-AC-04 PASS: fetch, inspect, rebase and retry after rejected push'
