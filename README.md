# Team-App

Web-App für ein kleines Verkaufsteam: Aufträge annehmen, Ergebnisse eintragen, Kunden melden, Termine, News, Regeln und Provision.
Läuft im Browser und lässt sich auf iPhone und Android auf den Startbildschirm legen.

- Anmeldung mit E-Mail und Passwort (Firebase Authentication)
- Daten in Cloud Firestore; Zugriff nur für freigegebene Konten (siehe `firestore.rules`)
- Keine Kundendaten in diesem Repository: Aufträge werden in der App über eine Importdatei geladen
