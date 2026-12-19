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
  function initAboutGirihCanvas() {
    const canvas = document.getElementById('about-girih-canvas');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    const section = document.getElementById('about');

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
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = section ? section.clientWidth : window.innerWidth;
      h = section ? section.clientHeight : window.innerHeight;
      canvas.width = Math.floor(w * dpr);
      canvas.height = Math.floor(h * dpr);
      canvas.style.width = w + 'px';
      canvas.style.height = h + 'px';
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const r = Math.max(68, Math.min(w * 0.055, 92));
      segs = buildSegments(w, h, r);
    }

    window.addEventListener('resize', resize, { passive: true });
    resize();

    // Mouse pointer tracking relative to the About section
    if (section) {
      section.addEventListener('mousemove', (e) => {
        const rect = section.getBoundingClientRect();
        pointer.tx = e.clientX - rect.left;
        pointer.ty = e.clientY - rect.top;
        pointer.active = true;
      }, { passive: true });

      section.addEventListener('mouseleave', () => {
        pointer.active = false;
      }, { passive: true });
    }

    function draw() {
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
      }, { threshold: 0.05 });
      observer.observe(section);
    } else {
      raf = requestAnimationFrame(draw);
    }
  }
  initAboutGirihCanvas();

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
      if (window.scrollY >= section.offsetTop - 120) {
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

  function getStatClass(direction) {
    if (direction === 'up') return 'up';
    if (direction === 'down') return 'down';
    return '';
  }

  function buildCard(project, index) {
    const isFeatured = index === 0;

    const toolsHtml = project.tools.slice(0, 4).map(t =>
      `<span class="tool-tag">${t}</span>`
    ).join('');

    const statsHtml = project.stats.slice(0, 3).map(s =>
      `<div class="project-stat">
        <span class="stat-value ${getStatClass(s.direction)}">${s.value}</span>
        <span class="stat-label">${s.label}</span>
      </div>`
    ).join('');

    const confidentialBadge = project.isConfidential
      ? `<div class="confidential-badge">Confidential</div>` : '';

    const externalLinks = [];
    if (project.links?.live) externalLinks.push(`<a href="${project.links.live}" target="_blank" rel="noopener" class="btn btn-ghost" style="padding:8px 16px;font-size:12px;" onclick="event.stopPropagation()">Live Site ↗</a>`);
    if (project.links?.demo) externalLinks.push(`<a href="${project.links.demo}" target="_blank" rel="noopener" class="btn btn-ghost" style="padding:8px 16px;font-size:12px;" onclick="event.stopPropagation()">Demo ↗</a>`);
    if (project.links?.figma) externalLinks.push(`<a href="${project.links.figma}" target="_blank" rel="noopener" class="btn btn-ghost" style="padding:8px 16px;font-size:12px;" onclick="event.stopPropagation()">Figma ↗</a>`);

    const card = document.createElement('div');
    card.className = 'project-card reveal';
    card.setAttribute('role', 'listitem');
    card.setAttribute('tabindex', '0');
    card.setAttribute('aria-label', `Open case study: ${project.title}`);
    card.dataset.categories = project.category.join(' ');
    card.dataset.id = project.id;

    card.innerHTML = `
      <div class="project-card-image">
        <img src="${project.cardImage}" alt="${project.title}" loading="${isFeatured ? 'eager' : 'lazy'}" />
        <div class="project-card-overlay"></div>
        ${confidentialBadge}
      </div>
      <div class="project-card-body">
        <div class="project-card-top">
          <span class="project-category-tag">${project.categoryLabel}</span>
          <span class="project-period">${project.period}</span>
        </div>
        <h3 class="project-title">${project.title}</h3>
        <p class="project-hook">${project.hook}</p>
        <div class="project-stats">${statsHtml}</div>
        <div class="project-tools">${toolsHtml}</div>
        <div class="project-cta">
          <span class="project-cta-text">
            Read Case Study
            <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true">
              <path d="M2 7h10M8 3l4 4-4 4" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
            </svg>
          </span>
          <div class="corner-marks" aria-hidden="true">┌ ┘</div>
        </div>
      </div>
    `;

    card.addEventListener('click', () => openDrawer(project));
    card.addEventListener('keydown', e => {
      if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); openDrawer(project); }
    });

    return card;
  }

  function renderProjects(filter = 'all') {
    grid.innerHTML = '';
    const filtered = filter === 'all'
      ? PROJECTS
      : PROJECTS.filter(p => p.category.includes(filter));

    filtered.forEach((project, i) => {
      const card = buildCard(project, i);
      // small stagger
      card.style.transitionDelay = `${i * 0.06}s`;
      grid.appendChild(card);
      // trigger reveal
      requestAnimationFrame(() => revealObserver.observe(card));
    });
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

  // ─── TIMELINE: key rows first, the rest on demand ───────────
  const timelineTrack = document.getElementById('timeline-track');
  const timelineMore = document.getElementById('timeline-more');
  if (timelineTrack && timelineMore) {
    const extras = timelineTrack.querySelectorAll('.timeline-row[data-extra]');
    const total = timelineMore.dataset.total;
    const label = timelineMore.querySelector('.timeline-more-label');
    timelineMore.addEventListener('click', () => {
      const open = !timelineTrack.classList.contains('expanded');
      extras.forEach((row, i) => row.style.setProperty('--i', i));
      timelineTrack.classList.toggle('expanded', open);
      timelineMore.setAttribute('aria-expanded', String(open));
      label.textContent = open ? 'Show less' : 'Show all ' + total;
      if (!open) document.getElementById('timeline').scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  }

  // ─── SKILLS: 3D tilt that follows the cursor ───────────────
  document.querySelectorAll('.skill-group').forEach(card => {
    card.addEventListener('transitionend', e => {
      if (e.propertyName === 'transform' && card.classList.contains('visible')) card.classList.add('landed');
    });
    card.addEventListener('mousemove', e => {
      if (!card.classList.contains('landed')) return;
      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
      const r = card.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width - 0.5;
      const y = (e.clientY - r.top) / r.height - 0.5;
      card.classList.add('tilting');
      card.style.transform = `perspective(900px) rotateX(${(-y * 10).toFixed(2)}deg) rotateY(${(x * 12).toFixed(2)}deg) translateZ(8px)`;
    });
    card.addEventListener('mouseleave', () => {
      card.classList.remove('tilting');
      card.style.transform = '';
    });
  });

  // ─── MILESTONES: dates scramble like a slot machine, then land ─
  function scrambleText(el) {
    if (!el || el.dataset.scrambled) return;
    el.dataset.scrambled = '1';
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const final = el.textContent;
    const chars = final.split('');
    const start = performance.now();
    const duration = 1100;
    const rnd = c => /[0-9]/.test(c) ? String(Math.floor(Math.random() * 10))
      : /[a-z]/.test(c) ? String.fromCharCode(97 + Math.floor(Math.random() * 26))
      : /[A-Z]/.test(c) ? String.fromCharCode(65 + Math.floor(Math.random() * 26)) : c;
    (function tick(now) {
      const p = Math.min((now - start) / duration, 1);
      const done = Math.floor(p * chars.length);
      el.textContent = chars.map((c, i) => i < done ? c : rnd(c)).join('');
      if (p < 1) requestAnimationFrame(tick); else el.textContent = final;
    })(start);
  }
  if ('IntersectionObserver' in window) {
    const yearObs = new IntersectionObserver(entries => {
      entries.forEach(en => {
        if (en.isIntersecting) { scrambleText(en.target); yearObs.unobserve(en.target); }
      });
    }, { threshold: 0.6 });
    document.querySelectorAll('.timeline-row:not([data-extra]) .t-year').forEach(y => yearObs.observe(y));
  }
  if (timelineMore) {
    timelineMore.addEventListener('click', () => {
      if (!timelineTrack.classList.contains('expanded')) return;
      timelineTrack.querySelectorAll('.timeline-row[data-extra] .t-year').forEach((y, i) => {
        setTimeout(() => scrambleText(y), i * 110 + 150);
      });
    });
  }

  // ─── CASE STUDY DRAWER ──────────────────────────────────────
  const drawer = document.getElementById('case-study-drawer');
  const overlay = document.getElementById('drawer-overlay');
  const drawerClose = document.getElementById('drawer-close');
  const drawerMeta = document.getElementById('drawer-meta');
  const drawerContent = document.getElementById('drawer-content');
  let lastFocused = null;

  function buildSectionBlock(section) {
    let mediaHtml = '';

    if (section.type === 'image' && section.image) {
      mediaHtml = `
        <div class="drawer-image">
          <img src="${section.image.src}" alt="${section.image.caption || ''}" loading="lazy" />
          ${section.image.caption ? `<div class="drawer-image-caption">${section.image.caption}</div>` : ''}
        </div>`;
    }

    if (section.type === 'image-pair' && section.images) {
      mediaHtml = `<div class="drawer-image-pair">
        ${section.images.map(img => `
          <div class="drawer-image">
            <img src="${img.src}" alt="${img.caption || ''}" loading="lazy" />
            ${img.caption ? `<div class="drawer-image-caption">${img.caption}</div>` : ''}
          </div>`).join('')}
      </div>`;
    }

    if ((section.type === 'video-pair' || section.type === 'video') && section.media) {
      mediaHtml = `<div class="drawer-image-pair">
        ${section.media.map(m => `
          <div class="drawer-video">
            <img src="${m.src}" alt="${m.caption || 'Demo'}" loading="lazy" />
            ${m.caption ? `<div class="drawer-video-caption">${m.caption}</div>` : ''}
          </div>`).join('')}
      </div>`;
    }

    if (section.type === 'gallery' && section.images) {
      mediaHtml = `<div class="drawer-gallery-grid">
        ${section.images.map(img => `
          <div class="drawer-gallery-item">
            <img src="${img.src}" alt="${img.caption || ''}" loading="lazy" />
          </div>`).join('')}
      </div>`;
    }

    return `
      <div class="drawer-section-block">
        <h3 class="drawer-section-title">${section.title}</h3>
        ${section.content ? `<div class="drawer-section-body">${section.content}</div>` : ''}
        ${mediaHtml}
        ${section.highlight ? `<div class="drawer-highlight">${section.highlight}</div>` : ''}
      </div>`;
  }

  function openDrawer(project) {
    lastFocused = document.activeElement;

    // Meta header
    drawerMeta.innerHTML = `
      <div class="drawer-category">${project.categoryLabel} · ${project.client}</div>
      <div class="drawer-title">${project.title}</div>
    `;

    // Content
    const confidentialNote = project.isConfidential
      ? `<div class="drawer-confidential">
          <span>Confidential project. I&rsquo;m showing these visuals with permission and left out anything sensitive.</span>
        </div>` : '';

    const statsHtml = project.stats.map(s =>
      `<div class="drawer-stat">
        <div class="drawer-stat-value ${getStatClass(s.direction)}">${s.value}</div>
        <div class="drawer-stat-label">${s.label}</div>
      </div>`
    ).join('');

    const toolsHtml = project.tools.map(t =>
      `<span class="tool-tag">${t}</span>`
    ).join('');

    const sectionsHtml = (project.sections || []).map(buildSectionBlock).join('');

    const outcomesHtml = project.outcome.map(o =>
      `<div class="drawer-outcome">
        <div class="drawer-outcome-value">${o.value}</div>
        <div class="drawer-outcome-label">${o.label}</div>
      </div>`
    ).join('');

    const lessonsHtml = (project.lessonsLearned || []).map(l =>
      `<div class="drawer-lesson">
        <div class="drawer-lesson-title">${l.title}</div>
        <div class="drawer-lesson-body">${l.body}</div>
      </div>`
    ).join('');

    let linksHtml = '';
    if (project.links && (project.links.live || project.links.demo || project.links.figma)) {
      const linkButtons = Object.entries(project.links).filter(([, v]) => v).map(([k, v]) =>
        `<a href="${v}" target="_blank" rel="noopener" class="btn btn-ghost" style="padding:10px 20px;font-size:13px;">
          ${k.charAt(0).toUpperCase() + k.slice(1)} ↗
        </a>`
      ).join('');

      linksHtml = `
        <div class="drawer-section-block" style="margin-bottom: 24px; padding: 16px; background: var(--c-surface-2); border-radius: var(--radius-md); border: 1px solid var(--c-border);">
          <div style="font-family: var(--font-display); font-size: var(--text-h3); margin-bottom: 12px; color: var(--c-accent);">See the real thing</div>
          <p style="font-size: var(--text-sm); color: var(--c-text-muted); margin-bottom: 16px;">If you&rsquo;d rather click around than read, start here.</p>
          <div class="drawer-links" style="display: flex; gap: 8px; flex-wrap: wrap;">${linkButtons}</div>
        </div>
      `;
    }

    drawerContent.innerHTML = `
      ${confidentialNote}

      <div class="drawer-hero-image">
        <img src="${project.heroImage}" alt="${project.title}" loading="eager" />
      </div>
      
      ${linksHtml}

      <div class="drawer-stats">${statsHtml}</div>

      <div class="drawer-section-block">
        <div style="display:flex;gap:8px;flex-wrap:wrap;margin-bottom:16px;">${toolsHtml}</div>
        <div class="drawer-summary">${project.summary}</div>
      </div>

      ${sectionsHtml}

      ${project.outcome.length ? `
        <div class="drawer-section-block">
          <h3 class="drawer-section-title">Outcome</h3>
          <div class="drawer-outcomes">${outcomesHtml}</div>
        </div>` : ''}

      ${lessonsHtml ? `
        <div class="drawer-section-block">
          <h3 class="drawer-section-title">Lessons Learned</h3>
          <div class="drawer-lessons">${lessonsHtml}</div>
        </div>` : ''}
    `;

    // Shareable link to this case study, e.g. yoursite/#case/asml
    history.replaceState(null, '', '#case/' + project.id);

    drawer.removeAttribute('hidden');
    overlay.classList.add('active');
    overlay.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';

    // Focus management
    requestAnimationFrame(() => {
      drawerClose.focus();
      drawerContent.scrollTop = 0;
    });
  }

  function closeDrawer() {
    history.replaceState(null, '', location.pathname + location.search);
    drawer.setAttribute('hidden', '');
    overlay.classList.remove('active');
    overlay.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
    if (lastFocused) lastFocused.focus();
  }

  drawerClose.addEventListener('click', closeDrawer);
  overlay.addEventListener('click', closeDrawer);

  document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && !drawer.hasAttribute('hidden')) closeDrawer();
  });

  // Trap focus in drawer
  drawer.addEventListener('keydown', e => {
    if (e.key !== 'Tab') return;
    const focusables = drawer.querySelectorAll('a, button, input, textarea, [tabindex]:not([tabindex="-1"])');
    const first = focusables[0];
    const last  = focusables[focusables.length - 1];
    if (e.shiftKey) {
      if (document.activeElement === first) { e.preventDefault(); last.focus(); }
    } else {
      if (document.activeElement === last) { e.preventDefault(); first.focus(); }
    }
  });

  // Open a case study straight from a shared link
  const caseMatch = location.hash.match(/^#case\/([\w-]+)$/);
  const linkedProject = caseMatch && PROJECTS.find(p => p.id === caseMatch[1]);
  if (linkedProject) openDrawer(linkedProject);

  // ─── CONTACT FORM ───────────────────────────────────────────
  const form = document.getElementById('contact-form');
  const submitBtn = document.getElementById('contact-submit');
  const successMsg = document.getElementById('form-success');

  if (form) {
    function validateField(input, errorId, message) {
      const errorEl = document.getElementById(errorId);
      if (!input.value.trim()) {
        errorEl.textContent = message;
        input.style.borderColor = '#F87171';
        return false;
      }
      if (input.type === 'email' && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(input.value.trim())) {
        errorEl.textContent = 'Please enter a valid email address.';
        input.style.borderColor = '#F87171';
        return false;
      }
      errorEl.textContent = '';
      input.style.borderColor = '';
      return true;
    }

    form.addEventListener('submit', async e => {
      e.preventDefault();
      const nameInput    = document.getElementById('contact-name');
      const emailInput   = document.getElementById('contact-email');
      const msgInput     = document.getElementById('contact-message');

      const validName  = validateField(nameInput,  'name-error',    'Please enter your name.');
      const validEmail = validateField(emailInput, 'email-error',   'Please enter your email.');
      const validMsg   = validateField(msgInput,   'message-error', 'Please write a message.');

      if (!validName || !validEmail || !validMsg) return;

      // No backend yet: open the visitor's email app with everything filled in,
      // instead of pretending the message was sent.
      const subject = encodeURIComponent(`Portfolio message from ${nameInput.value.trim()}`);
      const body = encodeURIComponent(`${msgInput.value.trim()}\n\n${nameInput.value.trim()}\n${emailInput.value.trim()}`);
      window.location.href = `mailto:alipanahi090@gmail.com?subject=${subject}&body=${body}`;
      successMsg.innerHTML = 'Your email app should open now. If it doesn&rsquo;t, just write to alipanahi090@gmail.com';
      successMsg.removeAttribute('hidden');
    });

    // Live validation on blur
    ['contact-name', 'contact-email', 'contact-message'].forEach(id => {
      const el = document.getElementById(id);
      if (!el) return;
      el.addEventListener('blur', () => {
        const errorMap = {
          'contact-name': ['name-error', 'Please enter your name.'],
          'contact-email': ['email-error', 'Please enter a valid email.'],
          'contact-message': ['message-error', 'Please write a message.'],
        };
        const [errorId, msg] = errorMap[id];
        validateField(el, errorId, msg);
      });
      el.addEventListener('input', () => {
        el.style.borderColor = '';
        const errorEl = document.getElementById(id.replace('contact-', '') + '-error');
        if (errorEl) errorEl.textContent = '';
      });
    });
  }

  // ─── SMOOTH SCROLL FOR NAV LINKS ────────────────────────────
  document.querySelectorAll('a[href^="#"]').forEach(a => {
    a.addEventListener('click', e => {
      const target = document.querySelector(a.getAttribute('href'));
      if (target) {
        e.preventDefault();
        const navH = parseInt(getComputedStyle(document.documentElement).getPropertyValue('--nav-h'));
        const top = target.getBoundingClientRect().top + window.scrollY - navH;
        window.scrollTo({ top, behavior: 'smooth' });
      }
    });
  });

})();
