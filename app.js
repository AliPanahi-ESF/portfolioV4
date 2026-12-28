/* ═══════════════════════════════════════════════════════════
   Ali Panahi Portfolio — app.js
   Dynamic project renderer · Filter engine · Case study drawer
   Custom cursor · Scroll reveals · Ambient canvas · Contact form
   Visual symbols: Attention Dots (hero) · Girih Node (about)
   ═══════════════════════════════════════════════════════════ */

(function () {
  'use strict';

  // ─── ATTENTION DOTS — Hero heatmap scatter pattern ───────────
  function generateAttentionDots() {
    const container = document.getElementById('attention-dots');
    if (!container) return;

    // Each dot: [left%, top%, size-px, opacity-min, opacity-max, dur-s, delay-s]
    const dots = [
      [8,  15, 320, 0.04, 0.10, 5.2, 0.0],
      [72, 8,  180, 0.05, 0.13, 4.0, 0.8],
      [45, 60, 260, 0.03, 0.09, 6.1, 1.5],
      [88, 50, 200, 0.06, 0.14, 4.8, 0.3],
      [20, 78, 140, 0.04, 0.11, 5.5, 2.0],
      [60, 30, 300, 0.03, 0.08, 7.0, 0.6],
      [35, 20, 120, 0.05, 0.12, 4.3, 1.2],
      [78, 82, 240, 0.03, 0.09, 5.8, 0.4],
      [12, 50, 160, 0.04, 0.10, 6.4, 1.8],
      [55, 88, 190, 0.05, 0.12, 4.6, 0.9],
      [92, 25, 130, 0.04, 0.11, 5.0, 1.4],
      [28, 42, 220, 0.03, 0.08, 6.8, 0.2],
      [65, 55, 150, 0.05, 0.13, 4.2, 1.6],
      [5,  85, 200, 0.04, 0.10, 5.6, 0.7],
      [48, 12, 170, 0.05, 0.11, 4.9, 1.1],
      [82, 68, 280, 0.03, 0.09, 6.2, 0.5],
      [22, 30, 110, 0.06, 0.14, 4.4, 1.9],
      [95, 90, 230, 0.03, 0.08, 7.2, 0.1],
    ];

    dots.forEach(([l, t, s, oMin, oMax, dur, delay]) => {
      const el = document.createElement('div');
      el.className = 'dot';
      el.style.cssText = `
        left: ${l}%; top: ${t}%;
        width: ${s}px; height: ${s}px;
        margin-left: -${s/2}px; margin-top: -${s/2}px;
        --opacity-min: ${oMin}; --opacity-max: ${oMax};
        --dur: ${dur}s; --delay: ${delay}s;
        opacity: ${oMin};
      `;
      container.appendChild(el);
    });
  }
  generateAttentionDots();

  // ─── PROCEDURAL PERSIAN GIRIH CANVAS (ABOUT SECTION) ────────
  function initGirihCanvas(canvasId, sectionId, inCase) {
    const canvas = document.getElementById(canvasId);
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    const section = document.getElementById(sectionId);

    let segs = [];
    let w = 0;
    let h = 0;
    let dpr = 1;
    const pointer = { x: -9999, y: -9999, tx: -9999, ty: -9999, active: false };
    let raf = 0;

    /**
     * Procedural Persian Girih-inspired line network.
     * Decagram rosettes {10/3} on a staggered grid, linked by bowtie / hexagon struts.
     */
    function buildSegments(width, height, r) {
      const segments = [];
      const push = (x1, y1, x2, y2) => segments.push({ x1, y1, x2, y2 });

      const stepX = r * 2.05;
      const stepY = r * 1.78;

      for (let row = -1; row * stepY < height + stepY; row++) {
        for (let col = -1; col * stepX < width + stepX; col++) {
          const cx = col * stepX + (row % 2 === 0 ? 0 : stepX / 2);
          const cy = row * stepY;

          const pts = [];
          for (let i = 0; i < 10; i++) {
            const a = (Math.PI * 2 * i) / 10 - Math.PI / 2;
            pts.push([cx + Math.cos(a) * r, cy + Math.sin(a) * r]);
          }
          const inner = [];
          for (let i = 0; i < 10; i++) {
            const a = (Math.PI * 2 * i) / 10 - Math.PI / 2 + Math.PI / 10;
            inner.push([cx + Math.cos(a) * r * 0.46, cy + Math.sin(a) * r * 0.46]);
          }

          // decagram {10/3}
          for (let i = 0; i < 10; i++) {
            const a = pts[i];
            const b = pts[(i + 3) % 10];
            push(a[0], a[1], b[0], b[1]);
          }
          // inner decagon
          for (let i = 0; i < 10; i++) {
            const a = inner[i];
            const b = inner[(i + 1) % 10];
            push(a[0], a[1], b[0], b[1]);
          }
          // spokes tying rosette to its ring
          for (let i = 0; i < 10; i++) {
            push(inner[i][0], inner[i][1], pts[i][0], pts[i][1]);
          }
          // struts to neighbours (right + down-right + down-left)
          const links = [
            [cx + stepX, cy],
            [cx + stepX / 2, cy + stepY],
            [cx - stepX / 2, cy + stepY],
          ];
          for (const [nx, ny] of links) {
            const ang = Math.atan2(ny - cy, nx - cx);
            const ax = cx + Math.cos(ang) * r;
            const ay = cy + Math.sin(ang) * r;
            const bx = nx - Math.cos(ang) * r;
            const by = ny - Math.sin(ang) * r;
            push(ax, ay, bx, by);
            // bowtie kite around the strut
            const mx = (ax + bx) / 2;
            const my = (ay + by) / 2;
            const px = Math.cos(ang + Math.PI / 2) * r * 0.28;
            const py = Math.sin(ang + Math.PI / 2) * r * 0.28;
            push(ax, ay, mx + px, my + py);
            push(mx + px, my + py, bx, by);
            push(ax, ay, mx - px, my - py);
            push(mx - px, my - py, bx, by);
          }
        }
      }
      return segments;
    }

    function resize() {
      const nw = section ? section.clientWidth : window.innerWidth;
      if (!nw || (nw === w && window.innerHeight === h)) return;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = section ? section.clientWidth : window.innerWidth;
      h = window.innerHeight;   // one screen; the canvas stays pinned while the section scrolls
      canvas.width = Math.floor(w * dpr);
      canvas.height = Math.floor(h * dpr);
      canvas.style.width = w + 'px';
      canvas.style.height = h + 'px';
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const r = Math.max(68, Math.min(w * 0.055, 92));
      segs = buildSegments(w, h, r);
    }

    window.addEventListener('resize', resize, { passive: true });
    if (section && 'ResizeObserver' in window) new ResizeObserver(resize).observe(section);
    resize();

    // Mouse pointer tracking relative to the About section
    if (section) {
      section.addEventListener('mousemove', (e) => {
        const rect = canvas.getBoundingClientRect();
        pointer.tx = e.clientX - rect.left;
        pointer.ty = e.clientY - rect.top;
        pointer.active = true;
      }, { passive: true });

      section.addEventListener('mouseleave', () => {
        pointer.active = false;
      }, { passive: true });
    }

    function draw() {
      if (document.body.classList.contains('case-is-open') !== inCase) { raf = requestAnimationFrame(draw); return; }   // only the visible one draws
      ctx.clearRect(0, 0, w, h);

      if (pointer.active) {
        pointer.x += (pointer.tx - pointer.x) * 0.12;
        pointer.y += (pointer.ty - pointer.y) * 0.12;
      } else {
        pointer.x += (-9999 - pointer.x) * 0.08;
        pointer.y += (-9999 - pointer.y) * 0.08;
      }

      const hoverRadius = 240;
      const hoverRadiusSq = hoverRadius * hoverRadius;

      // Draw subtle ambient Persian blue wash
      const bgGrad = ctx.createRadialGradient(
        pointer.active ? pointer.x : w * 0.75,
        pointer.active ? pointer.y : h * 0.35,
        20,
        pointer.active ? pointer.x : w * 0.75,
        pointer.active ? pointer.y : h * 0.35,
        pointer.active ? 450 : 650
      );
      bgGrad.addColorStop(0, 'rgba(0, 102, 255, 0.08)');
      bgGrad.addColorStop(0.5, 'rgba(0, 102, 255, 0.025)');
      bgGrad.addColorStop(1, 'rgba(0, 0, 0, 0)');
      ctx.fillStyle = bgGrad;
      ctx.fillRect(0, 0, w, h);

      // Render all Girih line segments with reactive pointer feedback
      for (let i = 0; i < segs.length; i++) {
        const seg = segs[i];
        const mx = (seg.x1 + seg.x2) * 0.5;
        const my = (seg.y1 + seg.y2) * 0.5;

        const dx = mx - pointer.x;
        const dy = my - pointer.y;
        const distSq = dx * dx + dy * dy;

        let strokeStyle = 'rgba(0, 102, 255, 0.11)';
        let lineWidth = 0.8;
        let driftX = 0;
        let driftY = 0;

        if (distSq < hoverRadiusSq) {
          const factor = 1 - Math.sqrt(distSq) / hoverRadius;
          const eased = factor * factor; // quadratic ease

          if (eased > 0.55) {
            // Luminous Electric Cyan & Pure Ice Blue highlight near cursor
            const blend = (eased - 0.55) / 0.45;
            const rVal = Math.round(60 + 195 * blend);   // 60 -> 255
            const gVal = Math.round(180 + 75 * blend);   // 180 -> 255
            const bVal = 255;                            // pure blue/cyan base
            strokeStyle = `rgba(${rVal}, ${gVal}, ${bVal}, ${0.55 + eased * 0.45})`;
          } else {
            // Vibrant electric cyan/blue
            strokeStyle = `rgba(0, 140, 255, ${0.15 + eased * 0.65})`;
          }

          lineWidth = 0.8 + eased * 1.8;

          // Gentle organic magnetic drift
          const pushForce = eased * 5.5;
          const angle = Math.atan2(dy, dx);
          driftX = Math.cos(angle) * pushForce;
          driftY = Math.sin(angle) * pushForce;
        }

        ctx.beginPath();
        ctx.moveTo(seg.x1 + driftX, seg.y1 + driftY);
        ctx.lineTo(seg.x2 + driftX, seg.y2 + driftY);
        ctx.strokeStyle = strokeStyle;
        ctx.lineWidth = lineWidth;
        ctx.stroke();
      }

      raf = requestAnimationFrame(draw);
    }

    // Only run animation frame when About section is intersecting viewport
    if ('IntersectionObserver' in window && section) {
      const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            cancelAnimationFrame(raf);
            raf = requestAnimationFrame(draw);
          } else {
            cancelAnimationFrame(raf);
          }
        });
      }, { threshold: 0 });
      observer.observe(section);
    } else {
      raf = requestAnimationFrame(draw);
    }
  }
  initGirihCanvas('about-girih-canvas', 'paper', false);          // Work to Contact
  initGirihCanvas('case-girih-canvas', 'case-study-drawer', true); // an open case

  // ─── CUSTOM CURSOR ───────────────────────────────────────────
  const dot = document.getElementById('cursor-dot');
  const ring = document.getElementById('cursor-ring');

  if (dot && ring && window.matchMedia('(pointer: fine)').matches) {
    let mx = 0, my = 0, rx = 0, ry = 0;

    document.addEventListener('mousemove', e => {
      mx = e.clientX; my = e.clientY;
      dot.style.left = mx + 'px';
      dot.style.top  = my + 'px';

      const target = e.target;
      const isLink = target.closest('a, button');
      const isBtn = target.closest('.btn');
      
      ring.classList.toggle('hovering-link', !!isLink && !isBtn);
      ring.classList.toggle('hovering-btn', !!isBtn);
      dot.classList.toggle('hovering-btn', !!isBtn);
    });

    (function lerpRing() {
      rx += (mx - rx) * 0.15;
      ry += (my - ry) * 0.15;
      ring.style.left = rx + 'px';
      ring.style.top  = ry + 'px';
      requestAnimationFrame(lerpRing);
    })();

    document.addEventListener('mouseleave', () => {
      dot.style.opacity = '0';
      ring.style.opacity = '0';
    });
    document.addEventListener('mouseenter', () => {
      dot.style.opacity = '1';
      ring.style.opacity = '1';
    });
  }

  // ─── NAV: SCROLL BEHAVIOUR ──────────────────────────────────
  const navbar = document.getElementById('navbar');
  const navLinks = document.querySelectorAll('.nav-link');
  const sections = document.querySelectorAll('section[id]');

  window.addEventListener('scroll', () => {
    navbar.classList.toggle('scrolled', window.scrollY > 40);

    // Scroll progress bar
    const scrollProgress = document.getElementById('scroll-progress-bar');
    if (scrollProgress) {
      const scrollTotal = document.documentElement.scrollHeight - window.innerHeight;
      const progress = scrollTotal > 0 ? (window.scrollY / scrollTotal) * 100 : 0;
      scrollProgress.style.width = `${progress}%`;
    }

    // Active nav link
    let current = '';
    sections.forEach(section => {
      if (window.scrollY >= (section.getBoundingClientRect().top + window.scrollY) - 120) {
        current = section.id;
      }
    });
    navLinks.forEach(link => {
      link.classList.toggle('active', link.getAttribute('href') === '#' + current);
    });
  }, { passive: true });

  // Mobile menu
  const burger = document.getElementById('nav-burger');
  const mobileMenu = document.getElementById('mobile-menu');

  if (burger && mobileMenu) {
    burger.addEventListener('click', () => {
      const open = mobileMenu.classList.toggle('open');
      burger.setAttribute('aria-expanded', open);
      mobileMenu.setAttribute('aria-hidden', !open);
    });

    mobileMenu.querySelectorAll('.mobile-link').forEach(link => {
      link.addEventListener('click', () => {
        mobileMenu.classList.remove('open');
        burger.setAttribute('aria-expanded', false);
      });
    });
  }

  // ─── AMBIENT HERO CANVAS ────────────────────────────────────
  const canvas = document.getElementById('hero-canvas');
  if (canvas) {
    const ctx = canvas.getContext('2d');
    let W, H, particles = [], mouse = { x: 0.5, y: 0.5 };

    function resize() {
      W = canvas.width  = canvas.offsetWidth;
      H = canvas.height = canvas.offsetHeight;
    }

    class Particle {
      constructor() { this.reset(true); }
      reset(init) {
        this.x  = Math.random() * W;
        this.y  = init ? Math.random() * H : H + 10;
        this.vx = (Math.random() - 0.5) * 0.3;
        this.vy = -(Math.random() * 0.6 + 0.2);
        this.life = 0;
        this.maxLife = Math.random() * 200 + 100;
        this.size = Math.random() * 1.5 + 0.5;
        this.hue = Math.random() < 0.5 ? 220 : 38; // blue or amber
      }
      update() {
        const dx = (mouse.x * W - this.x) / W;
        this.vx += dx * 0.001;
        this.x += this.vx;
        this.y += this.vy;
        this.life++;
        if (this.life > this.maxLife || this.y < -10) this.reset(false);
      }
      draw() {
        const progress = this.life / this.maxLife;
        const alpha = progress < 0.1
          ? progress * 10 * 0.5
          : progress > 0.8
          ? (1 - progress) * 5 * 0.5
          : 0.5;
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        ctx.fillStyle = `hsla(${this.hue}, 100%, 65%, ${alpha})`;
        ctx.fill();
      }
    }

    function initParticles() {
      particles = [];
      const count = Math.min(Math.floor(W * H / 8000), 80);
      for (let i = 0; i < count; i++) particles.push(new Particle());
    }

    function animate() {
      ctx.clearRect(0, 0, W, H);

      // Radial gradient backdrop
      const grad = ctx.createRadialGradient(W * 0.5, H * 0.5, 0, W * 0.5, H * 0.5, W * 0.7);
      grad.addColorStop(0, 'rgba(0, 40, 120, 0.12)');
      grad.addColorStop(1, 'rgba(0, 0, 0, 0)');
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, W, H);

      particles.forEach(p => { p.update(); p.draw(); });
      requestAnimationFrame(animate);
    }

    const heroSection = document.getElementById('hero');
    heroSection.addEventListener('mousemove', e => {
      const rect = heroSection.getBoundingClientRect();
      mouse.x = (e.clientX - rect.left) / rect.width;
      mouse.y = (e.clientY - rect.top) / rect.height;
    });

    resize();
    initParticles();
    animate();
    window.addEventListener('resize', () => { resize(); initParticles(); });
  }

  // ─── SCROLL REVEAL ──────────────────────────────────────────
  // An element only animates in once it has stayed on screen for a moment,
  // so fast scrolling or a nav jump doesn't use up the animation unseen.
  const revealTimers = new WeakMap();
  const revealObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      const el = entry.target;
      if (entry.isIntersecting) {
        if (revealTimers.has(el)) return;
        revealTimers.set(el, setTimeout(() => {
          el.classList.add('visible');
          revealObserver.unobserve(el);
          revealTimers.delete(el);
        }, 220));
      } else if (revealTimers.has(el)) {
        clearTimeout(revealTimers.get(el));
        revealTimers.delete(el);
      }
    });
  }, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' });

  document.querySelectorAll('.reveal, .reveal-scale').forEach(el => {
    revealObserver.observe(el);
  });

  // ─── PROJECT GRID RENDERER ──────────────────────────────────
  const grid = document.getElementById('projects-grid');

  function buildCard(project) {
    const c = project.card;      // name, about, head (the problem), text (what I did), proof (three facts)

    const card = document.createElement('article');
    card.className = 'sheet project';
    card.setAttribute('role', 'listitem');
    card.dataset.id = project.id;
    card.innerHTML = `
      <div class="project-image">
        <img src="${project.cardImage}" alt="" loading="lazy" />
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
          <button type="button" class="sheet-link project-open" aria-label="Read case study: ${project.title}">Read case study <span aria-hidden="true">&#8599;</span></button>
        </div>
      </div>
    `;
    // the button's click area covers the whole page of the project
    card.querySelector('.project-open').addEventListener('click', e => {
      e.currentTarget.focus({ preventScroll: true });   // so closing the case returns here
      openDrawer(project);
    });
    return card;
  }

  // phones: the pages of the projects stack, and a page pins when its bottom is in view
  new ResizeObserver(() => { const c = grid.firstElementChild; if (c) grid.style.setProperty('--card', c.offsetHeight + 'px'); }).observe(grid);

  function renderProjects(filter = 'all') {
    grid.innerHTML = '';
    const filtered = filter === 'all'
      ? PROJECTS
      : PROJECTS.filter(p => p.category.includes(filter));

    filtered.forEach(project => grid.appendChild(buildCard(project)));
  }

  renderProjects();

  // ─── PROJECT FILTER TABS ─────────────────────────────────────
  document.querySelectorAll('.filter-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.filter-btn').forEach(b => {
        b.classList.remove('active');
        b.setAttribute('aria-selected', 'false');
      });
      btn.classList.add('active');
      btn.setAttribute('aria-selected', 'true');
      renderProjects(btn.dataset.filter);
    });
  });

  // ─── HERO: starts complex, scrolling makes it simple, then the headline appears ─
  (function () {
    const hero = document.getElementById('hero'), stage = hero && hero.querySelector('.hero-stage');
    const inner = hero && hero.querySelector('.hero-inner'), head = hero && hero.querySelector('.hero-headline');
    const sub = document.getElementById('hero-sub'), clutter = document.getElementById('clutter'), cue = document.getElementById('hero-cue');
    if (!stage || !inner || !head || !sub || !clutter || !cue) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;   // then the simple hero is just there

    const COMPLEX = 'I facilitate the strategic optimisation of multi-layered digital ecosystems, going forward.';
    const COMPLEX_SUB = 'Please see slide 84 of the attached deck for further clarification on the next steps.';
    // [x%, y%, rotation, html, phone x%, phone y%] : they leave in this order; without a phone position they are desktop only
    const BITS = [
      [0, 6, -14, '<b class="cl-tag">Updated!</b>'],
      [30, 20, 11, '<div class="cl-field">Loading simplicity&hellip; <s></s></div>', 38, 2],
      [70, 52, 12, '<b class="cl-btn">Do not click</b>'],
      [26, 84, 6, '<div class="cl-tip">Hi! I&rsquo;m a chatbot. I can&rsquo;t help.</div>', 22, 84],
      [78, 20, 18, '<b class="cl-tag">New!</b>', 82, 14],
      [60, 74, -9, '<div class="cl-tip">Tip: read the manual first</div>'],
      [48, 24, 5, '<div class="cl-field">Choose an option (1 of 48) <u></u></div>'],
      [40, 44, -3, '<div class="cl-card"><b>Are you sure you&rsquo;re sure?</b><i>Yes</i><i>Maybe</i><i>Ask me later</i></div>', 46, 30],
      [4, 34, 9, '<div class="cl-card"><span>Step 4 of 19</span><em></em></div>'],
      [52, 6, 8, '<b class="cl-btn cl-ghost">Learn even more</b>'],
      [12, 60, -5, '<div class="cl-card"><b>We use cookies</b><span>Our cookies also use cookies.</span><i>Accept</i><i>Accept all</i><i>Accept harder</i></div>', 0, 24],
      [8, 12, -6, '<b class="cl-btn">Learn more</b>', 2, 0]
    ];
    clutter.innerHTML = BITS.map((b, k) => `<div class="cl${b.length > 4 ? '' : ' cl-wide'}" style="--x:${b[0]}%;--y:${b[1]}%;--mx:${b[4] || 0}%;--my:${b[5] || 0}%;--i:${BITS.length - k}">${b[3]}</div>`).join('');
    const bits = [...clutter.children];

    // the complex headline lies on top of the real one; its first word "I" becomes the "I" of the real headline
    const alt = document.createElement('span');
    alt.className = 'hero-alt'; alt.setAttribute('aria-hidden', 'true');
    alt.innerHTML = COMPLEX.split(' ').map(w => `<span>${w}</span>`).join(' ');
    head.append(alt);
    const [altI, ...words] = alt.children;
    words.reverse();
    const first = head.querySelector('.line > span');
    first.innerHTML = first.textContent.trim().replace(/^(\S+)\s+(.*)$/, '<span class="hl-i">$1</span> <span class="hl-rest">$2</span>');
    const realI = first.querySelector('.hl-i');
    const rows = [first.querySelector('.hl-rest'), ...[...head.querySelectorAll('.line > span')].slice(1)];

    const subs = document.createElement('div'), altSub = document.createElement('p');
    subs.className = 'hero-subs'; altSub.className = 'hero-sub'; altSub.setAttribute('aria-hidden', 'true'); altSub.textContent = COMPLEX_SUB;
    sub.classList.remove('reveal', 'reveal-delay-2');
    sub.before(subs); subs.append(sub, altSub);
    cue.hidden = false;
    hero.classList.add('is-story');

    const seg = (p, a, b) => Math.min(1, Math.max(0, (p - a) / (b - a)));
    const out = t => 1 - Math.pow(1 - t, 3), inOut = t => t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
    let small = false, lift = 0, track = 1, move = { x: 0, y: 0, s: 1 }, cur = -1, last = 0, busy = false;

    function measure() {
      small = window.innerWidth <= 960;
      inner.style.transform = altI.style.transform = '';
      const headBox = head.getBoundingClientRect(), size = parseFloat(getComputedStyle(head).fontSize);
      alt.style.width = small ? '' : Math.min(clutter.getBoundingClientRect().left - headBox.left - 28, headBox.width) + 'px';
      let k = .84;
      do { alt.style.fontSize = (size * k).toFixed(1) + 'px'; k -= .03; } while (k > .2 && alt.scrollHeight > head.clientHeight);
      const A = altI.getBoundingClientRect(), B = realI.getBoundingClientRect();
      move = { x: B.left + B.width / 2 - A.left - A.width / 2, y: B.top + B.height / 2 - A.top - A.height / 2, s: size / parseFloat(alt.style.fontSize) };
      lift = 0;
      clutter.style.top = clutter.style.display = '';
      if (small) {                              // phones: text on top, clutter under it; at the end the text moves to the middle
        const S = stage.getBoundingClientRect(), pad = parseFloat(getComputedStyle(inner).paddingTop);
        const nav = parseFloat(getComputedStyle(stage).paddingTop);
        const textTop = inner.getBoundingClientRect().top - S.top + pad;
        lift = Math.max(0, textTop - nav - 28);
        const top = cue.getBoundingClientRect().bottom - S.top - lift + 24;
        clutter.style.top = top + 'px';
        clutter.style.display = S.height - top < 170 ? 'none' : '';
      }
      track = Math.max(1, hero.offsetHeight - stage.offsetHeight);
    }
    function render(p) {
      bits.forEach((el, k) => {
        const t = seg(p, .03 + k * .04, .17 + k * .04), e = t * t;
        el.style.opacity = 1 - e;
        el.style.transform = `translate3d(${(k % 2 ? 70 : -40) * e}px, ${130 * e}px, 0) rotate(${BITS[k][2] * (1 + 2.5 * e)}deg) scale(${1 - .3 * e})`;
      });
      words.forEach((el, k) => {
        const t = seg(p, .08 + k * .038, .16 + k * .038);
        el.style.opacity = 1 - t;
        el.style.transform = `translate3d(0, ${t * t * .7}em, 0) rotate(${(k % 2 ? 5 : -5) * t}deg)`;
      });
      const s = seg(p, .05, .16);
      altSub.style.opacity = 1 - s;
      const m = inOut(seg(p, .53, .66));        // the "I" grows into its place
      altI.style.transform = `translate3d(${move.x * m}px, ${move.y * m}px, 0) scale(${1 + (move.s - 1) * m})`;
      altI.style.opacity = m < 1 ? 1 : 0; realI.style.opacity = m < 1 ? 0 : 1;
      inner.style.transform = lift ? `translate3d(0, ${-lift * (1 - m)}px, 0)` : '';
      rows.forEach((el, k) => { el.style.transform = `translate3d(0, ${(1 - out(seg(p, .64 + k * .06, .78 + k * .06))) * 112}%, 0)`; });
      const r = out(seg(p, .8, .92));
      sub.style.opacity = r; sub.style.transform = `translate3d(0, ${(1 - r) * 16}px, 0)`;
      cue.style.opacity = 1 - seg(p, .46, .56);
      cue.style.setProperty('--p', seg(p, 0, .5));
    }
    const target = () => Math.min(1, Math.max(0, (window.scrollY - hero.offsetTop) / track));
    function tick(now) {                        // follows the scroll with a little softness, stops when it is there
      const goal = target(), dt = Math.min(50, now - last || 16); last = now;
      cur += (goal - cur) * (1 - Math.exp(-dt / 80));
      if (Math.abs(goal - cur) < .0006) cur = goal;
      render(cur);
      if (cur !== goal) requestAnimationFrame(tick); else busy = false;
    }
    const wake = () => { if (!busy && target() !== cur) { busy = true; last = performance.now(); requestAnimationFrame(tick); } };
    const reset = () => { measure(); cur = target(); render(cur); };
    reset();
    window.addEventListener('scroll', wake, { passive: true });
    window.addEventListener('resize', reset);
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(reset);
  })();

  // ─── TIMELINE: key rows first, the rest on demand ───────────
  const timelineTrack = document.getElementById('timeline-track');
  const timelineMore = document.getElementById('timeline-more');
  if (timelineTrack && timelineMore) {
    const total = timelineMore.dataset.total;
    const label = timelineMore.querySelector('.timeline-more-label');
    timelineMore.addEventListener('click', () => {
      const open = !timelineTrack.classList.contains('expanded');
      timelineTrack.classList.toggle('expanded', open);
      timelineMore.setAttribute('aria-expanded', String(open));
      label.textContent = open ? 'Show less' : 'Show all ' + total;
      if (!open) document.getElementById('timeline').scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  }

  // ─── TEXT THAT APPEARS WORD BY WORD WITH THE SCROLL (same motion as About) ─
  (function () {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const items = [...document.querySelectorAll('.ink, .ink-h')].map(el => {
      const masked = el.classList.contains('ink-h'), words = [];
      const walker = document.createTreeWalker(el, NodeFilter.SHOW_TEXT), nodes = [];
      while (walker.nextNode()) nodes.push(walker.currentNode);
      nodes.forEach(node => {
        const frag = document.createDocumentFragment();
        node.textContent.split(/(\s+)/).forEach(part => {
          if (!part) return;
          if (/^\s+$/.test(part)) { frag.append(' '); return; }
          const w = document.createElement('span');
          w.className = 'w'; w.textContent = part; words.push(w);
          if (masked) { const m = document.createElement('span'); m.className = 'wm'; m.append(w); frag.append(m); }
          else frag.append(w);
        });
        node.replaceWith(frag);
      });
      return { el, words, shown: -1 };
    });
    const clamp = v => Math.min(1, Math.max(0, v));
    const out = t => 1 - Math.pow(1 - t, 3);
    const FROM = .94, TO = .62, SPREAD = 3;      // starts near the bottom edge, done at about 60% of the screen
    let raf = 0;
    function tick() {
      raf = 0;
      const vh = window.innerHeight;
      const left = document.documentElement.scrollHeight - vh - window.scrollY;   // scroll that remains
      let moving = false;
      const goals = items.map(it => {
        const top = it.el.getBoundingClientRect().top;
        const short = Math.max(0, top - left - TO * vh);     // near the page end some text can't get that high
        return clamp((FROM * vh - (top - short)) / ((FROM - TO) * vh));
      });
      items.forEach((it, k) => {
        const d = goals[k] - it.shown;
        if (!d) return;
        it.shown = it.shown < 0 || Math.abs(d) < .002 ? goals[k] : it.shown + d * .14;
        if (it.shown !== goals[k]) moving = true;
        it.words.forEach((w, i) => w.style.setProperty('--w', out(clamp((it.shown * (it.words.length + SPREAD - 1) - i) / SPREAD)).toFixed(3)));
      });
      if (moving) raf = requestAnimationFrame(tick);
    }
    const ask = () => { if (!raf) raf = requestAnimationFrame(tick); };
    window.addEventListener('scroll', ask, { passive: true });
    window.addEventListener('resize', ask, { passive: true });
    if (timelineMore) timelineMore.addEventListener('click', ask);
    ask();
  })();

  // ─── CASE STUDY PAGE ────────────────────────────────────────
  // One page style for every project; `showcase` in projects-data.js decides how the result is shown:
  //   site   = the real page scrolls inside a browser window (websites)
  //   walk   = a wide drawing moves sideways, scene by scene (research, storyboards)
  //   slides = big screens one after another, images, demos or a video (interfaces)
  const drawer = document.getElementById('case-study-drawer');
  const overlay = document.getElementById('drawer-overlay');
  const drawerClose = document.getElementById('drawer-close');
  const drawerMeta = document.getElementById('drawer-meta');
  const drawerContent = document.getElementById('drawer-content');
  const caseScroller = drawer;
  let lastFocused = null;
  let caseCleanup = [];

  const caseIsPinned = () => window.innerWidth > 960;
  const clamp01 = v => Math.min(1, Math.max(0, v));
  const cap = s => s.charAt(0).toUpperCase() + s.slice(1);
  const plain = s => { const t = document.createElement('textarea'); t.innerHTML = s; return t.value.replace(/"/g, '&quot;'); };
  const zoomImg = (src, caption) => `<button type="button" class="case-zoom" data-zoom="${src}" data-caption="${plain(caption || '')}" aria-label="Enlarge: ${plain(caption || 'image')}"><img src="${src}" alt="${plain(caption || '')}" loading="lazy" /></button>`;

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
              ${look.steps.map((s, i) => `<div class="look-note${i ? '' : ' is-active'}"><h3 class="sheet-h3">${s.title}</h3><p class="sheet-p">${s.text}</p></div>`).join('')}
            </div>
            <div class="look-dots" aria-hidden="true">${look.steps.map((_, i) => `<i${i ? '' : ' class="is-active"'}></i>`).join('')}</div>
          </div>
          <div class="sheet-main look-main">${view}</div>
        </div>
      </section>`;
  }

  function initLook(look) {
    const root = drawerContent.querySelector('.look');
    if (!root) return;
    const stage = root.querySelector('.look-stage'), view = root.querySelector('.look-view'), track = root.querySelector('.look-track');
    const notes = [...root.querySelectorAll('.look-note')], dots = [...root.querySelectorAll('.look-dots i')];
    const n = look.steps.length;
    let target = 0, shown = 0, raf = 0, live = false, wide = 0, high = 0;
    const length = () => n * (caseIsPinned() ? (look.type === 'site' ? .85 : .75) : .5) * high;       // screens of scroll per note
    // phones: the picture on top, one note under it. Not on very low screens: there you swipe by hand
    function fitPhone() {
      root.classList.remove('is-live');
      if (caseIsPinned()) return true;
      if (reduceMotion) return false;
      root.classList.add('is-live');
      const bar = drawer.querySelector('.drawer-header').offsetHeight, room = high - bar - 16, side = root.querySelector('.look-side').offsetHeight;
      let tall = room;
      if (look.type === 'slides') tall = Math.min(room, side + 28 + Math.max(...[...track.querySelectorAll('img')].map(im => (view.clientWidth - 28) * (im.naturalWidth ? im.naturalHeight / im.naturalWidth : .6))));
      if (tall - side < 170) { root.classList.remove('is-live'); return false; }
      stage.style.setProperty('--tall', Math.min(tall, 860) + 'px'); stage.style.setProperty('--at', bar + 8 + Math.max(0, room - Math.min(tall, 860)) / 2 + 'px');
      return true;
    }
    function paint() {
      if (!live) { track.style.transform = ''; return; }
      let active;
      if (look.type === 'slides') {
        const at = Math.min(n - .001, shown * n), i = Math.floor(at), f = at - i;
        const move = i < n - 1 ? clamp01((f - .68) / .32) : 0;              // holds, then moves on
        const pos = i + move * move * (3 - 2 * move);
        track.style.transform = `translate3d(${(-pos * view.clientWidth).toFixed(1)}px,0,0)`;
        active = Math.round(pos);
      } else if (look.type === 'site') {
        track.style.transform = `translate3d(0,${(-shown * Math.max(0, track.offsetHeight - view.clientHeight)).toFixed(1)}px,0)`;
        active = look.steps.reduce((a, s, i) => shown >= (s.from || 0) ? i : a, 0);
      } else {
        track.style.transform = `translate3d(${(-shown * Math.max(0, track.offsetWidth - view.clientWidth)).toFixed(1)}px,0,0)`;
        active = Math.min(n - 1, Math.floor(shown * n));
      }
      notes.forEach((el, i) => { el.classList.toggle('is-active', i === active); el.classList.toggle('is-past', i < active); });
      dots.forEach((el, i) => el.classList.toggle('is-active', i === active));
    }
    function read() {
      const stick = parseFloat(getComputedStyle(stage).top) || 0;
      target = clamp01((stick - (root.getBoundingClientRect().top - caseScroller.getBoundingClientRect().top)) / length());
    }
    function loop() {
      raf = 0; read();
      const d = target - shown;
      shown = Math.abs(d) < .0004 || reduceMotion ? target : shown + d * .16;
      paint();
      if (shown !== target) raf = requestAnimationFrame(loop);
    }
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const ask = () => { if (!raf) raf = requestAnimationFrame(loop); };
    function layout() {
      wide = window.innerWidth; high = caseScroller.clientHeight;
      live = fitPhone();
      root.style.height = live ? stage.offsetHeight + length() + 'px' : '';
      read(); shown = target; paint();
    }
    const resized = () => { if (caseIsPinned() || window.innerWidth !== wide || caseScroller.clientHeight === high) layout(); };      // not when a phone hides its address bar
    track.querySelectorAll('img').forEach(im => { if (!caseIsPinned()) im.loading = 'eager'; im.addEventListener('load', layout); });
    if (track.tagName === 'IMG') track.addEventListener('load', layout);
    caseScroller.addEventListener('scroll', ask, { passive: true });
    window.addEventListener('resize', resized);
    caseCleanup.push(() => { cancelAnimationFrame(raf); caseScroller.removeEventListener('scroll', ask); window.removeEventListener('resize', resized); });
    layout();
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
  // videos play by themselves while you can see them; one button per group stops them
  function initVideos() {
    drawerContent.querySelectorAll('.film, .story-motion').forEach(group => {
      const videos = [...group.querySelectorAll('video')], button = group.querySelector('.film-toggle'), panel = group.closest('.story-panel');
      const spine = group.querySelector('.spine') ? initSpine(group.querySelector('.spine')) : null;      // the part that is drawn live
      const items = spine ? [...videos, spine.el] : videos, inView = new Set();
      let stopped = window.matchMedia('(prefers-reduced-motion: reduce)').matches;   // then they only play on request
      const update = () => {
        const pinned = caseIsPinned(), shown = !panel || !pinned || panel.classList.contains('is-active');
        items.forEach(v => {
          const tile = v.closest('.motion-tile');
          const on = shown && !stopped && inView.has(v) && (!tile || !pinned || tile.classList.contains('is-big'));       // side by side: only the large one moves
          if (spine && v === spine.el) spine.run(on); else if (on) v.play().catch(() => {}); else v.pause();
        });
        button.textContent = stopped ? 'Play' : 'Pause';
      };
      videos.forEach(v => { v.muted = true; });
      button.addEventListener('click', () => { stopped = !stopped; update(); });
      if (spine) initSwap(group, () => { stopped = false; update(); });
      const seen = new IntersectionObserver(list => { list.forEach(e => { if (e.intersectionRatio >= .3 || e.intersectionRect.height > 180) inView.add(e.target); else inView.delete(e.target); }); update(); }, { root: caseScroller, threshold: [0, .05, .1, .2, .3] });
      items.forEach(v => seen.observe(v));
      drawerContent.addEventListener('storychange', update);
      caseCleanup.push(() => { seen.disconnect(); drawerContent.removeEventListener('storychange', update); videos.forEach(v => v.pause()); if (spine) spine.stop(); });
    });
  }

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
  function initSwap(group, done) {
    const tiles = [...group.querySelectorAll('.motion-tile')];
    tiles.forEach(tile => tile.querySelector('.motion-open').addEventListener('click', () => {
      const before = tiles.map(t => t.getBoundingClientRect());
      tiles.forEach(t => t.classList.toggle('is-big', t === tile));
      if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) tiles.forEach((t, i) => {
        const a = before[i], b = t.getBoundingClientRect();
        t.animate([{ transformOrigin: '0 0', transform: `translate(${a.left - b.left}px,${a.top - b.top}px) scale(${a.width / b.width},${a.height / b.height})` }, { transformOrigin: '0 0', transform: 'none' }], { duration: 500, easing: 'cubic-bezier(.22,1,.36,1)' });
      });
      group.querySelector('.film-toggle').focus({ preventScroll: true });
      done();
    }));
  }
  // one rule: the spine bends towards a point. That point is the mouse, or a slow walk up and down when nobody touches it.
  function initSpine(el) {
    const tile = el.closest('.motion-tile'), tryTag = tile.querySelector('.motion-try');
    const rows = [...el.children].map(li => ({ li, link: li.firstElementChild, bone: li.querySelector('svg'), name: li.querySelector('b'), push: 0, tilt: 0, vp: 0, vt: 0 }));
    const n = rows.length, reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let running = false, mouse = null, raf = 0, last = 0, born = reduced ? -1 : 0, walk = 0, ended = false;     // born: 0 = not shown yet, -1 = in place
    const back = q => 1 + 2.8 * Math.pow(q - 1, 3) + 1.8 * Math.pow(q - 1, 2);         // clicks into place, a little too far and back
    const place = (r, i, now) => {
      const size = el.clientHeight / n;
      let y = 0, turn = 0, seen = 1, slide = 0, named = 1;
      if (born >= 0) {
        const t = born ? (now - born) / 1000 - (n - 1 - i) * .06 : 0, q = clamp01(t / .75), k = clamp01((t - .15) / .5);      // built from the base up
        y = -.9 * size * (1 - back(q)); turn = (i % 2 ? 40 : -40) * (1 - back(q)); seen = clamp01(t / .2); slide = -.25 * size * Math.pow(1 - k, 3); named = clamp01((t - .15) / .3);
      }
      const grow = 1 + .35 * r.push;
      r.link.style.transform = `translateX(${r.push * size}px)`;
      r.bone.style.transform = `translateY(${y}px) rotate(${r.tilt * 24 + turn}deg) scale(${grow})`; r.bone.style.opacity = seen;
      r.name.style.transform = `translateX(${r.push * size * .19 + slide}px)`; r.name.style.opacity = named;
    };
    function frame(now) {
      raf = 0;
      if (ended) return;
      const dt = Math.min(.034, (now - last) / 1000 || .016), size = el.clientHeight / n;
      last = now;
      if (born > 0 && now - born > n * 60 + 900) born = -1;
      if (running && born < 0 && mouse === null) walk += dt;
      const point = mouse !== null ? mouse : running && born < 0 ? el.clientHeight * (.5 + .46 * Math.cos(walk * 1.1)) : null;    // starts at the base
      let busy = running || born > 0;
      rows.forEach((r, i) => {
        const steps = point === null || (reduced && !running) ? null : ((i + .5) * size - point) / (1.72 * size);
        const push = steps === null ? 0 : Math.exp(-steps * steps), tilt = steps === null ? 0 : 2.33 * steps * push;
        for (let k = 0; k < 2; k++) {
          r.vp += ((push - r.push) * 150 - r.vp * 21) * dt / 2; r.push += r.vp * dt / 2;
          r.vt += ((tilt - r.tilt) * 150 - r.vt * 21) * dt / 2; r.tilt += r.vt * dt / 2;
        }
        if (Math.abs(push - r.push) + Math.abs(tilt - r.tilt) + Math.abs(r.vp) > .002) busy = true;
        place(r, i, now);
      });
      if (point !== null) { const on = Math.max(0, Math.min(n - 1, Math.floor(point / size))); rows.forEach((r, i) => r.li.classList.toggle('is-on', i === on)); }
      if (busy || mouse !== null) ask();
    }
    const ask = () => { if (!raf) raf = requestAnimationFrame(frame); };
    let letGo = 0;
    const bend = e => {
      if (!tile.classList.contains('is-big') && caseIsPinned()) return;
      const box = el.getBoundingClientRect();
      mouse = (e.clientY - box.top) * el.clientHeight / box.height; tryTag.classList.add('is-done'); clearTimeout(letGo); ask();
    };
    tile.addEventListener('pointermove', bend); tile.addEventListener('pointerdown', bend);
    tile.addEventListener('pointerleave', e => { clearTimeout(letGo); letGo = setTimeout(() => { mouse = null; ask(); }, e.pointerType === 'mouse' ? 0 : 900); });   // after a tap it stays bent for a moment
    rows.forEach((r, i) => place(r, i, 0));
    return {
      el,
      run(on) {
        if (on && !born) born = performance.now();
        if (!on && born > 0) born = -1;
        if (on !== running) { running = on; last = performance.now(); ask(); }
      },
      stop() { ended = true; cancelAnimationFrame(raf); }
    };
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
  function initMorph(root, m) {
    if (!root) return null;
    const page = root.querySelector('.morph-page'), photo = root.querySelector('.morph-photo'), after = photo.lastElementChild;
    const card = root.querySelector('.morph-card'), bar = root.querySelector('.morph-bar'), tag = root.querySelector('.tile-tag'), button = root.nextElementSibling;
    const parts = [...page.querySelectorAll('i')].map((el, i) => ({ el, cuts: [...el.children], p: m.pieces[i] }));
    const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const at = (t, a, d) => clamp01((t - a) / d), soft = k => k < .5 ? 4 * k * k * k : 1 - Math.pow(2 - 2 * k, 3) / 2, out = k => 1 - Math.pow(1 - k, 3), mix = (a, b, k) => a + (b - a) * k;
    const colour = (a, b, k) => `rgb(${a.map((v, i) => Math.round(mix(v, b[i], k))).join()})`;
    let side = 0, shown = -1, target = 0, raf = 0, last = 0, running = false;
    function draw(t) {
      if (t === shown) return;
      shown = t;
      const c = soft(at(t, .22, .18)), k = soft(at(t, .24, .22)), hug = soft(at(t, .3, .1));
      root.style.background = colour([255, 255, 255], [255, 248, 240], c);
      bar.style.background = colour([14, 183, 105], [30, 77, 69], c);
      photo.style.cssText = `left:${mix(-side, 752, k)}px;top:${mix(134, 174, k)}px;width:${mix(1440 + 2 * side, 640, k)}px;height:${mix(550, 640, k)}px;border-radius:${mix(0, 32, k)}px`;
      after.style.transform = `translateY(${100 * (1 - soft(at(t, .3, .18)))}%)`;                       // the new photo slides over the old one
      const words = [];
      parts.forEach(({ el, cuts, p: [kind, a, d, from, to] }) => {
        const q = at(t, a, d);
        if (kind === 'fall') {
          el.style.visibility = q === 1 ? 'hidden' : 'visible';
          el.style.transform = `translate(${from[0]}px,${from[1] + (1100 - from[1] * .4) * q * q}px) rotate(${to * q}deg)`;
        } else if (kind === 'rise') {
          el.style.visibility = q ? 'visible' : 'hidden'; el.style.opacity = Math.min(1, q * 1.6);
          el.style.transform = `translate(${from[0]}px,${from[1] + to * (1 - out(q))}px)`;
        } else {                                               // turn: travels to its new place and changes on the way
          const e = soft(q), w = mix(from[2], to[2], e), x = mix(from[0], to[0], e), y = mix(from[1] + from[3] / 2, to[1] + to[3] / 2, e);
          el.style.transform = `translate(${x}px,${y}px)`;
          if (from[1] > 600) words.push([x, x + w, y]);
          [from, to].forEach((b, i) => { cuts[i].style.transform = `scale(${w / b[2]}) translateY(-50%)`; });
          const f = at(q, .42, .24); cuts[0].style.opacity = 1 - f; cuts[1].style.opacity = f;
        }
      });
      // the white box closes around the words that stay, and travels with them for a while
      const l = mix(200, words[0][0] - 28, hug), r = mix(1240, words[1][1] + 28, hug);
      card.style.cssText = `left:${l}px;width:${r - l}px;top:${(words[0][2] + words[1][2]) / 2 - 47}px;opacity:${1 - at(t, .47, .07)}`;
      tag.textContent = t < .45 ? 'Current' : 'New, not live yet';
    }
    function fit() {
      const w = root.clientWidth, h = root.clientHeight, s = Math.min(w / 1440, h / 810) || .1;      // short screens: smaller, so the addresses stay in view
      side = (w / s - 1440) / 2;
      const t = Math.max(0, shown); shown = -1; draw(t);
      page.style.transform = `translateX(${(w - 1440 * s) / 2}px) scale(${s})`;
    }
    function frame(now) {
      const most = Math.min(.05, (now - last) / 1000) / 3;     // never faster than 3 seconds, also after a jump
      last = now;
      const d = target - shown;
      draw(Math.abs(d) < .0005 ? target : shown + Math.max(-most, Math.min(most, d * .18)));
      if (running && shown !== target) raf = requestAnimationFrame(frame); else { running = false; label(); }
    }
    function go(t, jump) {
      target = t;
      if (jump || still) { running = false; cancelAnimationFrame(raf); draw(still ? Math.round(t) : t); return; }
      if (!running && shown !== target) { running = true; last = performance.now(); raf = requestAnimationFrame(frame); }
    }
    // phones and tablets: it plays by itself once, when you reach it
    const label = () => { button.textContent = still ? (shown ? 'Show current' : 'Show new') : 'Replay'; button.classList.toggle('is-ready', still || (!running && shown === 1)); };
    let timer = 0;
    const play = () => { go(0, true); label(); clearTimeout(timer); timer = setTimeout(() => go(1), 700); };
    button.addEventListener('click', () => { if (still) { draw(shown ? 0 : 1); label(); } else play(); });
    let played = false;
    const seen = new IntersectionObserver(([e]) => { if (e.isIntersecting && !played && !caseIsPinned()) { played = true; if (still) { draw(1); label(); } else play(); } }, { root: caseScroller, threshold: .75 });
    seen.observe(root);
    const resize = new ResizeObserver(fit); resize.observe(root);
    fit();
    caseCleanup.push(() => { running = false; cancelAnimationFrame(raf); clearTimeout(timer); seen.disconnect(); resize.disconnect(); });
    return (active, p) => go(clamp01((p - .04) / .8), !active);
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
  function initStory(items) {
    const root = drawerContent.querySelector('.story');
    if (!root) return;
    const stage = root.querySelector('.story-stage'), tabBar = root.querySelector('.story-tabs');
    const panels = [...root.querySelectorAll('.story-panel')], tabs = [...root.querySelectorAll('.story-tab')];
    const n = panels.length;
    let current = -1, raf = 0;
    const step = () => Math.round(caseScroller.clientHeight * .7);
    const starts = items.reduce((list, s) => [...list, list[list.length - 1] + (s.scroll || 1)], [0]);      // in steps
    const scene = items.findIndex(s => s.morph), morph = initMorph(root.querySelector('.morph'), (items[scene] || {}).morph);
    function setActive(i) {
      if (i === current) return;
      current = i;
      const pinned = caseIsPinned();
      panels.forEach((p, k) => {
        p.classList.toggle('is-active', k === i); p.classList.toggle('is-before', k < i);
        if (pinned && k !== i) p.setAttribute('aria-hidden', 'true'); else p.removeAttribute('aria-hidden');
      });
      tabs.forEach((t, k) => { t.classList.toggle('is-active', k === i); t.classList.toggle('is-done', k < i); t.setAttribute('aria-selected', String(k === i)); t.tabIndex = k === i ? 0 : -1; });
      drawerContent.dispatchEvent(new Event('storychange'));
      const t = tabs[i];
      if (tabBar.scrollWidth > tabBar.clientWidth) tabBar.scrollTo({ left: t.offsetLeft - (tabBar.clientWidth - t.offsetWidth) / 2, behavior: 'smooth' });
    }
    function update() {
      raf = 0;
      if (!caseIsPinned()) return;
      const stick = parseFloat(getComputedStyle(stage).top) || 0;
      const scrolled = Math.max(0, stick - (root.getBoundingClientRect().top - caseScroller.getBoundingClientRect().top));
      const at = scrolled / step();
      const i = Math.max(0, Math.min(n - 1, starts.findIndex((s, k) => at < starts[k + 1] || k === n - 1)));
      setActive(i);
      tabs[i].style.setProperty('--p', clamp01((at - starts[i]) / (starts[i + 1] - starts[i])).toFixed(3));
      if (morph) morph(i === scene, clamp01((at - starts[scene]) / (starts[scene + 1] - starts[scene])));
    }
    const ask = () => { if (!raf) raf = requestAnimationFrame(update); };
    // phones: every step is a page. Swipe, tap a tab, or tap "Next" at the end of a page
    const rail = root.querySelector('.story-panels'), calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let railRaf = 0, rest = 0, settled = 0;
    const page = () => rail.scrollLeft / Math.max(1, rail.clientWidth);
    const tallOf = i => panels[Math.max(0, Math.min(n - 1, i))].offsetHeight;
    function slide() {
      railRaf = 0;
      if (caseIsPinned()) return;
      const p = page();
      setActive(Math.max(0, Math.min(n - 1, Math.round(p))));
      if (!calm) panels.forEach((el, k) => el.style.setProperty('--d', Math.max(-1, Math.min(1, k - p)).toFixed(3)));
      rail.style.height = Math.max(tallOf(Math.floor(p + .01)), tallOf(Math.ceil(p - .01))) + 'px';
      clearTimeout(rest); rest = setTimeout(settle, 130);
    }
    function settle() {
      if (caseIsPinned()) return;
      if (Math.abs(page() - current) > .02) { rest = setTimeout(settle, 130); return; }
      rail.style.height = tallOf(current) + 'px';
      const lost = panels[settled].contains(document.activeElement);
      panels.forEach((p, k) => { p.inert = k !== current; });
      if (current === settled) return;
      settled = current;
      if (lost) tabs[current].focus({ preventScroll: true });
      const top = root.getBoundingClientRect().top - caseScroller.getBoundingClientRect().top - drawer.querySelector('.drawer-header').offsetHeight;
      if (top < -4) caseScroller.scrollTo({ top: caseScroller.scrollTop + top, behavior: calm ? 'instant' : 'smooth' });      // a new page starts at its top
    }
    function turnTo(i) {
      const w = rail.clientWidth;
      if (Math.abs(i - current) > 1) rail.scrollTo({ left: (i + (i > current ? -1 : 1)) * w, behavior: 'instant' });      // far away: don't run past all pages
      rail.scrollTo({ left: i * w, behavior: calm ? 'instant' : 'smooth' });
    }
    rail.addEventListener('scroll', () => { if (!railRaf) railRaf = requestAnimationFrame(slide); }, { passive: true });
    root.querySelectorAll('.story-next').forEach(b => b.addEventListener('click', () => turnTo(+b.dataset.i)));
    const grow = new ResizeObserver(() => { if (!caseIsPinned() && Math.abs(page() - current) < .02) rail.style.height = tallOf(current) + 'px'; });
    panels.forEach(p => grow.observe(p));

    function layout() {
      const pinned = caseIsPinned(), keep = Math.max(0, current);
      root.style.height = pinned ? stage.offsetHeight + starts[n] * step() + 'px' : '';
      root.classList.toggle('is-swipe', !pinned);
      current = -1;
      if (pinned) { rail.style.height = ''; rail.scrollLeft = 0; panels.forEach(p => { p.inert = false; p.style.removeProperty('--d'); }); update(); return; }
      tabs.forEach(t => t.style.setProperty('--p', 1));
      rail.scrollTo({ left: keep * rail.clientWidth, behavior: 'instant' }); settled = keep; slide();
    }
    tabs.forEach((t, i) => t.addEventListener('click', () => {
      if (!caseIsPinned()) { turnTo(i); return; }
      const stick = parseFloat(getComputedStyle(stage).top) || 0;
      caseScroller.scrollTo({ top: root.getBoundingClientRect().top - caseScroller.getBoundingClientRect().top + caseScroller.scrollTop - stick + (starts[i] + (i === scene ? .9 * (starts[i + 1] - starts[i]) : 0)) * step() + 2, behavior: 'smooth' });
    }));
    tabBar.addEventListener('keydown', e => {
      if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return;
      const i = Math.max(0, Math.min(n - 1, tabs.indexOf(document.activeElement) + (e.key === 'ArrowRight' ? 1 : -1)));
      tabs[i].click(); tabs[i].focus({ preventScroll: true }); e.preventDefault();
    });
    caseScroller.addEventListener('scroll', ask, { passive: true });
    window.addEventListener('resize', layout);
    caseCleanup.push(() => { cancelAnimationFrame(raf); cancelAnimationFrame(railRaf); clearTimeout(rest); grow.disconnect(); caseScroller.removeEventListener('scroll', ask); window.removeEventListener('resize', layout); });
    layout();
  }

  // ── click an image to see it large and readable; click the video to load it
  (function () {
    let box = null, from = null;
    function close() { if (!box) return; box.remove(); box = null; if (from) from.focus({ preventScroll: true }); }
    function open(src, alt) {
      box = document.createElement('div');
      box.className = 'lightbox';
      box.setAttribute('role', 'dialog');
      box.setAttribute('aria-label', 'Enlarged image');
      box.innerHTML = '<button class="lightbox-close" aria-label="Close image">&times;</button><div class="lightbox-scroll"><img alt="" /></div><div class="lightbox-caption"></div>';
      const big = box.querySelector('img');
      big.src = src; big.alt = alt; box.querySelector('.lightbox-caption').textContent = alt;
      box.addEventListener('click', e => { if (!e.target.closest('.lightbox-scroll img')) close(); });
      document.body.appendChild(box);
      const size = () => { big.style.width = Math.max(window.innerWidth - 40, Math.min(big.naturalWidth || 1600, 1800)) + 'px'; };
      if (big.complete) size(); else big.addEventListener('load', size);
      box.querySelector('.lightbox-close').focus();
    }
    drawerContent.addEventListener('click', e => {
      const z = e.target.closest('[data-zoom]');
      if (z) { from = z; open(z.dataset.zoom, z.dataset.caption); return; }
      const v = e.target.closest('[data-youtube]');
      if (v) {
        const f = document.createElement('iframe');
        f.src = 'https://www.youtube-nocookie.com/embed/' + v.dataset.youtube + '?autoplay=1&rel=0';
        f.title = 'Project demo video'; f.allow = 'autoplay; fullscreen; encrypted-media'; f.allowFullscreen = true;
        f.className = 'look-iframe';
        v.replaceWith(f);
      }
    });
    document.addEventListener('keydown', e => {
      if (e.key === 'Escape' && box) { e.stopImmediatePropagation(); close(); }
    }, true);
  })();

  function openDrawer(project, keepFocusTarget) {
    if (!keepFocusTarget) lastFocused = document.activeElement;
    caseCleanup.forEach(f => f()); caseCleanup = [];

    const [name, what] = splitTitle(project.title);
    const linkText = { live: 'Visit the live website', demo: 'Watch the demo', figma: 'Open the Figma file' };
    const links = Object.entries(project.links || {}).filter(([, v]) => v)
      .map(([k, v]) => `<a class="sheet-link" href="${v}" target="_blank" rel="noopener">${linkText[k] || cap(k)} <span aria-hidden="true">&#8599;</span></a>`).join('');
    // results that are not already in the main numbers are added next to them
    const seen = project.stats.map(s => s.value);
    const numbers = [...project.stats, ...project.outcome.filter(o => !seen.includes(o.value))].slice(0, 4);
    const next = PROJECTS[(PROJECTS.indexOf(project) + 1) % PROJECTS.length];
    const [nextName, nextWhat] = splitTitle(next.title);

    const facts = `<dl class="case-facts">
        <div><dt>Role</dt><dd>${project.role}</dd></div>
        <div><dt>When</dt><dd>${project.period}</dd></div>
        <div><dt>For</dt><dd>${project.client}</dd></div>
      </dl>`;

    drawerMeta.innerHTML = `<div class="case-bar-name">${name}</div>`;
    drawerContent.innerHTML = `
      <header class="case-open">
        <h2 class="case-name">${name}</h2>
        <p class="case-what">${what}</p>
      </header>

      <section class="sheet" aria-label="About the project">
        ${facts}
        ${project.summary ? `<div class="sheet-main sheet-pad">
          <p class="sheet-p">${project.summary}</p>
          ${links ? `<div class="sheet-links">${links}</div>` : ''}
          ${project.isConfidential ? '<p class="case-note">Confidential project. I&rsquo;m showing these visuals with permission and left out anything sensitive.</p>' : ''}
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

      <button type="button" class="sheet case-next">
        <span class="case-next-image"><img src="${next.cardImage}" alt="" loading="lazy" /></span>
        <span class="case-next-label">Next project</span>
        <span class="case-next-name"><span class="case-name">${nextName}</span><span class="sheet-p">${nextWhat}</span></span>
      </button>
    `;
    drawerContent.querySelector('.case-next').addEventListener('click', () => openDrawer(next, true));

    // Shareable link to this case study, e.g. yoursite/#case/asml
    history.replaceState(null, '', '#case/' + project.id);

    drawer.removeAttribute('hidden');
    drawer.setAttribute('aria-label', plain(project.title));
    document.body.classList.add('case-is-open');
    overlay.classList.add('active');
    overlay.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
    drawer.scrollTo({ top: 0, behavior: 'instant' });
    initLook(project.showcase);
    initStory(project.sections);
    initVideos();
    if (document.fonts) document.fonts.ready.then(() => window.dispatchEvent(new Event('resize')));
    requestAnimationFrame(() => drawerClose.focus({ preventScroll: true }));
  }

  function closeDrawer() {
    if (proofOpener) { const o = proofOpener; proofOpener = null; setTimeout(() => o.focus({ preventScroll: true }), 50); }
    caseCleanup.forEach(f => f()); caseCleanup = [];
    history.replaceState(null, '', location.pathname + location.search);
    drawer.setAttribute('hidden', '');
    drawerContent.innerHTML = '';            // also stops a playing video
    document.body.classList.remove('case-is-open');
    overlay.classList.remove('active');
    overlay.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
    if (lastFocused) lastFocused.focus({ preventScroll: true });
  }

  drawerClose.addEventListener('click', closeDrawer);
  overlay.addEventListener('click', closeDrawer);

  document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && !drawer.hasAttribute('hidden')) closeDrawer();
  });

  // Trap focus in drawer
  drawer.addEventListener('keydown', e => {
    if (e.key !== 'Tab') return;
    const focusables = drawer.querySelectorAll('a, button:not([tabindex="-1"]), input, textarea, iframe, [tabindex]:not([tabindex="-1"])');
    const first = focusables[0];
    const last  = focusables[focusables.length - 1];
    if (e.shiftKey) {
      if (document.activeElement === first) { e.preventDefault(); last.focus(); }
    } else {
      if (document.activeElement === last) { e.preventDefault(); first.focus(); }
    }
  });

  // Skills: open the project that proves it
  let proofOpener = null;
  document.querySelectorAll('.skill-proof-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const project = PROJECTS.find(p => p.id === btn.dataset.case);
      if (!project) return;
      openDrawer(project);
      proofOpener = btn;          // give focus back to this button after closing
    });
  });

  // Open a case study straight from a shared link
  const caseMatch = location.hash.match(/^#case\/([\w-]+)$/);
  const linkedProject = caseMatch && PROJECTS.find(p => p.id === caseMatch[1]);
  if (linkedProject) openDrawer(linkedProject);

  // ─── CONTACT FORM ───────────────────────────────────────────
  // A letter with blanks. On send it folds, the button turns into the envelope, and it flies off once Formspree has it.
  const form = document.getElementById('contact-form');
  if (form) {
    const post = document.getElementById('post'), letter = document.getElementById('letter'), send = document.getElementById('contact-submit');
    const error = document.getElementById('letter-error'), after = document.getElementById('letter-after'), viaMail = document.getElementById('letter-mail');
    const field = form.elements, value = n => field[n].value.trim();
    const isElse = () => field.role.value === 'something else';

    // every blank is as wide as what is written in it
    const fit = el => { const blank = el.closest('.blank'); blank.dataset.value = (el.value || el.placeholder) + (el.matches('textarea') ? ' ' : ''); blank.classList.toggle('is-empty', !el.value); };
    const blanks = [...letter.querySelectorAll('input, select, textarea')];
    const choose = () => { letter.classList.toggle('is-else', isElse()); field.what.required = isElse(); };
    blanks.forEach(el => {
      ['input', 'change'].forEach(type => el.addEventListener(type, () => {
        fit(el); choose();
        if (el.getAttribute('aria-invalid')) { el.removeAttribute('aria-invalid'); el.removeAttribute('aria-describedby'); error.textContent = ''; }
      }));
      fit(el);
    });
    choose();

    const text = () => [
      'Hi Ali,', '',
      `I’m ${value('name')}${value('company') ? ` from ${value('company')}` : ''}.`,
      `We’re looking for ${isElse() ? `something else: ${value('what')}` : `a ${field.role.value}`}.`,
      `Write me back at ${value('email')}.`,
      ...(value('ps') ? ['', `P.S. ${value('ps')}`] : [])
    ].join('\n');
    const subject = () => `${isElse() ? 'A letter' : field.role.value[0].toUpperCase() + field.role.value.slice(1)} from ${value('name')}${value('company') ? `, ${value('company')}` : ''}`;

    // true only when Formspree says it has the letter
    async function deliver() {
      const stop = new AbortController(), timer = setTimeout(() => stop.abort(), 15000);
      try {
        const answer = await fetch(form.action, {
          method: 'POST', signal: stop.signal, headers: { Accept: 'application/json', 'Content-Type': 'application/json' },
          body: JSON.stringify({ name: value('name'), email: value('email'), company: value('company'), message: text(), subject: subject(), _gotcha: field._gotcha.value })
        });
        return answer.ok;
      } catch { return false; } finally { clearTimeout(timer); }
    }
    // the way out when sending fails: the visitor's own email app with the letter in it
    function openMail() {
      const a = document.createElement('a');
      a.href = `mailto:alipanahi090@gmail.com?subject=${encodeURIComponent(subject())}&body=${encodeURIComponent(text().replace(/\n/g, '\r\n'))}`;
      a.hidden = true; document.body.append(a); a.click(); a.remove();
    }

    const still = window.matchMedia('(prefers-reduced-motion: reduce)');
    const mix = (a, b, q) => a + (b - a) * q, out = q => 1 - Math.pow(1 - q, 3), both = q => q < .5 ? 4 * q * q * q : 1 - Math.pow(2 - 2 * q, 3) / 2;
    const END = 2.9, FLY = 2.1;
    let stage = null, playing = false, sending = false;

    // the paper in three parts with a front and a back, and the envelope in three layers so the paper can go between them
    function buildStage() {
      stage?.el.remove();
      const box = post.getBoundingClientRect(), W = letter.offsetWidth, L = letter.offsetHeight, H = form.offsetHeight, view = document.documentElement;
      const page = letter.cloneNode(true); page.removeAttribute('id');
      page.querySelectorAll('input, select, textarea').forEach(el => el.remove());
      if (!value('company')) page.querySelector('.if-company').remove();
      if (!value('ps')) page.querySelector('.letter-ps').remove();
      const el = document.createElement('div'); el.className = 'post-stage'; el.setAttribute('aria-hidden', 'true');
      el.innerHTML = `<div class="env env-back"></div><div class="env env-flap"><i></i></div><div class="letter-paper">${[0, 1, 2].map(() => '<div class="fold"><div class="fold-front"></div><div class="fold-back"></div></div>').join('')}</div><div class="env env-front"><i></i></div><div class="env env-seal"><b>AP</b></div>`;
      const w = Math.min(400, W), h = w * .6, edge = Math.min(24, box.left / 2), third = (L + 2 * edge) / 3;   // edge: the empty border of the paper
      const paper = el.querySelector('.letter-paper'), folds = [...paper.children];
      paper.style.cssText = `width:${W + 2 * edge}px;height:${third * 3}px`;
      folds.forEach((f, i) => {
        f.style.cssText = `top:${i * third}px;height:${third}px`;
        const copyOf = page.cloneNode(true); copyOf.style.cssText = `width:${W}px;left:${edge}px;top:${edge - i * third}px`;
        f.firstChild.append(copyOf);
      });
      const env = [...el.querySelectorAll('.env')]; env.forEach(e => { e.style.width = `${w}px`; e.style.height = `${h}px`; });
      const s = Math.min((w - 28) / (W + 2 * edge), h * .78 / third);
      const middle = (Math.max(box.top, 70) + Math.min(box.bottom, view.clientHeight)) / 2 - box.top;          // the middle of what you can see
      const cy = Math.min(Math.max(middle + h * .25, h / 2), Math.max(H - h / 2, h / 2)), b = send.getBoundingClientRect();
      post.append(el);
      stage = {
        el, paper, folds, env, flap: el.querySelector('.env-flap'), front: el.querySelector('.env-front'), seal: el.querySelector('.env-seal b'),
        W, L, edge, w, h, s, cy, cx: W / 2, tall: third * s,
        from: { x: b.left - box.left + b.width / 2, y: b.top - box.top + b.height / 2, sx: b.width / w, sy: b.height / h },
        away: { x: Math.min(W / 2 + view.clientWidth * .25, view.clientWidth - box.left - w * .45), y: -box.top - h }
      };
    }
    function draw(t) {
      const g = stage, at = (a, b) => clamp01((t - a) / (b - a));
      const lift = out(at(0, .25)), low = both(at(.12, .6)), high = both(at(.42, .92)), go = both(at(.85, 1.2)), into = both(at(1.2, 1.58));
      const grow = both(at(.4, .9)), open = both(at(.8, 1.12)), shut = both(at(1.58, 1.88)), seal = at(1.84, 2.04), fly = at(FLY, 2.75);
      const top = g.cy - g.h / 2, above = top - g.tall / 2 - 6, inside = top + g.tall / 2 + g.h * .1;
      const y = mix(mix(g.L / 2, above, go), inside, into), s = mix(mix(1, .95, lift), g.s, go);
      g.paper.style.transform = `translate(${-g.edge}px,${y - g.L / 2 - g.edge}px) perspective(1500px) scale(${s})`;
      g.paper.style.setProperty('--lift', lift);
      g.paper.style.display = shut < 1 ? '' : 'none';
      g.folds[2].style.transform = `rotateX(${179.4 * low}deg)`;
      g.folds[0].style.transform = `translateZ(${2 * high}px) rotateX(${-179.4 * high}deg)`;
      const back = fly * fly * (2.4 * fly - 1.4);                                                          // a small step back, then away
      const ex = mix(mix(g.from.x, g.cx, grow), g.away.x, back), ey = mix(mix(g.from.y, g.cy, grow), g.away.y, back);
      const move = `translate(${ex - g.w / 2}px,${ey - g.h / 2}px) rotate(${14 * back}deg) scale(${mix(g.from.sx, 1, grow) * mix(1, .55, fly)},${mix(g.from.sy, 1, grow) * mix(1, .55, fly)})`;
      g.env.forEach(e => { e.style.transform = move; });
      const turn = 180 * (open - shut);
      g.flap.firstChild.style.transform = `perspective(900px) rotateX(${turn}deg)`;
      g.flap.classList.toggle('is-inside', turn > 90);
      g.flap.style.zIndex = turn > 90 || into < 1 ? 1 : 4; g.front.style.zIndex = go < 1 ? 1 : 3;
      g.seal.style.transform = `translate(-50%,-50%) scale(${seal ? 1 + 2.8 * Math.pow(seal - 1, 3) + 1.8 * Math.pow(seal - 1, 2) : 0})`;
    }
    // gate: undefined while we wait for the answer, then true or false
    function play(from, to, done, gate) {
      buildStage(); draw(from); form.classList.add('is-away'); playing = true;
      const forward = to > from;
      let t = from, last = performance.now();
      requestAnimationFrame(function frame(now) {
        t += Math.min(.05, Math.max(0, (now - last) / 1000)) * (forward ? 1 : -1.7); last = now;
        const answer = gate ? gate() : true;
        if (forward && t >= FLY && answer !== true) t = FLY;                                                // the closed envelope waits here
        draw(Math.min(END, Math.max(0, t)));
        if (forward && t === FLY && answer === false) { stage.el.remove(); return done(false); }
        if (forward ? t < to : t > to) return requestAnimationFrame(frame);
        playing = false; stage.el.remove(); done(true);
      });
    }
    function showAfter() {
      form.classList.add('is-away'); after.hidden = false; document.getElementById('letter-to').textContent = value('email');
      const box = post.getBoundingClientRect(), middle = (Math.max(box.top, 70) + Math.min(box.bottom, window.innerHeight)) / 2 - box.top;
      after.style.top = `${Math.max(0, Math.min(middle - after.offsetHeight / 2, box.height - after.offsetHeight))}px`;
      after.focus({ preventScroll: true });
    }
    const showForm = () => { form.classList.remove('is-away'); send.focus({ preventScroll: true }); };
    const failed = () => { showForm(); error.textContent = 'Your letter didn’t go out. Try again, or use your email app.'; viaMail.hidden = false; };

    form.addEventListener('submit', e => {
      e.preventDefault();
      if (playing || sending || form.classList.contains('is-away')) return;
      const wrong = [
        ['name', !value('name'), 'Fill in your name.'],
        ['what', isElse() && !value('what'), 'Fill in what you are looking for.'],
        ['email', !value('email'), 'Fill in your email, so I can write back.'],
        ['email', !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value('email')), 'Check your email, it looks incomplete.']
      ].find(x => x[1]);
      if (wrong) {
        const el = field[wrong[0]];
        error.textContent = wrong[2]; el.setAttribute('aria-invalid', 'true'); el.setAttribute('aria-describedby', 'letter-error'); el.focus();
        return;
      }
      document.activeElement?.blur(); error.textContent = ''; viaMail.hidden = true;
      if (still.matches) {
        sending = true; send.textContent = 'Sending…';
        deliver().then(ok => { sending = false; send.textContent = 'Send the letter'; if (ok) showAfter(); else failed(); });
        return;
      }
      let answer;
      deliver().then(ok => { answer = ok; });
      play(0, END, ok => { if (ok) showAfter(); else play(FLY, 0, failed); }, () => answer);
    });
    document.getElementById('letter-back').addEventListener('click', () => { after.hidden = true; if (still.matches) showForm(); else play(END, 0, showForm); });
    viaMail.addEventListener('click', openMail);
  }

  // ─── THE TERRIBLE FORM: falls apart while you scroll, and what is left becomes the letter ─
  let toLetter = null;                                        // scrolls to the finished letter (used by every link to contact)
  (function () {
    const post = document.getElementById('post');
    if (!post || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;   // then the letter is just there
    const pin = post.parentElement, main = pin.parentElement, sheet = main.parentElement, side = sheet.querySelector('.sheet-side'), title = side.querySelector('.sheet-title'), letter = document.getElementById('letter'), send = document.getElementById('contact-submit');
    // [label, kind, wide, only on wide screens, name of the blank it turns into]
    const FIELDS = [
      ['Title', 'pick', 0, 1], ['First name', '', 0, 0, 'name'], ['Middle name'],
      ['Last name', '', 0, 1], ['Email', '', 0, 0, 'email'], ['Confirm email'],
      ['Company', '', 0, 0, 'company'], ['Confirm email again'], ['Fax number', '', 0, 1],
      ['Upload your CV', 'file'], ['Now type your CV again', 'area', 1],
      ['How did you hear about us?', 'pick'], ['Shoe size'], ['Blood type', 'pick', 0, 1],
      ['I have read all 48 pages of the terms', 'check', 1], ['', 'buttons']
    ];
    const mess = document.createElement('div');
    mess.className = 'mess'; mess.setAttribute('aria-hidden', 'true');
    mess.innerHTML = FIELDS.map(([label, kind = '', wide, desk, blank]) => {
      const cls = `${wide ? ' is-wide' : ''}${desk ? ' is-desk' : ''}`;
      if (kind === 'buttons') return '<div class="mess-end"><div class="bit bit-button">Reset</div><div class="bit bit-button" data-to="send"><i class="box"></i><span>Next</span></div></div>';
      if (kind === 'check') return `<div class="bit bit-check${cls}"><i class="box"></i><span>${label} <b>*</b></span></div>`;
      const inside = { pick: 'Please select', file: '<em>Choose file</em> No file chosen' }[kind] || '';
      return `<div class="bit${cls}"${blank ? ` data-to="${blank}"` : ''}><span>${label} <b>*</b></span><i class="box${kind ? ` box-${kind}` : ''}">${inside}</i></div>`;
    }).join('');
    post.prepend(mess); main.classList.add('has-mess');

    const lines = [...letter.children, send.parentElement];
    const all = [...mess.querySelectorAll('.bit')], stay = all.filter(b => b.dataset.to), junk = all.filter(b => !b.dataset.to);
    stay.forEach(b => { b.goal = b.dataset.to === 'send' ? send : document.getElementById('contact-form').elements[b.dataset.to].closest('.blank'); b.goal.classList.add('is-goal'); });
    const both = q => q < .5 ? 4 * q * q * q : 1 - Math.pow(2 - 2 * q, 3) / 2, mix = (a, b, q) => a + (b - a) * q;
    let room = 1, stick = 0, pad = 0, cur = 0, busy = false, last = 0, kept = false;

    function measure() {
      const small = window.innerWidth <= 960;                                                                          // phones: the title is pinned together with the form
      if (small !== (title.parentElement === pin)) { if (small) pin.prepend(title); else side.prepend(title); }
      sheet.classList.toggle('is-one', small);
      const css = getComputedStyle(main);
      pad = parseFloat(css.paddingTop); stick = parseFloat(getComputedStyle(pin).top);
      room = Math.max(1, main.clientHeight - pad - parseFloat(css.paddingBottom) - pin.offsetHeight);
      mess.style.display = ''; all.forEach(b => { b.style.transform = ''; b.style.visibility = ''; });
      const p0 = post.getBoundingClientRect();
      stay.forEach(b => {
        const box = b.querySelector('.box'); box.removeAttribute('style');
        const from = box.getBoundingClientRect(), own = b.getBoundingClientRect(), to = b.goal.getBoundingClientRect();
        b.path = { ox: own.left - p0.left, oy: own.top - p0.top, a: [from.left - p0.left, from.top - p0.top, from.width, from.height], b: [to.left - p0.left, to.top - p0.top, to.width, to.height] };
      });
      junk.forEach((b, i) => { const r = b.getBoundingClientRect(); b.fall = window.innerHeight - stick - post.offsetTop - (r.top - p0.top) + 60; b.start = .05 + .4 * ((i * 7) % junk.length) / junk.length; b.turn = (i % 2 ? 1 : -1) * (14 + (i * 5) % 17); });
    }
    function render(p) {
      const at = (a, b) => clamp01((p - a) / (b - a));
      junk.forEach(b => {
        const q = at(b.start, b.start + .28), hang = Math.min(1, q / .25), drop = Math.max(0, (q - .2) / .8);   // first it hangs by one corner, then it drops
        b.style.visibility = q === 1 ? 'hidden' : '';                                    // it keeps its place, so the others don't move up
        b.style.transform = q === 1 ? '' : `translateY(${b.fall * drop * drop}px) rotate(${b.turn * (.35 * hang + .65 * drop)}deg)`;
      });
      stay.forEach((b, i) => {
        const q = both(at(.5 + i * .04, .78 + i * .04)), { ox, oy, a, b: z } = b.path, box = b.querySelector('.box'), v = k => mix(a[k], z[k], q);
        b.style.setProperty('--q', q); b.style.opacity = 1 - at(.92, .97);
        b.querySelector('span').style.opacity = 1 - at(.44, .54);
        box.style.cssText = `position:absolute;left:${v(0) - ox}px;top:${v(1) - oy}px;width:${v(2)}px;height:${v(3)}px`;
      });
      lines.forEach((l, i) => { l.style.opacity = at(.56 + i * .05, .68 + i * .05); });
      stay.forEach(b => { b.goal.style.opacity = at(.9, .95); });
      const done = p === 1;
      mess.style.display = done ? 'none' : '';
      post.classList.toggle('is-mess', !done);
      if (done) { lines.forEach(l => { l.style.opacity = ''; }); stay.forEach(b => { b.goal.style.opacity = ''; }); }
    }
    const page = document.documentElement;
    const target = () => {
      if (kept) return 1;
      const gone = stick - main.getBoundingClientRect().top - pad, left = page.scrollHeight - window.innerHeight - window.scrollY;
      return clamp01(gone / Math.min(room * .94, gone + left - 4));                                                  // ready a little before it lets go, or where the page ends
    };
    function tick(now) {
      const goal = target(), dt = Math.min(50, now - last || 16); last = now;
      const step = (goal - cur) * (1 - Math.exp(-dt / 90)), most = dt / 1300;                                        // even a fast scroll shows it falling
      cur += Math.max(-most, Math.min(most, step));
      if (Math.abs(goal - cur) < .0015) cur = goal;
      render(cur);
      if (cur !== goal) requestAnimationFrame(tick); else busy = false;
    }
    const wake = () => { if (!busy && target() !== cur) { busy = true; last = performance.now(); requestAnimationFrame(tick); } };
    const reset = () => { if (cur === 1 && target() === 1) { measure(); render(1); return; } measure(); cur = target(); render(cur); };
    let tries = 0, touched = false;
    ['wheel', 'touchstart', 'keydown'].forEach(type => window.addEventListener(type, () => { touched = true; }, { passive: true }));
    const goTo = smooth => window.scrollTo({ top: window.scrollY + main.getBoundingClientRect().top + pad - stick + room, behavior: smooth ? 'smooth' : 'instant' });
    toLetter = smooth => { tries = 2; touched = false; goTo(smooth); };
    window.addEventListener('scrollend', () => { if (tries && !touched && target() < 1) { tries--; goTo(true); } else tries = 0; });   // pictures that load on the way move the page
    const keep = () => { if (!kept) { kept = true; wake(); } };                                                     // once someone writes, the letter stays

    reset();
    window.addEventListener('scroll', wake, { passive: true });
    let width = window.innerWidth;
    window.addEventListener('resize', () => { if (window.innerWidth !== width || !('ontouchstart' in window)) { width = window.innerWidth; reset(); } });
    document.fonts?.ready.then(reset);
    mess.addEventListener('click', () => toLetter(true));
    post.addEventListener('focusin', () => { if (cur < 1) { kept = true; cur = 1; render(1); requestAnimationFrame(() => toLetter(false)); } });               // with the keyboard you go straight to the letter
    letter.addEventListener('input', keep); send.form.addEventListener('submit', keep);
    if (location.hash === '#contact') window.addEventListener('load', () => setTimeout(() => { toLetter(false); setTimeout(() => { if (!touched && target() < 1) toLetter(true); }, 700); }, 60));
  })();
  document.getElementById('nav-cta')?.addEventListener('click', () => { if (toLetter) toLetter(true); else document.getElementById('contact').scrollIntoView({ behavior: 'smooth' }); });

  // ─── SMOOTH SCROLL FOR NAV LINKS ────────────────────────────
  document.querySelectorAll('a[href^="#"]').forEach(a => {
    a.addEventListener('click', e => {
      const target = document.querySelector(a.getAttribute('href'));
      if (target) {
        e.preventDefault();
        if (target.id === 'contact' && toLetter) return toLetter(true);
        const navH = parseInt(getComputedStyle(document.documentElement).getPropertyValue('--nav-h'));
        const top = target.getBoundingClientRect().top + window.scrollY - navH;
        window.scrollTo({ top, behavior: 'smooth' });
      }
    });
  });

  // ─── ABOUT: your name splits, the photo grows between, then the sides change ─
  (function () {
    const stage = document.querySelector('.about-stage');
    if (!stage) return;
    const sticky = stage.querySelector('.about-sticky');
    const lefts = [...stage.querySelectorAll('.ab-left')];
    const rights = [...stage.querySelectorAll('.ab-right')];
    const dots = [...stage.querySelectorAll('.ab-dot')];
    const shots = [...stage.querySelectorAll('.ab-shot')];
    const n = lefts.length;
    // wrap every word so it can be revealed on its own (spaces stay as real text)
    const splitWords = (el, masked) => {
      const words = el.textContent.trim().split(/\s+/);
      el.textContent = '';
      words.forEach((word, i) => {
        if (i) el.append(' ');
        const w = document.createElement('span');
        w.className = 'w'; w.textContent = word;
        if (masked) { const m = document.createElement('span'); m.className = 'wm'; m.append(w); el.append(m); }
        else el.append(w);
      });
    };
    if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      stage.querySelectorAll('.ab-title').forEach(el => splitWords(el, true));
      stage.querySelectorAll('.ab-sum, .ab-cell h3, .ab-cell p').forEach(el => splitWords(el, false));
    }
    const wordCache = new Map();
    const wordsOf = el => { if (!wordCache.has(el)) wordCache.set(el, [...el.querySelectorAll('.w')]); return wordCache.get(el); };
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const desktop = () => window.innerWidth > 960;
    // scroll length, in screens: intro, settle, then one per step
    let INTRO = reduce ? 0 : 1.1, SETTLE = reduce ? 0 : 0.35, STEP = 1.2;
    let mode = 'still', unit = 1, high = 0, photo = 0, TOP = 20;       // wide, phone, or still (it doesn't fit, or less motion is asked for)
    let target = 0, shown = 0, current = -1, raf = 0;

    const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
    const inOut = t => t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
    const out = t => 1 - Math.pow(1 - t, 3);
    const total = () => (INTRO + SETTLE + n * STEP) * unit;

    let lean = 0;
    const bigs = stage.querySelectorAll('.ab-big');
    function setMode() {
      rights.forEach(el => { el.style.top = ''; });
      stage.classList.remove('is-pinned');
      if (desktop()) { mode = 'wide'; unit = window.innerHeight; if (!reduce) { INTRO = 1.1; SETTLE = .35; STEP = 1.2; } return; }
      mode = 'still';
      if (reduce) return;
      stage.classList.add('is-pinned');
      high = sticky.offsetHeight;
      const pad = parseFloat(getComputedStyle(lefts[0]).paddingLeft), text = Math.max(...lefts.map((el, k) => el.offsetHeight + 18 + rights[k].offsetHeight));
      photo = Math.min(high * .46, sticky.offsetWidth - 2 * pad, high - TOP - 20 - text - 20);
      if (photo < 96) { stage.classList.remove('is-pinned'); return; }
      mode = 'phone'; unit = high; INTRO = .9; SETTLE = .3; STEP = .85;
      const top = TOP + photo + 20;
      stage.style.setProperty('--ph', photo + 'px'); stage.style.setProperty('--pw', Math.min(Math.max(photo * 1.05, 150), sticky.offsetWidth - 2 * pad) + 'px'); stage.style.setProperty('--top', top + 'px');
      rights.forEach((el, k) => { el.style.top = top + lefts[k].offsetHeight + 18 + 'px'; });
    }
    function layout() {
      setMode();
      lean = bigs.length === 2 ? (bigs[0].offsetWidth - bigs[1].offsetWidth) / 2 : 0;
      stage.style.height = mode !== 'still' ? (sticky.offsetHeight + total()) + 'px' : 'auto';
      readTarget(); shown = target; paint();
    }
    function readTarget() {
      if (mode === 'still') { target = 0; return; }
      const stuckAt = parseFloat(getComputedStyle(sticky).top) || 0;
      target = clamp((stuckAt - stage.getBoundingClientRect().top) / total(), 0, 1);
    }
    function setActive(i) {
      if (i === current) return;
      current = i;
      [lefts, rights].forEach(list => list.forEach((el, k) => el.classList.toggle('is-active', k === i)));
      dots.forEach((d, k) => d.classList.toggle('is-active', k === i));
    }
    function paint() {
      if (mode === 'still') { sticky.removeAttribute('style'); shots.forEach(el => el.removeAttribute('style')); stage.querySelectorAll('.ab-title,.ab-sum,.ab-cell').forEach(el => { el.style.removeProperty('--t'); el.style.removeProperty('--y'); }); return; }
      const screens = shown * total() / unit, phone = mode === 'phone';
      const e = INTRO ? inOut(clamp(screens / INTRO, 0, 1)) : 1;
      const s = SETTLE ? out(clamp((screens - INTRO) / SETTLE, 0, 1)) : 1;
      const sc = phone ? (.36 + e * .76) - s * .12 : (.42 + e * .88) - s * .30;            // small -> big -> final size
      const ty = phone ? s * (TOP + photo / 2 - high / 2) : -s * 16;                              // the photo starts between the two words, on their line
      const sx = lean * (1 - e);                       // "Panahi" is longer than "Ali": shift so the whole line is centered
      const ry = (1 - e) * 38;
      const wx = e * window.innerWidth * .62;
      const wo = 1 - clamp((e - .55) / .45, 0, 1);
      sticky.style.setProperty('--sc', sc.toFixed(4));
      sticky.style.setProperty('--ty', ty.toFixed(1) + 'px');
      sticky.style.setProperty('--sx', sx.toFixed(1) + 'px');
      sticky.style.setProperty('--ry', ry.toFixed(2) + 'deg');
      sticky.style.setProperty('--wx', wx.toFixed(1) + 'px');
      sticky.style.setProperty('--wo', wo.toFixed(3));
      if (phone) sticky.style.setProperty('--wy', (sc * photo / 2 + 14).toFixed(1) + 'px');       // the photo pushes the two words apart
      sticky.style.setProperty('--g', s.toFixed(3));
      // text follows the scroll: each piece fades in on its own stretch of the step
      const into = screens - INTRO - SETTLE * 0.4;
      const idx = into < 0 ? -1 : clamp(Math.floor(into / STEP), 0, n - 1);
      setActive(idx);
      // [start, end] of each piece inside a step, in reading order: headline, its summary, then the two notes
      const slots = [[.04, .24], [.24, .44], [.44, .64], [.64, .84]];
      const place = (el, k, slot) => {
        let t = 0, y = 0, enter = 0;
        if (into >= 0) {
          const p = clamp((into - k * STEP) / STEP, 0, 1);
          enter = clamp((p - slot[0]) / (slot[1] - slot[0]), 0, 1);
          if (reduce) { t = (k === idx) ? 1 : 0; }
          else {
            const ex = k < n - 1 ? clamp((p - .9) / .1, 0, 1) : 0;     // leaves upward before the next step
            t = clamp(enter / .12, 0, 1) * (1 - ex);
            y = (1 - out(clamp(enter / .5, 0, 1))) * 36 - ex * 50;
          }
        }
        el.style.setProperty('--t', t.toFixed(3));
        el.style.setProperty('--y', y.toFixed(1) + 'px');
        el.style.setProperty('--l', out(clamp(enter / .6, 0, 1)).toFixed(3));   // divider line draws itself
        if (el._enter === enter) return;
        el._enter = enter;
        const words = wordsOf(el), spread = 3;                                   // about 3 words move at once
        words.forEach((w, i) => w.style.setProperty('--w', out(clamp((enter * (words.length + spread - 1) - i) / spread, 0, 1)).toFixed(3)));
      };
      lefts.forEach((el, k) => {
        place(el.querySelector('.ab-title'), k, slots[0]);
        place(el.querySelector('.ab-sum'), k, slots[1]);
      });
      // each photo slides over the one before it at the start of its step; after the last one the portrait comes back
      const wipe = k => reduce ? (idx >= k ? 1 : 0) : inOut(clamp(((into - k * STEP) / STEP + .08) / .24, 0, 1));
      shots.forEach((el, i) => {
        const k = +el.dataset.step, last = i === shots.length - 1;
        const inn = wipe(k), off = last ? wipe(k + 1) : 0;
        const covered = !last && wipe(+shots[i + 1].dataset.step) === 1;
        el.style.visibility = inn > 0 && off < 1 && !covered ? 'visible' : 'hidden';
        el.style.clipPath = `inset(${((1 - inn) * 100).toFixed(2)}% 0 ${(off * 100).toFixed(2)}% 0 round 16px)`;
      });
      rights.forEach((el, k) => {
        const cells = el.querySelectorAll('.ab-cell');
        place(cells[0], k, slots[2]);
        place(cells[1], k, slots[3]);
      });
    }
    function loop() {
      raf = 0;
      readTarget();
      const d = target - shown;
      shown = Math.abs(d) < 0.0003 ? target : shown + d * (reduce ? 1 : 0.14);
      paint();
      if (shown !== target) raf = requestAnimationFrame(loop);
    }
    const kick = () => { if (!raf) raf = requestAnimationFrame(loop); };
    window.addEventListener('scroll', kick, { passive: true });
    let wide = window.innerWidth;
    window.addEventListener('resize', () => { if (desktop() || window.innerWidth !== wide) { wide = window.innerWidth; layout(); } });   // not when a phone hides its address bar
    [lefts, rights].forEach(list => list.forEach(el => el.classList.remove('is-active')));
    layout();
    if (document.fonts) document.fonts.ready.then(layout);   // word widths change once the font is in
  })();

})();
