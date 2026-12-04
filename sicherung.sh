#!/usr/bin/env bash
# Schaltet für die Firestore-Datenbank den Löschschutz und eine tägliche Sicherung (7 Tage aufbewahrt) ein.
# Ausführen in der Google Cloud Shell: bash team-app/sicherung.sh
set -uo pipefail
P=kabra-team; DB='(default)'
gcloud config set project "$P" --quiet >/dev/null 2>&1
echo "--- Löschschutz"
gcloud firestore databases update --database="$DB" --delete-protection --quiet
echo "--- Tägliche Sicherung"
if [ -z "$(gcloud firestore backups schedules list --database="$DB" --format='value(name)' 2>/dev/null)" ]; then
  gcloud firestore backups schedules create --database="$DB" --recurrence=daily --retention=7d
else echo "Es gibt schon einen Sicherungs-Zeitplan."; fi
echo "================ STAND ================"
gcloud firestore databases describe --database="$DB" --format='value(locationId,deleteProtectionState)'
gcloud firestore backups schedules list --database="$DB" --format='table(name.basename(),dailyRecurrence,retention)'
