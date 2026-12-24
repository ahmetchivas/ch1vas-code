/* ==================================================================
   Insert blocks
   Each block has clean HTML, shared CSS and a marker for the rule.
================================================================== */

export const INSERT_BLOCKS = {
  div: {
    label: 'Div',
    shortcut: 'div',
    html: `<div class="block-div">
  <p>Add your content here.</p>
</div>`,
    cssMarker: '.block-div {',
    css: `.block-div {
  margin: 18px 0;
  padding: 18px;
  border: 1px solid #c9c1b3;
  background: #fbf7ef;
  color: #1c2a27;
}`,
  },
  heading: {
    label: 'Heading',
    shortcut: 'h2',
    html: `<h2 class="block-heading">New heading</h2>`,
    cssMarker: '.block-heading {',
    css: `.block-heading {
  margin: 26px 0 10px;
  color: #1c2a27;
  font-family: Georgia, "Times New Roman", serif;
  font-size: 1.55rem;
  font-weight: 500;
  line-height: 1.25;
}`,
  },
  paragraph: {
    label: 'Paragraph',
    shortcut: 'p',
    html: `<p class="block-text">Write a short paragraph here. Keep it clear and useful.</p>`,
    cssMarker: '.block-text {',
    css: `.block-text {
  margin: 0 0 14px;
  color: #33403c;
  font-size: 1rem;
  line-height: 1.65;
}`,
  },
  button: {
    label: 'Button',
    shortcut: 'a',
    html: `<a class="block-button" href="#contact">Get in touch</a>`,
    cssMarker: '.block-button {',
    css: `.block-button {
  display: inline-block;
  margin: 8px 0 16px;
  padding: 10px 18px;
  border: 1px solid #1d3b36;
  background: #1d3b36;
  color: #ffffff;
  font-size: 0.95rem;
  line-height: 1.2;
  text-decoration: none;
}

.block-button:hover {
  background: #2a4e48;
}`,
  },
  link: {
    label: 'Link',
    shortcut: 'a',
    html: `<a class="block-link" href="#contact">Read more</a>`,
    cssMarker: '.block-link {',
    css: `.block-link {
  color: #1d5c54;
  text-decoration: underline;
  text-underline-offset: 3px;
}

.block-link:hover {
  color: #b4573a;
}`,
  },
  image: {
    label: 'Image',
    shortcut: 'img',
    html: `<img class="block-image" src="https://picsum.photos/seed/ch1vas-room/900/560" alt="Light-filled interior with warm wood details">`,
    cssMarker: '.block-image {',
    css: `.block-image {
  display: block;
  width: 100%;
  max-width: 520px;
  height: auto;
  margin: 16px 0;
  border: 1px solid #c9c1b3;
  background: #f3eee5;
  color: #56635f;
  font-size: 0.9rem;
}`,
  },
  form: {
    label: 'Form / Input',
    shortcut: 'form',
    html: `<form class="block-form">
  <label for="block-name">Name</label>
  <input id="block-name" name="name" type="text" placeholder="Your name">
  <button type="submit">Send</button>
</form>`,
    cssMarker: '.block-form {',
    css: `.block-form {
  display: grid;
  gap: 8px;
  max-width: 360px;
  margin: 18px 0;
}

.block-form label {
  color: #33403c;
  font-size: 0.82rem;
}

.block-form input {
  height: 36px;
  padding: 0 10px;
  border: 1px solid #c9c1b3;
  background: #ffffff;
  color: #1c2a27;
  font: inherit;
}

.block-form button {
  justify-self: start;
  height: 36px;
  margin-top: 2px;
  padding: 0 16px;
  border: 1px solid #1d3b36;
  background: #1d3b36;
  color: #ffffff;
  font: inherit;
  cursor: pointer;
}`,
  },
  card: {
    label: 'Section / Card',
    shortcut: 'section',
    html: `<section class="block-card">
  <h3>Card title</h3>
  <p>Short supporting copy for this card.</p>
  <a class="block-card-link" href="#">Learn more</a>
</section>`,
    cssMarker: '.block-card {',
    css: `.block-card {
  margin: 18px 0;
  padding: 20px;
  border: 1px solid #c9c1b3;
  background: #fbf7ef;
  color: #1c2a27;
}

.block-card h3 {
  margin: 0 0 8px;
  font-family: Georgia, "Times New Roman", serif;
  font-size: 1.2rem;
  font-weight: 500;
  line-height: 1.3;
}

.block-card p {
  margin: 0 0 12px;
  color: #33403c;
  font-size: 0.95rem;
  line-height: 1.6;
}

.block-card-link {
  color: #1d5c54;
  font-size: 0.9rem;
  text-decoration: underline;
  text-underline-offset: 3px;
}`,
  },
};

