export const DEFAULT_HTML = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Atelier North — Interior Architecture</title>
  <link rel="stylesheet" href="style.css">
</head>
<body>
  <div class="page">
    <header class="site-header" id="top">
      <a class="brand" href="#top">Atelier North</a>
      <nav class="nav" aria-label="Main navigation">
        <a href="#work">Work</a>
        <a href="#studio">Studio</a>
        <a href="#contact">Contact</a>
      </nav>
      <a class="header-link" href="#contact">Start a project</a>
    </header>

    <main>
      <section class="hero" id="studio">
        <div class="hero-copy">
          <p class="eyebrow">Interior architecture · Oslo</p>
          <h1 class="hero-title">Quiet rooms, <em>built to last.</em></h1>
          <p class="lead">
            We plan and furnish calm, durable spaces for homes, hotels
            and restaurants across Scandinavia.
          </p>
          <div class="hero-actions">
            <a class="button button-primary" href="#work">See selected work</a>
            <a class="button button-secondary" href="#contact">Book a call</a>
          </div>
          <dl class="stats">
            <div>
              <dt>14</dt>
              <dd>Years in practice</dd>
            </div>
            <div>
              <dt>86</dt>
              <dd>Rooms completed</dd>
            </div>
            <div>
              <dt>12</dt>
              <dd>Design awards</dd>
            </div>
          </dl>
        </div>

        <div class="hero-panel" aria-label="Selected project: Villa Solstice">
          <div class="panel-top">
            <span>Selected work</span>
            <span>2025</span>
          </div>
          <div class="panel-art" aria-hidden="true">
            <div class="art-window"></div>
            <div class="art-door"></div>
            <div class="art-floor"></div>
          </div>
          <div class="panel-caption">
            <strong>Villa Solstice</strong>
            <span>Oslo, Norway</span>
          </div>
        </div>
      </section>

      <section class="services" id="work">
        <div class="section-head">
          <p class="eyebrow">What we do</p>
          <h2>From first sketch to final light.</h2>
        </div>
        <div class="columns">
          <article class="column">
            <span class="index">01</span>
            <h3>Residential</h3>
            <p>Homes that feel collected over time, never staged.</p>
          </article>
          <article class="column">
            <span class="index">02</span>
            <h3>Hospitality</h3>
            <p>Hotels and restaurants with a strong sense of place.</p>
          </article>
          <article class="column">
            <span class="index">03</span>
            <h3>Objects</h3>
            <p>Furniture and lighting made with local makers.</p>
          </article>
        </div>
      </section>
    </main>

    <footer class="site-footer" id="contact">
      <p>© 2026 Atelier North</p>
      <p>Oslo · Copenhagen · Lisbon</p>
    </footer>
  </div>
</body>
</html>
`;

export const DEFAULT_CSS = `:root {
  --paper: #f3eee5;
  --cream: #fbf7ef;
  --ink: #1c2a27;
  --ink-soft: #56635f;
  --forest: #1d3b36;
  --accent: #d95a3b;
  --line: #c9c1b3;
  --line-dark: rgba(28, 42, 39, 0.18);
}

* {
  box-sizing: border-box;
}

body {
  margin: 0;
  min-height: 100vh;
  background: var(--paper);
  color: var(--ink);
  font-family: "Segoe UI", "Helvetica Neue", Arial, sans-serif;
  font-size: 16px;
  line-height: 1.6;
  -webkit-font-smoothing: antialiased;
}

a {
  color: inherit;
  text-decoration: none;
}

p {
  margin: 0;
}

.page {
  width: min(1120px, 100%);
  margin: 0 auto;
  padding: 0 44px;
}

/* ---------- Header ---------- */

.site-header {
  display: flex;
  align-items: center;
  gap: 28px;
  padding: 22px 0;
  border-bottom: 1px solid var(--line);
}

