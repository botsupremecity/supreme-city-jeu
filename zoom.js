// Cliquer sur une image l'ouvre en grand. Flèches ou glissé pour passer à la suivante, Échap ou un clic à côté pour fermer.
(function () {
  var css = document.createElement("style");
  css.textContent = ".zoomable{cursor:zoom-in}" +
    "#zoom{position:fixed;inset:0;width:100vw;height:100vh;max-width:none;max-height:none;margin:0;padding:0;border:0;background:rgba(5,4,10,.93);overflow:hidden}" +
    "#zoom[open]{display:grid;place-items:center;animation:zf .22s ease-out}#zoom::backdrop{background:none}" +
    "#zoom figure{margin:0;display:grid;justify-items:center;gap:14px;animation:zi .3s cubic-bezier(.22,1,.36,1)}" +
    "#zoom img{display:block;max-width:min(92vw,1600px);max-height:82vh;width:auto;height:auto;cursor:default;clip-path:polygon(22px 0,100% 0,100% calc(100% - 22px),calc(100% - 22px) 100%,0 100%,0 22px)}" +
    "#zoom figcaption{font:600 18px/1.3 Rajdhani,'Segoe UI',sans-serif;letter-spacing:.06em;color:#f1f1f6;text-align:center;padding:0 20px}" +
    "#zoom button{position:absolute;width:54px;height:54px;border:0;background:#fbd24e;color:#0b0a12;font:700 26px/1 Rajdhani,'Segoe UI',sans-serif;cursor:pointer;clip-path:polygon(0 0,100% 0,100% 70%,70% 100%,0 100%)}" +
    "#zoom button:hover{background:#fff0b0}#zoom button:focus-visible{outline:3px solid #8ef0ff;outline-offset:-5px}" +
    "#zoom .f{right:20px;top:20px}#zoom .g{left:20px;top:50%;margin-top:-27px}#zoom .d{right:20px;top:50%;margin-top:-27px}#zoom.seule .g,#zoom.seule .d{display:none}" +
    "@media(max-width:760px){#zoom .g,#zoom .d{top:auto;bottom:20px}#zoom img{max-width:96vw;max-height:72vh}}" +
    "@keyframes zf{from{opacity:0}}@keyframes zi{from{transform:scale(.94)}}@media(prefers-reduced-motion:reduce){#zoom,#zoom figure{animation:none!important}}";
  document.head.appendChild(css);
  var z = document.createElement("dialog"); z.id = "zoom"; z.setAttribute("aria-label", "Image en grand");
  z.innerHTML = '<figure><img alt=""><figcaption></figcaption></figure><button class="f" aria-label="Fermer">✕</button><button class="g" aria-label="Image précédente">‹</button><button class="d" aria-label="Image suivante">›</button>';
  document.body.appendChild(z);
  var im = z.querySelector("img"), cap = z.querySelector("figcaption"), liste = [], n = 0, x0 = null;
  function bonne(i) { return !i.closest("a,button,.feuille,.nav,dialog") && (i.naturalWidth || i.width) >= 300; }
  function groupe(i) { return i.closest(".mur,.cards,section,main,body"); }
  function montre(k) {
    n = (k + liste.length) % liste.length; var i = liste[n], c = i.closest("article"), t = c && c.querySelector("h3"), f = i.closest("figure"), l = f && f.querySelector("figcaption");
    im.src = i.getAttribute("data-grand") || i.currentSrc || i.src;
    im.alt = i.alt; cap.textContent = t ? t.textContent : l ? l.textContent : i.alt;
    var fig = z.querySelector("figure"); fig.style.animation = "none"; void fig.offsetWidth; fig.style.animation = "";
  }
  // L'image visée, même sous un voile décoratif ; jamais à travers un lien, un bouton ou un texte.
  function visee(e) {
    var t = e.target; if (!t.closest || t.closest("a,button,.feuille,.nav,dialog")) { return null; }
    if (t.tagName === "IMG") { return bonne(t) ? t : null; }
    return document.elementsFromPoint(e.clientX, e.clientY).filter(function (i) { return i.tagName === "IMG" && t.contains(i) && bonne(i); })[0] || null;
  }
  document.addEventListener("pointermove", function (e) { if (e.target.classList) { e.target.classList.toggle("zoomable", !!visee(e)); } });
  document.addEventListener("click", function (e) {
    var i = visee(e); if (!i) { return; }
    liste = Array.prototype.filter.call(groupe(i).querySelectorAll("img"), bonne); z.classList.toggle("seule", liste.length < 2);
    montre(liste.indexOf(i)); z.showModal();
  });
  z.addEventListener("click", function (e) {
    if (e.target.className === "g") { montre(n - 1); } else if (e.target.className === "d") { montre(n + 1); } else if (e.target !== im) { z.close(); }
  });
  z.addEventListener("keydown", function (e) { if (liste.length > 1 && e.key === "ArrowLeft") { montre(n - 1); } if (liste.length > 1 && e.key === "ArrowRight") { montre(n + 1); } });
  z.addEventListener("pointerdown", function (e) { x0 = e.pointerType === "touch" ? e.clientX : null; });
  z.addEventListener("pointerup", function (e) { if (x0 !== null && liste.length > 1 && Math.abs(e.clientX - x0) > 60) { montre(n + (e.clientX < x0 ? 1 : -1)); } x0 = null; });
})();
