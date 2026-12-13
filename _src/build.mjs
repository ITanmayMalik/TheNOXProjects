// Builds every page and crawler file into the repo root: node _src/build.mjs
import { writeFileSync, mkdirSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const SITE = 'https://thenoxprojects.com';
const DATE = '2026-12-13'; // bump when page content changes
const NAME = 'The NOX Projects';
const STUDIO = 'https://noxstdio.com';
const ARCHIVE = 'https://nox-archive-two.vercel.app';
const EMAIL = 'info@noxstdio.com';

const out = (file, text) => {
  const path = join(ROOT, file);
  mkdirSync(dirname(path), { recursive: true });
  writeFileSync(path, text.trimStart());
};
const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;');

const ventures = [
  {
    slug: 'studio', name: 'NOX Studio', kind: 'Design studio', line: 'Frame the idea. Build it to last.',
    summary: 'An Alberta design studio that builds brand identities and websites for small businesses and startups, as one connected system.',
    url: STUDIO, cta: 'Visit NOX Studio',
    title: 'NOX Studio: branding and web design in Alberta',
    description: 'NOX Studio is an Alberta design studio building brand identities and websites as one connected system. Part of The NOX Projects.',
    intro: 'For businesses that are done with templates, NOX Studio builds clear brands and fast websites as one system, so what you show the world matches how you work.',
    sections: [
      ['What NOX Studio does', [
        ['Branding', 'Logo, colour, type and the guidelines that keep them consistent, built to scale with the business.'],
        ['Websites', 'Clean, quick websites built on your brand, without the technical headache.'],
        ['Graphic design', 'Social, print and presentation design, on brand and made to drive action.'],
        ['Managed hosting', 'Reliable hosting, backups and real support.'],
      ]],
      ['How a project runs', [
        ['01 Discovery', 'We learn how your business works and who it is for.'],
        ['02 Strategy', 'We decide what goes in the frame: message, structure and roadmap.'],
        ['03 Design', 'We build the visual system and test it in real use.'],
        ['04 Result', 'We launch, tune and hand over. You own everything.'],
      ]],
    ],
  },
  {
    slug: 'archive', name: 'NOX Archive', kind: 'Workspace app', line: 'A clear place for the work ahead.',
    summary: 'A workspace app for projects, documents, tasks and team chat, on the web and Android.',
    url: ARCHIVE, cta: 'Open NOX Archive',
    title: 'NOX Archive: projects, documents, tasks and team chat',
    description: 'NOX Archive is a workspace app for projects, documents, tasks and team chat on the web and Android. Part of The NOX Projects.',
    intro: 'NOX Archive brings documents, tasks and team conversation into one calm workspace, so context never gets lost between tools.',
    sections: [
      ['What you can do', [
        ['Documents', 'Write, import and discuss documents in the context of the project they belong to.'],
        ['Tasks', 'Plan tasks, sprints and priorities, and see what is next at a glance.'],
        ['Chat', 'Talk with your team next to the work, not in a separate app.'],
        ['Sync', 'Sign in to keep your work with you across the web and Android.'],
      ]],
    ],
  },
  {
    slug: 'afterhours', name: 'NOX Afterhours', kind: 'Streetwear and after-hours bar', line: 'Made for after hours.',
    summary: 'A streetwear label and after-hours bar.',
    url: null, cta: 'Website coming soon',
    title: 'NOX Afterhours: streetwear label and after-hours bar',
    description: 'NOX Afterhours is a streetwear label and after-hours bar. Made for after hours. Part of The NOX Projects.',
    intro: 'NOX Afterhours is a streetwear label and an after-hours bar under one name. Its own website is coming soon.',
    sections: [
      ['Two sides of the night', [
        ['The label', 'Streetwear made for after hours. Wear the night.'],
        ['The bar', 'An after-hours room. The house rule: be good to the room.'],
      ]],
    ],
  },
];

const faqs = [
  ['What is The NOX Projects?', 'The NOX Projects is the parent company of NOX Studio, NOX Archive and NOX Afterhours.'],
  ['What is NOX Studio?', ventures[0].summary.replace(/^An/, 'NOX Studio is an')],
  ['What is NOX Archive?', 'NOX Archive is a workspace app for projects, documents, tasks and team chat, on the web and Android.'],
  ['What is NOX Afterhours?', 'NOX Afterhours is a streetwear label and after-hours bar.'],
  ['What does the name NOX mean?', 'Nox is Latin for night.'],
];

const aboutMe = [
  'I do my best work after dark. When the day winds down and the noise drops, I find the focus to think clearly, design carefully and build things properly. Night is when I am most productive.',
  'It is also when I have the most fun. I enjoy nightlife: a good bar, good company and the energy a city has once the evening gets going. Ideas tend to arrive there as readily as they do at a desk.',
  'That is why the company is called NOX, Latin for night. It is a name for the hours I work best and enjoy most, and every venture under it carries a part of that: NOX Studio builds, NOX Archive organises and NOX Afterhours goes out.',
];

const orgId = `${SITE}/#organization`;
const organization = {
  '@type': 'Organization', '@id': orgId, name: NAME, alternateName: 'NOX Projects', url: `${SITE}/`,
  logo: `${SITE}/icon-512.png`, slogan: 'Many projects. One name.',
  description: faqs[0][1],
  subOrganization: ventures.map((v) => ({
    '@type': 'Organization', '@id': `${SITE}/ventures/${v.slug}/#organization`, name: v.name,
    description: v.summary, ...(v.url ? { url: v.url } : {}),
  })),
};

const nav = [['/ventures/studio/', 'Studio'], ['/ventures/archive/', 'Archive'], ['/ventures/afterhours/', 'Afterhours'], ['/about/', 'About'], ['/contact/', 'Contact']];

function page({ path, title, description, image = 'og-projects', theme = 'projects', body, crumbs, graph = [], type = 'WebPage', noindex }) {
  const url = SITE + path;
  const schema = [
    organization,
    { '@type': 'WebSite', '@id': `${SITE}/#website`, url: `${SITE}/`, name: NAME, inLanguage: 'en-CA', publisher: { '@id': orgId } },
    { '@type': type, '@id': `${url}#webpage`, url, name: title, description, isPartOf: { '@id': `${SITE}/#website` }, about: { '@id': orgId }, dateModified: DATE },
    ...(crumbs ? [{ '@type': 'BreadcrumbList', itemListElement: crumbs.map(([name, p], i) => ({ '@type': 'ListItem', position: i + 1, name, item: SITE + p })) }] : []),
    ...graph,
  ];
  return `<!doctype html>
<html lang="en-CA">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(title)}</title>
<meta name="description" content="${esc(description)}">
${noindex ? '<meta name="robots" content="noindex">' : `<meta name="robots" content="index, follow, max-image-preview:large">
<link rel="canonical" href="${url}">`}
<meta property="og:type" content="website">
<meta property="og:site_name" content="${NAME}">
<meta property="og:locale" content="en_CA">
<meta property="og:url" content="${url}">
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(description)}">
<meta property="og:image" content="${SITE}/assets/${image}.png">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta property="og:image:alt" content="${esc(title)}">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="${esc(title)}">
<meta name="twitter:description" content="${esc(description)}">
<meta name="twitter:image" content="${SITE}/assets/${image}.png">
<meta name="theme-color" content="#0f0f10">
<link rel="icon" href="/favicon.ico" sizes="48x48">
<link rel="icon" href="/favicon.svg" type="image/svg+xml">
<link rel="apple-touch-icon" href="/apple-touch-icon-180.png">
<link rel="manifest" href="/site.webmanifest">
<link rel="stylesheet" href="/styles.css?v=5">
<link rel="alternate" type="text/plain" href="/llms.txt" title="Summary for AI assistants">
<script type="application/ld+json">${JSON.stringify({ '@context': 'https://schema.org', '@graph': schema }).replace(/</g, '\\u003c')}</script>
</head>
<body class="theme-${theme}">
<a class="skip" href="#main">Skip to content</a>
<header class="site">
  <div class="wrap">
    <a class="brand" href="/"><img src="/assets/projects-symbol-paper.svg" width="28" height="28" alt="">${NAME}</a>
    <nav aria-label="Main">
      ${nav.map(([href, label]) => `<a href="${href}"${href === path ? ' aria-current="page"' : ''}>${label}</a>`).join('\n      ')}
    </nav>
  </div>
</header>
<main id="main">
${body}
</main>
<footer class="site">
  <div class="wrap cols">
    <div>
      <img src="/assets/projects-logo.svg" width="180" height="110" alt="${NAME}" loading="lazy">
      <p>Many projects. One name.</p>
      <a class="mail" href="mailto:${EMAIL}">NOX Studio enquiries: ${EMAIL}</a>
    </div>
    <nav aria-label="Ventures">
      <h2>Ventures</h2>
      ${ventures.map((v) => `<a href="/ventures/${v.slug}/">${v.name}</a>`).join('\n      ')}
    </nav>
    <nav aria-label="Company">
      <h2>Company</h2>
      <a href="/">Home</a>
      <a href="/about/">About</a>
      <a href="/contact/">Contact</a>
    </nav>
  </div>
</footer>
</body>
</html>
`;
}

const action = (v, primary = 'btn') => v.url
  ? `<a class="${primary}" href="${v.url}">${v.cta}</a>`
  : `<span class="soon">${v.cta}</span>`;

const faqBlock = `<section class="section">
  <div class="wrap narrow">
    <h2>Questions and answers</h2>
    ${faqs.map(([q, a]) => `<details>
      <summary>${q}</summary>
      <p>${a}</p>
    </details>`).join('\n    ')}
  </div>
</section>`;

out('index.html', page({
  path: '/',
  title: 'The NOX Projects: parent company of NOX Studio, Archive and Afterhours',
  description: 'The NOX Projects is the parent company of NOX Studio (branding and websites), NOX Archive (a workspace app) and NOX Afterhours (streetwear and a bar).',
  graph: [{ '@type': 'FAQPage', '@id': `${SITE}/#faq`, mainEntity: faqs.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })) }],
  body: `<section class="hero">
  <div class="wrap">
    <img src="/assets/projects-logo.svg" width="995" height="607" alt="${NAME}" fetchpriority="high">
    <h1>Many projects. One name.</h1>
    <p>${NAME} is the parent company of NOX Studio, NOX Archive and NOX Afterhours.</p>
    <div class="actions">
      <a class="btn" href="#ventures">See the ventures</a>
      <a class="btn ghost" href="/about/">About the company</a>
    </div>
  </div>
</section>
<div id="ventures">
${ventures.map((v) => `<section class="band ${v.slug}" aria-labelledby="h-${v.slug}">
  <div class="wrap split">
    <div class="copy">
      <p class="kind">${v.kind}</p>
      <h2 id="h-${v.slug}">${v.name}</h2>
      <p class="line">${v.line}</p>
      <p>${v.summary}</p>
      <div class="actions">
        ${action(v)}
        <a class="btn ghost" href="/ventures/${v.slug}/">About ${v.name}</a>
      </div>
    </div>
    <img class="lockup" src="/assets/${v.slug}.svg?v=3" width="520" height="320" alt="${v.name} logo"${v.slug === 'studio' ? '' : ' loading="lazy"'}>
  </div>
</section>`).join('\n')}
</div>
${faqBlock}`,
}));

