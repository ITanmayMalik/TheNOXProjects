import { config, isSet, analyticsEnabled } from './seoConfig.mjs';
// Builds every page and crawler file into the repo root: node _src/build.mjs
import { writeFileSync, readFileSync, mkdirSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { mcp } from './mcp.mjs';
import { legal } from './legal.mjs';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const SITE = 'https://thenoxprojects.com';
const DATE = '2026-12-14'; // bump when page content changes
const NAME = 'The NOX Projects';
const STUDIO = 'https://www.noxstdio.com';
const ARCHIVE = 'https://noxarchive.ca';
const COMPANY_EMAIL = 'thenoxprojects@gmail.com';
const LINKEDIN = 'https://www.linkedin.com/in/tanmaymalik/';
const INSTAGRAM = 'https://www.instagram.com/i_tanmaymalik/';
const GITHUB = 'https://github.com/ITanmayMalik';
const AREAS = ['Calgary', 'Edmonton', 'Alberta', 'Canada'];

const out = (file, text) => {
  const path = join(ROOT, file);
  mkdirSync(dirname(path), { recursive: true });
  writeFileSync(path, text.trimStart());
};
const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;');

import { homeFaqs, studio, archive, afterhours, compare } from './content.mjs';

const ventures = [
  {
    slug: 'studio', name: 'NOX Studio', kind: 'Design studio', line: 'Frame the idea. Build it to last.',
    summary: 'An Alberta design and software studio that builds brand kits, websites, mobile apps, web apps and custom software for small businesses and startups.',
    url: STUDIO, cta: 'Visit the site',
    title: 'NOX Studio | The NOX Projects',
    description: 'Alberta design and software studio for branding, websites, iOS and Android apps, custom software, graphic design, and managed hosting.',
    keywords: 'The NOX Projects, Edmonton, Alberta',
    intro: 'For businesses that are done with templates, NOX Studio builds clear brands, fast websites, mobile apps and custom software as one connected system, based in Calgary and Edmonton and working locally and worldwide.',
    ...studio,
  },
  {
    slug: 'archive', name: 'NOX Archive', kind: 'Workspace app', line: 'Your project, organized.',
    summary: 'Shared docs and notes, tasks, Kanban, backlogs, sprints, story points, progress reports, group and direct messaging, an encrypted vault for API keys, and Google Drive import and export on web and Android.',
    url: ARCHIVE, cta: 'Open the workspace',
    title: 'NOX Archive | The NOX Projects',
    description: 'Workspace app for projects, documents, tasks, sprints, and team chat across web and Android.',
    keywords: 'The NOX Projects, Edmonton, Alberta',
    intro: 'NOX Archive brings documents, tasks and team conversation into one calm workspace, so context never gets lost between tools.',
    ...archive,
  },
  {
    slug: 'afterhours', name: 'NOX Afterhours', kind: 'Luxury streetwear', line: 'Made for after hours.',
    summary: 'A luxury streetwear label for city nightlife.',
    url: null, cta: 'Website coming soon',
    title: 'NOX Afterhours | The NOX Projects',
    description: 'Luxury streetwear label built for city nightlife: hoodies, tees, pants, and staples made for after hours.',
    keywords: 'The NOX Projects, Edmonton, Alberta',
    intro: 'NOX Afterhours is a luxury streetwear label for people who go clubbing, move through the city at night and enjoy its nightlife. Its own website is coming soon.',
    ...afterhours,
  },
];

const faqs = homeFaqs.flatMap(([, list]) => list);

const aboutUs = [
  'My name is Tanmay Malik, or Tan. I am a cybersecurity student and a software developer, and the founder of The NOX Projects.',
  'Those two things shape how I work. Studying security teaches me to ask how something can break before I trust that it works. Developing software lets me act on the answer and build it properly. I like both sides: taking a system apart to understand it, and putting one together that people can rely on.',
  'I do my best work at night. When the day winds down and the noise drops, I can think clearly, stay with a hard problem and follow it all the way through. Those are the hours when I am most focused and most productive.',
  'Night is also when I have the most fun. I enjoy nightlife: a good bar, good company and the energy a city has once the evening gets going. I do not see that as separate from the work. Being out, meeting people and paying attention to what makes a place feel right all feed into what I make.',
  'I also believe pressure makes diamonds. A tight deadline, a stubborn bug or an idea that refuses to come together is usually where the best result starts. I would rather stay with the difficulty than settle for the easy version.',
  'NOX is Latin for night, and that is why I chose it. It stands for the time of day when I do my best work, when I enjoy myself most and when I am at my most productive.',
  'The NOX Projects is where all of that comes together. Instead of squeezing every idea into one business, each one gets its own venture, with its own audience, look and voice. The shared name keeps them honest to the same standard, and leaves room for whatever comes next.',
  'The NOX Projects is based in Alberta and works with Edmonton and Calgary.',
];

const profiles = {
  studio: {
    text: [
      'NOX Studio is an Alberta design and software studio that builds brand kits, websites, mobile apps, web apps and custom software for small businesses and startups, locally and worldwide.',
      'A project runs in four steps: discovery, strategy, design and result. You work directly with the founder and developer, and you own what gets made.',
    ],
    heading: 'Services',
    items: [
      ['Branding', 'Primary and secondary logos, typography, colour palette, brand guidelines for print and web, art direction and a social media kit.'],
      ['Websites', 'Page structure and interface design, responsive development, content management, and search and performance optimisation.'],
      ['Mobile apps', 'iOS and Android apps for the Apple App Store and Google Play, including ordering, booking and companion apps.'],
      ['Web apps and software', 'Custom web apps, customer portals, internal tracking tools and new or rebuilt features for existing software.'],
      ['Graphic design', 'Print pieces, presentations, social posts, feed layouts, product graphics, creative direction and a monthly content calendar.'],
      ['Managed hosting', 'Website hosting, security monitoring, weekly backups, speed checks and direct support.'],
    ],
  },
  archive: {
    text: [
      'NOX Archive is a workspace app for the web and Android. It keeps documents, tasks and team conversation in one place, so the context behind a project stays next to the work instead of being spread across separate tools.',
      'It is software you use yourself, not a design or consulting service.',
    ],
    heading: 'What it does',
    items: [
      ['Projects', 'Create a project and keep everything that belongs to it together.'],
      ['Documents', 'Write, import and discuss documents inside their project.'],
      ['Tasks', 'Plan tasks, sprints and priorities, and see what is next.'],
      ['Team chat', 'Talk with your team next to the work. Part of the paid plans, which are coming soon.'],
      ['Web and Android', 'Sign in to keep your work with you on both.'],
    ],
  },
  afterhours: {
    text: [
      'NOX Afterhours is a luxury streetwear label. It is made for the people who are out after dark: going clubbing, travelling across the city and enjoying its nightlife.',
      'Its website is still to come. Products and prices have not been announced.',
    ],
    heading: 'What it is',
    items: [
      ['Luxury streetwear', 'Hoodies, tees, sweatshirts, pants and accessories with a luxury feel. Wear the night.'],
      ['City nightlife', 'Clothing for club nights and the city after hours.'],
    ],
  },
};

const orgId = `${SITE}/#organization`;
const organization = {
  '@type': 'Organization', '@id': orgId, name: NAME, alternateName: ['NOX Projects', 'NOX'], url: `${SITE}/`,
  logo: `${SITE}/icon-512.png`, slogan: 'Many projects. One name.',
  founder: { '@type': 'Person', name: 'Tanmay Malik', alternateName: ['Tan Malik', 'Tan'], jobTitle: 'Software developer', url: `${SITE}/about/`, sameAs: [LINKEDIN, INSTAGRAM, GITHUB] },
  email: COMPANY_EMAIL, areaServed: AREAS, sameAs: [config.linkedin, config.crunchbase, config.instagram].filter(isSet),
  knowsAbout: ['Brand identity', 'Web design', 'Mobile app development', 'Custom software development', 'Team workspace software', 'Project management software', 'Luxury streetwear'],
  address: { '@type': 'PostalAddress', addressRegion: 'AB', addressCountry: 'CA' },
  contactPoint: { '@type': 'ContactPoint', contactType: 'customer service', email: COMPANY_EMAIL, availableLanguage: 'en' },
  description: faqs[0][1],
  subOrganization: ventures.map((v) => ({
    '@type': 'Organization', '@id': `${SITE}/ventures/${v.slug}/#organization`, name: v.name,
    description: v.summary, ...(v.url ? { url: v.url } : {}), ...(v.slug === 'studio' ? { areaServed: AREAS } : {}),
  })),
};

const nav = [['/ventures/studio/', 'Studio'], ['/ventures/archive/', 'Archive'], ['/ventures/afterhours/', 'Afterhours'], ['/about/', 'About'], ['/contact/', 'Contact']];

function page({ path, title, description, keywords = 'The NOX Projects, Edmonton, Alberta', image = 'og-projects', theme = 'projects', body, crumbs, graph = [], type = 'WebPage', noindex }) {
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
<meta name="author" content="Tanmay Malik, The NOX Projects">
${keywords ? `<meta name="keywords" content="${esc(keywords)}">
` : ''}${noindex ? '<meta name="robots" content="noindex">' : `<meta name="robots" content="index, follow, max-image-preview:large">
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
<style>${readFileSync(join(ROOT, 'styles.css'), 'utf8')}</style>
<link rel="alternate" type="text/plain" href="/llms.txt" title="Summary for AI assistants">
<script type="application/ld+json">${JSON.stringify({ '@context': 'https://schema.org', '@graph': schema }).replace(/</g, '\\u003c')}</script>
${isSet(config.bing) ? `<meta name="msvalidate.01" content="${esc(config.bing)}">` : ''}
${isSet(config.ga4) ? `<script async src="https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(config.ga4)}"></script><script>window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments)}gtag('js',new Date());gtag('config',${JSON.stringify(config.ga4)});</script>` : ''}
${isSet(config.clarity) ? `<script src="https://www.clarity.ms/tag/${encodeURIComponent(config.clarity)}" async></script>` : ''}
</head>
<body class="theme-${theme}">
<a class="skip" href="#main">Skip to content</a>
<header class="site">
  <div class="wrap">
    <a class="brand" href="/"><img src="/assets/projects-signature.svg" width="193" height="36" alt="${NAME}"></a>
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
      <img src="/assets/projects-signature.svg" width="214" height="40" alt="${NAME}" loading="lazy">
      <p>Many projects. One name.</p>
      <a class="mail" href="mailto:${COMPANY_EMAIL}">${COMPANY_EMAIL}</a>
      <p>Alberta based, serving Edmonton and Calgary.</p>
    </div>
    <nav aria-label="Ventures">
      <h2>Ventures</h2>
      <a href="/ventures/">All ventures</a>
      ${ventures.map((v) => `<a href="/ventures/${v.slug}/">${v.name}</a>`).join('\n      ')}
    </nav>
    <nav aria-label="Company">
      <h2>Company</h2>
      <a href="/">Home</a>
      <a href="/about/">About</a>
      <a href="/nox/">The NOX brand</a>
      <a href="/contact/">Contact</a>
      <a href="/privacy/">Privacy policy</a>
      <a href="/terms/">Terms and conditions</a>
      <a href="/cookies/">Cookie policy</a>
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

const faqItems = (list, links = {}) => list.map(([q, a]) => `<details>
      <summary>${q}</summary>
      <p>${a}</p>${links[q] ? `\n      <p>${links[q].map(([href, label]) => `<a href="${href}">${label}</a>`).join(' · ')}</p>` : ''}
    </details>`).join('\n    ');
const faqSection = (title, inner) => `<section class="section" id="faq">
  <div class="wrap narrow">
    <h2>${title}</h2>
    ${inner}
  </div>
</section>`;
const faqSchema = (url, list) => ({ '@type': 'FAQPage', '@id': `${url}#faq`, mainEntity: list.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })) });
// Visible answers, FAQPage schema and llms-full.txt share the same source.
const homeDisplayFaqs = faqs;
const homeFaqLinks = {
  'What is The NOX Projects?': [['/ventures/', 'Explore the three ventures']],
  'Who founded the company?': [['/about/', 'About founder Tanmay Malik']],
  'How do I get in touch?': [[STUDIO + '/contact', 'Contact the design studio'], [LINKEDIN, 'Founder on LinkedIn'], [INSTAGRAM, 'Founder on Instagram']],
  'What services does the design studio offer?': [['/ventures/studio/', 'Design and software services']],
  'Who is the design studio for?': [['/ventures/studio/', 'Studio project scope and clients']],
  'What is NOX Archive?': [['/ventures/archive/', 'Workspace features and plans']],
  'Is the workspace app free?': [['/ventures/archive/#faq', 'Free-plan details and limits']],
  'What is NOX Afterhours?': [['/ventures/afterhours/', 'Luxury streetwear brand story']],
  'Has the clothing label launched?': [['https://noxafterhours.com/drops', 'Pre-launch updates and waitlist']],
};
const faqBlock = faqSection('Questions and answers', faqItems(homeDisplayFaqs, homeFaqLinks));

out('index.html', page({
  path: '/',
  keywords: 'The NOX Projects, Edmonton, Alberta',
  title: 'The NOX Projects | Edmonton Brand & Venture House',
  description: 'An Edmonton and Alberta brand and venture house founded by Tanmay Malik. Design, project software and pre-launch luxury streetwear, built after dark.',
  graph: [
    { '@type': 'FAQPage', '@id': `${SITE}/#faq`, mainEntity: homeDisplayFaqs.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })) },
    ...ventures.map((v, i) => ({
      '@type': 'SiteNavigationElement',
      '@id': `${SITE}/#nav-${v.slug}`,
      position: i + 1,
      name: v.name,
      description: v.summary,
      url: `${SITE}/ventures/${v.slug}/`,
    })),
  ],
  body: `<section class="hero home-hero">
  <div class="wrap">
    <img src="/assets/projects-logo.svg" width="995" height="607" alt="${NAME}" fetchpriority="high">
    <h1>The NOX Projects: Built After Dark</h1>
    <p>An Edmonton venture house for design, software and luxury streetwear.</p>
    <div class="actions">
      <a class="btn" href="/ventures/">See the ventures</a>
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
        <a class="btn ghost" href="/ventures/${v.slug}/">Inside the venture</a>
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
    path, title: v.title, description: v.description, keywords: v.keywords, image: `og-${v.slug}`, theme: v.slug,
    crumbs: [['Home', '/'], ['Ventures', '/ventures/'], [v.name, path]],
    graph: [faqSchema(`${SITE}${path}`, v.faqs), ...(v.slug === 'archive' ? [{ '@type': 'SoftwareApplication', '@id': `${ARCHIVE}/#app`, name: 'NOX Archive', applicationCategory: 'BusinessApplication', operatingSystem: 'Web, Android', url: ARCHIVE, keywords: v.keywords, publisher: { '@id': orgId } }] : [])],
    body: `<section class="band ${v.slug} lead">
  <div class="wrap split">
    <div class="copy">
      <p class="kind">${v.kind}</p>
      <h1>${v.name}</h1>
      <p class="line">${v.line}</p>
      <p>${v.intro}</p>
      <div class="actions">
        ${action(v)}
        ${v.slug === 'archive' ? '<a class="more" href="#compare">Compare with Slack, Jira and more</a>' : ''}
      </div>
    </div>
    <img class="lockup" src="/assets/${v.slug}.svg?v=3" width="520" height="320" alt="${v.name} logo">
  </div>
</section>
${v.sections.map(([heading, items, lede]) => `<section class="section venture-section">
  <div class="wrap venture-section-layout">
    <div class="section-heading"><h2>${heading}</h2>${lede ? `\n    <p>${lede}</p>` : ''}</div>
    <div class="feature-accordion">
      ${items.map(([t, d], i) => `<details${i === 0 ? ' open' : ''}>
        <summary><span class="feature-number" aria-hidden="true">${String(i + 1).padStart(2, '0')}</span><span>${t.replace(/^\d{2}\s+/, '')}</span></summary>
        <div class="feature-answer"><p>${d}</p></div>
      </details>`).join('\n      ')}
    </div>
  </div>
</section>`).join('\n')}
${v.slug === 'archive' ? compare() : ''}
${faqSection(`${v.name} questions`, faqItems(v.faqs))}
<section class="section alt">
  <div class="wrap">
    <h2>More from ${NAME}</h2>
    <ul class="grid">
      ${others.map((o) => `<li class="card ${o.slug}"><h3><a href="/ventures/${o.slug}/">${o.name}</a></h3><p>${o.summary}</p></li>`).join('\n      ')}
    </ul>
  </div>
</section>`,
  }));
}

