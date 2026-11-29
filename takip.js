(function () {
  "use strict";
  if (window.__t) return; window.__t = 1;

  var yol = location.pathname;
  if (/^\/(can|panel|pages\/can)(\/|\.|$)/i.test(yol)) return;

  var son = 0;

  function yakin(a, secici) {
    return a && a.closest ? a.closest(secici) : null;
  }

  function taban() {
    return location.href || ((location.origin || "") + (location.pathname || "/"));
  }

  function konum(a) {
    var ex = a.getAttribute("data-konum");
    if (ex) return ex.trim().replace(/\s+/g, " ").slice(0, 24);
    if (yakin(a, "#sabitCta, .sabit-cta")) return "sabit";
    if (yakin(a, ".acts")) return "aksiyon";
    if (yakin(a, ".tarife")) return "tarife";
    if (yakin(a, ".mgrid")) return "kart";
    if (yakin(a, ".crumb")) return "kirinti";
    if (yakin(a, ".lang")) return "dil";
    if (yakin(a, "footer")) return "alt";
    if (yakin(a, "header")) return "ust";
    return "govde";
  }

  function kanal(a) {
    var h = a.getAttribute("href") || "";
    if (h.indexOf("wa.me") > -1 || h.indexOf("whatsapp") > -1) return "whatsapp";
    if (h.indexOf("t.me") > -1) return "telegram";
    if (h.indexOf("tel:") > -1) return "telefon";
    if (yakin(a, ".lang")) return "dil";
    if (!h || h.charAt(0) === "#") return "diger";
    if (h.charAt(0) === "/") return "ic";
    try {
      var t = taban();
      if (!t) return "diger";
      if (new URL(h, t).origin === location.origin) return "ic";
    } catch (_) {}
    return "diger";
  }

  function yolAdi(h) {
    try {
      var t = taban();
      if (t) return new URL(h, t).pathname;
    } catch (_) {}
    return h.split(/[?#]/)[0];
  }

  function etiket(a) {
    var metin = (a.getAttribute("data-takip") || a.textContent || "").trim().replace(/\s+/g, " ").slice(0, 48);
    var k = kanal(a);
    var yer = konum(a);
    if (k === "ic") return "iç link: " + yolAdi(a.getAttribute("href") || "");
    if (k === "dil") return "dil: " + metin + " · " + yer;
    if (k === "diger") return metin || "bağlantı";
    return k + ": " + yer + " · " + metin;
  }

  function gonder(v) {
    var s = JSON.stringify(v);
    if (navigator.sendBeacon && navigator.sendBeacon("/api/takip", new Blob([s], { type: "application/json" }))) return;
    fetch("/api/takip", { method: "POST", headers: { "Content-Type": "application/json" }, body: s, keepalive: true }).catch(function () {});
  }

  document.addEventListener("click", function (e) {
    var a = e.target.closest("a,button");
    if (!a) return;
    var now = Date.now();
    if (now - son < 400) return;
    son = now;
    gonder({ yol: location.pathname, tur: "click", etiket: etiket(a) });
  }, true);

  var gecti = {}, zaman = 0;
  window.addEventListener("scroll", function () {
    var now = Date.now();
    if (now - zaman < 250) return;
    zaman = now;
    var h = document.documentElement.scrollHeight - window.innerHeight;
    if (h < 200) return;
    var oran = Math.min(100, Math.round((window.scrollY / h) * 100));
    [25, 50, 75, 100].forEach(function (p) {
      if (oran >= p && !gecti[p]) { gecti[p] = 1; gonder({ yol: location.pathname, tur: "scroll", etiket: "kaydirma: " + p }); }
    });
  }, { passive: true });

  if (window.matchMedia && window.matchMedia("(max-width: 859px)").matches && !document.querySelector("script[data-sabit]") && !document.getElementById("sabitCta")) {
    var kendi = document.currentScript || document.querySelector('script[src*="takip.js"]');
    var v = "1";
    try {
      var sp = kendi && new URL(kendi.src, location.href).searchParams.get("v");
      if (sp) v = sp;
    } catch (_) {}
    var s = document.createElement("script");
    s.src = "/sabit.js?v=" + v;
    s.defer = true;
    s.setAttribute("data-sabit", "1");
    document.head.appendChild(s);
  }
})();
