// case-pages.js: the HTML of the project cards and the case studies.
// Used twice: in the browser (app.js), and by tools/build-pages.mjs, which writes one real page per case study
// so search engines and AI assistants can read it without JavaScript.

const CASE_PAGES = (() => {
  const caseUrl = project => `/work/${project.id}/`;
  const SIGNS = { amp: '&', middot: '\u00b7', ndash: '\u2013', rsquo: '\u2019', lsquo: '\u2018', ldquo: '\u201c', rdquo: '\u201d', eacute: '\u00e9', quot: '"', nbsp: '\u00a0' };
  const plain = s => s.replace(/&(\w+);/g, (all, name) => SIGNS[name] || all).replace(/"/g, '&quot;');
  const cap = s => s.charAt(0).toUpperCase() + s.slice(1);
// a picture. The ones in /assets/locked/ are encrypted: first you see a tiny blurred copy, app.js puts the real one in place
  const isLocked = src => src.startsWith('/assets/locked/');
  const PADLOCK = '<svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" aria-hidden="true"><rect x="2.8" y="7" width="10.4" height="7" rx="1.6"/><path d="M5 7V4.8a3 3 0 0 1 6 0V7"/></svg>';
  const pic = (src, alt = '') => isLocked(src) ? `<img src="${src}.jpg" data-locked="${src}" alt="${alt}" loading="lazy" />` : `<img src="${src}" alt="${alt}" loading="lazy" />`;
  const zoomImg = (src, caption) => {
    const label = plain(caption || 'image'), locked = isLocked(src);
    return `<button type="button" class="case-zoom" data-zoom="${src}" data-caption="${plain(caption || '')}" aria-label="${locked ? 'Locked picture, enter the password' : 'Enlarge'}: ${label}">${pic(src, plain(caption || ''))}${locked ? `<span class="lock-tag">${PADLOCK}Enter password</span>` : ''}</button>`;
  };

  // "FORSEE: a nurse dashboard" -> name and what it is
  function splitTitle(title) {
    const i = title.indexOf(':');
    return i < 0 ? [title, ''] : [title.slice(0, i), cap(title.slice(i + 1).trim())];
  }

  // ── the result, shown in the way that fits the project
  function buildLook(look) {
    if (!look) return '';
    let view = '';
    if (look.type === 'site') {
      view = `
        <div class="look-browser">
          <div class="look-bar"><i></i><i></i><i></i><span>${look.address}</span></div>
          <div class="look-view look-view-y" tabindex="0" role="group" aria-label="${plain(look.alt)}"><img class="look-track" src="${look.src}" width="${look.w}" height="${look.h}" alt="${plain(look.alt)}" /></div>
        </div>`;
    } else if (look.type === 'walk') {
      view = `<div class="look-view look-view-x" tabindex="0" role="group" aria-label="${plain(look.alt)}"><img class="look-track" src="${look.src}" width="${look.w}" height="${look.h}" alt="${plain(look.alt)}" /></div>`;
    } else {
      view = `<div class="look-view look-view-slides"><div class="look-track">${look.steps.map(s => `
          <figure class="look-slide">${s.youtube
            ? `<button type="button" class="look-video" data-youtube="${s.youtube}" aria-label="Play the video: ${plain(s.title)}"><img src="${s.src}" alt="" loading="lazy" /><span class="look-play" aria-hidden="true"></span><span class="look-video-note">Plays from YouTube</span></button>`
            : zoomImg(s.src, s.alt || s.title)}</figure>`).join('')}</div></div>`;
    }
    return `
      <section class="look look-${look.type}" aria-label="${plain(look.label)}">
        <div class="sheet look-stage">
          <div class="look-side">
            <p class="look-label">${look.label}</p>
            <div class="look-notes">
              ${look.steps.map((s, i) => `<div class="look-note${i ? '' : ' is-active'}"><h2 class="sheet-h3">${s.title}</h2><p class="sheet-p">${s.text}</p></div>`).join('')}
            </div>
            <div class="look-dots" aria-hidden="true">${look.steps.map((_, i) => `<i${i ? '' : ' class="is-active"'}></i>`).join('')}</div>
          </div>
          <div class="sheet-main look-main">${view}</div>
        </div>
      </section>`;
  }

  // ── a brand project: a film, and tabs with several pictures close together
  function buildTile(t) {
    const kind = (t.sheet ? ' tile-sheet' : '') + (t.wide ? ' tile-wide' : '') + (t.tall ? ' tile-tall' : '');
    return `<div class="tile${kind}" style="--col:${t.col}${t.bg ? `;background:${t.bg}` : ''}${t.at ? `;--pos:${t.at}` : ''}">${zoomImg(t.img, t.alt)}${t.tag ? `<span class="tile-tag">${t.tag}</span>` : ''}</div>`;
  }
  const buildFilm = f => f ? `
      <section class="sheet film" aria-label="Brand film">
        <video src="${f.src}" poster="${f.poster}" width="1600" height="900" muted loop playsinline preload="none" aria-label="${plain(f.alt)}"></video>
        <button type="button" class="film-toggle">Play</button>
      </section>` : '';
  // ── motion: the treatments spine of the BeterZorg website, running live, with two recorded clips next to it
  function buildMotion(m) {
    const left = Math.min(...m.spine.rows.map(r => r[1]));
    const open = name => `<button type="button" class="motion-open" aria-label="Show the ${name} large"></button>`;
    return `<div class="story-motion">
        <div class="motion-tile is-big" style="background:#FFF8F0">
          <ul class="spine" role="img" aria-label="${plain(m.spine.alt)}">${m.spine.rows.map(([name, x, y, w, h, path]) => {
            const full = x + w - left;                          // the empty space on the left is part of the logo's curve
            return `<li><span class="spine-link"><svg aria-hidden="true" width="${full / 16}em" height="${h / 16}em" viewBox="${left} ${y} ${full} ${h}" style="transform-origin:${((x + w / 2 - left) / full) * 100}% 50%"><g transform="translate(-1383.5, 627.0) scale(0.05, -0.05)"><path d="${path}" /></g></svg><b>${name}</b></span></li>`;
          }).join('')}</ul>
          <span class="tile-tag motion-try">Try it with your mouse</span>${open('spine')}
        </div>
        ${m.clips.map(c => `<div class="motion-tile" style="background:${c.bg}"><video src="${c.src}" poster="${c.img}" width="1360" height="1174" muted loop playsinline preload="none" aria-label="${plain(c.alt)}"></video>${open(c.name)}</div>`).join('')}
        <button type="button" class="film-toggle">Pause</button>
      </div>`;
  }
  // ── before and after: the parts of the old website fall away or turn into the parts of the new one.
  //    Every part has a start and a length on a line from 0 (old) to 1 (new); positions are in a page of 1440 wide.
  function buildMorph(s) {
    const m = s.morph;
    const cut = ([src, w, h], [, , pw, ph, x, y]) => `<b style="width:${pw}px;height:${ph}px;background:url(${src}) -${x}px -${y}px/${w}px ${h}px no-repeat"></b>`;
    return `<div class="morph" role="img" aria-label="${plain(s.alt).replace(/"/g, '&quot;')}">
        <div class="morph-page">
          <div class="morph-photo"><img src="${m.photos[0]}" alt="" /><img src="${m.photos[1]}" alt="" /></div>
          <div class="morph-card"></div><div class="morph-bar"></div>
          ${m.pieces.map(p => `<i>${p[0] === 'rise' ? cut(m.new, p[3]) : cut(m.old, p[3])}${p[0] === 'turn' ? cut(m.new, p[4]) : ''}</i>`).join('')}
        </div>
        <span class="tile-tag">Current</span>
      </div><button type="button" class="film-toggle morph-again">Replay</button>`;
  }
  // ── the story: pinned page, the tabs at the bottom advance with the scroll
  function tabLabel(title) {
    const t = title.split(':')[0].split(',')[0].trim();
    return t.length > 24 ? t.slice(0, 24).replace(/\s+\S*$/, '') : t;
  }
  function buildPanel(s) {
    const images = s.type === 'image' ? [s.image] : (s.images || []);
    const heading = splitTitle(s.title)[1] || s.title;
    const quote = s.highlight ? `<p class="story-quote">${s.highlight}</p>` : '';
    if (s.morph) return buildMorph(s);
    if (s.motion) return buildMotion(s.motion);
    if (s.tiles) return `<div class="story-tiles" style="grid-template-rows:${s.rows || '1fr'}">${s.tiles.map(buildTile).join('')}</div>`;
    return images.length
      ? `<div class="story-side"><h3 class="story-title">${heading}</h3><div class="story-body">${s.content}</div></div>
         <div class="story-main"><div class="story-media story-media-${images.length}">${images.map(im => `<figure>${zoomImg(im.src, im.caption)}<figcaption>${im.caption}</figcaption></figure>`).join('')}</div>${quote}</div>`
      : `<div class="story-side"><h3 class="story-title story-title-big">${heading}</h3></div>
         <div class="story-main story-main-text"><div class="story-body">${s.content}</div>${quote}</div>`;
  }
  function buildStory(project) {
    const items = project.sections || [];
    if (!items.length) return '';
    return `
      <section class="story" aria-label="How I got there">
        <div class="sheet story-stage">
          <div class="story-panels">
            ${items.map((s, i) => `<article class="story-panel${s.tiles || s.morph || s.motion ? ' story-panel-full' : ''}${i ? '' : ' is-active'}" id="story-panel-${i}" role="tabpanel" aria-labelledby="story-tab-${i}"><p class="story-kicker">${tabLabel(s.title)}</p>${buildPanel(s)}${i < items.length - 1 ? `<button type="button" class="story-next" data-i="${i + 1}"><span>Next</span> ${tabLabel(items[i + 1].title)}</button>` : ''}</article>`).join('')}
          </div>
          <div class="story-tabs" role="tablist" aria-label="Steps">
            ${items.map((s, i) => `<button type="button" class="story-tab${i ? '' : ' is-active'}" role="tab" id="story-tab-${i}" aria-controls="story-panel-${i}" aria-selected="${!i}" data-i="${i}">${tabLabel(s.title)}<span class="story-tab-bar"></span></button>`).join('')}
          </div>
        </div>
      </section>`;
  }

  // ── a project card on the home page. card = name, about, head (the problem), text (what I did), proof (three facts)
  function cardInside(project) {
    const c = project.card;
    return `<div class="project-image">
        ${pic(project.cardImage)}${isLocked(project.cardImage) ? `<span class="lock-tag">${PADLOCK}Pictures need a password</span>` : ''}
      </div>
      <div class="project-body">
        <div class="project-text">
          <p class="project-name"><strong>${c.name}</strong> ${c.about}</p>
          <h3 class="sheet-title">${c.head}</h3>
          <p class="project-line ink">${c.text}</p>
        </div>
        <div class="project-stats">
          ${c.proof.map(([v, l]) => `<p class="project-stat"><span class="sheet-h3">${v}</span> <span class="project-stat-label">${l}</span></p>`).join('')}
        </div>
        <div class="project-foot">
          <a class="sheet-link project-open" href="${caseUrl(project)}" aria-label="Read case study: ${project.title}">Read case study <span aria-hidden="true">&#8599;</span></a>
        </div>
      </div>
    `;
  }

  // ── the whole case study
  function caseInside(project, next, tag = 'h2') {
    const [name, what] = splitTitle(project.title);
    const linkText = { live: 'Visit the live website', demo: 'Watch the demo', figma: 'Open the Figma file' };
    const links = Object.entries(project.links || {}).filter(([, v]) => v)
      .map(([k, v]) => `<a class="sheet-link" href="${v}" target="_blank" rel="noopener">${linkText[k] || cap(k)} <span aria-hidden="true">&#8599;</span></a>`).join('');
    // results that are not already in the main numbers are added next to them
    const seen = project.stats.map(s => s.value);
    const numbers = [...project.stats, ...project.outcome.filter(o => !seen.includes(o.value))].slice(0, 4);
    const [nextName, nextWhat] = splitTitle(next.title);

    const facts = `<dl class="case-facts">
        <div><dt>Role</dt><dd>${project.role}</dd></div>
        <div><dt>When</dt><dd>${project.period}</dd></div>
        <div><dt>For</dt><dd>${project.client}</dd></div>
      </dl>`;

    return `
      <header class="case-open">
        <${tag} class="case-name">${name}</${tag}>
        <p class="case-what">${what}</p>
      </header>

      <section class="sheet" aria-label="About the project">
        ${facts}
        ${project.summary ? `<div class="sheet-main sheet-pad">
          <p class="sheet-p">${project.summary}</p>
          ${links ? `<div class="sheet-links">${links}</div>` : ''}
          ${project.isConfidential ? `<p class="case-note if-locked">Confidential project. You can read everything, but you need a password for the pictures.</p>
          <div class="sheet-links if-locked"><button type="button" class="sheet-link" data-unlock>Enter the password</button></div>
          <p class="case-note if-open">Confidential project. Please don&rsquo;t share these pictures.</p>` : ''}
        </div>` : ''}
        ${numbers.length ? `<div class="case-numbers">${numbers.map(s => `<div class="project-stat"><span class="case-number">${s.value}</span><span class="project-stat-label">${s.label}</span></div>`).join('')}</div>` : ''}
      </section>

      ${buildFilm(project.film)}
      ${buildLook(project.showcase)}
      ${buildStory(project)}

      ${(project.lessonsLearned || []).length ? `
      <section class="sheet" aria-label="What I learned">
        <div class="sheet-side"><h2 class="sheet-title">What I learned</h2></div>
        <div class="sheet-main sheet-cells">${project.lessonsLearned.map(l => `<div class="sheet-cell"><h3 class="sheet-h3">${l.title}</h3><p class="sheet-p">${l.body}</p></div>`).join('')}</div>
      </section>` : ''}

      <a class="sheet case-next" href="${caseUrl(next)}">
        <span class="case-next-image">${pic(next.cardImage)}</span>
        <span class="case-next-label">Next project</span>
        <span class="case-next-name"><span class="case-name">${nextName}</span><span class="sheet-p">${nextWhat}</span></span>
      </a>
    `;
  }

  return { plain, splitTitle, caseUrl, cardInside, caseInside };
})();
if (typeof module !== 'undefined') module.exports = CASE_PAGES;
