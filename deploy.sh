#!/usr/bin/env bash
# Lädt die Sicherheitsregeln und die Cloud Functions der Team-App hoch.
# Ausführen in der Google Cloud Shell des Projekts «kabra-team».
set -euo pipefail
cd ~
rm -rf team-app
git clone -q https://github.com/zinedinekabrane-pixel/team-app.git
cd team-app/functions
npm install --no-audit --no-fund --loglevel=error
node logik.test.js
cd ..
npx -y firebase-tools@latest deploy --only firestore:rules,functions --project kabra-team --non-interactive --force
npx -y firebase-tools@latest functions:artifacts:setpolicy --project kabra-team --location europe-west6 --days 1 --force || true
echo "FERTIG: Regeln und Funktionen sind hochgeladen."
