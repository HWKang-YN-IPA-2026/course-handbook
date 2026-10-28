#!/usr/bin/env bash
set -euo pipefail
root="${1:-/private/tmp/practice2-remote-lab}"; rm -rf "$root"; mkdir -p "$root"
git init --bare -q "$root/remote.git"
git clone -q "$root/remote.git" "$root/alice"; git -C "$root/alice" config user.name Alice; git -C "$root/alice" config user.email alice@example.invalid
printf '# collaboration baseline\n' > "$root/alice/README.md"; git -C "$root/alice" add .; git -C "$root/alice" commit -qm 'docs: establish remote baseline'; git -C "$root/alice" push -qu origin HEAD:main
git --git-dir="$root/remote.git" symbolic-ref HEAD refs/heads/main
git clone -q "$root/remote.git" "$root/bob"; git -C "$root/bob" config user.name Bob; git -C "$root/bob" config user.email bob@example.invalid
printf 'Alice update\n' >> "$root/alice/README.md"; git -C "$root/alice" commit -qam 'docs: add Alice update'; git -C "$root/alice" push -q origin HEAD:main
echo '--- BOB BEFORE FETCH ---'; git -C "$root/bob" status -sb
git -C "$root/bob" fetch -q
echo '--- BOB AFTER FETCH ---'; git -C "$root/bob" status -sb; git -C "$root/bob" log --oneline --left-right HEAD...origin/main
git -C "$root/bob" merge -q --ff-only origin/main
echo 'REMOTE SYNC LAB PASS'
