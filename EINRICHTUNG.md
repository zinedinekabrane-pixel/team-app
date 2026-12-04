# Einrichtung der Team-App

## 1. Firebase-Projekt (mit dem eigenen Google-Konto, ca. 15 Minuten)
1. console.firebase.google.com → «Projekt erstellen», Name z. B. «team-app». Google Analytics: aus.
2. Build → Authentication → «Los gehts» → Anbieter **E-Mail/Passwort** aktivieren (ohne «E-Mail-Link»).
3. Build → Firestore Database → «Datenbank erstellen» → Standort **europe-west6 (Zürich)** → Produktionsmodus.
   Der Standort lässt sich später nicht mehr ändern.
4. Firestore → Regeln: Inhalt von `firestore.rules` einfügen → «Veröffentlichen».
5. Projekteinstellungen → «Meine Apps» → Web-App hinzufügen (</>), Name «Team-App», ohne Firebase Hosting.
   Die angezeigten Werte (apiKey, authDomain, projectId, storageBucket, messagingSenderId, appId)
   kommen in `config.js` unter `firebase`.
6. Authentication → Einstellungen → Autorisierte Domains → die Adresse der App hinzufügen
   (z. B. `zinedinekabrane-pixel.github.io`).

## 2. Veröffentlichen (GitHub Pages)
1. Neues öffentliches Repository, z. B. «team-app».
2. Alle Dateien dieses Ordners hochladen. Die Importdatei mit den Betrieben gehört NICHT dazu.
3. Settings → Pages → Branch `main`, Ordner `/ (root)` → speichern. Nach 1–2 Minuten ist die App online.

## 3. Erster Start
1. App öffnen → «Konto erstellen» mit **kabrane.studio@gmx.ch** (diese Adresse ist in den Regeln als Inhaber hinterlegt).
2. E-Mail bestätigen → «Ich habe bestätigt» → du bist automatisch Admin.
3. Mehr → Einstellungen → «Daten importieren» → Importdatei wählen → «Importieren».
4. Mehr → Einstellungen: Adresse für Offerten und allenfalls MWST-Hinweis ergänzen. Mehr → Rangliste → «Ziele festlegen».
5. Den Link ans Team schicken. Neue Konten erscheinen unter Mehr → Team & Zugänge zum Freigeben.

## 4. Mitteilungen aufs Handy (Version 2)
1. Firebase → Nutzung und Abrechnung → Tarif **Blaze** wählen und eine Zahlungskarte hinterlegen
   (macht der Inhaber selbst). Danach in der Google-Cloud-Abrechnung eine Budget-Warnung einrichten, z. B. CHF 5.
2. Projekteinstellungen → Cloud Messaging → Web-Push-Zertifikate → «Schlüsselpaar generieren».
   Den öffentlichen Schlüssel in `config.js` bei `vapidKey` eintragen.
3. Auf dem Computer (Node.js nötig), im Ordner der App:
   - `npm install -g firebase-tools`
   - `firebase login` (Anmeldung im Browser)
   - `.firebaserc.example` nach `.firebaserc` kopieren und die Projekt-ID eintragen
   - `cd functions && npm install && cd ..`
   - `firebase deploy --only functions,firestore:rules`
4. In der App auf jedem Gerät: Mehr → Mitteilungen → «Einschalten».
   iPhone: zuerst die App auf den Home-Bildschirm legen (ab iOS 16.4) und von dort öffnen.

## Was die Cloud Functions tun (Region Zürich)
- Neue Meldung oder neue Anmeldung → Mitteilung an Admins
- Neue News → an das ganze Team; neue Aufträge (Import oder einzeln erfasst) → an Mitarbeitende
- Neue Umfrage → an das ganze Team; jede Stimme → Ergebnis neu auszählen (das Team sieht nur die Zahlen)
- Alle 5 Minuten: Erinnerung vor Terminen und Rückrufen zur gewählten Zeit (Standard 15 Minuten vorher), ganztägige Termine um 7.30 Uhr; Umfragen mit abgelaufenem Datum werden geschlossen

## Kosten
Gratistarif «Spark» (ohne Karte): 50'000 Lese- und 20'000 Schreibzugriffe pro Tag, 1 GB Daten.
Mit «Blaze» bleiben diese Gratiskontingente; bezahlt wird nur, was darüber hinausgeht.
