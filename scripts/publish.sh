#!/usr/bin/env bash
# Kopiert public/ in das Verzeichnis, das der Webserver ausliefert.
# Ziel: $PAGES_DIR, Standard ist $HOME/pages/kleine-seemeilen (kein root, kein sudo).
set -euo pipefail
cd "$(dirname "$0")/.."

target="${PAGES_DIR:-$HOME/pages/kleine-seemeilen}"
test -f public/index.html || { echo "public/index.html fehlt – erst scripts/build.sh ausführen" >&2; exit 1; }

mkdir -p "$target"
rsync -a --delete public/ "$target/"
echo "Veröffentlicht nach $target"
