/* Team-App – Anmeldung und Datenbank (Firebase) */
const V = '13.4.0';
const CFG = window.TEAM_CONFIG || {};
const gate = document.getElementById('gate');
const root = document.getElementById('appRoot');
const esc = v => String(v ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const LS = { get(k, d) { try { const v = localStorage.getItem('kteam.' + k); return v == null ? d : JSON.parse(v) } catch (e) { return d } }, set(k, v) { try { localStorage.setItem('kteam.' + k, JSON.stringify(v)) } catch (e) { } }, del(k) { try { localStorage.removeItem('kteam.' + k) } catch (e) { } } };
const appUrl = () => location.origin + location.pathname.replace(/index\.html$/, '');
window.__teamBoot = 'module';

/* ---------- Oberfläche der Anmeldung ---------- */
let tt = 0;
function toast(t) { let el = document.getElementById('toast'); if (!el) { el = document.createElement('div'); el.id = 'toast'; el.className = 'toast'; el.setAttribute('role', 'status'); document.body.appendChild(el) } el.textContent = t; el.hidden = false; clearTimeout(tt); tt = setTimeout(() => { el.hidden = true }, 3600) }
const brandName = () => CFG.appName || CFG.firma || 'Team-App';
const mark = () => esc((CFG.firma || CFG.appName || 'T').trim()[0] || 'T').toUpperCase();
function screen(inner, foot = true) {
  root.hidden = true; gate.hidden = false;
  gate.innerHTML = `<div class="gwrap"><div class="gcard"><div class="ghead"><div class="logo" aria-hidden="true">${mark()}</div><div><b>${esc(brandName())}</b><span>Team-App</span></div></div><div class="gbody">${inner}</div></div>${foot && (CFG.chef || CFG.telefon) ? `<p class="gfoot">Fragen? ${esc(CFG.chef || '')}${CFG.telefon ? ' · ' + esc(CFG.telefon) : ''}</p>` : ''}</div>`;
  const f = gate.querySelector('input:not([type=hidden])'); if (f && matchMedia('(min-width:700px)').matches) f.focus();
}
const pwField = (name, label, auto, extra = '') => `<label class="f"><span>${label}</span><span class="pw"><input type="password" name="${name}" id="g_${name}" autocomplete="${auto}" required ${extra}><button type="button" data-pw="g_${name}">Zeigen</button></span></label>`;
const msg = (t, ok) => `<p class="${ok ? 'gok' : 'gerr'}" role="alert">${esc(t)}</p>`;

function authMsg(e) {
  const c = (e && e.code) || '';
  return ({
    'auth/invalid-email': 'Diese E-Mail-Adresse ist ungültig.',
    'auth/missing-email': 'Bitte die E-Mail-Adresse eingeben.',
    'auth/email-already-in-use': 'Mit dieser E-Mail gibt es schon ein Konto. Bitte anmelden.',
    'auth/weak-password': 'Das Passwort ist zu schwach. Bitte mindestens 8 Zeichen.',
    'auth/password-does-not-meet-requirements': 'Das Passwort ist zu schwach. Bitte mindestens 8 Zeichen.',
    'auth/missing-password': 'Bitte das Passwort eingeben.',
    'auth/invalid-credential': 'E-Mail oder Passwort stimmt nicht.',
    'auth/invalid-login-credentials': 'E-Mail oder Passwort stimmt nicht.',
    'auth/wrong-password': 'E-Mail oder Passwort stimmt nicht.',
    'auth/user-not-found': 'E-Mail oder Passwort stimmt nicht.',
    'auth/too-many-requests': 'Zu viele Versuche. Bitte in ein paar Minuten nochmals.',
    'auth/network-request-failed': 'Keine Verbindung. Bitte Internet prüfen.',
    'auth/user-disabled': 'Dieses Konto ist deaktiviert.',
    'permission-denied': 'Kein Zugriff. Bitte melde dich bei ' + (CFG.chef || 'der Teamleitung') + '.',
    'unavailable': 'Keine Verbindung. Bitte Internet prüfen.'
  })[c] || 'Das hat nicht geklappt. Bitte nochmals versuchen.';
}

gate.addEventListener('click', e => {
  const b = e.target.closest('[data-pw]'); if (b) { const i = document.getElementById(b.dataset.pw); if (i) { const s = i.type === 'password'; i.type = s ? 'text' : 'password'; b.textContent = s ? 'Verbergen' : 'Zeigen' } return }
  const g = e.target.closest('[data-g]'); if (g) { e.preventDefault(); const v = g.dataset.g; if (v === 'login') showLogin(); else if (v === 'register') showRegister(); else if (v === 'forgot') showForgot(); else if (v === 'reload') location.reload(); else if (v === 'logout') doLogout(); else if (v === 'checkverify') checkVerified(g); else if (v === 'resend') resendVerify(g); else if (v === 'wrongmail') wrongMail(g); }
});

/* ---------- Ohne Einrichtung ---------- */
if (!CFG.firebase || !CFG.firebase.apiKey) {
  screen(`<h1>Gleich bereit</h1><p>Die App wird gerade eingerichtet. Bitte später nochmals öffnen.</p>`);
  throw new Error('TEAM_CONFIG.firebase fehlt');
}

/* ---------- Firebase laden ---------- */
const base = 'https://www.gstatic.com/firebasejs/' + V + '/';
const [A, AU, FS] = await Promise.all([import(base + 'firebase-app.js'), import(base + 'firebase-auth.js'), import(base + 'firebase-firestore.js')]).catch(e => {
  screen(`<h1>Keine Verbindung</h1><p>Die App konnte nicht geladen werden. Prüfe die Internetverbindung.</p><div class="btnstack"><button type="button" class="btn block" data-g="reload">Nochmals versuchen</button></div>`);
  throw e;
});
const app = A.initializeApp(CFG.firebase);
const auth = AU.getAuth(app);
auth.languageCode = 'de';
let fs;
try { fs = FS.initializeFirestore(app, { localCache: FS.persistentLocalCache({ tabManager: FS.persistentMultipleTabManager() }) }) }
catch (e) { fs = FS.getFirestore(app) }

/* ---------- Datenbank-Schnittstelle für die App ---------- */
function mapErr(e) { const m = { 'permission-denied': 'not_granted', 'resource-exhausted': 'resource_exhausted', 'unavailable': 'unavailable', 'not-found': 'not_found' }; const c = (e && e.code) || ''; const o = new Error((e && e.message) || 'Fehler'); o.code = m[c] || c || 'error'; o.raw = e; return o }
const docSnap = s => ({ id: s.id, exists: s.exists(), data: () => s.data(), metadata: s.metadata });
const qSnap = s => { const docs = s.docs.map(d => ({ id: d.id, exists: true, data: () => d.data() })); return { docs, size: docs.length, empty: !docs.length, metadata: s.metadata } };
function Q(path, cons = []) {
  const ref = () => FS.collection(fs, path);
  const build = () => cons.length ? FS.query(ref(), ...cons) : ref();
  return {
    path,
    where: (f, op, v) => Q(path, [...cons, FS.where(f, op, v)]),
    orderBy: (f, d) => Q(path, [...cons, FS.orderBy(f, d)]),
    limit: n => Q(path, [...cons, FS.limit(n)]),
    async get() { try { return qSnap(await FS.getDocs(build())) } catch (e) { throw mapErr(e) } },
    onSnapshot(next, err) { return FS.onSnapshot(build(), s => next(qSnap(s)), e => err && err(mapErr(e))) },
    doc: id => D(id ? path + '/' + id : FS.doc(ref()).path),
    async add(d) { try { const r = await FS.addDoc(ref(), d); return D(r.path) } catch (e) { throw mapErr(e) } }
  };
}
function D(path) {
  const ref = () => FS.doc(fs, path);
  return {
    id: path.split('/').pop(), path,
    async get() { try { return docSnap(await FS.getDoc(ref())) } catch (e) { throw mapErr(e) } },
    async set(d, o) { try { await (o ? FS.setDoc(ref(), d, o) : FS.setDoc(ref(), d)) } catch (e) { throw mapErr(e) } },
    async update(d) { try { await FS.updateDoc(ref(), d) } catch (e) { throw mapErr(e) } },
    async delete() { try { await FS.deleteDoc(ref()) } catch (e) { throw mapErr(e) } },
    onSnapshot(next, err) { return FS.onSnapshot(ref(), s => next(docSnap(s)), e => err && err(mapErr(e))) },
    collection: c => Q(path + '/' + c)
  };
}
const dbApi = {
  collection: p => Q(p),
  doc: p => D(p),
  inc: n => FS.increment(n),
  batch() { const b = FS.writeBatch(fs); const api = { set(p, d) { b.set(FS.doc(fs, p), d); return api }, update(p, d) { b.update(FS.doc(fs, p), d); return api }, delete(p) { b.delete(FS.doc(fs, p)); return api }, async commit() { try { await b.commit() } catch (e) { throw mapErr(e) } } }; return api }
};

/* ---------- Bildschirme ---------- */
function showLoading(t) { screen(`<div class="boot" style="min-height:160px"><div class="spin"></div><p>${esc(t || 'Einen Moment …')}</p></div>`, false) }
function showLogin(note) {
  screen(`<h1>Anmelden</h1><p>Mit deiner E-Mail und deinem Passwort.</p>${note || ''}<form id="g_login" novalidate>
  <label class="f"><span>E-Mail</span><input type="email" name="email" id="g_email" autocomplete="username" inputmode="email" required value="${esc(LS.get('lastEmail', ''))}"></label>
  ${pwField('pw', 'Passwort', 'current-password')}
  <p class="gforgot"><button type="button" data-g="forgot">Passwort vergessen?</button></p>
  <div id="g_msg"></div><div class="btnstack"><button class="btn block" type="submit">Anmelden</button></div></form>
  <div class="glinks"><button type="button" data-g="register">Neu hier? Konto erstellen</button></div>`);
  const f = document.getElementById('g_login');
  f.addEventListener('submit', async e => {
    e.preventDefault(); const E = f.elements, out = f.querySelector('#g_msg'), btn = f.querySelector('[type=submit]');
    const email = E.email.value.trim(); if (!email || !E.pw.value) { out.innerHTML = msg('Bitte E-Mail und Passwort eingeben.'); return }
    btn.disabled = true; out.innerHTML = '';
    try { LS.set('lastEmail', email); await AU.signInWithEmailAndPassword(auth, email, E.pw.value) }
    catch (err) {
      const c = (err && err.code) || '';
      out.innerHTML = msg(authMsg(err)) + (/invalid-credential|invalid-login-credentials|wrong-password|user-not-found|too-many-requests/.test(c) ? `<div class="gfix"><p>Passwort falsch eingegeben oder vergessen? Setz einfach ein neues.</p><button type="button" class="btn sec block" data-g="forgot">Neues Passwort setzen</button></div>` : '');
      btn.disabled = false
    }
  });
}
function showRegister() {
  screen(`<h1>Konto erstellen</h1><p>Danach bestätigst du deine E-Mail, und ${esc(CFG.chef || 'die Teamleitung')} gibt dein Konto frei.</p><form id="g_reg" novalidate>
  <label class="f"><span>Vor- und Nachname</span><input name="name" id="g_name" autocomplete="name" required maxlength="60"></label>
  <label class="f"><span>E-Mail</span><input type="email" name="email" id="g_email" autocomplete="email" inputmode="email" required></label>
  ${pwField('pw', 'Passwort (mindestens 8 Zeichen)', 'new-password', 'minlength="8"')}
  <div id="g_msg"></div><div class="btnstack"><button class="btn block" type="submit">Konto erstellen</button></div></form>
  <div class="glinks"><button type="button" data-g="login">Schon ein Konto? Anmelden</button></div>`);
  const f = document.getElementById('g_reg');
  f.addEventListener('submit', async e => {
    e.preventDefault(); const E = f.elements, out = f.querySelector('#g_msg'), btn = f.querySelector('[type=submit]');
    const name = E.name.value.trim().replace(/\s+/g, ' '), email = E.email.value.trim(), pw = E.pw.value;
    if (name.length < 2) { out.innerHTML = msg('Bitte Vor- und Nachnamen angeben.'); return }
    if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) { out.innerHTML = msg('Bitte eine gültige E-Mail-Adresse angeben.'); return }
    if (pw.length < 8) { out.innerHTML = msg('Das Passwort braucht mindestens 8 Zeichen.'); return }
    btn.disabled = true; out.innerHTML = '';
    let cred;
    try {
      LS.set('pendingName', name); LS.set('lastEmail', email); registering = true;
      cred = await AU.createUserWithEmailAndPassword(auth, email, pw);
    } catch (err) { registering = false; out.innerHTML = msg(authMsg(err)); btn.disabled = false; return }
    try { await AU.updateProfile(cred.user, { displayName: name }) } catch (e2) { }
    let sendErr = null;
    try { await sendVerify(cred.user) } catch (e3) { sendErr = e3 }
    registering = false; showVerify(cred.user, true);
    if (sendErr) { const o = document.getElementById('g_msg'); if (o) o.innerHTML = msg('Die Bestätigungs-E-Mail konnte nicht geschickt werden: ' + authMsg(sendErr) + ' Tippe auf «E-Mail nochmals schicken».') }
  });
}
function showForgot() {
  const typed = (document.getElementById('g_email') || {}).value;
  screen(`<h1>Passwort vergessen</h1><p>Gib die E-Mail-Adresse deines Kontos ein. Wir schicken dir einen Link: Antippen, neues Passwort wählen, dann hier anmelden.</p><form id="g_fg" novalidate>
  <label class="f"><span>E-Mail</span><input type="email" name="email" id="g_email" autocomplete="username" inputmode="email" required value="${esc(typed || LS.get('lastEmail', ''))}"></label>
  <div id="g_msg"></div><div class="btnstack"><button class="btn block" type="submit">Link schicken</button></div></form>
  <p class="hint">Bei der Registrierung die E-Mail falsch geschrieben? Dann kommt kein Link an. Erstelle das Konto einfach neu mit der richtigen Adresse.</p>
  <div class="glinks"><button type="button" data-g="login">Zurück zur Anmeldung</button></div>`);
  const f = document.getElementById('g_fg');
  f.addEventListener('submit', async e => {
    e.preventDefault(); const out = f.querySelector('#g_msg'), btn = f.querySelector('[type=submit]'), email = f.elements.email.value.trim();
    if (!email) { out.innerHTML = msg('Bitte die E-Mail-Adresse eingeben.'); return }
    btn.disabled = true;
    try {
      try { await AU.sendPasswordResetEmail(auth, email, { url: appUrl() }) }
      catch (err) { if (/continue-uri|unauthorized-domain/.test(err && err.code || '')) await AU.sendPasswordResetEmail(auth, email); else throw err }
      LS.set('lastEmail', email);
      out.innerHTML = msg('Falls es ein Konto mit dieser E-Mail gibt, ist der Link unterwegs. Schau auch im Spam-Ordner nach. Danach mit dem neuen Passwort anmelden.', true);
    } catch (err) { out.innerHTML = msg(authMsg(err)); btn.disabled = false }
  });
}
async function sendVerify(u) {
  try { await AU.sendEmailVerification(u, { url: appUrl() }) }
  catch (err) { if (/continue-uri|unauthorized-domain/.test(err && err.code || '')) await AU.sendEmailVerification(u); else throw err }
  LS.set('verifySent', Date.now());
}
function showVerify(u, fresh) {
  screen(`<h1>E-Mail bestätigen</h1><p>${fresh ? 'Fast geschafft! ' : ''}Wir haben dir einen Link geschickt. Tippe in der E-Mail auf den Link und komm dann hierher zurück.</p>
  <div class="mailbox">${'<svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="2.5"/><path d="M3.5 7l8.5 6 8.5-6"/></svg>'}<b>${esc(u.email || '')}</b></div>
  <p class="hint">Keine E-Mail da? Schau im Spam-Ordner nach. Sie kommt von «noreply@…firebaseapp.com».</p>
  <div id="g_msg"></div><div class="btnstack"><button type="button" class="btn block" data-g="checkverify">Ich habe bestätigt</button><button type="button" class="btn sec block" data-g="resend">E-Mail nochmals schicken</button></div>
  <div class="gfix"><p>Adresse falsch geschrieben? Dann kommt nie eine E-Mail an.</p><button type="button" class="btn ghost block" data-g="wrongmail">E-Mail falsch – neu registrieren</button></div>
  <div class="glinks"><button type="button" data-g="logout">Abmelden</button></div>`);
}
async function wrongMail(btn) {
  btn.disabled = true; const u = auth.currentUser; LS.set('nachAbmelden', 'register');
  try { if (u && !u.emailVerified && AU.deleteUser) await AU.deleteUser(u) } catch (e) { }
  try { if (auth.currentUser) await AU.signOut(auth) } catch (e) { }
  LS.del('lastEmail'); showRegisterNeu();
}
function showRegisterNeu() {
  showRegister();
  const n = document.getElementById('g_name'), pn = LS.get('pendingName', ''); if (n && pn) n.value = pn;
  const o = document.getElementById('g_msg'); if (o) o.innerHTML = msg('Gib jetzt die richtige E-Mail-Adresse ein.', true);
}
async function checkVerified(btn) {
  const u = auth.currentUser; if (!u) return showLogin(); const out = document.getElementById('g_msg');
  if (btn) btn.disabled = true;
  try { await u.reload() } catch (e) { }
  if (auth.currentUser && auth.currentUser.emailVerified) { try { await auth.currentUser.getIdToken(true) } catch (e) { } return proceed(auth.currentUser) }
  if (btn) btn.disabled = false;
  if (out) out.innerHTML = msg('Noch nicht bestätigt. Tippe zuerst auf den Link in der E-Mail.');
}
async function resendVerify(btn) {
  const u = auth.currentUser; if (!u) return showLogin(); const out = document.getElementById('g_msg');
  const last = +LS.get('verifySent', 0); if (Date.now() - last < 60000) { out.innerHTML = msg('Bitte warte eine Minute, bevor du die E-Mail nochmals anforderst.'); return }
  btn.disabled = true;
  try { await sendVerify(u); out.innerHTML = msg('Neue E-Mail ist unterwegs.', true) } catch (err) { out.innerHTML = msg(authMsg(err)) } finally { btn.disabled = false }
}
function showPending(m) {
  screen(`<h1>Danke${m && m.name ? ', ' + esc(m.name.split(' ')[0]) : ''}!</h1><p>Dein Konto ist erstellt. ${esc(CFG.chef || 'Die Teamleitung')} gibt es jetzt frei. Sobald das passiert ist, geht die App hier von selbst auf.</p>
  <div class="mailbox"><span class="spin" style="width:24px;height:24px;border-width:3px"></span><b>Wartet auf Freigabe</b></div>
  <p class="hint">Du kannst die Seite schliessen und später wieder öffnen.</p><div class="glinks"><button type="button" data-g="logout">Abmelden</button></div>`);
}
function showBlocked() {
  screen(`<h1>Kein Zugang</h1><p>Dein Zugang zur Team-App ist gesperrt. Bei Fragen melde dich bei ${esc(CFG.chef || 'der Teamleitung')}${CFG.telefon ? ' (' + esc(CFG.telefon) + ')' : ''}.</p><div class="glinks"><button type="button" data-g="logout">Abmelden</button></div>`);
}
function showError(e) {
  console.error(e);
  screen(`<h1>Das hat nicht geklappt</h1><p>${esc(authMsg(e))}</p><div class="btnstack"><button type="button" class="btn block" data-g="reload">Nochmals versuchen</button></div><div class="glinks"><button type="button" data-g="logout">Abmelden</button></div>`);
}
async function doLogout() { try { await AU.signOut(auth) } catch (e) { } location.reload() }