.brand {
  font-family: Georgia, "Times New Roman", serif;
  font-size: 1.35rem;
  font-weight: 700;
  letter-spacing: -0.02em;
  white-space: nowrap;
}

.nav {
  display: flex;
  gap: 24px;
  margin-left: auto;
  color: var(--ink-soft);
  font-size: 0.86rem;
}

.nav a:hover {
  color: var(--accent);
}

.header-link {
  padding-left: 24px;
  border-left: 1px solid var(--line);
  font-size: 0.82rem;
  font-weight: 600;
  white-space: nowrap;
}

.header-link:hover {
  color: var(--accent);
}

/* ---------- Hero ---------- */

.hero {
  display: grid;
  grid-template-columns: 1.04fr 0.96fr;
  align-items: center;
  gap: 56px;
  padding: 48px 0 56px;
}

.eyebrow {
  color: var(--accent);
  font-size: 0.7rem;
  font-weight: 700;
  letter-spacing: 0.14em;
  text-transform: uppercase;
}

.hero-title {
  margin: 14px 0 18px;
  font-family: Georgia, "Times New Roman", serif;
  font-size: clamp(2.4rem, 4.8vw, 4rem);
  font-weight: 500;
  line-height: 1.04;
  letter-spacing: -0.03em;
}

.hero-title em {
  color: var(--accent);
  font-weight: 400;
}

.lead {
  max-width: 31rem;
  color: var(--ink-soft);
  font-size: 1rem;
  line-height: 1.7;
}

.hero-actions {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
  margin-top: 26px;
}

.button {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  padding: 13px 20px;
  border: 1px solid var(--ink);
  font-size: 0.82rem;
  font-weight: 600;
  white-space: nowrap;
}

.button-primary {
  background: var(--ink);
  color: var(--cream);
}

.button-primary:hover {
  background: var(--accent);
  border-color: var(--accent);
}

.button-secondary {
  background: transparent;
  color: var(--ink);
}

.button-secondary:hover {
  background: var(--cream);
}

.stats {
  display: grid;
  grid-template-columns: repeat(3, auto);
  justify-content: start;
  gap: 36px;
  margin: 36px 0 0;
  padding-top: 20px;
  border-top: 1px solid var(--line);
}

.stats dt {
  font-family: Georgia, "Times New Roman", serif;
  font-size: 1.9rem;
  line-height: 1;
}

.stats dd {
  margin: 5px 0 0;
  color: var(--ink-soft);
  font-size: 0.74rem;
  line-height: 1.4;
}

/* ---------- Project panel ---------- */

.hero-panel {
  display: flex;
  flex-direction: column;
  min-height: 390px;
  padding: 18px;
  border: 1px solid #142e2a;
  background: var(--forest);
  color: var(--cream);
}

.panel-top {
  display: flex;
  justify-content: space-between;
  gap: 12px;
  padding-bottom: 16px;
  color: #c9d5d2;
  font-size: 0.64rem;
  font-weight: 600;
  letter-spacing: 0.14em;
  text-transform: uppercase;
}

.panel-art {
  position: relative;
  flex: 1;
  min-height: 200px;
  overflow: hidden;
  border: 1px solid rgba(255, 250, 242, 0.14);
  background: #254a44;
}

.art-window {
  position: absolute;
  top: 20%;
  right: 18%;
  width: 28%;
  aspect-ratio: 1 / 1;
  background: var(--accent);
}

.art-door {
  position: absolute;
  bottom: 0;
  left: 18%;
  width: 34%;
  height: 74%;
  background: var(--paper);
}

.art-floor {
  position: absolute;
  right: 0;
  bottom: 0;
  left: 0;
  height: 17%;
  background: rgba(10, 28, 25, 0.5);
}

.panel-caption {
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  gap: 16px;
  padding-top: 15px;
}

.panel-caption strong {
  font-family: Georgia, "Times New Roman", serif;
  font-size: 1.35rem;
  font-weight: 500;
  letter-spacing: -0.01em;
}

