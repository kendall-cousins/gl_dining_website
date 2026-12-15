/* The Library Bar & Grill — site behaviour (no libraries needed) */

/* ===== Form settings =====
   Each form sends to a Google Form: paste its link ending in /formResponse (not /viewform),
   and list its question IDs in GOOGLE_FORM_FIELDS below.
   While an endpoint is empty, the form validates and shows its success message but sends nothing. */
var FORM_ENDPOINTS = {
  newsletter: '',
  contact: 'https://docs.google.com/forms/d/e/1FAIpQLSeouaeo8VN2U46WP-9A7UwreatG8WNQj2hHzEXLhjMavzP4vA/formResponse', // Google Form (ends in formResponse, not viewform)
  application: 'https://docs.google.com/forms/d/e/1FAIpQLSd1pxlMYGfKLd1MgWsm9eyhEcSPVTwSKVRO_CoYCtR1A64O5A/formResponse' // Google Form "Work at The Library"
};

/* Google Form question IDs (from each form's "Get pre-filled link": entry.###).
   If you add, delete or recreate a question in a Google Form, its ID changes: update it here.
   Multiple-choice and checkbox answers must match the Google Form's choices exactly. */
var GOOGLE_FORM_FIELDS = {
  contact: {
    First: 'entry.581600195',    // First Name
    Last: 'entry.748452907',     // Last Name (required in the Google Form)
    Email: 'entry.1545818386',   // Email
    Phone: 'entry.1110471203',   // Phone Number
    Topic: 'entry.1215784795',   // Topic: General, Private event, Feedback, Press
    Message: 'entry.502309698'   // Message
  },
  application: {
    First: 'entry.1940007773',        // First Name
    Last: 'entry.393220403',          // Last Name
    Email: 'entry.1541498510',        // Email
    Phone: 'entry.1547281438',        // Phone
    Position: 'entry.1123946449',     // Position: Server, Bartender, Line Cook, Host, Dishwasher
    /* "Availability" checkbox grid, one row per day (each optional); answers: Opening/Lunches, Closing/Evenings */
    Monday: 'entry.291672929',
    Tuesday: 'entry.2004863790',
    Wednesday: 'entry.935673459',
    Thursday: 'entry.879706619',
    Friday: 'entry.323142376',
    Saturday: 'entry.1737076369',
    Sunday: 'entry.402105034',
    Availability: 'entry.1774406381', // Anything else about your availability (optional)
   /* "When can you start?" is a date question: Google takes it as three parts */
    StartYear: 'entry.1833681654_year',
    StartMonth: 'entry.1833681654_month',
    StartDay: 'entry.1833681654_day',
    /* Required in the Google Form (Google drops the whole submission if one is missing, so the site requires them too):
       start date, Hours, WorkAuth, Felony, Removed, Disability, Verify */
    Hours: 'entry.451865594',         // How many hours per week are you interested in?
    Age: 'entry.1661669558',          // Age: Under 18, 18-20 (plain hyphen), 21+
    WorkAuth: 'entry.502055839',      // Citizen of / legally permitted to work in the US: Yes, No
    Felony: 'entry.1215252890',       // Convicted of a felony? If yes, explain
    Removed: 'entry.1697082715',      // Ever removed from a position? If yes, explain
    Disability: 'entry.1932650938',   // Physical disabilities that would prevent working the position? If yes, explain
    Experience: 'entry.1887891387',   // Restaurant experience (optional)
    Resume: 'entry.1839432217',       // Resume link (optional)
    Verify: 'entry.1414239075',       // Permission to verify these statements: Yes, No
    Referral: 'entry.1000308304'      // Referred by a former or current employee?
  }
};

/* Opening hours, Sunday..Saturday: [open hour, close hour] in 24h; 26 = 2am the next day. */
var HOURS = {
  lib: [[10, 24], [11, 24], [11, 24], [11, 24], [11, 24], [11, 26], [10, 26]]
};

