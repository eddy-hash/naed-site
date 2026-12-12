/* NAED Softwares — main.js */
(function () {
  'use strict';

  /* ---- Scroll reveal with stagger (120ms, one after one) ---- */
  var items = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        var el = entry.target;
        var siblings = el.parentElement ? Array.prototype.filter.call(el.parentElement.children, function (c) {
          return c.classList.contains('reveal');
        }) : [el];
        var idx = Math.max(0, siblings.indexOf(el));
        el.style.transitionDelay = (idx * 120) + 'ms';
        el.classList.add('visible');
        io.unobserve(el);
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
    items.forEach(function (el) { io.observe(el); });
  } else {
    items.forEach(function (el) { el.classList.add('visible'); });
  }

  /* ---- Bottom nav active state (home page only) ---- */
  var navLinks = document.querySelectorAll('.bottom-nav a[data-target]');
  if (navLinks.length && 'IntersectionObserver' in window) {
    var map = {};
    navLinks.forEach(function (a) { map[a.getAttribute('data-target')] = a; });
    var spy = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        navLinks.forEach(function (a) { a.classList.remove('active'); });
        var link = map[entry.target.id];
        if (link) link.classList.add('active');
      });
    }, { threshold: 0.35 });
    Object.keys(map).forEach(function (id) {
      var sec = document.getElementById(id);
      if (sec) spy.observe(sec);
    });
  }
})();

/* ---------- Hero animations ---------- */
(function () {
  'use strict';
  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* Split headline into animated words */
  var h1 = document.querySelector('.hero h1');
  if (h1 && !reduce) {
    var i = 0;
    var wrapWords = function (node) {
      Array.prototype.slice.call(node.childNodes).forEach(function (child) {
        if (child.nodeType === 3) {
          var frag = document.createDocumentFragment();
          child.textContent.split(/(\s+)/).forEach(function (part) {
            if (!part) return;
            if (/^\s+$/.test(part)) { frag.appendChild(document.createTextNode(' ')); return; }
            var w = document.createElement('span');
            w.className = 'word';
            w.style.setProperty('--i', i++);
            w.textContent = part;
            frag.appendChild(w);
          });
          node.replaceChild(frag, child);
        } else if (child.nodeType === 1) {
          child.classList.add('grad');
          wrapWords(child);
        }
      });
    };
    wrapWords(h1);
  }

  /* Typing effect */
  var el = document.getElementById('typed');
  if (el) {
    var words = ['marketplaces', 'POS systems', 'cargo dashboards', 'loan systems', 'mobile apps'];
    if (reduce) { el.textContent = words[0]; }
    else {
      var w = 0, c = 0, del = false;
      (function tick() {
        var word = words[w];
        el.textContent = word.slice(0, c);
        var delay = del ? 45 : 95;
        if (!del && c === word.length) { del = true; delay = 1400; }
        else if (del && c === 0) { del = false; w = (w + 1) % words.length; delay = 350; }
        else { c += del ? -1 : 1; }
        setTimeout(tick, delay);
      })();
    }
  }

  /* Scroll progress bar */
  var bar = document.querySelector('.scroll-progress');
  if (bar) {
    var onScroll = function () {
      var max = document.documentElement.scrollHeight - window.innerHeight;
      bar.style.transform = 'scaleX(' + (max > 0 ? Math.min(1, window.scrollY / max) : 0) + ')';
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
  }
})();