.panel-caption span {
  color: #c9d5d2;
  font-size: 0.74rem;
}

/* ---------- Services ---------- */

.services {
  padding: 8px 0 56px;
}

.section-head {
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  gap: 24px;
  margin-bottom: 20px;
  padding-bottom: 16px;
  border-bottom: 1px solid var(--line);
}

.section-head h2 {
  max-width: 15ch;
  margin: 0;
  font-family: Georgia, "Times New Roman", serif;
  font-size: clamp(1.7rem, 2.8vw, 2.3rem);
  font-weight: 500;
  line-height: 1.08;
  letter-spacing: -0.02em;
  text-align: right;
}

.columns {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  border-top: 1px solid var(--ink);
}

.column {
  padding: 20px 22px 4px 0;
}

.column + .column {
  padding-left: 22px;
  border-left: 1px solid var(--line);
}

.index {
  display: block;
  margin-bottom: 20px;
  color: var(--accent);
  font-size: 0.68rem;
  font-weight: 700;
  letter-spacing: 0.14em;
}

.column h3 {
  margin: 0 0 7px;
  font-family: Georgia, "Times New Roman", serif;
  font-size: 1.32rem;
  font-weight: 500;
  letter-spacing: -0.01em;
}

.column p {
  color: var(--ink-soft);
  font-size: 0.86rem;
  line-height: 1.65;
}

.site-footer {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
  padding: 18px 0 24px;
  border-top: 1px solid var(--line);
  color: var(--ink-soft);
  font-size: 0.74rem;
}

/* ---------- Responsive ---------- */

@media (max-width: 820px) {
  .page {
    padding: 0 28px;
  }

  .hero {
    grid-template-columns: 1fr;
    gap: 32px;
    padding: 34px 0 44px;
  }

  .hero-panel {
    min-height: 320px;
  }

  .section-head {
    align-items: flex-start;
    flex-direction: column;
    gap: 8px;
  }

  .section-head h2 {
    text-align: left;
  }
}

@media (max-width: 560px) {
  .page {
    padding: 0 18px;
  }

  .site-header {
    gap: 14px;
    padding: 16px 0;
  }

  .nav {
    display: none;
  }

  .header-link {
    margin-left: auto;
    padding-left: 0;
    border-left: 0;
    font-size: 0.74rem;
  }

  .hero {
    gap: 26px;
    padding: 26px 0 36px;
  }

  .hero-title {
    font-size: clamp(2rem, 9vw, 2.7rem);
  }

  .stats {
    gap: 18px;
  }

  .stats dt {
    font-size: 1.55rem;
  }

  .columns {
    grid-template-columns: 1fr;
  }

  .column,
  .column + .column {
    padding: 18px 0;
    border-left: 0;
  }

  .column + .column {
    border-top: 1px solid var(--line);
  }

  .hero-panel {
    min-height: 280px;
    padding: 14px;
  }

  .panel-caption strong {
    font-size: 1.15rem;
  }

  .site-footer {
    flex-direction: column;
    align-items: flex-start;
    gap: 4px;
    padding: 16px 0 22px;
  }
}

@media (max-width: 320px) {
  .page {
    padding: 0 12px;
  }

  .header-link {
    display: none;
  }

  .hero-title {
    font-size: 1.75rem;
  }

  .eyebrow {
    font-size: 0.62rem;
    letter-spacing: 0.1em;
  }

  .lead {
    font-size: 0.9rem;
  }

  .button {
    padding: 11px 13px;
    font-size: 0.74rem;
  }

  .stats {
    gap: 10px;
  }

  .stats dd {
    font-size: 0.64rem;
  }

  .panel-art {
    min-height: 150px;
  }

  .panel-caption {
    flex-direction: column;
    gap: 3px;
  }
}
`;

export const FILE_META = [
  { id: 'index.html', type: 'html', label: 'HTML', language: 'html' },
  { id: 'style.css', type: 'css', label: 'CSS', language: 'css' },
];
