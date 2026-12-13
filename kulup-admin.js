// Yönetici paneli "Kulüpler" sekmesi: kulüp ekle/sil, ad değiştir, danışman ata/kaldır.
import { db } from "./firebase.js";
import { collection, getDocs, query, where, doc, setDoc, updateDoc, deleteDoc } from "https://www.gstatic.com/firebasejs/12.19.0/firebase-firestore.js";
const tabs = document.querySelector(".tabs"), el = (t, m) => { const e = document.createElement(t); if (m != null) e.textContent = m; return e; };
const sekme = el("button", "Kulüpler"), bolum = el("section"); sekme.setAttribute("role", "tab"); sekme.type = "button"; bolum.hidden = true; tabs.append(sekme); tabs.parentNode.append(bolum);
const stil = el("style", ".ka{border:1px solid #8886;border-radius:16px;padding:14px;margin:10px 0;display:grid;gap:8px}.ka div{display:flex;gap:8px;flex-wrap:wrap;align-items:center}.ka button,.ka select,.ka input{padding:9px 12px;border-radius:10px;font:inherit}"); document.head.append(stil);
tabs.addEventListener("click", e => { const b = e.target.closest("button"); if (!b) return; const ben = b === sekme; bolum.hidden = !ben; sekme.setAttribute("aria-selected", ben); if (ben) { [...tabs.children].forEach(x => x !== sekme && x.setAttribute("aria-selected", "false")); document.querySelectorAll("#onay,#okul,#kisi").forEach(s => { s.hidden = true; }); yukle(); } else document.getElementById(b.dataset.tab).hidden = false; });
const getir = async (kol, ...k) => (await getDocs(query(collection(db, kol), ...k))).docs.map(d => ({ id: d.id, ...d.data() }));
const dugme = (m, f) => { const b = el("button", m); b.type = "button"; b.onclick = async () => { b.disabled = true; try { await f(); } catch (e) { alert("İşlem yapılamadı: " + (e.code || e.message)); } b.disabled = false; }; return b; };
let okul = "";
async function yukle() {
  bolum.textContent = "Yükleniyor…";
  try {
    const okullar = await getir("okullar"), sec = el("select"); okul = okul || okullar[0]?.id || "";
    okullar.forEach(o => { const x = el("option", o.ad); x.value = o.id; x.selected = o.id === okul; sec.append(x); }); sec.onchange = () => { okul = sec.value; yukle(); };
    const [K, T] = await Promise.all([getir("kulupler", where("okulId", "==", okul)), getir("users", where("okulId", "==", okul), where("role", "==", "teacher"))]);
    const ust = el("div"); ust.className = "ka"; const ad = el("input"); ad.placeholder = "Yeni kulüp adı"; ad.maxLength = 60;
    ust.append(sec, ad, dugme("Kulüp ekle", async () => { if (!ad.value.trim()) return; const slug = "ozel" + Date.now().toString(36); await setDoc(doc(db, "kulupler", okul + "_" + slug), { okulId: okul, slug, ad: ad.value.trim(), danismanlar: [], danismanAdlar: [] }); await yukle(); }));
    bolum.replaceChildren(el("h2", `Kulüpler (${K.length})`), ust);
    K.sort((a, b) => a.ad.localeCompare(b.ad, "tr")).forEach(k => {
      const c = el("div"); c.className = "ka"; const d = k.danismanlar || (k.danisman ? [k.danisman] : []), a = k.danismanAdlar || (k.danismanAd ? [k.danismanAd] : []), ref = doc(db, "kulupler", k.id);
      const yaz = async v => { await updateDoc(ref, v); await yukle(); };
      const isim = el("input"); isim.value = k.ad; isim.maxLength = 60; const r1 = el("div"); r1.append(isim, dugme("Adı kaydet", () => yaz({ ad: isim.value.trim() || k.ad })));
      const r2 = el("div"); if (!d.length) r2.append(el("span", "Danışman yok")); d.forEach((u, i) => r2.append(dugme(`${a[i] || "Öğretmen"} ✕`, async () => { if (confirm((a[i] || "Öğretmen") + " bu kulüpten kaldırılsın mı?")) await yaz({ danismanlar: d.filter((_, x) => x !== i), danismanAdlar: a.filter((_, x) => x !== i) }); })));
      const r3 = el("div"), s = el("select"); T.filter(u => u.onayli && !d.includes(u.id)).forEach(u => { const x = el("option", u.ad + " " + u.soyad); x.value = u.id; s.append(x); });
      if (s.length) r3.append(s, dugme("Danışman ata", () => yaz({ danismanlar: [...d, s.value], danismanAdlar: [...a, s.selectedOptions[0].textContent] })));
      r3.append(dugme("Kulübü sil", async () => { if (!confirm(k.ad + " tüm kayıtlarıyla silinsin mi?")) return; for (const kol of ["kulupKayit", "kulupUyelik", "kulupYaris"]) for (const x of await getir(kol, where("okulId", "==", okul), where("kulup", "==", k.id))) await deleteDoc(doc(db, kol, x.id)); await deleteDoc(ref); await yukle(); }));
      c.append(el("strong", k.ad), r1, el("span", "Danışman öğretmenler"), r2, r3); bolum.append(c);
    });
  } catch (e) { bolum.textContent = "Yüklenemedi: " + (e.code || e.message) + ". Güncel kurallar yayınlandı mı, hesabın yönetici mi?"; }
}
