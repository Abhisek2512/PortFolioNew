(function () {
  'use strict';
  var $ = function (s, c) { return (c || document).querySelector(s); };
  var $$ = function (s, c) { return Array.prototype.slice.call((c || document).querySelectorAll(s)); };
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var RESUME = 'resueme/Solar_Energy_Engineer_Abhishek.pdf';

  /* ---------- DATA ---------- */
  var ICONS = {
    survey: '<circle cx="12" cy="10" r="3"/><path d="M12 21s7-6.2 7-11a7 7 0 1 0-14 0c0 4.8 7 11 7 11z"/>',
    plan: '<rect x="4" y="3" width="16" height="18" rx="2"/><path d="M8 8h8M8 12h8M8 16h5"/>',
    design: '<path d="M3 21l6-2 11-11-4-4L5 15z"/><path d="M14 6l4 4"/>',
    material: '<path d="M3 7l9-4 9 4-9 4z"/><path d="M3 7v10l9 4 9-4V7"/><path d="M12 11v10"/>',
    structure: '<path d="M3 20h18M6 20V9l6-5 6 5v11"/><path d="M10 20v-6h4v6"/>',
    module: '<path d="M4 6h16l-2 12H6z"/><path d="M9 6l-1 12M15 6l1 12M5 12h14"/>',
    cable: '<path d="M13 2L4 14h7l-1 8 9-12h-7z"/>',
    inverter: '<rect x="4" y="4" width="16" height="16" rx="2"/><path d="M8 14c1.5-3 2.5-3 4 0s2.5 3 4 0M8 9h3"/>',
    test: '<circle cx="12" cy="12" r="9"/><path d="M8 12l3 3 5-6"/>',
    handover: '<path d="M5 13l4 4L19 7"/><path d="M3 21h18"/>',
    amc: '<path d="M14.7 6.3a4 4 0 0 0-5.4 5.4L3 18l3 3 6.3-6.3a4 4 0 0 0 5.4-5.4l-2.4 2.4-2.6-.6-.6-2.6z"/>'
  };
  var STEPS = [
    ['Site Survey', 'survey', 'Measure roof or land, check shading, structure and electrical readiness, and collect the data planning depends on.'],
    ['Technical Planning', 'plan', 'Turn survey data into an execution plan with scope, schedule and milestones.'],
    ['Design Coordination', 'design', 'Work with the design team so drawings match what is possible on site.'],
    ['Material & Procurement Coordination', 'material', 'Align material needs with procurement so work is not held up at site.'],
    ['Structure Installation', 'structure', 'Supervise mounting structures against approved drawings and quality standards.'],
    ['Solar Module Installation', 'module', 'Oversee module placement, alignment and safe handling on the structures.'],
    ['DC/AC Electrical Work', 'cable', 'Supervise DC/AC cabling, ACDB/DCDB, earthing and electrical terminations.'],
    ['Inverter Installation', 'inverter', 'Coordinate inverter installation and configuration with the electrical team.'],
    ['Testing & Commissioning', 'test', 'Polarity, continuity and insulation-resistance checks, then inverter commissioning and troubleshooting.'],
    ['Project Handover', 'handover', 'Final inspection, documentation and handover to the client.'],
    ['AMC & O&M', 'amc', 'Preventive maintenance, inspections and fault rectification to keep the plant performing.']
  ];
  // Only facts from the resume / brief are filled in. Empty fields are not shown.
  var PROJECTS = [
    { t: '50 kW Rooftop Solar Commissioning', when: 'Feb 2025 – Mar 2025', tags: ['Rooftop PV', 'Commissioning', 'Reporting'],
      short: 'Supported rooftop solar installation and commissioning from setup through reporting.',
      f: { Overview: 'Supported rooftop solar installation and commissioning from setup through reporting.', Technologies: 'Solar PV modules, inverter, DC/AC electrical infrastructure' } },
    { t: '4.8 MW Ground-Mounted Solar Project', when: 'Nanukheda, Madhya Pradesh', tags: ['Ground-mount', 'DC/AC', 'Earthing', 'Testing'],
      short: 'Electrical site engineering: DC/AC installation, cable laying, testing, earthing and inverter commissioning support.',
      f: { Overview: '4.8 MW ground-mounted solar power plant at Nanukheda, Madhya Pradesh, with Solarsure.', 'My contribution': 'Supervised DC and AC electrical installation (cable laying, trenching, dressing, termination); polarity, continuity and insulation-resistance testing; earthing of modules, inverters, lightning arresters and transformers; pre-commissioning inspections; inverter commissioning support; coordination with civil, mechanical and commissioning teams.', Role: 'Electrical Site Engineer' } },
    { t: 'Solar Generation Performance Improvement', when: 'Paranjape Autocast Pvt. Ltd.', tags: ['Monitoring', 'RCA', 'SCADA'],
      short: 'Rooftop solar generation improved from 1.98 to 3.82 units/kWp/day (+92.9%).',
      f: { Overview: 'Daily monitoring of rooftop solar generation, with corrective actions on low-generation issues.', 'My contribution': 'Monitored performance through SCADA and web portals, ran root-cause analysis for low generation and breakdowns, and supported inverter trip and string-fault troubleshooting.', Outcome: 'Generation improved from 1.98 to 3.82 units/kWp/day, a 92.9% increase.' } },
    { t: 'Vending Machine with Payment Integration', when: 'Oct 2023 – Present (per resume)', tags: ['Embedded', 'Payments', 'Team lead'],
      short: 'Designed and developed a vending machine with an integrated payment system.',
      f: { Overview: 'Designed and implemented a vending machine with an integrated payment system.', 'My contribution': 'Led the team that developed it.', Outcome: 'Won first prize (per resume).' } },
    { t: 'Smart Plant Watering System', when: 'Jul 2021 – Oct 2021', tags: ['Arduino', 'Sensors', 'IoT'],
      short: 'Automated watering system driven by soil-moisture sensing.',
      f: { Overview: 'Implemented an automated watering system based on soil moisture.', Outcome: 'Demonstrated sensor integration and control systems.' } }
  ];
  var SKILLS = {
    'Solar PV Execution': ['Rooftop Solar Installation', 'Ground-Mounted Solar Projects', 'Site Survey', 'Project Planning', 'Project Scheduling', 'Installation Supervision', 'Solar Module Installation', 'Structure Installation', 'Project Handover'],
    'Electrical Engineering': ['DC/AC Cabling', 'ACDB/DCDB', 'Electrical Termination', 'Earthing Systems', 'Inverter Installation', 'Inverter Commissioning', 'Polarity Testing', 'Continuity Testing', 'Insulation Resistance Testing'],
    'AMC & O&M': ['Preventive Maintenance', 'Breakdown Support', 'Fault Rectification', 'Root Cause Analysis', 'Plant Inspections', 'Troubleshooting', 'Maintenance Documentation'],
    'Renewable Energy': ['Solar PV Systems', 'Wind Energy Monitoring', 'SCADA Monitoring', 'Solar Generation Monitoring', 'Performance Analysis', 'Renewable Energy Operations'],
    'Project Management': ['Site Coordination', 'Project Scheduling', 'Progress Monitoring', 'Material Coordination', 'Technical Reporting', 'Team Coordination', 'Client Communication'],
    'Technical & Software': ['Microsoft Excel', 'Python', 'Java', 'HTML', 'CSS', 'JavaScript', 'Arduino', 'IoT']
  };
  var GALLERY = [
    ['assets/img/site-1.webp', 'DC cable testing on site'], ['assets/img/site-2.webp', 'Electrical testing & readings'],
    ['assets/img/site-3.webp', 'Cable work beside mounting structures'], ['assets/img/site-4.webp', 'Cable testing on site'],
    ['assets/img/solar-hill.webp', 'Solar array'], ['assets/img/rooftop-sunset.webp', 'Rooftop solar at sunset']
  ];
  var CERTS = [
    ['assets/img/cert-html.webp', 'Introduction to Cloud Development with HTML, CSS, and JavaScript — edX Verified Certificate'],
    ['assets/img/cert-python.webp', 'Python Basics for Data Science — edX Verified Certificate'],
    ['assets/img/cert-java.webp', 'Java Basic Certification — HackerRank']
  ];

  function esc(s) { var d = document.createElement('div'); d.textContent = s; return d.innerHTML; }

  /* ---------- BUILD DYNAMIC SECTIONS ---------- */
  var lc = $('#lc');
  lc.innerHTML = '<i class="lc-prog" id="lcProg"></i>' + STEPS.map(function (s, i) {
    return '<li class="lc-step reveal" data-i="' + i + '"><span class="lc-node"><svg viewBox="0 0 24 24" aria-hidden="true">' + ICONS[s[1]] + '</svg></span><h3><small>' + String(i + 1).padStart(2, '0') + '</small>' + esc(s[0]) + '</h3><p>' + esc(s[2]) + '</p></li>';
  }).join('');

  $('#projectGrid').innerHTML = PROJECTS.map(function (p, i) {
    return '<button type="button" class="proj-card reveal" data-p="' + i + '" aria-label="Open details: ' + esc(p.t) + '"><span class="proj-no">0' + (i + 1) + '</span><h3>' + esc(p.t) + '</h3><p class="when">' + esc(p.when) + '</p><p>' + esc(p.short) + '</p><span class="chips">' + p.tags.map(function (t) { return '<span>' + esc(t) + '</span>'; }).join('') + '</span></button>';
  }).join('');

  var tabs = $('#skillTabs'), panel = $('#skillPanel'), keys = Object.keys(SKILLS);
  tabs.innerHTML = keys.map(function (k, i) { return '<button type="button" role="tab" id="tab' + i + '" aria-selected="' + (i === 0) + '" aria-controls="skillPanel" tabindex="' + (i === 0 ? 0 : -1) + '">' + esc(k) + '</button>'; }).join('');
  function showSkills(i) {
    $$('button', tabs).forEach(function (b, j) { b.setAttribute('aria-selected', j === i); b.tabIndex = j === i ? 0 : -1; });
    panel.setAttribute('aria-labelledby', 'tab' + i);
    panel.innerHTML = SKILLS[keys[i]].map(function (s) { return '<span>' + esc(s) + '</span>'; }).join('');
    if (window.gsap && !reduce) gsap.from(panel.children, { y: 12, opacity: 0, stagger: .03, duration: .4, ease: 'power2.out', clearProps: 'all' });
  }
  showSkills(0);
  tabs.addEventListener('click', function (e) { var b = e.target.closest('button'); if (b) showSkills($$('button', tabs).indexOf(b)); });
  tabs.addEventListener('keydown', function (e) {
    var bs = $$('button', tabs), i = bs.indexOf(document.activeElement); if (i < 0) return;
    var n = e.key === 'ArrowRight' ? (i + 1) % bs.length : e.key === 'ArrowLeft' ? (i - 1 + bs.length) % bs.length : -1;
    if (n >= 0) { e.preventDefault(); bs[n].focus(); showSkills(n); }
  });

  /* ---------- MODAL ---------- */
  var modal = $('#modal'), mBody = $('#mBody'), mPrev = $('#mPrev'), mNext = $('#mNext'), lastFocus = null, set = null, idx = 0;
  function openModal(html, items, i) {
    lastFocus = document.activeElement; set = items || null; idx = i || 0;
    mBody.innerHTML = html; modal.hidden = false; document.body.style.overflow = 'hidden';
    mPrev.hidden = mNext.hidden = !(set && set.length > 1);
    $('#mClose').focus();
  }
  function imgHtml(it) { return '<img class="big" src="' + it[0] + '" alt="' + esc(it[1]) + '"><p class="cap">' + esc(it[1]) + '</p>'; }
  function step(d) { if (!set) return; idx = (idx + d + set.length) % set.length; mBody.innerHTML = imgHtml(set[idx]); }
  function closeModal() { modal.hidden = true; mBody.innerHTML = ''; document.body.style.overflow = ''; if (lastFocus) lastFocus.focus(); }
  $('#mClose').addEventListener('click', closeModal);
  mPrev.addEventListener('click', function () { step(-1); });
  mNext.addEventListener('click', function () { step(1); });
  modal.addEventListener('click', function (e) { if (e.target === modal) closeModal(); });
  document.addEventListener('keydown', function (e) {
    if (modal.hidden) return;
    if (e.key === 'Escape') closeModal();
    else if (e.key === 'ArrowLeft') step(-1);
    else if (e.key === 'ArrowRight') step(1);
    else if (e.key === 'Tab') { // focus trap
      var f = $$('button:not([hidden]),a[href]', modal); if (!f.length) return;
      var first = f[0], last = f[f.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    }
  });
  $('#masonry').addEventListener('click', function (e) { var b = e.target.closest('button[data-i]'); if (b) { var i = +b.dataset.i; openModal(imgHtml(GALLERY[i]), GALLERY, i); } });
  $$('.cert').forEach(function (b) { b.addEventListener('click', function () { var i = +b.dataset.cert; openModal(imgHtml(CERTS[i]), CERTS, i); }); });
  $('#projectGrid').addEventListener('click', function (e) {
    var b = e.target.closest('.proj-card'); if (!b) return;
    var p = PROJECTS[+b.dataset.p];
    var dl = Object.keys(p.f).map(function (k) { return '<div><dt>' + esc(k) + '</dt><dd>' + esc(p.f[k]) + '</dd></div>'; }).join('');
    openModal('<article class="pd"><span class="proj-no">PROJECT 0' + (+b.dataset.p + 1) + '</span><h3>' + esc(p.t) + '</h3><p class="when">' + esc(p.when) + '</p><div class="chips">' + p.tags.map(function (t) { return '<span>' + esc(t) + '</span>'; }).join('') + '</div><dl>' + dl + '</dl></article>');
  });
  $('#openResume').addEventListener('click', function () {
    // Mobile browsers do not render PDFs in iframes: open the file directly there.
    if (window.matchMedia('(max-width: 820px)').matches || /Android|iPhone|iPad/i.test(navigator.userAgent)) { window.open(RESUME, '_blank', 'noopener'); return; }
    openModal('<iframe src="' + RESUME + '" title="Resume PDF preview"></iframe>');
  });

  /* ---------- CHATBOT ---------- */
  var cTog = $('#chatToggle'), cPan = $('#chatPanel'), cFrame = $('#chatFrame');
  function chat(open) {
    cPan.hidden = !open; cTog.setAttribute('aria-expanded', open); cTog.setAttribute('aria-label', open ? 'Close chat' : 'Open chat');
    if (open && !cFrame.src) cFrame.src = cFrame.dataset.src;
  }
  cTog.addEventListener('click', function () { chat(cPan.hidden); });
  $('#closeChat').addEventListener('click', function () { chat(false); cTog.focus(); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && !cPan.hidden && modal.hidden) { chat(false); cTog.focus(); } });

  /* ---------- NAV ---------- */
  var nav = $('#nav'), burger = $('#burger'), menu = $('#menu');
  function onScroll() { nav.classList.toggle('stuck', window.scrollY > 24); }
  window.addEventListener('scroll', onScroll, { passive: true }); onScroll();
  burger.addEventListener('click', function () {
    var open = menu.classList.toggle('open'); burger.setAttribute('aria-expanded', open);
    burger.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
  });
  $$('a', menu).forEach(function (a) { a.addEventListener('click', function () { menu.classList.remove('open'); burger.setAttribute('aria-expanded', 'false'); }); });
  if ('IntersectionObserver' in window) {
    var links = $$('#menu a'), io = new IntersectionObserver(function (es) {
      es.forEach(function (en) { if (en.isIntersecting) links.forEach(function (l) { l.classList.toggle('active', l.getAttribute('href') === '#' + en.target.id); }); });
    }, { rootMargin: '-45% 0px -50% 0px' });
    $$('main section[id]').forEach(function (s) { io.observe(s); });
  }
  $('#yr').textContent = new Date().getFullYear();

  /* ---------- CURSOR GLOW ---------- */
  var cur = $('#cursor');
  if (!reduce && window.matchMedia('(pointer: fine)').matches) {
    window.addEventListener('pointermove', function (e) { cur.classList.add('on'); cur.style.transform = 'translate(' + e.clientX + 'px,' + e.clientY + 'px)'; }, { passive: true });
  }

  /* ---------- LOADER + ANIMATION ---------- */
  var loader = $('#loader');
  function finish() { loader.classList.add('done'); }
  function countUp(el) {
    var end = parseFloat(el.dataset.count), dec = +el.dataset.dec || 0, o = { v: 0 };
    gsap.to(o, { v: end, duration: 1.6, ease: 'power2.out', onUpdate: function () { el.textContent = o.v.toFixed(dec); }, onComplete: function () { el.textContent = end.toFixed(dec); } });
  }
  function fillBars() { $$('.fill').forEach(function (f) { f.style.width = f.dataset.w + '%'; }); }

  function init() {
    if (reduce || !window.gsap || !window.ScrollTrigger) { // static, fully visible
      fillBars(); finish(); return;
    }
    gsap.registerPlugin(ScrollTrigger);
    document.documentElement.classList.add('js-anim');
    var tl = gsap.timeline({ delay: 1.0, onStart: finish });
    tl.from('.hero-name .line>span', { yPercent: 110, duration: 1, stagger: .12, ease: 'power4.out' })
      .from('.hero-role,.hero-tags,.hero-head,.hero-sub,.cta .btn,.social', { y: 24, opacity: 0, stagger: .07, duration: .7, ease: 'power3.out', clearProps: 'all' }, '-=.6')
      .from('.hero-photo', { scale: .92, opacity: 0, duration: .9, ease: 'power3.out', clearProps: 'all' }, '-=.9')
      .from('.eyebrow:first-child', { opacity: 0, duration: .5 }, 0);
    gsap.to('.hero-bg img', { yPercent: 8, ease: 'none', scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true } });

    // text reveal for headings (line mask by word)
    $$('.split').forEach(function (h) {
      var words = h.textContent.trim().split(/\s+/);
      h.setAttribute('aria-label', h.textContent.trim());
      h.innerHTML = words.map(function (w) { return '<span aria-hidden="true" style="display:inline-block;overflow:hidden;vertical-align:top"><span class="w" style="display:inline-block">' + esc(w) + '&nbsp;</span></span>'; }).join('');
      gsap.from($$('.w', h), { yPercent: 110, duration: .8, stagger: .06, ease: 'power3.out', scrollTrigger: { trigger: h, start: 'top 88%', once: true } });
    });

    ScrollTrigger.batch('.reveal', {
      start: 'top 90%', once: true,
      onEnter: function (els) { gsap.to(els, { opacity: 1, y: 0, stagger: .1, duration: .8, ease: 'power3.out', overwrite: true }); }
    });
    gsap.set('.reveal', { y: 32 });

    // image parallax
    $$('.about-visual img').forEach(function (img) {
      gsap.fromTo(img, { yPercent: -6, scale: 1.12 }, { yPercent: 6, ease: 'none', scrollTrigger: { trigger: img.parentNode, start: 'top bottom', end: 'bottom top', scrub: true } });
    });

    // stats + comparison
    $$('.stat [data-count]').forEach(function (el) { ScrollTrigger.create({ trigger: el, start: 'top 90%', once: true, onEnter: function () { countUp(el); } }); });
    ScrollTrigger.create({ trigger: '#compare', start: 'top 80%', once: true, onEnter: function () {
      $$('.fill').forEach(function (f, i) { gsap.to(f, { width: f.dataset.w + '%', duration: 1.4, delay: i * .4, ease: 'power3.out' }); });
      countUp($('.delta [data-count]'));
    } });

    // lifecycle progress
    var prog = $('#lcProg'), bar = $('#lcBar'), pct = $('#lcPct'), num = $('#lcNum'), nm = $('#lcName'), steps = $$('.lc-step');
    function setStage(i, p) {
      steps.forEach(function (s, j) { s.classList.toggle('on', j <= i); });
      num.textContent = String(i + 1).padStart(2, '0'); nm.textContent = STEPS[i][0]; pct.textContent = Math.round(p * 100) + '%'; bar.style.width = (p * 100) + '%';
    }
    ScrollTrigger.create({ trigger: '#lc', start: 'top 60%', end: 'bottom 60%', scrub: true, onUpdate: function (self) {
      var p = self.progress, i = Math.min(STEPS.length - 1, Math.floor(p * STEPS.length));
      var h = lc.offsetHeight - 40; prog.style.height = (p * h) + 'px'; setStage(i, p);
    } });
    ScrollTrigger.refresh();
  }

  // hide loader after a short cinematic beat; always release it even if scripts fail
  window.addEventListener('load', function () { init(); setTimeout(finish, 2600); });
  if (document.readyState === 'complete') { init(); setTimeout(finish, 2600); }

  /* ---------- CONTACT FORM ---------- */
  var form = $('#cf'), statusEl = $('#cstatus'), btn = $('#cbtn'), MAIL = 'abhisheknashirkar4321@gmail.com';
  function check(el) {
    var v = el.value.trim(), msg = '';
    if (!v) msg = 'This field is required.';
    else if (el.minLength > 0 && v.length < el.minLength) msg = 'Please enter at least ' + el.minLength + ' characters.';
    else if (el.type === 'email' && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v)) msg = 'Enter a valid email address.';
    el.closest('.f').classList.toggle('bad', !!msg);
    $('.err[data-for="' + el.id + '"]').textContent = msg; el.setAttribute('aria-invalid', !!msg);
    return !msg;
  }
  $$('input,textarea', form).forEach(function (el) { if (el.name !== '_gotcha') el.addEventListener('blur', function () { check(el); }); });
  form.addEventListener('submit', function (e) {
    e.preventDefault(); statusEl.className = 'status'; statusEl.textContent = '';
    var fields = $$('input:not(.hp),textarea', form), ok = fields.map(check).every(Boolean);
    if (!ok) { statusEl.className = 'status no'; statusEl.textContent = 'Please fix the highlighted fields.'; var bad = $('.bad input,.bad textarea', form); if (bad) bad.focus(); return; }
    if ($('.hp', form).value) return; // bot
    var data = { name: form.name.value.trim(), email: form.email.value.trim(), subject: form.subject.value.trim(), message: form.message.value.trim() };
    var endpoint = form.dataset.endpoint;
    if (!endpoint) { // no backend configured: be honest, hand off to the visitor's mail app
      var body = encodeURIComponent(data.message + '\n\n— ' + data.name + ' (' + data.email + ')');
      statusEl.className = 'status'; statusEl.textContent = 'Opening your email app to send this message. If nothing opens, write to ' + MAIL + '.';
      window.location.href = 'mailto:' + MAIL + '?subject=' + encodeURIComponent(data.subject) + '&body=' + body; return;
    }
    btn.disabled = true; btn.textContent = 'Sending…';
    fetch(endpoint, { method: 'POST', headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' }, body: JSON.stringify(data) })
      .then(function (r) { if (!r.ok) throw new Error('HTTP ' + r.status); form.reset(); statusEl.className = 'status ok'; statusEl.textContent = 'Message sent. Thank you — I will reply soon.'; })
      .catch(function () { statusEl.className = 'status no'; statusEl.textContent = 'Could not send. Please email ' + MAIL + ' directly.'; })
      .then(function () { btn.disabled = false; btn.textContent = 'Send Message'; });
  });
})();