/* ==================================================================
   Page templates
================================================================== */

export function titleFromFileName(fileName = '') {
  const base = String(fileName)
    .replace(/\.[A-Za-z0-9]+$/, '')
    .replace(/[-_]+/g, ' ')
    .trim();
  if (!base) return 'New page';
  return base.replace(/\b\w/g, (ch) => ch.toUpperCase());
}

export function makeBlankHtml(title = 'New page') {
  const safeTitle = String(title).replace(/[&<>"']/g, (ch) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[ch]);
  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>${safeTitle}</title>
  <link rel="stylesheet" href="style.css">
</head>
<body>
</body>
</html>
`;
}

const LANDING_HTML = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Northline — Simple landing page</title>
  <link rel="stylesheet" href="style.css">
</head>
<body class="tpl-landing">
  <div class="lp-wrap">
    <header class="lp-head">
      <a class="lp-logo" href="#">Northline</a>
      <nav class="lp-nav" aria-label="Main navigation">
        <a href="#features">Features</a>
        <a href="#contact">Contact</a>
      </nav>
    </header>

    <main>
      <section class="lp-hero">
        <p class="lp-eyebrow">New product</p>
        <h1 class="lp-title">A simple page that gets to the point.</h1>
        <p class="lp-lead">Explain what you offer in two clear sentences. Keep the copy short and give visitors one obvious next step.</p>
        <a class="lp-btn" href="#contact">Get in touch</a>
      </section>

      <section class="lp-features" id="features">
        <article class="lp-feature">
          <h2>Clear by default</h2>
          <p>Short sections and plain language help visitors understand the page quickly.</p>
        </article>
        <article class="lp-feature">
          <h2>Fast to scan</h2>
          <p>A strong heading and a single action make the next step easy to find.</p>
        </article>
        <article class="lp-feature">
          <h2>Easy to edit</h2>
          <p>Change the text in the preview, or adjust the CSS in the right panel.</p>
        </article>
      </section>

      <section class="lp-contact" id="contact">
        <h2>Start a conversation</h2>
        <p>Leave your name and we will get back to you.</p>
        <form class="lp-form">
          <label for="lp-name">Name</label>
          <input id="lp-name" name="name" type="text" placeholder="Your name">
          <button type="submit">Send message</button>
        </form>
      </section>
    </main>

    <footer class="lp-foot">
      <p>© 2026 Northline. Built with Ch1vas Code.</p>
    </footer>
  </div>
</body>
</html>
`;

const LANDING_CSS = `/* Template: Simple landing page */
.tpl-landing {
  margin: 0;
  min-height: 100vh;
  background: #f7f5f0;
  color: #1f2a27;
  font-family: Arial, Helvetica, sans-serif;
  font-size: 16px;
  line-height: 1.55;
}

.tpl-landing :where(p) {
  margin: 0 0 14px;
}

.tpl-landing :where(a) {
  color: inherit;
  text-decoration: none;
}

.tpl-landing :where(h1, h2) {
  margin: 0;
  color: #1f2a27;
  font-family: Georgia, "Times New Roman", serif;
  font-weight: 500;
  letter-spacing: -0.01em;
}

.lp-wrap {
  width: min(1040px, 100%);
  margin: 0 auto;
  padding: 0 32px;
}

.lp-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 20px;
  padding: 20px 0;
  border-bottom: 1px solid #d5cec2;
}

.lp-logo {
  color: #1f2a27;
  font-family: Georgia, "Times New Roman", serif;
  font-size: 1.25rem;
  font-weight: 700;
}

.lp-nav {
  display: flex;
  gap: 20px;
  color: #47534f;
  font-size: 0.9rem;
}

.lp-hero {
  max-width: 760px;
  padding: 64px 0 48px;
}

.lp-eyebrow {
  margin-bottom: 12px;
  color: #b4573a;
  font-size: 0.72rem;
  font-weight: 700;
  letter-spacing: 0.12em;
  text-transform: uppercase;
}

.lp-title {
  margin-bottom: 18px;
  font-size: clamp(2.2rem, 5vw, 3.6rem);
  line-height: 1.08;
}

.lp-lead {
  max-width: 34rem;
  color: #56615d;
  font-size: 1.05rem;
  line-height: 1.7;
}

.lp-btn {
  display: inline-block;
  margin-top: 8px;
  padding: 11px 20px;
  border: 1px solid #1d3b36;
  background: #1d3b36;
  color: #ffffff;
  font-size: 0.9rem;
}

.lp-features {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 20px;
  padding: 28px 0 56px;
}

.lp-feature {
  padding: 20px;
  border: 1px solid #d5cec2;
  background: #fbf9f5;
}

.lp-feature h2 {
  margin-bottom: 8px;
  font-size: 1.2rem;
}

.lp-feature p {
  margin: 0;
  color: #56615d;
  font-size: 0.92rem;
  line-height: 1.6;
}

.lp-contact {
  padding: 36px 0 56px;
  border-top: 1px solid #d5cec2;
}

.lp-contact h2 {
  margin-bottom: 8px;
  font-size: 1.6rem;
}

.lp-contact p {
  color: #56615d;
}

.lp-form {
  display: grid;
  gap: 8px;
  max-width: 380px;
  margin-top: 18px;
}

.lp-form label {
  color: #47534f;
  font-size: 0.8rem;
}

.lp-form input {
  height: 38px;
  padding: 0 10px;
  border: 1px solid #c9c1b3;
  background: #ffffff;
  color: #1f2a27;
  font: inherit;
}

.lp-form button {
  justify-self: start;
  height: 38px;
  margin-top: 4px;
  padding: 0 18px;
  border: 1px solid #1d3b36;
  background: #1d3b36;
  color: #ffffff;
  font: inherit;
  cursor: pointer;
}

.lp-foot {
  padding: 20px 0 28px;
  border-top: 1px solid #d5cec2;
  color: #6b756f;
  font-size: 0.82rem;
}

.lp-foot p {
  margin: 0;
}

@media (max-width: 720px) {
  .lp-wrap {
    padding: 0 20px;
  }

  .lp-nav {
    display: none;
  }

  .lp-hero {
    padding-top: 40px;
  }

  .lp-features {
    grid-template-columns: 1fr;
  }
}`;

const PORTFOLIO_HTML = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Alex Rivera — Portfolio</title>
  <link rel="stylesheet" href="style.css">
</head>
<body class="tpl-portfolio">
  <div class="pf-page">
    <header class="pf-head">
      <a class="pf-name" href="#">Alex Rivera</a>
      <nav class="pf-nav" aria-label="Main navigation">
        <a href="#work">Work</a>
        <a href="#contact">Contact</a>
      </nav>
    </header>

    <main>
      <section class="pf-intro">
        <p class="pf-kicker">Portfolio · 2026</p>
        <h1 class="pf-title">Product designer and front-end developer.</h1>
        <p class="pf-lead">I build calm, useful interfaces for small teams and independent studios.</p>
      </section>

      <section class="pf-grid" id="work">
        <article class="pf-card">
          <img class="pf-photo" src="https://picsum.photos/seed/ch1vas-folio-1/800/520" alt="Minimal dashboard interface on a laptop">
          <div class="pf-card-body">
            <h2>Field Notes</h2>
            <p>A calm reading app for long-form writing and research.</p>
            <a class="pf-link" href="#">View project</a>
          </div>
        </article>
        <article class="pf-card">
          <img class="pf-photo" src="https://picsum.photos/seed/ch1vas-folio-2/800/520" alt="Printed identity cards on a plain desk">
          <div class="pf-card-body">
            <h2>Northline Studio</h2>
            <p>A simple identity and booking site for an architecture practice.</p>
            <a class="pf-link" href="#">View project</a>
          </div>
        </article>
        <article class="pf-card">
          <img class="pf-photo" src="https://picsum.photos/seed/ch1vas-folio-3/800/520" alt="Mobile banking screens arranged on a light surface">
          <div class="pf-card-body">
            <h2>Ledger</h2>
            <p>A clear money tracker for freelancers and small businesses.</p>
            <a class="pf-link" href="#">View project</a>
          </div>
        </article>
      </section>

      <section class="pf-contact" id="contact">
        <h2>Available for new work</h2>
        <p>Send a short note about your project.</p>
        <a class="pf-email" href="mailto:hello@example.com">hello@example.com</a>
      </section>
    </main>

    <footer class="pf-foot">
      <p>© 2026 Alex Rivera. Built with Ch1vas Code.</p>
    </footer>
  </div>
</body>
</html>
`;

const PORTFOLIO_CSS = `/* Template: Simple portfolio */
.tpl-portfolio {
  margin: 0;
  min-height: 100vh;
  background: #f4f2ed;
  color: #1f2a27;
  font-family: Arial, Helvetica, sans-serif;
  font-size: 16px;
  line-height: 1.55;
}

.tpl-portfolio :where(p) {
  margin: 0 0 14px;
}

.tpl-portfolio :where(a) {
  color: inherit;
  text-decoration: none;
}

.tpl-portfolio :where(h1, h2) {
  margin: 0;
  color: #1f2a27;
  font-family: Georgia, "Times New Roman", serif;
  font-weight: 500;
  letter-spacing: -0.01em;
}

.pf-page {
  width: min(1080px, 100%);
  margin: 0 auto;
  padding: 0 32px;
}

.pf-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 20px;
  padding: 20px 0;
  border-bottom: 1px solid #d5cec2;
}

.pf-name {
  color: #1f2a27;
  font-family: Georgia, "Times New Roman", serif;
  font-size: 1.2rem;
  font-weight: 700;
}

.pf-nav {
  display: flex;
  gap: 20px;
  color: #47534f;
  font-size: 0.9rem;
}

.pf-intro {
  max-width: 760px;
  padding: 56px 0 36px;
}

.pf-kicker {
  margin-bottom: 12px;
  color: #b4573a;
  font-size: 0.72rem;
  font-weight: 700;
  letter-spacing: 0.12em;
  text-transform: uppercase;
}

.pf-title {
  margin-bottom: 16px;
  font-size: clamp(2rem, 4.4vw, 3.2rem);
  line-height: 1.1;
}

.pf-lead {
  max-width: 32rem;
  color: #56615d;
  font-size: 1.05rem;
  line-height: 1.7;
}

.pf-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 20px;
  padding: 8px 0 52px;
}

.pf-card {
  display: flex;
  flex-direction: column;
  border: 1px solid #d5cec2;
  background: #fbfaf7;
}

.pf-photo {
  display: block;
  width: 100%;
  aspect-ratio: 16 / 10;
  object-fit: cover;
  border-bottom: 1px solid #d5cec2;
  background: #e8e2d6;
  color: #56615d;
  font-size: 0.85rem;
}

.pf-card-body {
  padding: 16px;
}

.pf-card-body h2 {
  margin-bottom: 6px;
  font-size: 1.2rem;
}

.pf-card-body p {
  margin: 0 0 12px;
  color: #56615d;
  font-size: 0.9rem;
  line-height: 1.6;
}

.pf-link {
  color: #1d5c54;
  font-size: 0.86rem;
  text-decoration: underline;
  text-underline-offset: 3px;
}

.pf-contact {
  padding: 36px 0 52px;
  border-top: 1px solid #d5cec2;
}

.pf-contact h2 {
  margin-bottom: 8px;
  font-size: 1.6rem;
}

.pf-contact p {
  color: #56615d;
}

.pf-email {
  color: #1d5c54;
  font-size: 1.05rem;
  text-decoration: underline;
  text-underline-offset: 3px;
}

.pf-foot {
  padding: 20px 0 28px;
  border-top: 1px solid #d5cec2;
  color: #6b756f;
  font-size: 0.82rem;
}

.pf-foot p {
  margin: 0;
}

@media (max-width: 820px) {
  .pf-page {
    padding: 0 20px;
  }

  .pf-grid {
    grid-template-columns: 1fr;
  }

  .pf-intro {
    padding-top: 36px;
  }
}`;

export const PAGE_TEMPLATES = {
  blank: {
    label: 'Blank HTML page',
    description: 'A clean document with an empty body.',
    defaultName: 'blank.html',
    html: makeBlankHtml(),
    css: '',
    cssMarker: '',
  },
  landing: {
    label: 'Simple landing page',
    description: 'Hero, three feature cards and a short contact form.',
    defaultName: 'landing.html',
    html: LANDING_HTML,
    css: LANDING_CSS,
    cssMarker: '/* Template: Simple landing page */',
  },
  portfolio: {
    label: 'Simple card / portfolio',
    description: 'A compact profile with three project cards.',
    defaultName: 'portfolio.html',
    html: PORTFOLIO_HTML,
    css: PORTFOLIO_CSS,
    cssMarker: '/* Template: Simple portfolio */',
  },
};

export const PAGE_TEMPLATE_ORDER = ['blank', 'landing', 'portfolio'];

export function starterContent(type, fileName = '') {
  if (type === 'css') return '/* New stylesheet */\n';
  if (type === 'js') return '// New script\n';
  return makeBlankHtml(titleFromFileName(fileName));
}
