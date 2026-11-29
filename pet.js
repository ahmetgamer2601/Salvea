/* ================= Sınıf hayvanı: çizim animasyonları ================= */
.pet-svg{display:block;width:100%;height:100%;overflow:visible}
.pet-svg .pt-nef{transform-origin:100px 182px;animation:ptNef 3.4s ease-in-out infinite}
.pet-svg .pt-goz{transform-box:fill-box;transform-origin:center;animation:ptGoz 4.8s infinite}
.pet-svg .pt-kuyruk{animation:ptKuyruk 2.2s ease-in-out infinite}
.pet-svg .pt-kl{animation:ptKanatL 3.4s ease-in-out infinite}.pet-svg .pt-kr{animation:ptKanatR 3.4s ease-in-out infinite}
.pet-svg .pt-kulak{animation:ptKulak 6s ease-in-out infinite}.pet-svg .pt-kulak.pt-kr{animation-delay:.7s}
.pet-svg .pt-tepe{transform-origin:100px 70px;animation:ptTepe 2.6s ease-in-out infinite}
.pet-svg .pt-yum{transform-origin:100px 182px;animation:ptYum 2.8s ease-in-out infinite}
.pet-svg .pt-zzz text{animation:ptZzz 2.6s ease-in-out infinite}.pet-svg .pt-zzz text:nth-child(2){animation-delay:.5s}.pet-svg .pt-zzz text:nth-child(3){animation-delay:1s}
.pet-svg .pt-yild{transform-origin:100px 100px;animation:ptYild 3s ease-in-out infinite}.pet-svg .pt-hale{animation:ptHale 3s ease-in-out infinite}
.pet-svg.ruh-ac .pt-nef{animation-duration:4.6s}
.pet-svg.ruh-cokac{filter:saturate(.72)}.pet-svg.ruh-cokac .pt-nef{animation:ptSoluk 6s ease-in-out infinite}.pet-svg.ruh-cokac .pt-kuyruk,.pet-svg.ruh-cokac .pt-kulak{animation-play-state:paused}
.pet-svg.uyku .pt-nef{animation-duration:5.2s}
.pet-svg .pt-golge{transform-origin:100px 183px;animation:ptGolge 3.4s ease-in-out infinite}
@keyframes ptNef{0%,100%{transform:scale(1,1)}50%{transform:scale(1.015,.975)}}
@keyframes ptSoluk{0%,100%{transform:scale(1,.97)}50%{transform:scale(1,.945)}}
@keyframes ptGolge{0%,100%{transform:scaleX(1)}50%{transform:scaleX(1.03)}}
@keyframes ptGoz{0%,90%,100%{transform:scaleY(1)}93%{transform:scaleY(.08)}96%{transform:scaleY(1)}}
@keyframes ptKuyruk{0%,100%{transform:rotate(-5deg)}50%{transform:rotate(7deg)}}
@keyframes ptKanatL{0%,100%{transform:rotate(-3deg)}50%{transform:rotate(4deg)}}@keyframes ptKanatR{0%,100%{transform:rotate(3deg)}50%{transform:rotate(-4deg)}}
@keyframes ptKulak{0%,78%,100%{transform:rotate(0)}82%{transform:rotate(-7deg)}86%{transform:rotate(4deg)}90%{transform:rotate(0)}}
@keyframes ptTepe{0%,100%{transform:rotate(-2deg)}50%{transform:rotate(3deg)}}
@keyframes ptYum{0%,100%{transform:rotate(-2.5deg)}50%{transform:rotate(2.5deg)}}
@keyframes ptZzz{0%{opacity:0;transform:translateY(8px)}30%{opacity:1}100%{opacity:0;transform:translateY(-12px)}}
@keyframes ptYild{0%,100%{transform:scale(1) rotate(-3deg)}50%{transform:scale(1.07) rotate(3deg)}}@keyframes ptHale{0%,100%{opacity:.7;transform:scale(.96);transform-origin:100px 100px}50%{opacity:1;transform:scale(1.06);transform-origin:100px 100px}}
@media (prefers-reduced-motion:reduce){.pet-svg *{animation:none!important}}