/* ---------- Ablauf ---------- */
let unsubMember = null, started = false, startedRole = '', curUid = null, registering = false, proceeding = false;
AU.onAuthStateChanged(auth, async u => {
  if (unsubMember) { unsubMember(); unsubMember = null }
  if (started && (!u || u.uid !== curUid)) { location.reload(); return }
  if (!u) { curUid = null; if (LS.get('nachAbmelden', '') === 'register') { LS.del('nachAbmelden'); return showRegisterNeu() } return showLogin() }
  curUid = u.uid;
  if (registering) return;
  if (!u.emailVerified) { try { await u.reload() } catch (e) { } }
  const cu = auth.currentUser; if (!cu) return showLogin();
  if (!cu.emailVerified) return showVerify(cu);
  proceed(cu);
});
document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'visible' && !started && auth.currentUser && !auth.currentUser.emailVerified && document.querySelector('[data-g=checkverify]')) checkVerified(null) });

async function proceed(u) {
  if (proceeding) return; proceeding = true;
  try {
    showLoading('Einen Moment …');
    try { const t = await u.getIdTokenResult(); if (!t.claims.email_verified) await u.getIdToken(true) } catch (e) { }
    const ref = FS.doc(fs, 'members/' + u.uid);
    let snap;
    try { snap = await FS.getDoc(ref) } catch (e) { return showError(e) }
    if (!snap.exists()) {
      const name = String(u.displayName || LS.get('pendingName', '') || u.email.split('@')[0]).trim().slice(0, 60) || 'Teammitglied';
      const base = { name: name.length < 2 ? name + '.' : name, email: u.email, createdAt: new Date().toISOString() };
      try {
        await FS.setDoc(ref, { ...base, role: 'admin', status: 'active' });
        try { await FS.setDoc(FS.doc(fs, 'names/' + u.uid), { name: base.name }) } catch (e) { }
      } catch (e) {
        if (!e || e.code !== 'permission-denied') return showError(e);
        try { await FS.setDoc(ref, { ...base, role: 'member', status: 'pending' }) } catch (e2) { return showError(e2) }
      }
      LS.del('pendingName');
    }
    unsubMember = FS.onSnapshot(ref, s => {
      if (!s.exists()) { if (started) location.reload(); else showPending(null); return }
      const m = s.data();
      if (m.status === 'active') { if (!started) startApp(u, m); else if (startedRole !== m.role) location.reload() }
      else if (started) location.reload();
      else if (m.status === 'blocked') showBlocked();
      else showPending(m);
    }, e => { if (started) location.reload(); else showError(e) });
  } finally { proceeding = false }
}
function startApp(u, m) {
  started = true; startedRole = m.role;
  gate.hidden = true; gate.innerHTML = ''; root.hidden = false;
  window.TeamApp.start({
    db: dbApi,
    me: { id: u.uid, name: m.name || u.displayName || '', email: u.email || '', admin: m.role === 'admin' },
    signOut: doLogout,
    push
  });
  pushStart();
}

