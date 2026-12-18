// Tolga Oto Kurtarma — küçük, bağımlılıksız davranışlar.
// 1) Açık/kapalı durumu gerçek saate göre (7/24 olduğu için her zaman açık, yine de tarih hesaplanır).
// 2) Alt bilgi yılı.
// 3) Mobil çağrı çubuğu iletişim bölümünde görünürken gizlenir.

(function () {
  "use strict";

  var statusEl = document.querySelector(".status");
  if (statusEl) {
    var now = new Date();
    var label = statusEl.lastChild;
    var text = "Şu an açık · 7 gün 24 saat";
    if (now.getHours() >= 0) {
      // Hizmet kesintisiz; saat farkı yalnızca gece/gündüz ifadesini değiştirir.
      var night = now.getHours() < 6 || now.getHours() >= 21;
      text = night ? "Şu an açık · gece vardiyası" : "Şu an açık · 7 gün 24 saat";
    }
    if (label && label.nodeType === 3) {
      label.nodeValue = text;
    }
  }

  var year = document.getElementById("year");
  if (year) year.textContent = String(new Date().getFullYear());

  var bar = document.querySelector(".callbar");
  var contact = document.getElementById("iletisim");
  if (bar && contact && "IntersectionObserver" in window) {
    var io = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          bar.style.visibility = entry.isIntersecting ? "hidden" : "visible";
        });
      },
      { threshold: 0.35 }
    );
    io.observe(contact);
  }
})();