// The overview: each venture's site inside a small browser window. Only addresses that
// allow embedding can be framed (frame-src in .htaccess); the others show their page here.
const previews = {
  studio: { src: 'https://www.noxstdio.com/', address: 'noxstdio.com', note: 'Live view of noxstdio.com' },
  archive: { src: 'https://noxarchive.ca/', address: 'noxarchive.ca', note: 'Live view of noxarchive.ca' },
  afterhours: { src: '/ventures/afterhours/', address: 'thenoxprojects.com/ventures/afterhours', note: 'Its own website is coming soon' },
};

out('ventures/index.html', page({
  path: '/ventures/', type: 'CollectionPage',
  keywords: 'The NOX Projects, Edmonton, Alberta',
  title: 'Ventures | The NOX Projects',
  description: 'Look inside every venture of The NOX Projects: NOX Studio (design), NOX Archive (workspace app) and NOX Afterhours (luxury streetwear).',
  crumbs: [['Home', '/'], ['Ventures', '/ventures/']],
  body: `<section class="hero compact">
  <div class="wrap">
    <h1>Our ventures</h1>
    <p>Look around each one here, then step inside.</p>
  </div>
</section>
${ventures.map((v) => { const p = previews[v.slug]; return `<section class="band ${v.slug} showcase" aria-labelledby="w-${v.slug}">
  <div class="wrap">
    <p class="kind">${v.kind}</p>
    <h2 id="w-${v.slug}">${v.name}</h2>
    <p class="line">${v.line}</p>
    <div class="browser">
      <div class="bar"><span aria-hidden="true"></span><span aria-hidden="true"></span><span aria-hidden="true"></span><p>${p.address}</p></div>
      <div class="view"><iframe src="${p.src}" title="Preview of ${v.name}" loading="lazy" sandbox="allow-scripts allow-same-origin allow-forms allow-popups allow-popups-to-escape-sandbox"></iframe></div>
    </div>
    <p class="caption">${p.note}</p>
    <div class="actions">
      <a class="btn" href="/ventures/${v.slug}/">Explore ${v.name}</a>
      ${v.url ? `<a class="btn ghost" href="${v.url}">${v.cta}</a>` : ''}
    </div>
  </div>
</section>`; }).join('\n')}`,
}));

