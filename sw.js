// Önce ağ, olmazsa önbellek (geliştirirken eski sürümde takılmaz) + telefon bildirimleri
self.addEventListener("install", e => e.waitUntil(caches.open("salvea-v2").then(c => c.add("cevrimdisi.html")).catch(() => {}).then(() => self.skipWaiting())));
self.addEventListener("activate", e => e.waitUntil(caches.keys().then(k => Promise.all(k.filter(x => x.startsWith("salvea-") && x !== K).map(x => caches.delete(x)))).catch(() => {}).then(() => self.clients.claim())));
const K = "salvea-v2", MEDYA = /\.(png|jpe?g|svg|webp|gif|wav|mp3|woff2?)$/i;
self.addEventListener("fetch", e => {
  const q = e.request; if (q.method !== "GET" || !q.url.startsWith(self.location.origin)) return;
  const yaz = r => { if (r && r.status === 200) { const c = r.clone(); caches.open(K).then(x => x.put(q, c)).catch(() => {}); } return r; };
  const yedek = () => caches.match(q).then(r => r || (q.mode === "navigate" ? caches.match("cevrimdisi.html") : null) || Response.error());
  // görsel ve sesler: önce önbellek (anında açılır), arkada tazelenir
  if (MEDYA.test(new URL(q.url).pathname)) { e.respondWith(caches.match(q).then(c => c || fetch(q).then(yaz).catch(yedek)).then(r => { fetch(q).then(yaz).catch(() => {}); return r; })); return; }
  // sürüm numaralı kod (?v=12): içerik değişince numarası da değişir. İnmişse anında cihazdan açılır, arkada sessizce denetlenir; aynı dosyanın eski sürümü silinir
  if (/\.js$/.test(new URL(q.url).pathname) && /^\?v=\d+$/.test(new URL(q.url).search)) {
    const sakla = async r => { const c = await caches.open(K); for (const x of await c.keys(q, { ignoreSearch: true })) if (x.url !== q.url) await c.delete(x); await c.put(q, r); };
    const al = () => fetch(q, { cache: "no-cache" }).then(r => { if (r.status === 200) { const k = r.clone(); return [r, sakla(k).catch(() => {})]; } return [r, null]; });
    e.respondWith(caches.open(K).then(c => c.match(q)).catch(() => null).then(c => {
      if (c) { e.waitUntil(new Promise(r => setTimeout(r, 15000)).then(al).then(x => x[1]).catch(() => {})); return c; }
      return al().then(([r, s]) => { e.waitUntil(s); return r; }).catch(yedek); }));
    return;
  }
  // kod ve sayfalar: önce ağ, sunucuya sorularak (hep güncel). Önbelleğe erken düşmek eski ve yeni dosyaları karıştırıp açılışı bozuyordu; bu yüzden yalnız ağ koparsa ya da 12 sn yanıt gelmezse kullanılır
  e.respondWith(new Promise(ok => { let bitti = false; const bitir = r => { if (!bitti) { bitti = true; ok(r); } };
    const t = setTimeout(() => caches.match(q).then(r => r && bitir(r)), 12000);
    fetch(q, { cache: "no-cache" }).then(yaz).then(r => { clearTimeout(t); bitir(r); }).catch(() => { clearTimeout(t); yedek().then(bitir); }); }));
});

// Sunucudan bildirim geldi. iPhone ve Chrome her push için görünür bildirim ister; bu yüzden hep gösteriyoruz.
// Uygulama açık ve ön plandaysa sessiz gösterilir.
self.addEventListener("push", e => {
  let d = {}; try { d = e.data ? e.data.json() : {}; } catch (_) { d = { metin: e.data ? e.data.text() : "" }; }
  e.waitUntil((async () => {
    const acik = (await self.clients.matchAll({ type: "window", includeUncontrolled: true })).some(c => c.visibilityState === "visible");
    await self.registration.showNotification(d.baslik || "Salvea", { body: d.metin || "", tag: d.tag || undefined, renotify: !!d.tag, silent: acik, icon: "icon-192.png", badge: "icon-192.png", lang: "tr", data: { url: d.url || "" } });
  })());
});
self.addEventListener("notificationclick", e => {
  e.notification.close();
  const hash = (e.notification.data && e.notification.data.url) || "", hedef = new URL("app.html" + (hash.startsWith("#") ? hash : ""), self.registration.scope).href;
  e.waitUntil((async () => {
    const tum = await self.clients.matchAll({ type: "window", includeUncontrolled: true });
    for (const c of tum) if (c.url.startsWith(self.registration.scope)) { await c.focus(); c.postMessage({ git: hash }); return; }
    await self.clients.openWindow(hedef);
  })());
});