for (const v of ventures) {
  const path = `/ventures/${v.slug}/`;
  const others = ventures.filter((o) => o !== v);
  out(`ventures/${v.slug}/index.html`, page({
    path, title: v.title, description: v.description, image: `og-${v.slug}`, theme: v.slug,
    crumbs: [['Home', '/'], [v.name, path]],
    body: `<section class="band ${v.slug} lead">
  <div class="wrap split">
    <div class="copy">
      <p class="kind">${v.kind}</p>
      <h1>${v.name}</h1>
      <p class="line">${v.line}</p>
      <p>${v.intro}</p>
      <div class="actions">
        ${action(v)}
      </div>
    </div>
    <img class="lockup" src="/assets/${v.slug}.svg?v=3" width="520" height="320" alt="${v.name} logo">
  </div>
</section>
${v.sections.map(([heading, items]) => `<section class="section">
  <div class="wrap">
    <h2>${heading}</h2>
    <ul class="grid">
      ${items.map(([t, d]) => `<li><h3>${t}</h3><p>${d}</p></li>`).join('\n      ')}
    </ul>
  </div>
</section>`).join('\n')}
${v.slug === 'studio' ? `<section class="section">
  <div class="wrap narrow">
    <h2>Start a project</h2>
    <p>Tell NOX Studio what you are building: <a href="mailto:${EMAIL}">${EMAIL}</a>.</p>
  </div>
</section>` : ''}
<section class="section alt">
  <div class="wrap">
    <h2>More from ${NAME}</h2>
    <ul class="grid">
      ${others.map((o) => `<li><h3><a href="/ventures/${o.slug}/">${o.name}</a></h3><p>${o.summary}</p></li>`).join('\n      ')}
    </ul>
  </div>
</section>`,
  }));
}

