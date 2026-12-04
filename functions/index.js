/* Team-App – Mitteilungen aufs Handy (Cloud Functions, Region Zürich) */
const { onDocumentCreated, onDocumentWritten } = require('firebase-functions/v2/firestore');
const { onSchedule } = require('firebase-functions/v2/scheduler');
const { setGlobalOptions } = require('firebase-functions/v2');
const { initializeApp } = require('firebase-admin/app');
const { getFirestore } = require('firebase-admin/firestore');
const { getMessaging } = require('firebase-admin/messaging');
const L = require('./logik');

initializeApp();
setGlobalOptions({ region: 'europe-west6', maxInstances: 2, memory: '256MiB' });
const db = getFirestore();

async function aktive() { const s = await db.collection('members').where('status', '==', 'active').get(); return s.docs.map(d => ({ id: d.id, ...d.data() })) }
async function geraete(uid, art) {
  const p = await db.doc(`data/users/${uid}/push`).get();
  if (!L.willMitteilung(p.exists ? p.data() : {}, art)) return [];
  const s = await db.collection(`data/users/${uid}/push/geraete`).get();
  return s.docs.map(d => ({ ref: d.ref, token: d.get('token') })).filter(x => x.token);
}
async function senden(uids, msg, art) {
  const ziel = [...new Set(uids)].filter(Boolean); if (!ziel.length) return 0;
  const liste = (await Promise.all(ziel.map(u => geraete(u, art)))).flat(); if (!liste.length) return 0;
  let ok = 0;
  for (let i = 0; i < liste.length; i += 500) {
    const teil = liste.slice(i, i + 500);
    const res = await getMessaging().sendEachForMulticast({ tokens: teil.map(x => x.token), data: L.daten(msg), webpush: { headers: { Urgency: 'high', TTL: String(msg.ttl || 86400) } } });
    ok += res.successCount;
    await Promise.all(res.responses.map((r, j) => (!r.success && r.error && L.tokenUngueltig(r.error.code)) ? teil[j].ref.delete().catch(() => { }) : null));
  }
  return ok;
}

exports.neueMeldung = onDocumentCreated('leads/{id}', async ev => {
  const l = ev.data && ev.data.data(); if (!l) return;
  const ms = await aktive(), von = ms.find(m => m.id === l.by);
  await senden(L.admins(ms).filter(id => id !== l.by), L.textMeldung(l, von && von.name, ev.params.id), 'meldungen');
});
exports.neueAnmeldung = onDocumentCreated('members/{id}', async ev => {
  const m = ev.data && ev.data.data(); if (!m || m.status !== 'pending') return;
  await senden(L.admins(await aktive()), L.textAnmeldung(m, ev.params.id), 'anmeldungen');
});
exports.neueNews = onDocumentCreated('news/{id}', async ev => {
  const n = ev.data && ev.data.data(); if (!n) return;
  const ms = await aktive();
  await senden(ms.map(m => m.id).filter(id => id !== n.by), L.textNews(n, ev.params.id), 'news');
});
exports.neueAuftraege = onDocumentCreated('activity/{id}', async ev => {
  const a = ev.data && ev.data.data(); if (!L.istAuftragsAktivitaet(a)) return;
  const ms = await aktive();
  await senden(ms.filter(m => m.role !== 'admin').map(m => m.id).filter(id => id !== a.by), L.textAuftraege(a), 'auftraege');
});
exports.neueUmfrage = onDocumentCreated('umfragen/{id}', async ev => {
  const u = ev.data && ev.data.data(); if (!u) return;
  const ms = await aktive();
  await senden(ms.map(m => m.id).filter(id => id !== u.by), L.textUmfrage(u, ev.params.id), 'umfragen');
});
exports.neuerHinweis = onDocumentCreated('hinweise/{id}', async ev => {
  const h = ev.data && ev.data.data(); if (!h || !Array.isArray(h.an)) return;
  const aktiv = new Set((await aktive()).map(m => m.id));
  await senden(h.an.filter(u => aktiv.has(u)), L.textHinweis(h, ev.params.id), 'news');
});
/* Chat: Mitteilung bei Nachrichten zu zweit und bei @Erwähnung im Team-Chat */
exports.chatTeam = onDocumentCreated('teamchat/{id}', async ev => {
  const m = ev.data && ev.data.data(); if (!m || !Array.isArray(m.erw) || !m.erw.length) return;
  const ms = await aktive(), von = ms.find(x => x.id === m.by);
  await senden(L.chatEmpfaenger(m, 'team', ms), L.textChat(m, von && von.name, 'team'), 'chat');
});
exports.chatDirekt = onDocumentCreated('direkt/{cid}/nachrichten/{id}', async ev => {
  const m = ev.data && ev.data.data(); if (!m) return;
  const ms = await aktive(), von = ms.find(x => x.id === m.by);
  await senden(L.chatEmpfaenger(m, ev.params.cid, ms), L.textChat(m, von && von.name, ev.params.cid), 'chat');
});
/* Stimmen auszählen: das Team sieht nur die Zahlen, nie wer was gewählt hat */
exports.umfrageZaehlen = onDocumentWritten('umfragen/{id}/stimmen/{uid}', async ev => {
  const ref = db.doc(`umfragen/${ev.params.id}`);
  await db.runTransaction(async t => {
    const u = await t.get(ref); if (!u.exists) return;
    const s = await t.get(ref.collection('stimmen'));
    t.update(ref, { ergebnis: { ...L.zaehlen((u.get('optionen') || []).length, s.docs.map(d => d.data())), at: new Date().toISOString() } });
  });
});
/* Alle 5 Minuten, rund um die Uhr: Erinnerungen an Termine und Rückrufe, abgelaufene Umfragen schliessen */
exports.erinnerungen = onSchedule({ schedule: '*/5 * * * *', timeZone: 'Europe/Zurich' }, async () => {
  const jetzt = L.lokal(new Date()), ms = await aktive(), g = { admins: L.admins(ms), alle: ms.map(m => m.id) };
  const offen = await db.collection('umfragen').where('offen', '==', true).get();
  for (const d of offen.docs) if (L.umfrageAbgelaufen(d.data(), jetzt.datum)) await d.ref.update({ offen: false, beendetAm: new Date().toISOString() });
  const team = await db.collection('events').where('date', '==', jetzt.datum).get();
  for (const d of team.docs) { const ev = { id: d.id, ...d.data() }; if (!L.faellig(ev, jetzt)) continue; await d.ref.update({ remindedAt: new Date().toISOString() }); await senden(L.empfaenger(ev, g), L.textTermin(ev), 'erinnerungen') }
  for (const m of ms) {
    const s = await db.collection(`data/users/${m.id}/privat/events`).where('date', '==', jetzt.datum).get();
    for (const d of s.docs) { const ev = { id: d.id, ...d.data() }; if (!L.faellig(ev, jetzt)) continue; await d.ref.update({ remindedAt: new Date().toISOString() }); await senden([m.id], L.textTermin(ev), 'erinnerungen') }
  }
});