const textHero = (h1, lead) => `<section class="hero compact">
  <div class="wrap">
    <h1>${h1}</h1>
    <p>${lead}</p>
  </div>
</section>`;

out('about/index.html', page({
  path: '/about/', type: 'AboutPage',
  keywords: 'The NOX Projects, Edmonton, Alberta',
  title: 'About Tanmay Malik & The NOX Projects',
  description: 'About Tanmay Malik, founder of The NOX Projects, and what NOX Studio, NOX Archive and NOX Afterhours each do.',
  crumbs: [['Home', '/'], ['About', '/about/']],
  body: `${textHero('About The NOX Projects and Founder Tanmay Malik', `${NAME} is the parent company of NOX Studio, NOX Archive and NOX Afterhours.`)}
<section class="section patterned">
  <div class="wrap narrow panel">
    <h2>About us</h2>
    ${aboutUs.map((p) => `<p>${p}</p>`).join('\n    ')}
    <p><a href="${LINKEDIN}" rel="me noopener">Tanmay Malik on LinkedIn</a> · <a href="${INSTAGRAM}" rel="me noopener">Instagram</a></p>
    <h2>How it fits together</h2>
    <p>Each venture has its own audience, colours and voice. They share the name and the lowercase <em>nox</em> mark, and each is signed by ${NAME}.</p>
  </div>
</section>
${ventures.map((v) => { const p = profiles[v.slug]; return `<section class="band ${v.slug} profile" aria-labelledby="v-${v.slug}">
  <div class="wrap">
    <div class="split">
      <div class="copy">
        <p class="kind">${v.kind}</p>
        <h2 id="v-${v.slug}">${v.name}</h2>
        <p class="line">${v.line}</p>
        ${p.text.map((t) => `<p>${t}</p>`).join('\n        ')}
        <div class="actions">
          ${action(v)}
          <a class="btn ghost" href="/ventures/${v.slug}/">More on ${v.name}</a>
        </div>
      </div>
      <img class="lockup" src="/assets/${v.slug}.svg?v=3" width="520" height="320" alt="${v.name} logo" loading="lazy">
    </div>
    <div class="profile-details">
    <h3>${p.heading}</h3>
    <ul class="services" data-count="${p.items.length}">
      ${p.items.map(([t, d]) => `<li><strong>${t}</strong><span>${d}</span></li>`).join('\n      ')}
    </ul>
    </div>
  </div>
</section>`; }).join('\n')}`,
}));