/* ---------- Mitteilungen (Firebase Cloud Messaging) ---------- */
let MSG = null, msgInst = null;
const loadMsg = async () => MSG || (MSG = await import(base + 'firebase-messaging.js'));
const messaging = () => msgInst || (msgInst = MSG.getMessaging(app));
const isIOS = () => /iP(hone|ad|od)/.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
const standalone = () => matchMedia('(display-mode: standalone)').matches || navigator.standalone === true;
async function swReg() { if (!('serviceWorker' in navigator)) return undefined; try { const r = await navigator.serviceWorker.register('sw.js'); await Promise.race([navigator.serviceWorker.ready, new Promise(ok => setTimeout(ok, 8000))]); return r } catch (e) { return undefined } }
async function sha(t) { try { const b = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(t)); return [...new Uint8Array(b)].slice(0, 12).map(x => x.toString(16).padStart(2, '0')).join('') } catch (e) { let h = 0; for (const c of t) h = (h * 31 + c.charCodeAt(0)) | 0; return 't' + (h >>> 0).toString(16) } }
async function permState() { try { if (navigator.permissions && navigator.permissions.query) { const r = await navigator.permissions.query({ name: 'notifications' }); if (r && r.state) return r.state === 'prompt' ? 'default' : r.state } } catch (e) { } return Notification.permission }
const tokenDoc = tid => FS.doc(fs, 'data/users/' + auth.currentUser.uid + '/push/geraete/' + tid);
async function saveToken(token) { const tid = await sha(token); await FS.setDoc(tokenDoc(tid), { token, ua: navigator.userAgent.slice(0, 160), createdAt: new Date().toISOString() }); const old = LS.get('pushTid', ''); if (old && old !== tid) { try { await FS.deleteDoc(tokenDoc(old)) } catch (e) { } } LS.set('pushTid', tid) }
const push = {
  async status() {
    if (!CFG.vapidKey) return 'unconfigured';
    if (!('Notification' in window) || !('serviceWorker' in navigator) || !('PushManager' in window)) return isIOS() && !standalone() ? 'install' : 'unsupported';
    try { await loadMsg(); if (!(await MSG.isSupported())) return isIOS() && !standalone() ? 'install' : 'unsupported' } catch (e) { return 'unsupported' }
    const ps = await permState();
    if (ps === 'denied') return 'denied';
    if (ps !== 'granted') return 'off';
    return LS.get('pushTid', '') ? 'on' : 'off';
  },
  async enable() {
    if (!CFG.vapidKey) return 'unconfigured';
    if (!('Notification' in window)) return isIOS() && !standalone() ? 'install' : 'unsupported';
    const perm = await Notification.requestPermission(); /* muss direkt nach dem Tippen kommen */
    if (perm !== 'granted') return perm === 'denied' ? 'denied' : 'off';
    await loadMsg(); if (!(await MSG.isSupported())) return 'unsupported';
    const reg = await swReg();
    const token = await MSG.getToken(messaging(), reg ? { vapidKey: CFG.vapidKey, serviceWorkerRegistration: reg } : { vapidKey: CFG.vapidKey });
    if (!token) return 'off';
    await saveToken(token); listenForeground(); return 'on';
  },
  async disable() {
    const tid = LS.get('pushTid', '');
    try { await loadMsg(); await MSG.deleteToken(messaging()) } catch (e) { }
    if (tid) { try { await FS.deleteDoc(tokenDoc(tid)) } catch (e) { } }
    LS.del('pushTid'); return 'off';
  }
};
let fgOn = false;
function listenForeground() { if (fgOn || !MSG) return; fgOn = true; try { MSG.onMessage(messaging(), p => { const d = (p && p.data) || {}; toast((d.title || 'Neu') + (d.body ? ': ' + d.body : '')) }) } catch (e) { } }
async function pushStart() {
  try {
    if (!CFG.vapidKey || !('Notification' in window) || !LS.get('pushTid', '') || (await permState()) !== 'granted') return;
    await loadMsg(); if (!(await MSG.isSupported())) return;
    const reg = await swReg();
    const token = await MSG.getToken(messaging(), reg ? { vapidKey: CFG.vapidKey, serviceWorkerRegistration: reg } : { vapidKey: CFG.vapidKey });
    if (token) await saveToken(token);
    listenForeground();
  } catch (e) { console.warn('Mitteilungen', e) }
}

/* ---------- Offline-Grundlage ---------- */
if ('serviceWorker' in navigator && location.protocol === 'https:') { navigator.serviceWorker.register('sw.js').catch(() => { }) }