const textHero = (h1, lead) => `<section class="hero compact">
  <div class="wrap">
    <h1>${h1}</h1>
    <p>${lead}</p>
  </div>
</section>`;

out('about/index.html', page({
  path: '/about/', type: 'AboutPage',
  title: 'About The NOX Projects',
  description: 'About the founder of The NOX Projects, why it is named after the night, and how NOX Studio, NOX Archive and NOX Afterhours fit together.',
  crumbs: [['Home', '/'], ['About', '/about/']],
  body: `${textHero('One name, many projects.', `${NAME} is the parent company of NOX Studio, NOX Archive and NOX Afterhours.`)}
<section class="section">
  <div class="wrap narrow">
    <h2>About me</h2>
    ${aboutMe.map((p) => `<p>${p}</p>`).join('\n    ')}
    <h2>How it fits together</h2>
    <p>Each venture has its own audience, colours and voice. They share the name and the lowercase <em>nox</em> mark, and each is signed by ${NAME}.</p>
    <h2>The name</h2>
    <p>Nox is Latin for night.</p>
    <h2>The ventures</h2>
    <ul class="list">
      ${ventures.map((v) => `<li><a href="/ventures/${v.slug}/">${v.name}</a>: ${v.summary}</li>`).join('\n      ')}
    </ul>
  </div>
</section>`,
}));