out('contact/index.html', page({
  path: '/contact/', type: 'ContactPage',
  keywords: 'The NOX Projects, Edmonton, Alberta',
  title: 'Contact | The NOX Projects',
  description: 'How to reach NOX Studio, NOX Archive and NOX Afterhours, the ventures of The NOX Projects.',
  crumbs: [['Home', '/'], ['Contact', '/contact/']],
  body: `${textHero('Get in touch', 'Choose the venture you are looking for.')}
<section class="section">
  <div class="wrap">
    <ul class="grid">
      <li class="card projects"><h2>${NAME}</h2><p>Alberta based, serving Edmonton and Calgary.</p><p><a href="mailto:${COMPANY_EMAIL}">${COMPANY_EMAIL}</a></p><p><a href="${LINKEDIN}" rel="noopener">LinkedIn</a> · <a href="${INSTAGRAM}" rel="noopener">Instagram</a></p></li>
      <li class="card studio"><h2>NOX Studio</h2><p>Branding, websites, mobile apps, web apps, graphic design and managed hosting.</p><p><a href="${STUDIO}">Visit NOX Studio</a> · <a href="mailto:info@noxstdio.com">info@noxstdio.com</a></p></li>
      <li class="card archive"><h2>NOX Archive</h2><p>The workspace app for projects, documents, tasks and chat.</p><p><a href="${ARCHIVE}">Open NOX Archive</a></p></li>
      <li class="card afterhours"><h2>NOX Afterhours</h2><p>The luxury streetwear label.</p><p>Website coming soon.</p></li>
    </ul>
  </div>
</section>`,
}));

