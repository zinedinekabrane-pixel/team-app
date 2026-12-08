/* Team-App – Offline-Grundlage. Online wird immer die neueste Version geladen. */
const V = 'team-v24';
const SHELL = ['./', './index.html', './app.css', './app.js', './recht.js', './fb.js', './config.js', './manifest.webmanifest', './icons/icon-192.png', './fonts/BarlowCondensed-ExtraBoldItalic.woff2'];
self.addEventListener('install', e => { self.skipWaiting(); e.waitUntil(caches.open(V).then(c => c.addAll(SHELL.map(u => new Request(u, { cache: 'reload' })))).catch(() => { })) });
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== V).map(k => caches.delete(k)))).then(() => self.clients.claim())) });
self.addEventListener('fetch', e => {
  const r = e.request; if (r.method !== 'GET') return;
  const u = new URL(r.url);
  if (u.hostname === 'www.gstatic.com' && u.pathname.startsWith('/firebasejs/')) {
    e.respondWith(caches.match(r).then(m => m || fetch(r).then(res => { if (res.ok) { const cp = res.clone(); caches.open(V).then(c => c.put(r, cp)) } return res })));
    return;
  }
  if (u.origin !== location.origin) return;
  if (u.pathname.includes('/media/')) return; // Videos direkt laden (Teilanfragen), nicht zwischenspeichern
  const req = r.mode === 'navigate' ? r : new Request(r, { cache: 'no-cache' }); // immer beim Server nachfragen (ETag), damit Updates sofort ankommen
  e.respondWith(fetch(req).then(res => { if (res.ok) { const cp = res.clone(); caches.open(V).then(c => c.put(r, cp)) } return res }).catch(() => caches.match(r).then(m => m || caches.match('./index.html'))));
});

/* Mitteilungen (Firebase Cloud Messaging, nur Daten-Nachrichten) */
self.addEventListener('push', e => {
  let d = {};
  try { const j = e.data ? e.data.json() : {}; d = j.data || j || {} } catch (err) { d = { title: 'Team-App', body: e.data ? e.data.text() : '' } }
  e.waitUntil(self.registration.showNotification(d.title || 'Team-App', { body: d.body || '', icon: 'icons/icon-192.png', badge: 'icons/badge-96.png', tag: d.tag || undefined, data: { url: d.url || './' } }));
});
self.addEventListener('notificationclick', e => {
  e.notification.close();
  const url = new URL((e.notification.data && e.notification.data.url) || './', self.registration.scope).href;
  e.waitUntil(clients.matchAll({ type: 'window', includeUncontrolled: true }).then(ws => {
    for (const w of ws) if (w.url.startsWith(self.registration.scope)) { return w.focus().then(c => c && c.navigate ? c.navigate(url).catch(() => c) : c) }
    return clients.openWindow(url);
  }));
});
