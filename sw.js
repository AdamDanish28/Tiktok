// Revise service worker: offline cache + background reminder checks
const CACHE = 'revise-shell-v9';
const SHELL = ['./', 'index.html', 'manifest.webmanifest', 'icon.svg', 'icon-192.png', 'icon-512.png'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(SHELL)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(keys => Promise.all(
    keys.filter(k => k !== CACHE && k !== 'revise-data').map(k => caches.delete(k))
  )).then(() => self.clients.claim()));
});
// Network first (so updates arrive), fall back to cache when offline
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin) return;
  e.respondWith(
    fetch(e.request, {cache: 'no-cache'}).then(res => {   // always ask the server, so updates arrive straight away
      const copy = res.clone();
      caches.open(CACHE).then(c => c.put(e.request, copy));
      return res;
    }).catch(() => caches.match(e.request).then(r => r || caches.match('index.html')))
  );
});

const pad = n => String(n).padStart(2, '0');
const ymd = d => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;

async function backgroundCheck() {
  const cache = await caches.open('revise-data');
  const res = await cache.match('/__revise_due.json');
  if (!res) return;
  const data = await res.json();
  if (!data.notify) return;
  const ds = data.dayStart ?? 5;                       // late-night study counts for the previous day
  const now = new Date(); const today = ymd(new Date(now - ds * 3600e3));
  const sinceStart = d => ((d.getHours() - ds + 24) % 24) * 60 + d.getMinutes();
  const [hh, mm] = (data.time || '23:00').split(':').map(Number);
  if (sinceStart(now) < ((hh - ds + 24) % 24) * 60 + mm) return;
  if (data.last === today) return;
  const due = data.pend;
  if (!due.length) return;
  data.last = today;
  await cache.put('/__revise_due.json', new Response(JSON.stringify(data)));
  const names = due.slice(0, 3).map(d => d.title).join(', ');
  await self.registration.showNotification(`Tonight: ${due.length} thing${due.length > 1 ? 's' : ''} to check`, {
    body: names + (due.length > 3 ? ` and ${due.length - 3} more` : ''),
    icon: 'icon-192.png', badge: 'icon-192.png', tag: 'revise-due'
  });
}
self.addEventListener('periodicsync', e => { if (e.tag === 'revise-daily') e.waitUntil(backgroundCheck()); });

self.addEventListener('notificationclick', e => {
  e.notification.close();
  e.waitUntil(self.clients.matchAll({ type: 'window', includeUncontrolled: true }).then(list => {
    for (const c of list) if ('focus' in c) return c.focus();
    return self.clients.openWindow('./');
  }));
});
