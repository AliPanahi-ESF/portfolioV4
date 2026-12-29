// npm run pages
// Writes one real page per case study (work/<id>/index.html), the project cards inside index.html,
// the facts for search engines, sitemap.xml and llms.txt. The text comes from projects-data.js: edit it there.
import fs from 'node:fs';
import { execFileSync } from 'node:child_process';
import { createHash } from 'node:crypto';

const SITE = 'https://alipanahi.com';
process.chdir(new URL('..', import.meta.url).pathname.replace(/%20/g, ' ').replace(/%40/g, '@'));
const read = f => fs.readFileSync(f, 'utf8');
const { PROJECTS, CASE_PAGES } = new Function(read('projects-data.js') + read('case-pages.js') + ';return { PROJECTS, CASE_PAGES }')();
const { plain, splitTitle, caseUrl, cardInside, caseInside } = CASE_PAGES;

const text = s => plain(String(s || '').replace(/<li>/g, '\n- ').replace(/<[^>]+>/g, '')).replace(/&quot;/g, '"').trim();
const attr = s => text(s).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');
const json = data => JSON.stringify(data, null, 1).replace(/</g, '\\u003c');
const between = (page, name, inside) => {
  const a = `<!-- ${name} -->`, b = `<!-- /${name} -->`, i = page.indexOf(a), k = page.indexOf(b);
  if (i < 0 || k < 0) throw new Error(`index.html misses the marks for "${name}"`);
  return page.slice(0, i + a.length) + inside + page.slice(k);
};
// the day the content last changed: from git, or today when there are changes that are not committed yet
const changed = files => {
  const git = args => execFileSync('git', args, { encoding: 'utf8' }).trim();
  return git(['status', '--porcelain', '--', ...files]) ? new Date().toLocaleDateString('sv') : git(['log', '-1', '--format=%cs', '--', ...files]);
};
const day = changed(['projects-data.js', 'case-pages.js']), homeDay = [day, changed(['index.html'])].sort().pop();

const ROLE = 'design engineer and UX/UI designer';
const HOME = {
  title: 'Ali Panahi | Design Engineer and UX/UI Designer in Eindhoven',
  description: 'I’m Ali Panahi, a design engineer and UX/UI designer in Eindhoven. I make complex things simple, not boring, and I code what I design. Available from end of February 2027.',
};
const person = {
  '@type': 'Person', '@id': `${SITE}/#ali`, name: 'Ali Panahi', url: `${SITE}/`, image: `${SITE}/assets/images/profile-photo.jpg`,
  jobTitle: ['Design Engineer', 'UX/UI Designer'],
  description: 'Design engineer and UX/UI designer in Eindhoven, the Netherlands. Looking for a full-time role from the end of February 2027.',
  address: { '@type': 'PostalAddress', addressLocality: 'Eindhoven', addressCountry: 'NL' },
  knowsLanguage: ['en', 'fa', 'nl'],
  knowsAbout: ['UX research', 'Usability testing', 'Information architecture', 'UI design', 'Design systems', 'Figma', 'Accessibility', 'React', 'Next.js', 'Shopify', 'Front-end development'],
  affiliation: { '@type': 'CollegeOrUniversity', name: 'Fontys University of Applied Sciences' },
  award: 'Winner, Dutch Design Charrette 2024 (Johan Cruyff Foundation)',
  sameAs: ['https://www.linkedin.com/in/alipanahi090/', 'https://github.com/AliPanahi-ESF'],
};
const website = { '@type': 'WebSite', '@id': `${SITE}/#site`, url: `${SITE}/`, name: 'Ali Panahi', description: HOME.description, inLanguage: 'en', publisher: { '@id': person['@id'] } };

// what the pages may load: only our own scripts, Google Fonts, YouTube and the letter form. Anything else is blocked by the browser
const inline = read('index.html').match(/<script>([\s\S]*?)<\/script>/g).map(s => `'sha256-${createHash('sha256').update(s.slice(8, -9)).digest('base64')}'`).join(' ');
const policy = [
  "default-src 'self'", `script-src 'self' ${inline}`, "style-src 'self' 'unsafe-inline' https://fonts.googleapis.com", "font-src 'self' https://fonts.gstatic.com",
  "img-src 'self' data: blob:", "media-src 'self'", "connect-src 'self' https://formspree.io", "form-action 'self' https://formspree.io",
  'frame-src https://www.youtube-nocookie.com', "object-src 'none'", "base-uri 'self'",
].join('; ');

const head = ({ title, description, path, image, imageAlt, type, data }) => `
  <meta http-equiv="Content-Security-Policy" content="${policy}" />
  <title>${attr(title)}</title>
  <meta name="description" content="${attr(description)}" />
  <link rel="canonical" href="${SITE}${path}" />
  <meta name="robots" content="max-image-preview:large" />
  <meta property="og:site_name" content="Ali Panahi" />
  <meta property="og:type" content="${type}" />
  <meta property="og:url" content="${SITE}${path}" />
  <meta property="og:title" content="${attr(title)}" />
  <meta property="og:description" content="${attr(description)}" />
  <meta property="og:image" content="${SITE}${image}" />
  <meta property="og:image:width" content="1200" />
  <meta property="og:image:height" content="630" />
  <meta property="og:image:alt" content="${attr(imageAlt)}" />
  <meta name="twitter:card" content="summary_large_image" />
  <script type="application/ld+json">${json({ '@context': 'https://schema.org', '@graph': data })}</script>
  `;

