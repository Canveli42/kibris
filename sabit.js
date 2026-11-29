(function () {
  "use strict";
  if (window.__sabit) return; window.__sabit = 1;

  var yol = location.pathname;
  if (/^\/(can|panel|pages\/can)(\/|\.|$)/i.test(yol)) return;
  if (!window.matchMedia || !window.matchMedia("(max-width: 859px)").matches) return;
  try { if (sessionStorage.getItem("rd_sabit_kapali")) return; } catch (_) {}

  var dil = "tr";
  if (/^\/en(\/|$)/.test(yol)) dil = "en";
  else if (/^\/ru(\/|$)/.test(yol)) dil = "ru";
  else {
    var dl = (document.documentElement.lang || "tr").toLowerCase().split("-")[0];
    if (dl === "en" || dl === "ru") dil = dl;
  }

  var TOKEN = {
    girne: "Girne", merkez: "Merkez", liman: "Liman", zeytinlik: "Zeytinlik",
    karakum: "Karakum", nusmar: "Nusmar", karmi: "Karmi", karaoglanoglu: "Karaoğlanoğlu",
    catalkoy: "Çatalköy", bellapais: "Bellapais", esentepe: "Esentepe", karaman: "Karaman",
    karsiyaka: "Karşıyaka", ozankoy: "Ozanköy", edremit: "Edremit", bogaz: "Boğaz",
    tatlisu: "Tatlısu", arapkoy: "Arapköy", dogankoy: "Doğanköy", bahceli: "Bahçeli",
    carsi: "Çarşı", kordonboyu: "Kordonboyu", asagigirne: "Aşağı Girne", yukarigirne: "Yukarı Girne",
    lapta: "Lapta", alsancak: "Alsancak", lefkosa: "Lefkoşa", kumsal: "Kumsal",
    surici: "Suriçi", ortakoy: "Ortaköy", hamitkoy: "Hamitköy", koskluciftlik: "Köşklüçiftlik",
    gonyeli: "Gönyeli", haspolat: "Haspolat", yenisehir: "Yenişehir", marmara: "Marmara",
    kermiya: "Kermiya", demirhan: "Demirhan", kucukkaymakli: "Küçük Kaymaklı", taskinkoy: "Taşkınköy",
    aydemet: "Aydemet", alaykoy: "Alayköy", dereboyu: "Dereboyu", kizilbas: "Kızılbaş",
    magusa: "Mağusa", maras: "Maraş", tuzla: "Tuzla", sakarya: "Sakarya", canakkale: "Çanakkale",
    karakol: "Karakol", yenibogazici: "Yeni Boğaziçi", akdogan: "Akdoğan", kaliland: "Kaliland",
    baykal: "Baykal", dumlupinar: "Dumlupınar", gulseren: "Gülseren", salamisyolu: "Salamis Yolu",
    iskele: "İskele", long: "Long", beach: "Beach", bafra: "Bafra", guzelyurt: "Güzelyurt",
    otele: "Otele", eve: "Eve", gelen: "Gelen", gecelik: "Gecelik", vip: "VIP",
    ogrenci: "Öğrenci", turk: "Türk", rus: "Rus"
  };

  function bolgeAdi(s) {
    var p = s.split("-").filter(Boolean).map(function (x) { return TOKEN[x] || ""; }).filter(Boolean);
    var ad = p.join(" ");
    return ad.length > 2 && ad.length < 40 ? ad : "";
  }

  var parca = yol.split("/").filter(Boolean);
  var aday = "";
  if (parca[0] === "en" || parca[0] === "ru") {
    if (parca[1] === "modeller" && parca[2]) aday = parca[2];
  } else if (parca[0] === "modeller" && parca[1]) {
    aday = parca[1];
  } else if (parca[0] && parca[0].slice(-7) === "-escort") {
    aday = parca[0].slice(0, -7);
  }
  var bolge = aday ? bolgeAdi(aday) : "";

  var METIN = {
    tr: {
      pre: "Merhaba, RedKıbrıs'tan yazıyorum. ",
      mid: " bölgesi için bilgi alabilir miyim?",
      duz: "Merhaba, RedKıbrıs'tan yazıyorum. Bilgi alabilir miyim?",
      ara: "İletişim düğmeleri",
      kapat: "İletişim düğmelerini gizle"
    },
    en: {
      pre: "Hi, writing from RedKıbrıs. ",
      mid: " area — could I get some info?",
      duz: "Hi, writing from RedKıbrıs. Could I get some info?",
      ara: "Contact buttons",
      kapat: "Hide contact buttons"
    },
    ru: {
      pre: "Здравствуйте, пишу с RedKıbrıs. ",
      mid: " — можно узнать подробности?",
      duz: "Здравствуйте, пишу с RedKıbrıs. Можно узнать подробности?",
      ara: "Кнопки связи",
      kapat: "Скрыть кнопки связи"
    }
  };
  var m = METIN[dil];

  var govde = bolge ? m.pre + bolge + m.mid : m.duz;
  var txt = encodeURIComponent(govde);
  var wa = "https://wa.me/905515420755?text=" + txt;
  var tg = "https://t.me/kibrisescortvip?text=" + txt;

  var stil = document.createElement("style");
  stil.textContent = ".sabit-cta{position:fixed;left:0;right:0;bottom:0;z-index:70;display:flex;gap:8px;padding:10px 12px calc(10px + env(safe-area-inset-bottom,0px));background:rgba(11,18,27,.96);border-top:1px solid rgba(216,184,120,.24);backdrop-filter:blur(10px);transform:translateY(115%);transition:transform .22s ease}"
    + ".sabit-cta.on{transform:translateY(0)}"
    + ".sabit-cta a{flex:1 1 0;display:flex;align-items:center;justify-content:center;min-height:46px;border-radius:999px;font:700 15px/1 system-ui,-apple-system,'Segoe UI',sans-serif;text-decoration:none;white-space:nowrap}"
    + ".sabit-cta .sc-wa{background:linear-gradient(#3ae07d,#25d366);color:#05270f}"
    + ".sabit-cta .sc-tg{background:linear-gradient(#4bb8ea,#229ed9);color:#04202e}"
    + ".sabit-cta .sc-kapat{flex:0 0 38px;width:38px;min-height:46px;border:1px solid rgba(216,184,120,.24);border-radius:999px;background:transparent;color:#93a0b4;font:400 19px/1 system-ui,sans-serif;cursor:pointer}"
    + ".sabit-cta a:focus-visible,.sabit-cta .sc-kapat:focus-visible{outline:2px solid #f0d9ae;outline-offset:2px}"
    + "body.sabit-acik{padding-bottom:74px}"
    + "@media(min-width:860px){.sabit-cta{display:none}}"
    + "@media(prefers-reduced-motion:reduce){.sabit-cta{transition:none}}";
  document.head.appendChild(stil);

  var bar = document.createElement("div");
  bar.className = "sabit-cta";
  bar.id = "sabitCta";
  bar.setAttribute("role", "region");
  bar.setAttribute("aria-label", m.ara);

  var a1 = document.createElement("a");
  a1.className = "sc-wa";
  a1.href = wa;
  a1.target = "_blank";
  a1.rel = "noopener";
  a1.setAttribute("data-konum", "sabit");
  a1.setAttribute("data-takip", "WhatsApp · " + (bolge || dil));
  a1.textContent = "WhatsApp";

  var a2 = document.createElement("a");
  a2.className = "sc-tg";
  a2.href = tg;
  a2.target = "_blank";
  a2.rel = "noopener";
  a2.setAttribute("data-konum", "sabit");
  a2.setAttribute("data-takip", "Telegram · " + (bolge || dil));
  a2.textContent = "Telegram";

  var kap = document.createElement("button");
  kap.className = "sc-kapat";
  kap.type = "button";
  kap.setAttribute("aria-label", m.kapat);
  kap.textContent = "×";
  kap.addEventListener("click", function () {
    try { sessionStorage.setItem("rd_sabit_kapali", "1"); } catch (_) {}
    bar.classList.remove("on");
    document.body.classList.remove("sabit-acik");
    setTimeout(function () { if (bar.parentNode) bar.parentNode.removeChild(bar); }, 240);
  });

  bar.appendChild(a1);
  bar.appendChild(a2);
  bar.appendChild(kap);
  document.body.appendChild(bar);

  var alt = document.querySelectorAll("footer.chrome-footer");
  var kapali = false;

  function guncelle() {
    var ac = window.scrollY > 300 && !kapali;
    if (ac !== bar.classList.contains("on")) {
      bar.classList.toggle("on", ac);
      document.body.classList.toggle("sabit-acik", ac);
    }
  }

  if ("IntersectionObserver" in window && alt.length) {
    var io = new IntersectionObserver(function (girisler) {
      kapali = girisler.some(function (g) { return g.isIntersecting; });
      guncelle();
    }, { threshold: 0.35 });
    alt.forEach(function (el) { io.observe(el); });
  }

  var zaman = 0;
  window.addEventListener("scroll", function () {
    var n = Date.now();
    if (n - zaman < 120) return;
    zaman = n;
    guncelle();
  }, { passive: true });
})();
