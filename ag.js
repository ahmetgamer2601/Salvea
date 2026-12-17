// Çok oyunculu bağlantı katmanı. 2. adımda Realtime Database ile dolacak; şimdilik çevrimdışı çalışır, oyun hata vermez.
// Kullanım: const ag = await agBaglan({ me: ctx.me, profil: { cins, sac, gom, ten, stil, sapka } });
//   ag.durum            "bagli" | "cevrimdisi"
//   ag.uzak             Map<uid, { ad, x, y, yon, f, p, t }>  (aynı okuldaki çevrimiçi komşular, kendisi hariç)
//   ag.yaz({x,y,yon,f}) konumu gönderir (kendini sınırlar, istediğin sıklıkta çağırabilirsin)
//   ag.emote(0..7)      hazır ifade / el sallama
//   ag.dinle(fn)        uzak değişince fn çağrılır; geri dönen fonksiyon dinlemeyi bırakır
//   ag.kapat()          bağlantıyı kapatır (oyundan çıkarken)
export async function agBaglan(secenek) {
  const uzak = new Map(), dinle = new Set();
  return { durum: "cevrimdisi", uzak, yaz() {}, emote() {}, dinle(f) { dinle.add(f); return () => dinle.delete(f); }, kapat() { uzak.clear(); dinle.clear(); } };
}
