/* ==========================================================================
   COMPONENTS — pure functions that turn content data into HTML strings.
   No DOM access and no state here, so each one can be reused or tested alone.
   ========================================================================== */
(function () {
  'use strict';

  const esc = (s) =>
    String(s ?? '').replace(
      /[&<>"']/g,
      (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c],
    );

  /* ---------- Icons (24px, stroke-based) ---------- */
  const ICONS = {
    home: '<path d="M3 11l9-8 9 8"/><path d="M5 10v10h14V10"/>',
    user: '<circle cx="12" cy="8" r="4"/><path d="M4 21c0-4 4-6 8-6s8 2 8 6"/>',
    sliders:
      '<path d="M4 6h9M19 6h1M4 12h3M13 12h7M4 18h11M21 18h-1"/><circle cx="16" cy="6" r="2"/><circle cx="10" cy="12" r="2"/><circle cx="18" cy="18" r="2"/>',
    briefcase:
      '<rect x="3" y="7" width="18" height="13" rx="3"/><path d="M9 7V5a2 2 0 012-2h2a2 2 0 012 2v2M3 13h18"/>',
    award: '<circle cx="12" cy="9" r="6"/><path d="M8.5 14L7 21l5-3 5 3-1.5-7"/>',
    grid: '<rect x="3" y="3" width="7" height="7" rx="2"/><rect x="14" y="3" width="7" height="7" rx="2"/><rect x="3" y="14" width="7" height="7" rx="2"/><rect x="14" y="14" width="7" height="7" rx="2"/>',
    cap: '<path d="M2 9l10-5 10 5-10 5z"/><path d="M6 11.5V16c0 1.5 3 3 6 3s6-1.5 6-3v-4.5"/>',
    mail: '<rect x="3" y="5" width="18" height="14" rx="3"/><path d="M3 8l9 6 9-6"/>',
    code: '<path d="M8 8l-5 4 5 4M16 8l5 4-5 4M14 5l-4 14"/>',
    pen: '<path d="M4 20l4-1 11-11a2.1 2.1 0 00-3-3L5 16z"/><path d="M14 6l4 4"/>',
    palette:
      '<path d="M12 3a9 9 0 100 18c1.5 0 2-1 1.5-2-.6-1.2.2-2.5 1.6-2.5H17a4 4 0 004-4c0-5-4-9.5-9-9.5z"/><circle cx="7.5" cy="11" r="1"/><circle cx="11" cy="7" r="1"/><circle cx="16" cy="8" r="1"/>',
    terminal: '<rect x="3" y="4" width="18" height="16" rx="3"/><path d="M7 10l3 2-3 2M12 15h5"/>',
    tool: '<path d="M14.5 6.5a4 4 0 005 5l-9.8 9.8a2.1 2.1 0 01-3-3z"/><path d="M14 7l3-3 3 3"/>',
    download: '<path d="M12 4v11M7 11l5 5 5-5M5 20h14"/>',
    figma:
      '<path d="M8 3h4a3 3 0 010 6H8zM8 9h4a3 3 0 010 6H8zM8 15h4v3a3 3 0 11-4-2.8z"/><circle cx="15" cy="12" r="3"/>',
    external: '<path d="M14 4h6v6M20 4l-9 9M18 14v5a1 1 0 01-1 1H5a1 1 0 01-1-1V7a1 1 0 011-1h5"/>',
    play: '<path d="M8 5v14l11-7z" fill="currentColor" stroke="none"/>',
    pause: '<path d="M7 5h4v14H7zM13 5h4v14h-4z" fill="currentColor" stroke="none"/>',
    prev: '<path d="M18 5v14L8 12zM6 5v14" fill="currentColor"/>',
    next: '<path d="M6 5v14l10-7zM18 5v14" fill="currentColor"/>',
    close: '<path d="M6 6l12 12M18 6L6 18"/>',
    verify:
      '<path d="M12 3l2.4 1.8 3-.2.9 2.9 2.4 1.8-.9 2.9.9 2.9-2.4 1.8-.9 2.9-3-.2L12 21l-2.4-1.8-3 .2-.9-2.9-2.4-1.8.9-2.9-.9-2.9 2.4-1.8.9-2.9 3 .2z"/><path d="M8.5 12l2.5 2.5 4.5-5"/>',
    building:
      '<rect x="5" y="3" width="14" height="18" rx="2"/><path d="M9 7h2M13 7h2M9 11h2M13 11h2M10 21v-4h4v4"/>',
    pin: '<path d="M12 21s7-6.2 7-11a7 7 0 10-14 0c0 4.8 7 11 7 11z"/><circle cx="12" cy="10" r="2.5"/>',
    image:
      '<rect x="3" y="4" width="18" height="16" rx="3"/><circle cx="9" cy="10" r="1.7"/><path d="M4 18l5-5 4 4 3-3 4 4"/>',
    music: '<path d="M9 18V6l11-2v12"/><circle cx="6.5" cy="18" r="2.5"/><circle cx="17.5" cy="16" r="2.5"/>',
    github:
      '<path d="M9 19c-4 1.2-4-2-6-2.5M15 21v-3.2a2.8 2.8 0 00-.8-2.2c2.8-.3 5.8-1.4 5.8-6.2a4.8 4.8 0 00-1.3-3.4 4.5 4.5 0 00-.1-3.4s-1.1-.3-3.5 1.3a12 12 0 00-6.2 0C6.5 2.8 5.4 3.1 5.4 3.1a4.5 4.5 0 00-.1 3.4A4.8 4.8 0 004 9.9c0 4.8 3 5.9 5.8 6.2a2.8 2.8 0 00-.8 2.2V21"/>',
    expand: '<path d="M14 4h6v6M10 20H4v-6M20 4l-7 7M4 20l7-7"/>',
    chevLeft: '<path d="M15 5l-7 7 7 7"/>',
    chevRight: '<path d="M9 5l7 7-7 7"/>',
    layers: '<path d="M12 3l9 5-9 5-9-5z"/><path d="M3 13l9 5 9-5"/>',
    folder: '<path d="M3 7a2 2 0 012-2h4l2 2h8a2 2 0 012 2v8a2 2 0 01-2 2H5a2 2 0 01-2-2z"/>',
  };

  const icon = (name, cls = '') =>
    `<svg class="ico ${cls}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">${ICONS[name] || ''}</svg>`;

  /* ---------- Shared building blocks ---------- */

  // A link when the URL exists; otherwise a button that explains what to add.
  const link = ({ href, label, cls = '', ico = '', hint = '' }) => {
    const inner = `${ico ? icon(ico) : ''}<span>${esc(label)}</span>`;
    return href
      ? `<a class="${cls}" href="${esc(href)}" target="_blank" rel="noopener noreferrer">${inner}</a>`
      : `<button type="button" class="${cls} is-empty" data-empty="${esc(hint || label + ' isn’t set yet. Add it in js/content.js.')}">${inner}</button>`;
  };

  const tags = (list) =>
    `<ul class="tags">${list.map((t) => `<li class="tag">${esc(t)}</li>`).join('')}</ul>`;

  // Labelled image placeholder (or the real image when a path is supplied).
  const thumb = (src, label, hue = 230) =>
    src
      ? `<img src="${esc(src)}" alt="" loading="lazy" decoding="async">`
      : `<div class="ph" style="--h:${hue}">${icon('image')}<span>${esc(label)}</span></div>`;

  // Cards load a light copy from assets/thumbs/ (made by tools/build-thumbs.py).
  // If that copy doesn't exist yet, app.js swaps in the original image.
  const lightCopy = (src) => {
    const name = /([^/]+)\.[a-z0-9]+$/i.exec(src || '');
    return name ? `assets/thumbs/${name[1]}.webp` : src;
  };
  const cardImage = (src, hue) =>
    src
      ? `<img src="${esc(encodeURI(lightCopy(src)))}" data-fallback="${esc(src)}" alt="" loading="lazy" decoding="async">`
      : thumb('', '[Project Thumbnail]', hue);

  const logo = (src, name) =>
    src
      ? `<img class="logo" src="${esc(src)}" alt="${esc(name)} logo" loading="lazy">`
      : `<span class="logo ph-logo" title="[Logo]">${icon('building')}</span>`;

  // Abstract certificate sheet used as the placeholder thumbnail.
  const certArt = () => `
    <svg class="cert-art" viewBox="0 0 160 112" aria-hidden="true" focusable="false">
      <rect x="3" y="3" width="154" height="106" rx="9" fill="rgba(255,255,255,.07)" stroke="rgba(255,255,255,.28)"/>
      <rect x="16" y="18" width="64" height="6" rx="3" fill="rgba(255,255,255,.45)"/>
      <rect x="16" y="32" width="96" height="4" rx="2" fill="rgba(255,255,255,.22)"/>
      <rect x="16" y="42" width="84" height="4" rx="2" fill="rgba(255,255,255,.22)"/>
      <rect x="16" y="52" width="70" height="4" rx="2" fill="rgba(255,255,255,.22)"/>
      <rect x="16" y="86" width="40" height="3" rx="1.5" fill="rgba(255,255,255,.35)"/>
      <circle cx="128" cy="82" r="15" fill="rgba(160,140,255,.35)" stroke="rgba(255,255,255,.45)"/>
      <path d="M121 82l5 5 9-10" fill="none" stroke="rgba(255,255,255,.8)" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>
    </svg>`;

  const certThumb = (src, withLabel = true) =>
    src
      ? `<img src="${esc(src)}" alt="" loading="lazy" decoding="async">`
      : `<div class="ph cert-ph">${certArt()}${withLabel ? '<span>[Certificate Thumbnail]</span>' : ''}</div>`;

  const folderIcon = (cls = '') => `
    <svg class="folder-ico ${cls}" viewBox="0 0 96 80" aria-hidden="true" focusable="false">
      <path d="M6 14a8 8 0 018-8h22l9 9h37a8 8 0 018 8v8H6z" fill="url(#gFolderBack)"/>
      <rect x="6" y="26" width="84" height="48" rx="8" fill="url(#gFolderFront)"/>
      <rect x="6.5" y="26.5" width="83" height="47" rx="7.5" fill="none" stroke="rgba(255,255,255,.35)"/>
    </svg>`;

  /* ---------- Section components ---------- */

  // Brand marks for the social buttons (Simple Icons, CC0).
  const SOCIAL_ICONS = {
    linkedin:
      'M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z',
    facebook:
      'M9.101 23.691v-7.98H6.627v-3.667h2.474v-1.58c0-4.085 1.848-5.978 5.858-5.978.401 0 .955.042 1.468.103a8.68 8.68 0 0 1 1.141.195v3.325a8.623 8.623 0 0 0-.653-.036 26.805 26.805 0 0 0-.733-.009c-.707 0-1.259.096-1.675.309a1.686 1.686 0 0 0-.679.622c-.258.42-.374.995-.374 1.752v1.297h3.919l-.386 2.103-.287 1.564h-3.246v8.245C19.396 23.238 24 18.179 24 12.044c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.628 3.874 10.35 9.101 11.647Z',
  };

  const social = (s) => {
    const mark = SOCIAL_ICONS[s.icon]
      ? `<svg class="soc-glyph" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="${SOCIAL_ICONS[s.icon]}"/></svg>`
      : `<span class="soc-glyph" aria-hidden="true">${esc(s.label.slice(0, 2))}</span>`;
    const inner = `${mark}<span class="sr-only">${esc(s.label)}</span>`;
    return s.url
      ? `<a class="social" href="${esc(s.url)}" target="_blank" rel="noopener noreferrer">${inner}</a>`
      : `<button type="button" class="social is-empty" data-empty="${esc(s.label)} link isn’t set yet. Add it in js/content.js.">${inner}</button>`;
  };

  const skillGroup = (g) => `
    <article class="skill tile reveal">
      <span class="skill-ico">${icon(g.icon)}</span>
      <h3>${esc(g.group)}</h3>
      ${tags(g.items)}
    </article>`;

  const experienceItem = (e) => `
    <li class="tl-item reveal">
      <article class="xp glass">
        <header class="xp-head">
          ${logo(e.logo, e.org)}
          <div class="xp-who">
            <h3>${esc(e.role)}</h3>
            <p>${esc(e.org)}</p>
          </div>
          <p class="period">${esc(e.period)}</p>
        </header>
        <p class="xp-sum">${esc(e.summary)}</p>
        <details class="more">
          <summary>Responsibilities &amp; achievements</summary>
          <div class="more-grid">
            <div><h4>Responsibilities</h4><ul>${e.responsibilities.map((r) => `<li>${esc(r)}</li>`).join('')}</ul></div>
            <div><h4>Achievements</h4><ul>${e.achievements.map((r) => `<li>${esc(r)}</li>`).join('')}</ul></div>
          </div>
        </details>
      </article>
    </li>`;

  const folderTile = (f) => `
    <li>
      <button type="button" class="folder" data-open-folder="${esc(f.id)}" aria-haspopup="dialog">
        ${folderIcon()}
        <span class="folder-name">${esc(f.name)}</span>
        <span class="folder-count">${f.items.length} ${f.items.length === 1 ? 'file' : 'files'}</span>
        <span class="folder-desc">${esc(f.description)}</span>
      </button>
    </li>`;

  const badgeCard = (b) => `
    <article class="badge tile reveal">
      <div class="badge-img">${
        b.image
          ? `<img src="${esc(b.image)}" alt="${esc(b.title)}" loading="lazy">`
          : `<span class="badge-ph">${icon('verify')}<small>[Badge Image]</small></span>`
      }</div>
      <div class="badge-txt">
        <h3>${esc(b.title)}</h3>
        <p>${esc(b.issuer)}</p>
        ${link({ href: b.verifyUrl, label: 'Verify badge', cls: 'mini-link', ico: 'external', hint: `${b.title}: verification link isn’t set yet. Add it in js/content.js.` })}
      </div>
    </article>`;

  const certCard = (c, i) => `
    <li>
      <button type="button" class="cert" data-cert="${i}" aria-label="Preview ${esc(c.title)}">
        <span class="cert-thumb">${certThumb(c.thumb, false)}</span>
        <span class="cert-title">${esc(c.title)}</span>
        <span class="cert-meta">${esc(c.issuer)}</span>
        <span class="cert-meta faint">${esc(c.date)}</span>
      </button>
    </li>`;

  const finderShell = (folders) => `
    <div class="finder-win glass">
      <div class="finder-bar">
        <div class="lights" aria-hidden="true"><i class="l r"></i><i class="l y"></i><i class="l g"></i></div>
        <h3 id="finder-title"></h3>
        <button type="button" class="icon-btn" data-close aria-label="Close certificates">${icon('close')}</button>
      </div>
      <div class="finder-body">
        <nav class="finder-side" aria-label="Certificate folders">
          <p class="side-h">Folders</p>
          ${folders.map((f) => `<button type="button" data-folder="${esc(f.id)}">${folderIcon('sm')}<span>${esc(f.name)}</span></button>`).join('')}
        </nav>
        <div class="finder-main">
          <p class="finder-desc" id="finder-desc"></p>
          <ul class="cert-grid" id="cert-grid"></ul>
        </div>
      </div>
      <p class="finder-status" id="finder-status"></p>
      <div class="preview" id="preview" hidden>
        <div class="preview-card tile" role="group" aria-label="Certificate preview">
          <div class="preview-art" id="preview-art"></div>
          <div class="preview-info">
            <h4 id="preview-title"></h4>
            <dl>
              <div><dt>Issued by</dt><dd id="preview-issuer"></dd></div>
              <div><dt>Date issued</dt><dd id="preview-date"></dd></div>
            </dl>
            <div class="preview-actions" id="preview-actions"></div>
          </div>
          <button type="button" class="icon-btn preview-x" data-preview-close aria-label="Close preview">${icon('close')}</button>
        </div>
      </div>
    </div>`;

  const projectCard = (p, hue, catLabel, idx) => `
    <article class="pcard tile reveal">
      <button type="button" class="pthumb" data-view="${idx}" aria-haspopup="dialog" aria-label="View ${esc(p.title)} full size">
        ${cardImage(p.thumb, hue)}
        ${p.pages && p.pages.length > 1 ? `<span class="pcount">${icon('layers')}${p.pages.length} pages</span>` : ''}
        <span class="pzoom" aria-hidden="true">${icon('expand')}<span>${p.pages && p.pages.length > 1 ? 'Open gallery' : 'View full size'}</span></span>
      </button>
      <div class="pbody">
        <div class="pmeta"><span class="chip">${esc(catLabel)}</span><span class="psub">${esc(p.sub)}</span></div>
        <h3>${esc(p.title)}</h3>
        <p>${esc(p.description)}</p>
        ${tags(p.tags)}
        ${
          p.repo || p.live || p.figma !== undefined
            ? `<div class="plinks">
          ${p.repo ? `<a class="icon-link" href="${esc(p.repo)}" target="_blank" rel="noopener noreferrer" aria-label="${esc(p.title)} on GitHub">${icon('github')}<span>Code</span></a>` : ''}
          ${
            p.figma
              ? `<a class="icon-link" href="${esc(p.figma)}" target="_blank" rel="noopener noreferrer" aria-label="${esc(p.title)} Figma design">${icon('figma')}<span>Figma</span></a>`
              : p.figma === ''
                ? `<button type="button" class="icon-link is-empty" data-empty="Figma link isn’t set yet. Add it in js/content.js (figma).">${icon('figma')}<span>Figma</span></button>`
                : ''
          }
          ${p.live ? `<a class="icon-link" href="${esc(p.live)}" target="_blank" rel="noopener noreferrer" aria-label="${esc(p.title)} live preview">${icon('external')}<span>Live</span></a>` : ''}
        </div>`
            : ''
        }
      </div>
    </article>`;

  const educationItem = (e) => `
    <article class="edu glass reveal">
      <header class="edu-head">
        ${logo(e.logo, e.school)}
        <div><h3>${esc(e.school)}</h3><p>${esc(e.program)}</p></div>
      </header>
      <p class="period pill">${esc(e.years)}</p>
      <ul class="edu-list">${e.achievements.map((a) => `<li>${esc(a)}</li>`).join('')}</ul>
    </article>`;

  // Brand mark for a tech-stack entry (from js/tech-icons.js), or a text fallback.
  const techMark = (t) => {
    const set = window.PORTFOLIO_TECH_ICONS || {};
    const m = set[t.icon];
    if (!m) return `<span class="tmark txt">${esc(t.name.slice(0, 2))}</span>`;
    if (m.text) return `<span class="tmark badge" style="--c:${m.color}">${esc(m.text)}</span>`;
    return `<svg class="tmark" viewBox="0 0 24 24" style="--c:${m.color}" aria-hidden="true" focusable="false"><path d="${m.path}" style="fill:${m.color === '#FFFFFF' ? 'var(--ink)' : m.color}"/></svg>`;
  };

  window.PortfolioUI = {
    techMark,
    esc,
    icon,
    link,
    tags,
    thumb,
    certThumb,
    social,
    skillGroup,
    experienceItem,
    folderTile,
    badgeCard,
    certCard,
    finderShell,
    projectCard,
    educationItem,
    lightCopy,
  };
})();
