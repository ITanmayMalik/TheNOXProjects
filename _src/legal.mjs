// Privacy, terms and cookie pages. Reusable on other NOX sites: change the details passed in,
// then check every statement about data, cookies and providers against what that site really does.
// These are drafts, not legal advice.
export function legal({ name, domain, email, contactPerson, location, ventures, updated, analyticsEnabled = false }) {
  const mail = `<a href="mailto:${email}">${email}</a>`;
  const list = (items) => `<ul>${items.map((i) => `<li>${i}</li>`).join('')}</ul>`;
  const doc = (sections) => sections.map(([h, ...body]) =>
    `    <h2>${h}</h2>\n    ${body.map((b) => (b.startsWith('<') ? b : `<p>${b}</p>`)).join('\n    ')}`).join('\n');
  const family = ventures.join(', ');

  return [
    {
      slug: 'privacy', title: 'Privacy Policy', lead: `How ${domain} handles personal information.`,
      description: `What ${name} collects through ${domain}, how and why it is collected, who sees it and your privacy rights.`,
      html: doc([
        ['Who we are', `${name} is based in ${location}. It operates ${domain} and is the parent of ${family}.`, `${contactPerson} is responsible for privacy. Write to ${mail}.`],
        ['What this policy covers', `This policy covers ${domain}. Venture websites and apps, such as NOX Archive and NOX Studio, may publish their own policies, which apply to what you do there.`],
        ['What we collect',
          list([
            '<strong>Server logs.</strong> When you visit, our hosting provider records technical details such as your IP address, browser and device type, the pages requested, the referring page and the time.',
            '<strong>Email.</strong> If you write to us, we receive your email address, your name if you give it, and what you send.',
            '<strong>AI assistant requests.</strong> Assistants can ask this site for public facts about us. Those requests appear in the server logs like any other. We do not keep the questions separately.',
          ]),
          analyticsEnabled ? 'Optional Google Analytics and/or Microsoft Clarity measurement is enabled. These providers may process browsing, device and interaction data outside Canada and use cookies. Contact us about your data preferences.' : 'This website has no accounts, forms, payments, newsletters, analytics or advertising trackers. Please do not email us passwords, payment card numbers or government identification.'],
        ['How we collect it', 'Server logs are created automatically when your browser or an assistant requests a page. Everything else comes only from you, when you choose to contact us.'],
        ['Why we use it', list(['To deliver the website and keep it working.', 'To protect it against abuse and investigate problems.', 'To reply to you and follow up on your request.', 'To meet legal obligations.']), 'We do not sell your personal information, and we do not use it for advertising.'],
        ['Consent', 'By using the site or emailing us, you consent to the handling described here, as far as Alberta’s Personal Information Protection Act and Canada’s Personal Information Protection and Electronic Documents Act allow. You can withdraw consent by writing to us, subject to legal limits.'],
        ['Who we share it with', list(['Our website hosting provider, Hostinger, which runs the servers and keeps the logs.', 'Google, which provides our email.', 'Authorities or others when the law requires it, or to protect rights and safety.'])],
        ['Storage outside Canada', 'These providers may process or store information outside Canada, where it is subject to the laws of that country.'],
        ['Keeping and protecting it', 'We keep email only as long as needed to deal with your request and our records. Server logs are kept according to our hosting provider’s settings. The site is served over an encrypted connection (HTTPS), but no method of storage or transmission is completely secure.'],
        ['Your rights', 'You can ask what personal information we hold about you, ask us to correct it, or ask us to delete it where the law allows. Email us and we will respond within the time the law requires.', 'If you are not satisfied, you can complain to the Office of the Information and Privacy Commissioner of Alberta or the Office of the Privacy Commissioner of Canada.'],
        ['Children', 'This website is a general business site and is not directed to children. If you believe a child has sent us personal information, contact us and we will delete it where appropriate.'],
        ['Links and changes', 'Other websites we link to have their own privacy practices. We may update this policy, and the date below shows the latest version.'],
      ]),
    },
    {
      slug: 'terms', title: 'Terms and Conditions', lead: `The rules for using ${domain}.`,
      description: `Terms and conditions for using ${domain}, the website of ${name} and its ventures.`,
      html: doc([
        ['Agreement', `These terms apply to ${domain}. By using the site you accept them. If you do not agree, please do not use it.`],
        ['Who we are', `${name} is based in ${location}. Its ventures, ${family}, are each offered by ${name}. A venture’s own website, app, store or written agreement may add terms, and those apply to that product or service.`],
        ['What this site is', 'This site gives general information about us and our ventures. Nothing on it is a binding offer. Services are agreed in writing, and products, prices and availability may change or not yet be released.'],
        ['Acceptable use', 'You agree not to:', list(['break the law or infringe anyone’s rights;', 'try to access systems or data you are not allowed to;', 'disrupt, overload or probe the site, or introduce malicious code;', 'pretend to be us or suggest we endorse you.']), 'Search engines and AI assistants may read and quote public pages as our robots.txt file allows.'],
        ['Intellectual property', `The ${name} and NOX names, logos, artwork, patterns and text on this site belong to ${name} or are used with permission. You may link to the site and quote short parts with credit. Any other use needs our written permission.`, 'Other product and company names belong to their owners.'],
        ['Links to other sites', 'Links are provided for convenience. We are not responsible for content or practices on websites we do not operate.'],
        ['Disclaimer', 'The site is provided “as is” and “as available”. We try to keep it accurate, but we do not promise it is complete, current, error free or always available.'],
        ['Limitation of liability', `To the extent the law allows, ${name} is not liable for indirect, incidental or consequential loss, or loss of data or profits, arising from your use of this site. Nothing in these terms limits rights or liability that cannot legally be limited.`],
        ['Indemnity', 'If your misuse of the site or breach of these terms causes a claim against us, you agree to cover the reasonable costs, as far as the law allows.'],
        ['Governing law', `These terms are governed by the laws of Alberta and the federal laws of Canada that apply there. Disputes go to the courts of Alberta, unless the law gives you the right to use another court.`],
        ['General', 'If part of these terms cannot be enforced, the rest still applies. Not enforcing a term does not waive it. We may update these terms, and the date below shows the latest version.'],
        ['Contact', `Questions about these terms: ${mail}.`],
      ]),
    },
    {
      slug: 'cookies', title: 'Cookie Policy', lead: `Cookies and similar storage on ${domain}.`,
      description: analyticsEnabled ? `Cookies and optional measurement on ${domain}.` : `${domain} sets no cookies and uses no analytics or advertising trackers. What that means for you.`,
      html: doc([
        ['What cookies are', 'Cookies and similar tools, such as local storage and tracking pixels, let a website store or read information on your device.'],
        ['What this site uses', analyticsEnabled ? 'Google Analytics and/or Microsoft Clarity measurement is enabled and may use cookies and interaction data. Manage cookies through your browser or contact us about data preferences.' : `${domain} sets no cookies, stores nothing in your browser, and runs no analytics, advertising or social media trackers. It loads no scripts or fonts from other companies, so there is no cookie banner to accept.`, 'Your browser may still cache pages and images to load them faster, and our hosting provider keeps server logs as described in the <a href="/privacy/">Privacy Policy</a>.'],
        ['Other websites', 'Links to NOX Archive, NOX Studio, LinkedIn, Instagram and other sites take you to services with their own cookies and storage. Check their notices.'],
        ['Your choices', 'You can block or delete cookies and clear cached files in your browser settings. Doing so does not stop this site from working.'],
        ['Changes and contact', `If we add cookies or tracking, we will update this page first and ask for consent where the law requires it. Questions: ${mail}.`],
      ]),
    },
  ];
}
