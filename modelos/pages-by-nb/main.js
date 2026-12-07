// Pages by NB · interacciones (sin librerías)
(function () {
  'use strict';
  window.__motionReady = true;
  var root = document.documentElement;
  var reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  var fine = matchMedia('(hover: hover) and (pointer: fine)').matches;
  var $$ = function (s, c) { return Array.prototype.slice.call((c || document).querySelectorAll(s)); };

  // Año del pie
  $$('[data-year]').forEach(function (el) { el.textContent = new Date().getFullYear(); });

  // Barra: se "despega" al bajar
  var top = document.querySelector('[data-top]');
  var onScroll = function () { if (top) top.classList.toggle('is-stuck', scrollY > 30); };
  addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  // Sección actual en el menú
  var links = $$('.top__nav a');
  if ('IntersectionObserver' in window && links.length) {
    var navIo = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (!e.isIntersecting) return;
        links.forEach(function (a) { a.classList.toggle('is-here', a.getAttribute('href') === '#' + e.target.id); });
      });
    }, { rootMargin: '-45% 0px -50% 0px' });
    links.forEach(function (a) { var s = document.querySelector(a.getAttribute('href')); if (s) navIo.observe(s); });
  }

  // Aparición al bajar
  var revealEls = $$('[data-reveal], .steps__wrap');
  if ('IntersectionObserver' in window && root.classList.contains('motion')) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (!e.isIntersecting) return;
        e.target.classList.add('is-in', 'is-drawn');
        io.unobserve(e.target);
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.12 });
    revealEls.forEach(function (el) { io.observe(el); });
  } else {
    revealEls.forEach(function (el) { el.classList.add('is-in', 'is-drawn'); });
  }

  // Palabra que cambia en el título
  var swap = document.querySelector('[data-swap]');
  if (swap && !reduce) {
    var words = [];
    try { words = JSON.parse(swap.getAttribute('data-swap')); } catch (e) {}
    var w = swap.querySelector('[data-swap-word]');
    var i = 0;
    if (words.length > 1) setInterval(function () {
      swap.classList.add('is-out');
      setTimeout(function () {
        i = (i + 1) % words.length;
        swap.classList.remove('is-out');
        swap.classList.add('is-in');
        w.textContent = words[i];
        void w.offsetWidth;
        swap.classList.remove('is-in');
      }, 380);
    }, 2600);
  }

  // Profundidad de la portada: las capturas y stickers siguen al mouse / scroll
  var art = document.querySelector('[data-parallax]');
  if (art && !reduce) {
    var layers = $$('[data-depth]', art);
    var tx = 0, ty = 0, cx = 0, cy = 0, sy = 0;
    if (fine) addEventListener('mousemove', function (e) {
      tx = (e.clientX / innerWidth - 0.5) * 2;
      ty = (e.clientY / innerHeight - 0.5) * 2;
    }, { passive: true });
    (function loop() {
      cx += (tx - cx) * 0.07;
      cy += (ty - cy) * 0.07;
      sy = Math.min(scrollY, 900);
      layers.forEach(function (l) {
        var d = parseFloat(l.getAttribute('data-depth')) || 1;
        l.style.translate = (cx * d * 8).toFixed(2) + 'px ' + (cy * d * 8 - sy * d * 0.06).toFixed(2) + 'px';
      });
      requestAnimationFrame(loop);
    })();
  }

  // Botones con imán (suave, con lerp)
  if (fine && !reduce) {
    $$('[data-magnetic]').forEach(function (b) {
      var x = 0, y = 0, gx = 0, gy = 0, raf = 0;
      var step = function () {
        x += (gx - x) * 0.18; y += (gy - y) * 0.18;
        b.style.transform = 'translate(' + x.toFixed(2) + 'px,' + y.toFixed(2) + 'px)';
        if (Math.abs(gx - x) > 0.05 || Math.abs(gy - y) > 0.05) raf = requestAnimationFrame(step);
        else raf = 0;
      };
      var kick = function () { if (!raf) raf = requestAnimationFrame(step); };
      b.addEventListener('mousemove', function (e) {
        var r = b.getBoundingClientRect();
        gx = (e.clientX - r.left - r.width / 2) * 0.25;
        gy = (e.clientY - r.top - r.height / 2) * 0.35;
        kick();
      });
      b.addEventListener('mouseleave', function () { gx = 0; gy = 0; kick(); });
    });
  }

  // Tarjetas de producto que se inclinan con el mouse
  if (fine && !reduce) {
    $$('[data-tilt]').forEach(function (c) {
      c.addEventListener('mousemove', function (e) {
        var r = c.getBoundingClientRect();
        var px = (e.clientX - r.left) / r.width - 0.5;
        var py = (e.clientY - r.top) / r.height - 0.5;
        c.style.transform = 'perspective(900px) rotateX(' + (-py * 6).toFixed(2) + 'deg) rotateY(' + (px * 8).toFixed(2) + 'deg) translateY(-6px)';
      });
      c.addEventListener('mouseleave', function () { c.style.transform = ''; });
    });
  }

  // "¿Qué necesitás?": resalta el producto recomendado
  var cards = document.querySelector('.cards');
  $$('[data-pick]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var id = btn.getAttribute('data-pick');
      var on = !btn.classList.contains('is-on');
      $$('[data-pick]').forEach(function (b) { b.classList.remove('is-on'); b.setAttribute('aria-pressed', 'false'); });
      $$('[data-product]').forEach(function (c) { c.classList.remove('is-picked'); });
      if (!cards) return;
      cards.classList.toggle('is-picking', on);
      if (!on) return;
      btn.classList.add('is-on');
      btn.setAttribute('aria-pressed', 'true');
      var card = document.querySelector('[data-product="' + id + '"]');
      if (card) {
        void card.offsetWidth;
        card.classList.add('is-picked');
        if (innerWidth < 960) card.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'center' });
      }
    });
  });

  // Carrusel 3D de trabajos: la del medio grande y de frente, las de los
  // costados giradas y atrás. Se mueve con el scroll nativo (dedo, rueda,
  // flechas), así que en el celu se desliza natural.
  var track = document.querySelector('[data-flow-track]');
  var flowCenter = function () {};
  if (track) {
    var slides = function () { return $$('.work', track).filter(function (w) { return !w.classList.contains('is-hidden'); }); };
    var active = null;
    var ticking = false;
    var paint = function () {
      ticking = false;
      var r = track.getBoundingClientRect();
      var mid = r.left + r.width / 2;
      var best = null, bestD = Infinity;
      slides().forEach(function (w) {
        var b = w.getBoundingClientRect();
        var p = (b.left + b.width / 2 - mid) / b.width; // 0 = al centro, ±1 = al lado
        var a = Math.min(Math.abs(p), 3);
        if (Math.abs(p) < bestD) { bestD = Math.abs(p); best = w; }
        if (reduce) { w.style.transform = ''; w.style.opacity = a > 1.6 ? '.55' : '1'; w.style.zIndex = String(10 - Math.round(a)); return; }
        var s = Math.sign(p);
        var pull = -s * Math.min(a, 2.4) * b.width * 0.34; // se meten debajo de la del medio
        var rot = -s * Math.min(a, 1) * 32;
        var sc = 1 - Math.min(a, 2.4) * 0.12;
        w.style.transform = 'translateX(' + pull.toFixed(1) + 'px) rotateY(' + rot.toFixed(1) + 'deg) scale(' + sc.toFixed(3) + ')';
        w.style.zIndex = String(100 - Math.round(a * 10));
        w.style.opacity = a > 2.6 ? String(Math.max(0, 1 - (a - 2.6) * 2.5)) : '1';
      });
      if (best !== active) {
        if (active) active.classList.remove('is-active');
        active = best;
        if (active) active.classList.add('is-active');
      }
    };
    var queue = function () { if (!ticking) { ticking = true; requestAnimationFrame(paint); } };
    var goTo = function (w, smooth) {
      if (!w) return;
      track.scrollTo({ left: w.offsetLeft + w.offsetWidth / 2 - track.clientWidth / 2, behavior: smooth && !reduce ? 'smooth' : 'auto' });
    };
    var step = function (d) { var list = slides(); var i = list.indexOf(active); goTo(list[Math.max(0, Math.min(list.length - 1, i + d))], true); };
    track.addEventListener('scroll', queue, { passive: true });
    addEventListener('resize', queue);
    track.addEventListener('keydown', function (e) {
      if (e.key === 'ArrowRight') { e.preventDefault(); step(1); }
      if (e.key === 'ArrowLeft') { e.preventDefault(); step(-1); }
    });
    var prev = document.querySelector('[data-flow-prev]');
    var next = document.querySelector('[data-flow-next]');
    if (prev) prev.addEventListener('click', function () { step(-1); });
    if (next) next.addEventListener('click', function () { step(1); });
    // Tocar una de costado la trae al medio (y recién ahí se abre)
    $$('[data-open]', track).forEach(function (b) {
      b.addEventListener('click', function (e) {
        var w = b.closest('.work');
        if (w !== active) { e.stopImmediatePropagation(); goTo(w, true); }
      });
    });
    flowCenter = function () { var list = slides(); goTo(list[Math.min(1, list.length - 1)], false); queue(); };
    // Arranca con la segunda al medio, así se ven tarjetas a los dos lados
    requestAnimationFrame(flowCenter);
  }

  // Filtro de trabajos
  $$('[data-filter]').forEach(function (f) {
    f.addEventListener('click', function () {
      var t = f.getAttribute('data-filter');
      $$('[data-filter]').forEach(function (o) { o.classList.toggle('is-on', o === f); o.setAttribute('aria-pressed', String(o === f)); });
      $$('.work').forEach(function (w) {
        var show = t === 'todos' || (' ' + w.getAttribute('data-type') + ' ').indexOf(' ' + t + ' ') > -1;
        w.classList.toggle('is-hidden', !show);
      });
      flowCenter();
      if (track && !reduce) track.animate([{ opacity: 0, transform: 'translateY(16px)' }, { opacity: 1, transform: 'none' }], { duration: 450, easing: 'cubic-bezier(.22,1,.36,1)' });
    });
  });

  // Visor de la web completa
  var viewer = document.querySelector('[data-viewer]');
  var data = [];
  try { data = JSON.parse((document.querySelector('[data-works]') || {}).textContent || '[]'); } catch (e) {}
  if (viewer && viewer.showModal) {
    var img = viewer.querySelector('[data-viewer-img]');
    var name = viewer.querySelector('[data-viewer-name]');
    var visit = viewer.querySelector('[data-viewer-visit]');
    var body = viewer.querySelector('.viewer__body');
    $$('[data-open]').forEach(function (b) {
      b.addEventListener('click', function () {
        var it = data[+b.getAttribute('data-open')];
        if (!it) return;
        img.src = it.web;
        img.alt = 'Página completa de ' + it.name;
        name.textContent = it.name;
        if (it.url) { visit.href = it.url; visit.hidden = false; } else visit.hidden = true;
        body.scrollTop = 0;
        viewer.showModal();
      });
    });
    viewer.querySelector('[data-viewer-close]').addEventListener('click', function () { viewer.close(); });
    viewer.addEventListener('click', function (e) { if (e.target === viewer) viewer.close(); });
  }

  // Confeti en el botón final
  var conf = document.querySelector('[data-confetti]');
  if (conf && !reduce) {
    var colors = ['#2B44FF', '#FFD23F', '#FF8FC7', '#5EE6B0', '#FFB38A', '#ffffff'];
    var burst = function () {
      var r = conf.getBoundingClientRect();
      for (var n = 0; n < 36; n++) {
        var p = document.createElement('i');
        p.className = 'confetti';
        p.style.left = r.left + r.width / 2 + 'px';
        p.style.top = r.top + r.height / 2 + 'px';
        p.style.background = colors[n % colors.length];
        document.body.appendChild(p);
        var a = Math.random() * Math.PI * 2, d = 90 + Math.random() * 160;
        p.animate([
          { transform: 'translate(-50%,-50%) rotate(0)', opacity: 1 },
          { transform: 'translate(' + Math.cos(a) * d + 'px,' + (Math.sin(a) * d - 60) + 'px) rotate(' + (Math.random() * 720) + 'deg)', opacity: 1, offset: 0.7 },
          { transform: 'translate(' + Math.cos(a) * d * 1.1 + 'px,' + (Math.sin(a) * d + 80) + 'px) rotate(' + (Math.random() * 900) + 'deg)', opacity: 0 }
        ], { duration: 1300 + Math.random() * 500, easing: 'cubic-bezier(.2,.7,.3,1)' }).onfinish = (function (el) { return function () { el.remove(); }; })(p);
      }
    };
    conf.addEventListener('mouseenter', burst);
    conf.addEventListener('click', burst);
  }
})();
