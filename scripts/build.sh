#!/usr/bin/env bash
# Prüft die Seite und baut sie nach public/. Die Seite braucht keinen Build-Schritt,
# daher werden die Dateien nur ausgewählt und geprüft.
#
# Aufruf lokal oder im Workflow:  scripts/build.sh
# Veröffentlichen (optional, Ziel per PAGES_DIR überschreibbar):  scripts/build.sh && scripts/publish.sh
set -euo pipefail
cd "$(dirname "$0")/.."

node --check app.js
node --check content/nuggets.js
node scripts/check-content.js

rm -rf public
mkdir public
cp index.html style.css app.js .nojekyll public/
cp -r content public/

echo "public/ bereit: $(find public -type f | wc -l | tr -d ' ') Dateien"