/* ================= Sınıf hayvanı penceresi ================= */
body.pe-kilit{overflow:hidden}
.pe-ov{position:fixed;inset:0;z-index:600;display:flex;align-items:flex-end;justify-content:center;background:rgba(8,14,11,0);transition:background .3s;-webkit-tap-highlight-color:transparent}
.pe-ov.ac{background:rgba(8,14,11,.55)}
.pe-sheet{position:relative;width:100%;max-width:520px;height:min(100dvh,920px);max-height:100dvh;display:flex;flex-direction:column;background:var(--paper);border-radius:26px 26px 0 0;overflow:hidden;transform:translate3d(0,100%,0);transition:transform .42s cubic-bezier(.2,.85,.25,1);box-shadow:0 -20px 60px rgba(0,0,0,.35)}
.pe-ov.ac .pe-sheet{transform:none}.pe-ov.kapan .pe-sheet{transform:translate3d(0,100%,0);transition-duration:.3s}
@media(min-width:700px){.pe-ov{align-items:center}.pe-sheet{border-radius:26px;height:min(92dvh,880px)}}
.pe-sahne{position:relative;flex:none;height:46%;min-height:250px;overflow:hidden;background:linear-gradient(var(--s1),var(--s2));--s1:#8fd3ff;--s2:#e8f7ff;--z1:#a3d977;--z2:#6fb84c;--g1:#ffe27a}
.pe-sahne.aksam{--s1:#ff9a7a;--s2:#ffe3b3;--z1:#86b862;--z2:#5f9646;--g1:#ffb25c}
.pe-sahne.gece{--s1:#0f1838;--s2:#33427f;--z1:#31604d;--z2:#254b3b;--g1:#f4f1d8}
.pe-gok{position:absolute;inset:0;pointer-events:none}
.pe-gunes{position:absolute;top:34px;right:42px;width:46px;height:46px;border-radius:50%;background:var(--g1);box-shadow:0 0 0 10px rgba(255,255,255,.22),0 0 40px 12px rgba(255,226,122,.55);animation:peGunes 6s ease-in-out infinite}
.pe-sahne.gece .pe-gunes{box-shadow:inset -12px -4px 0 0 #cfd3c0,0 0 30px 8px rgba(244,241,216,.35);background:var(--g1)}
.pe-yildizlar{position:absolute;inset:0;opacity:0;transition:opacity .6s;background-image:radial-gradient(1.6px 1.6px at 12% 18%,#fff,transparent),radial-gradient(1.4px 1.4px at 28% 40%,#fff,transparent),radial-gradient(1.8px 1.8px at 45% 14%,#fff,transparent),radial-gradient(1.3px 1.3px at 62% 32%,#fff,transparent),radial-gradient(1.6px 1.6px at 78% 12%,#fff,transparent),radial-gradient(1.2px 1.2px at 90% 38%,#fff,transparent),radial-gradient(1.4px 1.4px at 20% 62%,#fff,transparent)}
.pe-sahne.gece .pe-yildizlar{opacity:1;animation:peYild 3.4s ease-in-out infinite}
.pe-bulut{position:absolute;display:block;height:26px;border-radius:99px;background:rgba(255,255,255,.88);filter:blur(.4px)}
.pe-bulut::before,.pe-bulut::after{content:"";position:absolute;background:inherit;border-radius:50%}.pe-bulut::before{width:30px;height:30px;left:12px;top:-14px}.pe-bulut::after{width:22px;height:22px;left:38px;top:-9px}
.pe-bulut.b1{width:84px;top:46px;left:-100px;animation:peBulut 38s linear infinite}.pe-bulut.b2{width:64px;top:92px;left:-90px;opacity:.75;animation:peBulut 52s linear -20s infinite}.pe-bulut.b3{width:70px;top:26px;left:-90px;opacity:.6;animation:peBulut 64s linear -40s infinite}
.pe-sahne.gece .pe-bulut{opacity:.18}.pe-sahne.aksam .pe-bulut{background:rgba(255,236,214,.85)}
.pe-zemin{position:absolute;left:0;right:0;bottom:0;height:46%;pointer-events:none}
.pe-tepe1,.pe-tepe2,.pe-cim{position:absolute;display:block}
.pe-tepe1{left:-12%;right:34%;bottom:-18%;height:92%;border-radius:50% 50% 0 0/100% 100% 0 0;background:linear-gradient(var(--z1),var(--z2));opacity:.9}
.pe-tepe2{left:30%;right:-12%;bottom:-22%;height:104%;border-radius:50% 50% 0 0/100% 100% 0 0;background:linear-gradient(var(--z1),var(--z2))}
.pe-cim{left:0;right:0;bottom:0;height:46%;background:linear-gradient(var(--z2),var(--z2));filter:brightness(.92)}
.pe-ust{position:absolute;left:14px;right:60px;top:14px;display:flex;align-items:center;gap:8px;z-index:3;pointer-events:none}
.pe-ust-seri{display:inline-flex;align-items:center;gap:3px;background:rgba(255,255,255,.9);color:#c25a1a;border-radius:99px;padding:4px 10px 4px 7px;font-size:.9rem;font-weight:700}
.pe-ust-seri .pe-i{width:17px;height:17px;fill:#f6a24a;color:#e8731f;animation:alev 1.6s ease-in-out infinite;transform-origin:50% 90%}
.pe-ust-ad{background:rgba(255,255,255,.82);color:#25382e;border-radius:99px;padding:4px 12px;font-size:.84rem;font-weight:600;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.pe-kapat{position:absolute;top:10px;right:12px;z-index:5;width:38px;height:38px;border-radius:50%;border:0;background:rgba(255,255,255,.9);color:#25382e;display:grid;place-items:center;cursor:pointer;box-shadow:0 2px 8px rgba(0,0,0,.18)}
.pe-kapat .pe-i{width:20px;height:20px}
.pe-hayvan{position:absolute;left:50%;bottom:7%;width:min(66%,270px);aspect-ratio:1;transform:translateX(-50%);z-index:2}
.pe-oyun{width:100%;height:100%;cursor:pointer;outline:none;transform-origin:50% 92%;-webkit-tap-highlight-color:transparent}
.pe-oyun:focus-visible{outline:3px solid rgba(255,255,255,.9);outline-offset:-6px;border-radius:24px}
.pe-oyun.pop{animation:pePop .7s cubic-bezier(.2,1.4,.4,1)}
.pe-oyun.zipla{animation:peZipla .7s cubic-bezier(.3,1.6,.5,1)}
.pe-oyun.yiyor{animation:peYe .38s ease-in-out 3}
.pe-oyun.cekingen{animation:peCek 1.7s ease-in-out}.pe-oyun.cekingen .pt-goz{animation:none;transform:scaleY(.1)}
.pe-balon{position:absolute;left:50%;top:15%;z-index:4;max-width:78%;transform:translate(-50%,10px) scale(.92);opacity:0;pointer-events:none;background:#fff;color:#27382f;border-radius:18px;padding:9px 14px;font-size:.9rem;font-weight:600;line-height:1.35;text-align:center;box-shadow:0 6px 20px rgba(0,0,0,.2);transition:opacity .25s,transform .3s cubic-bezier(.2,1.3,.4,1)}
.pe-balon::after{content:"";position:absolute;left:50%;bottom:-7px;width:14px;height:14px;background:#fff;transform:translateX(-50%) rotate(45deg);border-radius:3px}
.pe-balon.goster{opacity:1;transform:translate(-50%,0) scale(1)}
.pe-kalp{position:absolute;left:50%;top:26%;z-index:3;color:#ef6f8b;pointer-events:none;animation:peKalp 1.5s ease-out var(--g,0ms) forwards;opacity:0}
.pe-kalp .pe-i{width:var(--b,20px);height:var(--b,20px);fill:currentColor;stroke:none}
.pe-yem{position:absolute;left:50%;top:-8%;z-index:3;width:38px;height:38px;margin-left:-19px;color:#fff;background:#f0a640;border-radius:50%;display:grid;place-items:center;box-shadow:0 4px 12px rgba(0,0,0,.25);animation:peYem .75s cubic-bezier(.5,0,.8,.6) forwards}
.pe-yem.su{background:#4aa8e8}.pe-yem .pe-i{width:22px;height:22px}
.pe-konfeti{position:absolute;left:50%;top:60%;z-index:6;width:9px;height:14px;border-radius:2px;pointer-events:none;animation:peKonfeti 1.7s cubic-bezier(.2,.8,.3,1) forwards}
.pe-banner{position:absolute;left:12px;right:12px;top:58px;z-index:7;background:rgba(255,255,255,.96);border-radius:18px;padding:11px 14px;text-align:center;box-shadow:0 10px 30px rgba(0,0,0,.25);animation:peBan .5s cubic-bezier(.2,1.2,.4,1);color:#25382e}
.pe-banner b{display:block;font-size:1.05rem;font-family:var(--serif)}.pe-banner span{font-size:.84rem;color:#5b6b61}.pe-banner.git{opacity:0;transform:translateY(-14px);transition:opacity .5s,transform .5s}

.pe-panel{flex:1;overflow:auto;overscroll-behavior:contain;padding:16px 18px calc(22px + env(safe-area-inset-bottom));-webkit-overflow-scrolling:touch}
.pe-panel h2{margin:0;font-family:var(--serif);font-weight:500;font-size:1.5rem;color:var(--ink)}.pe-panel h3{margin:0 0 2px;font-size:.98rem;font-weight:700;color:var(--ink)}
.pe-alt{margin:3px 0 0;font-size:.86rem;line-height:1.45;color:#5b6b61}
.pe-bas{margin-bottom:10px}.pe-bakim>*+*{margin-top:12px}
.pe-bar{height:10px;border-radius:99px;background:var(--mist);overflow:hidden;flex:1}.pe-bar i{display:block;height:100%;border-radius:99px;background:linear-gradient(90deg,#7cc87a,#4fa862);transition:width .6s cubic-bezier(.2,.8,.2,1)}
.pe-bar.mama i{background:linear-gradient(90deg,#f6b350,#e8923a)}.pe-bar.su i{background:linear-gradient(90deg,#6cbcf0,#3b9ce0)}.pe-bar.tam i{animation:peTam 1.6s ease-in-out infinite}
.pe-gel{display:grid;gap:5px}.pe-gel small{font-size:.78rem;color:#6d7a72}
.pe-seri{display:flex;align-items:center;gap:8px;flex-wrap:wrap}
.pe-seri-chip{display:inline-flex;align-items:center;gap:5px;background:#fdeedd;color:#c25a1a;border-radius:99px;padding:5px 12px 5px 8px;font-size:.84rem;font-weight:600}.pe-seri-chip b{font-size:1rem}.pe-seri-chip.b2{background:#fde0cc;color:#b8431a}.pe-seri-chip.b3{background:#fbd0d0;color:#a52a2a}
.pe-seri-chip .pe-i{width:18px;height:18px;fill:#f6a24a;color:#e8731f;animation:alev 1.6s ease-in-out infinite;transform-origin:50% 90%}
.pe-donuk{font-size:.82rem;font-weight:600;color:#2f7fb6;background:#e3f2fb;border-radius:99px;padding:5px 12px}
.pe-dondur{display:inline-flex;align-items:center;gap:5px;border:1.5px solid #bcdcf0;background:#eef7fd;color:#2f7fb6;border-radius:99px;padding:5px 12px;font:inherit;font-size:.82rem;font-weight:600;cursor:pointer}.pe-dondur .pe-i{width:16px;height:16px}.pe-dondur small{font-weight:500;opacity:.8}.pe-dondur.emin{background:#2f7fb6;color:#fff;border-color:#2f7fb6}
.pe-gun{background:var(--mist);border-radius:18px;padding:13px 14px}.pe-gun>*+*{margin-top:9px}
.pe-sat{display:flex;align-items:center;gap:10px}.pe-sat b{font-size:.86rem;min-width:42px;text-align:right}
.pe-et{display:inline-flex;align-items:center;gap:6px;font-size:.86rem;font-weight:600;min-width:74px}.pe-et .pe-i{width:18px;height:18px}
.pe-bakici{display:grid;gap:6px}.pe-bakici small{font-size:.78rem;color:#6d7a72}.pe-av{display:flex;flex-wrap:wrap;gap:5px}
.pe-a{width:30px;height:30px;border-radius:50%;display:grid;place-items:center;color:#fff;font-size:.8rem;font-weight:700;box-shadow:0 0 0 2px var(--mist);animation:pePop .5s cubic-bezier(.2,1.4,.4,1)}.pe-a.daha{background:#8a958e}
.pe-sira{background:#fff4d6;color:#7a5a12;border-radius:12px;padding:8px 11px;font-size:.84rem;font-weight:600}
.pe-camur{background:#f3e6d6;color:#6b4a26;border-radius:18px;padding:12px 13px;font-size:.85rem;line-height:1.4;display:grid;gap:9px}.pe-camur.temiz{background:#e2f1df;color:#2f6b3d}
.pe-camur-bas{margin:0}.pe-adimlar{display:grid;gap:7px}
.pe-adim{display:flex;align-items:center;gap:9px;background:rgba(255,255,255,.55);border-radius:14px;padding:7px 10px;min-height:46px}.pe-adim.sira{background:#fff;box-shadow:0 0 0 2px #e0a94a}.pe-adim.tamam{opacity:.88}
.pe-adim .pe-a{flex:none;width:32px;height:32px;box-shadow:none}.pe-adim-k{flex:1;display:grid;line-height:1.25}.pe-adim-k b{font-size:.88rem}.pe-adim-k small{font-size:.76rem;opacity:.85}
.pe-tik{color:#3f9a54;display:grid;place-items:center}.pe-tik .pe-i{width:22px;height:22px;stroke-width:2.6}.pe-bekle{font-size:.74rem;opacity:.7}
.pe-adim-btn{border:0;border-radius:99px;padding:8px 15px;background:linear-gradient(#b894e8,#8f66d0);color:#fff;font:inherit;font-size:.86rem;font-weight:700;cursor:pointer;box-shadow:0 3px 0 rgba(0,0,0,.14);animation:peNabiz 1.6s ease-in-out infinite}.pe-adim-btn:active{transform:translateY(2px);box-shadow:none}
.pe-yaz{border:2px solid #8f66d0;background:transparent;color:#6f48b8;border-radius:99px;padding:8px 14px;font:inherit;font-size:.86rem;font-weight:700;cursor:pointer}.pe-ipucu{font-size:.76rem;opacity:.8;text-align:center}
@keyframes peNabiz{0%,100%{transform:scale(1)}50%{transform:scale(1.05)}}
.pe-eylem{display:grid;grid-template-columns:repeat(auto-fit,minmax(110px,1fr));gap:9px}
.pe-btn{display:grid;grid-template-columns:auto 1fr;grid-template-rows:auto auto;column-gap:9px;align-items:center;text-align:left;border:0;border-radius:18px;padding:12px 14px;font:inherit;color:#fff;cursor:pointer;box-shadow:0 4px 0 rgba(0,0,0,.14);transition:transform .12s,box-shadow .12s}
.pe-btn .pe-i{grid-row:1/3;width:26px;height:26px}.pe-btn span{font-weight:700;font-size:.98rem}.pe-btn small{font-size:.76rem;opacity:.92}
.pe-btn.mama{background:linear-gradient(#f6b350,#e8923a)}.pe-btn.su{background:linear-gradient(#6cbcf0,#3b9ce0)}.pe-btn.sunger{background:linear-gradient(#b894e8,#8f66d0)}
.pe-btn:active:not(:disabled){transform:translateY(3px);box-shadow:0 1px 0 rgba(0,0,0,.14)}.pe-btn:disabled{filter:grayscale(.55) brightness(1.05);opacity:.75;cursor:default;box-shadow:none}.pe-btn.tamam{filter:none;opacity:.9;background:linear-gradient(#7cc87a,#4fa862)}
.pe-canta{margin:0;font-size:.8rem;line-height:1.45;color:#6d7a72;text-align:center}
.pe-link{display:block;margin:6px auto 0;background:none;border:0;color:#5b6b61;font:inherit;font-size:.82rem;text-decoration:underline;cursor:pointer}
.pe-izgara{display:grid;grid-template-columns:repeat(2,1fr);gap:10px}@media(min-width:420px){.pe-izgara{grid-template-columns:repeat(3,1fr)}}
.pe-kart{display:grid;justify-items:center;gap:1px;padding:8px 6px 10px;border:2px solid var(--line);border-radius:18px;background:var(--paper);font:inherit;color:var(--ink);cursor:pointer;transition:transform .15s,border-color .15s,box-shadow .15s}
.pe-kart:hover{transform:translateY(-2px)}.pe-kart.secili{border-color:#4fa862;box-shadow:0 0 0 3px rgba(79,168,98,.25);transform:translateY(-3px)}
.pe-kart-r{width:96px;height:96px}.pe-kart b{font-size:.9rem}.pe-kart small{font-size:.72rem;color:#6d7a72;text-align:center;line-height:1.25}
.pe-isim{margin-top:14px;display:grid;gap:9px}.pe-isim input{width:100%;padding:12px 14px;border:2px solid var(--line);border-radius:14px;font:inherit;font-size:16px;background:var(--paper);color:var(--ink)}
.pe-oner{display:flex;flex-wrap:wrap;gap:6px}.pe-chip{border:1.5px solid var(--line);background:var(--mist);color:var(--ink);border-radius:99px;padding:5px 12px;font:inherit;font-size:.82rem;cursor:pointer}
.pe-onay{width:100%;padding:13px}.pe-yildiz-p{text-align:center;display:grid;gap:10px;justify-items:center}.pe-yildiz-p .pe-alt{max-width:36ch}
@keyframes peBulut{from{transform:translateX(0)}to{transform:translateX(640px)}}
@keyframes peGunes{0%,100%{transform:scale(1)}50%{transform:scale(1.06)}}@keyframes peYild{0%,100%{opacity:1}50%{opacity:.55}}
@keyframes pePop{0%{transform:scale(.4) translateY(20px);opacity:0}60%{transform:scale(1.12)}100%{transform:none;opacity:1}}
@keyframes peZipla{0%{transform:none}30%{transform:translateY(-26px) scale(.96,1.06)}55%{transform:translateY(0) scale(1.08,.92)}75%{transform:translateY(-8px)}100%{transform:none}}
@keyframes peYe{0%,100%{transform:scale(1,1)}50%{transform:scale(1.07,.93)}}
@keyframes peCek{0%{transform:none}15%{transform:translateX(10px) scale(.88,.9)}60%{transform:translateX(10px) scale(.88,.9)}100%{transform:none}}
@keyframes peKalp{0%{opacity:0;transform:translate(0,10px) scale(.4)}20%{opacity:1}100%{opacity:0;transform:translate(var(--x,0),-90px) scale(1.1)}}
@keyframes peYem{0%{transform:translateY(0) scale(.8);opacity:0}15%{opacity:1}100%{transform:translateY(120px) scale(.5);opacity:0}}
@keyframes peKonfeti{0%{opacity:1;transform:translate(0,0) rotate(0)}100%{opacity:0;transform:translate(var(--x),calc(var(--y) * -1 + 180px)) rotate(var(--r))}}
@keyframes peBan{from{opacity:0;transform:translateY(-20px) scale(.9)}to{opacity:1;transform:none}}
@keyframes peTam{0%,100%{filter:brightness(1)}50%{filter:brightness(1.18)}}
@keyframes alev{0%,100%{transform:scale(1) rotate(-2deg)}50%{transform:scale(1.16,1.08) rotate(3deg)}}
@media(prefers-reduced-motion:reduce){.pe-ov *,.pe-sheet{animation:none!important;transition:none!important}}

/* ---- sohbet başlığındaki küçük hayvan ---- */
.cpet{flex:none;width:36px;height:34px;margin-right:4px;padding:0;border:0;background:rgba(255,255,255,.55);border-radius:12px;cursor:pointer;display:grid;place-items:center;position:relative;-webkit-tap-highlight-color:transparent}
.cpet .pet-svg{width:30px;height:28px}.cpet .pet-svg *{animation:none!important}.cpet:active{transform:scale(.92)}
.cpet.dikkat::after{content:"";position:absolute;top:-3px;right:-3px;width:11px;height:11px;border-radius:50%;background:#e8731f;border:2px solid var(--paper);animation:serihaber 1.6s ease-in-out infinite}

/* ================= klavye ve görünür alan: pencere kaymaz ================= */
.pe-ov{inset:auto;top:var(--pvt,0px);left:0;right:0;height:var(--pvh,100dvh)}
.pe-sheet{height:min(var(--pvh,100dvh),920px);max-height:var(--pvh,100dvh)}
.pe-sahne{touch-action:none}
.pe-ov.klavye .pe-sahne{height:24%;min-height:116px}.pe-ov.klavye .pe-hayvan{width:min(38%,140px);bottom:4%}.pe-ov.klavye .pe-balon,.pe-ov.klavye .pe-ust{display:none}
.pe-yardim{position:absolute;top:10px;right:58px;z-index:5;width:38px;height:38px;border-radius:50%;border:0;background:rgba(255,255,255,.9);color:#25382e;display:grid;place-items:center;cursor:pointer;box-shadow:0 2px 8px rgba(0,0,0,.18)}.pe-yardim .pe-i{width:21px;height:21px}
/* ================= oylama ve sınıf ekibi ================= */
.pe-kat{display:grid;gap:5px;margin:2px 0 12px}.pe-kat small{font-size:.78rem;color:#6d7a72}.pe-bar.oy i{background:linear-gradient(90deg,#b894e8,#8f66d0)}
.pe-kart{position:relative}.pe-oy-rozet{position:absolute;top:6px;right:8px;min-width:22px;height:22px;border-radius:99px;display:none;place-items:center;padding:0 6px;background:#8f66d0;color:#fff;font-size:.76rem;font-weight:700;animation:pePop .4s cubic-bezier(.2,1.4,.4,1)}.pe-oy-rozet.var{display:grid}
.pe-kart.oyum{border-color:#8f66d0}.pe-av.mini{justify-content:center;margin-top:3px}.pe-av.mini .pe-a{width:20px;height:20px;font-size:.62rem;box-shadow:0 0 0 2px var(--paper);margin-left:-5px}.pe-av.mini .pe-a:first-child{margin-left:0}
.pe-senin{margin:12px 0 0;padding:9px 12px;border-radius:14px;background:#efe8fb;color:#5a3f93;font-size:.86rem;font-weight:600;line-height:1.4}
.pe-ekip{margin-top:14px;border-radius:18px;background:var(--mist);overflow:hidden}
.pe-ekip-ac{width:100%;display:flex;align-items:center;gap:9px;padding:12px 14px;border:0;background:none;color:var(--ink);font:inherit;font-weight:700;font-size:.92rem;cursor:pointer;text-align:left}.pe-ekip-ac .pe-i{width:20px;height:20px}.pe-ekip-ac small{margin-left:auto;font-weight:500;font-size:.78rem;color:#6d7a72}
.pe-ok{width:9px;height:9px;border-right:2px solid #6d7a72;border-bottom:2px solid #6d7a72;transform:rotate(45deg) translateY(-2px);transition:transform .25s}.pe-ekip-ac[aria-expanded=true] .pe-ok{transform:rotate(-135deg) translateY(-2px)}
.pe-ekip-liste{display:grid;gap:2px;padding:0 10px 12px;animation:pePop .35s ease-out}
.pe-uye{display:flex;align-items:center;gap:10px;padding:7px 6px;border-radius:12px}.pe-uye.ben{background:rgba(255,255,255,.55)}.pe-uye .pe-a{flex:none;width:32px;height:32px;box-shadow:none;animation:none}
.pe-uye-k{display:grid;gap:3px;min-width:0}.pe-uye-k b{font-size:.88rem}.pe-rozetler{display:flex;flex-wrap:wrap;gap:4px}
.pe-rz{display:inline-flex;align-items:center;gap:3px;border-radius:99px;padding:2px 8px;font-size:.72rem;font-weight:600;background:#e6ece7;color:#4d5f55}.pe-rz.sira{background:#fff1c9;color:#7a5a12}.pe-rz.temiz{background:#efe8fb;color:#5a3f93}.pe-rz.temiz.yapti{background:#dff0dc;color:#2f6b3d}
.pe-rz.mama{background:#fdeacc;color:#9a5a12}.pe-rz.su{background:#dcecfb;color:#2d6fa8}.pe-rz.hafta{background:transparent;color:#6d7a72;font-weight:500}.pe-rz.bekle{background:transparent;color:#8a958e;font-weight:500}
.pe-rz.oy .pet-svg{width:18px;height:16px}.pe-rz.oy .pet-svg *{animation:none!important}.pe-rz.oy{background:#efe8fb;color:#5a3f93}
.pe-gizli{margin:8px 6px 0;font-size:.74rem;line-height:1.4;color:#8a958e}
/* ================= maskot rehberi (koç işareti turu) ================= */
.hr-ov{position:fixed;inset:0;z-index:900;opacity:0;transition:opacity .25s}.hr-ov.ac{opacity:1}.hr-ov.kapan{opacity:0}
.hr-halka{position:fixed;z-index:1;pointer-events:none;opacity:0;box-shadow:0 0 0 9999px rgba(8,14,11,.62),0 0 0 3px rgba(255,255,255,.95);transition:left .45s cubic-bezier(.3,.8,.3,1),top .45s cubic-bezier(.3,.8,.3,1),width .45s,height .45s,opacity .25s}.hr-halka.on{opacity:1}
.hr-maskot{position:fixed;z-index:3;width:92px;height:92px;margin:-92px 0 0 -46px;pointer-events:none;opacity:0;transform-origin:50% 100%;filter:drop-shadow(0 6px 8px rgba(0,0,0,.3))}.hr-maskot.goster{opacity:1}
.hr-balon{position:fixed;z-index:4;background:#fff;color:#27382f;border-radius:18px;padding:12px 14px 10px;box-shadow:0 12px 36px rgba(0,0,0,.35);opacity:0;transform:translateY(8px) scale(.96);transition:opacity .25s,transform .3s cubic-bezier(.2,1.3,.4,1)}.hr-balon.goster{opacity:1;transform:none}
.hr-balon::after{content:"";position:absolute;left:var(--ok,50%);bottom:-7px;width:14px;height:14px;background:#fff;transform:translateX(-50%) rotate(45deg);border-radius:3px}.hr-balon.alta::after{bottom:auto;top:-7px}
.hr-ad{display:block;font-size:.8rem;color:#2f7a4a;margin-bottom:2px}.hr-yazi{margin:0 0 10px;font-size:.92rem;line-height:1.45;font-weight:600}
.hr-alt{display:flex;align-items:center;gap:8px}.hr-nokta{flex:1;font-size:.76rem;color:#8a958e}.hr-atla{border:0;background:none;color:#6d7a72;font:inherit;font-size:.84rem;cursor:pointer;padding:6px 8px}
.hr-ileri{border:0;border-radius:99px;padding:9px 18px;background:linear-gradient(#7cc87a,#4fa862);color:#fff;font:inherit;font-weight:700;font-size:.9rem;cursor:pointer;box-shadow:0 3px 0 rgba(0,0,0,.15)}
/* maskot indiği düğme: hafifçe çöker, yaylanır */
.hr-bas{transform-origin:50% 100%;animation:hrBas .95s cubic-bezier(.2,.9,.3,1)}
@keyframes hrBas{0%{transform:none}16%{transform:translateY(8px) scale(1.04,.9)}38%{transform:translateY(-4px) scale(.99,1.04)}58%{transform:translateY(3px) scale(1.01,.98)}80%{transform:translateY(-1px)}100%{transform:none}}
/* giriş rehberi: zıplayan maskot */
.rh-maskot{position:relative;width:190px;height:190px;margin:0 auto}.rh-mk-zip{width:100%;height:100%;transform-origin:50% 94%;animation:rhZip 2.4s cubic-bezier(.3,1.3,.5,1) infinite}
@keyframes rhZip{0%,100%{transform:translateY(0) scale(1.06,.92)}18%{transform:translateY(-34px) scale(.95,1.07)}34%{transform:translateY(0) scale(1.08,.9)}44%{transform:translateY(-8px) scale(.99,1.02)}56%{transform:translateY(0) scale(1)}}
@media(prefers-reduced-motion:reduce){.hr-ov *,.hr-bas,.rh-mk-zip{animation:none!important;transition:none!important}}

/* ================= seri ateşi ================= */
.alev-svg{width:16px;height:19px;overflow:visible;flex:none}
.alev-svg .al-dis{transform-origin:12px 26px;animation:alDis 1.15s ease-in-out infinite}.alev-svg .al-orta{transform-origin:12px 25px;animation:alOrta .9s ease-in-out infinite}.alev-svg .al-ic{transform-origin:12px 22px;animation:alIc .7s ease-in-out infinite}
.alev-svg .al-kiv circle{opacity:0;animation:alKiv 1.7s ease-out infinite}.alev-svg .al-kiv circle:nth-child(2){animation-delay:.6s}.alev-svg .al-kiv circle:nth-child(3){animation-delay:1.1s}
.alev-svg.s2{filter:drop-shadow(0 0 3px rgba(255,120,40,.7))}.alev-svg.s3{filter:drop-shadow(0 0 4px rgba(80,160,255,.85))}
@keyframes alDis{0%,100%{transform:scale(1,1) skewX(0)}30%{transform:scale(.97,1.07) skewX(2deg)}65%{transform:scale(1.03,.97) skewX(-2deg)}}
@keyframes alOrta{0%,100%{transform:scale(1,1)}40%{transform:scale(1.06,1.1) skewX(-3deg)}75%{transform:scale(.96,.95)}}
@keyframes alIc{0%,100%{transform:scale(1)}50%{transform:scale(1.12,1.15)}}
@keyframes alKiv{0%{opacity:0;transform:translateY(4px)}20%{opacity:1}100%{opacity:0;transform:translateY(-9px)}}
.pe-ust-seri .alev-svg,.pe-seri-chip .alev-svg{width:17px;height:20px}.seri-chip .alev-svg{width:15px;height:18px;margin-right:1px}
/* ================= maskot gezisi (rehber) ================= */
.hr-gezi{position:fixed;inset:0;z-index:900;pointer-events:none;opacity:1;transition:opacity .25s}.hr-gezi.kapan{opacity:0}.hr-gezi .hr-balon{pointer-events:none}
@media(prefers-reduced-motion:reduce){.alev-svg *{animation:none!important}.hr-gezi *{animation:none!important;transition:none!important}}

/* ================= iyilik görevleri ve sınıf hedefleri ================= */
.pe-hedef{display:grid;gap:8px}.pe-hs{display:grid;gap:4px}.pe-hs-u{display:flex;justify-content:space-between;align-items:baseline}.pe-hs-u small{font-size:.78rem;color:#6d7a72}.pe-hs-u b{font-size:.8rem}.pe-bar.hdf i{background:linear-gradient(90deg,#f6b350,#ef8a3a)}
.pe-yg{background:var(--mist);border-radius:18px;padding:13px 14px;display:grid;gap:9px}.pe-ygs{display:flex;align-items:center;gap:10px;background:rgba(255,255,255,.55);border-radius:14px;padding:8px 10px}.pe-ygs.tamam{opacity:.6}
.pe-yg-ik{flex:none;width:34px;height:34px;border-radius:50%;display:grid;place-items:center;color:#fff}.pe-yg-ik.mama{background:linear-gradient(#f6b350,#e8923a)}.pe-yg-ik.su{background:linear-gradient(#6cbcf0,#3b9ce0)}.pe-yg-ik .pe-i{width:19px;height:19px}
.pe-yg-m{flex:1;display:grid;line-height:1.3;min-width:0}.pe-yg-m small{font-size:.7rem;text-transform:uppercase;letter-spacing:.04em;color:#8a958e}.pe-yg-m span{font-size:.86rem}
.pe-yg-btn{flex:none;border:0;border-radius:99px;padding:8px 13px;background:linear-gradient(#7cc87a,#4fa862);color:#fff;font:inherit;font-size:.8rem;font-weight:700;cursor:pointer;box-shadow:0 3px 0 rgba(0,0,0,.14)}.pe-yg-btn:active:not(:disabled){transform:translateY(2px);box-shadow:none}.pe-yg-btn:disabled{background:#c6d3c9;color:#5f6e65;box-shadow:none;cursor:default}
/* ================= yoldaş hayvan (sayfalar arasında seni takip eder) ================= */
.py{position:fixed;left:0;bottom:calc(var(--dockh) + env(safe-area-inset-bottom) + 4px);z-index:55;width:84px;height:84px;pointer-events:none;will-change:transform;transform:translate3d(-200px,0,0)}
@media(min-width:900px){.py{bottom:14px}}
.py[hidden]{display:none}
.py-hayvan{width:100%;height:100%;pointer-events:auto;cursor:pointer;touch-action:manipulation;transform-origin:50% 92%;-webkit-tap-highlight-color:transparent;filter:drop-shadow(0 3px 4px rgba(0,0,0,.18))}
.py-hayvan .pet-svg{transform:scaleX(var(--bakis,1));transition:transform .25s}
.py.yurur .py-hayvan{animation:pyYuru .46s ease-in-out infinite}.py.korku .py-hayvan{animation:pyKorku .26s ease-in-out infinite}.py-hayvan.zipla{animation:pyZipla .7s cubic-bezier(.3,1.5,.5,1)}.py-hayvan.hapsir{animation:pyHapsir .8s ease-out}.py-hayvan.saklan{filter:brightness(.92) drop-shadow(0 3px 4px rgba(0,0,0,.18))}
.py-balon{position:absolute;left:50%;bottom:90px;width:max-content;max-width:210px;transform:translateX(calc(-50% + var(--sh,0px))) translateY(6px) scale(.92);opacity:0;pointer-events:none;background:#fff;color:#27382f;border-radius:16px;padding:8px 12px;font-size:.84rem;font-weight:600;line-height:1.35;text-align:center;box-shadow:0 6px 18px rgba(0,0,0,.22);transition:opacity .22s,transform .28s cubic-bezier(.2,1.3,.4,1)}
.py-balon.goster{opacity:1;transform:translateX(calc(-50% + var(--sh,0px))) translateY(0) scale(1)}
.py-balon::after{content:"";position:absolute;left:calc(50% - var(--sh,0px));bottom:-6px;width:12px;height:12px;background:#fff;transform:translateX(-50%) rotate(45deg);border-radius:3px}
@keyframes pyYuru{0%,100%{transform:translateY(0) rotate(-2deg)}50%{transform:translateY(-6px) rotate(2deg)}}@keyframes pyKorku{0%,100%{transform:translateX(-2px)}50%{transform:translateX(2px)}}
@keyframes pyZipla{0%{transform:none}30%{transform:translateY(-22px) scale(.96,1.06)}55%{transform:translateY(0) scale(1.08,.92)}100%{transform:none}}@keyframes pyHapsir{0%{transform:none}25%{transform:scale(.92,1.08) translateY(-4px)}40%{transform:scale(1.12,.88)}60%{transform:translateX(-5px) scale(1.04,.96)}100%{transform:none}}
@media(prefers-reduced-motion:reduce){.py,.py *{animation:none!important;transition:none!important}}
.rh-yuva{position:absolute;left:0;right:0;bottom:6px;display:grid;justify-items:center;gap:8px;opacity:0;transition:opacity .35s;pointer-events:none;font-size:.84rem;color:#6d7a72;text-align:center}.rh-yuva i{width:104px;height:14px;border-radius:50%;background:rgba(0,0,0,.09)}.rh-maskot.gezide .rh-yuva{opacity:1}

/* ================= hayvan sohbet ekranında laf atar ================= */
.cpet-balon{position:fixed;z-index:80;border:0;text-align:center;background:#fff;color:#27382f;border-radius:16px;padding:9px 12px;font:inherit;font-size:.84rem;font-weight:600;line-height:1.35;box-shadow:0 8px 24px rgba(0,0,0,.25);opacity:0;transform:translateY(-6px) scale(.94);transition:opacity .25s,transform .3s cubic-bezier(.2,1.3,.4,1);cursor:pointer}
.cpet-balon.goster{opacity:1;transform:none}.cpet-balon::before{content:"";position:absolute;top:-6px;left:var(--ok,50%);width:12px;height:12px;background:#fff;transform:translateX(-50%) rotate(45deg);border-radius:3px}
.cpet.konusuyor{animation:cpetHop .7s cubic-bezier(.3,1.5,.5,1)}@keyframes cpetHop{0%{transform:none}30%{transform:translateY(-6px) scale(1.06)}60%{transform:translateY(0) scale(.96,1.04)}100%{transform:none}}
.fmama{margin:8px 0 0;padding:8px 12px;border-radius:12px;background:#fdeacc;color:#8a4f10;font-size:.86rem;font-weight:600}
.pe-fikir{background:#e7f3e9;border-radius:18px;padding:12px 14px;display:grid;gap:4px}.pe-fikir small{font-size:.7rem;text-transform:uppercase;letter-spacing:.05em;color:#4f7a58}.pe-fikir p{margin:0;font-size:.92rem;font-weight:600;line-height:1.4;color:#27402d}
.pe-kazan{margin:0;padding:12px 14px;border-radius:16px;background:var(--mist);font-size:.82rem;line-height:1.55;color:#5b6b61}.pe-kazan b{color:var(--ink)}
.pe-sira-not{margin:0;padding:9px 12px;border-radius:12px;background:#fff1c9;color:#7a5a12;font-size:.82rem;line-height:1.4}

/* ================= kıyafetler ve dolap ================= */
.pet-svg .pt-giy{transform-box:fill-box;transform-origin:50% 100%;animation:ptGiyGel .7s cubic-bezier(.2,1.4,.4,1)}
@keyframes ptGiyGel{0%{transform:translateY(-14px) scale(.6);opacity:0}100%{transform:none;opacity:1}}

/* ---------- 5c: dolap simgesi, açılır kartlar, dolap ekranı ---------- */
.pe-dolap-btn{position:absolute;top:10px;right:106px;z-index:5;width:38px;height:38px;border-radius:50%;border:0;background:rgba(255,255,255,.9);color:#25382e;display:grid;place-items:center;cursor:pointer;box-shadow:0 2px 8px rgba(0,0,0,.18);transition:transform .15s}
.pe-dolap-btn[hidden],.pe-rozet[hidden]{display:none}.pe-dolap-btn:hover{transform:translateY(-1px)}.pe-dolap-btn:active{transform:scale(.94)}
.pe-dolap-btn .dolap-simge{width:24px;height:24px}
.pe-rozet{position:absolute;top:-4px;right:-4px;min-width:18px;height:18px;padding:0 5px;border-radius:9px;background:#f4c542;color:#4a3600;font:800 .68rem/18px system-ui,sans-serif;text-align:center;box-shadow:0 1px 4px rgba(0,0,0,.25)}
.dolap-aski{transform-origin:16px 9px}.pe-dolap-btn:hover .dolap-aski,.pe-dolap-btn:focus-visible .dolap-aski,.dl-dekor .dolap-aski{animation:dlSalla 2.6s ease-in-out infinite}
@keyframes dlSalla{0%,100%{transform:rotate(0)}30%{transform:rotate(7deg)}65%{transform:rotate(-6deg)}}
.pe-acilir{border:1.5px solid var(--line);border-radius:16px;background:var(--paper);overflow:hidden}
.pe-acilir-b{width:100%;display:flex;align-items:center;justify-content:space-between;gap:10px;padding:12px 14px;border:0;background:transparent;color:var(--ink);font:inherit;font-weight:700;font-size:.9rem;cursor:pointer;text-align:left}
.pe-acilir-b .pe-ok{width:18px;height:18px;flex:none;transition:transform .25s}.pe-acilir.acik .pe-ok{transform:rotate(180deg)}
.pe-acilir-g{display:grid;grid-template-rows:0fr;transition:grid-template-rows .28s ease}.pe-acilir.acik .pe-acilir-g{grid-template-rows:1fr}
.pe-acilir-i{overflow:hidden;min-height:0;padding:0 12px}.pe-acilir.acik .pe-acilir-i{padding:0 12px 12px}
.pe-acilir .pe-fikir,.pe-acilir .pe-kazan{margin:0}
@media(prefers-reduced-motion:reduce){.pe-acilir-g,.pe-acilir-b .pe-ok{transition:none}.dolap-aski{animation:none!important}}

.dl-ov{position:fixed;inset:0;z-index:650;display:flex;align-items:flex-end;justify-content:center;background:rgba(8,14,11,0);transition:background .3s;-webkit-tap-highlight-color:transparent}
.dl-ov.ac{background:rgba(8,14,11,.55)}
.dl-sheet{position:relative;width:100%;max-width:520px;height:min(100dvh,920px);max-height:100dvh;display:flex;flex-direction:column;background:var(--paper);border-radius:26px 26px 0 0;overflow:hidden;transform:translate3d(0,100%,0);transition:transform .42s cubic-bezier(.2,.9,.25,1);box-shadow:0 -10px 40px rgba(0,0,0,.28)}
.dl-ov.ac .dl-sheet{transform:none}.dl-ov.kapan .dl-sheet{transform:translate3d(0,100%,0);transition-duration:.3s}
@media(min-width:700px){.dl-ov{align-items:center}.dl-sheet{border-radius:26px;height:min(92dvh,880px)}}
.dl-ust{display:flex;align-items:center;gap:10px;padding:12px 14px 8px}.dl-ust h2{margin:0;flex:1;font-size:1.1rem;color:var(--ink)}
.dl-geri{width:38px;height:38px;border-radius:50%;border:1.5px solid var(--line);background:var(--paper);color:var(--ink);display:grid;place-items:center;cursor:pointer}.dl-i{width:20px;height:20px}
.dl-yildiz{display:inline-flex;align-items:center;gap:5px;padding:6px 12px;border-radius:999px;background:#fff5d1;color:#7a5a00;font-size:.82rem}.dl-yildiz b{font-size:1rem}.dl-yildiz .dl-i{color:#e0a800}
.dl-sahne{position:relative;flex:none;height:min(34%,260px);min-height:170px;background:linear-gradient(180deg,#e8f4ea,#f7efe1 78%);display:grid;place-items:end center;overflow:hidden}
.dl-sahne::after{content:"";position:absolute;left:18%;right:18%;bottom:18px;height:14px;border-radius:50%;background:rgba(0,0,0,.1);filter:blur(4px)}
.dl-dekor{position:absolute;left:14px;top:10px;color:#5d8f68;opacity:.2}.dl-dekor .dolap-simge{width:70px;height:70px}
.dl-hayvan{position:relative;z-index:1;width:min(48%,200px);aspect-ratio:1;margin-bottom:16px}.dl-oyun{width:100%;height:100%}.dl-oyun svg{width:100%;height:100%;overflow:visible}
.dl-oyun.pop{animation:dlPop .45s cubic-bezier(.3,1.6,.5,1)}@keyframes dlPop{0%{transform:scale(.92)}100%{transform:none}}
.dl-etiket{position:absolute;z-index:2;left:50%;bottom:6px;transform:translateX(-50%);max-width:92%;padding:4px 12px;border-radius:999px;background:rgba(255,255,255,.92);color:#25382e;font-size:.74rem;font-weight:700;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.dl-etiket.onizleme{background:#25382e;color:#fff}
.dl-govde{flex:1;min-height:0;overflow:auto;overscroll-behavior:contain;-webkit-overflow-scrolling:touch;padding:10px 14px 14px}
.dl-sekme{display:flex;gap:6px;overflow-x:auto;padding:2px 0 10px;scrollbar-width:none}.dl-sekme::-webkit-scrollbar{display:none}
.dl-tab{flex:none;display:inline-flex;align-items:baseline;gap:6px;padding:7px 13px;border-radius:999px;border:1.5px solid var(--line);background:var(--paper);color:var(--ink);font:inherit;font-weight:700;font-size:.82rem;cursor:pointer;transition:background .15s,border-color .15s}
.dl-tab small{font-size:.68rem;color:#6d7a72;font-weight:600}.dl-tab.on{background:#25382e;border-color:#25382e;color:#fff}.dl-tab.on small{color:#c8d8cd}
.dl-izgara{display:grid;grid-template-columns:repeat(3,1fr);gap:10px}
.dl-kart{position:relative;display:grid;gap:3px;justify-items:center;padding:8px 6px 9px;border:2px solid var(--line);border-radius:16px;background:var(--paper);color:var(--ink);font:inherit;cursor:pointer;transition:transform .15s,border-color .15s,box-shadow .15s;text-align:center}
.dl-kart:hover{transform:translateY(-2px)}.dl-kart b{font-size:.76rem;line-height:1.2}.dl-mini{width:100%;aspect-ratio:1;border-radius:12px;background:#f3ecdf;overflow:hidden}.dl-mini svg{width:100%;height:100%}
.dl-kart.kilit .dl-mini svg{filter:saturate(.55)}.dl-kart.kilit .dl-mini{opacity:.85}
.dl-kart.sahip{border-color:#bcd9c2}.dl-kart.giyili{border-color:#4fa862;background:#eaf5ec}.dl-kart.secili{border-color:#25382e;box-shadow:0 0 0 3px rgba(37,56,46,.18)}
.dl-kart small{display:inline-flex;align-items:center;gap:4px;font-size:.7rem;color:#6d7a72;font-weight:700}.dl-kart .dl-durum{color:#3f7f50}
.dl-fiyat .dl-y{width:13px;height:13px;color:#e0a800}.dl-fiyat span{color:#7a5a00}.dl-fiyat em{font-style:normal;font-weight:600;color:#8a948d}
.dl-kart.yeni{animation:dlYeni .9s ease}@keyframes dlYeni{0%{transform:scale(.85);box-shadow:0 0 0 0 rgba(244,197,66,.7)}60%{transform:scale(1.05);box-shadow:0 0 0 12px rgba(244,197,66,0)}100%{transform:none}}
.dl-eylem{display:flex;gap:14px;justify-content:center;margin:12px 0 2px}.dl-link{border:0;background:transparent;color:#4a6d54;font:inherit;font-size:.8rem;font-weight:700;text-decoration:underline;text-underline-offset:3px;cursor:pointer;padding:6px 4px}.dl-link:disabled{opacity:.45;cursor:default}
.dl-bilgi,.dl-bos{margin:8px 0 0;font-size:.76rem;line-height:1.5;color:#6d7a72;text-align:center}.dl-bos{padding:30px 10px;grid-column:1/-1}
.dl-alt{flex:none;display:grid;gap:8px;padding:12px 16px calc(14px + env(safe-area-inset-bottom));border-top:1.5px solid var(--line);background:var(--paper);box-shadow:0 -6px 18px rgba(0,0,0,.06)}
.dl-ipucu,.dl-not{margin:0;font-size:.78rem;line-height:1.45;color:#6d7a72;text-align:center}.dl-not{text-align:left}
.dl-a-ust{display:flex;align-items:center;gap:8px}.dl-a-ad{flex:1;display:grid}.dl-a-ad b{font-size:.98rem;color:var(--ink)}.dl-a-ad small{font-size:.74rem;color:#6d7a72}
.dl-a-x{width:32px;height:32px;border-radius:50%;border:1.5px solid var(--line);background:var(--paper);color:var(--ink);display:grid;place-items:center;cursor:pointer}.dl-a-x .dl-i{width:16px;height:16px}
.dl-b{display:grid;grid-template-columns:1fr 1fr;gap:8px}
.dl-btn{min-height:44px;border-radius:14px;border:2px solid var(--line);background:var(--paper);color:var(--ink);font:inherit;font-weight:800;font-size:.9rem;cursor:pointer;transition:transform .12s,background .15s}
.dl-btn:active{transform:scale(.97)}.dl-btn.birincil{background:#3f8f55;border-color:#3f8f55;color:#fff}.dl-btn.birincil[aria-pressed="true"]{background:#25382e;border-color:#25382e}.dl-btn.ikincil[aria-pressed="true"]{border-color:#25382e;background:#eef2ee}
.dl-btn:disabled{opacity:.5;cursor:default}.dl-alt>.dl-btn{width:100%}
.dl-oy{height:9px;border-radius:5px;background:var(--mist);overflow:hidden}.dl-oy i{display:block;height:100%;background:linear-gradient(90deg,#7cc48c,#3f8f55);border-radius:5px;transition:width .4s}
.dl-oy-s{display:flex;justify-content:space-between;font-size:.74rem;font-weight:700;color:#5b6b61}
.dl-ov.mesgul .dl-btn,.dl-ov.mesgul .dl-link{pointer-events:none;opacity:.7}
.dl-bildirim{position:absolute;left:50%;bottom:calc(120px + env(safe-area-inset-bottom));transform:translate(-50%,12px);max-width:88%;padding:9px 16px;border-radius:14px;background:#25382e;color:#fff;font-size:.8rem;font-weight:600;line-height:1.35;text-align:center;opacity:0;pointer-events:none;transition:opacity .25s,transform .25s;z-index:3}
.dl-bildirim.gor{opacity:1;transform:translate(-50%,0)}
.dl-ov :focus-visible{outline:3px solid #3f8f55;outline-offset:2px}
@media(max-width:380px){.dl-izgara{gap:8px}.dl-kart b{font-size:.7rem}}
@media(max-height:620px){.dl-sahne{height:26%;min-height:120px}}
@media(prefers-reduced-motion:reduce){.dl-ov *,.dl-sheet{animation:none!important;transition:none!important}}
.sg-ov{position:fixed;inset:0;z-index:650;display:flex;align-items:flex-end;justify-content:center;background:rgba(8,14,11,0);transition:background .3s;-webkit-tap-highlight-color:transparent}
.sg-ov.ac{background:rgba(8,14,11,.55)}
.sg-sheet{position:relative;width:100%;max-width:520px;height:min(100dvh,920px);max-height:100dvh;display:flex;flex-direction:column;background:var(--paper);border-radius:26px 26px 0 0;overflow:hidden;transform:translate3d(0,100%,0);transition:transform .42s cubic-bezier(.2,.9,.25,1);box-shadow:0 -10px 40px rgba(0,0,0,.28)}
.sg-ov.ac .sg-sheet{transform:none}.sg-ov.kapan .sg-sheet{transform:translate3d(0,100%,0);transition-duration:.3s}
@media(min-width:700px){.sg-ov{align-items:center}.sg-sheet{border-radius:26px;height:min(92dvh,880px)}}
.sg-ust{display:flex;align-items:center;gap:10px;padding:12px 14px 8px}.sg-ust h2{margin:0;flex:1;font-size:1.1rem;color:var(--ink)}
.sg-geri{width:38px;height:38px;border-radius:50%;border:1.5px solid var(--line);background:var(--paper);color:var(--ink);display:grid;place-items:center;cursor:pointer}.sg-i{width:20px;height:20px}
.sg-govde{flex:1;min-height:0;overflow:auto;overscroll-behavior:contain;-webkit-overflow-scrolling:touch;padding:10px 14px 14px}
.sg-ov.mesgul .sg-btn,.sg-ov.mesgul .sg-link{pointer-events:none;opacity:.7}
.sg-bildirim{position:absolute;left:50%;bottom:calc(120px + env(safe-area-inset-bottom));transform:translate(-50%,12px);max-width:88%;padding:9px 16px;border-radius:14px;background:#25382e;color:#fff;font-size:.8rem;font-weight:600;line-height:1.35;text-align:center;opacity:0;pointer-events:none;transition:opacity .25s,transform .25s;z-index:3}
.sg-bildirim.gor{opacity:1;transform:translate(-50%,0)}
.sg-ov :focus-visible{outline:3px solid #3f8f55;outline-offset:2px}
.sg-govde{padding:6px 16px 18px}.sg-i{width:20px;height:20px}
.sg-giris{margin:4px 0 12px;font-size:.82rem;line-height:1.5;color:#5b6b61}
.sg-grup{margin:0 0 14px}.sg-grup h3{margin:0 0 8px;font-size:.84rem;letter-spacing:.04em;text-transform:uppercase;color:#4a6d54}
.sg-izgara{display:grid;grid-template-columns:repeat(2,1fr);gap:10px}
.sg-kart{position:relative;display:grid;gap:2px;justify-items:center;padding:10px 8px 12px;border:2px solid var(--line);border-radius:18px;background:linear-gradient(180deg,#eef7ef,#f8f1e4);color:var(--ink);font:inherit;cursor:pointer;text-align:center;transition:transform .15s,border-color .15s}
.sg-kart:hover{transform:translateY(-2px)}.sg-kart.ben{border-color:#4fa862}.sg-kart b{font-size:.9rem}.sg-kart small{font-size:.72rem;color:#6d7a72;font-weight:600}
.sg-hayvan{width:min(100%,128px);aspect-ratio:1}.sg-hayvan svg{width:100%;height:100%;overflow:visible}
.sg-ben{font-style:normal;font-size:.66rem;font-weight:800;color:#2f6f43;background:#dff1e3;border-radius:999px;padding:2px 9px;margin-top:3px}
.sg-kart.selam .sg-hayvan{animation:sgSelam .6s cubic-bezier(.3,1.5,.5,1)}@keyframes sgSelam{0%{transform:translateY(0)}35%{transform:translateY(-12px) rotate(-4deg)}70%{transform:translateY(0) rotate(3deg)}100%{transform:none}}
.sg-bos,.sg-not{margin:12px 0 0;font-size:.78rem;line-height:1.5;color:#6d7a72;text-align:center}.sg-bos{padding:26px 8px}
.sg-btn{display:block;margin:0 auto;min-height:44px;padding:0 22px;border-radius:14px;border:2px solid #3f8f55;background:#3f8f55;color:#fff;font:inherit;font-weight:800;cursor:pointer}
.sg-bildirim{position:absolute;left:50%;bottom:calc(18px + env(safe-area-inset-bottom));transform:translate(-50%,12px);max-width:88%;padding:9px 16px;border-radius:14px;background:#25382e;color:#fff;font-size:.8rem;font-weight:600;text-align:center;opacity:0;pointer-events:none;transition:opacity .25s,transform .25s;z-index:3}.sg-bildirim.gor{opacity:1;transform:translate(-50%,0)}
.sg-ov :focus-visible{outline:3px solid #3f8f55;outline-offset:2px}
.pe-sergi-btn{position:absolute;top:10px;right:154px;z-index:5;width:38px;height:38px;border-radius:50%;border:0;background:rgba(255,255,255,.9);color:#25382e;display:grid;place-items:center;cursor:pointer;box-shadow:0 2px 8px rgba(0,0,0,.18);transition:transform .15s}.pe-sergi-btn:hover{transform:translateY(-1px)}.pe-sergi-btn:active{transform:scale(.94)}.pe-sergi-btn .pe-i{width:21px;height:21px}
@media(prefers-reduced-motion:reduce){.sg-ov *,.sg-sheet{animation:none!important;transition:none!important}}