// ── the home page
let home = read('index.html');
home = between(home, 'search', head({
  ...HOME, path: '/', type: 'website', image: '/assets/images/og/home.jpg', imageAlt: `Ali Panahi, ${ROLE}`,
  data: [website, person, { '@type': 'ProfilePage', '@id': `${SITE}/#page`, url: `${SITE}/`, name: HOME.title, dateModified: homeDay, isPartOf: { '@id': website['@id'] }, mainEntity: { '@id': person['@id'] } }],
}));
home = between(home, 'cards', PROJECTS.map(p => `<article class="sheet project" role="listitem" data-id="${p.id}">${cardInside(p)}</article>`).join('\n'));
fs.writeFileSync('index.html', home);

// ── one page per case study: the same head, the same page the site opens, nothing else
const shared = home.slice(home.indexOf('<!-- /search -->') + 16, home.indexOf('</head>'));
const scripts = home.slice(home.lastIndexOf('<script src="/projects-data.js'), home.indexOf('</body>'));
const cross = home.match(/<button class="drawer-close"[^>]*>([\s\S]*?)<\/button>/)[1];
PROJECTS.forEach((p, i) => {
  const path = caseUrl(p), [name, what] = splitTitle(p.title), url = SITE + path, image = `/assets/images/og/${p.id}.jpg`;
  const data = [
    { '@type': 'Article', '@id': `${url}#case`, url, mainEntityOfPage: url, headline: text(p.title), description: text(p.seo.description), abstract: text(p.summary || p.hook), image: SITE + image, inLanguage: 'en', dateModified: day,
      about: text(p.card.about), keywords: text(p.tools ? p.tools.join(', ') : p.categoryLabel), author: { '@id': person['@id'] }, publisher: { '@id': person['@id'] }, isPartOf: { '@id': website['@id'] } },
    person, website,
    { '@type': 'BreadcrumbList', itemListElement: [{ '@type': 'ListItem', position: 1, name: 'Ali Panahi', item: `${SITE}/` }, { '@type': 'ListItem', position: 2, name: text(name), item: url }] },
  ];
  fs.mkdirSync('.' + path, { recursive: true });
  fs.writeFileSync(`.${path}index.html`, `<!doctype html>
<!-- made by tools/build-pages.mjs from projects-data.js: don't edit this file by hand -->
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />${head({ title: p.seo.title, description: p.seo.description, path, type: 'article', image, imageAlt: p.title, data })}${shared}</head>
<body class="case-is-open" data-case="${p.id}">
  <div id="cursor-dot" aria-hidden="true"></div>
  <div id="cursor-ring" aria-hidden="true"></div>
  <div class="drawer-overlay" id="drawer-overlay" aria-hidden="true"></div>
  <main class="drawer" id="case-study-drawer" aria-label="${attr(p.title)}">
    <canvas id="case-girih-canvas" class="about-girih-canvas" aria-hidden="true"></canvas>
    <header class="drawer-header">
      <a class="drawer-close" id="drawer-close" href="/#work" aria-label="All projects">${cross}</a>
      <div class="drawer-meta" id="drawer-meta"><div class="case-bar-name">${name}</div></div>
      <a class="case-home" href="/"><span class="logo-mark">AP</span> <span class="case-home-name">Ali Panahi</span></a>
    </header>
    <div class="drawer-content" id="drawer-content">${caseInside(p, PROJECTS[(i + 1) % PROJECTS.length], 'h1')}</div>
  </main>

  ${scripts}</body>
</html>
`);
});

// ── the map of the site
fs.writeFileSync('sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${[['/', homeDay], ...PROJECTS.map(p => [caseUrl(p), day])].map(([u, d]) => `  <url><loc>${SITE}${u}</loc><lastmod>${d}</lastmod></url>`).join('\n')}
</urlset>
`);

// ── a short guide in plain text for AI assistants
fs.writeFileSync('llms.txt', `# Ali Panahi

> Ali Panahi is a ${ROLE} in Eindhoven, the Netherlands. Ali makes complex products simple and clear, and codes the designs too (React, Next.js, Shopify). Ali is looking for a full-time role in the Netherlands from the end of February 2027.

- Languages: English, Persian and Dutch (B1)
- Education: Master of Applied IT (until February 2027) and BSc in ICT, Fontys University of Applied Sciences
- Award: winner of the Dutch Design Charrette 2024, Johan Cruyff Foundation
- Contact: the form on ${SITE}/#contact, or https://www.linkedin.com/in/alipanahi090/
- Results marked with "~" or "estimate" are estimates by Ali, not measurements

## Case studies

${PROJECTS.map(p => `- [${text(p.title)}](${SITE}${caseUrl(p)}): ${text(p.seo.description)} Role: ${text(p.role)}. ${text(p.period)}.`).join('\n')}

## More

- [Home page with skills and experience](${SITE}/)
- [Resume (PDF)](${SITE}/assets/docs/Ali_Panahi_CV.pdf)
- [Code on GitHub](https://github.com/AliPanahi-ESF)
`);
console.log(`Made ${PROJECTS.length} case pages, the cards, sitemap.xml and llms.txt`);