(function () {
  'use strict';
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var EMAIL = /^\S+@\S+\.\S+$/;

  /* page loader: shows for at least LOADER_MIN (so the book finishes opening) and at most LOADER_MAX ms,
     then fades out even if photos are still loading. Times count from when the page started loading. */
  var LOADER_MIN = 1000, LOADER_MAX = 1500;
  var loader = $('[data-loader]'), loaderDone = !loader, afterLoader = [];
  function whenLoaderGone(fn) { if (loaderDone) fn(); else afterLoader.push(fn); }
  if (loader) {
    var elapsed = function () { return window.performance && performance.now ? performance.now() : LOADER_MIN; };
    var hideLoader = function () {
      if (loaderDone) return;
      loaderDone = true; loader.classList.add('done');
      afterLoader.splice(0).forEach(function (fn) { fn(); });
    };
    var hideSoon = function () { setTimeout(hideLoader, Math.max(0, LOADER_MIN - elapsed())); };
    setTimeout(hideLoader, Math.max(0, LOADER_MAX - elapsed())); // cap: don't wait on slow images
    if (document.readyState === 'complete') hideSoon(); else window.addEventListener('load', hideSoon);
    window.addEventListener('pageshow', function (e) { if (e.persisted) hideLoader(); }); // back/forward cache
  }

  /* header height -> CSS variable (used by the sticky menu bar) */
  var header = $('[data-header]');
  function setHeaderH() { if (header) document.documentElement.style.setProperty('--header-h', header.offsetHeight + 'px'); }
  setHeaderH(); window.addEventListener('resize', setHeaderH);

  /* mobile menu */
  var burger = $('.burger'), drawer = $('#drawer');
  if (burger && drawer) {
    burger.addEventListener('click', function () {
      var open = burger.getAttribute('aria-expanded') !== 'true';
      burger.setAttribute('aria-expanded', String(open));
      burger.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
      drawer.classList.toggle('open', open);
    });
    $$('a', drawer).forEach(function (a) { a.addEventListener('click', function () { burger.click(); }); });
    document.addEventListener('keydown', function (e) { // Escape closes the menu and returns focus to its button
      if (e.key === 'Escape' && burger.getAttribute('aria-expanded') === 'true') { burger.click(); burger.focus(); }
    });
  }

  /* popups: a link with data-open-dialog="id" opens <dialog id="id">.
     The link keeps its own href (e.g. tel:) as a fallback if dialogs aren't supported. */
  function wireDialog(dlg) { // close buttons + click outside the box to close (Escape works on its own)
    if (dlg._wired) return; dlg._wired = true;
    $$('[data-close-dialog]', dlg).forEach(function (b) { b.addEventListener('click', function () { dlg.close(); }); });
    dlg.addEventListener('click', function (e) {
      if (e.target !== dlg) return;
      var r = dlg.getBoundingClientRect();
      if (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom) dlg.close();
    });
  }
  $$('[data-open-dialog]').forEach(function (link) {
    var dlg = document.getElementById(link.getAttribute('data-open-dialog'));
    if (!dlg || typeof dlg.showModal !== 'function') return;
    wireDialog(dlg);
    link.addEventListener('click', function (e) { e.preventDefault(); dlg.showModal(); });
  });

  /* seasonal popups: <dialog data-season="12,1,2"> opens by itself during those months (Norman, OK time),
     once per visit: it won't come back when the visitor returns to the home page, only after they close the tab and come back later.
     To preview it any time of year, add ?preview-popup to the address, e.g. index.html?preview-popup */
  $$('dialog[data-season]').forEach(function (dlg) {
    if (typeof dlg.showModal !== 'function') return;
    var month;
    try { month = Number(new Intl.DateTimeFormat('en-US', { month: 'numeric', timeZone: 'America/Chicago' }).format(new Date())); }
    catch (e) { month = new Date().getMonth() + 1; }
    var preview = /[?&]preview-popup\b/.test(location.search);
    var inSeason = dlg.getAttribute('data-season').split(',').map(Number).indexOf(month) > -1;
    if (!inSeason && !preview) return;
    var key = 'popup-seen-' + dlg.id, seen = false;
    try { seen = !!sessionStorage.getItem(key); } catch (e) {}
    if (seen && !preview) return;
    wireDialog(dlg);
    function open() {
      setTimeout(function () { // wait for the book loader to fade out
        if (dlg.open) return;
        dlg.showModal();
        try { sessionStorage.setItem(key, '1'); } catch (e) {}
      }, 700);
    }
    whenLoaderGone(open);
  });

  /* footer year */
  $$('[data-year]').forEach(function (el) { el.textContent = new Date().getFullYear(); });

  /* "Open today" hours (Norman, OK time) */
  function fmt(h) { h = h % 24; return h === 0 ? '12am' : h === 12 ? '12pm' : h < 12 ? h + 'am' : (h - 12) + 'pm'; }
  $$('[data-today]').forEach(function (el) {
    var key = el.getAttribute('data-today'); var hrs = HOURS[key]; if (!hrs) return;
    var day;
    try { day = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].indexOf(new Intl.DateTimeFormat('en-US', { weekday: 'short', timeZone: 'America/Chicago' }).format(new Date())); }
    catch (e) { day = new Date().getDay(); }
    var t = hrs[day]; el.textContent = fmt(t[0]) + ' – ' + fmt(t[1]);
  });

  /* weekly hours list (Visit section), Monday first; days in a row with the same hours are grouped ("Mon–Thu") */
  $$('[data-hours]').forEach(function (el) {
    var hrs = HOURS[el.getAttribute('data-hours')]; if (!hrs) return;
    var names = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'], order = [1, 2, 3, 4, 5, 6, 0], lines = [], start = 0;
    for (var k = 1; k <= order.length; k++) {
      var a = hrs[order[start]], b = k < order.length ? hrs[order[k]] : null;
      if (b && a[0] === b[0] && a[1] === b[1]) continue;
      var days = names[order[start]] + (k - 1 > start ? '–' + names[order[k - 1]] : '');
      lines.push(days + ' ' + fmt(a[0]) + '–' + fmt(a[1]));
      start = k;
    }
    el.textContent = lines.join('\n');
  });

  /* opening hours for Google (schema.org JSON-LD in the home page <head>), from HOURS. Days with the same hours share one entry;
     closing after midnight is written as the next day's time (e.g. opens 11:00, closes 02:00), which is how Google expects it. */
  $$('script[type="application/ld+json"][data-schema-hours]').forEach(function (s) {
    var hrs = HOURS[s.getAttribute('data-schema-hours')], data;
    if (!hrs) return;
    try { data = JSON.parse(s.textContent); } catch (e) { return; }
    var days = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'], specs = {};
    var hhmm = function (h) { h = h % 24; return (h < 10 ? '0' : '') + h + ':00'; };
    hrs.forEach(function (t, d) {
      var k = hhmm(t[0]) + '-' + hhmm(t[1]);
      (specs[k] = specs[k] || { '@type': 'OpeningHoursSpecification', dayOfWeek: [], opens: hhmm(t[0]), closes: hhmm(t[1]) }).dayOfWeek.push(days[d]);
    });
    data.openingHoursSpecification = Object.keys(specs).map(function (k) { return specs[k]; });
    s.textContent = JSON.stringify(data, null, 2);
  });

  /* home hero carousel (mobile) */
  $$('[data-carousel]').forEach(function (c) {
    var slides = $$('.photo', c), dots = $$('.dots button', c), i = 0, timer;
    function show(n) { i = n; slides.forEach(function (s, k) { s.classList.toggle('on', k === n); }); dots.forEach(function (d, k) { d.setAttribute('aria-current', String(k === n)); }); }
    dots.forEach(function (d, k) { d.addEventListener('click', function () { show(k); clearInterval(timer); }); });
    if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) timer = setInterval(function () { show((i + 1) % slides.length); }, 5000);
  });

  /* "Inside The Library" photo carousel: advances on its own every few seconds and loops.
     The arrows are a manual override; using them (or touching/hovering the photos) pauses autoplay briefly.
     The pause button stops it for good (WCAG 2.2.2); keyboard focus inside the gallery also holds it still. */
  $$('[data-slider]').forEach(function (track) {
    var sec = track.closest('section'), slides = $$('.slide', track);
    var prev = $('[data-slider-prev]', sec), next = $('[data-slider-next]', sec), count = $('[data-slider-count]', sec);
    var toggle = $('[data-slider-toggle]', sec), icon = toggle && $('[data-slider-icon]', toggle);
    var DELAY = 2500, RESUME = 6000, timer = null, resumeT = null, hovering = false, focused = false;
    var still = window.matchMedia('(prefers-reduced-motion: reduce)').matches, stopped = still;
    slides.forEach(function (s, k) { s.setAttribute('aria-label', (k + 1) + ' of ' + slides.length); });
    function setToggle() {
      if (!toggle) return;
      toggle.setAttribute('aria-label', stopped ? 'Play slideshow' : 'Pause slideshow');
      if (icon) icon.textContent = stopped ? '▶' : '❚❚';
      if (count) count.setAttribute('aria-live', stopped ? 'polite' : 'off'); // don't chatter while it auto-advances
    }
    if (toggle) toggle.addEventListener('click', function () {
      stopped = !stopped; clearTimeout(resumeT); clearInterval(timer); timer = null;
      if (!stopped) play(); setToggle();
    });
    track.addEventListener('focusout', function (e) { if (!track.contains(e.relatedTarget)) { focused = false; } });
    setToggle();
    function step() { return slides.length > 1 ? slides[1].offsetLeft - slides[0].offsetLeft : track.clientWidth; }
    function max() { return track.scrollWidth - track.clientWidth - 2; }
    function update() {
      var i = Math.round(track.scrollLeft / step());
      if (track.scrollLeft >= max()) i = slides.length - 1; // last "page" counts as the last photo
      if (count) count.textContent = (Math.min(i, slides.length - 1) + 1) + ' / ' + slides.length;
    }
    function go(dir) { // wraps around at either end
      if (dir > 0 && track.scrollLeft >= max()) track.scrollTo({ left: 0, behavior: 'smooth' });
      else if (dir < 0 && track.scrollLeft <= 2) track.scrollTo({ left: track.scrollWidth, behavior: 'smooth' });
      else track.scrollBy({ left: dir * step(), behavior: 'smooth' });
    }
    function play() { if (stopped || timer) return; timer = setInterval(function () { if (!hovering && !focused && !document.hidden) { if (count) count.setAttribute('aria-live', 'off'); go(1); } }, DELAY); }
    function pause() { clearInterval(timer); timer = null; clearTimeout(resumeT); resumeT = setTimeout(play, RESUME); }
    if (prev) prev.addEventListener('click', function () { pause(); go(-1); if (count) count.setAttribute('aria-live', 'polite'); });
    if (next) next.addEventListener('click', function () { pause(); go(1); if (count) count.setAttribute('aria-live', 'polite'); });
    track.addEventListener('mouseenter', function () { hovering = true; });
    track.addEventListener('mouseleave', function () { hovering = false; });
    track.addEventListener('touchstart', pause, { passive: true });
    track.addEventListener('focusin', function () { focused = true; pause(); });
    track.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);
    update(); play();
  });

  /* ===== drink list + food menu: built from content/drinks.js and content/menu.js =====
     The owner edits those two files; nothing in the page HTML needs to change. */
  var me = document.currentScript && document.currentScript.src;
  var ROOT = me ? me.replace(/assets\/js\/site\.js(\?.*)?$/, '') : '../'; // site root, so paths work from any page and from file://
  var DEFAULT_PHOTO = 'interior/pour-2.jpg';
  function el(tag, cls, text) { var e = document.createElement(tag); if (cls) e.className = cls; if (text) e.textContent = text; return e; }
  function str(v) { return v == null ? '' : String(v).trim(); }
  function link(href) { href = str(href); return /^([a-z]+:|\/\/|#)/i.test(href) ? href : ROOT + href; }
  function photoUrl(p) { p = str(p) || DEFAULT_PHOTO; return /^([a-z]+:|\/\/)/i.test(p) ? p : ROOT + 'images/media/' + encodeURI(p); }
  function oops(box, what, file) { // shown instead of a blank list if a content file has a typo
    var p = el('p', 'dmore', 'Sorry, the ' + what + ' could not load right now. ');
    var a = el('a', null, 'See the PDF menu'); a.href = ROOT + 'menus/the-library-menu.pdf'; p.appendChild(a);
    box.appendChild(p);
    if (window.console) console.error('[The Library] Could not read ' + file + '. Check it for a missing comma or quote mark near the last change.');
  }

  var DRINKS = window.DRINKS;
  $$('[data-drink-list]').forEach(function (box) {
    var key = box.getAttribute('data-drink-list'), list = DRINKS && DRINKS[key];
    if (!Array.isArray(list)) { oops(box, 'drink list', 'content/drinks.js'); return; }
    list = list.filter(function (d) { return d && str(d.name); });
    list.forEach(function (d, k) {
      var name = str(d.name), style = str(d.style), note = str(d.note), detail = [note, style].filter(Boolean).join(' · ');
      var b = el('button', 'drow'); b.type = 'button'; b.setAttribute('aria-pressed', String(k === 0));
      b.setAttribute('data-name', name); b.setAttribute('data-detail', detail); b.setAttribute('data-price', str(d.price));
      b.setAttribute('data-img', photoUrl(d.photo)); if (str(d.website)) b.setAttribute('data-url', link(d.website));
      var first = el('span'); first.appendChild(el('span', 'dn', name));
      if (note) first.appendChild(el('span', 'dm d-only', note));
      if (detail) first.appendChild(el('span', 'dm m-only', detail));
      b.appendChild(first); b.appendChild(el('span', 'da', style)); b.appendChild(el('span', 'db', str(d.price))); b.appendChild(el('span', 'mk'));
      box.appendChild(b);
    });
  });
  if (DRINKS) {
    $$('[data-drink-count]').forEach(function (c) { // tab counts and "N beers on tap" (home page); HTML number is the no-JS fallback
      var list = DRINKS[c.getAttribute('data-drink-count')];
      if (Array.isArray(list)) c.textContent = list.filter(function (d) { return d && str(d.name); }).length;
    });
    $$('[data-mio-list]').forEach(function (e) { // "pick any 4 of A, B or C": built from drafts marked madeInOklahoma
      var names = (DRINKS.draft || []).filter(function (d) { return d && d.madeInOklahoma === true && str(d.name); }).map(function (d) { return str(d.name); });
      var p = e.closest('p'); if (!names.length) { if (p) p.hidden = true; return; }
      e.textContent = names.length > 1 ? names.slice(0, -1).join(', ') + ' or ' + names[names.length - 1] : names[0];
    });
  }

  $$('[data-menu]').forEach(function (wrap) {
    var MENU = window.MENU, chips = $('[data-chips]');
    if (!Array.isArray(MENU)) { oops(wrap, 'menu', 'content/menu.js'); return; }
    MENU.filter(function (s) { return s && str(s.section); }).forEach(function (s, k) {
      var id = 'menu-' + k, sec = el('section', 'msec'), head = el('div', 'mhead'), items = el('div', 'mitems');
      sec.id = id; head.appendChild(el('h2', null, str(s.section)));
      if (str(s.linkText) && str(s.linkTo)) {
        var a = el('a', null, str(s.linkText) + ' '), arrow = el('span', null, '→'); arrow.setAttribute('aria-hidden', 'true');
        a.href = link(s.linkTo); a.appendChild(arrow); head.appendChild(a);
      }
      sec.appendChild(head);
      if (str(s.note)) sec.appendChild(el('p', 'mnote', str(s.note)));
      (s.items || []).forEach(function (it) {
        if (!it || !str(it.name)) return;
        var m = el('div', 'mitem'), t = el('div', 't');
        t.appendChild(el('h3', 'n', str(it.name))); if (str(it.description)) t.appendChild(el('div', 'd', str(it.description)));
        m.appendChild(t); m.appendChild(el('span', 'p', str(it.price))); items.appendChild(m);
      });
      sec.appendChild(items); wrap.appendChild(sec);
      if (chips) { var c = el('a', 'chip', str(s.section)); c.href = '#' + id; c.setAttribute('aria-current', String(k === 0)); chips.appendChild(c); }
    });
  });

  /* drinks: tabs + selectable rows */
  $$('[data-tabs]').forEach(function (list) {
    var tabs = $$('[role="tab"]', list);
    function select(t) {
      tabs.forEach(function (x) { var on = x === t; x.setAttribute('aria-selected', String(on)); x.tabIndex = on ? 0 : -1; document.getElementById(x.getAttribute('aria-controls')).hidden = !on; });
    }
    tabs.forEach(function (t, k) {
      t.addEventListener('click', function () { select(t); });
      t.addEventListener('keydown', function (e) {
        var n = e.key === 'ArrowRight' ? k + 1 : e.key === 'ArrowLeft' ? k - 1 : e.key === 'Home' ? 0 : e.key === 'End' ? tabs.length - 1 : null; if (n === null) return;
        var nt = tabs[(n + tabs.length) % tabs.length]; select(nt); nt.focus(); e.preventDefault();
      });
    });
  });
  $$('.dpanel').forEach(function (panel) {
    var rows = $$('.drow', panel), aside = $('.daside', panel);
    var mobile = window.matchMedia('(max-width: 820px)');
    function feature(r) { // show a drink in the side panel
      if (!aside) return;
      $('[data-f="name"]', aside).textContent = r.getAttribute('data-name');
      $('[data-f="detail"]', aside).textContent = r.getAttribute('data-detail');
      $('[data-f="price"]', aside).textContent = r.getAttribute('data-price');
      var src = r.getAttribute('data-img'), box = $('.photo', aside);
      if (src && box) { // swap the featured photo; a missing file is hidden (the grey label shows) and logged
        var img = $('img', box);
        if (!img) {
          img = document.createElement('img');
          img.onerror = function () { this.hidden = true; if (window.console) console.warn('[The Library] Photo not found: ' + this.src + '. Check the photo name in content/drinks.js matches the file exactly (capital letters, spaces, .jpg/.jpeg).'); };
          img.onload = function () { this.hidden = false; };
          box.appendChild(img);
        }
        img.src = src; img.alt = r.getAttribute('data-name');
      }
      var a = $('[data-f="url"]', aside), url = r.getAttribute('data-url');
      if (a) { a.hidden = !url; if (url) a.href = url; } // no brewer (e.g. Random Rotator) hides the button
    }
    if (rows[0]) feature(rows[0]); else if (aside) aside.hidden = true;
    rows.forEach(function (r) {
      r.addEventListener('click', function () {
        var wasOn = r.getAttribute('aria-pressed') === 'true';
        rows.forEach(function (x) { x.setAttribute('aria-pressed', 'false'); var d = x.nextElementSibling; if (d && d.classList.contains('dinline')) d.classList.remove('open'); });
        if (mobile.matches && wasOn) return; // tap again to collapse on phones
        r.setAttribute('aria-pressed', 'true');
        var det = r.nextElementSibling; if (det && det.classList.contains('dinline')) det.classList.add('open');
        feature(r);
      });
    });
  });

  /* menu: highlight the section chip while scrolling */
  $$('[data-chips]').forEach(function (bar) {
    var chips = $$('.chip', bar);
    if (!chips.length) return; // menu didn't load
    var secs = chips.map(function (c) { return document.getElementById(c.getAttribute('href').slice(1)); });
    var sticky = bar.closest('.chipbar') || bar, lock = null;
    function setChipsH() { document.documentElement.style.setProperty('--chips-h', sticky.offsetHeight + 'px'); }
    setChipsH(); window.addEventListener('resize', setChipsH);
    function mark(k) {
      chips.forEach(function (c, j) { c.setAttribute('aria-current', String(j === k)); });
      var c = chips[k]; if (c) bar.scrollTo({ left: c.offsetLeft - bar.offsetLeft - 16, behavior: 'smooth' });
    }
    function onScroll() {
      if (lock) { clearTimeout(lock); lock = setTimeout(function () { lock = null; }, 150); return; } // ignore the jump a chip click causes
      // a section counts as current once its top passes just below the sticky chip bar
      var top = sticky.getBoundingClientRect().bottom + 40, k = 0;
      secs.forEach(function (s, j) { if (s && s.getBoundingClientRect().top <= top) k = j; });
      if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2) k = secs.length - 1; // bottom of page = last section
      if (chips[k].getAttribute('aria-current') !== 'true') mark(k);
    }
    chips.forEach(function (c, k) {
      c.addEventListener('click', function () { mark(k); clearTimeout(lock); lock = setTimeout(function () { lock = null; }, 150); });
    });
    window.addEventListener('scroll', onScroll, { passive: true });
  });

  /* ===== forms ===== */
  function setErr(el, msg) {
    if (!el) return;
    var id = el.id ? el.id + '-err' : null, box = id && document.getElementById(id);
    if (box) box.textContent = msg || '';
    el.setAttribute('aria-invalid', msg ? 'true' : 'false');
  }
  function groupErr(form, name, msg) { var b = $('[data-err="' + name + '"]', form); if (b) b.textContent = msg || ''; }
  /* data: optional object sent as JSON (field order = order in the email); otherwise the raw form fields are sent */
  function send(kind, form, data) {
    /* spam trap: a hidden field ([data-hp]) people never see, but bots fill in. If it has a value,
       act as if it was sent (so the bot learns nothing) and send nothing. */
    var trap = form && $('[data-hp]', form);
    if (trap && trap.value) { if (window.console) console.info('[The Library] ' + kind + ' form: spam trap filled, nothing sent.'); return Promise.resolve(true); }
    var url = FORM_ENDPOINTS[kind];
    if (!url) { if (window.console) console.info('[The Library] No endpoint set for the ' + kind + ' form, so nothing was sent. Add one in assets/js/site.js.'); return Promise.resolve(true); }
    /* Google Forms: send the answers to the form's entry IDs. Google doesn't let the page read its reply
       ('no-cors'), so if the request goes out, it counts as sent. A list (checkboxes) sends one value per box. */
    if (data && url.indexOf('docs.google.com/forms') > -1) {
      var fields = new URLSearchParams(), ids = GOOGLE_FORM_FIELDS[kind] || {};
      Object.keys(ids).forEach(function (k) {
        if (data[k] == null || data[k] === '') return;
        [].concat(data[k]).forEach(function (one) { fields.append(ids[k], one); });
      });
      return fetch(url, { method: 'POST', mode: 'no-cors', body: fields })
        .then(function () { return true; })
        .catch(function (err) { if (window.console) console.warn('[The Library] ' + kind + ' form could not reach Google Forms: ' + err); return false; });
    }
    var opts = data
      ? { method: 'POST', body: JSON.stringify(data), headers: { 'Content-Type': 'application/json', Accept: 'application/json' } }
      : { method: 'POST', body: new FormData(form), headers: { Accept: 'application/json' } };
    return fetch(url, opts)
      .then(function (r) { return r.json().catch(function () { return {}; }).then(function (j) {
        var ok = r.ok && j.success !== false && j.success !== 'false';
        if (!ok && window.console) console.warn('[The Library] ' + kind + ' form not sent (HTTP ' + r.status + '): ' + (j.message || 'no reason given'));
        return ok;
      }); })
      .catch(function (err) {
        if (window.console) console.warn('[The Library] ' + kind + ' form could not reach the server' + (location.protocol === 'file:' ? ': the page is open as a local file. Serve it from a web server (e.g. VS Code Live Server) instead.' : ': ' + err));
        return false;
      });
  }
  function done(form, values) {
    var wrap = form.parentNode, ok = $('[role="status"]', wrap);
    $$('[data-echo]', ok).forEach(function (e) { e.textContent = values[e.getAttribute('data-echo')] || ''; });
    form.hidden = true; ok.hidden = false; ok.setAttribute('tabindex', '-1'); ok.focus();
  }
  function failed(form) { alert('Sorry, your message could not be sent. Please try again, or call the restaurant.'); }
  function bindReset(form) {
    var ok = $('[role="status"]', form.parentNode), b = ok && $('[data-reset]', ok);
    if (b) b.addEventListener('click', function () { form.reset(); form.hidden = false; ok.hidden = true; if (form._onReset) form._onReset(); var f = $('input:not([type="hidden"]):not([data-hp])', form); if (f) f.focus(); });
  }

  /* newsletter */
  $$('[data-form="newsletter"]').forEach(function (form) {
    var input = $('input[type="email"]', form), msg = $('#nl-msg', form);
    input.addEventListener('input', function () { msg.textContent = ''; input.setAttribute('aria-invalid', 'false'); });
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      if (!EMAIL.test(input.value.trim())) { msg.textContent = 'Enter a valid email address, like name@example.com.'; input.setAttribute('aria-invalid', 'true'); input.focus(); return; }
      send('newsletter', form).then(function (ok) { if (ok) done(form, { email: input.value.trim() }); else failed(form); });
    });
  });

  /* contact */
  $$('[data-form="contact"]').forEach(function (form) {
    var q = new URLSearchParams(location.search).get('for');
    if (q) { var pre = $('input[name="for"][value="' + q + '"]', form); if (pre) pre.checked = true; }
    var msg = $('#c-msg', form), count = $('[data-count]', form);
    msg.addEventListener('input', function () { count.textContent = msg.value.length + ' / 1000'; setErr(msg, ''); });
    $$('input', form).forEach(function (i) { i.addEventListener('input', function () { setErr(i, ''); }); i.addEventListener('change', function () { groupErr(form, i.name, ''); }); });
    form._onReset = function () { count.textContent = '0 / 1000'; var t = $('input[name="topic"][value="General"]', form); if (t) t.checked = true; };
    bindReset(form);
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var first = $('#c-first', form), email = $('#c-email', form), bad = null;
      setErr(first, first.value.trim() ? '' : 'Enter your first name.'); if (!first.value.trim()) bad = bad || first;
      var eok = EMAIL.test(email.value.trim()); setErr(email, eok ? '' : 'Enter an email like name@example.com.'); if (!eok) bad = bad || email;
      var who = $('input[name="for"]', form) || { value: 'The Library' };
      var mok = msg.value.trim().length >= 10; setErr(msg, mok ? '' : 'Write a message of at least 10 characters.'); if (!mok) bad = bad || msg;
      if (bad) { bad.focus(); return; }
      var topic = $('input[name="topic"]:checked', form), v = function (id) { return $(id, form).value.trim(); };
      var payload = {   // keys match GOOGLE_FORM_FIELDS at the top of this file
        First: v('#c-first'),
        Last: v('#c-last') || 'Not given',   // Last Name is required in the Google Form
        Email: email.value.trim(),
        Phone: v('#c-phone') || 'Not given',
        Topic: topic ? topic.value : 'General',
        Message: msg.value.trim()
      };
      send('contact', form, payload).then(function (ok) { if (ok) done(form, { first: first.value.trim(), email: email.value.trim() }); else failed(form); });
    });
  });

  /* job application (4 steps) */
  $$('[data-form="application"]').forEach(function (form) {
    var steps = $$('.astep', form), step = 0;
    var labels = $$('[data-steps] li').map(function (li) { return li.textContent.replace(/^\d+/, '').trim(); });
    var back = $('[data-back]', form), next = $('[data-next]', form), bars = $$('.stepbar .bars i', form), stepLabel = $('[data-steplabel]', form), announce = $('[data-step-announce]', form);
    var DAYS = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];
    function shifts(day) { return checked('shift-' + day); }
    function val(n) { var el = form.elements[n]; return el ? (el.value || '').trim() : ''; }
    function checked(n) { return $$('input[name="' + n + '"]:checked', form).map(function (i) { return i.value; }); }
    function show(n) {
      step = n;
      steps.forEach(function (s, k) { s.hidden = k !== n; });
      $$('[data-steps] li').forEach(function (li, k) { li.className = k < n ? 'done' : k === n ? 'cur' : ''; li.firstChild.textContent = k < n ? '✓' : String(k + 1); if (k === n) li.setAttribute('aria-current', 'step'); else li.removeAttribute('aria-current'); });
      bars.forEach(function (b, k) { b.classList.toggle('on', k <= n); });
      stepLabel.textContent = 'Step ' + (n + 1) + ' of 4 · ' + labels[n];
      if (announce) announce.textContent = 'Step ' + (n + 1) + ' of 4: ' + labels[n]; // tell screen-reader users the step changed
      back.hidden = n === 0; next.textContent = n === 3 ? 'Submit application' : 'Continue';
      if (n === 3) review();
      var apply = document.getElementById('apply'); if (apply && apply.getBoundingClientRect().top < 0) apply.scrollIntoView({ behavior: 'smooth' });
    }
    function review() {
      var dl = $('[data-review]', form); dl.innerHTML = '';   // the review list; cleared so Back then Continue doesn't duplicate rows
      var brief = function (s) { return s.length > 60 ? s.slice(0, 57).trim() + '…' : s; };
      var start = val('start'), startText = '';
      if (start) { var p = start.split('-'); startText = new Date(+p[0], p[1] - 1, +p[2]).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }); }
      var rows = [['Name', (val('first') + ' ' + val('last')).trim(), 0], ['Email', val('email'), 0], ['Phone', val('phone'), 0], ['Position', val('position'), 1]]
        .concat(DAYS.map(function (d) { return [d, shifts(d).join(', ') || 'Not available', 1]; }))
        .concat([['Availability notes', val('availability') || 'None', 1], ['Start date', startText || 'Not given', 1], ['Hours per week', val('hours') || 'Not given', 1],
          ['Age', checked('age').join('').replace('-', '–'), 1], ['Work authorization', checked('workauth')[0] || 'Not given', 1],
          ['Experience', val('experience') ? 'Added' : 'None', 2], ['Résumé link', val('resume') || 'None', 2],
          ['Felony', brief(val('felony')) || 'Not given', 2], ['Removed from a position', brief(val('removed')) || 'Not given', 2], ['Physical limitations', brief(val('disability')) || 'Not given', 2],
          ['Permission to verify', checked('verify')[0] || 'Not given', 2], ['Referred by', val('referral') || 'Not given', 2]]);
      rows.forEach(function (r) {
        var d = document.createElement('div'), dt = document.createElement('dt'), dd = document.createElement('dd'), a = document.createElement('a');
        dt.textContent = r[0]; dd.textContent = r[1] || '—'; a.href = '#apply'; a.textContent = 'Edit'; a.setAttribute('aria-label', 'Edit ' + r[0]);
        a.addEventListener('click', function (e) { e.preventDefault(); show(r[2]); });
        d.appendChild(dt); d.appendChild(dd); d.appendChild(a); dl.appendChild(d);
      });
    }
    function validate(n) {
      var bad = null;
      if (n === 0) {
        [['first', 'Enter your first name.', function (v) { return !!v; }], ['last', 'Enter your last name.', function (v) { return !!v; }],
         ['email', 'Enter an email like name@example.com.', function (v) { return EMAIL.test(v); }], ['phone', 'Enter a 10-digit phone number.', function (v) { return v.replace(/\D/g, '').length >= 10; }]]
          .forEach(function (c) { var el = $('#app-' + c[0], form), ok = c[2](el.value.trim()); setErr(el, ok ? '' : c[1]); if (!ok) bad = bad || el; });
      }
      if (n === 1) {
        var role = val('position'), age = checked('age')[0];
        groupErr(form, 'position', role ? '' : 'Choose a position.'); $('#app-role', form).setAttribute('aria-invalid', role ? 'false' : 'true'); if (!role) bad = bad || $('#app-role', form);
        /* days can be left blank (not available), but an applicant needs at least one shift somewhere in the week */
        var any = DAYS.some(function (d) { return shifts(d).length; });
        groupErr(form, 'shifts', any ? '' : 'Pick at least one shift you can work.');
        if (!any) bad = bad || $('input[name="shift-Monday"]', form);
        /* start date: the browser reports a half-typed date as empty, so say "full date" */
        var sd = $('#app-start', form), se = sd.value ? '' : (sd.validity && sd.validity.badInput) ? 'Enter a full date.' : 'Choose the date you could start.';
        setErr(sd, se); if (se) bad = bad || sd;
        var hrs = $('#app-hours', form), he = hrs.value.trim() ? '' : 'Enter how many hours a week you want.';
        setErr(hrs, he); if (he) bad = bad || hrs;
        var ae = !age ? 'Choose your age range.' : (role === 'Bartender' && age !== '21+') ? 'Bar roles require applicants to be 21 or older.' : age === 'Under 18' ? 'Applicants must be 18 or older.' : '';
        groupErr(form, 'age', ae); if (ae) bad = bad || $('input[name="age"]', form);
        var wa = checked('workauth')[0];
        groupErr(form, 'workauth', wa ? '' : 'Choose Yes or No.'); if (!wa) bad = bad || $('input[name="workauth"]', form);
      }
      if (n === 2) {
        var link = $('#app-resume', form), lv = link.value.trim();
        if (lv && !/^https?:\/\//i.test(lv) && /\.[a-z]{2,}/i.test(lv)) { lv = 'https://' + lv; link.value = lv; } // accept "drive.google.com/…"
        var le = lv && !/^https?:\/\/[^\s.]+\.[^\s]+$/i.test(lv) ? 'Paste a full link, like https://drive.google.com/…' : '';
        setErr(link, le); if (le) bad = link;
        ['felony', 'removed', 'disability'].forEach(function (k) { // required by the Google Form: "No" is a fine answer
          var el = $('#app-' + k, form), ok = !!el.value.trim();
          setErr(el, ok ? '' : 'Answer "No", or explain.'); if (!ok) bad = bad || el;
        });
        var vf = checked('verify')[0];
        groupErr(form, 'verify', vf ? '' : 'Choose Yes or No.'); if (!vf) bad = bad || $('input[name="verify"]', form);
      }
      if (bad) bad.focus();
      return !bad;
    }
    $$('input,select,textarea', form).forEach(function (i) { i.addEventListener('input', function () { setErr(i, ''); }); i.addEventListener('change', function () { groupErr(form, i.name.indexOf('shift-') === 0 ? 'shifts' : i.name, ''); if (i.id === 'app-role') i.setAttribute('aria-invalid', 'false'); }); });
    back.addEventListener('click', function () { show(Math.max(0, step - 1)); });
    form._onReset = function () { show(0); };
    bindReset(form);
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      if (!validate(step)) return;
      if (step < 3) { show(step + 1); return; }
      next.disabled = true;
      var payload = {   // keys match GOOGLE_FORM_FIELDS.application at the top of this file
        First: val('first'), Last: val('last'), Email: val('email'), Phone: val('phone'),
        Position: val('position'),
        Availability: val('availability'),
        Hours: val('hours'),
        Age: checked('age')[0],
        WorkAuth: checked('workauth')[0],
        Felony: val('felony'), Removed: val('removed'), Disability: val('disability'),
        Experience: val('experience'),
        Resume: val('resume'),
        Verify: checked('verify')[0],
        Referral: val('referral')
      };
      if (val('start')) { var sp = val('start').split('-'); payload.StartYear = sp[0]; payload.StartMonth = String(+sp[1]); payload.StartDay = String(+sp[2]); }   // "2027-01-05" -> 2027, 1, 5
      DAYS.forEach(function (d) { payload[d] = shifts(d); });   // e.g. Monday: ['Opening shift', 'Closing shift']
      send('application', form, payload).then(function (ok) { next.disabled = false; if (ok) done(form, { first: val('first') || 'there' }); else failed(form); });
    });
  });
})();
