/* =====================================================
   AtlasVoyage – script.js (Home page, vanilla JS)
   ===================================================== */
(function () {
  'use strict';

  /* ---------- Config ---------- */
  // Même URL que dans la version React (services/api.ts)
  var API_URL = 'http://localhost:8000/api';

  // Données de secours si l'API n'est pas démarrée
  var FALLBACK_CITIES = [
    { id: 1, name: 'Marrakech', shortDesc: 'La ville rouge, célèbre pour sa médina, la place Jemaa el-Fna et ses souks animés.', image: 'https://images.unsplash.com/photo-1597212618440-806262de4f6b?q=80&w=800' },
    { id: 2, name: 'Fès', shortDesc: "Capitale spirituelle du Maroc, avec la plus grande médina piétonne du monde.", image: 'https://images.unsplash.com/photo-1539020140153-e479b8c22e70?q=80&w=800' },
    { id: 3, name: 'Chefchaouen', shortDesc: 'La perle bleue du Rif, ses ruelles bleues et ses paysages de montagne.', image: 'https://images.unsplash.com/photo-1553603227-2358aabe821e?q=80&w=800' }
  ];

  /* ---------- Helpers ---------- */
  function $(sel, root) { return (root || document).querySelector(sel); }
  function $all(sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); }
  function esc(str) {
    return String(str == null ? '' : str).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
  function icon(id, cls) { return '<svg class="icon ' + (cls || '') + '"><use href="#' + id + '"/></svg>'; }

  /* =====================================================
     1. THÈME (dark / light) – clé localStorage 'moroccoTheme'
     ===================================================== */
  var root = document.documentElement;
  var themeIcon = $('#themeIcon');

  function isDark() { return root.classList.contains('dark'); }

  function renderThemeIcon(animate) {
    var id = isDark() ? '#i-sun' : '#i-moon';
    if (!animate) { themeIcon.querySelector('use').setAttribute('href', id); return; }
    themeIcon.classList.add('swap');
    setTimeout(function () {
      themeIcon.querySelector('use').setAttribute('href', id);
      themeIcon.classList.remove('swap');
    }, 150);
  }

  function setTheme(dark) {
    root.classList.toggle('dark', dark);
    try { localStorage.setItem('moroccoTheme', dark ? 'dark' : 'light'); } catch (e) {}
    renderThemeIcon(true);
  }

  $('#themeToggle').addEventListener('click', function () { setTheme(!isDark()); });
  renderThemeIcon(false);

  /* =====================================================
     2. NAVBAR : scroll, dropdowns, menu mobile
     ===================================================== */
  var navbar = $('#navbar');

  function onScroll() { navbar.classList.toggle('scrolled', window.scrollY > 50); }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  // Dropdowns (Explorer / Planifier) – clic + hover desktop
  var dropdowns = $all('.dropdown');
  function closeDropdowns(except) {
    dropdowns.forEach(function (d) {
      if (d !== except) {
        d.classList.remove('open');
        d.querySelector('.dropdown-toggle').setAttribute('aria-expanded', 'false');
      }
    });
  }
  dropdowns.forEach(function (d) {
    var btn = d.querySelector('.dropdown-toggle');
    btn.addEventListener('click', function (e) {
      e.stopPropagation();
      var open = !d.classList.contains('open');
      closeDropdowns(d);
      d.classList.toggle('open', open);
      btn.setAttribute('aria-expanded', String(open));
    });
    d.addEventListener('mouseenter', function () {
      if (window.matchMedia('(hover: hover)').matches) { closeDropdowns(d); d.classList.add('open'); }
    });
    d.addEventListener('mouseleave', function () {
      if (window.matchMedia('(hover: hover)').matches) d.classList.remove('open');
    });
  });
  document.addEventListener('click', function () { closeDropdowns(null); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') { closeDropdowns(null); setMenu(false); } });

  // Menu burger
  var burger = $('#burger');
  var burgerIcon = $('#burgerIcon use');
  function setMenu(open) {
    navbar.classList.toggle('menu-open', open);
    burgerIcon.setAttribute('href', open ? '#i-x' : '#i-menu');
    burger.setAttribute('aria-label', open ? 'Fermer le menu' : 'Ouvrir le menu');
  }
  burger.addEventListener('click', function () { setMenu(!navbar.classList.contains('menu-open')); });
  $all('.mobile-menu a').forEach(function (a) { a.addEventListener('click', function () { setMenu(false); }); });

  // Recherche : Entrée => cities.html?q=...
  function bindSearch(input) {
    input.addEventListener('keydown', function (e) {
      if (e.key === 'Enter' && input.value.trim()) {
        window.location.href = 'cities.html?q=' + encodeURIComponent(input.value.trim());
      }
    });
  }
  bindSearch($('#searchDesktop'));
  bindSearch($('#searchMobile'));

  /* =====================================================
     3. AUTH (connexion / déconnexion) – clé 'currentUser'
     ===================================================== */
  function getUser() {
    try { return JSON.parse(localStorage.getItem('currentUser')); } catch (e) { return null; }
  }
  function logout() {
    try { localStorage.removeItem('currentUser'); } catch (e) {}
    renderAuth();
  }
  function renderAuth() {
    var user = getUser();
    var d = $('#authDesktop');
    var m = $('#authMobile');

    if (user) {
      var role = user.role === 'admin' ? 'Admin' : 'Utilisateur';
      d.innerHTML =
        '<div class="auth-wrap"><span class="who">' + esc(role) + '</span>' +
        '<button class="auth-btn" id="logoutDesktop">' + icon('i-logout') + '<span class="label">Déconnexion</span></button></div>';
      m.innerHTML =
        '<h4>Compte</h4>' +
        '<div class="m-link" style="cursor:default">' + icon('i-user') + '<span>' + esc(role) + '</span></div>' +
        '<button class="m-link" id="logoutMobile">' + icon('i-logout') + '<span>Déconnexion</span></button>';
      $('#logoutDesktop').addEventListener('click', logout);
      $('#logoutMobile').addEventListener('click', logout);
    } else {
      d.innerHTML = '<a href="login.html" class="auth-btn">' + icon('i-login') + '<span class="label">Connexion</span></a>';
      m.innerHTML = '<h4>Compte</h4><a href="login.html" class="m-link">' + icon('i-login') + '<span>Connexion</span></a>';
    }
  }
  renderAuth();

  /* =====================================================
     4. DESTINATIONS POPULAIRES (API Laravel GET /cities)
     ===================================================== */
  var grid = $('#citiesGrid');
  var loader = $('#citiesLoader');

  function cityCard(city) {
    var name = city.name || city.nom || 'Ville';
    var desc = city.shortDesc || city.description || '';
    var img = city.image || 'https://images.unsplash.com/photo-1489749798305-4fea3ae63d43?q=80&w=800';
    return (
      '<article class="card city-card reveal">' +
        '<a href="city.html?id=' + encodeURIComponent(city.id) + '">' +
          '<div class="city-img">' +
            '<img src="' + esc(img) + '" alt="' + esc(name) + '" loading="lazy" />' +
            '<div class="city-tag">' + icon('i-pin', 'icon-sm') + '<span>' + esc(name) + '</span></div>' +
          '</div>' +
          '<div class="city-body"><h3>' + esc(name) + '</h3><p>' + esc(desc) + '</p></div>' +
        '</a>' +
      '</article>'
    );
  }

  function showCities(cities, note) {
    var popular = cities.slice(0, 3); // 3 villes seulement
    grid.innerHTML = popular.map(cityCard).join('') + (note ? '<p class="api-error">' + esc(note) + '</p>' : '');
    loader.hidden = true;
    grid.hidden = false;
    observeReveals();
  }

  function loadCities() {
    var ctrl = typeof AbortController !== 'undefined' ? new AbortController() : null;
    var timer = ctrl ? setTimeout(function () { ctrl.abort(); }, 6000) : null;

    fetch(API_URL + '/cities', {
      headers: { 'Accept': 'application/json' },
      signal: ctrl ? ctrl.signal : undefined
    })
      .then(function (res) {
        if (!res.ok) throw new Error('HTTP ' + res.status);
        return res.json();
      })
      .then(function (json) {
        var list = (json && json.data) || [];
        if (!Array.isArray(list) || !list.length) throw new Error('Liste vide');
        showCities(list);
      })
      .catch(function (err) {
        console.warn('API /cities indisponible, données de secours utilisées :', err);
        showCities(FALLBACK_CITIES);
      })
      .then(function () { if (timer) clearTimeout(timer); });
  }
  loadCities();

  /* =====================================================
     5. ANIMATIONS AU SCROLL (équivalent whileInView)
     ===================================================== */
  var io = 'IntersectionObserver' in window
    ? new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) { entry.target.classList.add('visible'); io.unobserve(entry.target); }
        });
      }, { threshold: 0.12 })
    : null;

  function observeReveals() {
    $all('.reveal:not(.visible)').forEach(function (el) {
      if (io) io.observe(el); else el.classList.add('visible');
    });
  }
  observeReveals();

  /* ---------- Année du footer ---------- */
  $('#year').textContent = new Date().getFullYear();
})();