const legalPages = legal({
  name: NAME, domain: 'thenoxprojects.com', email: COMPANY_EMAIL, contactPerson: 'Tanmay Malik',
  location: 'Alberta, Canada', ventures: ventures.map((v) => v.name), updated: DATE, analyticsEnabled,
});
for (const d of legalPages) {
  const path = `/${d.slug}/`;
  out(`${d.slug}/index.html`, page({
    path, title: `${d.title} | ${NAME}`, description: d.description,
    crumbs: [['Home', '/'], [d.title, path]],
    body: `${textHero(d.title, d.lead)}
<section class="section">
  <div class="wrap narrow legal">
${d.html}
    <p>Last updated ${DATE}.</p>
  </div>
</section>`,
  }));
}

out('404.html', page({
  path: '/404.html', noindex: true,
  title: `Page Not Found | ${NAME}`,
  description: 'This page does not exist.',
  body: `${textHero('Page not found', 'The page you asked for does not exist.')}
<section class="section"><div class="wrap narrow"><p><a class="btn dark" href="/">Back to home</a></p></div></section>`,
}));


const landing = [
  {
    slug: 'nox', venture: 'projects', nav: 'The NOX brand', service: 'NOX',
    keywords: 'The NOX Projects, Edmonton, Alberta',
    title: 'The NOX Brand — Meaning, Ethos & Sub-Brands | The NOX Projects',
    description: 'NOX is a brand from Alberta covering NOX Studio (Calgary branding and web design), NOX Archive (workspace app) and NOX Afterhours (luxury streetwear).',
    h1: 'NOX Means Night: One Name Across Three Ventures',
    lead: 'NOX is Latin for night. The NOX Projects is Tanmay Malik’s Alberta venture house, bringing together NOX Studio for design and software, NOX Archive for project collaboration, and NOX Afterhours for pre-launch luxury streetwear. Its identity comes from building after dark and enjoying city nightlife.',
    sections: [
      ['The NOX family', [
        ['NOX Studio', 'Branding, logo design, websites, mobile apps, custom software and graphic design for Calgary, Edmonton, Alberta and remote clients.'],
        ['NOX Archive', 'A workspace app for projects, documents and tasks.'],
        ['NOX Afterhours', 'Luxury streetwear for people who enjoy the city at night.'],
      ]],
    ],
    faqs: [
      ['What is the NOX brand?', 'NOX is the shared name of the ventures owned by The NOX Projects: NOX Studio, NOX Archive and NOX Afterhours.'],
      ['Is The NOX Projects the YouTube sleep-story channel?', 'No. The NOX Projects is Tanmay Malik’s Alberta venture house, separate from the unrelated The Nox Project YouTube sleep-story channel.'],
      ['Is NOX Afterhours an Edmonton nightclub?', 'No. NOX Afterhours is a pre-launch luxury streetwear label, separate from Edmonton nightclubs.'],
      ['How do you say NOX?', 'NOX is said like "knocks". It is Latin for night.'],
      ['Is NOX a clothing brand?', 'NOX Afterhours is the luxury streetwear label of the NOX family.'],
    ],
    links: [['/ventures/studio/', 'NOX Studio'], ['/ventures/archive/', 'NOX Archive'], ['/ventures/afterhours/', 'NOX Afterhours']],
  },
];