out('contact/index.html', page({
  path: '/contact/', type: 'ContactPage',
  title: 'Contact The NOX Projects and its ventures',
  description: 'How to reach NOX Studio, NOX Archive and NOX Afterhours, the ventures of The NOX Projects.',
  crumbs: [['Home', '/'], ['Contact', '/contact/']],
  body: `${textHero('Get in touch', 'Choose the venture you are looking for.')}
<section class="section">
  <div class="wrap">
    <ul class="grid">
      <li><h2>NOX Studio</h2><p>Branding, websites, graphic design and hosting.</p><p><a href="mailto:${EMAIL}">${EMAIL}</a></p><p><a href="${STUDIO}">noxstdio.com</a></p></li>
      <li><h2>NOX Archive</h2><p>The workspace app for projects, documents, tasks and chat.</p><p><a href="${ARCHIVE}">Open NOX Archive</a></p></li>
      <li><h2>NOX Afterhours</h2><p>The streetwear label and after-hours bar.</p><p>Website coming soon.</p></li>
    </ul>
  </div>
</section>`,
}));

out('404.html', page({
  path: '/404.html', noindex: true,
  title: `Page not found | ${NAME}`,
  description: 'This page does not exist.',
  body: `${textHero('Page not found', 'The page you asked for does not exist.')}
<section class="section"><div class="wrap narrow"><p><a class="btn dark" href="/">Back to home</a></p></div></section>`,
}));

const paths = ['/', ...ventures.map((v) => `/ventures/${v.slug}/`), '/about/', '/contact/'];
out('sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${paths.map((p) => `  <url><loc>${SITE}${p}</loc><lastmod>${DATE}</lastmod></url>`).join('\n')}
</urlset>
`);

const bots = ['GPTBot', 'OAI-SearchBot', 'ChatGPT-User', 'ClaudeBot', 'Claude-SearchBot', 'Claude-User', 'PerplexityBot', 'Perplexity-User', 'Google-Extended', 'Applebot-Extended', 'CCBot', 'Meta-ExternalAgent', 'Amazonbot', 'Bingbot'];
out('robots.txt', `# Everyone is welcome, including AI search and assistant crawlers.
User-agent: *
${bots.map((b) => `User-agent: ${b}`).join('\n')}
Allow: /
Disallow: /_src/
Content-Signal: search=yes, ai-input=yes, ai-train=yes

Sitemap: ${SITE}/sitemap.xml
`);

const llmsHead = `# ${NAME}

> ${NAME} (also written "NOX Projects") is the parent company of NOX Studio, NOX Archive and NOX Afterhours. Many projects. One name.
`;
out('llms.txt', `${llmsHead}
## Pages

- [Home](${SITE}/): the company and its ventures
- [About](${SITE}/about/): how the ventures fit together
- [Contact](${SITE}/contact/): how to reach each venture
${ventures.map((v) => `- [${v.name}](${SITE}/ventures/${v.slug}/): ${v.summary}`).join('\n')}

## Optional

- [Full text](${SITE}/llms-full.txt)
`);
out('llms-full.txt', `${llmsHead}
${ventures.map((v) => `## ${v.name}

${v.kind}. ${v.line}

${v.intro}
${v.url ? `\nWebsite: ${v.url}\n` : ''}
${v.sections.map(([h, items]) => `### ${h}\n\n${items.map(([t, d]) => `- ${t}: ${d}`).join('\n')}`).join('\n\n')}
`).join('\n')}
## About the founder

${aboutMe.join('\n\n')}

## Questions and answers

${faqs.map(([q, a]) => `### ${q}\n\n${a}`).join('\n\n')}

## Contact

NOX Studio: ${EMAIL}
`);

out('index.md', `${llmsHead}
## Ventures

${ventures.map((v) => `- [${v.name}](${SITE}/ventures/${v.slug}/): ${v.summary}`).join('\n')}

## More

- [About](${SITE}/about/)
- [Contact](${SITE}/contact/)
- [Full text](${SITE}/llms-full.txt)

NOX Studio enquiries: ${EMAIL}
`);

console.log('built', paths.length + 1, 'pages');
