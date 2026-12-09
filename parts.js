
(function () {
  "use strict";
  if (window.P && window.P._v) return;
  var P = window.P = { _v: 1 };
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };

  
  function qa(btn) {
    var a = btn.nextElementSibling;
    while (a && !(a.classList.contains("k-acc-a") || a.classList.contains("say"))) a = a.nextElementSibling;
    return a;
  }
  function setOpen(btn, on) {
    var a = qa(btn); if (!a) return;
    btn.setAttribute("aria-expanded", on ? "true" : "false");
    if (on) a.removeAttribute("hidden"); else a.setAttribute("hidden", "");
  }
  P.acc = function (scope) {
    if (scope._pa) return; scope._pa = 1;
    scope.addEventListener("click", function (e) {
      var btn = e.target.closest(".k-acc-q, .what"); if (!btn || !scope.contains(btn)) return;
      var willOpen = btn.getAttribute("aria-expanded") !== "true";
      $$(".k-acc-q[aria-expanded='true'], .what[aria-expanded='true']", scope).forEach(function (o) { if (o !== btn) setOpen(o, false); });
      setOpen(btn, willOpen);
    });
    $$(".k-acc-q, .what", scope).forEach(function (b, i, all) {            
      if (b.getAttribute("aria-expanded") === "true" && all.some(function (o, j) { return j < i && o.getAttribute("aria-expanded") === "true"; })) setOpen(b, false);
    });
  };

  
  P.car = function (car) {
    if (car._pc) return; car._pc = 1;
    var tr = $(".k-car-track", car); if (!tr) return;
    var slides = Array.prototype.slice.call(tr.children);
    if (slides.length < 2) return;
    var dots = document.createElement("div"); dots.className = "k-car-dots";
    slides.forEach(function (s, i) {
      var b = document.createElement("button"); b.type = "button"; b.setAttribute("aria-label", "Go to " + (i + 1) + " of " + slides.length);
      b.onclick = function () { go(i); }; dots.appendChild(b);
    });
    car.appendChild(dots);
    [-1, 1].forEach(function (d) {
      var b = document.createElement("button"); b.type = "button"; b.className = "k-car-btn"; b.dataset.dir = d;
      b.setAttribute("aria-label", d < 0 ? "Previous" : "Next"); b.textContent = d < 0 ? "‹" : "›";
      b.onclick = function () { go(cur() + d); }; car.appendChild(b);
    });
    function cur() {
      var mid = tr.scrollLeft + tr.clientWidth / 2, best = 0, bd = 1e9;
      slides.forEach(function (s, i) { var c = s.offsetLeft - tr.offsetLeft + s.offsetWidth / 2, d = Math.abs(c - mid); if (d < bd) { bd = d; best = i; } });
      return best;
    }
    function go(i) {
      i = Math.max(0, Math.min(slides.length - 1, i)); var s = slides[i];
      var left = s.offsetLeft - tr.offsetLeft - (tr.clientWidth - s.offsetWidth) / 2;
      var calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      tr.scrollTo({ left: left, behavior: calm ? "auto" : "smooth" });
    }
    function sync() {
      var c = cur(); $$("button", dots).forEach(function (b, i) { b.setAttribute("aria-current", i === c ? "true" : "false"); });
      var p = $(".k-car-btn[data-dir='-1']", car), n = $(".k-car-btn[data-dir='1']", car);
      if (p) p.disabled = tr.scrollLeft < 4; if (n) n.disabled = tr.scrollLeft + tr.clientWidth > tr.scrollWidth - 4;
    }
    var raf; tr.addEventListener("scroll", function () { cancelAnimationFrame(raf); raf = requestAnimationFrame(sync); }, { passive: true });
    window.addEventListener("resize", sync); sync();
    car._go = go;
  };

  
  P.vid = function (m) {
    if (m._pv) return; m._pv = 1;
    var v = $("video", m), b = $(".k-play", m); if (!v || !b) return;
    function load() { if (!v.src && v.dataset.src) v.src = v.dataset.src; }
    function toggle() {
      if (v.paused) {
        $$(".k-media video").forEach(function (o) { if (o !== v) o.pause(); });
        load(); var pr = v.play(); if (pr && pr.catch) pr.catch(function () {});
      } else v.pause();
    }
    b.addEventListener("click", function (e) { e.stopPropagation(); toggle(); });
    v.addEventListener("click", toggle);
    v.addEventListener("play", function () { m.classList.add("k-playing"); v.controls = true; });
    v.addEventListener("pause", function () { m.classList.remove("k-playing"); v.controls = false; });
    v.addEventListener("ended", function () { m.classList.remove("k-playing"); v.controls = false; });
  };

  P.init = function (root) {
    root = root || document;
    $$("[data-k-acc]", root).forEach(P.acc);
    $$(".k-car", root).forEach(P.car);
    $$(".k-media", root).forEach(P.vid);
  };
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", function () { P.init(); }); else P.init();
  window.addEventListener("load", function () { P.init(); });
})();
