/* The work "ideal reader wanted": the line with the three titles under the books, as justified text
   in the type size of the rest of the site. Each title (with its year) is a link to the work; the titles are separated by " - ". */
(function () {
    var cap = document.querySelector('.ir-caption');
    if (!cap) { return; }
    var full = cap.textContent.trim();
    var parts = window.location.pathname.split('/').filter(Boolean);
    var lang = (parts[0] === 'el' || parts[0] === 'it') ? '/' + parts[0] : '';
    var pages = ['logos.html', 'casamias.html', 'nominedei.html'];
    /* the three titles: [start, end) in the text and the page of the work */
    var segs = [], from = 0;
    full.split(' - ').forEach(function (s, k) {
        segs.push({ a: from, b: from + s.length, href: lang + '/' + pages[k] });
        from += s.length + 3;
    });

    /* fill el with the text from start to end, the parts of titles as links */
    function fill(el, start, end) {
        var pos = start;
        segs.forEach(function (sg) {
            var a = Math.max(sg.a, start), b = Math.min(sg.b, end);
            if (b <= a) { return; }
            if (a > pos) { el.appendChild(document.createTextNode(full.slice(pos, a))); }
            var link = document.createElement('a');
            link.href = sg.href;
            link.textContent = full.slice(a, b);
            el.appendChild(link);
            pos = b;
        });
        if (pos < end) { el.appendChild(document.createTextNode(full.slice(pos, end))); }
    }

    /* the line keeps the type size of the rest of the site, justified to the width of in nOmine DEI;
       the wrap leaves room under the books for as many lines as it takes */
    var wrap = cap.closest('.ir-wrap');
    function fit() {
        cap.textContent = '';
        fill(cap, 0, full.length);
        if (!wrap) { return; }
        if (getComputedStyle(cap).position !== 'absolute') { wrap.style.paddingBottom = ''; return; }   /* phones: the line simply follows the books */
        wrap.style.paddingBottom = Math.max(26, cap.offsetHeight - 6) + 'px';
    }

    var t;
    function later() { clearTimeout(t); t = setTimeout(fit, 60); }
    window.addEventListener('resize', later);
    window.addEventListener('load', fit);
    if (document.fonts && document.fonts.ready) { document.fonts.ready.then(fit); }
    fit();
})();
