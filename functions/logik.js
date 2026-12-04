/* Team-App – reine Logik der Mitteilungen (ohne Firebase, testbar) */
const OWNER = 'kabrane.studio@gmx.ch';
const TZ = 'Europe/Zurich';
function lokal(now) {
  const p = Object.fromEntries(new Intl.DateTimeFormat('en-GB', { timeZone: TZ, year: 'numeric', month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit', hourCycle: 'h23' }).formatToParts(now).map(x => [x.type, x.value]));
  return { datum: `${p.year}-${p.month}-${p.day}`, min: (+p.hour) * 60 + (+p.minute) };
}
/* Termin fällig? So viele Minuten vorher, wie beim Termin gewählt (Standard 15, -1 = keine Erinnerung),
   bis 5 Minuten nach dem Start; ganztägige Termine um 7.30 Uhr */
function vorlaufVon(ev, standard = 15) { const v = ev && ev.erinnern; return v == null || v === '' ? standard : Number(v) }
function faellig(ev, jetzt, standard = 15) {
  if (!ev || ev.remindedAt || ev.date !== jetzt.datum) return false;
  const vorlauf = vorlaufVon(ev, standard); if (!(vorlauf >= 0)) return false;
  if (!ev.time) return jetzt.min >= 450 && jetzt.min < 480;
  const [h, m] = String(ev.time).split(':').map(Number); if (isNaN(h)) return false;
  const diff = h * 60 + (m || 0) - jetzt.min; return diff <= vorlauf && diff >= -5;
}
const admins = ms => ms.filter(m => m.role === 'admin' || String(m.email || '').toLowerCase() === OWNER).map(m => m.id);
const empfaenger = (ev, g) => ev.fuer === 'admin' ? g.admins : g.alle;
const willMitteilung = (prefs, art) => !prefs || prefs[art] !== false;
const tokenUngueltig = code => /registration-token-not-registered|invalid-registration-token|invalid-argument/.test(String(code || ''));
const kurz = (s, n) => { s = String(s || '').replace(/\s+/g, ' ').trim(); return s.length > n ? s.slice(0, n - 1) + '…' : s };
const daten = m => ({ title: kurz(m.title, 110), body: kurz(m.body, 240), url: m.url || './', tag: String(m.tag || '') });
const datumCH = d => String(d || '').split('-').reverse().join('.');
const textMeldung = (l, von, id) => ({ title: (l.art === 'Abschluss' ? 'Abschluss: ' : 'Neue Meldung: ') + (l.betrieb || ''), body: [l.art, l.paket && 'Paket ' + l.paket, l.abo && 'Abo ' + l.abo, von && 'von ' + von, l.rueckruf && l.rueckruf.date && 'Rückruf ' + datumCH(l.rueckruf.date) + (l.rueckruf.time ? ' ' + l.rueckruf.time : '')].filter(Boolean).join(' · '), url: './#melden', tag: 'lead-' + id });
const textAnmeldung = (m, id) => ({ title: 'Neue Anmeldung', body: (m.name || 'Jemand') + ' wartet auf deine Freigabe.', url: './#team', tag: 'member-' + id });
const textNews = (n, id) => ({ title: (n.wichtig ? 'Wichtig: ' : '') + (n.title || 'News'), body: String(n.text || '').split('\n')[0], url: './#news', tag: 'news-' + id });
const istAuftragsAktivitaet = a => !!a && (a.typ === 'import' || a.typ === 'job');
const textAuftraege = a => ({ title: a.typ === 'import' ? 'Neue Aufträge' : 'Neuer Auftrag', body: String(a.text || '').replace(/^Neuer Auftrag /, ''), url: './#auftraege', tag: 'jobs' });
/* Umfragen: Stimmen zählen (jede Person einmal, Antworten ausserhalb der Liste werden ignoriert) */
function zaehlen(anzahl, stimmen) {
  const zahlen = Array.from({ length: anzahl }, () => 0); let total = 0;
  for (const s of stimmen || []) { const w = [...new Set(Array.isArray(s && s.wahl) ? s.wahl : [])].filter(i => Number.isInteger(i) && i >= 0 && i < anzahl); if (!w.length) continue; total++; w.forEach(i => { zahlen[i]++ }) }
  return { zahlen, total };
}
const umfrageAbgelaufen = (u, datum) => !!u && u.offen !== false && !!u.endet && String(u.endet) < datum;
const textHinweis = (h, id) => ({ title: h.titel || 'Erinnerung', body: String(h.text || ''), url: './#heute', tag: 'hinweis-' + id });
const textUmfrage = (u, id) => u && u.ideen ? ({ title: 'Ideen gesucht: ' + (u.frage || ''), body: 'Schlag bis zu 3 eigene Ideen vor – danach stimmt das Team ab.', url: './#umfragen', tag: 'umfrage-' + id }) : ({ title: 'Umfrage: ' + (u.frage || ''), body: (u.optionen || []).join(' · ') || 'Jetzt abstimmen', url: './#umfragen', tag: 'umfrage-' + id });
const textTermin = ev => ({ title: (ev.time ? ev.time + ' · ' : 'Heute · ') + (ev.title || 'Termin'), body: [ev.time ? 'Beginnt um ' + ev.time + ' Uhr' : 'Ganztägig', ev.ort, ev.notiz].filter(Boolean).join(' · '), url: './#kalender', tag: 'ev-' + (ev.id || ''), ttl: 3600 });
/* Chat: wer bekommt eine Mitteilung? Zu zweit die andere Person, im Team-Chat nur wer mit @Vorname erwähnt ist */
const reEsc = s => String(s).replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
const erwaehnt = (text, name) => { const v = String(name || '').trim().split(/\s+/)[0]; return !!v && new RegExp('(^|[^\\p{L}\\d])@' + reEsc(v) + '(?![\\p{L}\\d])', 'iu').test(String(text || '')) };
function chatEmpfaenger(m, cid, ms) {
  if (!m || !m.by) return [];
  const aktiv = new Map((ms || []).map(x => [x.id, x]));
  const roh = cid === 'team' ? (Array.isArray(m.erw) ? m.erw : []).filter(u => aktiv.has(u) && erwaehnt(m.text, aktiv.get(u).name)) : String(cid || '').split('~');
  return [...new Set(roh)].filter(u => u && u !== m.by && aktiv.has(u));
}
const textChat = (m, von, cid) => ({ title: cid === 'team' ? (von || 'Jemand') + ' im Team-Chat' : (von || 'Neue Nachricht'), body: String((m && m.text) || ''), url: './#chat/' + cid, tag: 'chat-' + cid });
module.exports = { OWNER, lokal, vorlaufVon, faellig, admins, empfaenger, willMitteilung, tokenUngueltig, daten, textMeldung, textAnmeldung, textNews, istAuftragsAktivitaet, textAuftraege, textTermin, zaehlen, umfrageAbgelaufen, textUmfrage, textHinweis, erwaehnt, chatEmpfaenger, textChat };