for (const l of landing) {
  const path = `/${l.slug}/`;
  const v = ventures.find((x) => x.slug === l.venture) || { slug: 'projects', name: NAME };
  const house = v.slug === 'projects';
  const studio = l.venture === 'studio';
  out(`${l.slug}/index.html`, page({
    path, title: l.title, description: l.description, keywords: l.keywords, image: `og-${v.slug}`, theme: v.slug,
    crumbs: [['Home', '/'], ...(house ? [] : [[v.name, `/ventures/${v.slug}/`]]), [l.nav, path]],
    graph: [
      ...(house ? [] : l.venture === 'archive'
        ? [{ '@type': 'SoftwareApplication', '@id': `${ARCHIVE}/#app`, name: 'NOX Archive', applicationCategory: 'BusinessApplication', operatingSystem: 'Web, Android', url: ARCHIVE, publisher: { '@id': orgId } }]
        : [{ '@type': 'Service', '@id': `${SITE}${path}#service`, name: l.service, description: l.description, provider: { '@id': `${SITE}/ventures/${v.slug}/#organization` }, ...(studio ? { areaServed: AREAS } : {}) }]),
      { '@type': 'FAQPage', '@id': `${SITE}${path}#faq`, mainEntity: l.faqs.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })) },
    ],
    body: `<section class="band ${v.slug} lead">
  <div class="wrap">
    <div class="copy">
      <p class="kind">${v.name}</p>
      <h1>${l.h1}</h1>
      <p class="line">${l.lead}</p>
      <div class="actions">
        ${studio ? `<a class="btn" href="${STUDIO}">Visit NOX Studio</a>`
          : l.venture === 'archive' ? `<a class="btn" href="${ARCHIVE}">Try NOX Archive free</a>`
          : house ? '<a class="btn" href="/#ventures">See the ventures</a>'
          : '<span class="soon">Store coming soon</span>'}
        <a class="btn ghost" href="${house ? '/about/' : `/ventures/${v.slug}/`}">About ${house ? 'us' : v.name}</a>
      </div>
    </div>
  </div>
</section>
${l.sections.map(([heading, items]) => `<section class="section">
  <div class="wrap">
    <h2>${heading}</h2>
    <ul class="grid">
      ${items.map(([t, d]) => `<li><h3>${t}</h3><p>${d}</p></li>`).join('\n      ')}
    </ul>
  </div>
</section>`).join('\n')}
<section class="section">
  <div class="wrap narrow">
    <h2>Questions and answers</h2>
    ${l.faqs.map(([q, a]) => `<details>
      <summary>${q}</summary>
      <p>${a}</p>
    </details>`).join('\n    ')}
    ${l.links ? `<p class="related">${l.links.map(([href, t]) => `<a href="${href}">${t}</a>`).join(' ')}</p>` : ''}
    ${l.note ? `<p class="note">${l.note}</p>` : ''}
  </div>
</section>`,
  }));
}

