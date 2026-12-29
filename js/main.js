// Portfolio Hafsa Lamtalssi — interactions

// Texte traduit (voir js/i18n.js) ; repli sur le français
function t(key, fr) { return window.T ? window.T(key, fr) : fr; }

// Mode sombre (mémorisé dans le navigateur du visiteur)
(function () {
  var root = document.documentElement;
  var btn = document.querySelector('.theme-btn');
  if (!btn) return;
  function isDark() {
    var t = root.getAttribute('data-theme');
    if (t) return t === 'dark';
    return window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
  }
  function sync() {
    var dark = isDark();
    btn.setAttribute('aria-pressed', dark ? 'true' : 'false');
    btn.setAttribute('aria-label', dark ? t('theme.light', 'Mode clair') : t('theme.dark', 'Mode sombre'));
  }
  btn.addEventListener('click', function () {
    var next = isDark() ? 'light' : 'dark';
    root.setAttribute('data-theme', next);
    try { localStorage.setItem('theme', next); } catch (e) {}
    sync();
  });
  document.addEventListener('langchange', sync);
  sync();
})();

// Menu mobile
(function () {
  var btn = document.querySelector('.menu-btn');
  var nav = document.getElementById('menu');
  if (!btn || !nav) return;
  function setOpen(open) {
    nav.classList.toggle('open', open);
    btn.setAttribute('aria-expanded', open ? 'true' : 'false');
  }
  btn.addEventListener('click', function () { setOpen(btn.getAttribute('aria-expanded') !== 'true'); });
  nav.addEventListener('click', function (e) { if (e.target.closest('a')) setOpen(false); });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && btn.getAttribute('aria-expanded') === 'true') { setOpen(false); btn.focus(); }
  });
})();

// Copier l'adresse e-mail
(function () {
  document.querySelectorAll('.copy').forEach(function (b) {
    b.addEventListener('click', function () {
      var text = b.getAttribute('data-copy');
      function done() { b.textContent = t('copied', 'Copié'); setTimeout(function () { b.textContent = t('copy', 'Copier'); }, 1800); }
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).then(done, function () { selectEmail(); });
      } else { selectEmail(); }
    });
  });
  function selectEmail() {
    var el = document.getElementById('email');
    var r = document.createRange(); r.selectNodeContents(el);
    var s = window.getSelection(); s.removeAllRanges(); s.addRange(r);
  }
})();

// Formulaire de contact : envoi vers Formspree sans recharger la page
(function () {
  var form = document.querySelector('.contact-form');
  if (!form) return;
  var status = form.querySelector('.form-status');
  var submit = form.querySelector('button[type="submit"]');

  function say(msg, ok) {
    status.textContent = msg;
    status.className = 'form-status ' + (ok ? 'ok' : 'err');
  }

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    var nom = form.nom.value.trim(), email = form.email.value.trim(), message = form.message.value.trim();
    if (!nom || !email || !message) return say(t('msg.fill', 'Merci de remplir le nom, l\'e-mail et le message.'), false);
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return say(t('msg.email', 'L\'adresse e-mail ne semble pas valide.'), false);
    if (!form.consentement.checked) return say(t('msg.consent', 'Merci de cocher la case de consentement.'), false);
    if (form.action.indexOf('VOTRE-ID') !== -1) return say(t('msg.off', 'Le formulaire n\'est pas encore activé.'), false);

    submit.disabled = true;
    say(t('msg.sending', 'Envoi en cours…'), true);
    fetch(form.action, { method: 'POST', body: new FormData(form), headers: { 'Accept': 'application/json' } })
      .then(function (r) { return r.json().catch(function () { return { ok: false }; }); })
      .then(function (data) {
        if (data.ok) {
          form.reset();
          say(t('msg.ok', 'Merci, votre message a bien été envoyé.'), true);
        } else {
          say(t('msg.fail', 'Le message n\'a pas pu être envoyé.'), false);
        }
      })
      .catch(function () {
        say(t('msg.fail', 'Le message n\'a pas pu être envoyé.'), false);
      })
      .then(function () { submit.disabled = false; });
  });
})();

var calme = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

// Ouverture animée : retire l'écran H.L. à la fin (ou au clic)
(function () {
  var root = document.documentElement;
  if (!root.classList.contains('intro-on')) return;
  var intro = document.querySelector('.intro');
  function fin() {
    if (!root.classList.contains('intro-on')) return;
    try { sessionStorage.setItem('intro-vue', '1'); } catch (e) {}
    intro.style.display = 'none';
    root.classList.add('intro-done'); // garde les délais de l'entrée de l'accueil
    root.classList.remove('intro-on');
  }
  intro.addEventListener('animationend', function (e) { if (e.animationName === 'intro-out') fin(); });
  intro.addEventListener('click', function () { root.classList.add('intro-skip'); fin(); });
  setTimeout(fin, 3200); // sécurité
})();

// En-tête transparent sur la photo d'accueil, plein dès qu'on défile
(function () {
  var head = document.querySelector('header.site');
  function sync() { head.classList.toggle('top', window.scrollY < 24); }
  window.addEventListener('scroll', sync, { passive: true });
  sync();
})();

// Éventail d'Abanico Law : les lames s'ouvrent quand la carte arrive à l'écran
(function () {
  var fan = document.querySelector('.fan');
  if (!fan || calme || !('IntersectionObserver' in window)) return;
  fan.classList.add('closed');
  var io = new IntersectionObserver(function (e) {
    if (e[0].isIntersecting) { fan.classList.remove('closed'); io.disconnect(); }
  }, { threshold: 0.5 });
  io.observe(fan);
})();

// Randonnée : boutons ← → et compteur du carnet de route
(function () {
  var strip = document.querySelector('.hike-strip');
  if (!strip) return;
  var items = strip.querySelectorAll('.hike');
  var prev = document.querySelector('.hike-prev'), next = document.querySelector('.hike-next');
  var count = document.querySelector('.hike-count');
  var total = items.length;
  function current() {
    var left = strip.scrollLeft, best = 0, d = Infinity;
    items.forEach(function (it, i) {
      var dd = Math.abs(it.offsetLeft - strip.offsetLeft - left);
      if (dd < d) { d = dd; best = i; }
    });
    return best;
  }
  function sync() {
    var i = current();
    var end = strip.scrollLeft + strip.clientWidth >= strip.scrollWidth - 4;
    if (end) i = total - 1;
    if (count) count.textContent = (i + 1) + ' / ' + total;
    if (prev) prev.disabled = strip.scrollLeft <= 4;
    if (next) next.disabled = end;
  }
  function go(dir) {
    var i = Math.max(0, Math.min(total - 1, current() + dir));
    var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    strip.scrollTo({ left: items[i].offsetLeft - strip.offsetLeft, behavior: reduce ? 'auto' : 'smooth' });
  }
  if (prev) prev.addEventListener('click', function () { go(-1); });
  if (next) next.addEventListener('click', function () { go(1); });
  strip.addEventListener('scroll', function () { window.requestAnimationFrame(sync); }, { passive: true });
  window.addEventListener('resize', sync);
  sync();
})();

// Un mot pour les recruteurs qui ouvrent la console du navigateur
try {
  console.log('%cH.L.', 'font:700 32px sans-serif;color:#6b1e23');
  console.log('Vous inspectez le code ? C\'est bon signe.\nJe cherche un stage en développement web : hafsalamtalssi294@gmail.com');
} catch (e) {}
