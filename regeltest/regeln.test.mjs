// Prüft die Sicherheitsregeln (../firestore.rules) mit Googles Firestore-Emulator.
// Start: bash regeltest.sh in der Cloud Shell. Ergebnis: regeltest/ergebnis.txt
import { initializeTestEnvironment, assertSucceeds, assertFails } from '@firebase/rules-unit-testing';
import { doc, getDoc, setDoc, updateDoc, deleteDoc, addDoc, collection, getDocs, query, where } from 'firebase/firestore';
import { readFileSync, writeFileSync } from 'node:fs';

const env = await initializeTestEnvironment({ projectId: 'demo-kabra', firestore: { rules: readFileSync(new URL('../firestore.rules', import.meta.url), 'utf8') } });
const OWNER = 'kabrane.studio@gmx.ch';
const ctx = (uid, email, verified = true) => env.authenticatedContext(uid, { email, email_verified: verified }).firestore();
const owner = ctx('owner', OWNER), alice = ctx('alice', 'alice@test.ch'), bob = ctx('bob', 'bob@test.ch'), pete = ctx('pete', 'pete@test.ch'),
  xena = ctx('xena', 'xena@test.ch'), uv = ctx('uv', 'uv@test.ch', false), neu = ctx('neu', 'neu@test.ch'), anon = env.unauthenticatedContext().firestore();

await env.withSecurityRulesDisabled(async c => {
  const db = c.firestore(), S = (p, d) => setDoc(doc(db, p), d);
  await S('members/owner', { name: 'Zinédine', email: OWNER, role: 'admin', status: 'active' });
  for (const [u, st] of [['alice', 'active'], ['bob', 'active'], ['pete', 'pending'], ['xena', 'blocked'], ['uv', 'active']]) await S('members/' + u, { name: u, email: u + '@test.ch', role: 'member', status: st });
  await S('names/alice', { name: 'Alice' });
  await S('config/betrieb', { teamAktiv: true }); await S('config/firma', { name: 'Test' });
  await S('consent/alice', { start: { done: 'x' }, quiz: { ok: true } });
  await S('rollen/alice', { uid: 'alice', antrag: ['akquise', 'web'], aktiv: ['akquise', 'web'] });
  await S('jobs/j1', { status: 'offen', betrieb: 'Test', telefon: '071' }); await S('jobs/j2', { status: 'offen', betrieb: 'Test 2' });
  await S('leads/l1', { by: 'alice' }); await S('leads/l2', { by: 'bob' });
  await S('bewertung/l1', { leadBy: 'alice', betrag: 890 }); await S('bewertung/l2', { leadBy: 'bob' });
  await S('umsetzung/u1', { uid: 'alice', status: 'angeboten', betrag: 400 }); await S('umsetzung/u2', { uid: 'bob', status: 'angeboten', betrag: 400 });
  for (const [p, u] of [['p1', 'alice'], ['p2', 'bob']]) await S('projekte/' + p, { uid: u, status: 'entwurf', checkliste: [], links: [], notiz: '', by: 'owner' });
  await S('hinweise/h1', { an: ['alice'], text: 'x' }); await S('hinweise/h2', { an: ['bob'], text: 'y' });
  await S('events/e2', { by: 'bob', title: 'x' });
  await S('auszahlungen/a1', { uid: 'alice' }); await S('auszahlungen/a2', { uid: 'bob' });
  await S('sperrliste/071', { telefon: '071' }); await S('intern/i1', { x: 1 }); await S('intern/_betrieb', { police: 'geheim' }); await S('adminlog/x1', { x: 1 });
  await S('umfragen/f1', { frage: '?', optionen: ['a', 'b'], offen: true, mehrfach: false }); await S('umfragen/f1/stimmen/bob', { wahl: [0], uid: 'bob', at: 'x' });
  await S('umfragen/f2', { frage: 'Ideen?', optionen: [], offen: true, ideen: true }); await S('umfragen/f2/ideen/bob_1', { by: 'bob', text: 'Idee', at: 'x' });
  await S('teamchat/m1', { by: 'alice', text: 'hi', at: 'x' }); await S('teamchat/m2', { by: 'bob', text: 'hallo', at: 'x' });
  await S('data/users/bob/push', { news: true }); await S('ziele/alice', { anrufe: 10 });
});

