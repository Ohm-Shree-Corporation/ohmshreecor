/* Ohm Shree Corporation: animated gin, part picker, catalogue filter. No dependencies. */
(function () {
  "use strict";
  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };

  /* ---------- Part picker ---------- */
  var dataEl = document.getElementById("parts-data");
  var parts = dataEl ? JSON.parse(dataEl.textContent) : {};
  var card = $("#part-pick");

  function pick(slug, focusCard) {
    var p = parts[slug];
    if (!p || !card) return;
    $("img", card).src = p.img;
    $("img", card).alt = p.name;
    $("h3", card).textContent = p.name;
    $("p", card).textContent = p.use;
    $("a", card).href = p.wa;
    $("a", card).setAttribute("aria-label", "Get price for " + p.name + " on WhatsApp");
    card.removeAttribute("data-anim"); void card.offsetWidth; card.setAttribute("data-anim", "");
    $$("[data-part]").forEach(function (el) {
      el.setAttribute("aria-pressed", el.getAttribute("data-part") === slug ? "true" : "false");
    });
    if (focusCard) $("a", card).focus({ preventScroll: true });
  }
  $$("[data-part]").forEach(function (el) {
    el.addEventListener("click", function () { pick(el.getAttribute("data-part")); });
    if (el.tagName.toLowerCase() === "g") {
      el.addEventListener("keydown", function (e) {
        if (e.key === "Enter" || e.key === " ") { e.preventDefault(); pick(el.getAttribute("data-part")); }
      });
    }
  });

  /* ---------- Animated gin ---------- */
  var svg = $("#gin");
  if (svg) {
    var NS = "http://www.w3.org/2000/svg";
    var rL = $("#rollerL"), rR = $("#rollerR"), gB = $("#gearBig"), gS = $("#gearSmall");
    var beater = $("#beater"), rod = $("#rod"), pin = $("#eccPin");
    var ECC = { x: 545, y: 460, e: 15 }, ARM_END = { x: 545, y: 124 };

    var seeds = [], puffs = [];
    var seedLayer = $("#seeds"), puffLayer = $("#puffs");
    for (var i = 0; i < 7; i++) {
      var s = document.createElementNS(NS, "ellipse");
      s.setAttribute("class", "seed"); s.setAttribute("rx", "4.5"); s.setAttribute("ry", "3");
      seedLayer.appendChild(s);
      seeds.push({ el: s, phase: i / 7, dx: (i % 3 - 1) * 9 });
    }
    for (var j = 0; j < 5; j++) {
      var g = document.createElementNS(NS, "g");
      g.setAttribute("class", "puff");
      [[0, 0, 9], [8, -4, 7], [-7, -3, 6], [3, 6, 6]].forEach(function (c) {
        var ci = document.createElementNS(NS, "circle");
        ci.setAttribute("cx", c[0]); ci.setAttribute("cy", c[1]); ci.setAttribute("r", c[2]);
        g.appendChild(ci);
      });
      puffLayer.appendChild(g);
      puffs.push({ el: g, phase: j / 5, dx: (j % 2 ? 1 : -1) * (6 + j * 2) });
    }

    function frame(t) {
      var sec = t / 1000;
      var a = sec * 55;
      rL.setAttribute("transform", "rotate(" + a + " 205 240)");
      rR.setAttribute("transform", "rotate(" + -a + " 395 240)");
      gB.setAttribute("transform", "rotate(" + sec * 40 + " 120 455)");
      gS.setAttribute("transform", "rotate(" + -sec * 80 + " 205 487)");
      var th = sec * Math.PI * 2 * 0.9;
      var px = ECC.x + ECC.e * Math.cos(th), py = ECC.y + ECC.e * Math.sin(th);
      pin.setAttribute("cx", px.toFixed(1)); pin.setAttribute("cy", py.toFixed(1));
      var dy = ECC.e * 0.8 * Math.sin(th);
      beater.setAttribute("transform", "translate(0 " + dy.toFixed(2) + ")");
      rod.setAttribute("x1", ARM_END.x); rod.setAttribute("y1", (ARM_END.y + dy).toFixed(1));
      rod.setAttribute("x2", px.toFixed(1)); rod.setAttribute("y2", py.toFixed(1));

      seeds.forEach(function (s) {
        var k = (sec * 0.55 + s.phase) % 1;
        var y = 250 + k * k * 270;
        s.el.setAttribute("cx", (300 + s.dx * k).toFixed(1));
        s.el.setAttribute("cy", y.toFixed(1));
        s.el.setAttribute("transform", "rotate(" + (k * 260) + " " + (300 + s.dx * k).toFixed(1) + " " + y.toFixed(1) + ")");
        s.el.style.opacity = k > 0.9 ? (1 - k) * 10 : 1;
      });
      puffs.forEach(function (p) {
        var k = (sec * 0.35 + p.phase) % 1;
        var x = 300 + p.dx * (1 - k), y = 40 + k * 95, sc = 1 - k * 0.55;
        p.el.setAttribute("transform", "translate(" + x.toFixed(1) + " " + y.toFixed(1) + ") scale(" + sc.toFixed(2) + ")");
        p.el.style.opacity = k < 0.1 ? k * 10 : (k > 0.8 ? (1 - k) * 5 : 1);
      });
    }

    var running = false, raf = 0, t0 = performance.now(), offset = 0;
    function loop(now) { frame(now - t0 + offset); raf = requestAnimationFrame(loop); }
    function start() { if (!running && !reduce) { running = true; t0 = performance.now(); raf = requestAnimationFrame(loop); } }
    function stop() { if (running) { running = false; cancelAnimationFrame(raf); offset += performance.now() - t0; } }

    frame(1200);
    if (!reduce) {
      if ("IntersectionObserver" in window) {
        new IntersectionObserver(function (en) { en[0].isIntersecting ? start() : stop(); }, { threshold: 0.05 }).observe(svg);
      } else { start(); }
      document.addEventListener("visibilitychange", function () { document.hidden ? stop() : start(); });
    }
  }

  /* ---------- Catalogue filter ---------- */
  var chips = $$(".filters button");
  chips.forEach(function (b) {
    b.addEventListener("click", function () {
      var f = b.getAttribute("data-filter");
      chips.forEach(function (c) { c.setAttribute("aria-pressed", c === b ? "true" : "false"); });
      $$(".shelf .tag").forEach(function (t) { t.hidden = f !== "all" && t.getAttribute("data-group") !== f; });
    });
  });
})();
