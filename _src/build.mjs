// Builds every page and crawler file into the repo root: node _src/build.mjs
import { writeFileSync, mkdirSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { mcp } from './mcp.mjs';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const SITE = 'https://thenoxprojects.com';
const DATE = '2026-12-13'; // bump when page content changes
const NAME = 'The NOX Projects';
const STUDIO = 'https://noxstdio.com';
const ARCHIVE = 'https://nox-archive-two.vercel.app';
const EMAIL = 'info@noxstdio.com';
const COMPANY_EMAIL = 'thenoxprojects@gmail.com';
const LINKEDIN = 'https://www.linkedin.com/in/tanmaymalik/';
const INSTAGRAM = 'https://www.instagram.com/i_tanmaymalik/';
const AREAS = ['Calgary', 'Edmonton', 'Alberta'];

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
    title: 'NOX Studio: Calgary branding, logo and web design',
    description: 'NOX Studio is a Calgary and Edmonton design studio for branding, logo design, websites, graphic design and hosting across Alberta.',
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
        ['Chat', 'Talk with your team next to the work. Part of the paid plans, which are coming soon.'],
        ['Sync', 'Sign in to keep your work with you across the web and Android.'],
      ]],
    ],
  },
  {
    slug: 'afterhours', name: 'NOX Afterhours', kind: 'Luxury streetwear', line: 'Made for after hours.',
    summary: 'A luxury streetwear label for city nightlife.',
    url: null, cta: 'Website coming soon',
    title: 'NOX Afterhours: luxury streetwear for city nightlife',
    description: 'NOX Afterhours is a luxury streetwear label for clubbing and city nightlife: hoodies, tees, pants and more. Made for after hours.',
    intro: 'NOX Afterhours is a luxury streetwear label for people who go clubbing, move through the city at night and enjoy its nightlife. Its own website is coming soon.',
    sections: [
      ['Made for the night out', [
        ['Luxury streetwear', 'Streetwear with a luxury feel. Wear the night.'],
        ['City nightlife', 'For club nights, crossing town and everything that happens after dark.'],
      ]],
    ],
  },
];

const faqs = [
  ['What is The NOX Projects?', 'The NOX Projects is the parent company of NOX Studio, NOX Archive and NOX Afterhours.'],
  ['What is NOX Studio?', ventures[0].summary.replace(/^An/, 'NOX Studio is an')],
  ['What is NOX Archive?', 'NOX Archive is a workspace app for projects, documents, tasks and team chat, on the web and Android.'],
  ['What is NOX Afterhours?', 'NOX Afterhours is a luxury streetwear label for people who enjoy the city at night.'],
  ['Who founded The NOX Projects?', 'The NOX Projects was founded by Tanmay Malik, a cybersecurity student and software developer.'],
  ['What does the name NOX mean?', 'Nox is Latin for night.'],
];