const paths = ['/', '/ventures/', ...ventures.map((v) => `/ventures/${v.slug}/`), ...landing.map((l) => `/${l.slug}/`), '/about/', '/contact/', '/privacy/', '/terms/', '/cookies/'];
// pages only: every address here is one a search engine can index
out('sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${paths.map((p) => `  <url>
    <loc>${SITE}${p}</loc>
    <lastmod>${DATE}</lastmod>
  </url>`).join('\n')}
</urlset>
`);

const bots = ['GPTBot', 'OAI-SearchBot', 'ChatGPT-User', 'ClaudeBot', 'Claude-SearchBot', 'Claude-User', 'anthropic-ai', 'PerplexityBot', 'Perplexity-User', 'Google-Extended', 'Applebot-Extended', 'DuckAssistBot', 'CCBot', 'Meta-ExternalAgent', 'Amazonbot', 'cohere-ai', 'MistralAI-User', 'Bingbot'];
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

NOX Archive: Your project, organized. Shared docs and notes, tasks, Kanban, backlogs, sprints, story points, progress reports, group and direct messaging, encrypted vault for API keys, Google Drive import and export, web and Android.
`;
out('llms.txt', `${llmsHead}
## Pages

- [Home](${SITE}/): the company and its ventures
- [About](${SITE}/about/): the founder, and what each venture does
- [Contact](${SITE}/contact/): how to reach each venture
${ventures.map((v) => `- [${v.name}](${SITE}/ventures/${v.slug}/): ${v.summary}`).join('\n')}

