/* Verträge, Reglemente und AGB der Team-App.
   Format: «# » Titel, «## » Abschnitt, «- » Punkt, «> » hervorgehoben, «= » Rechenzeile,
   «_ » Unterschriftenzeile, «~» Seitenumbruch (nur beim Drucken), **fett**. {NAME} wird ersetzt.
   Vorlagen nach Schweizer Recht (OR, AHVG, UVG, UWG, DSG). Keine Rechtsberatung: vor dem ersten
   Einsatz von einer Fachperson (Treuhand, Anwalt) prüfen lassen. */
window.KABRA_RECHT = {
  version: '2026-12-08e',
  docs: [
    {
      id: 'reglement', titel: 'Provisionsreglement und Firmen-Fonds', kurz: 'Wie Provision und Lohn für die Umsetzung gerechnet werden, was in den Firmen-Fonds geht und wann ausbezahlt wird.', fuer: 'team', bestaetigen: true,
      text: `# Provisionsreglement
Anhang 1 zum Rahmenvertrag · {FIRMA} · Stand {STAND}

## 1. Wofür es Provision gibt
- Für Geschäfte mit Betrieben, die du über einen Auftrag in der Team-App kontaktiert und in der App gemeldet hast – wenn {FIRMA} mit dem Betrieb innert 6 Monaten nach deiner Meldung einen Vertrag abschliesst.
- Massgebend ist die Meldung in der App. Haben mehrere Personen denselben Betrieb gemeldet, zählt die erste Meldung.
- Verträge mit Kunden schliesst nur {FIRMA} ab. Preise, Rabatte und Zahlungen klärt nur {INHABER}.

## 2. So wird gerechnet
Für jedes Geschäft, in dieser Reihenfolge:
- **Verkaufspreis** gemäss Rechnung an den Kunden
- **minus MWST**, falls {FIRMA} MWST-pflichtig ist. Aktuell: {MWST_TEXT}
- **minus direkte Kosten**, die nur für diesen Auftrag anfallen und belegt sind (z. B. gekaufte Bilder oder Schriften, Fremdleistungen, Druckkosten). Die eigene Arbeitszeit von {FIRMA} ist keine solche Kost.
- = **Nettoerlös**
- **{TOPF} % davon gehen in den Firmen-Fonds** (Ziffer 7).
- = **Provisionsbasis**
- Davon erhältst du bei einmaligen Verkäufen:
- **{ERSTER} % auf deinen allerersten Abschluss**
- danach den **Satz deines Rangs**: {RANG_SAETZE}
- **Rang-Bonus** auf den ersten Abschluss, den du in einem neuen Rang machst: {RANG_BONUS}
- **Bonus für schwere Aufträge:** Stuft die Team-App einen Auftrag beim Melden als «Schwer» ein, kommen {BONUS_SCHWER} Prozentpunkte dazu, bei «Jordan Belfort» {BONUS_JB} Prozentpunkte. Der Bonus wird zum Satz oben addiert. Er gilt nicht, wenn für ein Geschäft ein Satz von Hand vereinbart wurde.
- Massgebend ist dein Rang in der Woche des Abschlusses (Punkte bis und mit dieser Woche). Gilt für einen Abschluss mehr als ein Satz, gilt der höchste.
- Bei Abos erhältst du **{ABOANTEIL} %**. Der Rest bleibt bei {FIRMA} für Umsetzung, Verwaltung, Arbeitgeberbeiträge und Risiko.

Beispiel mit den aktuellen Sätzen: Website für CHF {BSP_PREIS}, direkte Kosten CHF {BSP_KOSTEN}.
= Nettoerlös CHF {BSP_NETTO} → Firmen-Fonds CHF {BSP_TOPF} → Provisionsbasis CHF {BSP_BASIS} → deine Provision CHF {BSP_DU} brutto als erster Abschluss ({ERSTER} %), danach ab CHF {BSP_DU2} ({BASIS} %).

## 3. Punkte und Rang
- Punkte gibt es für Anrufe (1), Meldungen (5) und Abschlüsse (20). Sie entstehen automatisch in der Team-App.
- Wer Zahlen in der App manipuliert, hat keinen Anspruch auf einen dadurch erhöhten Satz. Im Zweifel gelten die überprüfbaren Zahlen (bearbeitete Aufträge, Meldungen, Abschlüsse).
- {FIRMA} kann die Sätze je Rang erhöhen. Senkungen gelten nach Ziffer 9.

## 4. Abos
- Abos (z. B. Website-Betreuung) werden gleich gerechnet, für jede bezahlte Monatsrate, mit {ABOANTEIL} %.
- Provision gibt es {ABOMONATE_TEXT}.
- Der Anspruch entsteht mit jeder Rate, die der Kunde bezahlt (Art. 322b Abs. 2 OR). Das gilt auch nach dem Ende des Arbeitsverhältnisses für Abos, die während des Arbeitsverhältnisses abgeschlossen wurden.

## 5. Wann die Provision entsteht und ausbezahlt wird
- Bei einmaligen Verkäufen entsteht der Anspruch, sobald der Vertrag mit dem Kunden gültig abgeschlossen ist (Art. 322b Abs. 1 OR). Abgerechnet wird im Monat des Abschlusses.
- Bezahlt der Kunde nicht oder nur teilweise, oder wird der Auftrag ohne Verschulden von {FIRMA} nicht ausgeführt, fällt die Provision ganz oder anteilig weg (Art. 322b Abs. 3 OR). Bereits ausbezahlte Provision wird mit späteren Provisionen verrechnet.
- Die Provision eines Monats wird bis zum 10. des Folgemonats überwiesen.

## 6. Brutto und Netto
- Die Provision ist dein **Bruttolohn**. Darin ist die Ferienentschädigung enthalten ({FERIEN} %, bei Anspruch auf 5 Wochen 10.64 %); sie steht auf jeder Abrechnung separat.
- Vom Bruttolohn werden abgezogen: AHV/IV/EO {AHV} % und ALV {ALV} %, die Prämie für den Nichtberufsunfall (falls du 8 Stunden oder mehr pro Woche arbeitest) und die Quellensteuer (falls geschuldet). Was übrig bleibt, ist dein **Nettolohn**.
- Bei einem Jahreslohn bis CHF 2'500 bei {FIRMA} werden AHV-Beiträge nur auf deinen Wunsch abgerechnet. Details stehen im Merkblatt «Lohn, AHV und Steuern».
- Die Arbeitgeberbeiträge bezahlt {FIRMA} zusätzlich. Sie werden nie von deinem Lohn abgezogen.

## 7. Firmen-Fonds
> Jeder Rappen im Firmen-Fonds wird erst ausgegeben, wenn die Mehrheit des Teams Ja stimmt.
- **Woher:** {TOPF} % von jedem Nettoerlös, bevor die Provision verteilt wird – bei allen Abschlüssen, auch bei denen des Inhabers.
- **Wofür:** für Werbung, neue Projekte und andere Investitionen, die {FIRMA} und das Team weiterbringen. Nie für private Ausgaben des Inhabers.
- **Abstimmung:** {INHABER} stellt jede Ausgabe mit Zweck und Betrag in der Team-App zur Abstimmung. Ausgegeben wird nur, wenn mehr als die Hälfte aller aktiven Mitarbeitenden Ja stimmt, und höchstens der angenommene Betrag.
- **Wer bei Auszahlungen mitmacht:** Laufende Auszahlungen und Sachleistungen aus dem Firmen-Fonds an einzelne Personen erhält nur, wer im betreffenden Monat mindestens 100 Anrufe gemacht hat und dazu mindestens CHF 1'500 Umsatz aus eigenen Abschlüssen gebracht oder mindestens 3 Neukunden gewonnen hat. Umsatz sind die Verkaufspreise ohne MWST der Abschlüsse, die in diesem Monat auf «Gewonnen» gesetzt wurden.
- **Teamanlässe:** An Ausflügen und Anlässen für das Team nimmt teil, wer in den 30 Tagen vor dem Anlass mindestens 100 Anrufe gemacht hat.
- Es zählen die Anrufe, die in der Team-App erfasst sind. Wer nur in der Rolle Webdesign mitarbeitet (ohne Rolle Akquise), braucht die 100 Anrufe nicht. Für Auszahlungen braucht diese Person stattdessen Umsetzungen im Wert von mindestens CHF 1'500 im betreffenden Monat. Massgebend sind die Verkaufspreise ohne MWST der Aufträge, deren Umsetzung {INHABER} in diesem Monat abgenommen hat.
- **Sichtbar für alle:** Stand, Eingänge pro Monat, jede Abstimmung mit Ergebnis und jede Ausgabe mit Datum, Betrag und Zweck stehen in der Team-App unter «Firmen-Fonds».
- Der Firmen-Fonds gehört {FIRMA} und wird getrennt vom übrigen Geld geführt (eigenes Konto oder eigene Buchhaltungsposition). Einzelne Personen haben keinen persönlichen Anspruch auf eine Auszahlung. Prämien aus dem Firmen-Fonds sind Lohn und werden mit den üblichen Abzügen ausbezahlt.
- Wird der Firmen-Fonds aufgelöst oder stellt {FIRMA} den Betrieb ein, wird der Rest an die Mitarbeitenden verteilt, die in den letzten 12 Monaten Provision erhalten haben – im Verhältnis zu ihrer Provision in dieser Zeit.

## 8. Abrechnung und Einsicht
- Du bekommst jeden Monat eine schriftliche Abrechnung mit allen Geschäften, Umsetzungen, Preisen, Abzügen und dem Anteil für den Firmen-Fonds (Art. 322c OR). Du siehst sie in der Team-App unter «Provision».
- Du kannst die Belege einsehen, die für die Abrechnung nötig sind. Fehler werden in der nächsten Abrechnung korrigiert.

## 9. Änderungen
- Änderungen dieses Reglements werden in der Team-App angekündigt. Änderungen zu deinen Ungunsten gelten frühestens nach Ablauf deiner Kündigungsfrist und nur für Geschäfte, die danach gemeldet werden.

## 10. Lohn für die Umsetzung
- Gewonnene Aufträge (z. B. eine Website bauen) kann {FIRMA} Personen aus dem Team zur Umsetzung anbieten. Dafür gibt es einen **festen Betrag pro Auftrag** (Stücklohn).
- {FIRMA} nennt in der Team-App den Betrag, die Aufgabe und den Termin, **bevor** du annimmst (Art. 326a OR). Ob du annimmst, entscheidest du frei. Nach deiner Annahme wird der Betrag nicht mehr gesenkt.
- Der Betrag beträgt **{UMSETZ} % der Provisionsbasis** des Auftrags, **mindestens aber so viel wie die Provision**, die für denselben Auftrag fürs Holen bezahlt wird. Bei grossem Aufwand kann {FIRMA} mehr anbieten. Massgebend ist der Betrag, den du in der App angenommen hast.
- Umsetzungen bekommt, wer die Rolle «Webdesign und Umsetzung» hat. Du wählst die Rolle in der Team-App, {INHABER} bestätigt sie.
- Der Lohn ist verdient, wenn du die Arbeit abgegeben hast und sie der Aufgabe entspricht. Kleine Korrekturen, die der Kunde im Rahmen der Offerte verlangt, gehören dazu. {INHABER} bestätigt die Abnahme in der App. Abgerechnet wird im Monat der Abnahme, überwiesen bis zum 10. des Folgemonats.
- Gibst du einen angenommenen Auftrag vorzeitig zurück oder nimmt {FIRMA} ihn zurück, wird der fertige Teil anteilig bezahlt, soweit {FIRMA} ihn weiterverwenden kann.
- Holst du einen Auftrag und setzt ihn auch um, erhältst du beides: die Provision und den Lohn für die Umsetzung.
- Der Lohn für die Umsetzung ist Bruttolohn wie die Provision (Ziffer 6), mit Ferienentschädigung und den gleichen Abzügen. Er geht weder vom Firmen-Fonds noch von der Provision ab, sondern vom Anteil von {FIRMA}.
- Preise, Zusatzwünsche und Zahlungen klärt auch bei der Umsetzung nur {INHABER}.`
    },
    {
      id: 'merkblatt', titel: 'Lohn, AHV und Steuern', kurz: 'Brutto und Netto einfach erklärt: was abgezogen wird und was du selbst erledigst.', fuer: 'team', bestaetigen: true,
      text: `# Lohn, AHV und Steuern – kurz erklärt
Merkblatt (Anhang 2 zum Rahmenvertrag) · {FIRMA} · Stand {STAND}

## Frei mitmachen
- Ob, wann und wie viel du arbeitest, entscheidest du selbst. Du kannst jederzeit pausieren oder aufhören.
- Verdienst du bei {FIRMA} höchstens CHF 2'500 im Jahr, hast du keine Lohnabzüge und keinen Aufwand. Du gibst den Lohn einfach in deiner Steuererklärung an.

## Brutto und Netto
- Deine Provision ist dein **Bruttolohn**, ebenso der feste Betrag für eine Umsetzung (z. B. eine Website bauen). **Netto** ist, was nach den Abzügen auf dein Konto kommt – wie bei jedem Lohn.
- Bevor deine Provision gerechnet wird, gehen schon die MWST (falls geschuldet), die direkten Kosten und der Firmen-Fonds weg. Das steht im Provisionsreglement.

Beispiel mit AHV-Abzug: Provision brutto CHF {BSP_DU}
= minus AHV/IV/EO {AHV} % (CHF {BSP_AHV}) und ALV {ALV} % (CHF {BSP_ALV}) → Nettolohn CHF {BSP_NETTOLOHN}

## Was abgezogen wird
- **AHV/IV/EO {AHV} %** – für Rente, Invalidität und Erwerbsersatz. {FIRMA} bezahlt noch einmal gleich viel dazu.
- **ALV {ALV} %** – Arbeitslosenversicherung (bis CHF 148'200 Jahreslohn). {FIRMA} bezahlt noch einmal gleich viel dazu.
- **Nichtberufsunfall (NBU)** – nur wenn du 8 Stunden oder mehr pro Woche für {FIRMA} arbeitest. Sonst bist du über deine Krankenkasse gegen Unfall versichert. Der Berufsunfall ist immer über {FIRMA} versichert und kostet dich nichts.
- **Quellensteuer** – nur wenn du in der Schweiz wohnst, aber keinen Schweizer Pass und keine Niederlassungsbewilligung C hast (mit Ausnahmen). Dann zieht {FIRMA} die Steuer vom Lohn ab und rechnet sie mit dem Kanton ab.

## Kleine Löhne: die Grenze von CHF 2'500
- Verdienst du in einem Kalenderjahr bei {FIRMA} **höchstens CHF 2'500**, werden AHV-Beiträge nur abgerechnet, wenn du das willst. Sag es {INHABER} – die Beiträge zählen für deine spätere Rente.
- Verdienst du **mehr**, sind die Beiträge auf dem ganzen Lohn geschuldet. Darum zieht {FIRMA} sie ab, sobald absehbar ist, dass du über CHF 2'500 kommst.
- Eine Pensionskasse (BVG) braucht es erst ab einem Jahreslohn von rund CHF 23'000 bei {FIRMA}.

## Steuern
- Deinen Lohn gibst du in deiner Steuererklärung an. Ende Jahr bekommst du von {FIRMA} einen **Lohnausweis**.
- Bei Quellensteuer erledigt {FIRMA} das über den Lohn (siehe oben).
- Die **MWST** betrifft nur den Verkauf an den Kunden. Sie ist erst ab CHF 100'000 Umsatz pro Jahr Pflicht und wird – falls geschuldet – abgezogen, bevor die Provision gerechnet wird.

## Ferien
- Du hast 4 Wochen Ferien pro Jahr, bis zum 20. Geburtstag 5 Wochen. Weil du deine Zeit frei einteilst, ist der Ferienlohn in der Provision enthalten ({FERIEN} %, bei 5 Wochen 10.64 %). Plane deine Ferien trotzdem ein.

## Was du selbst tun musst
- Deine AHV-Nummer und Bankverbindung {INHABER} geben (nicht in der App, sondern auf dem Vertrag).
- Melden, wenn sich etwas ändert: Adresse, Bewilligung, Zivilstand, eine zweite Stelle.
- Deine Abrechnungen in der App prüfen und Fragen sofort stellen.

## Fragen
- {INHABER}, {TEL}. Offizielle Auskünfte geben die AHV-Ausgleichskasse (SVA St. Gallen) und das Steueramt deines Kantons.`
    },
    {
      id: 'vertrag', titel: 'Rahmenvertrag (Muster)', kurz: 'Der Vertrag ohne Arbeitspflicht, den du mit {FIRMA} auf Papier unterschreibst.', fuer: 'team', bestaetigen: true,
      text: `# Rahmenvertrag für Gelegenheitsarbeit
Telefonakquise auf Provision und Umsetzung von Kundenaufträgen, ohne Arbeitspflicht (Arbeitsvertrag nach Art. 319 ff. OR)

Zwischen **{INHABER}**, Inhaber von {FIRMA}, {ADRESSE} {ORT}
– nachfolgend «Arbeitgeber» –
und **{MA}**
Adresse: ____________________________________________
Geburtsdatum: ________________ AHV-Nummer: ______________________
Staatsangehörigkeit / Bewilligung: ______________________
Bankverbindung (IBAN): ____________________________________________
– nachfolgend «Mitarbeiter/in» –

## 1. Freiwillig mitmachen, Beginn, Ende
- **Keine Arbeitspflicht:** Der/die Mitarbeiter/in entscheidet selbst, ob, wann und wie viel er/sie arbeitet. Er/sie kann jeden Auftrag ablehnen, jederzeit pausieren und muss keine Mindestzahl an Anrufen erreichen.
- Der Arbeitgeber muss keine bestimmte Menge an Aufträgen anbieten. Ein Arbeitsverhältnis besteht jeweils für die Aufträge, die der/die Mitarbeiter/in in der App annimmt.
- Dieser Rahmenvertrag gilt ab **{BEGINN}** auf unbestimmte Zeit. Beide Seiten können ihn jederzeit schriftlich beenden (E-Mail genügt). Wo das Gesetz bei regelmässiger Arbeit Kündigungsfristen vorschreibt (Art. 335c OR), gelten diese.
- Bei einem Ende gibt der/die Mitarbeiter/in angenommene Aufträge zurück oder schliesst sie ab. Provision für gemeldete Geschäfte bleibt nach dem Provisionsreglement geschuldet.

## 2. Aufgaben
- Der/die Mitarbeiter/in ruft Betriebe an, die der Arbeitgeber in der Team-App als Aufträge bereitstellt, stellt die Leistungen von {FIRMA} vor (z. B. Websites, Website-Betreuung, Google-Profil) und meldet Interesse, Infowünsche und Abschlüsse in der App.
- Verträge mit Kunden schliesst nur der Arbeitgeber ab. Der/die Mitarbeiter/in vereinbart keine Preise oder Rabatte, sagt keine Leistungen zu und nimmt kein Geld an – weder bar noch per TWINT noch auf ein eigenes Konto.
- Welche Aufgaben der/die Mitarbeiter/in übernimmt (Akquise am Telefon, Webdesign und Umsetzung), wählt er/sie in der Team-App als Rolle. Der Arbeitgeber bestätigt die Rolle. Was jede Rolle verlangt, steht in der Team-App.
- Freiwillig kann der/die Mitarbeiter/in auch gewonnene Kundenaufträge umsetzen (z. B. Websites, Google-Profile, Flyer). Aufgabe, Termin und Lohn stehen im Umsetzungsauftrag in der Team-App und gelten mit der Annahme. Er/sie hält sich an die Vorgaben des Arbeitgebers (z. B. Entwurf, Inhalte, Werkzeuge) und verwendet nur Texte, Bilder und Schriften, an denen der Kunde oder der Arbeitgeber die Rechte hat.
- Der/die Mitarbeiter/in hält sich an die Weisungen des Arbeitgebers (Art. 321d OR), insbesondere an die Regeln und die Gesprächshilfe in der Team-App.

## 3. Arbeitszeit, Arbeitsort, Arbeitsmittel
- Die Arbeitszeit ist frei. Angerufen wird nur zu den Zeiten, die in den Regeln stehen.
- Gearbeitet wird von zu Hause oder einem anderen geeigneten Ort aus.
- Der/die Mitarbeiter/in benutzt das eigene Handy und, für Umsetzungen, den eigenen Computer. Die Nutzung der Geräte ist mit dem Lohn abgegolten (Art. 327 Abs. 2 OR). Zugänge zu Werkzeugen und Kundenkonten (z. B. Hosting) stellt der Arbeitgeber, soweit nötig.
- Notwendige Auslagen ersetzt der Arbeitgeber (Art. 327a OR): {SPESEN}

## 4. Lohn
- Der Lohn besteht aus Provision und, für Umsetzungen, einem festen Betrag pro Auftrag (Stücklohn), beides nach dem **Provisionsreglement (Anhang 1)**. Es ist Teil dieses Vertrags.
- Kurz: Vom Verkaufspreis gehen die MWST (falls geschuldet) und die direkten Kosten des Auftrags weg. Davon kommen {TOPF} % in den Firmen-Fonds. Vom Rest erhält der/die Mitarbeiter/in bei Verkäufen {ERSTER} % auf den allerersten Abschluss, danach den Satz seines/ihres Rangs (ab {BASIS} %), und {ABOANTEIL} % bei Abos.
- Für Umsetzungen gilt der Betrag, den der/die Mitarbeiter/in in der Team-App angenommen hat (Ziffer 10 des Provisionsreglements, Art. 326a OR).
- Die Parteien vereinbaren den reinen Provisions- und Stücklohn ausdrücklich schriftlich. Es gibt keinen Fixlohn.
- Die Provision ist Bruttolohn. Abgezogen werden die Arbeitnehmerbeiträge an die Sozialversicherungen und, falls geschuldet, die Quellensteuer (**Merkblatt, Anhang 2**). Die Arbeitgeberbeiträge bezahlt der Arbeitgeber.
- Der Lohn wird monatlich abgerechnet und bis zum 10. des Folgemonats überwiesen. Ende Jahr erhält der/die Mitarbeiter/in einen Lohnausweis.

## 5. Abrechnung und Einsicht
- Der Arbeitgeber erstellt jeden Monat eine schriftliche Abrechnung mit allen provisionspflichtigen Geschäften, Preisen, Abzügen und dem Anteil für den Firmen-Fonds (Art. 322c OR). Sie ist in der Team-App unter «Provision» einsehbar.
- Der/die Mitarbeiter/in kann die Belege einsehen, die für die Abrechnung nötig sind.

## 6. Ferien
- Anspruch: **{FERIEN_WO} Wochen** pro Jahr (Art. 329a OR).
- Weil die Arbeitszeit unregelmässig ist, wird der Ferienlohn mit dem Lohn ausbezahlt: **{FERIEN} %**. Er ist in der Provision enthalten und wird auf jeder Abrechnung separat ausgewiesen. Die Ferien sind trotzdem zu beziehen.

## 7. Verhinderung
- Für die Lohnfortzahlung bei Krankheit oder Unfall gilt Art. 324a OR, soweit seine Voraussetzungen erfüllt sind. Massgebend ist der durchschnittliche Lohn der letzten 12 Monate.
- Wer angenommene Aufträge wegen Krankheit nicht erledigen kann, gibt sie in der App zurück.

## 8. Versicherungen
- Der Arbeitgeber versichert den/die Mitarbeiter/in gegen Berufsunfall (UVG). Ab 8 Stunden pro Woche ist auch der Nichtberufsunfall versichert; diese Prämie trägt der/die Mitarbeiter/in (Lohnabzug). Unter 8 Stunden pro Woche läuft die Unfalldeckung für die Freizeit über die eigene Krankenkasse.
- Eine Pensionskasse (BVG) ist erst ab einem Jahreslohn von rund CHF 23'000 beim Arbeitgeber nötig.

## 9. Sorgfalt, Treue, Verhalten am Telefon
- Der/die Mitarbeiter/in arbeitet sorgfältig und wahrt die Interessen des Arbeitgebers (Art. 321a OR).
- Am Telefon gilt: ehrlich, freundlich und ohne Druck; keine falschen oder irreführenden Angaben; ein «Nein» gilt; wer keine Werbung will, kommt sofort auf die Sperrliste; Nummern mit Stern (*) im Telefonbuch werden nicht angerufen (Art. 3 Abs. 1 lit. u UWG); die eigene Nummer wird nie unterdrückt; Gespräche werden nicht aufgenommen.
- Während des Arbeitsverhältnisses arbeitet der/die Mitarbeiter/in nicht für Konkurrenten von {FIRMA} und bietet die gleichen Leistungen nicht selbst an.

## 10. Kunden, Daten und Geheimhaltung
- Alle Kunden, Interessenten, Aufträge, Listen, Notizen, Texte und Daten, die bei der Arbeit entstehen oder zugänglich werden, gehören {FIRMA}. Sie werden nur für diese Arbeit und nur in der Team-App bearbeitet – keine Kopien in private Listen, Chats oder Cloud-Dienste.
- Geschäftsgeheimnisse (z. B. Kundenliste, Preise, Abschlüsse, Gesprächshilfe, Zahlen aus der App) bleiben auch nach dem Ende vertraulich, soweit es zur Wahrung der berechtigten Interessen des Arbeitgebers nötig ist (Art. 321a Abs. 4 OR).
- Der/die Mitarbeiter/in überträgt dem Arbeitgeber alle Rechte an Arbeitsergebnissen (z. B. Websites, Designs, Programmcode, Texte, Bilder, Gesprächsleitfäden, Ideen für Angebote) mit ihrer Entstehung und ohne zusätzliche Vergütung, soweit das Gesetz es zulässt. Der Arbeitgeber darf sie frei nutzen, ändern und an Kunden übertragen.
- Zugangsdaten von Kunden und von {FIRMA} werden nur für den Auftrag verwendet, nicht weitergegeben und nach dem Auftrag nicht behalten.
- Der persönliche Zugang zur App wird nicht weitergegeben.
- Am Ende des Arbeitsverhältnisses gibt der/die Mitarbeiter/in alle Unterlagen zurück und löscht Kopien. Der Zugang zur App wird gesperrt (Art. 321b und 339a OR).

## 11. Kundenschutz nach dem Ende
- Der/die Mitarbeiter/in erhält Einblick in den Kundenkreis von {FIRMA}. Während **{KS_MONATE} Monaten** nach dem Ende des Arbeitsverhältnisses wirbt er/sie weder selbst noch für Dritte Kunden oder Interessenten von {FIRMA} ab, mit denen er/sie in den letzten 12 Monaten über die App zu tun hatte, und bietet ihnen keine Websites, Website-Betreuung oder Online-Werbung an. Das Verbot gilt nur für diese Betriebe, unabhängig von ihrem Standort.
- Bei einer Verletzung schuldet der/die Mitarbeiter/in eine Konventionalstrafe von **CHF {KS_STRAFE}** pro Fall. Die Bezahlung befreit nicht vom Verbot. Der Arbeitgeber kann zusätzlich Ersatz für weiteren Schaden und die Beseitigung des vertragswidrigen Zustands verlangen (Art. 340b OR).
- Das Verbot fällt weg, wenn der Arbeitgeber kündigt, ohne dass der/die Mitarbeiter/in dazu begründeten Anlass gegeben hat, oder wenn der/die Mitarbeiter/in aus einem begründeten, vom Arbeitgeber zu verantwortenden Anlass kündigt (Art. 340c OR).
- Für Mitarbeitende unter 18 Jahren gilt diese Ziffer nicht.

## 12. Datenschutz
- Der Arbeitgeber bearbeitet Daten des/der Mitarbeiter/in nur, soweit sie für das Arbeitsverhältnis nötig sind (Art. 328b OR).
- In der Team-App gespeichert werden: Name, E-Mail, Profilbild (freiwillig), Anrufe, Meldungen, Ergebnisse, Termine, Umsetzungen und Provision. Admins sehen diese Angaben. Das Team sieht Name, Profilbild, Wochenzahlen, Punkte und Rang.
- Die Daten der App liegen in einer Datenbank in Zürich. Für Anmeldung und Mitteilungen nutzt die App Dienste von Google (Firebase).

## 13. Schluss
- Änderungen und Ergänzungen dieses Vertrags brauchen die Schriftform. Für Änderungen des Provisionsreglements gilt dessen Ziffer 9.
- Im Übrigen gilt das Obligationenrecht (Art. 319 ff. OR). Ist eine Bestimmung ungültig, gelten die übrigen weiter.
- Der Rahmenvertrag wird zweimal ausgefertigt. Jede Seite erhält ein unterschriebenes Exemplar. Anhang 1: Provisionsreglement. Anhang 2: Merkblatt «Lohn, AHV und Steuern».

_ Ort, Datum
_ Arbeitgeber: {INHABER}
_ Mitarbeiter/in: {MA}
_ Bei Minderjährigen: gesetzliche Vertretung`
    },
    {
      id: 'agb', titel: 'AGB für Kunden', kurz: 'Allgemeine Geschäftsbedingungen für Websites, Betreuung und weitere Leistungen.', fuer: 'kunden',
      text: `# Allgemeine Geschäftsbedingungen (AGB)
{FIRMA} · {INHABER} · {ADRESSE} {ORT} · Stand {STAND}

## 1. Geltung
- Diese AGB gelten für alle Leistungen von {FIRMA} für Geschäftskunden, insbesondere Websites, Website-Betreuung, Google-Unternehmensprofil und Flyer.
- Abweichungen gelten nur, wenn sie schriftlich vereinbart sind. Eine E-Mail genügt.

## 2. Offerte und Vertrag
- Offerten gelten bis zum angegebenen Datum. Der Vertrag entsteht, wenn der Kunde die Offerte bestätigt (schriftlich oder per E-Mail).
- Bei Websites ist der erste Entwurf gratis und unverbindlich.

## 3. Preise und Zahlung
- Alle Preise in CHF. {MWST_TEXT}
- Websites: 50 % bei Auftragsbeginn, 50 % beim Livegang. Andere Leistungen gemäss Offerte. Abos werden monatlich oder gemäss Offerte verrechnet.
- Rechnungen sind innert 30 Tagen zahlbar. Bei Verzug kann {FIRMA} nach einer Mahnung Verzugszins von 5 % verlangen (Art. 104 OR) und laufende Arbeiten oder die Betreuung unterbrechen.
- Die Domain (ca. 15–20 Fr. pro Jahr) läuft auf den Namen des Kunden.

## 4. Mitwirkung des Kunden
- Der Kunde liefert Texte, Bilder, Logos und Angaben rechtzeitig. Er bestätigt, dass er die Rechte daran hat, und ist für ihre Richtigkeit verantwortlich. Fehlen Inhalte, verschieben sich die Termine.
- Für die rechtlichen Angaben auf seiner Website (z. B. Impressum, Datenschutzerklärung) ist der Kunde verantwortlich. {FIRMA} hilft mit Vorlagen, ersetzt aber keine Rechtsberatung.

## 5. Abnahme und Korrekturen
- Korrekturen im Rahmen der Offerte sind inbegriffen. Weitergehende Wünsche verrechnet {FIRMA} nach Absprache.
- Mit dem Livegang auf Wunsch des Kunden gilt die Website als abgenommen.

## 6. Rechte an der Website
- Nach vollständiger Bezahlung gehört die Website dem Kunden. Er darf alle Inhalte, die {FIRMA} dafür erstellt hat, für seinen Betrieb frei nutzen.
- Für Inhalte und Software von Dritten (z. B. Schriften, Bilder, Plugins) gelten deren Lizenzen.
- {FIRMA} darf die Website als Referenz zeigen, ausser der Kunde wünscht es nicht.

## 7. Website-Betreuung (Abo)
- Inhalt und Preis gemäss Offerte. Die Betreuung ist nach den ersten 3 Monaten monatlich kündbar, auf das Ende eines Monats.
- Preisänderungen kündigt {FIRMA} mindestens 2 Monate im Voraus an. Der Kunde kann dann auf den Zeitpunkt der Änderung kündigen.

## 8. Drittanbieter und Ergebnisse
- Websites laufen bei Drittanbietern (Hosting, Domain). {FIRMA} wählt sie sorgfältig aus, haftet aber nicht für deren Ausfälle.
- {FIRMA} garantiert keine bestimmten Platzierungen bei Google, Besucherzahlen oder Umsätze.

## 9. Mängel und Haftung
- Mängel meldet der Kunde sofort nach der Entdeckung. {FIRMA} behebt Mängel an der eigenen Arbeit kostenlos.
- {FIRMA} haftet nur für Schäden, die absichtlich oder grobfahrlässig verursacht wurden. Die Haftung für leichte Fahrlässigkeit, entgangenen Gewinn und Folgeschäden ist ausgeschlossen, soweit das Gesetz es erlaubt (Art. 100 OR).

## 10. Datenschutz
- {FIRMA} bearbeitet Personendaten nach dem Datenschutzgesetz (DSG), nur für den Auftrag und die Kundenbetreuung, und gibt sie nicht zu Werbezwecken an Dritte weiter.

## 11. Recht und Gerichtsstand
- Es gilt Schweizer Recht. Gerichtsstand ist {ORT_KURZ}, soweit das Gesetz nichts anderes zwingend vorschreibt.`
    }
  ]
};
