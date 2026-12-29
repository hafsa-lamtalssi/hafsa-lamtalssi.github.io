// Portfolio Hafsa Lamtalssi — traductions FR / EN / NL
// Le français est écrit directement dans index.html.
// Pour modifier un texte anglais ou néerlandais : changer la ligne qui a la même clé
// que l'attribut data-i18n de l'élément dans index.html.
(function () {
  var EMAIL = 'hafsalamtalssi294@gmail.com';

  var DICT = {
    // Textes qui ne sont pas dans la page (titre, messages du formulaire…)
    fr: {
      'meta.title': 'Hafsa Lamtalssi — Développeuse Web à Bruxelles',
      'meta.desc': 'Portfolio de Hafsa Lamtalssi, développeuse web junior à Bruxelles : React, TypeScript, PHP, Node.js. À la recherche d\'un stage en développement web.',
      'copy': 'Copier', 'copied': 'Copié',
      'theme.dark': 'Mode sombre', 'theme.light': 'Mode clair',
      'msg.fill': 'Merci de remplir le nom, l\'e-mail et le message.',
      'msg.email': 'L\'adresse e-mail ne semble pas valide.',
      'msg.consent': 'Merci de cocher la case de consentement.',
      'msg.off': 'Le formulaire n\'est pas encore activé. Écrivez-moi directement à ' + EMAIL + '.',
      'msg.sending': 'Envoi en cours…',
      'msg.ok': 'Merci, votre message a bien été envoyé. Je vous réponds au plus vite.',
      'msg.fail': 'Le message n\'a pas pu être envoyé. Écrivez-moi directement à ' + EMAIL + '.'
    },

    en: {
      'hero.role': 'Web developer in Brussels',
      'hero.p1': 'You imagine it.', 'hero.p2': 'I code it.',
      'o.code': 'Code you can rely on',
      'o.code.p': 'I take a mock-up and turn it into a real website, front end and back end, with care for readability and accessibility.',
      'o.eye': 'An eye for detail',
      'o.eye.p': 'I code polished interfaces that stay true to the mock-up and are pleasant to use. I can also work straight from designers\' files.',
      'o.people': 'Good with people',
      'o.people.p': 'I\'ve been working since I was 16. Sales, reception, IT support: I know how to listen, stay organised and help out a colleague.',
      'sk.back': 'PHP, Node.js, SQL / MySQL, REST APIs',
      'sk.design': 'Photoshop, Illustrator, typography, UI/UX',
      'path.edu': 'Education',
      'g2b': 'Screenshot of the Maison Oud website: perfume gallery',
      'g4b': 'Screenshot of the Hajar & Anas website: flower catalogue with filters',
      'cap.g2b': 'Gallery',
      'cap.g4b': 'Catalogue',
      'meta.title': 'Hafsa Lamtalssi — Web Developer in Brussels',
      'meta.desc': 'Portfolio of Hafsa Lamtalssi, junior web developer in Brussels: React, TypeScript, PHP, Node.js. Looking for a web development internship.',
      'skip': 'Skip to content',
      'aria.top': 'Hafsa Lamtalssi, back to top',
      'aria.nav': 'Main navigation',
      'aria.lang': 'Language',
      'nav.about': 'About', 'nav.skills': 'Skills', 'nav.projects': 'Projects', 'nav.path': 'Background', 'nav.contact': 'Contact',
      'tagline': 'Looking for a web development internship.',
      'btn.contact': 'Contact me',
      'btn.cv': 'Download my CV (PDF, in French)',
      'alt.cover': 'Hafsa Lamtalssi in profile on a terrace at nightfall',
      't.about': 'About me',
      'f.age': 'Age', 'f.city': 'City', 'f.status': 'Status',
      'v.age': '22 years old', 'v.city': 'Brussels', 'v.status': 'Final year of web dev', 'f.lang': 'Languages', 'v.lang': 'French, Arabic; English and Dutch (basics)',
      'about.p1': 'I\'m 22, I live in Brussels and I\'m finishing my final year of web development. Before that, I did two years of graphic design: that\'s where I learned to lay out a page, pick a typeface and stick to a grid.',
      'about.p2': 'I\'ve been working since I was 16: sales assistant for two years at Sports Direct, receptionist at AZ Rental, then IT support at ONE. That\'s where I learned to welcome people, stay organised and help colleagues when their computer acts up.',
      'about.p3': 'What I enjoy most now is taking a mock-up and turning it into a real website that works just as well on a phone as on a big screen. <strong>I\'m looking for an internship or a first job in web development.</strong>',
      'alt.spread': 'Hafsa Lamtalssi in profile, city lights in the distance',
      'quote': '“Code first, with a designer\'s eye.”',
      't.skills': 'What I bring to a team',
      'sk.tools': 'Tools',
      't.projects': 'Projects',
      'tag.client': 'Real client',
      'p.abanico': 'Showcase website for Abanico Law, a family-law practice in Brussels. Designed and built on my own for a real client: a single responsive page with a fan concept to present the firm\'s four approaches.',
      'tag.school': 'School project',
      'p1': 'Three-page showcase website for an oud perfume house: scent gallery, presentation video, clickable image map, fragrance pyramid table and an order form validated in JavaScript. Improved after the course: responsive layout, more readable text and better accessibility.',
      'p.hajar': 'Three-page florist website with a bouquet builder: flower selection, stem counters, live price calculation, catalogue filters and the bouquet passed on to the order form. Improved after the course: responsive, more readable and more accessible.',
      'tag.wip': 'In progress', 'p.soon': 'coming soon', 'p3': 'Showcase website and booking system for a Brussels restaurant.',
      'p.pause': 'A small guide to specialty coffee shops in Brussels: a map, filters by neighbourhood and mood, and a moka pot that animates as you scroll. My first React project.',
      'p.site': 'View site ↗',
      'g1': 'Screenshot of the Maison Oud website: home page', 'cap.g1': 'Home',
      'g2': 'Screenshot of the Maison Oud website: perfume gallery',
      'g3': 'Screenshot of the Maison Oud website: order form', 'cap.g3': 'Order form',
      'g4': 'Screenshot of the Hajar & Anas website: flower catalogue with filters',
      'g5': 'Screenshot of the Hajar & Anas website: build your bouquet', 'cap.g5': 'Build your bouquet',
      'g6': 'Screenshot of the Pause website: home page with the moka pot',
      't.hike': 'Off screen',
      'hike.p1': 'When I\'m not coding, I walk. A trail, a light backpack, and I often stop to take a photo.',
      'hike.p2': 'These photos are from Durbuy, in the Ardennes: a night in a tipi by the Ourthe river.',
      'hike.prev': 'Previous photo', 'hike.next': 'Next photo', 'hike.region': 'Hiking photos',
      // hike:start
      'hk.d1.p': 'The camp at sunset', 'hk.d1.m': 'Durbuy, Ardennes', 'hk.d1.a': 'White tipis under a pink sunset sky, string lights above the camp',
      'hk.d2.p': 'The Ourthe at dusk', 'hk.d2.m': 'Durbuy, Ardennes', 'hk.d2.a': 'The Ourthe river flowing below wooded hills, pink evening sky',
      'hk.d3.p': 'The way back', 'hk.d3.m': 'Durbuy, Ardennes', 'hk.d3.a': 'A path climbing between trees under an evening sky',
      'hk.d4.p': 'The tipis at nightfall', 'hk.d4.m': 'Durbuy, Ardennes', 'hk.d4.a': 'Tipis lit from inside as night falls',
      'hk.t.k': 'Next stop', 'hk.t.t': 'The Calanques', 'hk.t.s': 'Marseille, in the works', 'hk.t.p': 'The Calanques trail', 'hk.t.m': 'Coming up',
      // hike:end
      't.path': 'Background',
      'path.web': 'Web Development', 'path.final': 'Final year', 'path.graphic': 'Graphic Design', 'path.2y': '2 years',
      'path.cess': 'Secondary school diploma (CESS)', 'path.dip': 'Diploma', 'path.jobs': 'Experience',
      'path.one': 'IT support', 'path.help': 'User support', 'path.az': 'Receptionist, car rental', 'path.az.d': 'Reception, bookings', 'path.sd': 'Sales assistant', 'path.sd.d': '2 years',
      't.contact': 'Have an internship to offer? Write to me.',
      'c.email': 'Email', 'c.phone': 'Phone', 'c.place': 'Location', 'c.where': 'Based in Brussels, Belgium',
      'copy': 'Copy', 'copied': 'Copied',
      'form.name': 'Name', 'form.email': 'Email', 'form.msg': 'Message',
      'form.consent': 'I agree that my data will only be used to reply to my message.',
      'form.send': 'Send',
      'footer': '© 2026 Hafsa Lamtalssi. Designed by Hafsa Lamtalssi.',
      'theme.dark': 'Dark mode', 'theme.light': 'Light mode',
      'msg.fill': 'Please fill in your name, email and message.',
      'msg.email': 'This email address doesn\'t look valid.',
      'msg.consent': 'Please tick the consent box.',
      'msg.off': 'The form isn\'t active yet. Email me directly at ' + EMAIL + '.',
      'msg.sending': 'Sending…',
      'msg.ok': 'Thank you, your message has been sent. I\'ll get back to you soon.',
      'msg.fail': 'Your message couldn\'t be sent. Email me directly at ' + EMAIL + '.'
    },

    nl: {
      'hero.role': 'Webontwikkelaar in Brussel',
      'hero.p1': 'Jij bedenkt het.', 'hero.p2': 'Ik codeer het.',
      'o.code': 'Code waar je op kunt bouwen',
      'o.code.p': 'Ik maak van een ontwerp een echte website, front-end en back-end, met aandacht voor leesbaarheid en toegankelijkheid.',
      'o.eye': 'Oog voor detail',
      'o.eye.p': 'Ik codeer verzorgde interfaces die trouw blijven aan het ontwerp en prettig zijn in gebruik. Ik kan ook rechtstreeks met de bestanden van designers werken.',
      'o.people': 'Vlot in de omgang',
      'o.people.p': 'Ik werk sinds mijn 16de. Verkoop, onthaal, IT-support: ik kan luisteren, me organiseren en een collega uit de nood helpen.',
      'sk.back': 'PHP, Node.js, SQL / MySQL, REST-API',
      'sk.design': 'Photoshop, Illustrator, typografie, UI/UX',
      'path.edu': 'Opleiding',
      'g2b': 'Schermafbeelding van de website Maison Oud: parfumgalerij',
      'g4b': 'Schermafbeelding van de website Hajar & Anas: bloemencatalogus met filters',
      'cap.g2b': 'Galerij',
      'cap.g4b': 'Catalogus',
      'meta.title': 'Hafsa Lamtalssi — Webontwikkelaar in Brussel',
      'meta.desc': 'Portfolio van Hafsa Lamtalssi, junior webontwikkelaar in Brussel: React, TypeScript, PHP, Node.js. Op zoek naar een stage in webontwikkeling.',
      'skip': 'Naar de inhoud',
      'aria.top': 'Hafsa Lamtalssi, naar boven',
      'aria.nav': 'Hoofdnavigatie',
      'aria.lang': 'Taal',
      'nav.about': 'Over mij', 'nav.skills': 'Vaardigheden', 'nav.projects': 'Projecten', 'nav.path': 'Traject', 'nav.contact': 'Contact',
      'tagline': 'Op zoek naar een stage in webontwikkeling.',
      'btn.contact': 'Contacteer mij',
      'btn.cv': 'Download mijn cv (pdf, in het Frans)',
      'alt.cover': 'Hafsa Lamtalssi van opzij op een terras bij het vallen van de avond',
      't.about': 'Over mij',
      'f.age': 'Leeftijd', 'f.city': 'Stad', 'f.status': 'Status',
      'v.age': '22 jaar', 'v.city': 'Brussel', 'v.status': 'Laatste jaar webontwikkeling', 'f.lang': 'Talen', 'v.lang': 'Frans, Arabisch; Engels en Nederlands (basis)',
      'about.p1': 'Ik ben 22, woon in Brussel en zit in mijn laatste jaar webontwikkeling. Daarvoor deed ik twee jaar grafische vormgeving: daar leerde ik een pagina opbouwen, een lettertype kiezen en een grid aanhouden.',
      'about.p2': 'Ik werk sinds mijn 16de: twee jaar verkoopster bij Sports Direct, secretariaat bij AZ Rental en daarna IT-support bij ONE. Daar leerde ik mensen ontvangen, me organiseren en collega\'s helpen als hun computer het laat afweten.',
      'about.p3': 'Wat ik nu het liefst doe: een ontwerp omzetten in een echte website die even goed werkt op een gsm als op een groot scherm. <strong>Ik zoek een stage of een eerste job in webontwikkeling.</strong>',
      'alt.spread': 'Hafsa Lamtalssi van opzij, de lichten van een stad in de verte',
      'quote': '„Eerst de code, met het oog van een ontwerper.”',
      't.skills': 'Wat ik een team bijbreng',
      'sk.tools': 'Tools',
      't.projects': 'Projecten',
      'tag.client': 'Echte klant',
      'p.abanico': 'Bedrijfswebsite voor Abanico Law, een advocatenkantoor in familierecht in Brussel. Alleen ontworpen en gebouwd voor een echte klant: één responsieve pagina met een waaierconcept om de vier benaderingen van het kantoor voor te stellen.',
      'tag.school': 'Schoolproject',
      'p1': 'Website van drie pagina\'s voor een parfumhuis rond oud: galerij met geuren, presentatievideo, klikbare afbeelding, tabel met de geurpiramide en een bestelformulier met JavaScript-validatie. Na de cursus verbeterd: responsief, beter leesbaar en toegankelijker.',
      'p.hajar': 'Bloemistenwebsite van drie pagina\'s met een boeketconfigurator: keuze van bloemen, stelentellers, prijs live berekend, filters in de catalogus en het boeket doorgegeven aan het bestelformulier. Na de cursus verbeterd: responsief, beter leesbaar en toegankelijker.',
      'tag.wip': 'In uitvoering', 'p.soon': 'binnenkort online', 'p3': 'Bedrijfswebsite en reservatiesysteem voor een Brussels restaurant.',
      'p.pause': 'Een kleine gids van specialty-koffiebars in Brussel: een kaart, filters per wijk en per zin, en een moka-pot die beweegt als je scrolt. Mijn eerste project in React.',
      'p.site': 'Bekijk de site ↗',
      'g1': 'Schermafbeelding van de website Maison Oud: startpagina', 'cap.g1': 'Start',
      'g2': 'Schermafbeelding van de website Maison Oud: parfumgalerij',
      'g3': 'Schermafbeelding van de website Maison Oud: bestelformulier', 'cap.g3': 'Bestelling',
      'g4': 'Schermafbeelding van de website Hajar & Anas: bloemencatalogus met filters',
      'g5': 'Schermafbeelding van de website Hajar & Anas: stel je boeket samen', 'cap.g5': 'Stel je boeket samen',
      'g6': 'Schermafbeelding van de website Pause: startpagina met de moka-pot',
      't.hike': 'Buiten beeld',
      'hike.p1': 'Als ik niet code, wandel ik. Een pad, een lichte rugzak, en ik stop vaak om een foto te nemen.',
      'hike.p2': 'Deze foto\'s komen uit Durbuy, in de Ardennen: een nacht in een tipi aan de Ourthe.',
      'hike.prev': 'Vorige foto', 'hike.next': 'Volgende foto', 'hike.region': 'Wandelfoto\'s',
      // hike:start
      'hk.d1.p': 'Het kamp bij zonsondergang', 'hk.d1.m': 'Durbuy, Ardennen', 'hk.d1.a': 'Witte tipi\'s onder een roze avondlucht, lichtslinger boven het kamp',
      'hk.d2.p': 'De Ourthe bij schemering', 'hk.d2.m': 'Durbuy, Ardennen', 'hk.d2.a': 'De Ourthe stroomt langs beboste heuvels, roze avondlucht',
      'hk.d3.p': 'De weg terug', 'hk.d3.m': 'Durbuy, Ardennen', 'hk.d3.a': 'Een pad tussen de bomen onder een avondlucht',
      'hk.d4.p': 'De tipi\'s bij het vallen van de avond', 'hk.d4.m': 'Durbuy, Ardennen', 'hk.d4.a': 'Tipi\'s die van binnen verlicht zijn bij het vallen van de avond',
      'hk.t.k': 'Volgende etappe', 'hk.t.t': 'De Calanques', 'hk.t.s': 'Marseille, in voorbereiding', 'hk.t.p': 'Het Calanques-pad', 'hk.t.m': 'Binnenkort',
      // hike:end
      't.path': 'Traject',
      'path.web': 'Webontwikkeling', 'path.final': 'Laatste jaar', 'path.graphic': 'Grafische vormgeving', 'path.2y': '2 jaar',
      'path.cess': 'Diploma secundair onderwijs (CESS)', 'path.dip': 'Diploma', 'path.jobs': 'Ervaring',
      'path.one': 'IT-support', 'path.help': 'Hulp aan gebruikers', 'path.az': 'Secretariaat, autoverhuur', 'path.az.d': 'Onthaal, reservaties', 'path.sd': 'Verkoopster', 'path.sd.d': '2 jaar',
      't.contact': 'Een stage aan te bieden? Schrijf me.',
      'c.email': 'E-mail', 'c.phone': 'Telefoon', 'c.place': 'Locatie', 'c.where': 'Gevestigd in Brussel, België',
      'copy': 'Kopiëren', 'copied': 'Gekopieerd',
      'form.name': 'Naam', 'form.email': 'E-mail', 'form.msg': 'Bericht',
      'form.consent': 'Ik ga ermee akkoord dat mijn gegevens enkel gebruikt worden om op mijn bericht te antwoorden.',
      'form.send': 'Verzenden',
      'footer': '© 2026 Hafsa Lamtalssi. Ontworpen door Hafsa Lamtalssi.',
      'theme.dark': 'Donkere modus', 'theme.light': 'Lichte modus',
      'msg.fill': 'Vul uw naam, e-mailadres en bericht in.',
      'msg.email': 'Dit e-mailadres lijkt niet geldig.',
      'msg.consent': 'Vink het vakje voor toestemming aan.',
      'msg.off': 'Het formulier is nog niet actief. Mail me rechtstreeks op ' + EMAIL + '.',
      'msg.sending': 'Bezig met verzenden…',
      'msg.ok': 'Bedankt, uw bericht is verzonden. Ik antwoord u zo snel mogelijk.',
      'msg.fail': 'Uw bericht kon niet worden verzonden. Mail me rechtstreeks op ' + EMAIL + '.'
    }
  };

  var LANGS = ['fr', 'en', 'nl'];
  var OG = { fr: 'fr_BE', en: 'en_GB', nl: 'nl_BE' };
  var current = 'fr';
  var NAMES = { fr: 'français', en: 'English', nl: 'Nederlands' };

  // Texte d'une clé dans la langue active (repli : français)
  window.T = function (key, fallback) {
    var d = DICT[current];
    if (d && d[key] != null) return d[key];
    if (DICT.fr[key] != null) return DICT.fr[key];
    return fallback != null ? fallback : key;
  };
  window.getLang = function () { return current; };

  function setMeta(sel, attr, val) {
    var el = document.querySelector(sel);
    if (el) el.setAttribute(attr, val);
  }

  function apply(lang) {
    if (LANGS.indexOf(lang) === -1) lang = 'fr';
    current = lang;
    var d = DICT[lang];

    // Le français d'origine est gardé la première fois, pour pouvoir y revenir
    document.querySelectorAll('[data-i18n]').forEach(function (el) {
      if (el.dataset.fr == null) el.dataset.fr = el.innerHTML;
      var k = el.getAttribute('data-i18n');
      el.innerHTML = lang === 'fr' || d[k] == null ? el.dataset.fr : d[k];
    });
    document.querySelectorAll('[data-i18n-alt]').forEach(function (el) {
      if (el.dataset.frAlt == null) el.dataset.frAlt = el.getAttribute('alt') || '';
      var k = el.getAttribute('data-i18n-alt');
      el.setAttribute('alt', lang === 'fr' || d[k] == null ? el.dataset.frAlt : d[k]);
    });
    document.querySelectorAll('[data-i18n-aria]').forEach(function (el) {
      if (el.dataset.frAria == null) el.dataset.frAria = el.getAttribute('aria-label') || '';
      var k = el.getAttribute('data-i18n-aria');
      el.setAttribute('aria-label', lang === 'fr' || d[k] == null ? el.dataset.frAria : d[k]);
    });

    document.documentElement.setAttribute('lang', lang);
    document.title = T('meta.title');
    setMeta('meta[name="description"]', 'content', T('meta.desc'));
    setMeta('meta[property="og:title"]', 'content', T('meta.title'));
    setMeta('meta[property="og:locale"]', 'content', OG[lang]);

    document.querySelectorAll('.lang-menu button').forEach(function (b) {
      b.setAttribute('aria-pressed', b.getAttribute('data-lang') === lang ? 'true' : 'false');
    });
    var cur = document.querySelector('.lang-cur');
    if (cur) cur.textContent = lang.toUpperCase();
    var lb = document.querySelector('.lang-btn');
    if (lb) lb.setAttribute('aria-label', T('aria.lang') + ' : ' + NAMES[lang]);
    document.dispatchEvent(new CustomEvent('langchange', { detail: lang }));
  }

  // Langue de départ : français, sauf lien ?lang=en / ?lang=nl ou choix déjà fait par le visiteur
  function initial() {
    var m = /[?&]lang=(fr|en|nl)\b/.exec(location.search);
    if (m) return m[1];
    try { var saved = localStorage.getItem('lang'); if (LANGS.indexOf(saved) !== -1) return saved; } catch (e) {}
    return 'fr';
  }

  // Bouton de langue : un clic ouvre la liste FR / EN / NL
  var box = document.querySelector('.lang');
  var btn = document.querySelector('.lang-btn');
  var menu = document.getElementById('lang-menu');
  function setOpen(open) {
    if (!btn || !menu) return;
    menu.hidden = !open;
    btn.setAttribute('aria-expanded', open ? 'true' : 'false');
  }
  if (btn && menu) {
    btn.addEventListener('click', function () {
      var open = menu.hidden;
      setOpen(open);
      if (open) { var on = menu.querySelector('[aria-pressed="true"]'); if (on) on.focus(); }
    });
    menu.querySelectorAll('button').forEach(function (b) {
      b.addEventListener('click', function () {
        var lang = b.getAttribute('data-lang');
        try { localStorage.setItem('lang', lang); } catch (e) {}
        apply(lang);
        setOpen(false);
        btn.focus();
      });
    });
    document.addEventListener('click', function (e) { if (!box.contains(e.target)) setOpen(false); });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && !menu.hidden) { setOpen(false); btn.focus(); }
    });
  }

  apply(initial());
})();