const aboutUs = [
  'My name is Tanmay Malik, though some people call me Tan. I am a cybersecurity student and a software developer, and I am the founder of The NOX Projects.',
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
      'NOX Studio is an Alberta design studio that builds brand identities and websites as one connected system. It works with small and mid-size businesses that are ready to look more professional, and with startups that need speed and clarity.',
      'A project runs in four steps: discovery, strategy, design and result. You work directly with a small team, and you own what gets made.',
    ],
    heading: 'Services',
    items: [
      ['Branding', 'Primary and secondary logos, type system and colour palette, visual direction, brand guidelines and social media kits.'],
      ['Websites', 'Custom interface design, responsive development, content management, search foundations and performance tuning.'],
      ['Graphic design', 'Social content, print design, content strategy, a monthly content calendar and video editing.'],
      ['Managed hosting', 'Hosting, security monitoring, weekly backups, speed audits and direct support.'],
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

const services = [['branding-calgary', 'Branding in Calgary'], ['web-design-calgary', 'Web design in Calgary'], ['graphic-design-calgary', 'Graphic design in Calgary'], ['streetwear', 'Streetwear and hoodies']];

const orgId = `${SITE}/#organization`;
const organization = {
  '@type': 'Organization', '@id': orgId, name: NAME, alternateName: ['NOX Projects', 'NOX'], url: `${SITE}/`,
  logo: `${SITE}/icon-512.png`, slogan: 'Many projects. One name.',
  founder: { '@type': 'Person', name: 'Tanmay Malik', alternateName: 'Tan Malik', jobTitle: 'Software developer', url: `${SITE}/about/`, sameAs: [LINKEDIN, INSTAGRAM] },
  email: COMPANY_EMAIL, areaServed: AREAS,
  address: { '@type': 'PostalAddress', addressRegion: 'AB', addressCountry: 'CA' },
  contactPoint: { '@type': 'ContactPoint', contactType: 'customer service', email: COMPANY_EMAIL, availableLanguage: 'en' },
  description: faqs[0][1],
  subOrganization: ventures.map((v) => ({
    '@type': 'Organization', '@id': `${SITE}/ventures/${v.slug}/#organization`, name: v.name,
    description: v.summary, ...(v.url ? { url: v.url } : {}), ...(v.slug === 'studio' ? { areaServed: AREAS } : {}),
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
<link rel="stylesheet" href="/styles.css?v=11">
<link rel="alternate" type="text/plain" href="/llms.txt" title="Summary for AI assistants">
<script type="application/ld+json">${JSON.stringify({ '@context': 'https://schema.org', '@graph': schema }).replace(/</g, '\\u003c')}</script>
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
      <a class="mail" href="mailto:${EMAIL}">NOX Studio enquiries: ${EMAIL}</a>
      <p>Alberta based, serving Edmonton and Calgary.</p>
    </div>
    <nav aria-label="Ventures">
      <h2>Ventures</h2>
      ${ventures.map((v) => `<a href="/ventures/${v.slug}/">${v.name}</a>`).join('\n      ')}
    </nav>
    <nav aria-label="Services">
      <h2>Services</h2>
      ${services.map(([slug, label]) => `<a href="/${slug}/">${label}</a>`).join('\n      ')}
    </nav>
    <nav aria-label="Company">
      <h2>Company</h2>
      <a href="/">Home</a>
      <a href="/about/">About</a>
      <a href="/nox/">The NOX brand</a>
      <a href="/contact/">Contact</a>
      <a href="/terms/">Terms and privacy</a>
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
  title: 'The NOX Projects: Calgary branding, web design and streetwear',
  description: 'Parent company of NOX Studio (Calgary branding, logo and web design), NOX Archive (workspace app) and NOX Afterhours (luxury streetwear).',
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
<section class="section">
  <div class="wrap">
    <h2>Calgary branding, web design and streetwear</h2>
    <p class="lede">From logo design and websites for Calgary, Edmonton and Alberta businesses to hoodies, pants and tees for late nights.</p>
    <ul class="grid">
      ${services.map(([slug, label]) => `<li><h3><a href="/${slug}/">${label}</a></h3></li>`).join('\n      ')}
    </ul>
  </div>
</section>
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
${v.slug === 'archive' ? `<section class="section">
  <div class="wrap narrow">
    <h2>How NOX Archive compares</h2>
    <p class="related"><a href="/jira-alternative/">Jira alternative</a> <a href="/slack-alternative/">Slack alternative</a> <a href="/alternatives/">All comparisons</a></p>
  </div>
</section>` : ''}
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
      ${others.map((o) => `<li class="card ${o.slug}"><h3><a href="/ventures/${o.slug}/">${o.name}</a></h3><p>${o.summary}</p></li>`).join('\n      ')}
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
  description: 'About Tanmay Malik, founder of The NOX Projects, and what NOX Studio, NOX Archive and NOX Afterhours each do.',
  crumbs: [['Home', '/'], ['About', '/about/']],
  body: `${textHero('One name, many projects.', `${NAME} is the parent company of NOX Studio, NOX Archive and NOX Afterhours.`)}
<section class="section patterned">
  <div class="wrap narrow panel">
    <h2>About us</h2>
    ${aboutUs.map((p) => `<p>${p}</p>`).join('\n    ')}
    <p><a href="${LINKEDIN}" rel="me noopener">Tanmay Malik on LinkedIn</a> · <a href="${INSTAGRAM}" rel="me noopener">Instagram</a></p>
    <h2>How it fits together</h2>
    <p>Each venture has its own audience, colours and voice. They share the name and the lowercase <em>nox</em> mark, and each is signed by ${NAME}.</p>
  </div>
</section>
<section class="section intro">
  <div class="wrap narrow">
    <h2>The ventures</h2>
    <p>What each one does, what it offers and who it is for.</p>
  </div>
</section>
${ventures.map((v) => { const p = profiles[v.slug]; return `<section class="band ${v.slug} profile" aria-labelledby="v-${v.slug}">
  <div class="wrap">
    <div class="split">
      <div class="copy">
        <p class="kind">${v.kind}</p>
        <h3 id="v-${v.slug}">${v.name}</h3>
        <p class="line">${v.line}</p>
        ${p.text.map((t) => `<p>${t}</p>`).join('\n        ')}
        <div class="actions">
          ${action(v)}
          <a class="btn ghost" href="/ventures/${v.slug}/">More on ${v.name}</a>
        </div>
      </div>
      <img class="lockup" src="/assets/${v.slug}.svg?v=3" width="520" height="320" alt="${v.name} logo" loading="lazy">
    </div>
    <h4>${p.heading}</h4>
    <ul class="services">
      ${p.items.map(([t, d]) => `<li><strong>${t}</strong><span>${d}</span></li>`).join('\n      ')}
    </ul>
  </div>
</section>`; }).join('\n')}`,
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
      <li class="card projects"><h2>${NAME}</h2><p>Alberta based, serving Edmonton and Calgary.</p><p><a href="mailto:${COMPANY_EMAIL}">${COMPANY_EMAIL}</a></p><p><a href="${LINKEDIN}" rel="noopener">LinkedIn</a> · <a href="${INSTAGRAM}" rel="noopener">Instagram</a></p></li>
      <li class="card studio"><h2>NOX Studio</h2><p>Branding, websites, graphic design and hosting.</p><p><a href="mailto:${EMAIL}">${EMAIL}</a></p><p><a href="${STUDIO}">noxstdio.com</a></p></li>
      <li class="card archive"><h2>NOX Archive</h2><p>The workspace app for projects, documents, tasks and chat.</p><p><a href="${ARCHIVE}">Open NOX Archive</a></p></li>
      <li class="card afterhours"><h2>NOX Afterhours</h2><p>The luxury streetwear label.</p><p>Website coming soon.</p></li>
    </ul>
  </div>
</section>`,
}));

out('terms/index.html', page({
  path: '/terms/',
  title: 'Terms and Privacy | The NOX Projects',
  description: 'The terms for using thenoxprojects.com and how this website handles your information.',
  crumbs: [['Home', '/'], ['Terms and privacy', '/terms/']],
  body: `${textHero('Terms and privacy', 'For thenoxprojects.com.')}
<section class="section">
  <div class="wrap narrow">
    <h2>Terms of use</h2>
    <p>This website describes ${NAME} and its ventures. The information is provided as is and may change.</p>
    <p>The NOX names, logos and artwork belong to ${NAME}. Other product names belong to their owners.</p>
    <p>Links to other websites are there for convenience. Those sites, including NOX Archive, have their own terms and privacy policies.</p>
    <h2>Privacy</h2>
    <p>This website sets no cookies, runs no analytics or advertising trackers and has no forms or accounts.</p>
    <p>Our hosting provider keeps standard server logs, such as IP address, browser and the pages requested, to run and protect the site.</p>
    <p>If you email us, we receive your address and message and use them to reply.</p>
    <h2>Contact</h2>
    <p>Questions: <a href="mailto:${COMPANY_EMAIL}">${COMPANY_EMAIL}</a>.</p>
    <p>Last updated ${DATE}.</p>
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


const landing = [
  {
    slug: 'branding-calgary', venture: 'studio', nav: 'Branding in Calgary', service: 'Branding and logo design',
    title: 'Branding and Logo Design in Calgary | NOX Studio',
    description: 'Calgary branding and logo design from NOX Studio: brand identity, colour, typography, guidelines and social kits for businesses and startups in Alberta.',
    h1: 'Branding and logo design in Calgary',
    lead: 'NOX Studio builds brand identities for small businesses and startups in Calgary, Edmonton and across Alberta.',
    sections: [
      ['Brand identity services', [
        ['Logo design', 'Primary logos, secondary marks, symbols and wordmarks that stay clear on a storefront, a hoodie or a phone screen.'],
        ['Visual identity', 'Colour palettes, typography and visual direction that make your business recognisable.'],
        ['Brand guidelines', 'A practical rulebook so your logo, colours and type stay consistent everywhere.'],
        ['Brand strategy', 'Who you serve, what you stand for and how you should sound, decided before anything is drawn.'],
        ['Rebranding', 'A refresh or a full rebrand for a business that has outgrown its template.'],
        ['Social media kits', 'Profile pictures, covers, post and story templates that match your brand.'],
      ]],
      ['Who we brand', [
        ['Small businesses', 'Calgary shops, trades, cafes, studios and service companies ready to look established.'],
        ['Startups', 'Alberta founders who need a logo, identity and launch assets quickly and clearly.'],
        ['Clothing brands', 'Apparel and streetwear labels that need a mark that works on tags, prints and packaging.'],
      ]],
    ],
    faqs: [
      ['Do you offer logo design in Calgary?', 'Yes. NOX Studio designs logos and full brand identities for businesses in Calgary, Edmonton and across Alberta.'],
      ['What does a brand identity include?', 'Logos, a type system, a colour palette, visual direction, brand guidelines and social media kits.'],
      ['Can you rebrand an existing business?', 'Yes. We start with what your business stands for, keep what works and rebuild what does not.'],
    ],
  },
  {
    slug: 'web-design-calgary', venture: 'studio', nav: 'Web design in Calgary', service: 'Web design and development',
    title: 'Web Design and Development in Calgary | NOX Studio',
    description: 'Calgary web design from NOX Studio: fast custom websites, responsive development, SEO foundations and managed hosting for Alberta businesses.',
    h1: 'Web design and development in Calgary',
    lead: 'Fast, custom websites for businesses in Calgary, Edmonton and across Alberta, built on your brand and easy to edit.',
    sections: [
      ['Website services', [
        ['Custom web design', 'Interface and experience design made for your business, not a recycled template.'],
        ['Responsive development', 'Websites that work on phones, tablets and desktops.'],
        ['Content management', 'Edit your own text and images without a developer.'],
        ['SEO foundations', 'Page titles, structure, sitemaps and structured data so search engines can read your site.'],
        ['Performance', 'Lean pages that load quickly.'],
      ]],
      ['Managed website hosting', [
        ['Hosting', 'We keep your website live so you can run your business.'],
        ['Security', 'Security monitoring and weekly backups.'],
        ['Support', 'Speed audits and direct support from the people who built it.'],
      ]],
    ],
    faqs: [
      ['How much of the website do I own?', 'You own what we build and you will know how it works.'],
      ['Do you host websites?', 'Yes. NOX Studio offers managed hosting with security monitoring, weekly backups and direct support.'],
      ['Do you work outside Calgary?', 'Yes. NOX Studio works with businesses in Edmonton, across Alberta and further afield.'],
    ],
  },
  {
    slug: 'graphic-design-calgary', venture: 'studio', nav: 'Graphic design in Calgary', service: 'Graphic design',
    title: 'Graphic, Print and Social Design in Calgary | NOX Studio',
    description: 'Calgary graphic design from NOX Studio: flyers, posters, business cards, apparel graphics, social content and video editing for Alberta businesses.',
    h1: 'Graphic design in Calgary',
    lead: 'Print, social and presentation design that looks like you, for businesses in Calgary, Edmonton and across Alberta.',
    sections: [
      ['Design services', [
        ['Print design', 'Flyers, posters, business cards, menus, signage, stickers and packaging.'],
        ['Apparel graphics', 'Prints, labels and hang tags for hoodies, T-shirts, sweatshirts, pants, hats and tote bags.'],
        ['Social media design', 'Posts, stories, covers and ad graphics.'],
        ['Content strategy', 'A monthly content calendar so you always know what goes out next.'],
        ['Video editing', 'Short edits for social channels.'],
        ['Presentations', 'Pitch decks and slides that match your brand.'],
      ]],
    ],
    faqs: [
      ['Do you design graphics for clothing?', 'Yes. We design prints, labels and tags for apparel such as hoodies, T-shirts and pants.'],
      ['Can you handle social media content?', 'Yes. We plan a monthly calendar and design the posts and stories.'],
    ],
  },
  {
    slug: 'streetwear', venture: 'afterhours', nav: 'Streetwear and hoodies', service: 'Luxury streetwear label',
    title: 'Luxury Streetwear, Hoodies and Pants | NOX Afterhours',
    description: 'NOX Afterhours is a luxury streetwear label for city nightlife: hoodies, T-shirts, sweatshirts, pants and accessories. Products coming soon.',
    h1: 'NOX Afterhours luxury streetwear: hoodies, pants and more',
    lead: 'Luxury streetwear for clubbing, city nights and everything after dark. The first products and prices are still to be announced.',
    sections: [
      ['The clothing', [
        ['Hoodies', 'Pullover and zip hoodies for cold Calgary nights.'],
        ['T-shirts', 'Graphic tees in the colours of the night.'],
        ['Sweatshirts', 'Crewneck sweatshirts to layer when the temperature drops.'],
        ['Pants', 'Sweatpants, joggers, cargo pants and everyday pants for the late shift.'],
        ['Outerwear', 'Jackets and layers for getting from one place to the next.'],
        ['Accessories', 'Hats, beanies, tote bags and stickers.'],
      ]],
      ['The style', [
        ['Night streetwear', 'Dark, simple pieces with a hang tag mark you can spot.'],
        ['Unisex wear', 'Streetwear meant for anyone who keeps late hours.'],
        ['Nightlife fashion', 'What you wear out, from the first club night to the ride home.'],
      ]],
    ],
    faqs: [
      ['Does NOX Afterhours sell hoodies and pants?', 'NOX Afterhours is a luxury streetwear label covering hoodies, pants, tees and accessories. Products and prices have not been released yet.'],
      ['Where can I buy NOX Afterhours clothing?', 'The NOX Afterhours website and store are coming soon.'],
    ],
  },
  {
    slug: 'jira-alternative', venture: 'archive', nav: 'Jira alternative', service: 'NOX Archive',
    title: 'Jira Alternative for Sprints and Docs | NOX Archive',
    description: 'Looking for a simpler Jira alternative? NOX Archive keeps tasks, sprints, story points, burndown charts and documents together, with a free plan.',
    h1: 'A simple Jira alternative with your documents built in',
    lead: 'NOX Archive keeps tasks, sprints and the documents behind them in one calm workspace, on the web and Android.',
    sections: [
      ['Plan and track work', [
        ['Sprints', 'Create sprints in a project backlog and plan what comes next.'],
        ['Story points', 'Estimate work and see total, completed and remaining scope.'],
        ['Burndown', 'Follow each sprint with a burndown chart in Insights.'],
        ['Documents', 'Write, import and discuss documents inside the project they belong to.'],
      ]],
      ['What is free and what is not', [
        ['Free plan', '3 projects, documents, tasks and sprints, and sync between web and Android.'],
        ['Teams', 'Sending invitations and project chat are part of the paid plans, which are coming soon.'],
        ['Try it first', 'The demo workspace fills your device with sample projects and sprints. No account needed.'],
      ]],
    ],
    faqs: [
      ['Is NOX Archive a free Jira alternative?', 'The free plan includes 3 projects with documents, tasks and sprints. Inviting others is part of the paid plans, which are not on sale yet.'],
      ['Does NOX Archive have burndown charts?', 'Yes. Insights shows sprint burndowns from your story point changes.'],
    ],
    links: [['/slack-alternative/', 'Slack alternative'], ['/alternatives/', 'All comparisons']],
    note: 'Jira is a trademark of Atlassian. The NOX Projects is not affiliated with or endorsed by Atlassian.',
  },
  {
    slug: 'slack-alternative', venture: 'archive', nav: 'Slack alternative', service: 'NOX Archive',
    title: 'Slack Alternative with Tasks and Docs | NOX Archive',
    description: 'A Slack alternative that keeps team chat next to your projects, documents and tasks. NOX Archive chat is part of the paid plans, coming soon.',
    h1: 'A Slack alternative that keeps chat next to the work',
    lead: 'NOX Archive puts conversation beside your projects, documents and tasks. Chat is part of the paid plans, which are coming soon.',
    sections: [
      ['Chat beside your projects', [
        ['Project chats', 'A conversation that lives with the project it is about.'],
        ['Direct messages', 'Talk one to one with the people you work with.'],
        ['Group chats', 'Standalone group conversations on team plans.'],
        ['Tasks and documents', 'What you discuss sits next to what you have to do.'],
      ]],
      ['Availability', [
        ['Today', 'The free plan has documents, tasks and sprints. It does not include chat.'],
        ['Coming soon', 'Paid plans add project chats and direct messages.'],
        ['Try it first', 'The demo workspace includes sample chats. No account needed.'],
      ]],
    ],
    faqs: [
      ['Is NOX Archive chat free?', 'No. Chat is part of the paid plans, which are coming soon. You can look around in the demo workspace now.'],
      ['How is NOX Archive different from a chat app?', 'It is a workspace first: projects, documents and tasks, with conversation next to them.'],
    ],
    links: [['/jira-alternative/', 'Jira alternative'], ['/alternatives/', 'All comparisons']],
    note: 'Slack is a trademark of Salesforce. The NOX Projects is not affiliated with or endorsed by Salesforce.',
  },
  {
    slug: 'alternatives', venture: 'archive', nav: 'Alternatives', service: 'NOX Archive',
    title: 'Alternatives to Slack, Jira, Trello and Notion | NOX Archive',
    description: 'Comparing Slack, Jira, Trello, Asana, Notion or Confluence alternatives? See where NOX Archive fits: projects, documents, tasks and chat in one place.',
    h1: 'Alternatives to Slack, Jira, Trello, Asana, Notion and Confluence',
    lead: 'If your work is split between a chat app, a task tracker and a document tool, NOX Archive brings them into one workspace.',
    sections: [
      ['Which tool are you replacing?', [
        ['Jira', 'For planning sprints: tasks, story points and burndown charts.'],
        ['Trello and Asana', 'For tracking tasks and priorities inside projects.'],
        ['Notion and Confluence', 'For writing and importing documents next to the work.'],
        ['Slack', 'For team conversation beside projects. Chat is on paid plans, coming soon.'],
      ]],
    ],
    faqs: [
      ['Does NOX Archive replace all of these tools?', 'Not for everyone. It suits people who want projects, documents and tasks in one simple place. Chat and invitations are on paid plans that are not on sale yet.'],
    ],
    links: [['/jira-alternative/', 'Jira alternative'], ['/slack-alternative/', 'Slack alternative']],
    note: 'Product names belong to their owners. The NOX Projects is not affiliated with or endorsed by any of them.',
  },
  {
    slug: 'nox', venture: 'projects', nav: 'The NOX brand', service: 'NOX',
    title: 'NOX Brand: Studio, Archive and Afterhours | The NOX Projects',
    description: 'NOX is a brand from Alberta covering NOX Studio (Calgary branding and web design), NOX Archive (workspace app) and NOX Afterhours (luxury streetwear).',
    h1: 'NOX, the brand behind The NOX Projects',
    lead: 'NOX is Latin for night, and is said like "knocks". One name across design, software and clothing.',
    sections: [
      ['The NOX family', [
        ['NOX Studio', 'Branding, logo design, websites and graphic design for Calgary, Edmonton and Alberta businesses.'],
        ['NOX Archive', 'A workspace app for projects, documents and tasks.'],
        ['NOX Afterhours', 'Luxury streetwear for people who enjoy the city at night.'],
      ]],
    ],
    faqs: [
      ['What is the NOX brand?', 'NOX is the shared name of the ventures owned by The NOX Projects: NOX Studio, NOX Archive and NOX Afterhours.'],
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
    path, title: l.title, description: l.description, image: `og-${v.slug}`, theme: v.slug,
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
        ${studio ? `<a class="btn" href="mailto:${EMAIL}">Start a project</a>`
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

const paths = ['/', ...ventures.map((v) => `/ventures/${v.slug}/`), ...landing.map((l) => `/${l.slug}/`), '/about/', '/contact/', '/terms/'];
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
- [About](${SITE}/about/): the founder, and what each venture does
- [Contact](${SITE}/contact/): how to reach each venture
${ventures.map((v) => `- [${v.name}](${SITE}/ventures/${v.slug}/): ${v.summary}`).join('\n')}

## Services, clothing and comparisons

${landing.map((l) => `- [${l.nav}](${SITE}/${l.slug}/): ${l.description}`).join('\n')}

## Optional

- [Terms and privacy](${SITE}/terms/)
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

## Contact

${NAME}: ${COMPANY_EMAIL}
NOX Studio: ${EMAIL}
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
NOX Studio enquiries: ${EMAIL}
Based in Alberta, serving Edmonton and Calgary.
`);

console.log('built', paths.length + 1, 'pages');

const server = mcp({
  site: SITE, name: NAME,
  ventures: Object.fromEntries(ventures.map((v) => [v.slug, { name: v.name, kind: v.kind, summary: v.summary, page: `${SITE}/ventures/${v.slug}/`, ...(v.url ? { website: v.url } : {}) }])),
  contact: { email: COMPANY_EMAIL, studioEnquiries: EMAIL, based: 'Alberta, serving Edmonton and Calgary', linkedin: LINKEDIN, instagram: INSTAGRAM },
});
out('mcp.php', server.php);
out('.well-known/mcp/server-card.json', server.card);