const out = []; let ok = 0, bad = 0;
async function soll(erlaubt, name, fn) {
  try { await (erlaubt ? assertSucceeds(fn()) : assertFails(fn())); ok++; out.push('OK   ' + name) }
  catch (e) { bad++; out.push('FEHL ' + name + ' – ' + String((e && e.message) || e).split('\n')[0]) }
}
const J = (db, p) => doc(db, p), ja = true, nein = false;

// Anmeldung und Konten
await soll(nein, 'Ohne Anmeldung: Aufträge lesen', () => getDocs(collection(anon, 'jobs')));
await soll(nein, 'Wartet auf Freigabe: Aufträge lesen', () => getDocs(collection(pete, 'jobs')));
await soll(nein, 'Gesperrt: Aufträge lesen', () => getDocs(collection(xena, 'jobs')));
await soll(nein, 'E-Mail nicht bestätigt: Aufträge lesen', () => getDocs(collection(uv, 'jobs')));
await soll(ja, 'Mitglied: Aufträge lesen', () => getDocs(collection(alice, 'jobs')));
await soll(ja, 'Neues Konto anlegen (wartet auf Freigabe)', () => setDoc(J(neu, 'members/neu'), { name: 'Neu', email: 'neu@test.ch', role: 'member', status: 'pending', createdAt: 'x' }));
await soll(nein, 'Neues Konto gleich als Admin', () => setDoc(J(ctx('neu2', 'neu2@test.ch'), 'members/neu2'), { name: 'Neu2', email: 'neu2@test.ch', role: 'admin', status: 'active' }));
await soll(nein, 'Konto mit fremder E-Mail anlegen', () => setDoc(J(ctx('neu3', 'neu3@test.ch'), 'members/neu3'), { name: 'Neu3', email: OWNER, role: 'member', status: 'pending' }));
await soll(nein, 'Mitglied macht sich selbst zum Admin', () => updateDoc(J(alice, 'members/alice'), { role: 'admin' }));
await soll(nein, 'Wartende Person gibt sich selbst frei', () => updateDoc(J(pete, 'members/pete'), { status: 'active' }));
await soll(ja, 'Mitglied liest eigenes Konto', () => getDoc(J(alice, 'members/alice')));
await soll(nein, 'Mitglied liest fremdes Konto (E-Mail, Lohn)', () => getDoc(J(alice, 'members/bob')));
await soll(nein, 'Mitglied listet alle Konten', () => getDocs(collection(alice, 'members')));
await soll(ja, 'Inhaber listet alle Konten', () => getDocs(collection(owner, 'members')));
await soll(ja, 'Inhaber gibt frei', () => updateDoc(J(owner, 'members/pete'), { status: 'active' }));
await soll(ja, 'Mitglied liest Namen', () => getDocs(collection(alice, 'names')));
await soll(nein, 'Mitglied ändert Namen', () => setDoc(J(alice, 'names/bob'), { name: 'Hacker' }));
// Aufträge
await soll(ja, 'Mitglied mit Training und Rolle nimmt Auftrag an', () => updateDoc(J(alice, 'jobs/j1'), { status: 'angenommen', assignee: 'alice', claimedAt: 'x', updatedAt: 'x' }));
await soll(nein, 'Mitglied ohne Training/Rolle nimmt Auftrag an', () => updateDoc(J(bob, 'jobs/j2'), { status: 'angenommen', assignee: 'bob', claimedAt: 'x', updatedAt: 'x' }));
await soll(nein, 'Mitglied nimmt Auftrag für jemand anderen an', () => updateDoc(J(alice, 'jobs/j2'), { status: 'angenommen', assignee: 'bob', claimedAt: 'x', updatedAt: 'x' }));
await soll(nein, 'Mitglied ändert Telefonnummer im Auftrag', () => updateDoc(J(alice, 'jobs/j1'), { telefon: '000' }));
await soll(nein, 'Mitglied legt Auftrag an', () => addDoc(collection(alice, 'jobs'), { status: 'offen' }));
await soll(nein, 'Mitglied löscht Auftrag', () => deleteDoc(J(alice, 'jobs/j2')));
// Meldungen, Bewertung, Auszahlungen
await soll(ja, 'Mitglied meldet eigenen Kunden', () => addDoc(collection(alice, 'leads'), { by: 'alice', betrieb: 'X' }));
await soll(nein, 'Mitglied meldet im Namen anderer', () => addDoc(collection(alice, 'leads'), { by: 'bob', betrieb: 'X' }));
await soll(ja, 'Mitglied liest eigene Meldung', () => getDoc(J(alice, 'leads/l1')));
await soll(nein, 'Mitglied liest fremde Meldung', () => getDoc(J(alice, 'leads/l2')));
await soll(ja, 'Mitglied listet eigene Meldungen', () => getDocs(query(collection(alice, 'leads'), where('by', '==', 'alice'))));
await soll(nein, 'Mitglied listet alle Meldungen', () => getDocs(collection(alice, 'leads')));
await soll(nein, 'Mitglied ändert seine Meldung (Betrag)', () => updateDoc(J(alice, 'leads/l1'), { betrag: 9999 }));
await soll(ja, 'Mitglied liest eigene Bewertung', () => getDoc(J(alice, 'bewertung/l1')));
await soll(nein, 'Mitglied liest fremde Bewertung', () => getDoc(J(alice, 'bewertung/l2')));
await soll(nein, 'Mitglied ändert Bewertung (Betrag)', () => updateDoc(J(alice, 'bewertung/l1'), { betrag: 9999 }));
await soll(ja, 'Mitglied liest eigene Auszahlung', () => getDoc(J(alice, 'auszahlungen/a1')));
await soll(nein, 'Mitglied liest fremde Auszahlung', () => getDoc(J(alice, 'auszahlungen/a2')));
await soll(nein, 'Mitglied schreibt Auszahlung', () => setDoc(J(alice, 'auszahlungen/a9'), { uid: 'alice', betrag: 1000 }));
// Umsetzung, Rollen, Projekte
await soll(ja, 'Webdesigner nimmt eigene Umsetzung an', () => updateDoc(J(alice, 'umsetzung/u1'), { status: 'angenommen', antwortAm: 'x', updatedAt: 'x' }));
await soll(nein, 'Umsetzung: Betrag selbst erhöhen', () => updateDoc(J(alice, 'umsetzung/u1'), { betrag: 9999 }));
await soll(nein, 'Ohne Rolle Webdesign: Umsetzung annehmen', () => updateDoc(J(bob, 'umsetzung/u2'), { status: 'angenommen', antwortAm: 'x', updatedAt: 'x' }));
await soll(nein, 'Fremde Umsetzung lesen', () => getDoc(J(alice, 'umsetzung/u2')));
await soll(ja, 'Rolle beantragen', () => setDoc(J(bob, 'rollen/bob'), { uid: 'bob', antrag: ['akquise'], aktiv: [], antragAm: 'x' }));
await soll(nein, 'Rolle selbst bestätigen', () => updateDoc(J(bob, 'rollen/bob'), { aktiv: ['akquise'] }));
await soll(nein, 'Rolle für andere beantragen', () => setDoc(J(bob, 'rollen/xena'), { uid: 'xena', antrag: ['web'], aktiv: [] }));
await soll(ja, 'Eigenes Projekt pflegen', () => updateDoc(J(alice, 'projekte/p1'), { status: 'korrektur', by: 'alice', updatedAt: 'x' }));
await soll(nein, 'Fremdes Projekt ändern', () => updateDoc(J(alice, 'projekte/p2'), { status: 'live', by: 'alice', updatedAt: 'x' }));
await soll(nein, 'Fremdes Projekt lesen', () => getDoc(J(alice, 'projekte/p2')));
// Erinnerungen, News, Einstellungen, Protokoll
await soll(ja, 'Eigene Erinnerung lesen', () => getDoc(J(alice, 'hinweise/h1')));
await soll(nein, 'Fremde Erinnerung lesen', () => getDoc(J(alice, 'hinweise/h2')));
await soll(nein, 'Mitglied schickt Erinnerung', () => addDoc(collection(alice, 'hinweise'), { an: ['bob'], text: 'x' }));
await soll(ja, 'Mitglied liest News', () => getDocs(collection(alice, 'news')));
await soll(nein, 'Mitglied schreibt News', () => addDoc(collection(alice, 'news'), { title: 'x' }));
await soll(nein, 'Mitglied ändert Einstellungen (Firma)', () => setDoc(J(alice, 'config/firma'), { name: 'Hack' }));
await soll(nein, 'Mitglied liest interne Daten (Police)', () => getDoc(J(alice, 'intern/_betrieb')));
await soll(nein, 'Mitglied liest Admin-Protokoll', () => getDocs(collection(alice, 'adminlog')));
await soll(ja, 'Inhaber liest interne Daten', () => getDoc(J(owner, 'intern/_betrieb')));
await soll(ja, 'Mitglied trägt Team-Termin ein', () => addDoc(collection(alice, 'events'), { by: 'alice', title: 'x' }));
await soll(nein, 'Mitglied löscht fremden Termin', () => deleteDoc(J(alice, 'events/e2')));
await soll(ja, 'Aktivität eintragen', () => addDoc(collection(alice, 'activity'), { typ: 'x', text: 'x', by: 'alice', createdAt: 'x' }));
await soll(nein, 'Aktivität im Namen anderer', () => addDoc(collection(alice, 'activity'), { typ: 'x', text: 'x', by: 'bob', createdAt: 'x' }));
// Sperrliste, Rangliste, Ziele, Bestätigungen, Profil, Privates
await soll(ja, 'Einzelne Nummer auf Sperrliste prüfen', () => getDoc(J(alice, 'sperrliste/071')));
await soll(nein, 'Ganze Sperrliste lesen', () => getDocs(collection(alice, 'sperrliste')));
await soll(ja, 'Wochenzahl +1 Anruf', () => setDoc(J(alice, 'stats/2026-W49_alice'), { uid: 'alice', woche: '2026-W49', anrufe: 1, meldungen: 0, gewonnen: 0, at: 'x' }));
await soll(nein, 'Wochenzahl +5 Anrufe auf einmal', () => updateDoc(J(alice, 'stats/2026-W49_alice'), { anrufe: 6 }));
await soll(nein, 'Abschlüsse selbst zählen', () => updateDoc(J(alice, 'stats/2026-W49_alice'), { gewonnen: 3 }));
await soll(nein, 'Zahlen für andere schreiben', () => setDoc(J(alice, 'stats/2026-W49_bob'), { uid: 'bob', woche: '2026-W49', anrufe: 1 }));
await soll(nein, 'Eigenes Ziel ändern', () => setDoc(J(alice, 'ziele/alice'), { anrufe: 1 }));
await soll(ja, 'Eigene Bestätigung schreiben', () => setDoc(J(alice, 'consent/alice'), { version: 3 }, { merge: true }));
await soll(nein, 'Bestätigung für andere schreiben', () => setDoc(J(alice, 'consent/bob'), { version: 3 }));
await soll(ja, 'Eigenes Profil-Icon', () => setDoc(J(alice, 'profil/alice'), { icon: '😀', farbe: '#112233', updatedAt: 'x' }));
await soll(nein, 'Profilbild mit fremdem Inhalt (kein Bild)', () => setDoc(J(alice, 'profil/alice'), { bild: 'javascript:alert(1)' }));
await soll(nein, 'Fremdes Profil ändern', () => setDoc(J(alice, 'profil/bob'), { icon: 'x' }));
await soll(ja, 'Eigene private Daten lesen', () => getDocs(collection(alice, 'data/users/alice/privat/events')));
await soll(nein, 'Fremde Push-Einstellungen lesen', () => getDoc(J(alice, 'data/users/bob/push')));
// Umfragen und Ideen
await soll(nein, 'Mitglied startet Umfrage', () => addDoc(collection(alice, 'umfragen'), { frage: 'x', optionen: ['a', 'b'], offen: true }));
await soll(ja, 'Inhaber startet Umfrage', () => addDoc(collection(owner, 'umfragen'), { frage: 'x', optionen: ['a', 'b'], offen: true }));
await soll(ja, 'Abstimmen (eine Antwort)', () => setDoc(J(alice, 'umfragen/f1/stimmen/alice'), { wahl: [1], uid: 'alice', at: 'x' }));
await soll(nein, 'Zwei Antworten, wo nur eine erlaubt', () => setDoc(J(alice, 'umfragen/f1/stimmen/alice'), { wahl: [0, 1], uid: 'alice', at: 'x' }));
await soll(nein, 'Im Namen anderer abstimmen', () => setDoc(J(alice, 'umfragen/f1/stimmen/bob'), { wahl: [1], uid: 'bob', at: 'x' }));
await soll(nein, 'Fremde Stimme lesen', () => getDoc(J(alice, 'umfragen/f1/stimmen/bob')));
await soll(nein, 'Alle Stimmen listen', () => getDocs(collection(alice, 'umfragen/f1/stimmen')));
await soll(ja, 'Inhaber sieht alle Stimmen', () => getDocs(collection(owner, 'umfragen/f1/stimmen')));
await soll(ja, 'Idee einreichen (1 von 3)', () => setDoc(J(alice, 'umfragen/f2/ideen/alice_1'), { by: 'alice', text: 'Ortsnah', at: 'x' }));
await soll(nein, 'Vierte Idee', () => setDoc(J(alice, 'umfragen/f2/ideen/alice_4'), { by: 'alice', text: 'Vier', at: 'x' }));
await soll(nein, 'Idee im Namen anderer', () => setDoc(J(alice, 'umfragen/f2/ideen/bob_2'), { by: 'bob', text: 'Fremd', at: 'x' }));
await soll(nein, 'Idee länger als 40 Zeichen', () => setDoc(J(alice, 'umfragen/f2/ideen/alice_2'), { by: 'alice', text: 'x'.repeat(41), at: 'x' }));
await soll(nein, 'Fremde Idee löschen', () => deleteDoc(J(alice, 'umfragen/f2/ideen/bob_1')));
await soll(nein, 'In Ideen-Umfrage abstimmen', () => setDoc(J(alice, 'umfragen/f2/stimmen/alice'), { wahl: [0], uid: 'alice', at: 'x' }));
await soll(nein, 'Wartende Person liest Ideen', () => getDocs(collection(neu, 'umfragen/f2/ideen')));
// Chat
await soll(ja, 'Team-Chat schreiben', () => addDoc(collection(alice, 'teamchat'), { by: 'alice', text: 'Hoi', at: 'x', erw: ['bob'] }));
await soll(nein, 'Team-Chat im Namen anderer', () => addDoc(collection(alice, 'teamchat'), { by: 'bob', text: 'Fake', at: 'x' }));
await soll(nein, 'Team-Chat über 1000 Zeichen', () => addDoc(collection(alice, 'teamchat'), { by: 'alice', text: 'x'.repeat(1001), at: 'x' }));
await soll(nein, 'Fremde Team-Nachricht löschen', () => deleteDoc(J(alice, 'teamchat/m2')));
await soll(ja, 'Inhaber entfernt Team-Nachricht', () => deleteDoc(J(owner, 'teamchat/m2')));
await soll(nein, 'Gesperrt: Team-Chat lesen', () => getDocs(collection(xena, 'teamchat')));
await soll(ja, 'Gespräch zu zweit anlegen', () => setDoc(J(alice, 'direkt/alice~bob'), { mit: ['alice', 'bob'], zuletzt: { by: 'alice', text: 'Hoi', at: 'x' }, at: 'x' }));
await soll(ja, 'Nachricht zu zweit schreiben', () => addDoc(collection(alice, 'direkt/alice~bob/nachrichten'), { by: 'alice', text: 'Hoi Bob', at: 'x' }));
await soll(ja, 'Partner liest das Gespräch', () => getDocs(collection(bob, 'direkt/alice~bob/nachrichten')));
await soll(ja, 'Partner listet seine Gespräche', () => getDocs(query(collection(bob, 'direkt'), where('mit', 'array-contains', 'bob'))));
await soll(nein, 'Inhaber liest fremdes Gespräch', () => getDoc(J(owner, 'direkt/alice~bob')));
await soll(nein, 'Inhaber liest fremde Nachrichten', () => getDocs(collection(owner, 'direkt/alice~bob/nachrichten')));
await soll(nein, 'Inhaber schreibt in fremdes Gespräch', () => addDoc(collection(owner, 'direkt/alice~bob/nachrichten'), { by: 'owner', text: 'x', at: 'x' }));
await soll(nein, 'Gespräch mit gesperrter Person anlegen', () => setDoc(J(alice, 'direkt/alice~xena'), { mit: ['alice', 'xena'], zuletzt: { by: 'alice', text: 'x', at: 'x' }, at: 'x' }));
await soll(nein, 'Gespräch für zwei andere anlegen', () => setDoc(J(owner, 'direkt/alice~bob2'), { mit: ['alice', 'bob2'], zuletzt: { by: 'owner', text: 'x', at: 'x' }, at: 'x' }));
await soll(nein, 'Nachricht ohne angelegtes Gespräch', () => addDoc(collection(alice, 'direkt/alice~owner/nachrichten'), { by: 'alice', text: 'x', at: 'x' }));

out.push('', `${ok} OK, ${bad} Fehler`);
writeFileSync(new URL('./ergebnis.txt', import.meta.url), out.join('\n') + '\n');
console.log(out.join('\n'));
await env.cleanup();
process.exit(bad ? 1 : 0);
