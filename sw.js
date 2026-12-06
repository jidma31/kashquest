// Kash Quest : rend l'app installable et utilisable hors connexion.
// Toujours la version la plus récente quand on est en ligne ; la copie gardée sert seulement sans réseau.
const CACHE = "kq-v2";
const CORE = ["./", "./index.html", "./manifest.webmanifest", "./icon-192.png", "./icon-512.png", "./apple-touch-icon.png", "./fonts/fraunces-latin-600-normal.woff2", "./fonts/manrope-latin-500-normal.woff2", "./fonts/manrope-latin-700-normal.woff2", "./fonts/manrope-latin-800-normal.woff2", "./fonts/manrope-latin-600-normal.woff2",
  "./arcade/kashy-run.html", "./fonts/poppins-latin-600-normal.woff2", "./fonts/poppins-latin-700-normal.woff2", "./fonts/poppins-latin-800-normal.woff2", "./arcade/kashy-jet.html", "./arcade/k/jet.png", "./arcade/k/classic_happy.png", "./arcade/k/classic_celebrate.png", "./arcade/k/classic_worried.png"];
self.addEventListener("install", e => { e.waitUntil(caches.open(CACHE).then(c => c.addAll(CORE)).then(() => self.skipWaiting())); });
self.addEventListener("activate", e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim())); });
self.addEventListener("fetch", e => {
  const r = e.request, u = new URL(r.url);
  if (r.method !== "GET" || u.origin !== location.origin || /\.mp4$/.test(u.pathname)) return;
  e.respondWith(fetch(r).then(res => { if (res.ok){ const cp = res.clone(); caches.open(CACHE).then(c => c.put(r, cp)); } return res; })
    .catch(() => caches.match(r).then(m => m || caches.match(r, { ignoreSearch:true })).then(m => m || caches.match("./index.html"))));
});

// Rappel quotidien (notifications, quand l'appareil le permet).
const META = "kq-meta";
self.addEventListener("message", e => {
  const d = e.data; if (!d || d.t !== "kq-day") return;
  e.waitUntil(caches.open(META).then(c => c.put("./day", new Response(JSON.stringify({ d:d.d, on:d.on, h:d.h })))));
});
const today = () => { const t = new Date(); return t.getFullYear() + "-" + String(t.getMonth() + 1).padStart(2, "0") + "-" + String(t.getDate()).padStart(2, "0"); };
self.addEventListener("periodicsync", e => {
  if (e.tag !== "kq-remind") return;
  e.waitUntil(caches.open(META).then(c => c.match("./day")).then(r => r ? r.json() : null).then(m => {
    const hr = new Date().getHours();
    if (!m || !m.on || m.d === today() || hr < (m.h || 18) || hr > 21) return;
    return self.registration.showNotification("Kash Quest : ta flamme t'attend", { body:"Une leçon rapide pour garder ta série ?", icon:"icon-192.png", badge:"icon-192.png", tag:"kq-remind", data:{ url:"./" } });
  }));
});
self.addEventListener("notificationclick", e => {
  e.notification.close();
  e.waitUntil(self.clients.matchAll({ type:"window", includeUncontrolled:true }).then(l => l.length ? l[0].focus() : self.clients.openWindow(e.notification.data && e.notification.data.url || "./")));
});
