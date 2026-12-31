/* ==========================================================================
   APP — behaviour modules. Each module is independent: if one throws, the
   rest of the page still works. Content comes from content.js and markup
   from components.js.
   ========================================================================== */
(function () {
  'use strict';

  const D = window.PORTFOLIO_CONTENT;
  const UI = window.PortfolioUI;
  const { esc, icon } = UI;

  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)');
  const get = (obj, path) => path.split('.').reduce((o, k) => (o == null ? o : o[k]), obj);
  const validEmail = (s) => /^[^\s@\[\]]+@[^\s@\[\]]+\.[^\s@\[\]]+$/.test(s || '');

  /* ---------- Toast (used when a placeholder link is clicked) ---------- */
  let toastTimer;
  function toast(msg) {
    const el = $('#toast');
    el.textContent = msg;
    el.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.remove('show'), 3600);
  }
  document.addEventListener('click', (e) => {
    const t = e.target.closest('[data-empty]');
    if (t) {
      e.preventDefault();
      toast(t.dataset.empty);
    }
  });

  /* ---------- Reveal on scroll (elements are visible at rest) ---------- */
  const io =
    'IntersectionObserver' in window
      ? new IntersectionObserver(
          (entries) =>
            entries.forEach((en) => {
              if (en.isIntersecting) {
                en.target.classList.add('seen');
                io.unobserve(en.target);
              }
            }),
          { threshold: 0.12 },
        )
      : null;
  function observeReveals(root = document) {
    $$('.reveal:not(.seen)', root).forEach((el) =>
      io && !reduce.matches ? io.observe(el) : el.classList.add('seen'),
    );
  }

  /* ---------- Text bindings: <span data-bind="profile.name"> ---------- */
  function bindText() {
    $$('[data-bind]').forEach((el) => {
      el.textContent = get(D, el.dataset.bind) ?? '';
    });
    document.title = `${D.profile.name} — Portfolio`;
    $('#year').textContent = new Date().getFullYear();
  }

  /* ---------- Hero ---------- */
  function renderHero() {
    $('#roles').innerHTML = D.profile.roles
      .map((r) => `<span>${esc(r)}</span>`)
      .join('<i class="sep" aria-hidden="true"></i>');

    const resume = UI.link({
      href: D.profile.resumeUrl,
      label: 'Download Résumé',
      cls: 'btn ghost',
      ico: 'download',
      hint: 'Résumé link isn’t set yet. Add it in js/content.js (profile.resumeUrl).',
    });
    $('#resume-hero').outerHTML = resume;

    initMarquee();
    initGravity();
  }

  /* ---------- Tech marquee: right-to-left, seamless at any width ---------- */
  function initMarquee() {
    const track = $('#marquee');
    const box = track.parentElement;
    const seq = (hidden) =>
      `<ul class="seq" ${hidden ? 'aria-hidden="true"' : ''}>${D.techStack.map((t) => `<li>${UI.techMark(t)}${esc(t.name)}</li>`).join('')}</ul>`;
    const SPEED = 55; // px per second

    function fit() {
      track.style.animation = 'none';
      track.innerHTML = seq(false);
      const seqW = track.firstElementChild.getBoundingClientRect().width;
      if (!seqW) return;
      const copies = Math.ceil(box.clientWidth / seqW) + 1; // always wider than the window + one loop
      track.innerHTML = seq(false) + Array.from({ length: copies }, () => seq(true)).join('');
      const speed = reduce.matches ? SPEED * 0.4 : SPEED;
      track.style.setProperty('--shift', `${seqW}px`);
      track.style.setProperty('--dur', `${seqW / speed}s`);
      void track.offsetWidth; // restart the animation cleanly
      track.style.animation = '';
    }
    fit();
    let t;
    const refit = () => {
      clearTimeout(t);
      t = setTimeout(fit, 150);
    };
    window.addEventListener('resize', refit);
    window.addEventListener('load', fit);
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(fit);
  }

  /* ---------- Floating logos pulled into the greeting ----------
     Every tile follows a continuous inward spiral: slow at the rim, faster as it
     nears the centre (like falling into a well), shrinking and fading until it
     vanishes into "Hello", then it fades back in at the rim. Phase-based, so
     there are no pauses or jumps; transform + opacity only. */
  function initGravity() {
    const layer = $('#float-layer');
    const hero = layer.parentElement;
    const tiles = D.techStack; // every logo in content.js floats, so new ones appear automatically
    layer.innerHTML = tiles.map((t) => `<span class="ftile">${UI.techMark(t)}</span>`).join('');
    const els = $$('.ftile', layer);
    const N = els.length;
    const golden = 0.6180339887;
    const S = els.map((el, i) => ({
      el,
      phase: (i * golden) % 1, // staggered, never in lockstep
      theta: (i / N) * Math.PI * 2 + 0.4, // spread around the rim
      dur: (15 + (i % 4) * 2.2) * Math.max(1, N / 10), // seconds per fall (slower when there are many logos, so the hero stays calm)
      swirl: (i % 2 ? 1 : -1) * (0.9 + (i % 3) * 0.25), // turns clockwise or counter
    }));
    let W = 0,
      H = 0,
      last = 0,
      raf = 0,
      visible = true;
    const measure = () => {
      const r = layer.getBoundingClientRect();
      W = r.width;
      H = r.height;
    };
    measure();
    if ('ResizeObserver' in window) new ResizeObserver(measure).observe(layer);
    else window.addEventListener('resize', measure);

    const smooth = (a, b, x) => {
      const t = Math.min(1, Math.max(0, (x - a) / (b - a)));
      return t * t * (3 - 2 * t);
    };
    function frame(now) {
      raf = requestAnimationFrame(frame);
      if (!visible) {
        last = now;
        return;
      }
      const dt = Math.min(0.05, (now - last) / 1000 || 0);
      last = now;
      const k = reduce.matches ? 0.4 : 1;
      const cx = W / 2,
        cy = H * 0.42; // centre of the greeting
      const rx = W * 0.46,
        ry = H * 0.44;
      for (const s of S) {
        s.phase = (s.phase + (dt * k) / s.dur) % 1;
        const p = s.phase;
        const r = 1 - p * p; // accelerating fall toward the centre
        const a = s.theta + s.swirl * Math.PI * 2 * p * 0.55; // gentle spiral
        const x = cx + Math.cos(a) * rx * r;
        const y = cy + Math.sin(a) * ry * r;
        const scale = 0.25 + 0.75 * (1 - p * p * p);
        const alpha = smooth(0, 0.14, p) * (1 - smooth(0.78, 1, p));
        s.el.style.transform = `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0) translate(-50%, -50%) scale(${scale.toFixed(3)})`;
        s.el.style.opacity = alpha.toFixed(3);
      }
    }
    if ('IntersectionObserver' in window)
      new IntersectionObserver(([e]) => {
        visible = e.isIntersecting;
      }).observe(hero);
    raf = requestAnimationFrame((t) => {
      last = t;
      frame(t);
    });
  }

  /* ---------- Multilingual greeting ---------- */
  function initGreeter() {
    const word = $('#hello-word');
    const list = D.greetings;
    let i = 0,
      busy = false,
      paused = false;
    word.textContent = list[0].text;

    function go(n) {
      if (busy || n === i) return;
      if (reduce.matches) {
        word.textContent = list[n].text;
        i = n;
        return;
      }
      busy = true;
      const out = word.animate(
        [
          { opacity: 1, filter: 'blur(0px)', transform: 'translateY(0)' },
          { opacity: 0, filter: 'blur(14px)', transform: 'translateY(-16px)' },
        ],
        { duration: 300, easing: 'ease-in', fill: 'forwards' },
      );
      out.onfinish = () => {
        word.textContent = list[n].text;
        i = n;
        const inn = word.animate(
          [
            { opacity: 0, filter: 'blur(14px)', transform: 'translateY(16px)' },
            { opacity: 1, filter: 'blur(0px)', transform: 'translateY(0)' },
          ],
          { duration: 400, easing: 'cubic-bezier(.2,.8,.2,1)', fill: 'forwards' },
        );
        inn.onfinish = () => {
          out.cancel();
          inn.cancel();
          busy = false;
        };
      };
    }

    const main = $('.hero-main');
    ['mouseenter', 'focusin'].forEach((ev) => main.addEventListener(ev, () => (paused = true)));
    ['mouseleave', 'focusout'].forEach((ev) => main.addEventListener(ev, () => (paused = false)));
    setInterval(
      () => {
        if (!paused && !document.hidden) go((i + 1) % list.length);
      },
      reduce.matches ? 4500 : 2800,
    );
  }

  /* ---------- Day / Night theme ---------- */
  function initTheme() {
    const root = document.documentElement;
    const btn = $('#theme-toggle');
    const label = $('#theme-label');
    const meta = $('meta[name="theme-color"]');
    const apply = (theme, animate) => {
      if (animate && !reduce.matches) {
        root.classList.add('theme-anim');
        clearTimeout(apply.t);
        apply.t = setTimeout(() => root.classList.remove('theme-anim'), 900);
      }
      root.setAttribute('data-theme', theme);
      const night = theme === 'night';
      btn.setAttribute('aria-checked', String(night));
      btn.setAttribute(
        'aria-label',
        night ? 'Night mode (switch to day mode)' : 'Day mode (switch to night mode)',
      );
      label.textContent = night ? 'Night mode' : 'Day mode';
      if (meta) meta.setAttribute('content', night ? '#060a1c' : '#e8ecfa');
      try {
        localStorage.setItem('portfolio-theme', theme);
      } catch (e) {
        /* storage unavailable: theme still applies for this visit */
      }
    };
    apply(root.getAttribute('data-theme') === 'day' ? 'day' : 'night', false);
    btn.addEventListener('click', () =>
      apply(root.getAttribute('data-theme') === 'night' ? 'day' : 'night', true),
    );
    // Keep other open tabs of the site in step.
    window.addEventListener('storage', (e) => {
      if (e.key === 'portfolio-theme' && (e.newValue === 'day' || e.newValue === 'night'))
        apply(e.newValue, true);
    });
  }

  /* ---------- Clock widget ---------- */
  function initClock() {
    const t = new Intl.DateTimeFormat(undefined, { hour: 'numeric', minute: '2-digit' });
    const d = new Intl.DateTimeFormat(undefined, { weekday: 'short', month: 'short', day: 'numeric' });
    const tick = () => {
      const now = new Date();
      $('#clock-time').textContent = t.format(now);
      $('#clock-date').textContent = d.format(now);
    };
    tick();
    setInterval(tick, 15000);
  }

  /* ---------- About, skills, experience, education ---------- */
  function renderAbout() {
    const p = D.profile;
    const mailOk = validEmail(p.email);
    $('#about-card').innerHTML = `
      <div class="about-photo">${
        p.photo
          ? `<img src="${esc(p.photo)}" alt="Portrait of ${esc(p.name)}" loading="lazy">`
          : `<div class="ph portrait"><svg viewBox="0 0 120 150" aria-hidden="true"><circle cx="60" cy="56" r="26" fill="rgba(255,255,255,.18)"/><path d="M10 150c0-34 22-52 50-52s50 18 50 52z" fill="rgba(255,255,255,.14)"/></svg><span>[Your Profile Picture]</span></div>`
      }</div>
      <div class="about-info">
        <h3>${esc(p.name)}</h3>
        <p class="about-title">${esc(p.title)}</p>
        <div class="bio">${(Array.isArray(p.bio) ? p.bio : String(p.bio).split(/\n+/))
          .map((t) => t.trim())
          .filter(Boolean)
          .map((t) => `<p>${esc(t)}</p>`)
          .join('')}</div>
        <ul class="facts">
          <li>${icon('pin')}<span>${esc(p.location)}</span></li>
          <li>${icon('mail')}${
            mailOk
              ? `<a href="mailto:${esc(p.email)}">${esc(p.email)}</a>`
              : `<button type="button" class="plain-btn" data-empty="Email isn’t set yet. Add it in js/content.js (profile.email).">${esc(p.email)}</button>`
          }</li>
        </ul>
        <div class="socials">${D.socials.map(UI.social).join('')}</div>
        ${UI.link({ href: p.resumeUrl, label: 'Download Résumé', cls: 'btn ghost sm', ico: 'download', hint: 'Résumé link isn’t set yet. Add it in js/content.js (profile.resumeUrl).' })}
      </div>`;
  }

  function renderLists() {
    $('#skills-grid').innerHTML = D.skills.map(UI.skillGroup).join('');
    $('#timeline').innerHTML = D.experience.map(UI.experienceItem).join('');
    $('#edu-grid').innerHTML = D.education.map(UI.educationItem).join('');
    $('#foot-social').innerHTML = D.socials.map(UI.social).join('');
    const p = D.profile;
    $('#foot-email').innerHTML = validEmail(p.email)
      ? `<a class="foot-mail" href="mailto:${esc(p.email)}">${icon('mail')}<span>${esc(p.email)}</span></a>`
      : `<button type="button" class="foot-mail plain-btn" data-empty="Email isn’t set yet. Add it in js/content.js (profile.email).">${icon('mail')}<span>${esc(p.email)}</span></button>`;
  }

  /* ---------- Certificates: Finder-style window ---------- */
  function initCertificates() {
    $('#folder-grid').innerHTML = D.certificates.map(UI.folderTile).join('');
    $('#badge-row').innerHTML = D.badges.map(UI.badgeCard).join('');

    const dlg = $('#finder');
    dlg.innerHTML = UI.finderShell(D.certificates);
    let folder = null,
      lastTrigger = null;

    const preview = () => $('#preview', dlg);

    function showFolder(id) {
      folder = D.certificates.find((f) => f.id === id) || D.certificates[0];
      closePreview();
      $('#finder-title', dlg).textContent = folder.name;
      $('#finder-desc', dlg).textContent = folder.description;
      $('#cert-grid', dlg).innerHTML = folder.items.map(UI.certCard).join('');
      $('#finder-status', dlg).textContent =
        `${folder.items.length} ${folder.items.length === 1 ? 'item' : 'items'}`;
      $$('.finder-side button', dlg).forEach((b) => {
        const on = b.dataset.folder === folder.id;
        if (on) b.setAttribute('aria-current', 'true');
        else b.removeAttribute('aria-current');
      });
    }

    function openPreview(index) {
      const c = folder.items[index];
      $('#preview-art', dlg).innerHTML = UI.certThumb(c.thumb);
      $('#preview-title', dlg).textContent = c.title;
      $('#preview-issuer', dlg).textContent = c.issuer;
      $('#preview-date', dlg).textContent = c.date;
      $('#preview-actions', dlg).innerHTML =
        UI.link({
          href: c.verifyUrl,
          label: c.pdf ? 'Visit website' : 'Verify credential',
          cls: 'btn primary sm',
          ico: 'external',
          hint: 'Link isn’t set yet. Add it in js/content.js (verifyUrl).',
        }) +
        // Optional: `pdf` adds an "Open PDF" button for the original document.
        (c.pdf ? UI.link({ href: c.pdf, label: 'Open PDF', cls: 'btn ghost sm', ico: 'download' }) : '');
      preview().hidden = false;
      $('[data-preview-close]', dlg).focus();
    }
    function closePreview() {
      preview().hidden = true;
    }

    function open(id, trigger) {
      lastTrigger = trigger || lastTrigger;
      showFolder(id);
      if (!dlg.open) {
        dlg.showModal();
        document.documentElement.classList.add('lock');
      }
    }

    $('#folder-grid').addEventListener('click', (e) => {
      const b = e.target.closest('[data-open-folder]');
      if (b) open(b.dataset.openFolder, b);
    });

    dlg.addEventListener('click', (e) => {
      if (e.target === dlg) return dlg.close(); // click on backdrop
      if (e.target.closest('[data-close]')) return dlg.close();
      if (e.target.closest('[data-preview-close]')) {
        closePreview();
        const last = $('.cert.last', dlg);
        if (last) last.focus();
        return;
      }
      const f = e.target.closest('[data-folder]');
      if (f) {
        showFolder(f.dataset.folder);
        return;
      }
      const c = e.target.closest('[data-cert]');
      if (c) {
        $$('.cert.last', dlg).forEach((x) => x.classList.remove('last'));
        c.classList.add('last');
        openPreview(Number(c.dataset.cert));
      }
    });
    // Esc closes the preview first, then the window.
    dlg.addEventListener('cancel', (e) => {
      if (!preview().hidden) {
        e.preventDefault();
        closePreview();
      }
    });
    dlg.addEventListener('close', () => {
      document.documentElement.classList.remove('lock');
      closePreview();
      if (lastTrigger) lastTrigger.focus();
    });
  }

  /* ---------- Project gallery ---------- */
  let projectList = null; // set by initProjects, used by the viewer

  function initProjects() {
    const cats = D.projectCategories;
    const state = { cat: 'all', sub: 'all', limit: 12 };
    const PAGE = 12; // divisible by 2, 3 and 4 columns, so rows always fill
    const catLabel = (id) => (cats.find((c) => c.id === id) || {}).label || '';

    const seg = $('#cat-seg'),
      subs = $('#sub-chips'),
      grid = $('#proj-grid');
    const more = $('#proj-more'),
      count = $('#proj-count');

    function renderControls() {
      const opts = [{ id: 'all', label: 'All' }, ...cats];
      seg.innerHTML = opts
        .map(
          (o) =>
            `<button type="button" data-cat="${esc(o.id)}" aria-pressed="${o.id === state.cat}">${esc(o.label)}</button>`,
        )
        .join('');
      const cat = cats.find((c) => c.id === state.cat);
      subs.hidden = !cat;
      subs.innerHTML = cat
        ? ['all', ...cat.subs]
            .map(
              (s) =>
                `<button type="button" class="schip" data-sub="${esc(s)}" aria-pressed="${s === state.sub}">${s === 'all' ? 'All types' : esc(s)}</button>`,
            )
            .join('')
        : '';
    }

    const filtered = () =>
      D.projects
        .map((p, idx) => ({ p, idx }))
        .filter(
          ({ p }) =>
            (state.cat === 'all' || p.category === state.cat) && (state.sub === 'all' || p.sub === state.sub),
        );

    function renderGrid() {
      const all = filtered();
      const shown = all.slice(0, state.limit);
      grid.innerHTML = shown.length
        ? shown.map(({ p, idx }) => UI.projectCard(p, 215 + idx * 23, catLabel(p.category), idx)).join('')
        : '<p class="empty">No projects in this type yet.</p>';
      more.hidden = all.length <= state.limit;
      count.textContent = `${all.length} ${all.length === 1 ? 'project' : 'projects'}`;
      observeReveals(grid);
    }

    // Cards show a light copy of each image; if it hasn't been generated, fall back to the original.
    grid.addEventListener(
      'error',
      (e) => {
        const img = e.target;
        if (
          img.tagName === 'IMG' &&
          img.dataset.fallback &&
          img.getAttribute('src') !== img.dataset.fallback
        ) {
          img.src = img.dataset.fallback;
        }
      },
      true,
    );

    // Lets the viewer browse the same list the visitor is looking at, and scroll back to a card.
    projectList = {
      indices: () => filtered().map(({ idx }) => idx),
      reveal(idx) {
        const pos = filtered().findIndex((x) => x.idx === idx);
        if (pos >= state.limit) {
          state.limit = Math.ceil((pos + 1) / PAGE) * PAGE;
          renderGrid();
        }
        return $(`[data-view="${idx}"]`, grid);
      },
    };

    seg.addEventListener('click', (e) => {
      const b = e.target.closest('[data-cat]');
      if (!b) return;
      state.cat = b.dataset.cat;
      state.sub = 'all';
      state.limit = PAGE;
      renderControls();
      renderGrid();
      $(`[data-cat="${state.cat}"]`, seg).focus();
    });
    subs.addEventListener('click', (e) => {
      const b = e.target.closest('[data-sub]');
      if (!b) return;
      state.sub = b.dataset.sub;
      state.limit = PAGE;
      renderControls();
      renderGrid();
      const same = $$('[data-sub]', subs).find((x) => x.dataset.sub === state.sub);
      if (same) same.focus();
    });
    more.addEventListener('click', () => {
      state.limit += PAGE;
      renderGrid();
    });

    renderControls();
    renderGrid();
  }

  /* ---------- Design viewer ----------
     Opens a design full size (original image, uncropped). Designs with several
     pages (`pages` in content.js) get a page strip. The arrows, arrow keys and
     swipes move through every page of every design in the current filter, so
     visitors can keep browsing without going back. Closing returns to the card. */
  function initLightbox() {
    const dlg = $('#lightbox');
    const state = { list: [], d: 0, page: 0, zoom: false, opener: null };
    let swiped = false;

    const project = () => D.projects[state.list[state.d]];
    const pagesOf = (p) => (p.pages && p.pages.length ? p.pages : [{ src: p.full || p.thumb, label: '' }]);
    const lastIndex = () => pagesOf(project()).length - 1;

    function render(focusSelector) {
      const p = project(),
        pages = pagesOf(p),
        cur = pages[state.page];
      const multiPage = pages.length > 1,
        multiDesign = state.list.length > 1;
      const browsable = multiPage || multiDesign;
      const neighbour = (dir) =>
        D.projects[state.list[(state.d + dir + state.list.length) % state.list.length]];

      dlg.innerHTML = `
        <div class="lb-top">
          <p class="lb-count" aria-live="polite">Design ${state.d + 1} of ${state.list.length}${browsable ? '<span class="lb-hint"> · use ← → to browse</span>' : ''}</p>
          <div class="lb-tools">
            ${cur.src ? `<button type="button" class="lb-btn" data-zoom aria-pressed="${state.zoom}">${icon('expand')}<span>${state.zoom ? 'Fit to screen' : 'Actual size'}</span></button>` : ''}
            <button type="button" class="lb-btn" data-lb-close aria-label="Close viewer and go back to the gallery">${icon('close')}<span>Back to gallery</span></button>
          </div>
        </div>

        <div class="lb-stage${state.zoom ? ' zoom' : ''}" id="lb-stage">
          ${
            cur.src
              ? `<img src="${esc(cur.src)}" alt="${esc(p.title)}${cur.label ? `, ${esc(cur.label)}` : ''}" decoding="async" data-zoom>`
              : `<div class="lb-ph ph" style="--h:235">${icon('image')}<span>[Project Image]</span><small>Add a <code>thumb</code> image to this project in js/content.js</small></div>`
          }
          ${
            browsable
              ? `
            <button type="button" class="lb-nav prev" data-lb-move="-1" aria-label="Previous ${state.page > 0 ? 'page' : 'design'}">${icon('chevLeft')}</button>
            <button type="button" class="lb-nav next" data-lb-move="1" aria-label="Next ${state.page < pages.length - 1 ? 'page' : 'design'}">${icon('chevRight')}</button>`
              : ''
          }
        </div>

        <div class="lb-foot">
          ${
            multiPage
              ? `
            <div class="lb-pages" role="group" aria-label="Pages of this design">
              ${pages
                .map(
                  (pg, n) => `
                <button type="button" class="lb-page" data-lb-page="${n}" aria-label="${esc(pg.label || `Page ${n + 1}`)}"${n === state.page ? ' aria-current="true"' : ''}>
                  <img src="${esc(encodeURI(window.PortfolioUI.lightCopy(pg.src)))}" data-fallback="${esc(pg.src)}" alt="" loading="lazy">
                  <span>${esc(pg.label || `Page ${n + 1}`)}</span>
                </button>`,
                )
                .join('')}
            </div>`
              : ''
          }
          <div class="lb-info">
            ${multiDesign ? `<button type="button" class="lb-design prev" data-lb-design="-1"><small>Previous design</small><span>${esc(neighbour(-1).title)}</span></button>` : '<span></span>'}
            <div class="lb-cap">
              <h3>${esc(p.title)}</h3>
              ${p.description ? `<p>${esc(p.description)}</p>` : ''}
              ${UI.tags(p.tags)}
              ${p.figma ? `<a class="lb-link" href="${esc(p.figma)}" target="_blank" rel="noopener noreferrer">${icon('figma')}<span>Open in Figma</span></a>` : ''}
            </div>
            ${multiDesign ? `<button type="button" class="lb-design next" data-lb-design="1"><small>Next design</small><span>${esc(neighbour(1).title)}</span></button>` : '<span></span>'}
          </div>
        </div>`;

      // Warm the cache so the next image is ready when the visitor gets there.
      const ahead = state.page < lastIndex() ? pages[state.page + 1] : pagesOf(neighbour(1))[0];
      if (ahead && ahead.src) new Image().src = ahead.src;

      const target = focusSelector && $(focusSelector, dlg);
      (target || $('[data-lb-close]', dlg)).focus();
    }

    function open(idx, trigger) {
      state.list = projectList ? projectList.indices() : D.projects.map((_, n) => n);
      state.d = Math.max(0, state.list.indexOf(idx));
      state.page = 0;
      state.zoom = false;
      state.opener = trigger;
      render();
      if (!dlg.open) {
        dlg.showModal();
        document.documentElement.classList.add('lock');
      }
    }

    // One step through the whole sequence: next page, and after the last page the next design.
    function move(dir) {
      const next = state.page + dir;
      if (next >= 0 && next <= lastIndex()) {
        state.page = next;
      } else {
        state.d = (state.d + dir + state.list.length) % state.list.length;
        state.page = dir > 0 ? 0 : lastIndex();
      }
      state.zoom = false;
      render(dir > 0 ? '.lb-nav.next' : '.lb-nav.prev');
    }
    function jumpDesign(dir) {
      state.d = (state.d + dir + state.list.length) % state.list.length;
      state.page = 0;
      state.zoom = false;
      render(dir > 0 ? '.lb-design.next' : '.lb-design.prev');
    }

    $('#proj-grid').addEventListener('click', (e) => {
      const b = e.target.closest('[data-view]');
      if (b) open(Number(b.dataset.view), b);
    });

    dlg.addEventListener('click', (e) => {
      if (swiped) {
        swiped = false;
        return;
      }
      const hit = (sel) => e.target.closest(sel);
      if (e.target === dlg || hit('[data-lb-close]')) return dlg.close();
      if (hit('[data-lb-move]')) return move(Number(hit('[data-lb-move]').dataset.lbMove));
      if (hit('[data-lb-design]')) return jumpDesign(Number(hit('[data-lb-design]').dataset.lbDesign));
      if (hit('[data-lb-page]')) {
        state.page = Number(hit('[data-lb-page]').dataset.lbPage);
        state.zoom = false;
        return render(`[data-lb-page="${state.page}"]`);
      }
      if (hit('[data-zoom]')) {
        state.zoom = !state.zoom;
        render('button[data-zoom]');
      }
    });

    dlg.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowRight') move(1);
      else if (e.key === 'ArrowLeft') move(-1);
    });

    // Swipe left or right on touch screens (only while the image is fitted, not zoomed in).
    let startX = null,
      startY = 0;
    dlg.addEventListener('pointerdown', (e) => {
      swiped = false;
      startX = e.pointerType === 'touch' && !state.zoom && e.target.closest('#lb-stage') ? e.clientX : null;
      startY = e.clientY;
    });
    dlg.addEventListener('pointerup', (e) => {
      if (startX === null) return;
      const dx = e.clientX - startX,
        dy = e.clientY - startY;
      startX = null;
      if (Math.abs(dx) > 55 && Math.abs(dx) > Math.abs(dy) * 1.4) {
        swiped = true;
        move(dx < 0 ? 1 : -1);
      }
    });

    // Page-strip previews use the same light-copy fallback as the cards.
    dlg.addEventListener(
      'error',
      (e) => {
        const img = e.target;
        if (img.tagName === 'IMG' && img.dataset.fallback && img.getAttribute('src') !== img.dataset.fallback)
          img.src = img.dataset.fallback;
      },
      true,
    );

    // Closing returns to the card of the design the visitor ended on.
    dlg.addEventListener('close', () => {
      document.documentElement.classList.remove('lock');
      const card = projectList ? projectList.reveal(state.list[state.d]) : state.opener;
      dlg.innerHTML = '';
      if (card && document.contains(card)) {
        card.focus({ preventScroll: true });
        card.scrollIntoView({ block: 'center', behavior: reduce.matches ? 'auto' : 'smooth' });
      }
    });
  }

  /* ---------- Floating dock + scroll spy ---------- */
  function initDock() {
    const items = [
      ['home', 'Home', 'home'],
      ['about', 'About', 'user'],
      ['skills', 'Skills', 'sliders'],
      ['experience', 'Experience', 'briefcase'],
      ['certificates', 'Certificates', 'award'],
      ['projects', 'Projects', 'grid'],
      ['education', 'Education', 'cap'],
      ['contact', 'Contact', 'mail'],
    ];
    const dock = $('#dock');
    dock.innerHTML = `<ul>${items
      .map(
        ([id, label, ico]) =>
          `<li><a href="#${id}" data-spy="${id}" aria-label="${label}">${icon(ico)}<span class="tip" aria-hidden="true">${label}</span></a></li>`,
      )
      .join('')}</ul>`;

    const links = new Map($$('[data-spy]', dock).map((a) => [a.dataset.spy, a]));
    const setCurrent = (id) =>
      links.forEach((a, k) =>
        k === id ? a.setAttribute('aria-current', 'true') : a.removeAttribute('aria-current'),
      );

    if ('IntersectionObserver' in window) {
      const spy = new IntersectionObserver(
        (entries) => {
          entries.forEach((en) => {
            if (en.isIntersecting) setCurrent(en.target.id);
          });
        },
        { rootMargin: '-40% 0px -55% 0px' },
      );
      items.forEach(([id]) => {
        const el = document.getElementById(id);
        if (el) spy.observe(el);
      });
    }
    setCurrent('home');

    $('#to-top').addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: reduce.matches ? 'auto' : 'smooth' });
    });
  }

  /* ---------- Music widget (plays only when real audio paths are set) ---------- */
  function initMusic() {
    const tracks = (D.music && D.music.tracks) || [];
    const el = $('#music');
    if (!tracks.length) return;
    el.hidden = false;
    let i = 0,
      audio = null;
    const playable = tracks.some((t) => t.src);

    el.innerHTML = `
      <div class="m-cover">${tracks[0].cover ? `<img src="${esc(tracks[0].cover)}" alt="">` : icon('music')}</div>
      <div class="m-meta"><strong id="m-title"></strong><span id="m-artist"></span>
        <div class="m-bar" aria-hidden="true"><i id="m-fill"></i></div></div>
      <div class="m-ctl">
        <button type="button" class="icon-btn" id="m-prev" aria-label="Previous track">${icon('prev')}</button>
        <button type="button" class="icon-btn play" id="m-play" aria-label="Play">${icon('play')}</button>
        <button type="button" class="icon-btn" id="m-next" aria-label="Next track">${icon('next')}</button>
      </div>
      <button type="button" class="icon-btn m-x" id="m-hide" aria-label="Hide music player">${icon('close')}</button>`;

    const set = () => {
      $('#m-title').textContent = tracks[i].title;
      $('#m-artist').textContent = playable ? tracks[i].artist : `${tracks[i].artist} · no audio set`;
    };
    set();

    const playBtn = $('#m-play');
    const setPlaying = (on) => {
      playBtn.innerHTML = icon(on ? 'pause' : 'play');
      playBtn.setAttribute('aria-label', on ? 'Pause' : 'Play');
      el.classList.toggle('is-playing', on);
    };
    function load(n) {
      i = (n + tracks.length) % tracks.length;
      set();
      if (!audio) {
        audio = new Audio();
        audio.addEventListener('timeupdate', () => {
          $('#m-fill').style.width = audio.duration ? `${(audio.currentTime / audio.duration) * 100}%` : '0';
        });
        audio.addEventListener('ended', () => load(i + 1));
        audio.addEventListener('pause', () => setPlaying(false));
        audio.addEventListener('play', () => setPlaying(true));
      }
      audio.src = tracks[i].src;
      return audio.play().catch(() => setPlaying(false));
    }
    const needSrc = () => toast('Add an audio file path in js/content.js (music.tracks) to enable playback.');

    playBtn.addEventListener('click', () => {
      if (!tracks[i].src) return needSrc();
      if (!audio || !audio.src) return load(i);
      audio.paused ? audio.play().catch(() => {}) : audio.pause();
    });
    $('#m-prev').addEventListener('click', () =>
      tracks.length > 1 && tracks[i].src ? load(i - 1) : needSrc(),
    );
    $('#m-next').addEventListener('click', () =>
      tracks.length > 1 && tracks[i].src ? load(i + 1) : needSrc(),
    );
    $('#m-hide').addEventListener('click', () => {
      if (audio) audio.pause();
      el.hidden = true;
    });
  }

  /* ---------- Boot: each module isolated so one failure can't blank the page ---------- */
  [
    bindText,
    initTheme,
    renderHero,
    renderAbout,
    renderLists,
    initGreeter,
    initClock,
    initCertificates,
    initProjects,
    initLightbox,
    initDock,
    initMusic,
  ].forEach((fn) => {
    try {
      fn();
    } catch (err) {
      console.error('[portfolio]', fn.name, err);
    }
  });
  observeReveals();
})();
