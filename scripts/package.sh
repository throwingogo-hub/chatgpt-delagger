#!/usr/bin/env bash
set -euo pipefail

root="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
output="${1:-$root/dist}"
version="$(node -p "require('$root/manifest.json').version")"
archive="$output/gpt-delagger-v$version.zip"
checksum="$archive.sha256"
stage="$(mktemp -d "${TMPDIR:-/tmp}/gpt-delagger-package.XXXXXX")"

cleanup() {
  rm -rf "$stage"
}
trap cleanup EXIT

mkdir -p "$output" "$stage/popup" "$stage/icons"
cp "$root/manifest.json" "$root/content.js" "$stage/"
cp "$root/popup/popup.html" "$root/popup/popup.css" "$root/popup/popup.js" "$stage/popup/"
cp "$root/icons/icon16.png" "$root/icons/icon32.png" "$root/icons/icon48.png" "$root/icons/icon128.png" "$stage/icons/"

rm -f "$archive" "$checksum"
(
  cd "$stage"
  find . -type f -exec touch -t 202001010000 {} +
  LC_ALL=C find . -type f -print | LC_ALL=C sort | zip -X -q "$archive" -@
)

if command -v shasum >/dev/null 2>&1; then
  hash="$(shasum -a 256 "$archive" | awk '{print $1}')"
else
  hash="$(sha256sum "$archive" | awk '{print $1}')"
fi
printf '%s  %s\n' "$hash" "$(basename "$archive")" > "$checksum"

printf '%s\n%s\n' "$archive" "$checksum"
