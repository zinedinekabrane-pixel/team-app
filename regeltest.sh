#!/usr/bin/env bash
# Prüft die Sicherheitsregeln mit Googles offiziellem Firestore-Emulator.
# Ausführen in der Google Cloud Shell: bash team-app/regeltest.sh
set -uo pipefail
cd ~ && rm -rf team-app && git clone -q https://github.com/zinedinekabrane-pixel/team-app.git && cd team-app || exit 1
(cd regeltest && npm install --no-audit --no-fund --loglevel=error) || exit 1
npx -y firebase-tools@latest emulators:exec --only firestore --project demo-kabra "node regeltest/regeln.test.mjs" > regeltest/log.txt 2>&1
echo "================ ERGEBNIS ================"
if [ -f regeltest/ergebnis.txt ]; then grep -E "^FEHL|OK, " regeltest/ergebnis.txt; else tail -25 regeltest/log.txt; fi
