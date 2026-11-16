/* The Library Bar & Grill — site behaviour (no libraries needed) */

/* ===== Form settings =====
   Paste a form endpoint for each form to make it send real submissions.
   Free option: create forms at https://formspree.io and paste their URLs, e.g. 'https://formspree.io/f/abcdwxyz'.
   While an endpoint is empty, the form validates and shows its success message but sends nothing. */
var FORM_ENDPOINTS = {
  newsletter: '',
  contact: 'https://formsubmit.co/ajax/kendall.cousins.05@gmail.com', // emails each message via FormSubmit
  application: 'https://formsubmit.co/ajax/kendall.cousins.05@gmail.com' // emails each application (with résumé) via FormSubmit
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
  }

  /* popups: a link with data-open-dialog="id" opens <dialog id="id">.
     The link keeps its own href (e.g. tel:) as a fallback if dialogs aren't supported. */
  $$('[data-open-dialog]').forEach(function (link) {
    var dlg = document.getElementById(link.getAttribute('data-open-dialog'));
    if (!dlg || typeof dlg.showModal !== 'function') return;
    link.addEventListener('click', function (e) { e.preventDefault(); dlg.showModal(); });
    $$('[data-close-dialog]', dlg).forEach(function (b) { b.addEventListener('click', function () { dlg.close(); }); });
    dlg.addEventListener('click', function (e) { // click outside the box to close
      if (e.target !== dlg) return;
      var r = dlg.getBoundingClientRect();
      if (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom) dlg.close();
    });
  });

  /* footer year */
  $$('[data-year]').forEach(function (el) { el.textContent = new Date().getFullYear(); });

  /* current month on the on tap "Updated monthly" badge, e.g. "Nov 2026" */
  $$('[data-month-year]').forEach(function (el) {
    el.textContent = new Date().toLocaleDateString('en-US', { month: 'short', year: 'numeric' });
  });

  /* "Open today" hours (Norman, OK time) */
  function fmt(h) { h = h % 24; return h === 0 ? '12am' : h === 12 ? '12pm' : h < 12 ? h + 'am' : (h - 12) + 'pm'; }
  $$('[data-today]').forEach(function (el) {
    var key = el.getAttribute('data-today'); var hrs = HOURS[key]; if (!hrs) return;
    var day;
    try { day = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].indexOf(new Intl.DateTimeFormat('en-US', { weekday: 'short', timeZone: 'America/Chicago' }).format(new Date())); }
    catch (e) { day = new Date().getDay(); }
    var t = hrs[day]; el.textContent = fmt(t[0]) + ' – ' + fmt(t[1]);
  });

  /* home hero carousel (mobile) */
  $$('[data-carousel]').forEach(function (c) {
    var slides = $$('.photo', c), dots = $$('.dots button', c), i = 0, timer;
    function show(n) { i = n; slides.forEach(function (s, k) { s.classList.toggle('on', k === n); }); dots.forEach(function (d, k) { d.setAttribute('aria-current', String(k === n)); }); }
    dots.forEach(function (d, k) { d.addEventListener('click', function () { show(k); clearInterval(timer); }); });
    if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) timer = setInterval(function () { show((i + 1) % slides.length); }, 5000);
  });

  /* "Inside The Library" photo carousel: advances on its own every few seconds and loops.
     The arrows are a manual override; using them (or touching/hovering the photos) pauses autoplay briefly. */
  $$('[data-slider]').forEach(function (track) {
    var sec = track.closest('section'), slides = $$('.slide', track);
    var prev = $('[data-slider-prev]', sec), next = $('[data-slider-next]', sec), count = $('[data-slider-count]', sec);
    var DELAY = 2500, RESUME = 6000, timer = null, resumeT = null, hovering = false;
    var still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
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
    function play() { if (still || timer) return; timer = setInterval(function () { if (!hovering && !document.hidden) go(1); }, DELAY); }
    function pause() { clearInterval(timer); timer = null; clearTimeout(resumeT); resumeT = setTimeout(play, RESUME); }
    if (prev) prev.addEventListener('click', function () { pause(); go(-1); });
    if (next) next.addEventListener('click', function () { pause(); go(1); });
    track.addEventListener('mouseenter', function () { hovering = true; });
    track.addEventListener('mouseleave', function () { hovering = false; });
    track.addEventListener('touchstart', pause, { passive: true });
    track.addEventListener('focusin', pause);
    track.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);
    update(); play();
  });

  /* drinks: build the lists, counts and flight list from DRINKS (assets/js/drinks.js) */
  var DRINK_LISTS = window.DRINKS || {};
  function el(tag, cls, text) { var e = document.createElement(tag); if (cls) e.className = cls; if (text != null) e.textContent = text; return e; }
  $$('[data-drinks]').forEach(function (spot) {
    var list = DRINK_LISTS[spot.getAttribute('data-drinks')] || [], root = spot.getAttribute('data-root') || '';
    list.forEach(function (d, i) {
      var detail = [d.note, d.style].filter(Boolean).join(' · ');
      var b = el('button', 'drow'); b.type = 'button';
      b.setAttribute('aria-pressed', String(i === 0));
      b.setAttribute('data-name', d.name); b.setAttribute('data-detail', detail); b.setAttribute('data-price', d.price || '');
      if (d.img) b.setAttribute('data-img', root + d.img);
      if (d.url) b.setAttribute('data-url', d.url);
      var t = el('span'); t.appendChild(el('span', 'dn', d.name));
      if (d.note) t.appendChild(el('span', 'dm d-only', d.note));
      if (detail) t.appendChild(el('span', 'dm m-only', detail));
      b.appendChild(t); b.appendChild(el('span', 'da', d.style || '')); b.appendChild(el('span', 'db', d.price || '')); b.appendChild(el('span', 'mk'));
      spot.parentNode.insertBefore(b, spot);
    });
    spot.parentNode.removeChild(spot);
  });
  $$('[data-drink-count]').forEach(function (n) { var list = DRINK_LISTS[n.getAttribute('data-drink-count')]; if (list) n.textContent = list.length; });
  $$('[data-flights]').forEach(function (p) {
    var names = (DRINK_LISTS.drafts || []).filter(function (d) { return d.flight; }).map(function (d) { return d.name; });
    if (!names.length) { p.hidden = true; return; }
    var last = names.pop();
    p.textContent = 'MIO (Made in Oklahoma) beer flights: pick any 4 of ' + (names.length ? names.join(', ') + ' or ' : '') + last + '. Price will vary slightly.';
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
        var n = e.key === 'ArrowRight' ? k + 1 : e.key === 'ArrowLeft' ? k - 1 : null; if (n === null) return;
        var nt = tabs[(n + tabs.length) % tabs.length]; select(nt); nt.focus(); e.preventDefault();
      });
    });
  });
  $$('.dpanel').forEach(function (panel) {
    var rows = $$('.drow', panel), aside = $('.daside', panel);
    var mobile = window.matchMedia('(max-width: 820px)');
    function feature(r) { // show a drink in the photo panel beside the list
      $('[data-f="name"]', aside).textContent = r.getAttribute('data-name');
      $('[data-f="detail"]', aside).textContent = r.getAttribute('data-detail');
      $('[data-f="price"]', aside).textContent = r.getAttribute('data-price');
      var src = r.getAttribute('data-img'), box = $('.photo', aside);
      if (src && box) { // swap the featured photo (img is re-created if an earlier one failed to load)
        var img = $('img', box);
        if (!img) { img = document.createElement('img'); img.onerror = function () { this.remove(); }; box.appendChild(img); }
        img.src = src; img.alt = r.getAttribute('data-name');
      }
      var link = $('[data-f="url"]', aside), url = r.getAttribute('data-url');
      if (link) { link.hidden = !url; if (url) link.href = url; } // no brewer (e.g. Random Rotator) hides the button
    }
    var first = $('.drow[aria-pressed="true"]', panel); if (aside && first) feature(first);
    rows.forEach(function (r) {
      r.addEventListener('click', function () {
        var wasOn = r.getAttribute('aria-pressed') === 'true';
        rows.forEach(function (x) { x.setAttribute('aria-pressed', 'false'); var d = x.nextElementSibling; if (d && d.classList.contains('dinline')) d.classList.remove('open'); });
        if (mobile.matches && wasOn) return; // tap again to collapse on phones
        r.setAttribute('aria-pressed', 'true');
        var det = r.nextElementSibling; if (det && det.classList.contains('dinline')) det.classList.add('open');
        if (aside) feature(r);
      });
    });
  });

  /* menu: highlight the section chip while scrolling */
  $$('[data-chips]').forEach(function (bar) {
    var chips = $$('.chip', bar);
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
    var url = FORM_ENDPOINTS[kind];
    if (!url) { if (window.console) console.info('[The Library] No endpoint set for the ' + kind + ' form, so nothing was sent. Add one in assets/js/site.js.'); return Promise.resolve(true); }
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
    if (b) b.addEventListener('click', function () { form.reset(); form.hidden = false; ok.hidden = true; if (form._onReset) form._onReset(); var f = $('input', form); if (f) f.focus(); });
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
      var payload = {
        _subject: 'Contact: ' + who.value + ', ' + (topic ? topic.value : 'General'),
        _replyto: email.value.trim(),   // hitting Reply answers the sender
        _template: 'table',
        _captcha: 'false',
        Name: (v('#c-first') + ' ' + v('#c-last')).trim(),
        Email: email.value.trim(),
        Phone: v('#c-phone') || 'Not given',
        Message: msg.value.trim()
      };
      send('contact', form, payload).then(function (ok) { if (ok) done(form, { first: first.value.trim(), email: email.value.trim() }); else failed(form); });
    });
  });

  /* job application (4 steps) */
  $$('[data-form="application"]').forEach(function (form) {
    var steps = $$('.astep', form), step = 0;
    var labels = $$('[data-steps] li').map(function (li) { return li.textContent.replace(/^\d+/, '').trim(); });
    var back = $('[data-back]', form), next = $('[data-next]', form), bars = $$('.stepbar .bars i', form), stepLabel = $('[data-steplabel]', form);
    var file = $('[data-resume]', form), fileLabel = $('[data-resume-label]', form), fileDefault = fileLabel.innerHTML;
    function val(n) { var el = form.elements[n]; return el ? (el.value || '').trim() : ''; }
    function checked(n) { return $$('input[name="' + n + '"]:checked', form).map(function (i) { return i.value; }); }
    function show(n) {
      step = n;
      steps.forEach(function (s, k) { s.hidden = k !== n; });
      $$('[data-steps] li').forEach(function (li, k) { li.className = k < n ? 'done' : k === n ? 'cur' : ''; li.firstChild.textContent = k < n ? '✓' : String(k + 1); if (k === n) li.setAttribute('aria-current', 'step'); else li.removeAttribute('aria-current'); });
      bars.forEach(function (b, k) { b.classList.toggle('on', k <= n); });
      stepLabel.textContent = 'Step ' + (n + 1) + ' of 4 · ' + labels[n];
      back.hidden = n === 0; next.textContent = n === 3 ? 'Submit application' : 'Continue';
      if (n === 3) review();
      var apply = document.getElementById('apply'); if (apply && apply.getBoundingClientRect().top < 0) apply.scrollIntoView({ behavior: 'smooth' });
    }
    function review() {
      var f = file.files && file.files[0];
      var rows = [['Name', (val('first') + ' ' + val('last')).trim(), 0], ['Email', val('email'), 0], ['Phone', val('phone'), 0],['Position', val('position'), 1], ['Days', checked('days').join(', '), 1], ['Age', checked('age').join(''), 1], ['Résumé', f ? f.name : 'Not attached', 2]];
      var dl = $('[data-review]', form); dl.innerHTML = '';
      rows.forEach(function (r) {
        var d = document.createElement('div'), dt = document.createElement('dt'), dd = document.createElement('dd'), a = document.createElement('a');
        dt.textContent = r[0]; dd.textContent = r[1] || '—'; a.href = '#apply'; a.textContent = 'Edit';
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
        var role = val('position'), days = checked('days'), age = checked('age')[0];
        groupErr(form, 'position', role ? '' : 'Choose a position.'); $('#app-role', form).setAttribute('aria-invalid', role ? 'false' : 'true'); if (!role) bad = bad || $('#app-role', form);
        groupErr(form, 'days', days.length ? '' : 'Pick at least one day.'); if (!days.length) bad = bad || $('input[name="days"]', form);
        var ae = !age ? 'Choose your age range.' : (role === 'Bartender' && age !== '21+') ? 'Bar roles require applicants to be 21 or older.' : age === 'Under 18' ? 'Applicants must be 18 or older.' : '';
        groupErr(form, 'age', ae); if (ae) bad = bad || $('input[name="age"]', form);
      }
      if (n === 2) {
        var f = file.files && file.files[0], fe = f && f.size > 5 * 1024 * 1024 ? 'That file is over 5 MB. Choose a smaller one.' : '';
        groupErr(form, 'resume', fe); if (fe) bad = file;
      }
      if (bad) bad.focus();
      return !bad;
    }
    $$('input,select,textarea', form).forEach(function (i) { i.addEventListener('input', function () { setErr(i, ''); }); i.addEventListener('change', function () { groupErr(form, i.name, ''); if (i.id === 'app-role') i.setAttribute('aria-invalid', 'false'); }); });
    file.addEventListener('change', function () { var f = file.files[0]; fileLabel.innerHTML = f ? '<b style="color:var(--ok)">✓</b>&nbsp;' + f.name.replace(/[<>&]/g, '') + ' · ' + Math.max(1, Math.round(f.size / 1024)) + ' KB' : fileDefault; });
    back.addEventListener('click', function () { show(Math.max(0, step - 1)); });
    form._onReset = function () { fileLabel.innerHTML = fileDefault; show(0); };
    bindReset(form);
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      if (!validate(step)) return;
      if (step < 3) { show(step + 1); return; }
      next.disabled = true;
      send('application', form).then(function (ok) { next.disabled = false; if (ok) done(form, { first: val('first') || 'there' }); else failed(form); });
    });
  });
})();