## The NOX brand

${landing.map((l) => `- [${l.nav}](${SITE}/${l.slug}/): ${l.description}`).join('\n')}

## Also searched as

NOX Archive is an option for people looking for a Jira, Trello or Notion alternative for projects, documents and tasks. Chat is part of its paid plans, which are coming soon.

## Optional

- [Privacy policy](${SITE}/privacy/)
- [Terms and conditions](${SITE}/terms/)
- [Cookie policy](${SITE}/cookies/)
- [Full text](${SITE}/llms-full.txt)
`);
out('llms-full.txt', `${llmsHead}
${ventures.map((v) => `## ${v.name}

${v.kind}. ${v.line}

${v.intro}
${v.url ? `\nWebsite: ${v.url}\n` : ''}
${v.sections.map(([h, items]) => `### ${h}\n\n${items.map(([t, d]) => `- ${t}: ${d}`).join('\n')}`).join('\n\n')}
`).join('\n')}
${landing.map((l) => `## ${l.h1}\n\n${l.lead}\n\n${l.sections.map(([h, items]) => `### ${h}\n\n${items.map(([t, d]) => `- ${t}: ${d}`).join('\n')}`).join('\n\n')}`).join('\n\n')}

## About us

${aboutUs.join('\n\n')}

## The ventures in detail

${ventures.map((v) => `### ${v.name}\n\n${profiles[v.slug].text.join('\n\n')}\n\n${profiles[v.slug].items.map(([t, d]) => `- ${t}: ${d}`).join('\n')}`).join('\n\n')}

## Questions and answers

${faqs.map(([q, a]) => `### ${q}\n\n${a}`).join('\n\n')}

${ventures.map((v) => `## ${v.name} questions\n\n${v.faqs.map(([q, a]) => `### ${q}\n\n${a}`).join('\n\n')}`).join('\n\n')}

## Contact

${NAME}: ${COMPANY_EMAIL}
NOX Studio: ${STUDIO}
Based in Alberta, serving Edmonton and Calgary.
Founder: ${LINKEDIN} and ${INSTAGRAM}
`);

out('index.md', `${llmsHead}
## Ventures

${ventures.map((v) => `- [${v.name}](${SITE}/ventures/${v.slug}/): ${v.summary}`).join('\n')}

## More

- [About](${SITE}/about/)
- [Contact](${SITE}/contact/)
- [Full text](${SITE}/llms-full.txt)

Email: ${COMPANY_EMAIL}
NOX Studio: ${STUDIO}
Based in Alberta, serving Edmonton and Calgary.
`);

console.log('built', paths.length + 1, 'pages');

const server = mcp({
  site: SITE, name: NAME,
  ventures: Object.fromEntries(ventures.map((v) => [v.slug, { name: v.name, kind: v.kind, summary: v.summary, page: `${SITE}/ventures/${v.slug}/`, ...(v.url ? { website: v.url } : {}) }])),
  contact: { email: COMPANY_EMAIL, based: 'Alberta, serving Edmonton and Calgary', linkedin: LINKEDIN, instagram: INSTAGRAM },
});
out('mcp.php', server.php);
out('.well-known/mcp/server-card.json', server.card);

const htaccessPath = join(ROOT, '.htaccess');
let htaccess = readFileSync(htaccessPath, 'utf8');
const origins = [isSet(config.ga4) ? 'https://www.googletagmanager.com https://www.google-analytics.com https://region1.google-analytics.com' : '', isSet(config.clarity) ? 'https://www.clarity.ms https://scripts.clarity.ms https://*.clarity.ms https://c.bing.com' : ''].filter(Boolean).join(' ');
htaccess = htaccess.replace(/Header set Content-Security-Policy .*$/m, `Header set Content-Security-Policy "default-src 'self'; script-src 'self'${analyticsEnabled ? " 'unsafe-inline' " + origins : ''}; connect-src 'self' ${origins}; img-src 'self' ${origins}; frame-src 'self' https://www.noxstdio.com https://noxarchive.ca; style-src 'self' 'unsafe-inline'; base-uri 'self'; frame-ancestors 'self'"`);
writeFileSync(htaccessPath, htaccess.replaceAll('access plus 1 week', 'access plus 1 year'));
