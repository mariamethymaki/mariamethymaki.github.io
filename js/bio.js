/* Bio: the text "instead of a CV" and page 55 of in nOmine DEI, in the proportions of the amen page:
   the picture is the size of one page of in nOmine DEI (1200 x 1938, as tall as the screen allows),
   and the text, as wide and as tall as the picture, scrolls inside it on a computer (same type size as the rest of the site). */
(function () {
    var wrap = document.querySelector('.bio-wrap');
    if (!wrap) { return; }
    var text = wrap.querySelector('.amen-text');

    /* the text keeps the size of the rest of the site and is as wide as the picture (its height and scroll bar: css) */
    function fitText(w) {
        text.style.width = w ? w + 'px' : ''; text.style.flexBasis = w ? w + 'px' : ''; text.style.fontSize = ''; text.style.lineHeight = '';
    }

    function size() {
        var narrow = window.matchMedia('(max-width: 767px)').matches;
        var top = document.querySelector('.topmenu'), foot = document.querySelector('.footer');
        function ch(el) { if (!el) { return 0; } var s = getComputedStyle(el); return el.clientHeight - parseFloat(s.paddingTop) - parseFloat(s.paddingBottom); }
        var h = window.innerHeight - ch(top) - ch(foot) - 100;
        var cv = wrap.querySelector('.bio-cv');   /* the CV link under the picture also fits on the screen */
        if (cv) { h -= cv.offsetHeight + parseFloat(getComputedStyle(cv).marginTop); }
        var w = Math.round(h * 1200 / 1938);
        var avail = wrap.parentNode.clientWidth;
        if (narrow) { w = avail; h = Math.round(w * 1938 / 1200); }
        else if (2 * w + 40 > avail) { w = Math.floor((avail - 40) / 2); h = Math.round(w * 1938 / 1200); }
        wrap.style.setProperty('--pw', w + 'px');
        wrap.style.setProperty('--ph', h + 'px');
        fitText(narrow ? 0 : w);
    }
    size();
    if (document.fonts && document.fonts.ready) { document.fonts.ready.then(size); }
    window.addEventListener('load', size);
    window.addEventListener('resize', size);
})();
