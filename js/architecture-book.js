/* Architecture flip-book — mariamethimaki.com
   Images: /media/images/architecture/<spread><L|R>.jpg
   Edit the list in PROJECTS below (EN / IT / EL). spread = book spread to open, null = not presented (grey). */
(function () {
  var LANG = document.documentElement.lang === 'el' ? 'el' : (document.documentElement.lang === 'it' ? 'it' : 'en');

  var UI = {
    en: { title: 'Architectural Works', cover: 'Cover', index: 'Index', back: 'Back cover', prev: 'Previous', next: 'Next' },
    it: { title: 'Opere di Architettura', cover: 'Copertina', index: 'Indice', back: 'Retro', prev: 'Precedente', next: 'Successiva' },
    el: { title: 'Αρχιτεκτονικά Έργα', cover: 'Εξώφυλλο', index: 'Αρχική', back: 'Οπισθόφυλλο', prev: 'Προηγούμενη', next: 'Επόμενη' }
  };

  // n, spread, title{en,it,el}, type, desc, place, year
  var PROJECTS = [
    ['01', 47, ['Sensimar Royal Blue Resort & Spa', 'Sensimar Royal Blue Resort & Spa', 'Sensimar Royal Blue Resort & Spa'],
      ['5* hotel complex, 431 beds', 'Complesso alberghiero 5*, 431 posti letto', 'Ξενοδοχειακό συγκρότημα 5*, 431 κλίνες'],
      ['Design & building permit, outside the town plan. Distinction, Chania Triennale 2008.', 'Progetto e permesso di costruire, fuori dal piano urbanistico. Menzione, Triennale di Chania 2008.', 'Μελέτη & έκδοση Ο.Α., εκτός σχεδίου. Διάκριση Triennale Χανίων 2008.'],
      ['Panormo, Rethymno', 'Panormo, Rethymno', 'Πάνορμο, Ρέθυμνο'], 2008],
    ['02', null, ['Residences ΗΓ', 'Residenze ΗΓ', 'Κατοικίες ΗΓ'],
      ['Five-storey residential building', 'Edificio residenziale di cinque piani', 'Πενταόροφο κτίριο κατοικιών'],
      ['Design & interior design, on an existing frame.', 'Progetto e allestimento degli interni, su struttura esistente.', 'Μελέτη & διαμόρφωση εσωτερικού χώρου, σε υπάρχοντα σκελετό.'],
      ['Mastampas, Heraklion', 'Mastampas, Heraklion', 'Μασταμπάς, Ηράκλειο'], 2008],
    ['03', 40, ['Residences ΖΓ', 'Residenze ΖΓ', 'Κατοικίες ΖΓ'],
      ['Complex of two houses', 'Complesso di due abitazioni', 'Συγκρότημα δύο κατοικιών'],
      ['Design & building permit, outside the town plan. Architecture Awards 2010.', 'Progetto e permesso di costruire, fuori dal piano urbanistico. Premi di Architettura 2010.', 'Μελέτη & έκδοση Ο.Α., εκτός σχεδίου. Βραβεία Αρχιτεκτονικής 2010.'],
      ['Prassa, Heraklion', 'Prassa, Heraklion', 'Πρασσά, Ηράκλειο'], 2010],
    ['04', 37, ['Kastrinaki', 'Kastrinaki', 'Καστρινάκη'],
      ['Four-storey residential building', 'Edificio residenziale di quattro piani', 'Τετραώροφο κτίριο κατοικιών'],
      ['Preliminary reuse design, within the city walls.', 'Progetto preliminare di riuso, entro le mura.', 'Προμελέτη επανάχρησης, εντός των τειχών.'],
      ['Kastrinaki, Heraklion', 'Kastrinaki, Heraklion', 'Καστρινάκη, Ηράκλειο'], 2011],
    ['05', 33, ['Fractal C.', 'Fractal C.', 'Fractal C.'],
      ['Restaurant & card club', 'Ristorante e circolo di gioco', 'Χώρος εστίασης & χαρτοπαικτική λέσχη'],
      ['Reuse design & interior design, within the town plan.', 'Progetto di riuso e allestimento degli interni, entro il piano urbanistico.', 'Μελέτη επανάχρησης & διαμόρφωση εσωτερικού χώρου, εντός σχεδίου.'],
      ['Ilisia, Athens', 'Ilisia, Atene', 'Ιλίσια, Αθήνα'], 2012],
    ['06', 32, ['Kappa Residence', 'Residenza Kappa', 'Κατοικία Κάπα'],
      ['Three-storey residential building', 'Edificio residenziale di tre piani', 'Τριώροφο κτίριο κατοικιών'],
      ['Design & small-scale works permit, on an existing frame.', 'Progetto e permesso per lavori minori, su struttura esistente.', 'Μελέτη & έκδοση ΕΕΜΚ, σε υπάρχοντα σκελετό.'],
      ['Mesampelies, Heraklion', 'Mesampelies, Heraklion', 'Μεσαμπελιές, Ηράκλειο'], 2012],
    ['07', 28, ['Lambda Residences', 'Residenze Lambda', 'Κατοικίες Λάμδα'],
      ['Housing complex', 'Complesso residenziale', 'Συγκρότημα κατοικιών'],
      ['Design & building permit, within the town plan. Distinction, KAM Chania 2017.', 'Progetto e permesso di costruire, entro il piano urbanistico. Menzione, KAM Chania 2017.', 'Μελέτη & έκδοση Ο.Α., εντός σχεδίου. Διάκριση, ΚΑΜ Χανιά 2017.'],
      ['Tertsa, Viannos', 'Tertsa, Viannos', 'Τέρτσα, Δ. Βιάννου'], 2015],
    ['08', null, ['Tertsa', 'Tertsa', 'Τέρτσα'],
      ['Traditional house', 'Casa tradizionale', 'Παραδοσιακή κατοικία'],
      ['Design, supervision & small-scale works permit.', 'Progetto, direzione lavori e permesso per lavori minori.', 'Μελέτη, επίβλεψη & έκδοση ΕΕΜΚ.'],
      ['Tertsa, Viannos', 'Tertsa, Viannos', 'Τέρτσα, Δ. Βιάννου'], 2016],
    ['09', null, ['Residences Σ+', 'Residenze Σ+', 'Κατοικίες Σ+'],
      ['Complex of two houses', 'Complesso di due abitazioni', 'Συγκρότημα δύο κατοικιών'],
      ['Preliminary design, outside the town plan.', 'Progetto preliminare, fuori dal piano urbanistico.', 'Προμελέτη, εκτός σχεδίου.'],
      ['Agios Ioannis, Heraklion', 'Agios Ioannis, Heraklion', 'Αγ. Ιωάννης, Ηράκλειο'], 2018],
    ['10', 24, ['DolonaScape 01', 'DolonaScape 01', 'DolonaScape 01'],
      ['Holiday house', 'Casa per vacanze', 'Τουριστική κατοικία'],
      ['Design, supervision & small-scale works permit.', 'Progetto, direzione lavori e permesso per lavori minori.', 'Μελέτη, επίβλεψη & έκδοση ΕΕΜΚ.'],
      ['Tertsa, Viannos', 'Tertsa, Viannos', 'Τέρτσα, Δ. Βιάννου'], 2020],
    ['11', null, ['Dolce Day', 'Dolce Day', 'Dolce Day'],
      ['Patisserie', 'Pasticceria', 'Ζαχαροπλαστείο'],
      ['Design & small-scale works permit, within the town plan.', 'Progetto e permesso per lavori minori, entro il piano urbanistico.', 'Μελέτη & έκδοση ΕΕΜΚ, εντός σχεδίου.'],
      ['Agios Ioannis, Heraklion', 'Agios Ioannis, Heraklion', 'Αγ. Ιωάννης, Ηράκλειο'], 2021],
    ['12', 21, ['DolonaScape 02', 'DolonaScape 02', 'DolonaScape 02'],
      ['Holiday house', 'Casa per vacanze', 'Τουριστική κατοικία'],
      ['Design, supervision & small-scale works permit for a traditional house.', 'Progetto, direzione lavori e permesso per lavori minori di una casa tradizionale.', 'Μελέτη, επίβλεψη & έκδοση ΕΕΜΚ παραδοσιακής κατοικίας.'],
      ['Tertsa, Viannos', 'Tertsa, Viannos', 'Τέρτσα, Δ. Βιάννου'], 2023],
    ['13', 14, ['Oreon Gis', 'Oreon Gis', 'Ορέων Γης'],
      ['Restaurant', 'Ristorante', 'Χώρος εστίασης'],
      ['Preliminary reuse design & interior design, within the town plan.', 'Progetto preliminare di riuso e allestimento degli interni, entro il piano urbanistico.', 'Προμελέτη επανάχρησης & διαμόρφωση εσωτερικού χώρου, εντός σχεδίου.'],
      ['Pinakiano, Tzermiado', 'Pinakiano, Tzermiado', 'Πινακιανό, Δ.Τζερμιάδο'], 2023],
    ['14', 7, ['DolonaScape', 'DolonaScape', 'DolonaScape'],
      ['Complex of 4 houses', 'Complesso di 4 abitazioni', 'Συγκρότημα 4 κατοικιών'],
      ['Design & building permit, outside the town plan (in progress).', 'Progetto e permesso di costruire, fuori dal piano urbanistico (in corso).', 'Μελέτη & έκδοση οικοδομικής άδειας, εκτός σχεδίου (σε εξέλιξη).'],
      ['Tertsa, Viannos', 'Tertsa, Viannos', 'Τέρτσα, Δ. Βιάννου'], 2024],
    ['15', 6, ['MTD', 'MTD', 'MTD'],
      ['House', 'Abitazione', 'Κατοικία'],
      ['Design, supervision & small-scale works permit.', 'Progetto, direzione lavori e permesso per lavori minori.', 'Μελέτη, επίβλεψη & έκδοση ΕΕΜΚ.'],
      ['Tertsa, Viannos', 'Tertsa, Viannos', 'Τέρτσα, Δ. Βιάννου'], 2025],
    ['16', 18, ['Vigles', 'Vigles', 'Βίγλες'],
      ['House', 'Abitazione', 'Κατοικία'],
      ['Design & small-scale works permit for a traditional house, within the town plan (in progress).', 'Progetto e permesso per lavori minori di una casa tradizionale, entro il piano urbanistico (in corso).', 'Μελέτη & έκδοση ΕΕΜΚ παραδοσιακής κατοικίας, εντός σχεδίου (σε εξέλιξη).'],
      ['Vigles, Viannos', 'Vigles, Viannos', 'Βίγλες, Δ. Βιάννου'], 2026],
    ['17', 15, ['Astyvdolakos', 'Astyvdolakos', 'Αστυβδόλακος'],
      ['House', 'Abitazione', 'Κατοικία'],
      ['Design & small-scale works permit for a traditional house, outside the town plan (in progress).', 'Progetto e permesso per lavori minori di una casa tradizionale, fuori dal piano urbanistico (in corso).', 'Μελέτη & έκδοση ΕΕΜΚ παραδοσιακής κατοικίας, εκτός σχεδίου (σε εξέλιξη).'],
      ['Vigles, Viannos', 'Vigles, Viannos', 'Βίγλες, Δ. Βιάννου'], 2026],
    ['18', null, ['N.F', 'N.F', 'N.F'],
      ['House', 'Abitazione', 'Κατοικία'],
      ['Design, supervision & small-scale works permit.', 'Progetto, direzione lavori e permesso per lavori minori.', 'Μελέτη, επίβλεψη & έκδοση ΕΕΜΚ.'],
      ['Neo Psychiko', 'Neo Psychiko', 'Νέο Ψυχικό'], 2026],
    ['19', null, ['N.Ps', 'N.Ps', 'N.Ps'],
      ['House', 'Abitazione', 'Κατοικία'],
      ['Design, supervision & small-scale works permit.', 'Progetto, direzione lavori e permesso per lavori minori.', 'Μελέτη, επίβλεψη & έκδοση ΕΕΜΚ.'],
      ['Neo Faliro', 'Neo Faliro', 'Νέο Φάληρο'], 2026],
    ['20', 4, ['Sidonia', 'Sidonia', 'Σιδωνία'],
      ['Cultural venue', 'Spazio culturale polivalente', 'Πολυχώρος πολιτισμού'],
      ['Design & small-scale works permit.', 'Progetto e permesso per lavori minori.', 'Μελέτη & έκδοση ΕΕΜΚ.'],
      ['Sidonia, Viannos', 'Sidonia, Viannos', 'Σιδωνία, Δ. Βιάννου'], 2026],
    ['21', 2, ['Isotitos B', 'Isotitos B', 'Ισότητος Β'],
      ['Complex of 2 houses', 'Complesso di 2 abitazioni', 'Συγκρότημα 2 κατοικιών'],
      ['Design & building permit, within the town plan (in progress).', 'Progetto e permesso di costruire, entro il piano urbanistico (in corso).', 'Μελέτη & έκδοση Ο.Α., εντός σχεδίου (σε εξέλιξη).'],
      ['Heraklion', 'Heraklion', 'Ηράκλειο'], 2026]
  ];

  // spread prefix in the book -> project number (for the text column)
  var PREFIX = { 1: '21', 2: '20', 8: '17', 9: '16', 5: '15', 6: '14', 7: '13', 10: '12', 11: '10', 14: '07', 15: '06', 16: '05', 17: '04', 18: '03', 19: '01' };

  var SP = ['0.01', '1.1', '1.2', '2.1', '2.2', '8.1', '8.2', '8.3', '9.1', '9.2', '9.3', '5.1', '6.1', '6.2', '6.3', '6.4', '6.5', '6.6', '6.7', '7.1', '10.1', '10.2', '10.3', '11.1', '11.2', '11.3', '11.4', '14.1', '14.2', '14.3', '14.4', '15.1', '16.1', '16.2', '16.3', '16.4', '17.1', '17.2', '17.3', '18.1', '18.2', '18.3', '18.4', '18.5', '18.6', '18.7', '19.1', '19.2', '19.3', '19.4', '19.5', '19.6', '19.7', '19.8', '19.9', '19.10', '19.11', '19.12', '19.13', '19.14'];
  // pages whose lettering exists in EN and IT versions
  var TRANSLATED = ['0.00R', '1.1L', '2.1R', '8.1L', '9.1R', '5.1R', '7.1L', '14.1R', '15.1L', '17.1R', '18.1L'];
  var IMG = (document.currentScript && document.currentScript.src ? document.currentScript.src.replace(/js\/architecture-book\.js.*$/, '') : '/') + 'media/images/architecture/';
  var L = { en: 0, it: 1, el: 2 }[LANG], T = UI[LANG];

  // faces in order: cover, 0.01L, [list], 1.1L, 1.1R, ... , back
  var faces = ['0.00R'];
  SP.forEach(function (s) { faces.push(s + 'L', s + 'R'); });
  faces.push('back');
  var N = faces.length / 2, cur = 0, leaves = [];
  var byNum = {}; PROJECTS.forEach(function (p) { byNum[p[0]] = p; });
  PROJECTS.forEach(function (p) { // spread = first book spread of that project
    if (!p[1]) return;
    for (var k = 0; k < SP.length; k++) if (PREFIX[parseInt(SP[k], 10)] === p[0]) { p[1] = k + 1; break; }
  });

  var book = document.getElementById('archbook'), info = document.getElementById('archinfo'), lab = document.getElementById('archlab');

  function esc(s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;'); }
  function faceHTML(name) {
    if (name === '0.01R') {
      var h = '<div class="arch-list"><h2>' + esc(T.title) + '</h2><ol>';
      PROJECTS.forEach(function (p) {
        var inner = '<span class="n">' + p[0] + '</span><span class="t"><b>' + esc(p[2][L]) + '</b> · ' + esc(p[3][L]) +
          '<br>' + esc(p[4][L]) + '<br><i>' + esc(p[5][L]) + ', ' + p[6] + '</i></span>';
        h += p[1] ? '<li><a href="#' + p[0] + '" data-go="' + p[1] + '">' + inner + '</a></li>' : '<li class="off">' + inner + '</li>';
      });
      return '<div class="face f list">' + h + '</ol></div></div>';
    }
    return null;
  }
  function src(name) {
    if (name === 'back' || name === '0.01L') return '';
    // translated cover lettering and project titles: <name>-en.jpg / <name>-it.jpg
    if (LANG !== 'el' && TRANSLATED.indexOf(name) !== -1) return IMG + name + '-' + LANG + '.jpg';
    return IMG + name + '.jpg';
  }

  for (var i = 0; i < N; i++) {
    var l = document.createElement('div'); l.className = 'leaf';
    var f = faces[2 * i], b = faces[2 * i + 1];
    l.innerHTML = (faceHTML(f) || '<div class="face f" data-src="' + src(f) + '"></div>') + '<div class="face b" data-src="' + src(b) + '"></div>';
    book.appendChild(l); leaves.push(l);
  }
  book.querySelectorAll('[data-go]').forEach(function (a) {
    a.addEventListener('click', function (e) { e.preventDefault(); e.stopPropagation(); cur = +a.getAttribute('data-go'); history.replaceState(null, '', '#' + a.getAttribute('href').slice(1)); render(); });
  });
  var hl = document.createElement('div'); hl.className = 'hit l';
  var hr = document.createElement('div'); hr.className = 'hit r';
  book.appendChild(hl); book.appendChild(hr);

  function load(k) { // load images near spread k
    for (var j = Math.max(0, k - 2); j <= Math.min(N - 1, k + 2); j++) {
      leaves[j].querySelectorAll('[data-src]').forEach(function (el) {
        var s = el.getAttribute('data-src'); if (s) el.style.backgroundImage = 'url("' + s + '")'; el.removeAttribute('data-src');
      });
    }
  }
  function size() {
    var col = book.parentNode.clientWidth;
    var top = document.querySelector('.topmenu'), foot = document.querySelector('.footer');
    var avail = window.innerHeight - (top ? top.offsetHeight : 0) - (foot ? foot.offsetHeight : 0) - 130;
    var s = Math.max(260, Math.min(col, avail));
    book.style.width = s + 'px'; book.style.height = s + 'px';
    fitList(s / 2);
  }
  function fitList(pageW) { // shrink the text until the longest line fits 500 px, then scale to the page
    var el = book.querySelector('.arch-list'); if (!el) return;
    if (!el.dataset.fitted) {
      var fs = 12.5; el.style.transform = 'none';
      while (fs > 7 && (el.scrollWidth > 500 || el.scrollHeight > 1000)) { fs -= 0.25; el.style.fontSize = fs + 'px'; }
      el.dataset.fitted = '1';
    }
    el.style.transform = 'scale(' + (pageW / 500) + ')';
  }
  function infoHTML() {
    if (cur === 0) return '<h1>' + esc(T.title) + '</h1>';
    if (cur === 1 || cur === N) return '<h1>' + esc(T.title) + '</h1>';
    var p = byNum[PREFIX[parseInt(SP[cur - 1], 10)]]; if (!p) return '';
    return '<div class="num">' + p[0] + '</div><h1>' + esc(p[2][L]) + '</h1><p class="type">' + esc(p[3][L]) + '</p><p>' + esc(p[4][L]) +
      '</p><p class="place">' + esc(p[5][L]) + ', ' + p[6] + '</p>';
  }
  var lastInfo = '';
  function render() {
    load(cur);
    leaves.forEach(function (l, i) { var fl = i < cur; l.classList.toggle('flip', fl); l.style.zIndex = fl ? i + 1 : N - i + 1; });
    var w = parseFloat(book.style.width);
    book.style.transform = cur === 0 ? 'translateX(' + (-w / 4) + 'px)' : cur === N ? 'translateX(' + (w / 4) + 'px)' : 'none';
    lab.textContent = cur === 0 ? T.cover : cur === N ? T.back : cur === 1 ? '' : cur + ' / ' + (N - 1);
    var h = infoHTML(); if (h !== lastInfo) { info.innerHTML = h; lastInfo = h; }
    hr.style.display = cur === 1 ? 'none' : '';
    document.getElementById('archprev').disabled = cur === 0; document.getElementById('archnext').disabled = cur === N;
  }
  function go(d) { cur = Math.max(0, Math.min(N, cur + d)); render(); }
  hl.onclick = function () { go(-1); }; hr.onclick = function () { go(1); };
  document.getElementById('archcover').onclick = function () { cur = 0; render(); };
  document.getElementById('archindex').onclick = function () { cur = 1; render(); };
  document.getElementById('archprev').onclick = function () { go(-1); };
  document.getElementById('archnext').onclick = function () { go(1); };
  document.getElementById('archcover').textContent = T.cover;
  document.getElementById('archindex').textContent = T.index;
  document.getElementById('archprev').setAttribute('aria-label', T.prev);
  document.getElementById('archnext').setAttribute('aria-label', T.next);
  addEventListener('keydown', function (e) { if (e.key === 'ArrowRight') go(1); if (e.key === 'ArrowLeft') go(-1); });
  var sx = null;
  book.addEventListener('touchstart', function (e) { sx = e.touches[0].clientX; }, { passive: true });
  book.addEventListener('touchend', function (e) { if (sx == null) return; var dx = e.changedTouches[0].clientX - sx; if (Math.abs(dx) > 40) go(dx < 0 ? 1 : -1); sx = null; });
  addEventListener('resize', function () { size(); render(); });

  // open a project directly: architecture.html#13
  var hsh = location.hash.slice(1);
  if (byNum[hsh] && byNum[hsh][1]) cur = byNum[hsh][1];
  size(); render();
})();
