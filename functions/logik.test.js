const a = require('assert'), L = require('./logik');
// Zeitzone: 4.12.2026 07:50 UTC = 08:50 in Zürich (Winterzeit)
const j = L.lokal(new Date('2026-12-04T07:50:00Z')); a.deepStrictEqual(j, { datum: '2026-12-04', min: 8 * 60 + 50 });
// Sommerzeit: 1.7.2027 06:00 UTC = 08:00 Zürich
a.deepStrictEqual(L.lokal(new Date('2027-07-01T06:00:00Z')), { datum: '2027-07-01', min: 480 });
// Fälligkeit
a.ok(L.faellig({ date: '2026-12-04', time: '09:00' }, j));          // in 10 Minuten
a.ok(L.faellig({ date: '2026-12-04', time: '09:05' }, j));          // in 15 Minuten
a.ok(!L.faellig({ date: '2026-12-04', time: '09:10' }, j));         // zu früh
a.ok(L.faellig({ date: '2026-12-04', time: '08:46' }, j));          // knapp vorbei, noch schicken
a.ok(!L.faellig({ date: '2026-12-04', time: '08:40' }, j));         // zu spät
a.ok(!L.faellig({ date: '2026-12-04', time: '09:00', remindedAt: 'x' }, j)); // schon erinnert
a.ok(!L.faellig({ date: '2026-12-05', time: '09:00' }, j));         // anderer Tag
a.ok(L.faellig({ date: '2026-12-04' }, { datum: '2026-12-04', min: 450 }));  // ganztägig 7.30
a.ok(!L.faellig({ date: '2026-12-04' }, j));
// Selbst gewählte Erinnerung
a.ok(L.faellig({ date: '2026-12-04', time: '09:50', erinnern: 60 }, j));          // 1 Std. vorher
a.ok(!L.faellig({ date: '2026-12-04', time: '09:51', erinnern: 60 }, j));         // noch zu früh
a.ok(!L.faellig({ date: '2026-12-04', time: '08:55', erinnern: -1 }, j));         // keine Erinnerung
a.ok(!L.faellig({ date: '2026-12-04', time: '08:55', erinnern: 0 }, j) && L.faellig({ date: '2026-12-04', time: '08:50', erinnern: 0 }, j)); // zur Startzeit
a.ok(L.faellig({ date: '2026-12-04', time: '08:56', erinnern: '15' }, j));        // Zahl als Text
a.ok(!L.faellig({ date: '2026-12-04', erinnern: -1 }, { datum: '2026-12-04', min: 455 })); // ganztägig, keine
a.strictEqual(L.textTermin({ time: '12:36', title: 'Test' }).body, 'Beginnt um 12:36 Uhr');
// Empfänger
const ms = [{ id: 'a', role: 'admin' }, { id: 'b', role: 'member' }, { id: 'c', role: 'member', email: 'Kabrane.Studio@gmx.ch' }];
a.deepStrictEqual(L.admins(ms), ['a', 'c']);
a.deepStrictEqual(L.empfaenger({ fuer: 'admin' }, { admins: ['a'], alle: ['a', 'b'] }), ['a']);
a.deepStrictEqual(L.empfaenger({}, { admins: ['a'], alle: ['a', 'b'] }), ['a', 'b']);
a.ok(L.willMitteilung({}, 'news') && !L.willMitteilung({ news: false }, 'news'));
a.ok(L.tokenUngueltig('messaging/registration-token-not-registered') && !L.tokenUngueltig('messaging/internal-error'));
// Texte
const t = L.textMeldung({ art: 'Abschluss', betrieb: 'Testbetrieb AG', paket: 'Business', abo: 'Plus', rueckruf: { date: '2026-12-05', time: '11:00' } }, 'Lara Muster', 'x1');
a.strictEqual(t.title, 'Abschluss: Testbetrieb AG'); a.ok(t.body.includes('Rückruf 05.12.2026 11:00') && t.body.includes('von Lara Muster'));
a.strictEqual(L.textAuftraege({ typ: 'job', text: 'Neuer Auftrag «Beck AG»' }).body, '«Beck AG»');
a.ok(L.istAuftragsAktivitaet({ typ: 'import' }) && !L.istAuftragsAktivitaet({ typ: 'lead' }));
a.strictEqual(L.daten({ title: 'x'.repeat(200), body: 'y' }).title.length, 110);
// Umfragen
a.deepStrictEqual(L.zaehlen(3, [{ wahl: [0] }, { wahl: [2] }, { wahl: [2, 2] }, { wahl: [7] }, { wahl: 'x' }, {}]), { zahlen: [1, 0, 2], total: 3 });
a.deepStrictEqual(L.zaehlen(2, [{ wahl: [0, 1] }, { wahl: [1] }]), { zahlen: [1, 2], total: 2 });
a.deepStrictEqual(L.zaehlen(2, []), { zahlen: [0, 0], total: 0 });
a.ok(L.umfrageAbgelaufen({ offen: true, endet: '2026-12-03' }, '2026-12-04'));
a.ok(!L.umfrageAbgelaufen({ offen: true, endet: '2026-12-04' }, '2026-12-04'));
a.ok(!L.umfrageAbgelaufen({ offen: true, endet: null }, '2026-12-04') && !L.umfrageAbgelaufen({ offen: false, endet: '2026-12-01' }, '2026-12-04'));
const tu = L.textUmfrage({ frage: 'Wann passt der Team-Call?', optionen: ['Mo 18 Uhr', 'Di 19 Uhr'] }, 'u1');
a.strictEqual(tu.title, 'Umfrage: Wann passt der Team-Call?'); a.strictEqual(tu.body, 'Mo 18 Uhr · Di 19 Uhr'); a.strictEqual(tu.url, './#umfragen');
console.log('Mitteilungs-Logik: alle Prüfungen bestanden');
{ const t = L.textUmfrage({ frage: 'Neuer Name?', ideen: true, optionen: [] }, 'u1'); a.strictEqual(t.title, 'Ideen gesucht: Neuer Name?'); a.ok(/3 eigene Ideen/.test(t.body)) }
{ const ms = [{ id: 'a', name: 'Joline Muggli' }, { id: 'b', name: 'Kiko' }, { id: 'c', name: 'Miguel Ghrairi' }];
  a.deepStrictEqual(L.chatEmpfaenger({ by: 'a', text: 'Hallo @Kiko und @miguel!', erw: ['b', 'c'] }, 'team', ms), ['b', 'c']);
  a.deepStrictEqual(L.chatEmpfaenger({ by: 'a', text: 'Hallo zusammen', erw: ['b', 'c'] }, 'team', ms), []);
  a.deepStrictEqual(L.chatEmpfaenger({ by: 'a', text: '@Joline selber', erw: ['a'] }, 'team', ms), []);
  a.deepStrictEqual(L.chatEmpfaenger({ by: 'a', text: 'x' }, 'a~b', ms), ['b']);
  a.deepStrictEqual(L.chatEmpfaenger({ by: 'a', text: 'x' }, 'a~z', ms), []);
  a.strictEqual(L.erwaehnt('mail@kiko.ch', 'Kiko'), false);
  const t = L.textChat({ text: 'Hoi' }, 'Joline', 'team'); a.strictEqual(t.title, 'Joline im Team-Chat'); a.strictEqual(t.url, './#chat/team') }
{ const h = L.textHinweis({ titel: 'Erinnerung von Zinédine', text: 'Noch offen für dich: Rolle wählen' }, 'x1'); a.strictEqual(h.title, 'Erinnerung von Zinédine'); a.strictEqual(h.url, './#heute'); a.strictEqual(h.tag, 'hinweis-x1') }
