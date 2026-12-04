#!/usr/bin/env bash
# Lädt die Sicherheitsregeln und die Cloud Functions der Team-App hoch.
# Ausführen in der Google Cloud Shell des Projekts «kabra-team».
set -uo pipefail
unset GOOGLE_CLOUD_QUOTA_PROJECT || true
cd ~
rm -rf team-app
git clone -q https://github.com/zinedinekabrane-pixel/team-app.git
cd team-app/functions
npm install --no-audit --no-fund --loglevel=error || exit 1
node logik.test.js || exit 1
cd ..
ok=0
for versuch in 1 2 3 4; do
  if npx -y firebase-tools@latest deploy --only firestore:rules,functions --project kabra-team --non-interactive --force; then ok=1; break; fi
  echo "Versuch $versuch fehlgeschlagen – bei neuen Projekten braucht Google oft ein paar Minuten. Neuer Versuch in 90 Sekunden …"
  sleep 90
done
if [ "$ok" = 1 ]; then
  npx -y firebase-tools@latest functions:artifacts:setpolicy --project kabra-team --location europe-west6 --days 1 --force || true
  echo "FERTIG: Regeln und Funktionen sind hochgeladen."
else
  echo "NICHT FERTIG: Das Hochladen hat nicht geklappt."
fi
